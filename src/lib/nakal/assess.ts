/**
 * Deterministic risk rules. The AI model only READS the document (see extract.ts);
 * every flag and the score below come from plain code so they are explainable and testable.
 * Flags carry a code + params; the text is translated in src/messages/*.json (NakalCheck.flags).
 */
import type { RawNakal } from './schema';
import { hasTransferor, inferMutationKind, mutationAccepted, mutationArea, mutationDate, normalizeNote, recipientClause, transferFraction, type NakalWithEvidence, type MutationEvidence } from './mutation-evidence';
import { parseHaAreSqm, sqmToKanalMarla } from './units';

export type Severity = 'critical' | 'high' | 'medium' | 'low';
export type FlagCode =
  | 'SHARE_MISMATCH'
  | 'PENDING_CASE'
  | 'SALE_AFTER_CASE'
  | 'MANY_COOWNERS'
  | 'COOWNERS'
  | 'RAPID_TRANSFERS'
  | 'MUTATION_EXCEEDS_AREA'
  | 'AGRI_LAND'
  | 'LOW_CONFIDENCE'
  | 'EXTRACTION_INCOMPLETE'
  | 'MORTGAGE_OR_CHARGE';

export type Flag = {
  code: FlagCode;
  severity: Severity;
  penalty: number;
  params: Record<string, string | number>;
};
export type Band = 'low' | 'moderate' | 'high';

export type AssessResult = {
  score: number;
  band: Band;
  flags: Flag[];
  summary: {
    refNo: string | null;
    khata: string | null;
    village: string | null;
    tehsil: string | null;
    areaSqm: number;
    area: { kanal: number; marla: number; sqm: number };
    shareHolders: number;
    mutationCount: number;
    pendingCases: number;
    litigationCount: number;
    extractionComplete: boolean;
    lowConfidenceCount: number;
  };
  owners: { names: string; shareNum: number | null; sharePct: number | null }[];
  khasras: { number: string | null; area: string | null; landClass: string | null; possession: string | null }[];
  mutations: { number: string | null; kind: string; date: string | null; area: string | null; buyer: string | null; note: string | null }[];
  litigation: { caseNo: string | null; caseType: string | null; court: string | null; filedOn: string | null; status: string | null }[];
  ownerUpdates: { mutationNumber: string | null; names: string | null; share: string | null; date: string | null; shareScope?: 'inheritance' }[];
};

const RECENT_MONTHS = 24;
const RAPID_LIMIT = 4;
const AGRI_WORDS = [
  'खेतर', 'खादेतर', 'खेती', 'कृषि', 'सेरी', 'बराणी', 'बाराणी', 'अव्वल', 'दोयम', 'सोयम',
  'बागीचा', 'बगीचा', 'agri', 'irrigated',
];

/** dd/mm/yyyy -> Date (UTC) */
function parseDmy(s: string | null): Date | null {
  const m = s?.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!m) return null;
  const d = new Date(Date.UTC(Number(m[3]), Number(m[2]) - 1, Number(m[1])));
  return Number.isNaN(d.getTime()) ? null : d;
}
function parseIso(s: string | null): Date | null {
  const d = s ? new Date(s) : null;
  return d && !Number.isNaN(d.getTime()) ? d : null;
}
const isPending = (status: string | null) => /pending|लंबित|विचाराधीन/i.test(status ?? '');

function uniqueBy<T>(items: T[], key: (item: T) => string) {
  const seen = new Set<string>();
  return items.filter((item) => {
    const value = key(item);
    if (seen.has(value)) return false;
    seen.add(value);
    return true;
  });
}

function cleanOwnerName(value: string | null): string {
  return (value ?? '')
    .replace(/\s+भाग\s+बराबर\s*$/g, '')
    .replace(/\s+भाग\s*$/g, '')
    .replace(/[\s|:;,]*(?:\d{1,2})\s*$/, '')
    .trim();
}

type OwnerUpdate = AssessResult['ownerUpdates'][number];
type Mutation = RawNakal['mutations'][number];

function cleanRecipientNames(value: string) {
  return value.replace(/\s+(?:भाग\s+बराबर|भाग|बराबर)\s*$/u, '').trim() || null;
}

