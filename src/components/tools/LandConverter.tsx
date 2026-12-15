'use client';

import { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowLeftRight } from 'lucide-react';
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

function parseHectareAreCentiare(input: string): number | null {
  const parts = input.trim().split(/[-–—]/).map((part) => part.trim());
  if (parts.length !== 3 || parts.some((part) => !/^\d+$/.test(part))) return null;
  const [hectares, ares, centiares] = parts.map(Number);
  if (ares >= 100 || centiares >= 100) return null;
  return hectares * 10000 + ares * 100 + centiares;
}

export function LandConverter() {
  const t = useTranslations('Converter');
  const u = useTranslations('Units');
  const locale = useLocale();
  const [value, setValue] = useState('1');
  const [from, setFrom] = useState<Unit>('kanal');
  const [to, setTo] = useState<Unit>('marla');
  const [hac, setHac] = useState('0-08-09');
  const hacSqM = useMemo(() => parseHectareAreCentiare(hac), [hac]);
  const hacSqFt = hacSqM === null ? null : hacSqM / SQ_M_PER_UNIT.sq_ft;
  const fmt = (n: number) => new Intl.NumberFormat(locale === 'hi' ? 'hi-IN' : 'en-IN', {
    maximumFractionDigits: 4,
  }).format(n);

  const result = useMemo(() => {
    const amount = Number(value);
    if (!value.trim() || !Number.isFinite(amount) || amount < 0) return null;
    const converted = amount * SQ_M_PER_UNIT[from] / SQ_M_PER_UNIT[to];
    return Number.isFinite(converted) ? converted : null;
  }, [value, from, to]);

  const selectClass = 'h-12 w-full min-w-0 rounded-md border border-input bg-background px-3 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

  return (
    <section aria-label={t('title')} className="space-y-5">
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-6">
          <div>
            <p className="text-sm font-semibold">{locale === 'hi' ? 'क्षेत्रफल रूपांतरण' : 'Area conversion'}</p>
            <p className="text-xs text-muted-foreground">{locale === 'hi' ? 'इकाई चुनें और मान दर्ज करें' : 'Choose units and enter an amount'}</p>
          </div>
          <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">HP land units</span>
        </div>

        <div className="grid gap-3 p-4 sm:grid-cols-[minmax(0,1fr)_48px_minmax(0,1fr)] sm:items-center sm:gap-2 sm:p-6">
          <div className="min-w-0 rounded-xl border border-border bg-background p-4 transition-colors focus-within:border-primary/50">
            <div className="mb-3 flex items-center justify-between gap-2">
              <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground" htmlFor="conv-from">{t('from')}</Label>
              <span className="text-xs text-muted-foreground">{locale === 'hi' ? 'मूल इकाई' : 'Input unit'}</span>
            </div>
            <select id="conv-from" aria-label={t('from')} className={selectClass + ' h-10 rounded-lg border-border bg-muted/40 text-sm font-semibold'} value={from} onChange={(e) => setFrom(e.target.value as Unit)}>
              {UNITS.map((unit) => <option key={unit} value={unit}>{u(unit)}</option>)}
            </select>
            <Label className="mt-4 block text-xs text-muted-foreground" htmlFor="conv-value">{t('value')}</Label>
            <Input id="conv-value" type="number" inputMode="decimal" min={0} step="any"
              className="mt-1 h-12 border-0 bg-transparent px-0 text-3xl font-semibold tabular-nums shadow-none focus-visible:ring-0"
              value={value} onChange={(e) => setValue(e.target.value)} />
          </div>

          <button type="button" aria-label={locale === 'hi' ? 'इकाइयाँ बदलें' : 'Swap units'}
            onClick={() => { setFrom(to); setTo(from); }}
            className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-sm transition hover:border-primary hover:bg-primary/5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:h-11 sm:w-11">
            <ArrowLeftRight aria-hidden="true" className="h-4 w-4" />
          </button>

          <div className="min-w-0 rounded-xl border border-primary/30 bg-primary/[0.045] p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground" htmlFor="conv-to">{t('to')}</Label>
              <span className="text-xs font-medium text-primary">{locale === 'hi' ? 'परिणाम' : 'Result'}</span>
            </div>
            <select id="conv-to" aria-label={t('to')} className={selectClass + ' h-10 rounded-lg border-primary/20 bg-background text-sm font-semibold'} value={to} onChange={(e) => setTo(e.target.value as Unit)}>
              {UNITS.map((unit) => <option key={unit} value={unit}>{u(unit)}</option>)}
            </select>
            <p className="mt-4 min-h-12 break-all text-3xl font-bold leading-tight tabular-nums tracking-tight text-primary" role="status" aria-live="polite" aria-atomic="true">
              {result === null ? '—' : fmt(result)}
            </p>
            <p className="text-xs font-medium text-muted-foreground">{u(to)}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted/30 px-4 py-3 text-xs text-muted-foreground sm:px-6">
          <span>{from === 'kanal' && to === 'marla'
            ? (locale === 'hi' ? '1 कनाल = 20 मरला' : '1 kanal = 20 marla')
            : (locale === 'hi' ? 'परिणाम तुरंत अपडेट होता है' : 'Result updates instantly')}</span>
          <span>{locale === 'hi' ? 'केवल गणितीय संदर्भ' : 'For calculation reference'}</span>
        </div>
      </div>

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {result === null ? t('enterValue') : t('result', { value: fmt(Number(value)), from: u(from), result: fmt(result), to: u(to) })}
      </div>

      <section aria-labelledby="converter-hac-heading" className="space-y-4 rounded-xl border border-primary/25 bg-primary/5 p-5 sm:p-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">eHimBhoomi Jamabandi helper</p>
          <h3 id="converter-hac-heading" className="mt-2 text-xl font-semibold">
            {locale === 'hi' ? 'हेक्टेयर–आर–सेंटीआर (H-A-C) कन्वर्टर' : 'Hectare–Are–Centiare (H-A-C) converter'}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {locale === 'hi'
              ? 'जमाबंदी में दिया गया तीन भागों वाला क्षेत्रफल यहाँ दर्ज करें। उदाहरण: 0-08-09 = 0 हेक्टेयर + 8 आर + 9 सेंटीआर = 809 वर्ग मीटर।'
              : 'Enter the three-part area exactly as it appears in the Jamabandi. Example: 0-08-09 = 0 hectares + 8 ares + 9 centiares = 809 square metres.'}
          </p>
        </div>
        <div>
          <Label htmlFor="conv-hac">{locale === 'hi' ? 'जमाबंदी क्षेत्रफल (H-A-C)' : 'Jamabandi area (H-A-C)'}</Label>
          <Input id="conv-hac" type="text" inputMode="numeric" value={hac} onChange={(e) => setHac(e.target.value)}
            placeholder="0-08-09" className="mt-2 h-12 font-mono text-lg" aria-describedby="conv-hac-help" />
          <p id="conv-hac-help" className="mt-2 text-xs text-muted-foreground">
            {locale === 'hi' ? 'प्रारूप: हेक्टेयर-आर-सेंटीआर। आर और सेंटीआर 00 से 99 तक होने चाहिए।' : 'Format: hectares-ares-centiares. Ares and centiares must each be between 00 and 99.'}
          </p>
        </div>
        {hacSqFt === null ? (
          <p role="alert" className="text-sm text-destructive">
            {locale === 'hi' ? 'मान सही प्रारूप में दर्ज करें, जैसे 0-08-09।' : 'Enter a valid value, for example 0-08-09.'}
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              [locale === 'hi' ? 'वर्ग मीटर' : 'Square metres', new Intl.NumberFormat(locale === 'hi' ? 'hi-IN' : 'en-IN', { maximumFractionDigits: 4 }).format(hacSqM!) + ' m²'],
              [locale === 'hi' ? 'वर्ग फुट' : 'Square feet', new Intl.NumberFormat(locale === 'hi' ? 'hi-IN' : 'en-IN', { maximumFractionDigits: 4 }).format(hacSqFt) + ' sq ft'],
              [locale === 'hi' ? 'बीघा (संदर्भ)' : 'Bigha (reference)', new Intl.NumberFormat(locale === 'hi' ? 'hi-IN' : 'en-IN', { maximumFractionDigits: 4 }).format(hacSqM! / SQ_M_PER_UNIT.bigha)],
              [locale === 'hi' ? 'कनाल (संदर्भ)' : 'Kanal (reference)', new Intl.NumberFormat(locale === 'hi' ? 'hi-IN' : 'en-IN', { maximumFractionDigits: 4 }).format(hacSqM! / SQ_M_PER_UNIT.kanal)],
            ].map(([label, result]) => (
              <div key={label} className="rounded-lg border border-border bg-background p-3">
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="mt-1 break-all text-lg font-semibold tabular-nums">{result}</p>
              </div>
            ))}
          </div>
        )}
        <p className="text-xs leading-relaxed text-muted-foreground">
          {locale === 'hi'
            ? 'यह केवल गणितीय रूपांतरण है। बीघा/कनाल की स्थानीय माप अलग हो सकती है; प्रमाणित जमाबंदी और पटवारी/तहसील से पुष्टि करें।'
            : 'This is a mathematical conversion only. Local Bigha/Kanal conventions may differ; verify against the certified Jamabandi and with the Patwari/Tehsil office.'}
        </p>
      </section>
    </section>
  );
}
