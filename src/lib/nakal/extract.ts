import 'server-only';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { rawNakalSchema, type RawNakal } from './schema';
import { inferMutationKind, readMutationEvidence, type NakalWithEvidence } from './mutation-evidence';

/**
 * Reads a nakal PDF with Google's Gemini API only when the server explicitly confirms Paid Services.
 * Model IDs change often: set GEMINI_MODELS (comma separated, tried in order) from the
 * model list in AI Studio. A 429 / 404 / 5xx falls through to the next model.
 */
const ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models';
// Keep broadly available model IDs as defaults. Override in Vercel with GEMINI_MODELS when needed.
const MODELS = (process.env.GEMINI_MODELS ?? 'gemini-3.5-flash-lite,gemini-3.5-flash')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);
// PDF vision requests can take longer than text-only prompts, especially for
// Hindi Crystal Reports documents with two rendered pages.
const EXTRACTION_TIMEOUT_MS = 55_000;

export type ExtractionErrorCode = 'not_configured' | 'rate_limited' | 'model_error' | 'bad_output';
export class ExtractionError extends Error {
  constructor(public code: ExtractionErrorCode, message: string) {
    super(message);
  }
}

const PROMPT = `You are reading a Himachal Pradesh Revenue Department "Nakal Jamabandi" (Hindi, Devanagari PDF).
The PDF's embedded text layer is corrupted for Hindi: read the printed text as it appears visually on each page, not the embedded text.

Return ONLY a JSON object of this shape (no markdown):
{
  "ref_no": string,                      // nakal reference number at the top of page 1
  "district": string|null, "tehsil": string|null, "village": string|null, "jamabandi_year": string|null,
  "khata_no": string,                    // exactly as printed, e.g. "365 min/349 min"
  "total_share": integer|null,           // the number printed after the total-share (kul bhag) label
  "owners": [{"names": string, "share_num": integer}],
  "khasras": [{"number": string, "area": string|null, "land_class": string|null, "possession": string|null}],
  "mutations": [{"number": string, "kind": "sale"|"inheritance"|"gift"|"partition"|"mortgage"|"exchange"|"other",
                 "date": "dd/mm/yyyy"|null, "area": string|null, "buyer": string|null,
                 "note": string|null}],
  "owner_updates": [{"mutation_number": string|null, "names": string|null,
                     "share": string|null, "date": "dd/mm/yyyy"|null}],
  "litigation": [{"case_no": string, "case_type": string|null, "court": string|null,
                  "filed_on": "YYYY-MM-DD"|null, "status": string|null}],
  "low_confidence_fields": [string]
}

Rules:
- Read and understand the entire PDF page by page before producing JSON, then compare every extracted field against the rendered page.
- Transcribe names and place names in Devanagari exactly as printed. Do not translate, transliterate, autocorrect, or invent names.
- Preserve the original owner-line order and keep relationship words attached to the correct person: पुत्र, पुत्री, पत्नी, विधवा, व/और, and मिन जानिब. “मिन जानिब” means “from the side of”; it is not a person’s name.
- Numbers as ASCII digits. Areas stay in printed ha-are-sqm form, e.g. "00-07-15".
- If a value is unreadable or absent use null. Never guess. List unsure fields in low_confidence_fields.
- owners: one entry per printed share line. The PDF owner block appears before mutation remarks; keep all printed owner groups, including the final group, and attach each share to the same line. If several people share one line (e.g. "bhag barabar (989)") keep them together in ONE entry with the printed share number.
- mutations: every intkal number in the khasra rows AND in the "note" lines at the bottom. kind: sale (baiy/bai), inheritance (vrasat), gift (hiba), partition (taqsim), mortgage/charge (rahan, bank, ऋण, गिरवी, बंधक), exchange (tabadla), else other. Take date, area transferred, lender/bank or buyer, and the complete printed note text when visible. A bank loan or rahan entry is an encumbrance and must never be treated as a clean record.
- owner_updates: give the accepted mutation number and date on EVERY recipient row, including continuation pages. Copy only recipient names following वहक / व हक / हक में; exclude the deceased predecessor and all transferors following मिन जानिब. For a sale, the fraction before मिन जानिब is the aggregate transferred share; later fractions before वहक are transferor contributions. When there is one recipient group, give it the aggregate fraction. For inheritance, retain distinct printed groups and do not assume a per-person split. Keep the full note in mutations, starting at its printed mutation number and ending at the acceptance line, even if the note continues on another page. Short index labels belong only to entries without a detailed note.
- HimBhoomi PDFs may have a corrupted Hindi text layer (Crystal Reports). Read the rendered page visually. Do not infer a name or number from a broken glyph. Preserve each khasra row separately.
- litigation: the English stamp "A Case Number ... related to ... titled as ... instituted on ... in the court of ... and is currently ...". One entry per distinct case number (the stamp repeats on pages).
- Ignore page headers, footers and page numbers.`;