function inheritanceRecipients(clause: string): { names: string | null; share: string | null }[] {
  const total = clause.match(/^कुल\s*\((\d+)\)\s*भाग\s*/u);
  if (!total) return [{ names: cleanRecipientNames(clause), share: null }];
  const body = clause.slice(total[0].length);
  let cursor = 0;
  let allocated = 0;
  const groups = [...body.matchAll(/\((\d+)\)\s*भाग/gu)].map((part) => {
    const names = cleanRecipientNames(body.slice(cursor, part.index));
    cursor = part.index + part[0].length;
    allocated += Number(part[1]);
    return { names, share: part[1] + '/' + total[1] };
  });
  // These fractions refer to the inherited block. The note does not establish a per-person split.
  return allocated === Number(total[1]) && !body.slice(cursor).trim() ? groups : [];
}

function recipientOnly(names: string | null, kind: Mutation['kind']) {
  if (!names) return null;
  const text = normalizeNote(names);
  const clause = recipientClause(text);
  if (clause) return kind === 'inheritance' ? clause : cleanRecipientNames(clause);
  if (hasTransferor(text) || /(?:^|\s)(?:मृतक|मृतका|वहक|वाहक|व\s+हक)(?=\s|$)/u.test(text)) return null;
  // A name field carrying a contribution list needs a complete, role-labelled note.
  if (kind === 'sale' && /\d+\/\d+|\(\d+\)\s*भाग/u.test(text)) return null;
  return kind === 'inheritance' ? text : cleanRecipientNames(text);
}

function ownershipUpdates(mutations: Mutation[], raw: NakalWithEvidence, evidence: Map<string, MutationEvidence>) {
  const updates: OwnerUpdate[] = [];
  const unresolved: Mutation[] = [];
  const canTransfer = new Set<Mutation['kind']>(['sale', 'inheritance', 'gift', 'partition', 'exchange']);
  for (const mutation of mutations) {
    const number = mutation.number;
    if (!number || !canTransfer.has(mutation.kind)) continue;
    const printed = evidence.get(number);
    const note = mutation.note ? normalizeNote(mutation.note) : null;
    if (!(printed?.accepted || (note && mutationAccepted(note)))) continue;

    const totalShare = printed?.transferShare ?? (note ? transferFraction(note) : null);
    const clause = note ? recipientClause(note) : null;
    let parties: { names: string | null; share: string | null }[] = [];
    if (clause) {
      parties = mutation.kind === 'inheritance'
        ? inheritanceRecipients(clause)
        : [{ names: recipientOnly(clause, mutation.kind), share: totalShare }];
    }
    if (!parties.some(party => party.names) && printed?.accepted) {
      const matching = raw.owner_updates.filter(row => {
        const date = row.date ? mutationDate(row.date) : null;
        const inferredByDate = !row.mutation_number && date !== null && date === mutation.date
          && mutations.filter(candidate => candidate.kind === mutation.kind && candidate.date === date).length === 1;
        return (row.mutation_number === number || inferredByDate) && (!date || !mutation.date || date === mutation.date);
      });
      parties = matching.flatMap(row => {
        const names = recipientOnly(row.names, mutation.kind);
        if (!names) return [];
        if (mutation.kind === 'inheritance') return inheritanceRecipients(names).map(party => ({ ...party, share: party.share ?? row.share }));
        const share = row.share ? normalizeNote(row.share) : null;
        // A smaller share on a model row can be a seller contribution, rather than a recipient's allocation.
        if (mutation.kind === 'sale' && totalShare && share && share !== totalShare) return [];
        return [{ names, share }];
      });
      if (mutation.kind === 'sale') {
        if (parties.length === 1) parties[0].share = totalShare ?? parties[0].share;
        else if (parties.length > 1 && totalShare) parties = [];
      }
    }
    const resolved = parties.filter(party => party.names);
    if (resolved.length === 0) unresolved.push(mutation);
    for (const party of resolved) {
      updates.push({
        mutationNumber: number, date: mutation.date, ...party,
        ...(mutation.kind === 'inheritance' && party.share ? { shareScope: 'inheritance' as const } : {}),
      });
    }
  }

  // A continuation page can contain an unnumbered sole recipient after numbered
  // seller contributions. Only link it if one unresolved accepted sale on
  // that date has the matching adjacent contribution block and a printed total.
  const used = new Set<number>();
  for (const mutation of unresolved) {
    const printed = evidence.get(mutation.number ?? '');
    if (mutation.kind !== 'sale' || !printed?.accepted || !printed.transferShare || !mutation.date) continue;
    if (unresolved.filter(row => row.kind === 'sale' && row.date === mutation.date).length !== 1) continue;
    const candidates = raw.owner_updates.flatMap((row, index, all) => {
      if (index === 0 || used.has(index) || row.mutation_number || row.share || !row.date || mutationDate(row.date) !== mutation.date) return [];
      const prev = all[index - 1];
      if (prev.mutation_number !== mutation.number || !prev.share || normalizeNote(prev.share) === printed.transferShare) return [];
      const names = recipientOnly(row.names, mutation.kind);
      return names ? [{ index, names }] : [];
    });
    if (candidates.length !== 1) continue;
    used.add(candidates[0].index);
    updates.push({ mutationNumber: mutation.number, names: candidates[0].names, share: printed.transferShare, date: mutation.date });
  }

  const order = new Map(mutations.map((mutation, index) => [mutation.number, index]));
  return uniqueBy(updates, update => [update.mutationNumber, update.names, update.share].join('|'))
    .sort((a, b) => (order.get(a.mutationNumber) ?? 0) - (order.get(b.mutationNumber) ?? 0));
}

