'use client';

import { useMemo, useState } from 'react';

const SQFT: Record<string, number> = {
  bigha: 8712,
  biswa: 435.6,
  biswansi: 21.78,
  kanal: 4132.8125,
  marla: 206.640625,
  sarsahi: 22.9600694444,
  sqft: 1,
  sqm: 10.7639104167,
  hectare: 107639.104167,
  acre: 43560,
};

const UNITS = [
  ['bigha', 'Bigha', 'बीघा'],
  ['biswa', 'Biswa', 'बिस्वा'],
  ['biswansi', 'Biswansi', 'बिस्वांसी'],
  ['kanal', 'Kanal', 'कनाल'],
  ['marla', 'Marla', 'मरला'],
  ['sarsahi', 'Sarsahi', 'सरसाही'],
  ['sqft', 'Square feet', 'वर्ग फुट'],
  ['sqm', 'Square metres', 'वर्ग मीटर'],
  ['hectare', 'Hectare', 'हेक्टेयर'],
  ['acre', 'Acre', 'एकड़'],
] as const;

const numberFormat = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 4 });

function parseHAC(input: string) {
  const parts = input.trim().split(/[-–—]/).map((part) => part.trim());
  if (parts.length !== 3 || parts.some((part) => !/^\d+$/.test(part))) return null;
  const [hectares, ares, centiares] = parts.map(Number);
  if (ares >= 100 || centiares >= 100) return null;
  return hectares * 10000 + ares * 100 + centiares;
}

export function HpLandAreaConverter() {
  const [amount, setAmount] = useState('1');
  const [unit, setUnit] = useState<(typeof UNITS)[number][0]>('bigha');
  const [hac, setHac] = useState('0-08-09');

  const areaSqFt = useMemo(() => {
    if (!amount.trim()) return null;
    const value = Number(amount);
    if (!Number.isFinite(value) || value < 0) return null;
    return value * SQFT[unit];
  }, [amount, unit]);

  const hacSqM = useMemo(() => parseHAC(hac), [hac]);
  const hacSqFt = hacSqM === null ? null : hacSqM * SQFT.sqm;

  return (
    <div className="space-y-8">
      <section aria-labelledby="hp-converter-heading" className="space-y-5">
        <div>
          <h2 id="hp-converter-heading" className="text-xl font-semibold">Convert local land units</h2>
          <p className="mt-1 text-sm text-muted-foreground">Enter an area and choose the unit shown in your deed or local measurement.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium" htmlFor="hp-area-value">
            Area value
            <input id="hp-area-value" type="number" min="0" step="any" inputMode="decimal" value={amount}
              onChange={(event) => setAmount(event.target.value)} placeholder="e.g. 2.5"
              className="mt-2 h-12 w-full rounded-lg border border-input bg-background px-3 text-base text-foreground" />
          </label>
          <label className="block text-sm font-medium" htmlFor="hp-area-unit">
            Input unit
            <select id="hp-area-unit" value={unit} onChange={(event) => setUnit(event.target.value as typeof unit)}
              className="mt-2 h-12 w-full rounded-lg border border-input bg-background px-3 text-base text-foreground">
              {UNITS.map(([key, english, hindi]) => <option key={key} value={key}>{english} · {hindi}</option>)}
            </select>
          </label>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {UNITS.map(([key, english, hindi]) => {
            const result = areaSqFt === null ? null : areaSqFt / SQFT[key];
            return (
              <div key={key} className={`rounded-xl border p-4 ${key === unit ? 'border-primary bg-primary/5' : 'border-border bg-card'}`}>
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className="font-semibold">{english}</span>
                  <span className="text-muted-foreground">{hindi}</span>
                </div>
                <p className="mt-2 break-all text-2xl font-semibold tabular-nums">
                  {result === null ? '—' : numberFormat.format(result)}
                </p>
              </div>
            );
          })}
        </div>
        {areaSqFt === null && <p role="alert" className="text-sm text-destructive">Enter a valid non-negative number.</p>}
      </section>

      <section aria-labelledby="hac-heading" className="rounded-2xl border border-primary/25 bg-primary/5 p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">eHimBhoomi Jamabandi area helper</p>
        <h2 id="hac-heading" className="mt-2 text-xl font-semibold">Convert Hectare–Are–Centiare (H-A-C)</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Enter the three-part area exactly as it appears in the record. For example, <strong>0-08-09</strong> means 0 hectares, 8 ares and 9 centiares.
        </p>
        <label htmlFor="hp-hac-value" className="mt-4 block text-sm font-medium">
          Jamabandi area (H-A-C)
          <input id="hp-hac-value" type="text" inputMode="numeric" value={hac} onChange={(event) => setHac(event.target.value)}
            placeholder="0-08-09" aria-describedby="hac-help"
            className="mt-2 h-12 w-full rounded-lg border border-input bg-background px-3 font-mono text-lg text-foreground" />
        </label>
        <p id="hac-help" className="mt-2 text-xs text-muted-foreground">Format: hectares-ares-centiares. Ares and centiares must each be from 00 to 99.</p>
        {hacSqFt === null ? (
          <p role="alert" className="mt-4 text-sm text-destructive">Enter a valid value such as 0-08-09.</p>
        ) : (
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              ['Square metres', numberFormat.format(hacSqM!) + ' m²'],
              ['Square feet', numberFormat.format(hacSqFt) + ' sq ft'],
              ['Bigha (reference)', numberFormat.format(hacSqFt / SQFT.bigha)],
              ['Kanal (reference)', numberFormat.format(hacSqFt / SQFT.kanal)],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border border-border bg-background p-3">
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="mt-1 break-all text-lg font-semibold tabular-nums">{value}</p>
              </div>
            ))}
          </div>
        )}
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          This is a mathematical conversion, not a reinterpretation of the revenue entry. Confirm the unit convention and recorded area with the certified Jamabandi and the local Patwari/Tehsil office.
        </p>
      </section>

      <aside className="rounded-xl border border-border p-4 text-sm leading-relaxed text-muted-foreground">
        <strong className="text-foreground">Important regional note:</strong> Bigha, Biswa, Kanal, Marla and Sarsahi values can follow different local or record-specific conventions. This calculator uses the reference factors published on this page (1 Bigha ≈ 8,712 sq ft; 1 Kanal ≈ 4,132.8 sq ft (20 Marla)). Do not use the result to establish title, boundary, possession or the legally recorded area.
      </aside>
    </div>
  );
}