function parseJson(text: string): unknown {
  const cleaned = text.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  return JSON.parse(cleaned);
}

type PdfTextItem = { str?: string; transform?: number[] };

/**
 * Crystal Reports preserves the numeric mutation index and the English case
 * stamp in its text objects even when the Hindi glyph mapping is corrupted.
 * Recover those stable signals deterministically after the model pass. This
 * avoids a second model request and prevents the vision model from having to
 * infer a mutation number that is already present in the PDF structure.
 */
async function supplementCrystalReport(pdf: Buffer, raw: RawNakal): Promise<NakalWithEvidence> {
  try {
    const doc = await getDocument({ data: Uint8Array.from(pdf) }).promise;
    const pages: string[] = [];
    const remarks: string[] = [];
    const mutationRows: { number: string; kind: RawNakal['mutations'][number]['kind'] }[] = [];
    for (let pageNumber = 1; pageNumber <= doc.numPages; pageNumber++) {
      const page = await doc.getPage(pageNumber);
      const content = await page.getTextContent();
      const items = content.items as PdfTextItem[];
      pages.push(items.map((item) => item.str ?? '').join('\n'));
      const [, , width, height] = page.view;
      if (width > height) {
        remarks.push(items.filter((item) => {
          const x = item.transform?.[4] ?? 0;
          const y = item.transform?.[5] ?? 0;
          return x >= width * 0.80 && y > height * 0.06 && y < height * 0.87;
        }).map((item) => item.str ?? '').join(' '));
      }

      // On the landscape HimBhoomi Crystal Reports layout, the mutation index
      // is the left edge of the right-hand remarks column on page 1. Restrict
      // the y-range to the index list so reference numbers and dates are not
      // mistaken for mutation numbers.
      if (pageNumber === 1) {
        for (const item of items) {
          const x = item.transform?.[4] ?? 0;
          const y = item.transform?.[5] ?? 0;
          const number = item.str?.trim();
          if (x < 675 || x > 705 || y < 255 || y > 375 || !number || !/^\d{3,4}$/.test(number)) continue;
          const nearby = items
            .filter((candidate) => Math.abs((candidate.transform?.[5] ?? 0) - y) <= 2 && (candidate.transform?.[4] ?? 0) >= x)
            .map((candidate) => candidate.str ?? '')
            .join(' ');
          const kind = inferMutationKind(nearby.replace(/^\d+\s*/u, ''));
          mutationRows.push({ number, kind });
        }
      }
      page.cleanup();
    }
    const mergedMutations = [...raw.mutations];
    for (const row of mutationRows) {
      if (!mergedMutations.some((mutation) => mutation.number === row.number)) {
        mergedMutations.push({ number: row.number, kind: row.kind, date: null, area: null, buyer: null, note: null });
      }
    }

    const text = pages.join('\n');

    // The PDF text layer can recover dates and quantities across pages.
    // Names and full Hindi notes come from the rendered-page extraction.
    const mutationEvidence = readMutationEvidence(remarks.join(' '));
    const correctedMutations = mergedMutations.map((mutation) => {
      const indexed = mutationRows.find((row) => row.number === mutation.number);
      return { ...mutation, kind: mutation.kind === 'other' ? indexed?.kind ?? 'other' : mutation.kind };
    });

    const caseMatch = text.match(new RegExp(
      'Case Number\\s+(\\d{5,}\\/\\d{4})\\s+related to\\s+([\\s\\S]+?)\\s+titled as\\s+([\\s\\S]+?)\\s+instituted on\\s+(\\d{4}-\\d{2}-\\d{2})\\s+in the court of\\s+([\\s\\S]+?)\\s+and is currently\\s+([A-Za-z]+)',
      'i',
    ));
    const mergedLitigation = [...raw.litigation];
    if (caseMatch && !mergedLitigation.some((item) => item.case_no === caseMatch[1])) {
      mergedLitigation.push({
        case_no: caseMatch[1],
        case_type: caseMatch[2].replace(/\s+/g, ' ').trim(),
        court: caseMatch[5].replace(/\s+/g, ' ').trim(),
        filed_on: caseMatch[4],
        status: caseMatch[6],
      });
    }
    return { ...rawNakalSchema.parse({ ...raw, mutations: correctedMutations, litigation: mergedLitigation }), mutationEvidence };
  } catch {
    // Supplementation is best effort. The original model result remains valid
    // if a particular PDF has a different layout or pdfjs cannot read it.
    return raw;
  }
}

