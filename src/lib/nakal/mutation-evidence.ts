import type { RawNakal } from './schema';

type Kind = RawNakal['mutations'][number]['kind'];

export type MutationEvidence = {
  number: string;
  kind: Kind;
  date: string | null;
  area: string | null;
  transferShare: string | null;
  accepted: boolean;
};

export type NakalWithEvidence = RawNakal & { mutationEvidence?: MutationEvidence[] };

const noteMarker = /(?:नोट|ननटट?)[\s:–—-]+(?:[^0-9]|0){0,55}?([1-9][0-9]{0,8})(?![0-9])/gu;
const beneficiary = /(?:^|\s)(?:वहक|वाहक|व\s+हक़?|(?:के\s+)?हक़?\s+में)(?=\s|$)/gu;
const transferor = /(?:^|\s)(?:मिन|मि\s*न|शमन|समन|शामिन)\s+(?:जानिब|जानिव|जानब|जकतनव)(?=\s|$)/gu;

export function normalizeNote(note: string) {
  return note.normalize('NFC')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/[०-९]/g, digit => String(digit.charCodeAt(0) - 0x966))
    .replace(/\s+/g, ' ')
    .replace(/(\d)\s*\/\s*(?=\d)/g, '$1/')
    .trim();
}

export function inferMutationKind(note: string): Kind {
  const text = note.trim();
  if (/(?:विरासत|वररासत|वरकसत|वकसत|वरासत)/u.test(text)) return 'inheritance';
  if (/^(?:बै|वै|बय|वय|बह|वह)(?:\s|$)|(?:बै|वै|बय|वय|बह|वह)\s+(?:द्वारा|दवकरक)/u.test(text)) return 'sale';
  return 'other';
}

export function mutationDate(note: string) {
  return normalizeNote(note).match(/\b\d{1,2}\/\d{1,2}\/\d{4}\b/g)?.at(-1) ?? null;
}

export function mutationArea(note: string) {
  return normalizeNote(note).match(/वकदर\s+(\d{1,2}-\d{1,2}-\d{1,2})/u)?.[1] ?? null;
}

export function mutationAccepted(note: string) {
  return !/(?:अस्वीकार|स्वीकार\s*नहीं|अस्वीकृत|रद्द|नामंजूर)/u.test(note)
    && /(?:स्वीकार|स्वीकृत|सवशककर)/u.test(note);
}

export function recipientClause(note: string): string | null {
  const normalized = normalizeNote(note).split(/\s+(?:के\s+नाम|क\s+नाम|नाम\s+वाका|वाका\s+दिनांक)(?=\s|$)/u)[0];
  const markers = [...normalized.matchAll(beneficiary)];
  if (markers.length !== 1 || !markers[0]) return null;
  const marker = markers[0];
  const start = (marker.index ?? 0) + marker[0].length;
  const lastTransferor = [...normalized.matchAll(transferor)].at(-1)?.index;
  return lastTransferor !== undefined && lastTransferor >= start ? null : normalized.slice(start).trim();
}

export function hasTransferor(text: string) {
  return [...normalizeNote(text).matchAll(transferor)].length > 0;
}

export function transferFraction(note: string) {
  const text = normalizeNote(note);
  const end = [...text.matchAll(transferor)][0]?.index ?? text.length;
  return text.slice(0, end).match(/\b(\d+\/\d+)\s*(?:भाग|भकग)/u)?.[1] ?? null;
}

export function readMutationEvidence(text: string): MutationEvidence[] {
  const normalized = normalizeNote(text);
  const notes = [...normalized.matchAll(noteMarker)];
  return notes.map((marker, index) => {
    const start = (marker.index ?? 0) + marker[0].length;
    const body = normalized.slice(start, notes[index + 1]?.index ?? normalized.length)
      .split(/A Case Number/i)[0];
    // End at the acceptance line, before page furniture or another record.
    const close = body.search(/स्वीकार|स्वीकृत|सवशककर/u);
    const note = close < 0 ? body : body.slice(0, close + 12);
    const kind = inferMutationKind(note);
    return {
      number: marker[1], kind, date: mutationDate(note),
      area: kind === 'sale' ? mutationArea(note) : null,
      transferShare: kind === 'sale' ? transferFraction(note) : null,
      accepted: mutationAccepted(note),
    };
  });
}
