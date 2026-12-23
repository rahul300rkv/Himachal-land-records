export type Option = { value: string; label: string };

export type LocationCodes = { district: string; tehsil: string; village: string };

// These district codes are the same fixed values used by HimBhoomi's public
// district selector. Keep the first step available even when the NIC relay is
// temporarily unreachable. Dependent tehsil/village choices still come from
// the live official form so we never invent or substitute official codes.
const DISTRICTS: Record<string, Option[]> = {
  en: [
    { value: '04', label: 'Una' },
    { value: '07', label: 'Kullu' },
    { value: '02', label: 'Kangra' },
    { value: '12', label: 'Kinnaur' },
    { value: '01', label: 'Chamba' },
    { value: '05', label: 'Bilaspur' },
    { value: '06', label: 'Mandi' },
    { value: '08', label: 'Lahaul and Spiti' },
    { value: '09', label: 'Shimla' },
    { value: '11', label: 'Sirmaur' },
    { value: '10', label: 'Solan' },
    { value: '03', label: 'Hamirpur' },
  ],
  hi: [
    { value: '04', label: 'ऊना' },
    { value: '07', label: 'कुल्लू' },
    { value: '02', label: 'कांगड़ा' },
    { value: '12', label: 'किन्नौर' },
    { value: '01', label: 'चम्बा' },
    { value: '05', label: 'बिलासपुर' },
    { value: '06', label: 'मण्डी' },
    { value: '08', label: 'लाहौल-स्पीति' },
    { value: '09', label: 'शिमला' },
    { value: '11', label: 'सिरमौर' },
    { value: '10', label: 'सोलन' },
    { value: '03', label: 'हमीरपुर' },
  ],
};

export function getDistrictOptions(locale: string = 'en'): Option[] {
  return DISTRICTS[locale === 'hi' ? 'hi' : 'en'];
}

export async function loadOfficialLocations(
  level: 'districts' | 'tehsils' | 'villages' | 'years',
  district?: string,
  tehsil?: string,
  village?: string,
  locale: string = 'en',
): Promise<Option[]> {
  if (level === 'districts') return getDistrictOptions(locale);

  const response = await fetch('/api/himbhoomi', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: level, district, tehsil, village }),
  });
  const data = await response.json() as { options?: Option[]; error?: string };
  if (!response.ok) throw new Error(data.error || 'HimBhoomi is unavailable');
  return data.options ?? [];
}
