import { ArrowUpRight, FileSearch, Map, ShieldCheck } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Reveal } from '@/components/ui/reveal';
import { Link } from '@/i18n/navigation';

const FEATURES = [
  { key: 'search', icon: FileSearch, href: '/search', tone: 'bg-primary-soft text-primary', visual: 'record' },
  { key: 'maps', icon: Map, href: '/map', tone: 'bg-sky-100 text-sky-800', visual: 'map' },
  { key: 'reports', icon: ShieldCheck, href: '/check', tone: 'bg-amber-100 text-amber-900', visual: 'report' },
] as const;

function ProductPreview({ kind }: { kind: (typeof FEATURES)[number]['visual'] }) {
  if (kind === 'record') return (
    <div className="product-preview product-preview--record" aria-hidden="true">
      <div className="preview-toolbar"><span /><span /><span /></div>
      <div className="preview-paper"><i /><b /><b /><b /><div className="preview-table"><span /><span /><span /><span /><span /><span /></div></div>
      <span className="preview-stamp">RECORD</span>
    </div>
  );
  if (kind === 'map') return (
    <div className="product-preview product-preview--map" aria-hidden="true">
      <div className="map-road map-road--one" /><div className="map-road map-road--two" />
      <div className="map-parcel parcel-a" /><div className="map-parcel parcel-b" /><div className="map-parcel parcel-c" /><div className="map-parcel parcel-d" />
      <span className="map-pin">⌖</span><span className="map-scale">KHASRA MAP</span>
    </div>
  );
  return (
    <div className="product-preview product-preview--report" aria-hidden="true">
      <div className="report-sheet"><div className="report-heading" /><div className="report-score"><strong>AI</strong><span /><span /><span /></div><div className="report-lines"><i /><i /><i /><i /></div></div>
      <span className="report-check"><ShieldCheck size={22} /></span>
    </div>
  );
}

export function Features() {
  const t = useTranslations('Home.features');

  return (
    <section className="home-tools-section bg-[#F2F5F7]" aria-labelledby="home-tools-title">
      <div className="container py-14 sm:py-16">
        <div className="home-tools-heading">
          <Reveal className="max-w-3xl">
            <div className="mb-2 flex items-center gap-2">
              <span className="h-0.5 w-6 rounded-full bg-[#A67C2E]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.8px] text-[#7D5808]">Record-Checking Journey</span>
            </div>
            <h2 id="home-tools-title" className="font-headline text-[28px] font-semibold leading-tight tracking-[-0.25px] text-[#2B102D] sm:text-3xl lg:text-[32px]">{t('title')}</h2>
            <p className="mt-2 max-w-2xl text-[15px] leading-6 text-[#5A4D5B]">{t('subtitle')}</p>
          </Reveal>
        </div>
        <ul className="home-tools-grid mt-8 grid items-stretch gap-4 lg:grid-cols-3">
          {FEATURES.map(({ key, icon: Icon, href, tone, visual }, index) => (
            <li key={key} className="min-w-0">
              <Reveal delay={index * 0.08} className="h-full">
                <Link href={href} className={`home-tool-card home-tool-card--${visual} group flex h-full flex-col rounded-xl border p-5 sm:p-5 transition duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`}>
                  <ProductPreview kind={visual} />
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className={`flex size-11 items-center justify-center rounded-xl ${tone}`}><Icon className="size-5" aria-hidden="true" /></span>
                    <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 text-xl font-semibold leading-snug sm:text-2xl">{t(`items.${key}.title`)}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground sm:text-[15px]">{t(`items.${key}.description`)}</p>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
