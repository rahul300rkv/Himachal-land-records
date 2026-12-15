import { ArrowDown, FileCheck2, ShieldCheck } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { HeroSearch } from './HeroSearch';

export async function Hero() {
  const t = await getTranslations('Home.hero');

  return (
    <>
      <section className="cinematic-hero">
        <div className="cinematic-hero__media" aria-hidden="true">
          <Image src="/images/himachal-concept-hero.webp" alt="" fill priority fetchPriority="high" quality={72} sizes="100vw" className="object-cover" />
          <div className="cinematic-hero__gradient" />
        </div>
        <svg className="pointer-events-none absolute inset-x-0 bottom-8 z-[1] h-[44%] w-full text-[#2a102d]/30" viewBox="0 0 1440 420" preserveAspectRatio="none" aria-hidden="true">
          <path d="M-20 340 180 210l160 58 210-145 190 74 160-112 210 120 170-66 190 119" fill="none" stroke="currentColor" strokeWidth="1.25" strokeDasharray="8 8" />
          <path d="M80 392 310 278l180 72 240-124 170 74 220-112 260 128" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="550" cy="123" r="7" fill="none" stroke="currentColor" />
          <circle cx="1110" cy="205" r="7" fill="none" stroke="currentColor" />
        </svg>

        <div className="container relative z-10 flex min-h-[calc(100svh-4rem)] flex-col items-start justify-start px-4 pb-24 pt-20 text-left sm:min-h-[calc(100svh-4.5rem)] sm:px-6 sm:pb-28 sm:pt-24 lg:min-h-[calc(100vh-5rem)] lg:pb-32 lg:pt-28">
          <p className="field-note animate-fade-rise text-[#69566b]">
            <ShieldCheck className="size-4" aria-hidden="true" /> {t('trustNote')}
          </p>
          <h1 className="font-display animate-fade-rise sketch-underline mt-6 max-w-5xl text-4xl font-normal leading-[1.02] tracking-[-1.5px] text-[#2a102d] sm:text-5xl md:text-6xl lg:text-7xl">{t('title')}</h1>
          <p className="animate-fade-rise-delay mt-6 max-w-xl text-base leading-relaxed text-[#69566b] sm:text-lg">{t('subtitle')}</p>
          <div className="animate-fade-rise-delay-2 mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row">
            <a href="#land-search" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-[#2a102d] px-7 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#3a2140] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2b134]">
              {t('chooseLocation')} <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <Link href="/check" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-[#2a102d]/25 bg-white/75 px-6 py-3 text-sm font-semibold text-[#2a102d] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2b134]">
              <FileCheck2 className="size-4" aria-hidden="true" /> {t('pdfAction')}
            </Link>
          </div>
        </div>
      </section>
      <section id="land-search" className="concept-grid scroll-mt-24 border-b bg-[#e9eef1]/92 backdrop-blur-xl">
        <div className="container py-8 sm:py-10">
          <HeroSearch />
        </div>
      </section>
    </>
  );
}
