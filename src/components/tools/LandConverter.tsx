'use client';

import { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowLeftRight, Check, Copy } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

/** Commonly stated Himachal standards. District practice can vary; this tool does not infer a district standard. */
const SQ_M_PER_UNIT = {
  marla: 19.19754225,
  kanal: 19.19754225 * 20,
  karam: 1.4605,
  sq_karam: 2.13306025,
  biswansi: 2.02322176,
  biswa: 40.4644352,
  bigha: 809.288704,
  ghumao: 3071.60676,
  sq_m: 1,
  sq_ft: 0.09290304,
} as const;
type Unit = keyof typeof SQ_M_PER_UNIT;
const UNITS: Unit[] = ['marla', 'kanal', 'karam', 'sq_karam', 'biswansi', 'biswa', 'bigha', 'ghumao', 'sq_m', 'sq_ft'];

function parseHectareAreCentiare(input: string): [number, number, number] | null {
  const parts = input.trim().split(/[-–—]/).map((part) => part.trim());
  if (parts.length !== 3 || parts.some((part) => !/^\\d+$/.test(part))) return null;
  const [hectares, ares, centiares] = parts.map(Number);
  if (ares >= 100 || centiares >= 100) return null;
  return [hectares, ares, centiares];
}

export function LandConverter() {
  const t = useTranslations('Converter');
  const u = useTranslations('Units');
  const locale = useLocale();
  const [value, setValue] = useState('1');
  const [from, setFrom] = useState<Unit>('kanal');
  const [to, setTo] = useState<Unit>('marla');
  const [hac, setHac] = useState('0-08-09');
  const [copied, setCopied] = useState(false);
  const hacParts = useMemo(() => parseHectareAreCentiare(hac), [hac]);
  const hacSqM = hacParts === null ? null : hacParts[0] * 10000 + hacParts[1] * 100 + hacParts[2];
  const hacSqFt = hacSqM === null ? null : hacSqM / SQ_M_PER_UNIT.sq_ft;
  const fmt = (n: number) => new Intl.NumberFormat(locale === 'hi' ? 'hi-IN' : 'en-IN', {
    maximumFractionDigits: 4,
  }).format(n);

  const amount = Number(value);
  const result = useMemo(() => {
    if (!value.trim() || !Number.isFinite(amount) || amount < 0) return null;
    const converted = amount * SQ_M_PER_UNIT[from] / SQ_M_PER_UNIT[to];
    return Number.isFinite(converted) ? converted : null;
  }, [value, amount, from, to]);
  const sqm = value.trim() && Number.isFinite(amount) && amount >= 0 ? amount * SQ_M_PER_UNIT[from] : null;
  const ratio = SQ_M_PER_UNIT[from] / SQ_M_PER_UNIT[to];

  const selectBaseClass = 'h-11 w-full min-w-0 rounded-md px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2';
  const fromSelectClass = `${selectBaseClass} border-[#A67C2E]/50 bg-[#A67C2E]/[0.08] text-[#805D1F] focus-visible:ring-[#A67C2E]`;
  const toSelectClass = `${selectBaseClass} border-tertiary/50 bg-tertiary/[0.08] text-tertiary focus-visible:ring-tertiary`;
  const presetClass = 'rounded-full border border-border bg-muted/50 px-3 py-1.5 text-xs font-semibold text-muted-foreground transition hover:border-primary hover:bg-primary/5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary';
  const copyResult = async () => {
    if (result === null) return;
    try {
      await navigator.clipboard.writeText(`${fmt(result)} ${u(to)}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section aria-label={t('title')} className="space-y-7">
      <div className="rounded-xl border border-border bg-card p-4 shadow-sm sm:p-6 lg:p-7">
        <div className="flex flex-col gap-4 border-b border-border pb-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-semibold text-foreground sm:text-2xl">
                {locale === 'hi' ? 'क्षेत्रफल रूपांतरण' : 'Area conversion'}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {locale === 'hi' ? 'इकाई चुनें और मान दर्ज करें' : 'Choose units and enter an amount'}
              </p>
            </div>
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">HP land units</span>
          </div>
          <div className="flex flex-wrap gap-2" aria-label={locale === 'hi' ? 'त्वरित रूपांतरण' : 'Quick conversions'}>
            <button type="button" className={presetClass} onClick={() => { setValue('1'); setFrom('kanal'); setTo('marla'); }}>1 kanal → marla</button>
            <button type="button" className={presetClass} onClick={() => { setValue('1'); setFrom('bigha'); setTo('sq_ft'); }}>1 bigha → sq ft</button>
            <button type="button" className={presetClass} onClick={() => { setValue('1'); setFrom('kanal'); setTo('sq_m'); }}>1 kanal → sq m</button>
            <button type="button" className={presetClass} onClick={() => { setValue('1'); setFrom('biswa'); setTo('sq_ft'); }}>1 biswa → sq ft</button>
          </div>
        </div>

        <div className="grid gap-3 py-5 sm:grid-cols-[minmax(0,1fr)_44px_minmax(0,1fr)] sm:items-center sm:gap-3">
          <div className="min-w-0 rounded-lg border border-border bg-muted/35 p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <Label className="text-xs font-bold uppercase tracking-wider text-[#A67C2E]" htmlFor="conv-from">{t('from')}</Label>
              <span className="text-right text-[11px] text-muted-foreground">
                {from === 'sq_m' ? 'Metric SI unit' : from === 'sq_ft' ? 'Imperial unit' : from === 'bigha' || from === 'biswa' || from === 'biswansi' ? '56″ karam standard' : '57.5″ karam standard'}
              </span>
            </div>
            <select id="conv-from" aria-label={t('from')} className={fromSelectClass} value={from} onChange={(e) => setFrom(e.target.value as Unit)}>
              {UNITS.map((unit) => <option key={unit} value={unit}>{u(unit)}</option>)}
            </select>
            <Label className="mb-1 mt-4 block text-xs font-semibold text-muted-foreground" htmlFor="conv-value">{t('value')}</Label>
            <Input id="conv-value" type="number" inputMode="decimal" min={0} step="any"
              className="h-12 border-border bg-background px-3 font-display text-2xl font-semibold tabular-nums shadow-none focus-visible:ring-1 focus-visible:ring-primary"
              value={value} onChange={(e) => setValue(e.target.value)} />
          </div>

          <button type="button" aria-label={locale === 'hi' ? 'इकाइयाँ बदलें' : 'Swap units'}
            onClick={() => { setFrom(to); setTo(from); }}
            className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <ArrowLeftRight aria-hidden="true" className="h-4 w-4" />
          </button>

          <div className="min-w-0 rounded-lg border border-primary/25 bg-primary/[0.055] p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <Label className="text-xs font-bold uppercase tracking-wider text-tertiary" htmlFor="conv-to">{t('to')}</Label>
              <span className="text-right text-[11px] text-muted-foreground">
                {to === 'sq_m' ? 'Metric SI unit' : to === 'sq_ft' ? 'Imperial unit' : to === 'bigha' || to === 'biswa' || to === 'biswansi' ? '56″ karam standard' : '57.5″ karam standard'}
              </span>
            </div>
            <select id="conv-to" aria-label={t('to')} className={toSelectClass} value={to} onChange={(e) => setTo(e.target.value as Unit)}>
              {UNITS.map((unit) => <option key={unit} value={unit}>{u(unit)}</option>)}
            </select>
            <div className="mt-3 flex min-h-[60px] items-center justify-between gap-2 rounded-md border border-primary/20 bg-background px-3 py-2.5">
              <div className="min-w-0">
                <p className="break-all font-display text-2xl font-semibold leading-tight tracking-tight text-primary tabular-nums" role="status" aria-live="polite" aria-atomic="true">
                  {result === null ? '—' : fmt(result)}
                </p>
                <p className="mt-1 text-xs font-semibold text-muted-foreground">{u(to)}</p>
              </div>
              <button type="button" onClick={copyResult} disabled={result === null}
                aria-label={locale === 'hi' ? 'परिणाम कॉपी करें' : 'Copy converted result'}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-muted/50 text-muted-foreground transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40">
                {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            [locale === 'hi' ? 'वर्ग मीटर' : 'Square metres', sqm === null ? '—' : `${fmt(sqm)} m²`],
            [locale === 'hi' ? 'वर्ग फुट' : 'Square feet', sqm === null ? '—' : `${fmt(sqm / SQ_M_PER_UNIT.sq_ft)} sq ft`],
            ['Bigha (56″ ref)', sqm === null ? '—' : fmt(sqm / SQ_M_PER_UNIT.bigha)],
            ['Biswa (56″ ref)', sqm === null ? '—' : fmt(sqm / SQ_M_PER_UNIT.biswa)],
          ].map(([label, output]) => (
            <div key={label} className="min-w-0 rounded-md border border-border bg-muted/35 px-3 py-2.5">
              <p className="text-[11px] font-semibold text-muted-foreground">{label}</p>
              <p className="mt-1 break-words text-sm font-semibold tabular-nums text-foreground">{output}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
          <span className="font-semibold text-foreground">1 {u(from)} = {fmt(ratio)} {u(to)}</span>
          <span>{locale === 'hi' ? 'केवल गणना के संदर्भ के लिए' : 'For calculation reference'}</span>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-4 shadow-sm sm:p-6 lg:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#A67C2E]">eHimBhoomi Jamabandi helper</p>
            <h2 id="converter-hac-heading" className="mt-2 font-display text-xl font-semibold text-foreground sm:text-2xl">
              {locale === 'hi' ? 'हेक्टेयर–आर–सेंटीआर (H-A-C) कन्वर्टर' : 'Hectare–Are–Centiare (H-A-C) converter'}
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {locale === 'hi'
                ? 'जमाबंदी में दिया गया तीन भागों वाला क्षेत्रफल यहाँ दर्ज करें। उदाहरण: 0-08-09 = 0 हेक्टेयर + 8 आर + 9 सेंटीआर = 809 वर्ग मीटर।'
                : 'Enter the three-part area exactly as it appears in the Jamabandi. Example: 0-08-09 = 0 hectares + 8 ares + 9 centiares = 809 square metres.'}
            </p>
          </div>
          <span className="rounded-full bg-tertiary/10 px-3 py-1 text-xs font-semibold text-tertiary">Metric Jamabandi</span>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center">
          <div>
            <Label htmlFor="conv-hac" className="text-sm font-semibold">{locale === 'hi' ? 'जमाबंदी क्षेत्रफल (H-A-C)' : 'Jamabandi area (H-A-C)'}</Label>
            <Input id="conv-hac" type="text" inputMode="text" autoComplete="off" autoCapitalize="off" spellCheck={false} value={hac} onChange={(e) => setHac(e.target.value)}
              placeholder="0-08-09" className="mt-2 h-12 border-border bg-muted/30 font-mono text-lg focus-visible:ring-primary" aria-describedby="conv-hac-help" />
            <p id="conv-hac-help" className="mt-2 text-xs leading-5 text-muted-foreground">
              {locale === 'hi' ? 'प्रारूप: हेक्टेयर-आर-सेंटीआर। आर और सेंटीआर 00 से 99 तक होने चाहिए।' : 'Format: hectares-ares-centiares. Ares and centiares must each be between 00 and 99.'}
            </p>
          </div>

          {hacParts === null ? (
            <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
              {locale === 'hi' ? 'मान सही प्रारूप में दर्ज करें, जैसे 0-08-09।' : 'Enter a valid value, for example 0-08-09.'}
            </p>
          ) : (
            <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-muted/35 p-3">
              {[
                [locale === 'hi' ? 'हेक्टेयर' : 'Hectares', `${fmt(hacParts[0])} ha`, `${fmt(hacParts[0] * 10000)} m²`],
                [locale === 'hi' ? 'आर' : 'Ares', `${fmt(hacParts[1])} ares`, `${fmt(hacParts[1] * 100)} m²`],
                [locale === 'hi' ? 'सेंटीआर' : 'Centiares', `${fmt(hacParts[2])} ca`, `${fmt(hacParts[2])} m²`],
              ].map(([label, part, area], index) => (
                <div key={label} className="min-w-[92px] flex-1 rounded-md border border-border bg-background px-3 py-3">
                  <p className="text-[11px] font-semibold text-muted-foreground">{label}</p>
                  <p className="mt-1 text-sm font-semibold tabular-nums text-foreground">{part}</p>
                  <p className="mt-1 text-xs tabular-nums text-muted-foreground">{area}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {hacSqFt !== null && (
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              [locale === 'hi' ? 'वर्ग मीटर' : 'Square metres', `${fmt(hacSqM!)} m²`, true],
              [locale === 'hi' ? 'वर्ग फुट' : 'Square feet', `${fmt(hacSqFt)} sq ft`, true],
              [locale === 'hi' ? 'बीघा (संदर्भ)' : 'Bigha (reference)', fmt(hacSqM! / SQ_M_PER_UNIT.bigha), false],
              [locale === 'hi' ? 'कनाल (संदर्भ)' : 'Kanal (reference)', fmt(hacSqM! / SQ_M_PER_UNIT.kanal), false],
            ].map(([label, output, prominent]) => (
              <div key={String(label)} className={`min-w-0 rounded-lg border p-3 ${prominent ? 'border-primary/20 bg-primary/5' : 'border-border bg-muted/30'}`}>
                <p className="text-xs font-semibold text-muted-foreground">{label}</p>
                <p className={`mt-1 break-words font-display text-lg font-semibold tabular-nums ${prominent ? 'text-primary' : 'text-foreground'}`}>{output}</p>
                {prominent && <p className="mt-1 text-[10px] font-semibold text-primary">{locale === 'hi' ? 'सटीक मीट्रिक गणना' : 'Exact metric calculation'}</p>}
              </div>
            ))}
          </div>
        )}
        <p className="mt-4 text-xs leading-5 text-muted-foreground">
          {locale === 'hi'
            ? 'यह केवल गणितीय रूपांतरण है। बीघा/कनाल की स्थानीय माप अलग हो सकती है; प्रमाणित जमाबंदी और पटवारी/तहसील से पुष्टि करें।'
            : 'This is a mathematical conversion only. Local Bigha/Kanal conventions may differ; verify against the certified Jamabandi and with the Patwari/Tehsil office.'}
        </p>
      </div>
    </section>
  );
}
