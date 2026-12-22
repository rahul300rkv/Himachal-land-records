import { getLocale, getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { RELATED_TOOLS, TOOL_HREFS, type ToolKey } from '@/lib/tool-links';
import { getLocalizedLandingPage } from '@/lib/seo/landing-pages';

function ToolIcon({ tool }: { tool: ToolKey }) {
  const paths: Record<ToolKey, ReactNode> = {
    search: <><path d="m20 20-4.2-4.2" /><circle cx="10.8" cy="10.8" r="6.3" /></>,
    map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" /><path d="M9 3v15M15 6v15" /></>,
    nakal: <><path d="M6 3h9l4 4v14H6z" /><path d="M14 3v5h5M9 13h7M9 17h7" /></>,
    converter: <><path d="M4 7h15l-3-3M20 17H5l3 3" /><path d="M19 7v4M5 17v-4" /></>,
    stampDuty: <><path d="M7 3h10v5a5 5 0 0 1-10 0V3Z" /><path d="M5 21h14M8 16h8v5H8z" /></>,
    circleRate: <><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5c-.7-.8-1.7-1.2-3.1-1.2-1.6 0-2.7.8-2.7 2s1.1 1.8 2.7 2.2 2.7 1 2.7 2.3-1.1 2.2-2.9 2.2c-1.4 0-2.6-.5-3.5-1.5M12 5.5v13" /></>,
    verify: <><path d="M12 3 19 6v5c0 4.6-2.8 7.8-7 10-4.2-2.2-7-5.4-7-10V6l7-3Z" /><path d="m9 12 2 2 4-4" /></>,
  };
  return (
    <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#A67C2E]/10 text-[#7D5808]">
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        {paths[tool]}
      </svg>
    </span>
  );
}

/** Descriptive internal links to the next logical tools, driven by lib/tool-links.ts. */
export async function RelatedTools({ current }: { current: ToolKey }) {
  const t = await getTranslations('Seo');
  const locale = await getLocale();
  const landingSlugs: Partial<Record<ToolKey, string[]>> = {
    search: ['himachal-jamabandi-checker-online', 'himachal-bhunaksha-khasra-map'],
    map: ['himachal-bhunaksha-khasra-map', 'documents-before-buying-land-himachal'],
    nakal: ['himachal-jamabandi-checker-online', 'documents-before-buying-land-himachal'],
    verify: ['documents-before-buying-land-himachal', 'section-118-land-purchase-himachal'],
  };
  const landingPages = (landingSlugs[current] ?? [])
    .map((slug) => getLocalizedLandingPage(slug, locale))
    .filter((page): page is NonNullable<typeof page> => Boolean(page));

  if (current === 'map') {
    return (
      <div className="map-related-wrap mt-12 space-y-10">
        <section aria-labelledby="related-tools" className="rounded-2xl border border-[#2B102D]/15 bg-[#F8F6F1] px-5 py-6 sm:px-7 sm:py-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7D5808]">
              {locale === 'hi' ? 'हिमलैंड चेक टूल्स' : 'HIMLAND CHECK TOOLS'}
            </p>
            <h2 id="related-tools" className="mt-2 font-serif text-2xl font-semibold leading-tight text-[#2B102D] sm:text-3xl">
              {locale === 'hi' ? 'संबंधित भूमि रिकॉर्ड टूल' : 'Related land-record tools'}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#625B63] sm:text-base">
              {locale === 'hi' ? 'खसरा नक्शा देखने के बाद जमाबंदी, दस्तावेज़ और भूमि विवरण की अगली जाँच करें।' : 'Continue with the related checks for Jamabandi records, documents and land details after viewing a Khasra map.'}
            </p>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {RELATED_TOOLS[current].map((key) => (
              <li key={key} className="min-w-0">
                <Link href={TOOL_HREFS[key]} className="group flex h-full min-h-[150px] flex-col rounded-xl border border-[#2B102D]/15 bg-white p-4 shadow-[0_2px_10px_rgba(43,16,45,0.04)] transition-all hover:-translate-y-0.5 hover:border-[#A67C2E]/60 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A67C2E]">
                  <span className="flex w-full items-center justify-between gap-3">
                    <ToolIcon tool={key} />
                    <span aria-hidden="true" className="text-xl text-[#A67C2E] transition-transform group-hover:translate-x-1">↗</span>
                  </span>
                  <span className="mt-4 font-semibold leading-snug text-[#2B102D]">{t(`tools.${key}.name`)}</span>
                  <span className="mt-1.5 text-sm leading-5 text-[#625B63]">{t(`tools.${key}.hint`)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {landingPages.length > 0 && (
          <section aria-labelledby="map-related-guides" className="px-1">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7D5808]">
                  {locale === 'hi' ? 'आगे पढ़ें' : 'READ NEXT'}
                </p>
                <h2 id="map-related-guides" className="mt-2 font-serif text-2xl font-semibold leading-tight text-[#2B102D] sm:text-3xl">
                  {locale === 'hi' ? 'इस खोज से जुड़े गाइड' : 'Guides for this search'}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
                  {locale === 'hi' ? 'भूमि रिकॉर्ड और खरीद से जुड़े अगले सवालों के लिए विस्तृत मार्गदर्शन पढ़ें।' : 'Explore detailed guidance for the next questions around land records and property checks.'}
                </p>
              </div>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {landingPages.map((page, index) => (
                <Link key={page.slug} href={`/land-records/${page.slug}`} className="group flex h-full min-h-[150px] items-start gap-4 rounded-2xl border border-[#2B102D]/15 bg-card p-5 transition-colors hover:border-[#A67C2E]/60 hover:bg-[#F8F6F1] sm:p-6">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#2B102D]/[0.06] font-serif text-lg font-semibold text-[#2B102D]">{String(index + 1).padStart(2, '0')}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold leading-snug text-[#2B102D]">{page.h1}</span>
                    <span className="mt-2 block text-sm leading-6 text-muted-foreground">{page.description}</span>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#7D5808]">
                      {locale === 'hi' ? 'गाइड पढ़ें' : 'Read guide'}
                      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
        <div className="flex justify-center border-t border-[#2B102D]/10 pt-5">
          <Link href="/tools" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#2B102D]/20 px-5 py-2.5 text-sm font-semibold text-[#2B102D] transition-colors hover:border-[#A67C2E] hover:bg-[#F8F6F1]">
            {t('related.all')}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section aria-labelledby="related-tools" className="mt-10 border-t border-border pt-6">
      <h2 id="related-tools" className="text-2xl sm:text-3xl">{t('related.title')}</h2>
      <p className="mt-2 max-w-3xl text-muted-foreground">{t('related.intro')}</p>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {RELATED_TOOLS[current].map((key) => (
          <li key={key}>
            <Link href={TOOL_HREFS[key]} className="flex h-full min-h-12 flex-col rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/50">
              <span className="font-semibold text-primary">{t(`tools.${key}.name`)}</span>
              <span className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(`tools.${key}.hint`)}</span>
              {current === 'search' && <ArrowRight className="mt-auto size-[18px] self-end pt-1 text-muted-foreground" aria-hidden="true" />}
            </Link>
          </li>
        ))}
      </ul>
      {landingPages.length > 0 && (
        <div className="mt-8 border-t border-border pt-6">
          <h3 className="text-xl sm:text-2xl">{locale === 'hi' ? 'आपके प्रश्न से जुड़े गाइड' : 'Guides for this search'}</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {landingPages.map((page) => (
              <Link key={page.slug} href={`/land-records/${page.slug}`} className="rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/50">
                <span className="font-semibold text-primary">{page.h1}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{page.description}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
      {current === 'nakal' && (
        <p className="mt-4">
          <Link href="/blog/how-to-read-jamabandi-khewat-khatauni-khasra" className="font-semibold text-primary underline underline-offset-4">
            {locale === 'hi' ? 'चित्रों से जमाबंदी के खाने और हिस्से समझें' : 'Read the illustrated Jamabandi field and share guide'}
          </Link>
        </p>
      )}
      <Link href="/tools" className="mt-4 inline-flex min-h-10 items-center font-medium text-primary underline underline-offset-4">
        {t('related.all')}
      </Link>
    </section>
  );
}
