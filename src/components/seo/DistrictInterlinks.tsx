import { ArrowUpRight, MapPinned } from 'lucide-react';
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
      <nav aria-label={hi ? 'अन्य जिला प्रोफ़ाइल' : 'Other district profiles'} className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {DISTRICTS.filter((district) => district.slug !== current).map((district) => (
          <Link
            key={district.slug}
            href={`/districts/${district.slug}`}
            className="group flex min-h-14 items-center justify-between gap-3 rounded-xl border bg-card px-4 py-3 transition-colors hover:border-primary/40 hover:bg-primary/[.035]"
          >
            <span className="font-medium">{hi ? district.hi : district.en}</span>
            <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden="true" />
          </Link>
        ))}
      </nav>
    </section>
  );
}