export function assess(raw: NakalWithEvidence, now: Date = new Date()): AssessResult {
  const flags: Flag[] = [];
  const add = (code: FlagCode, severity: Severity, penalty: number, params = {}) =>
    flags.push({ code, severity, penalty, params });

  const shares = raw.owners.map((o) => o.share_num).filter((n): n is number => n !== null);
  const sum = shares.reduce((a, b) => a + b, 0);
  // Repeated mutation/case stamps can occur across Jamabandi pages. Deduplicate
  // before counting or scoring so repetition does not inflate concern levels.
  const evidence = new Map((raw.mutationEvidence ?? []).map(item => [item.number, item]));
  const byNumber = new Map<string, Mutation>();
  const unnumbered: Mutation[] = [];
  for (const mutation of raw.mutations) {
    if (!mutation.number) { unnumbered.push(mutation); continue; }
    const previous = byNumber.get(mutation.number);
    const note = (previous?.note?.length ?? 0) > (mutation.note?.length ?? 0) ? previous?.note ?? null : mutation.note;
    byNumber.set(mutation.number, {
      ...mutation, note, date: mutation.date ?? previous?.date ?? null,
      area: mutation.area ?? previous?.area ?? null, buyer: mutation.buyer ?? previous?.buyer ?? null,
      kind: mutation.kind === 'other' ? previous?.kind ?? 'other' : mutation.kind,
    });
  }
  for (const printed of evidence.values()) {
    if (!byNumber.has(printed.number)) {
      byNumber.set(printed.number, { number: printed.number, kind: printed.kind, date: null, area: null, buyer: null, note: null });
    }
  }
  const mutations = [...byNumber.values(), ...uniqueBy(unnumbered, item => JSON.stringify(item))].map(mutation => {
    const printed = evidence.get(mutation.number ?? '');
    const note = mutation.note;
    const kind = printed?.kind && printed.kind !== 'other' ? printed.kind
      : mutation.kind === 'other' && note ? inferMutationKind(note) : mutation.kind;
    return { ...mutation, kind, date: printed?.date ?? (note ? mutationDate(note) : null) ?? mutation.date,
      area: printed?.area ?? (note ? mutationArea(note) : null) ?? mutation.area };
  });
  const litigation = uniqueBy(raw.litigation, (l) => l.case_no ? `case:${l.case_no}` : JSON.stringify(l));
  const extractionComplete = raw.owners.length > 0 && raw.total_share !== null && raw.khasras.length > 0;

  // 1. Could we read the essentials?
  if (!extractionComplete) add('EXTRACTION_INCOMPLETE', 'high', 20);
  const mortgages = mutations.filter((m) => m.kind === 'mortgage');
  if (mortgages.length > 0) add('MORTGAGE_OR_CHARGE', 'critical', 30, { count: mortgages.length });

  // 2. Share arithmetic
  if (raw.total_share !== null && raw.owners.length > 0 && shares.length === raw.owners.length && sum !== raw.total_share) {
    add('SHARE_MISMATCH', 'critical', 40, { sum, total: raw.total_share });
  }

  // 3. Pending litigation, and transfers made after a case was filed
  const pending = litigation.filter((l) => isPending(l.status));
  for (const l of pending) {
    const partition = /partition|बंटवारा|तक़सीम|तकसीम/i.test(l.case_type ?? '');
    add('PENDING_CASE', partition ? 'critical' : 'high', partition ? 35 : 25, {
      caseNo: l.case_no ?? '?',
      caseType: l.case_type ?? '?',
      court: l.court ?? '?',
      filedOn: l.filed_on ?? '?',
    });
    const filed = parseIso(l.filed_on);
    if (!filed) continue;
    for (const m of mutations) {
      const d = parseDmy(m.date);
      if ((m.kind === 'sale' || m.kind === 'gift') && d && d > filed) {
        add('SALE_AFTER_CASE', 'critical', 30, { number: m.number ?? '?', date: m.date ?? '?' });
      }
    }
  }

  // 4. Many joint holders
  const holders = raw.owners.length;
  if (holders >= 5) add('MANY_COOWNERS', 'high', 15, { count: holders });
  else if (holders >= 3) add('COOWNERS', 'medium', 8, { count: holders });

  // 5. Rapid recent transfers
  const cutoff = new Date(now);
  cutoff.setMonth(cutoff.getMonth() - RECENT_MONTHS);
  const recent = mutations.filter((m) => {
    const d = parseDmy(m.date);
    return (m.kind === 'sale' || m.kind === 'gift') && d && d >= cutoff && d <= now;
  });
  if (recent.length >= RAPID_LIMIT) {
    add('RAPID_TRANSFERS', 'high', 15, { count: recent.length, months: RECENT_MONTHS });
  }

  // 6. A mutation cannot move more land than the record holds
  const areaSqm = raw.khasras.reduce((a, k) => a + (parseHaAreSqm(k.area) ?? 0), 0);
  if (areaSqm > 0) {
    for (const m of mutations) {
      const a = parseHaAreSqm(m.area);
      if (a !== null && a > areaSqm) add('MUTATION_EXCEEDS_AREA', 'high', 25, { number: m.number ?? '?' });
    }
  }

  // 7. Agricultural land: Section 118 (HP Tenancy and Land Reforms Act) applies to non-agriculturists
  if (raw.khasras.some((k) => AGRI_WORDS.some((w) => (k.land_class ?? '').toLowerCase().includes(w)))) {
    add('AGRI_LAND', 'low', 5);
  }

  // 8. Reader unsure
  if (raw.low_confidence_fields.length >= 3) {
    add('LOW_CONFIDENCE', 'medium', 10, { count: raw.low_confidence_fields.length });
  }

  flags.sort((a, b) => b.penalty - a.penalty);
  let score = Math.max(0, 100 - flags.reduce((a, f) => a + f.penalty, 0));
  if (flags.some((f) => f.severity === 'critical')) score = Math.min(score, 45); // a critical flag caps the score
  // A score based on missing essentials must never look reassuring.
  if (!extractionComplete) score = Math.min(score, 35);
  else if (raw.low_confidence_fields.length >= 3) score = Math.min(score, 60);
  const band: Band = score >= 80 ? 'low' : score >= 55 ? 'moderate' : 'high';

  const ownerUpdates = ownershipUpdates(mutations, raw, evidence);
  const recipientsByMutation = new Map<string, string>();
  for (const update of ownerUpdates) {
    if (!update.mutationNumber || !update.names) continue;
    const current = recipientsByMutation.get(update.mutationNumber);
    recipientsByMutation.set(update.mutationNumber, current ? `${current}; ${update.names}` : update.names);
  }

  return {
    score,
    band,
    flags,
    summary: {
      refNo: raw.ref_no,
      khata: raw.khata_no,
      village: raw.village,
      tehsil: raw.tehsil,
      areaSqm,
      area: sqmToKanalMarla(areaSqm),
      shareHolders: holders,
      mutationCount: mutations.length,
      pendingCases: pending.length,
      litigationCount: litigation.length,
      extractionComplete,
      lowConfidenceCount: raw.low_confidence_fields.length,
    },
    khasras: raw.khasras.map((k) => ({
      number: k.number,
      area: k.area,
      landClass: k.land_class,
      possession: k.possession,
    })),
    mutations: mutations.map((m) => ({
      number: m.number,
      kind: m.kind,
      date: m.date,
      area: m.area,
      buyer: recipientsByMutation.get(m.number ?? '') ?? (['sale', 'inheritance', 'gift', 'partition', 'exchange'].includes(m.kind) ? null : m.buyer),
      note: m.note,
    })),
    litigation: litigation.map((l) => ({
      caseNo: l.case_no,
      caseType: l.case_type,
      court: l.court,
      filedOn: l.filed_on,
      status: l.status,
    })),
    ownerUpdates,
    owners: raw.owners.map((o) => ({
      // Crystal Reports often leaves a khata/khewat column number attached to
      // the end of the owner line. Remove only a trailing numeric artifact;
      // never alter digits inside a name or a genuine share value.
      names: cleanOwnerName(o.names),
      shareNum: o.share_num,
      sharePct: o.share_num !== null && raw.total_share ? (o.share_num / raw.total_share) * 100 : null,
    })),
  };
}
