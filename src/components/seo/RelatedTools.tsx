import { getLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { RELATED_TOOLS, TOOL_HREFS, type ToolKey } from '@/lib/tool-links';
import { getLocalizedLandingPage } from '@/lib/seo/landing-pages';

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
