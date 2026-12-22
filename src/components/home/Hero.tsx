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
          <p className="field-note animate-fade-rise inline-flex items-center gap-1.5 self-start rounded-full border border-[#D8E0E6] bg-white px-3 py-1 text-xs font-semibold tracking-wide text-[#5A4D5B]">
            <ShieldCheck className="size-4" aria-hidden="true" /> {t('trustNote')}
          </p>
          <h1 className="font-display animate-fade-rise mt-4 max-w-4xl text-[30px] font-semibold leading-[1.27] tracking-[-0.25px] text-[#2B102D] sm:text-4xl md:text-[40px] md:leading-[1.2]">{t('title')}</h1>
          <p className="animate-fade-rise-delay mt-4 max-w-2xl text-base leading-[1.65] text-[#5A4D5B] sm:text-lg">{t('subtitle')}</p>
          <div className="animate-fade-rise-delay-2 mt-5 flex flex-wrap items-center gap-2.5 sm:mt-6">
            <a href="#land-search" className="inline-flex min-h-11 items-center justify-center gap-2 rounded bg-[#2B102D] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#5A4D5B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A67C2E] focus-visible:ring-offset-2">
              {t('chooseLocation')} <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <Link href="/check" className="inline-flex min-h-11 items-center justify-center gap-2 rounded border border-[#D8E0E6] bg-white px-5 py-2.5 text-sm font-semibold text-[#2B102D] transition-colors hover:border-[#2B102D] hover:bg-[#F8FAFB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A67C2E] focus-visible:ring-offset-2">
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
