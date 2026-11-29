import { getBlogGuide, type BlogGuide } from '@/lib/blog-guides';

const RELATED_GUIDES: Record<string, readonly string[]> = {
  'how-to-read-jamabandi-khewat-khatauni-khasra': ['ehimbhoomi-himachal-land-records-guide', 'himachal-land-mutation-intkal-guide', 'land-registry-vs-mutation-himachal-pradesh'],
  'section-118-permission-himachal-land-buyers': ['land-registry-vs-mutation-himachal-pradesh', 'how-to-read-jamabandi-khewat-khatauni-khasra', 'stamp-duty-registration-charges-himachal-pradesh-2026'],
  'tatima-plot-map-boundary-access-check': ['land-demarcation-nishandehi-himachal-pradesh', 'how-to-read-jamabandi-khewat-khatauni-khasra', 'ehimbhoomi-himachal-land-records-guide'],
  'himachal-land-mutation-intkal-guide': ['land-registry-vs-mutation-himachal-pradesh', 'how-to-read-jamabandi-khewat-khatauni-khasra', 'ehimbhoomi-himachal-land-records-guide'],
  'land-registry-vs-mutation-himachal-pradesh': ['himachal-land-mutation-intkal-guide', 'how-to-read-jamabandi-khewat-khatauni-khasra', 'stamp-duty-registration-charges-himachal-pradesh-2026'],
  'land-demarcation-nishandehi-himachal-pradesh': ['tatima-plot-map-boundary-access-check', 'how-to-read-jamabandi-khewat-khatauni-khasra', 'ehimbhoomi-himachal-land-records-guide'],
  'stamp-duty-registration-charges-himachal-pradesh-2026': ['land-registry-vs-mutation-himachal-pradesh', 'section-118-permission-himachal-land-buyers', 'himachal-land-mutation-intkal-guide'],
  'ehimbhoomi-himachal-land-records-guide': ['how-to-read-jamabandi-khewat-khatauni-khasra', 'himachal-land-mutation-intkal-guide', 'tatima-plot-map-boundary-access-check'],
  '7-documents-before-buying-land': ['how-to-read-jamabandi-khewat-khatauni-khasra', 'tatima-plot-map-boundary-access-check', 'section-118-permission-himachal-land-buyers', 'land-registry-vs-mutation-himachal-pradesh'],
};

export function getRelatedBlogGuides(slug: string): BlogGuide[] {
  return (RELATED_GUIDES[slug] ?? []).flatMap((relatedSlug) => {
    const guide = getBlogGuide(relatedSlug);
    return guide ? [guide] : [];
  });
}
