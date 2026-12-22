'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { CircleAlert, FileCheck2, FileUp, Loader2, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Alert } from '@/components/ui/alert';
import { NakalResultTable } from './NakalResultTable';
import type { AssessResult, Band, Severity } from '@/lib/nakal/assess';

const MAX_BYTES = 4 * 1024 * 1024;
const BAND_TONE: Record<Band, 'success' | 'warning' | 'danger'> = {
  low: 'success',
  moderate: 'warning',
  high: 'danger',
};
const SEVERITY_TONE: Record<Severity, 'danger' | 'warning' | 'neutral'> = {
  critical: 'danger',
  high: 'danger',
  medium: 'warning',
  low: 'neutral',
};
const BAND_STYLE: Record<Band, { ring: string; bar: string; label: string }> = {
  low: { ring: 'border-emerald-500/40 bg-emerald-500/10', bar: 'bg-emerald-500', label: 'text-emerald-700 dark:text-emerald-300' },
  moderate: { ring: 'border-amber-500/40 bg-amber-500/10', bar: 'bg-amber-500', label: 'text-amber-700 dark:text-amber-300' },
  high: { ring: 'border-red-500/40 bg-red-500/10', bar: 'bg-red-500', label: 'text-red-700 dark:text-red-300' },
};

export function NakalChecker() {
  const t = useTranslations('NakalCheck');
  // Flag / error keys are dynamic, so use an untyped view of the translator for them.
  const tx = t as unknown as (key: string, values?: Record<string, string | number>) => string;
  const locale = useLocale();
  const num = new Intl.NumberFormat(locale === 'hi' ? 'hi-IN' : 'en-IN', { maximumFractionDigits: 2 });

  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AssessResult | null>(null);

  async function run() {
    if (!file || loading) return;
    setError(null);
    setResult(null);
    if (file.size > MAX_BYTES) return setError('too_large');
    setLoading(true);
    try {
      const body = new FormData();
      body.append('file', file);
      const res = await fetch('/api/nakal/analyze', { method: 'POST', body });
      const data = (await res.json().catch(() => null)) as { result?: AssessResult; error?: string } | null;
      if (!res.ok || !data?.result) setError(data?.error ?? 'model_error');
      else setResult(data.result);
    } catch {
      setError('network');
    } finally {
      setLoading(false);
    }
  }

  const s = result?.summary;
  const rows: [string, string | null][] = s
    ? [
        [t('summary.refNo'), s.refNo],
        [t('summary.khata'), s.khata],
        [t('summary.village'), s.village],
        [t('summary.tehsil'), s.tehsil],
        [
          t('summary.area'),
          s.areaSqm > 0
            ? t('areaValue', { sqm: num.format(s.areaSqm), kanal: s.area.kanal, marla: s.area.marla })
            : null,
        ],
        [t('summary.shareHolders'), String(s.shareHolders)],
        [t('summary.mutations'), String(s.mutationCount)],
        [t('summary.pendingCases'), String(s.pendingCases)],
      ]
    : [];

  const checks = s ? [
    { key: 'ownership', title: t('threeChecks.ownership.title'), body: t('threeChecks.ownership.body', { count: s.shareHolders }) },
    { key: 'history', title: t('threeChecks.encumbrances.title'), body: t('threeChecks.encumbrances.body', { count: s.mutationCount }) },
    { key: 'litigation', title: t('threeChecks.litigation.title'), body: t('threeChecks.litigation.body', { count: s.pendingCases }) },
  ] : [];

  return (
    <section aria-label={t('title')} className="space-y-6">
      <div className="rounded-2xl border border-[#D8E0E6] bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center gap-3">
          <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#F5EFF5] text-[#2B102D]">
            <FileUp className="size-5" aria-hidden="true" />
          </span>
          <label htmlFor="nakal-file" className="font-serif text-lg font-semibold text-[#2B102D]">
            {t('choose')}
          </label>
        </div>
        <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center">
          <label htmlFor="nakal-file" className="flex min-h-12 min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-lg border border-[#D8E0E6] bg-[#F8FAFB] px-3 py-2 transition-colors hover:border-[#2B102D]">
            <span className="shrink-0 rounded border border-[#D8E0E6] bg-white px-3 py-2 text-xs font-semibold text-[#2B102D]">{locale === 'hi' ? 'फ़ाइल चुनें' : 'Choose File'}</span>
            <span className={`min-w-0 truncate text-sm ${file ? 'font-semibold text-[#2B102D]' : 'text-[#5A4D5B]'}`}>{file?.name ?? (locale === 'hi' ? 'कोई फ़ाइल नहीं चुनी गई' : 'No file chosen')}</span>
          </label>
          <input
            id="nakal-file"
            type="file"
            accept="application/pdf"
            disabled={loading}
            aria-describedby="nakal-upload-privacy"
            onChange={(event) => { setFile(event.target.files?.[0] ?? null); setResult(null); setError(null); }}
            className="sr-only"
          />
          <Button type="button" size="lg" onClick={run} disabled={!file || loading} className="min-h-12 w-full shrink-0 rounded-md bg-[#2B102D] px-6 text-white hover:bg-[#49304A] sm:w-auto">
            {loading ? <Loader2 className="animate-spin" aria-hidden="true" /> : <FileCheck2 aria-hidden="true" />}
            {loading ? t('analyzing') : t('analyze')}
          </Button>
        </div>
        <p id="nakal-upload-privacy" className="mt-4 flex items-start gap-2 rounded-lg border border-[#D8E0E6] bg-[#F8FAFB] px-3 py-3 text-[13px] leading-5 text-[#5A4D5B]">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[#296A49]" aria-hidden="true" />
          {t('privacy')}
        </p>
        <p role="status" className="sr-only">{loading ? t('analyzing') : ''}</p>
      </div>

      {error && (
        <Alert role="alert" className="border-destructive/30 bg-destructive/5 text-destructive">
          <CircleAlert className="size-5 shrink-0" aria-hidden="true" />
          <p>{tx(`errors.${error}`)}</p>
        </Alert>
      )}

      {result && s && (
        <div className="space-y-5" aria-live="polite">
          <Card className={`p-4 sm:p-6 ${BAND_STYLE[result.band].ring}`}>
            <div className="flex flex-wrap items-center gap-5">
              <div className="relative grid size-20 shrink-0 sm:size-28 place-items-center rounded-full border-[10px] border-current/20" style={{ color: result.band === 'low' ? '#10b981' : result.band === 'moderate' ? '#f59e0b' : '#ef4444' }}>
                <div className="text-center"><p className="text-4xl font-semibold leading-none tabular-nums">{result.score}</p><span className="text-xs text-muted-foreground">/100</span></div>
              </div>
              <div className="min-w-[140px] flex-1 space-y-2"><Badge tone={BAND_TONE[result.band]}>{tx(`bands.${result.band}`)}</Badge><p className={`text-lg font-medium ${BAND_STYLE[result.band].label}`}>{t('scoreHelp')}</p><div className="h-2 overflow-hidden rounded-full bg-black/10"><div className={`h-full rounded-full ${BAND_STYLE[result.band].bar}`} style={{ width: `${result.score}%` }} /></div></div>
            </div>
            <Card className="mt-5 border-border/70 bg-background/60 p-4">
              <h2 className="text-sm font-semibold">{t('threeChecks.title')}</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {checks.map(({ key, title, body }) => (
                  <div key={key} className="rounded-lg border border-border/70 bg-card p-3">
                    <p className="text-sm font-semibold">{title}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{body}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{t('threeChecks.note')}</p>
            </Card>
          </Card>
          {(!s.extractionComplete || s.lowConfidenceCount > 0) && (
            <Alert className="border-notice-border bg-notice text-notice-foreground">
              <CircleAlert className="size-5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-semibold">{t('quality.title')}</p>
                {!s.extractionComplete && <p className="mt-1">{t('quality.incomplete')}</p>}
                {s.lowConfidenceCount > 0 && <p className="mt-1">{t('quality.uncertain', { count: s.lowConfidenceCount })}</p>}
              </div>
            </Alert>
          )}

          <Card className="p-4 sm:p-5">
            <h2 className="mb-3 text-xl">{t('flagsTitle')}</h2>
            {result.flags.length === 0 ? (
              <p className="text-sm text-muted-foreground">{t('noFlags')}</p>
            ) : (
              <ul className="space-y-3">
                {result.flags.map((f, i) => (
                  <li key={`${f.code}-${i}`} className="flex flex-wrap items-start gap-x-3 gap-y-2 rounded-lg border border-border bg-background/60 p-3">
                    <Badge tone={SEVERITY_TONE[f.severity]}>{tx(`severity.${f.severity}`)}</Badge>
                    <p className="min-w-[160px] flex-1 text-sm">{tx(`flags.${f.code}`, f.params)}</p>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          {result.owners.length > 0 && (
            <Card className="p-4 sm:p-5">
              <h2 className="mb-3 text-xl">{t('ownersTitle')}</h2>
              <ul className="divide-y divide-border rounded-md border border-border text-sm">
                {result.owners.map((o, i) => (
                  <li key={i} className="flex items-start justify-between gap-4 p-3">
                    <span className="min-w-0 break-words">{o.names || '—'}</span>
                    <span className="shrink-0 tabular-nums text-muted-foreground">
                      {o.shareNum ?? '—'}{o.sharePct !== null ? ` (${num.format(o.sharePct)}%)` : ''}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          )}
          {result.ownerUpdates.length > 0 && (
            <NakalResultTable
              id="nakal-ownerUpdates"
              title={t('ownerUpdatesTitle')}
              description={t('ownerUpdatesIntro')}
              highlighted
              columns={[t('tables.mutation'), t('tables.date'), t('tables.newOwners'), t('tables.share')]}
              rows={result.ownerUpdates.map((entry) => [entry.mutationNumber ?? t('tables.notRecorded'), entry.date ?? t('tables.notRecorded'), entry.names ?? t('tables.notRecorded'), entry.shareScope === 'inheritance' && entry.share
                ? (locale === 'hi' ? `विरासत के हिस्से का ${entry.share}` : `${entry.share} of the inherited share`)
                : entry.share ?? t('tables.notRecorded')])}
            />
          )}
          {result.khasras.length > 0 && (
            <NakalResultTable
              id="nakal-khasras"
              title={t('khasrasTitle')}
              columns={[t('tables.khasra'), t('tables.area'), t('tables.landClass'), t('tables.possession')]}
              rows={result.khasras.map((entry) => [entry.number ?? t('tables.notRecorded'), entry.area ?? t('tables.notRecorded'), entry.landClass ?? t('tables.notRecorded'), entry.possession ?? t('tables.notRecorded')])}
            />
          )}
          {result.mutations.length > 0 && (
            <NakalResultTable
              id="nakal-mutations"
              title={t('mutationsTitle')}
              columns={[t('tables.mutation'), t('tables.type'), t('tables.date'), t('tables.transferredArea'), t('tables.party'), t('tables.note')]}
              rows={result.mutations.map((entry) => [entry.number ?? t('tables.notRecorded'), entry.kind ?? t('tables.notRecorded'), entry.date ?? t('tables.notRecorded'), entry.area ?? t('tables.notRecorded'), entry.buyer ?? t('tables.notRecorded'), entry.note ?? t('tables.notRecorded')])}
            />
          )}
          {result.litigation.length > 0 && (
            <NakalResultTable
              id="nakal-litigation"
              title={t('litigationTitle')}
              columns={[t('tables.caseNo'), t('tables.caseType'), t('tables.court'), t('tables.filedOn'), t('tables.status')]}
              rows={result.litigation.map((entry) => [entry.caseNo ?? t('tables.notRecorded'), entry.caseType ?? t('tables.notRecorded'), entry.court ?? t('tables.notRecorded'), entry.filedOn ?? t('tables.notRecorded'), entry.status ?? t('tables.notRecorded')])}
            />
          )}


          <Card className="p-4 sm:p-5">
            <h2 className="mb-3 text-xl">{t('summary.title')}</h2>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
              {rows.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="break-words">{v ?? '—'}</dd>
                </div>
              ))}
            </dl>
          </Card>

          <p className="text-sm text-muted-foreground">{t('verify')}</p>
        </div>
      )}
    </section>
  );
}
