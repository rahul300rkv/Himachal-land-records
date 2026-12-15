import { ArrowUpRight, MapPinned } from 'lucide-react';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';

const DISTRICTS = [
  { slug: 'bilaspur', en: 'Bilaspur', hi: 'बिलासपुर' },
  { slug: 'chamba', en: 'Chamba', hi: 'चंबा' },
  { slug: 'hamirpur', en: 'Hamirpur', hi: 'हमीरपुर' },
  { slug: 'kangra', en: 'Kangra', hi: 'कांगड़ा' },
  { slug: 'kinnaur', en: 'Kinnaur', hi: 'किन्नौर' },
  { slug: 'kullu', en: 'Kullu', hi: 'कुल्लू' },
  { slug: 'lahaul-spiti', en: 'Lahaul & Spiti', hi: 'लाहौल और स्पीति' },
  { slug: 'mandi', en: 'Mandi', hi: 'मंडी' },
  { slug: 'shimla', en: 'Shimla', hi: 'शिमला' },
  { slug: 'sirmaur', en: 'Sirmaur', hi: 'सिरमौर' },
  { slug: 'solan', en: 'Solan', hi: 'सोलन' },
  { slug: 'una', en: 'Una', hi: 'ऊना' },
] as const;

const DISTRICT_IMAGES: Record<(typeof DISTRICTS)[number]['slug'], string> = {
  bilaspur: '/images/bilaspur-district-map.webp',
  chamba: '/images/chamba-district-map.webp',
  hamirpur: '/images/hamirpur-district-map.webp',
  kangra: '/images/kangra-district-map.webp',
  kinnaur: '/images/kinnaur-district-map.webp',
  kullu: '/images/kullu-district-map.webp',
  'lahaul-spiti': '/images/lahaul-spiti-district-map.webp',
  mandi: '/images/mandi-district-map.webp',
  shimla: '/images/shimla-district-map.webp',
  sirmaur: '/images/sirmaur-district-map.webp',
  solan: '/images/solan-district-map.webp',
  una: '/images/una-district-map.webp',
};

export function DistrictInterlinks({ current, locale }: { current: string; locale: string }) {
  const hi = locale === 'hi';
  return (
    <section className="mt-12" aria-labelledby="related-districts-heading">
      <div className="flex items-center gap-3">
        <MapPinned className="size-6 text-primary" aria-hidden="true" />
        <h2 id="related-districts-heading" className="text-2xl font-semibold sm:text-3xl">
          {hi ? 'अन्य जिला प्रोफ़ाइल देखें' : 'Explore other district profiles'}
        </h2>
      </div>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        {hi
          ? 'हिमाचल प्रदेश के अन्य जिलों की जमाबंदी, राजस्व प्रशासन और भू-नक्शा डिजिटलीकरण संबंधी जानकारी देखें।'
          : 'Browse Jamabandi, revenue administration and BhuNaksha digitisation information for the other districts of Himachal Pradesh.'}
      </p>
      <nav
        aria-label={hi ? 'अन्य जिला प्रोफ़ाइल' : 'Other district profiles'}
        className="-mx-4 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0"
      >
        {DISTRICTS.filter((district) => district.slug !== current).map((district) => (
          <Link
            key={district.slug}
            href={`/districts/${district.slug}`}
            className="group w-[min(78vw,18rem)] min-w-[min(78vw,18rem)] snap-start overflow-hidden rounded-2xl border bg-card shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
              <Image
                src={DISTRICT_IMAGES[district.slug]}
                alt={hi ? `${district.hi} जिला मानचित्र` : `${district.en} district map`}
                fill
                sizes="(max-width: 640px) 78vw, 288px"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex items-center justify-between gap-3 px-4 py-4">
              <div className="min-w-0">
                <span className="block font-semibold text-foreground">
                  {hi ? district.hi : district.en}
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                  {hi
                    ? 'जमाबंदी, राजस्व प्रशासन और भू-नक्शा जानकारी'
                    : 'Jamabandi, revenue administration & BhuNaksha'}
                </span>
              </div>
              <ArrowUpRight
                className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                aria-hidden="true"
              />
            </div>
          </Link>
        ))}
      </nav>
    </section>
  );
}