export async function extractNakal(pdf: Buffer): Promise<{ raw: NakalWithEvidence; model: string }> {
  // Google's unpaid Gemini API terms prohibit submitting sensitive, confidential or personal information.
  // Jamabandi PDFs can contain all three. Never use Gemini unless the operator has
  // confirmed that this key belongs to a Cloud Project with active billing.
  const key = process.env.GEMINI_API_PAID === 'true' ? process.env.GEMINI_API_KEY : undefined;
  const nvidiaKey = process.env.NVIDIA_API_KEY?.trim();
  if (!key && !nvidiaKey) throw new ExtractionError('not_configured', 'No document provider is configured');
  const deadline = Date.now() + EXTRACTION_TIMEOUT_MS;
  const geminiDeadline = deadline - (nvidiaKey ? 25_000 : 0);

  let geminiParts = [{ inlineData: { mimeType: 'application/pdf', data: pdf.toString('base64') } }];
  if (key && geminiDeadline > Date.now()) {
    try {
      const { renderNakalImages } = await import('./nvidia');
      const remaining = geminiDeadline - Date.now();
      if (remaining > 8000) {
        const images = await renderNakalImages(pdf, AbortSignal.timeout(5000), {
          cropContinuation: false,
          crystalOnly: true,
        });
        if (images?.length) {
          geminiParts = images.map(image => ({ inlineData: { mimeType: 'image/jpeg', data: image.toString('base64') } }));
        }
      }
    } catch {
      // The PDF request remains available if local rendering cannot finish.
    }
  }

  let last: ExtractionError = new ExtractionError('model_error', 'No model configured');
  for (const [index, model] of MODELS.entries()) {
    const remaining = geminiDeadline - Date.now();
    if (!key || remaining <= 0) break;
    let res: Response;
    try {
      res = await fetch(`${ENDPOINT}/${model}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [
                ...geminiParts,
                { text: PROMPT },
              ],
            },
          ],
          generationConfig: { temperature: 0, responseMimeType: 'application/json' },
        }),
        signal: AbortSignal.timeout(nvidiaKey ? Math.ceil(remaining / (MODELS.length - index)) : remaining),
      });
    } catch {
      last = new ExtractionError('model_error', `${model}: request failed or timed out`);
      continue;
    }

    if (res.status === 429) { last = new ExtractionError('rate_limited', `${model}: quota exhausted`); continue; }
    if (res.status === 404 || res.status >= 500) { last = new ExtractionError('model_error', `${model}: HTTP ${res.status}`); continue; }
    if (!res.ok) {
      last = new ExtractionError('model_error', `${model}: HTTP ${res.status}`);
      break;
    }

    const data = (await res.json().catch(() => null)) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    } | null;
    const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('') ?? '';
    if (!text) {
      last = new ExtractionError('bad_output', `${model}: empty response`);
      continue;
    }
    try {
      const parsed = rawNakalSchema.parse(parseJson(text));
      return { raw: await supplementCrystalReport(pdf, parsed), model };
    } catch {
      last = new ExtractionError('bad_output', `${model}: output was not valid`);
    }
  }
  if (nvidiaKey && Date.now() < deadline) {
    let stage = 'NVIDIA renderer initialization failed';
    try {
      const { readWithNvidia } = await import('./nvidia');
      stage = 'NVIDIA processing failed';
      const { text, model } = await readWithNvidia(pdf, PROMPT, nvidiaKey, AbortSignal.timeout(Math.max(1, deadline - Date.now())));
      stage = 'NVIDIA output failed JSON or schema validation';
      const raw = rawNakalSchema.parse(parseJson(text));
      if (!raw.owners.some((owner) => owner.names) || !raw.khasras.some((plot) => plot.number)) {
        stage = 'NVIDIA output missing ownership or parcels';
        throw new Error(stage);
      }
      return { raw: await supplementCrystalReport(pdf, raw), model };
    } catch (error) {
      const safeDetail = error instanceof Error
        ? /^NVIDIA (?:HTTP \d{3}|render timeout|render failed \(page \d+\)|request timeout|connection failed|response timeout|invalid response|output truncated|empty or unfinished output)$/.exec(error.message)?.[0]
        : undefined;
      throw new ExtractionError('model_error', `${last.message}; ${safeDetail ?? stage}`);
    }
  }
  throw last;
}
