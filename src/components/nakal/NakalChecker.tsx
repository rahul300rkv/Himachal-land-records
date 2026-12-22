'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { CircleAlert, FileCheck2, FileUp, Loader2, ShieldCheck, Users, History, Gavel, MapPinned, FileText, Upload } from 'lucide-react';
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
          {/* Score and three checks */}
          <section className="overflow-hidden rounded-xl border border-[#D8E0E6] bg-white shadow-sm">
            <div className="flex flex-col gap-5 border-b border-[#D8E0E6] p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6">
              <div className="relative size-24 shrink-0 self-center sm:self-auto">
                <svg className="size-24 -rotate-90" viewBox="0 0 96 96" aria-hidden="true">
                  <circle cx="48" cy="48" r="40" fill="none" stroke="#E2E8ED" strokeWidth="8" />
                  <circle cx="48" cy="48" r="40" fill="none"
                    stroke={result.band === 'low' ? '#296A49' : result.band === 'moderate' ? '#A67C2E' : '#BA1A1A'}
                    strokeWidth="8" strokeDasharray="251.2" strokeDashoffset={251.2 * (1 - result.score / 100)}
                    strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-serif text-[28px] font-semibold leading-none tabular-nums" style={{ color: result.band === 'low' ? '#296A49' : result.band === 'moderate' ? '#7D5808' : '#BA1A1A' }}>{result.score}</span>
                  <span className="mt-1 text-[11px] font-semibold text-[#5A4D5B]">/100</span>
                </div>
              </div>
              <div className="min-w-0 flex-1 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className={result.band === 'low' ? 'border-0 bg-[#E8F3ED] text-[#003921]' : result.band === 'moderate' ? 'border-0 bg-[#FFEED9] text-[#422C00]' : 'border-0 bg-[#FFDAD6] text-[#93000A]'}>
                    {tx(`bands.${result.band}`)}
                  </Badge>
                  {s.khata && <span className="text-xs font-semibold text-[#5A4D5B]">{t('summary.khata')}: {s.khata}</span>}
                  {(s.village || s.tehsil) && <span className="text-xs text-[#5A4D5B]">{[s.village, s.tehsil].filter(Boolean).join(' · ')}</span>}
                </div>
                <h2 className="font-serif text-xl font-semibold leading-snug text-[#2B102D] sm:text-[22px]">{t('scoreHelp')}</h2>
                <div className="h-2.5 overflow-hidden rounded-full bg-[#E2E8ED]" role="progressbar" aria-valuenow={result.score} aria-valuemin={0} aria-valuemax={100} aria-label={`Document review score ${result.score} out of 100`}>
                  <div className="h-full rounded-full transition-[width]" style={{ width: `${result.score}%`, backgroundColor: result.band === 'low' ? '#296A49' : result.band === 'moderate' ? '#A67C2E' : '#BA1A1A' }} />
                </div>
                <p className="text-xs leading-5 text-[#5A4D5B]">{t('verify')}</p>
              </div>
            </div>
            <div className="flex flex-col gap-4 bg-[#F8FAFB] p-5 sm:p-6">
              <h3 className="font-serif text-lg font-semibold text-[#2B102D]">{t('threeChecks.title')}</h3>
              <div className="grid items-stretch gap-3 md:grid-cols-3">
                {checks.map(({ key, title, body }, index) => {
                  const Icon = index === 0 ? Users : index === 1 ? History : Gavel;
                  const count = index === 0 ? s.shareHolders : index === 1 ? s.mutationCount : s.pendingCases;
                  const tone = index === 2 && count > 0 ? 'bg-[#FFDAD6] text-[#93000A]' : index === 1 ? 'bg-[#FFEED9] text-[#422C00]' : 'bg-[#F5EFF5] text-[#2B102D]';
                  return (
                    <div key={key} className="flex h-full flex-col gap-2 rounded-lg border border-[#D8E0E6] bg-white p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-[#2B102D]">{title}</span>
                        <span className={`rounded px-2 py-0.5 text-xs font-semibold tabular-nums ${tone}`}>{count}</span>
                      </div>
                      <p className="text-[13px] leading-5 text-[#5A4D5B]">{body}</p>
                      <span className={`mt-auto inline-flex size-8 items-center justify-center rounded-md ${tone}`}><Icon className="size-4" aria-hidden="true" /></span>
                    </div>
                  );
                })}
              </div>
              <p className="text-xs leading-5 text-[#5A4D5B]">{t('threeChecks.note')}</p>
            </div>
          </section>

          {(!s.extractionComplete || s.lowConfidenceCount > 0) && (
            <Alert className="border-[#D8B76B] bg-[#FFF8E9] text-[#422C00]">
              <CircleAlert className="size-5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-semibold">{t('quality.title')}</p>
                {!s.extractionComplete && <p className="mt-1 text-sm">{t('quality.incomplete')}</p>}
                {s.lowConfidenceCount > 0 && <p className="mt-1 text-sm">{t('quality.uncertain', { count: s.lowConfidenceCount })}</p>}
              </div>
            </Alert>
          )}

          {/* Findings */}
          <section className="rounded-xl border border-[#D8E0E6] bg-white p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-serif text-xl font-semibold text-[#2B102D]">{t('flagsTitle')}</h2>
              <span className="text-xs font-semibold tabular-nums text-[#5A4D5B]">{result.flags.length} {locale === 'hi' ? 'जाँच' : 'findings'}</span>
            </div>
            {result.flags.length === 0 ? (
              <p className="rounded-lg border border-[#D8E0E6] bg-[#F8FAFB] p-4 text-sm text-[#5A4D5B]">{t('noFlags')}</p>
            ) : (
              <ul className="space-y-2">
                {result.flags.map((f, i) => {
                  const tone = f.severity === 'critical' ? 'bg-[#FFDAD6] text-[#93000A]' : f.severity === 'high' ? 'bg-[#FFEED9] text-[#422C00]' : f.severity === 'medium' ? 'bg-[#F5EFF5] text-[#2B102D]' : 'bg-[#E2E8ED] text-[#2B102D]';
                  return (
                    <li key={`${f.code}-${i}`} className="flex flex-col gap-2 rounded-lg border border-[#D8E0E6] bg-[#F8FAFB] p-3 sm:flex-row sm:items-start">
                      <span className={`inline-flex w-fit shrink-0 items-center rounded-full px-3 py-1 text-[11px] font-bold ${tone}`}>{tx(`severity.${f.severity}`)}</span>
                      <p className="min-w-0 flex-1 text-sm leading-6 text-[#2B102D]">{tx(`flags.${f.code}`, f.params)}</p>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          {/* Owners and recorded shares */}
          {result.owners.length > 0 && (
            <section className="rounded-xl border border-[#D8E0E6] bg-white p-5 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif text-xl font-semibold text-[#2B102D]">{t('ownersTitle')}</h2>
                <span className="text-xs font-semibold text-[#5A4D5B]">{result.owners.length} {locale === 'hi' ? 'हिस्सेदार' : 'share holders'}</span>
              </div>
              <ul className="overflow-hidden rounded-lg border border-[#D8E0E6]">
                {result.owners.map((o, i) => (
                  <li key={i} className={`flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between ${i % 2 ? 'bg-[#F8FAFB]' : 'bg-white'}`}>
                    <span className="min-w-0 break-words text-sm leading-6 text-[#2B102D]">{o.names || '—'}</span>
                    <div className="flex shrink-0 items-center gap-3">
                      <div className="h-2 w-24 overflow-hidden rounded-full bg-[#E2E8ED]">
                        <div className="h-full rounded-full bg-[#2B102D]" style={{ width: `${Math.max(0, Math.min(100, o.sharePct ?? 0))}%` }} />
                      </div>
                      <span className="w-28 text-right text-xs font-semibold tabular-nums text-[#2B102D]">{o.shareNum ?? '—'}{o.sharePct !== null ? ` (${num.format(o.sharePct)}%)` : ''}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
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

          {/* Record details */}
          <section className="rounded-xl border border-[#D8E0E6] bg-white p-5 sm:p-6">
            <h2 className="mb-4 font-serif text-xl font-semibold text-[#2B102D]">{t('summary.title')}</h2>
            <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {rows.map(([k, v]) => (
                <div key={k} className="min-w-0 rounded-md border border-[#D8E0E6] bg-[#F8FAFB] p-3">
                  <dt className="text-[11px] font-semibold leading-4 text-[#5A4D5B]">{k}</dt>
                  <dd className="mt-1 break-words text-sm font-semibold leading-5 tabular-nums text-[#2B102D]">{v ?? '—'}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 flex items-start gap-2 border-t border-[#D8E0E6] pt-4 text-xs leading-5 text-[#5A4D5B]">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[#296A49]" aria-hidden="true" />
              {t('verify')}
            </p>
          </section>
        </div>
      )}
    </section>
  );
}
