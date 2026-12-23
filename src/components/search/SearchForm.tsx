'use client';

import { Download, LoaderCircle, Map, RefreshCw, Search, ShieldCheck, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { getDistrictOptions, loadOfficialLocations, type LocationCodes, type Option } from '@/lib/data/himbhoomi-location-options';

type OfficialControl = { name: string; label: string; kind: 'select' | 'radio' | 'text'; options: Option[]; selected?: string };
type NakalLabel = { id: string; value: string };
type ParcelTable = { headers: string[]; rows: string[][] };
type ApiResult = { options?: Option[]; image?: string; token?: string; receiptNumber?: string; labels?: NakalLabel[]; parcelTable?: ParcelTable; controls?: OfficialControl[]; captchaFailed?: boolean; submissionFailed?: boolean; recordReady?: boolean; error?: string };
type SearchFormProps = { initialLocation?: LocationCodes };

function selectedFields(controls: OfficialControl[]) {
  return Object.fromEntries(controls.map(({ name, selected }) => [name, selected ?? '']));
}

async function callHimBhoomi(payload: Record<string, unknown>): Promise<ApiResult> {
  const response = await fetch('/api/himbhoomi', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  const data = (await response.json()) as ApiResult;
  if (!response.ok) throw new Error(data.error || 'HimBhoomi is unavailable');
  return data;
}

export function SearchForm({ initialLocation }: SearchFormProps) {
  const t = useTranslations('Search.official');
  const locale = useLocale();
  const [districts, setDistricts] = useState<Option[]>(() => getDistrictOptions(locale));
  const [tehsils, setTehsils] = useState<Option[]>([]);
  const [villages, setVillages] = useState<Option[]>([]);
  const [years, setYears] = useState<Option[]>([]);
  const [district, setDistrict] = useState('');
  const [tehsil, setTehsil] = useState('');
  const [village, setVillage] = useState('');
  const [year, setYear] = useState('');
  const [captcha, setCaptcha] = useState('');
  const [captchaImage, setCaptchaImage] = useState('');
  const [token, setToken] = useState('');
  const [controls, setControls] = useState<OfficialControl[]>([]);
  const [officialFields, setOfficialFields] = useState<Record<string, string>>({});
  const [receiptNumber, setReceiptNumber] = useState('');
  const [labels, setLabels] = useState<NakalLabel[]>([]);
  const [parcelTable, setParcelTable] = useState<ParcelTable>();
  const [recordReady, setRecordReady] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [stage, setStage] = useState<'districts' | 'tehsils' | 'villages' | 'years' | 'records' | 'next' | 'captcha' | 'search'>('districts');
  const [loadingControl, setLoadingControl] = useState('');
  const operationInFlight = useRef(false);

  useEffect(() => {
    let active = true;
    setBusy(true);
    async function initialize() {
      const items = await loadOfficialLocations('districts', undefined, undefined, undefined, locale);
      if (!active) return;
      setDistricts(items);
      if (!initialLocation) return;
      const { district, tehsil, village } = initialLocation;
      if (!items.some((item) => item.value === district)) return;
      setDistrict(district);
      const nextTehsils = await loadOfficialLocations('tehsils', district);
      if (!active) return;
      setTehsils(nextTehsils);
      if (!nextTehsils.some((item) => item.value === tehsil)) return;
      setTehsil(tehsil);
      const nextVillages = await loadOfficialLocations('villages', district, tehsil);
      if (!active) return;
      setVillages(nextVillages);
      if (!nextVillages.some((item) => item.value === village)) return;
      setVillage(village);
      const data = await callHimBhoomi({ action: 'years', district, tehsil, village });
      if (active) setYears(data.options ?? []);
    }
    void initialize().catch(() => active && setError(t('unavailable'))).finally(() => active && setBusy(false));
    return () => { active = false; };
  }, [initialLocation, t, locale]);

  async function load(action: 'tehsils' | 'villages' | 'years', payload: Record<string, string>) {
    setStage(action); setBusy(true); setError('');
    try {
      const options = (await callHimBhoomi({ action, ...payload })).options ?? [];
      if (action === 'tehsils') setTehsils(options);
      if (action === 'villages') setVillages(options);
      if (action === 'years') setYears(options);
    } catch (reason) { setError(reason instanceof Error ? reason.message : t('unavailable')); }
    finally { setBusy(false); }
  }

  function resetAfterLocation() {
    setCaptcha(''); setCaptchaImage(''); setToken(''); setControls([]); setOfficialFields({}); setRecordReady(false);
    setReceiptNumber('');
    setLabels([]);
    setParcelTable(undefined);
  }

  async function requestCaptcha() {
    if (!token || operationInFlight.current) return;
    operationInFlight.current = true;
    setStage('captcha'); setBusy(true); setError(''); setCaptcha(''); setCaptchaImage('');
    try {
      const data = await callHimBhoomi({ action: 'captcha', token });
      setCaptchaImage(data.image ?? ''); setToken(data.token ?? '');
    } catch (reason) { setError(reason instanceof Error ? reason.message : t('unavailable')); }
    finally { operationInFlight.current = false; setBusy(false); }
  }

  async function submitCaptcha(event: React.FormEvent) {
    event.preventDefault();
    if (!token || !captcha.trim() || operationInFlight.current) return;
    operationInFlight.current = true;
    setStage('search'); setBusy(true); setError('');
    try {
      const data = await callHimBhoomi({ action: 'search', token, captcha });
      if (data.captchaFailed) {
        setError(t('captchaInvalid'));
        setCaptcha(''); setCaptchaImage(data.image ?? '');
        setToken(data.token ?? token);
        return;
      }
      if (data.submissionFailed) {
        setError(t('submissionInvalid'));
        setCaptcha(''); setCaptchaImage('');
        setToken(data.token ?? token);
        if (data.controls) {
          setControls(data.controls);
          setOfficialFields(selectedFields(data.controls));
        }
        return;
      }
      setToken(data.token ?? token); setControls(data.controls ?? []); setRecordReady(Boolean(data.recordReady));
      setReceiptNumber(data.receiptNumber ?? '');
      setLabels(data.labels ?? []);
      setParcelTable(data.parcelTable);
      setCaptchaImage('');
    } catch (reason) { setError(reason instanceof Error ? reason.message : t('unavailable')); }
    finally { operationInFlight.current = false; setBusy(false); }
  }

  async function prepareRecordOptions(nextYear: string) {
    if (operationInFlight.current) return;
    operationInFlight.current = true;
    setYear(nextYear); resetAfterLocation();
    if (!nextYear) { operationInFlight.current = false; return; }
    setStage('records'); setBusy(true); setError('');
    try {
      const data = await callHimBhoomi({ action: 'recordOptions', district, tehsil, village, year: nextYear });
      const nextControls = data.controls ?? [];
      setToken(data.token ?? ''); setControls(nextControls); setOfficialFields(selectedFields(nextControls));
    } catch (reason) { setError(reason instanceof Error ? reason.message : t('unavailable')); }
    finally { operationInFlight.current = false; setBusy(false); }
  }

  async function changeOfficialControl(control: OfficialControl, value: string) {
    if (operationInFlight.current) return;
    const nextFields = { ...officialFields, [control.name]: value };
    setOfficialFields(nextFields); setCaptchaImage(''); setCaptcha('');
    if (control.kind === 'text' || !value || !token) return;
    operationInFlight.current = true;
    setStage('next'); setLoadingControl(control.name); setBusy(true); setError('');
    try {
      // Send only the controls up to the one that changed. Choices that come after
      // it depend on it, so a stale Khasra from the previous Khewat must not be posted back.
      const keep = new Set(controls.slice(0, controls.findIndex((item) => item.name === control.name) + 1).map((item) => item.name));
      const sentFields = Object.fromEntries(Object.entries(nextFields).filter(([name]) => keep.has(name)));
      const data = await callHimBhoomi({ action: 'continue', token, fields: sentFields, eventTarget: control.name });
      const nextControls = data.controls ?? [];
      setOfficialFields(selectedFields(nextControls));
      setToken(data.token ?? token); setControls(nextControls); setRecordReady(Boolean(data.recordReady));
      setReceiptNumber(data.receiptNumber ?? '');
      setLabels(data.labels ?? []);
      setParcelTable(data.parcelTable);
    } catch (reason) { setError(reason instanceof Error ? reason.message : t('unavailable')); }
    finally { operationInFlight.current = false; setBusy(false); }
  }

  const canRequestCaptcha = Boolean(token && controls.length > 0 && controls.every((control) => officialFields[control.name]?.trim()));

  function clearAll() {
    setDistrict(''); setTehsil(''); setVillage(''); setYear(''); setTehsils([]); setVillages([]); setYears([]); setError(''); resetAfterLocation();
  }

  async function downloadCopy() {
    if (!parcelTable || !receiptNumber || downloading) return;
    setDownloading(true);
    setDownloadError(false);
    try {
      const response = await fetch('/api/himbhoomi/pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ receiptNumber, labels, parcelTable }),
      });
      if (!response.ok) throw new Error('PDF failed');
      const url = URL.createObjectURL(await response.blob());
      const link = document.createElement('a');
      link.href = url;
      link.download = `HimLand-Check-information-${receiptNumber}.pdf`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
    } catch {
      setDownloadError(true);
    } finally {
      setDownloading(false);
    }
  }

  const selectedLabel = (items: Option[], value: string) => items.find((item) => item.value === value)?.label ?? value;
  const cascadeSteps = [
    { key: 'district', label: t('district'), done: Boolean(district && districts.some((item) => item.value === district)), active: !district },
    { key: 'tehsil', label: t('tehsil'), done: Boolean(tehsil && tehsils.some((item) => item.value === tehsil)), active: Boolean(district && !tehsil) },
    { key: 'village', label: t('village'), done: Boolean(village && villages.some((item) => item.value === village)), active: Boolean(tehsil && !village) },
    { key: 'year', label: t('year'), done: Boolean(year && years.some((item) => item.value === year)), active: Boolean(village && !year) },
  ];

  // A reserved one-line slot under each field, so a loading message never moves the layout.
  const hint = (show: boolean, message: string) => (
    <p aria-live="polite" className="mt-1 flex min-h-5 items-center gap-1.5 text-xs text-primary">
      {show && <><LoaderCircle className="size-3.5 shrink-0 animate-spin" aria-hidden="true" /><span>{message}</span></>}
    </p>
  );
  const loadingIndex = controls.findIndex((item) => item.name === loadingControl);
  const controlHint = (index: number) => {
    const hasDependents = loadingIndex >= 0 && loadingIndex < controls.length - 1;
    const show = busy && stage === 'next' && loadingIndex >= 0 && (hasDependents ? index > loadingIndex : index === loadingIndex);
    return hint(show, t('loadingNext'));
  };

  return <div className="search-form space-y-4" aria-busy={busy}>
        <div className="search-privacy flex items-start gap-2 rounded-lg border border-primary/20 bg-primary-soft px-3 py-2 text-xs leading-relaxed"><ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" /><p>{t('privacy')}</p></div>
    <div className="search-progress rounded-lg border bg-muted/30 px-3 py-3">
      <div className="mb-2 flex items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-2 text-xs font-semibold"><span className="inline-flex size-8 shrink-0 items-center justify-center rounded-md bg-secondary-container text-on-secondary-container"><Map className="size-[18px]" aria-hidden="true" /></span>{t('progressTitle')}</p>
        <p className="text-xs text-muted-foreground" aria-live="polite">{cascadeSteps.filter((step) => step.done).length}/4 {t('progressComplete')}</p>
      </div>
      <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label={t('progressTitle')}>
        {cascadeSteps.map((step, index) => (
          <li key={step.key} aria-current={step.active ? 'step' : undefined} className={"flex min-h-10 items-center gap-2 rounded-md px-2 py-1.5 text-xs " + (step.done ? "bg-primary/10 font-semibold text-primary" : step.active ? "border border-primary/30 bg-background font-semibold" : "text-muted-foreground")}>
            <span className={"flex size-5 shrink-0 items-center justify-center rounded-full text-[10px] " + (step.done ? "bg-primary text-primary-foreground" : "bg-muted")}>{step.done ? '✓' : index + 1}</span>
            <span>{step.label}</span>
            {step.active && busy && <LoaderCircle className="ml-auto size-3.5 animate-spin" aria-hidden="true" />}
          </li>
        ))}
      </ol>
    </div>
    <div className="search-fields grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <div><Label htmlFor="official-district">{t('district')}</Label><Select aria-busy={busy && stage === 'districts'} id="official-district" value={district} disabled={busy || districts.length === 0} onChange={(event) => { const value = event.target.value; setDistrict(value); setTehsil(''); setVillage(''); setYear(''); setTehsils([]); setVillages([]); setYears([]); resetAfterLocation(); if (value) void load('tehsils', { district: value }); }}><option value="">{t('districtPlaceholder')}</option>{districts.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</Select>{hint(busy && stage === 'districts', t('loadingDistricts'))}</div>
      <div><Label htmlFor="official-tehsil">{t('tehsil')}</Label><Select aria-busy={busy && stage === 'tehsils'} id="official-tehsil" value={tehsil} disabled={busy || !district} onChange={(event) => { const value = event.target.value; setTehsil(value); setVillage(''); setYear(''); setVillages([]); setYears([]); resetAfterLocation(); if (value) void load('villages', { district, tehsil: value }); }}><option value="">{busy && stage === 'tehsils' ? t('loadingShort') : t('tehsilPlaceholder')}</option>{tehsils.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</Select>{hint(busy && stage === 'tehsils', t('loadingTehsils'))}</div>
      <div><Label htmlFor="official-village">{t('village')}</Label><Select aria-busy={busy && stage === 'villages'} id="official-village" value={village} disabled={busy || !tehsil} onChange={(event) => { const value = event.target.value; setVillage(value); setYear(''); setYears([]); resetAfterLocation(); if (value) void load('years', { district, tehsil, village: value }); }}><option value="">{busy && stage === 'villages' ? t('loadingShort') : t('villagePlaceholder')}</option>{villages.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</Select>{hint(busy && stage === 'villages', t('loadingVillages'))}</div>
      <div><Label htmlFor="official-year">{t('year')}</Label><Select aria-busy={busy && stage === 'years'} id="official-year" value={year} disabled={busy || !village} onChange={(event) => void prepareRecordOptions(event.target.value)}><option value="">{busy && stage === 'years' ? t('loadingShort') : t('yearPlaceholder')}</option>{years.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</Select>{hint(busy && stage === 'years', t('loadingYears'))}</div>
    </div>
    {village && !busy && stage === 'years' && years.length === 0 && !error && (
      <div role="status" className="rounded-lg border border-amber-500/30 bg-amber-500/5 px-4 py-3 text-sm">
        <p className="font-semibold">{t('noYearsTitle')}</p>
        <p className="mt-1 text-muted-foreground">{t('noYearsBody')}</p>
        <a href="https://himbhoomilmk.nic.in/viewlandrecords.aspx" target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-10 items-center font-semibold text-primary underline underline-offset-4">{t('openOfficial')}</a>
      </div>
    )}
    {year && (
      <div role="status" aria-live="polite" className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 text-sm">
        <p><span className="font-semibold">{t('selectionReady')}:</span> {selectedLabel(villages, village)} · {selectedLabel(years, year)}</p>
        <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
          {busy && stage === 'records' ? <><LoaderCircle className="size-3.5 animate-spin" aria-hidden="true" />{t('loadingRecordsShort')}</> : controls.length > 0 ? t('recordOptionsReady') : error ? t('needsAttention') : t('selectionComplete')}
        </span>
      </div>
    )}
    {busy && stage === 'records' && controls.length === 0 && <div role="status" aria-live="polite" className="flex h-40 items-center justify-center gap-2 rounded-xl border bg-muted/40 px-4 text-center text-sm text-primary"><LoaderCircle className="size-4 shrink-0 animate-spin" aria-hidden="true" /><span>{t('loadingRecords')}</span></div>}
    {controls.length > 0 && !captchaImage && <section className="search-dynamic-panel rounded-xl border bg-background p-5"><h2 className="font-sans text-lg font-semibold tracking-normal">{t('recordChooser')}</h2><p className="mt-1 text-sm text-muted-foreground">{t('recordChooserBody')}</p><div className="mt-4 grid gap-4 sm:grid-cols-2">{controls.map((control, index) => <div key={control.name}><Label htmlFor={`official-${control.name}`}>{control.label}</Label>{control.kind === 'text' ? <Input id={`official-${control.name}`} value={officialFields[control.name] ?? ''} disabled={busy} autoComplete="off" onChange={(event) => void changeOfficialControl(control, event.target.value)} /> : <Select id={`official-${control.name}`} value={officialFields[control.name] ?? ''} disabled={busy} onChange={(event) => void changeOfficialControl(control, event.target.value)}><option value="">{t('choose')}</option>{control.options.map((option) => <option key={`${control.name}-${option.value}`} value={option.value}>{option.label}</option>)}</Select>}{controlHint(index)}</div>)}</div><div className="mt-4 flex flex-col gap-3 sm:flex-row"><Button type="button" className="w-full sm:w-auto" disabled={busy || !canRequestCaptcha} onClick={() => void requestCaptcha()}>{busy ? <LoaderCircle className="animate-spin" /> : <Search />}{t('continue')}</Button><Button type="button" variant="ghost" className="w-full sm:w-auto" disabled={busy} onClick={clearAll}><X />{t('reset')}</Button></div>{hint(busy && stage === 'captcha', t('loadingCaptcha'))}</section>}
    {!captchaImage && !recordReady && controls.length === 0 && <div className="flex flex-col gap-3 sm:flex-row"><Button type="button" size="lg" variant="ghost" disabled={busy} onClick={clearAll}><X />{t('reset')}</Button></div>}
    {captchaImage && !recordReady && <form className="search-dynamic-panel rounded-xl border bg-background p-5" onSubmit={submitCaptcha}><h2 className="font-sans text-lg font-semibold tracking-normal">{t('captchaTitle')}</h2><p className="mt-1 text-sm text-muted-foreground">{t('captchaBody')}</p><div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end"><div><span className="text-sm font-medium">{t('captcha')}</span><div className="mt-1 flex min-h-12 items-center rounded-md border bg-white px-3"><img src={captchaImage} alt={t('captchaAlt')} className="max-h-10 max-w-[190px]" /></div></div><div className="min-w-48 flex-1"><Label htmlFor="official-captcha">{t('captchaEntry')}</Label><Input id="official-captcha" value={captcha} maxLength={12} autoComplete="off" onChange={(event) => setCaptcha(event.target.value.toUpperCase())} /></div><Button type="submit" size="lg" className="w-full sm:w-auto" disabled={busy || !captcha.trim()}>{busy ? <LoaderCircle className="animate-spin" /> : <Search />}{t('fetch')}</Button><Button type="button" variant="ghost" size="lg" className="w-full sm:w-auto" disabled={busy} onClick={() => void requestCaptcha()}><RefreshCw />{t('newCaptcha')}</Button></div>{hint(busy && (stage === 'captcha' || stage === 'search'), stage === 'search' ? t('loadingSearch') : t('loadingCaptcha'))}</form>}
    {controls.length > 0 && !recordReady && <nav aria-label={t('nextChecks')} className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-lg border bg-muted/30 px-4 py-3 text-sm font-semibold"><span className="text-muted-foreground">{t('nextChecks')}:</span><a href={'/' + locale + '/map'} className="inline-flex min-h-10 items-center text-primary underline underline-offset-4">{t('nextMap')}</a><a href={'/' + locale + '/check'} className="inline-flex min-h-10 items-center text-primary underline underline-offset-4">{t('nextChecker')}</a></nav>}
    {error && (
      <div className="space-y-3 rounded-md border border-destructive/30 bg-destructive/5 px-4 py-3">
        <p role="alert" className="text-sm text-destructive">{error}</p>
        <Button asChild variant="outline">
          <a href="https://himbhoomilmk.nic.in/viewlandrecords.aspx" target="_blank" rel="noopener noreferrer">
            {t('openOfficial')}
          </a>
        </Button>
      </div>
    )}
    {recordReady && parcelTable && (
      <section className="search-record-ready rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 via-background to-accent/10 p-6 shadow-sm">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">{t('parcelDetails')}</h2>
          </div>
          <Button type="button" size="lg" className="h-14 w-full rounded-full bg-primary px-7 shadow-lg shadow-primary/20 transition-transform hover:-translate-y-0.5 hover:bg-primary/90 sm:w-auto" onClick={() => void downloadCopy()} disabled={downloading || !receiptNumber}>
            {downloading ? <LoaderCircle className="animate-spin" aria-hidden="true" /> : <Download aria-hidden="true" />}
            {t('downloadCopy')}
          </Button>
        </div>
        <nav aria-label={t('nextChecks')} className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t pt-4 text-sm font-semibold"><span className="text-muted-foreground">{t('nextChecks')}:</span><a href={'/' + locale + '/map'} className="inline-flex min-h-10 items-center text-primary underline underline-offset-4">{t('nextMap')}</a><a href={'/' + locale + '/check'} className="inline-flex min-h-10 items-center text-primary underline underline-offset-4">{t('nextChecker')}</a></nav>
        {downloadError && <p role="alert" className="mt-4 text-sm text-destructive">{t('downloadFailed')}</p>}
      </section>
    )}
  </div>;
}