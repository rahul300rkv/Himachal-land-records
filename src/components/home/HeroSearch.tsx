'use client';

import { ArrowRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useState, useTransition } from 'react';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { getDistrictOptions, loadOfficialLocations, type LocationCodes, type Option } from '@/lib/data/himbhoomi-location-options';
import { Button } from '@/components/ui/button';
import { useRouter } from '@/i18n/navigation';

/** Main search bar: District -> Tehsil -> Village, then straight to /search. */
export function HeroSearch() {
  const locale = useLocale();
  const t = useTranslations('Home.hero');
  const labels = useTranslations('Search.official');
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [location, setLocation] = useState<LocationCodes>({ district: '', tehsil: '', village: '' });
  const [districts] = useState<Option[]>(() => getDistrictOptions(locale));
  const [tehsils, setTehsils] = useState<Option[]>([]);
  const [villages, setVillages] = useState<Option[]>([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const { district, tehsil, village } = location;

  useEffect(() => {
    let active = true;

    // Districts are available locally on first render. Fetch dependent options
    // only after the visitor has selected the parent location.
    if (!district) {
      setLoading(false);
      setError(false);
      return () => { active = false; };
    }

    const level = !tehsil ? 'tehsils' : 'villages';
    const setOptions = level === 'tehsils' ? setTehsils : setVillages;
    setLoading(true);
    setError(false);
    void loadOfficialLocations(level, district, tehsil, undefined, locale)
      .then((options) => { if (active) setOptions(options); })
      .catch(() => { if (active) setError(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [district, tehsil, retryCount, locale]);

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!district) return;
    const query: Record<string, string> = { districtCode: district };
    if (tehsil) query.tehsilCode = tehsil;
    if (village) query.villageCode = village;
    startTransition(() => router.push({ pathname: '/search', query }));
  }

  const gridColumns = !district
    ? 'lg:grid-cols-[minmax(0,1fr)_auto]'
    : !tehsil
      ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]'
      : 'lg:grid-cols-[1fr_1fr_1fr_auto]';

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-label={t('searchTitle')}
      aria-busy={loading || isPending}
      className="land-search concept-card p-6 sm:p-9 lg:p-10"
    >
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="field-note text-primary">01 / 01</p>
          <h2 className="mt-2 text-3xl sm:text-4xl">{t('searchTitle')}</h2>
        </div>
        {t('searchHint') && <p className="max-w-md text-sm text-muted-foreground sm:text-right">{t('searchHint')}</p>}
      </div>

      <div className={`mt-8 grid items-start gap-4 sm:grid-cols-2 ${gridColumns}`}>
        {([
          { key: 'district', value: district, options: districts, placeholder: 'districtPlaceholder', loadingText: 'loadingDistricts', emptyText: 'emptyDistricts' },
          { key: 'tehsil', value: tehsil, options: tehsils, placeholder: 'tehsilPlaceholder', loadingText: 'loadingTehsils', emptyText: 'emptyTehsils' },
          { key: 'village', value: village, options: villages, placeholder: 'villagePlaceholder', loadingText: 'loadingVillages', emptyText: 'emptyVillages' },
        ] as const).map(({ key, value, options, placeholder, loadingText, emptyText }) => {
          // Do not render empty dependent selectors. Reveal each one only after
          // its parent is selected, while its official options are being fetched.
          if (key === 'tehsil' && !district) return null;
          if (key === 'village' && !tehsil) return null;

          return (
            <div className="min-w-0" key={key}>
              <Label htmlFor={`hero-${key}`}>{labels(key)}</Label>
              <Select id={`hero-${key}`} value={value} disabled={isPending || !options.length} onChange={(event) => {
                const next = event.target.value;
                setError(false);
                if (key === 'district') {
                  setTehsils([]);
                  setVillages([]);
                  setLocation({ district: next, tehsil: '', village: '' });
                } else if (key === 'tehsil') {
                  setVillages([]);
                  setLocation({ district, tehsil: next, village: '' });
                } else {
                  setLocation({ district, tehsil, village: next });
                }
              }}>
                <option value="">{loading && ((key === 'tehsil' && !!district && !tehsil) || (key === 'village' && !!tehsil)) ? t(loadingText) : !loading && options.length === 0 ? t(emptyText) : labels(placeholder)}</option>
                {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
              </Select>
            </div>
          );
        })}
        <div className="sm:col-span-2 lg:col-span-1 lg:pt-[1.625rem]">
          <Button type="submit" size="lg" className="w-full rounded-full px-7 lg:w-auto" disabled={isPending || !district}>
            {t('submit')}
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
      </div>
      {error && <div role="alert" className="mt-4 flex flex-wrap items-center gap-3 text-sm text-destructive"><span>{labels('unavailable')}</span><Button type="button" variant="outline" size="sm" onClick={() => setRetryCount((count) => count + 1)}>{t('retry')}</Button><a href="https://himbhoomilmk.nic.in/viewlandrecords.aspx" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">{labels('openOfficial')}</a></div>}
    </form>
  );
}
