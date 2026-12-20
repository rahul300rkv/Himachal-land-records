'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { estimateRegistrationFee, estimateStampDuty, type Deed } from '@/lib/stamp-duty';
import type { StampDutyCopy } from '@/lib/stamp-duty-copy';

export function StampDutyCalculator({ copy, locale }: { copy: StampDutyCopy; locale: string }) {
  const [deed, setDeed] = useState<Deed>('sale');
  const [market, setMarket] = useState('');
  const [consideration, setConsideration] = useState('');
  const [fee, setFee] = useState('');
  const [earlierValue, setEarlierValue] = useState('');
  const [years, setYears] = useState('');
  const [woman, setWoman] = useState(false);
  const [familyGift, setFamilyGift] = useState(false);
  const [section118, setSection118] = useState(false);
  const [indefinite, setIndefinite] = useState(false);
  const [exemptLease, setExemptLease] = useState(false);

  const useConsideration = deed === 'sale' || (deed === 'lease' && indefinite);
  const standardTransfer = (deed === 'sale' && !section118) || (deed === 'gift' && !familyGift);
  const values = [market, fee, useConsideration ? consideration : '', standardTransfer ? earlierValue : ''];
  const valid = Number(market) > 0
    && values.every((value) => Number.isFinite(Number(value)) && Number(value) >= 0)
    && (deed !== 'lease' || indefinite || exemptLease || (Number(years) > 0 && Number.isFinite(Number(years))));

  const estimate = valid ? estimateStampDuty({
    deed,
    market: Number(market),
    consideration: Number(consideration),
    woman,
    familyGift,
    section118,
    leaseYears: Number(years),
    indefinite,
    earlierValue: standardTransfer ? Number(earlierValue) : 0,
  }) : null;
  const duty = deed === 'lease' && exemptLease ? 0 : estimate?.duty;
  const registration = estimate
    ? (fee === '' ? estimateRegistrationFee(deed, estimate.value, deed === 'lease' && exemptLease) : Number(fee))
    : null;
  const total = registration !== null && duty !== undefined ? registration + duty : null;
  const money = new Intl.NumberFormat(locale === 'hi' ? 'hi-IN' : 'en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });

  const changeDeed = (next: Deed) => {
    setDeed(next);
    setConsideration('');
    setEarlierValue('');
    setSection118(false);
    setExemptLease(false);
    setFamilyGift(false);
    setFee('');
  };

  const rateDescription = deed === 'gift' && familyGift
    ? copy.faq[3][1]
    : deed === 'lease' && exemptLease
        ? copy.exempt
        : section118
          ? copy.section118Title
      : estimate?.linked
        ? copy.linked
        : estimate && estimate.rate === 8
          ? copy.rateNote
          : copy.ratesIntro;

  return (
    <section id="calculator-workspace" aria-labelledby="calculator-heading" className="scroll-mt-24 mt-7">
      <div className="grid items-start gap-5 lg:grid-cols-12 lg:gap-6">
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm lg:col-span-7">
          <div className="border-b border-border bg-muted/30 px-4 py-4 sm:px-6 lg:px-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="h-0.5 w-7 rounded-full bg-primary" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
              Schedule I-A · Act No. 17 of 2026
            </span>
          </div>
          <h2 id="calculator-heading" className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            {copy.deed}
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">{copy.marketHelp}</p>
          </div>

          <div className="px-4 pb-5 sm:px-6 sm:pb-6 lg:px-7">
          <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-border bg-muted/70 p-1" role="group" aria-label={copy.deed}>
            {([
              ['sale', copy.sale, '▤'],
              ['gift', copy.gift, '♡'],
              ['lease', copy.lease, '▦'],
            ] as const).map(([value, label, icon]) => (
              <button
                key={value}
                type="button"
                aria-pressed={deed === value}
                onClick={() => changeDeed(value)}
                className={`flex min-h-12 flex-col items-center justify-center gap-1 rounded-lg px-2 py-2 text-center text-xs font-semibold transition-colors sm:flex-row sm:text-sm ${deed === value ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:bg-background hover:text-foreground'}`}
              >
                <span aria-hidden="true" className="text-base">{icon}</span>
                {label}
              </button>
            ))}
          </div>

          <div className="grid gap-5 pt-5 sm:grid-cols-2">
            {deed === 'lease' && (
              <label className="grid content-start gap-2 text-sm font-semibold text-foreground sm:col-span-2">
                {copy.term}
                <Select value={indefinite ? 'indefinite' : 'fixed'} onChange={(event) => {
                  setIndefinite(event.target.value === 'indefinite');
                  setYears('');
                  setConsideration('');
                }}>
                  <option value="fixed">{copy.fixed}</option>
                  <option value="indefinite">{copy.indefinite}</option>
                </Select>
              </label>
            )}
            <label className="grid content-start gap-2 text-sm font-semibold text-foreground">
              {copy.market}
              <Input type="number" min="1" step="any" inputMode="decimal" value={market} onChange={(event) => setMarket(event.target.value)} />
              <span className="text-xs font-normal leading-relaxed text-muted-foreground">{copy.marketHelp}</span>
            </label>
            {useConsideration && (
              <label className="grid content-start gap-2 text-sm font-semibold text-foreground">
                {deed === 'lease' ? copy.leaseAmount : copy.consideration}
                <Input type="number" min="0" step="any" inputMode="decimal" value={consideration} onChange={(event) => setConsideration(event.target.value)} />
                <span className="text-xs font-normal leading-relaxed text-muted-foreground">{copy.considerationHelp}</span>
              </label>
            )}
            {deed === 'lease' && !indefinite && (
              <label className="grid content-start gap-2 text-sm font-medium">
                {copy.years}
                <Input type="number" min="1" step="1" inputMode="numeric" value={years} onChange={(event) => setYears(event.target.value)} />
              </label>
            )}
            {deed === 'gift' && (
              <label className="flex min-h-14 items-start gap-3 rounded-xl border border-border bg-muted/40 p-4 text-sm leading-relaxed transition-colors hover:bg-muted/70 sm:col-span-2">
                <input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-primary" checked={familyGift} onChange={(event) => setFamilyGift(event.target.checked)} />
                <span>{copy.family}</span>
              </label>
            )}
            {deed !== 'gift' && (
              <label className="flex min-h-14 items-start gap-3 rounded-xl border border-border bg-muted/40 p-4 text-sm leading-relaxed transition-colors hover:bg-muted/70 sm:col-span-2">
                <input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-primary" checked={section118} onChange={(event) => {
                  setSection118(event.target.checked);
                  if (event.target.checked) setExemptLease(false);
                }} />
                <span>{copy.section118}</span>
              </label>
            )}
            {deed === 'lease' && !section118 && (
              <label className="flex min-h-12 items-start gap-3 rounded-xl border bg-muted/30 p-3 text-sm sm:col-span-2">
                <input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-primary" checked={exemptLease} onChange={(event) => setExemptLease(event.target.checked)} />
                <span>{copy.exempt}</span>
              </label>
            )}
            {standardTransfer && (
              <>
                <label className="grid content-start gap-2 text-sm font-medium">
                  {copy.recipient}
                  <Select value={woman ? 'woman' : 'other'} onChange={(event) => setWoman(event.target.value === 'woman')}>
                    <option value="other">{copy.other}</option>
                    <option value="woman">{copy.woman}</option>
                  </Select>
                </label>
                <label className="grid content-start gap-2 text-sm font-medium">
                  {copy.earlier}
                  <Input type="number" min="0" step="any" inputMode="decimal" value={earlierValue} onChange={(event) => setEarlierValue(event.target.value)} />
                  <span className="text-xs font-normal leading-relaxed text-muted-foreground">{copy.earlierHelp}</span>
                </label>
              </>
            )}
            <label className="grid content-start gap-2 text-sm font-semibold text-foreground sm:col-span-2">
              {copy.fee}
              <Input type="number" min="0" step="any" inputMode="decimal" value={fee} onChange={(event) => setFee(event.target.value)} />
              <span className="text-xs font-normal leading-relaxed text-muted-foreground">{copy.feeHelp}</span>
            </label>
          </div>
          </div>
        </div>

        <aside className="lg:col-span-5 lg:sticky lg:top-24">
          <section className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm" aria-live="polite" aria-atomic="true">
            <div className="flex items-start justify-between gap-3 border-b border-border bg-muted/30 p-5 sm:p-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">{copy.result}</p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight">{copy.result}</h2>
              </div>
              {estimate && (
                <span className="shrink-0 rounded-full bg-leaf/10 px-3 py-1.5 text-xs font-bold text-leaf">
                  {deed === 'lease' && exemptLease ? copy.exempt : deed === 'gift' && familyGift ? '0.1%' : section118 ? '12%' : `${estimate.rate}%`}
                </span>
              )}
            </div>
            {estimate && duty !== undefined ? (
              <>
                <div className="mx-5 mt-5 rounded-2xl bg-primary p-5 text-primary-foreground shadow-inner sm:mx-6 sm:p-6">
                  <p className="text-sm font-medium text-primary-foreground/80">{copy.total}</p>
                  <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">{total === null ? copy.pending : money.format(total)}</p>
                  <p className="mt-2 text-xs leading-relaxed text-primary-foreground/75">{copy.base}: {money.format(estimate.value)}</p>
                </div>
                <dl className="mx-5 mt-5 divide-y divide-border rounded-xl border sm:mx-6">
                  <div className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                    <dt className="text-muted-foreground">{copy.base}</dt><dd className="text-right font-semibold tabular-nums">{money.format(estimate.value)}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                    <dt className="text-muted-foreground">{copy.rate}</dt><dd className="text-right font-semibold tabular-nums">{deed === 'lease' && exemptLease ? copy.exempt : deed === 'gift' && familyGift ? '0.1%' : `${estimate.rate}%`}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                    <dt className="text-muted-foreground">{copy.duty}</dt><dd className="text-right font-semibold tabular-nums">{money.format(duty)}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                    <dt className="text-muted-foreground">{fee !== '' ? copy.registrationQuoted : deed === 'lease' ? copy.registrationLease : copy.registration}</dt>
                    <dd className="text-right font-semibold tabular-nums">{registration === null ? copy.pending : money.format(registration)}</dd>
                  </div>
                  {total !== null && <div className="flex items-center justify-between gap-3 bg-muted/40 px-4 py-3 text-sm"><dt className="font-semibold">{copy.total}</dt><dd className="text-right font-semibold tabular-nums">{money.format(total)}</dd></div>}
                </dl>
                <p className="mx-5 mt-4 rounded-xl bg-muted/60 p-4 text-xs leading-relaxed text-muted-foreground sm:mx-6">{rateDescription}</p>
                {estimate.linked && <p className="mx-5 mt-3 text-xs leading-relaxed text-muted-foreground sm:mx-6">{copy.linked}</p>}
              </>
            ) : <p className="m-5 rounded-2xl border border-dashed border-border bg-muted/50 p-5 text-sm leading-relaxed text-muted-foreground">{copy.empty}</p>}
            <p className="px-5 pb-5 pt-4 text-xs leading-relaxed text-muted-foreground sm:px-6 sm:pb-6">{copy.verify}</p>
          </section>
        </aside>
      </div>
    </section>
  );
}
