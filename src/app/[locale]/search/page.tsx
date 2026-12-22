import { Link } from '@/i18n/navigation';
import { ChevronDown, CircleAlert, ExternalLink, FileCheck2, FileText, Gavel, Info, Map, SearchX, TestTube2, UserRoundSearch } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Filters } from '@/components/search/Filters';
import { Pagination } from '@/components/search/Pagination';
import { ResultCard } from '@/components/search/ResultCard';
import { SaveSearchButton } from '@/components/search/SaveSearchButton';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { RelatedTools } from '@/components/seo/RelatedTools';
import { SearchForm } from '@/components/search/SearchForm';
import { districtLabel, tehsilLabel } from '@/lib/data/districts';
import { getCurrentUser } from '@/lib/auth';
import { parseSearchParams, searchLandRecords } from '@/lib/search';
import { pageMetadata } from '@/lib/seo';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { absoluteUrl } from '@/lib/utils';
import type { Locale } from '@/i18n/routing';

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { locale } = await params;
  const raw = await searchParams;
  const t = await getTranslations({ locale: locale as Locale, namespace: 'Search' });
  // Index the search page itself, not the endless result pages.
  return pageMetadata({
    locale,
    path: '/search',
    title: t('metaTitle'),
    description: t('subtitle'),
    noindex: Object.keys(raw).length > 0,
  });
}

function Message({
  icon: Icon,
  title,
  body,
  tone = 'neutral',
}: {
  icon: typeof Info;
  title: string;
  body: string;
  tone?: 'neutral' | 'error';
}) {
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className="rounded-lg border border-dashed px-6 py-10 text-center">
      <Icon
        className={`mx-auto size-8 ${tone === 'error' ? 'text-destructive' : 'text-muted-foreground'}`}
        aria-hidden="true"
      />
      <h2 className="mt-3 font-sans text-lg font-semibold tracking-normal">{title}</h2>
      <p className="mx-auto mt-1.5 max-w-md text-muted-foreground">{body}</p>
    </div>
  );
}

export default async function SearchPage({ params, searchParams }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = await getTranslations('Search');
  const raw = await searchParams;
  const initialLocation = typeof raw.districtCode === 'string' ? {
    district: raw.districtCode,
    tehsil: typeof raw.tehsilCode === 'string' ? raw.tehsilCode : '',
    village: typeof raw.villageCode === 'string' ? raw.villageCode : '',
  } : undefined;
  const parsed = parseSearchParams(initialLocation ? {} : raw);
  const result = parsed.status === 'ok' ? await searchLandRecords(parsed.query) : null;
  const user = result ? await getCurrentUser() : null;

  // Query string kept by the pagination links (page itself is added there).
  const currentQuery = Object.fromEntries(
    Object.entries(raw)
      .map(([key, value]) => [key, Array.isArray(value) ? value[0] : value] as const)
      .filter(([key, value]) => key !== 'page' && value),
  ) as Record<string, string>;

  const place =
    parsed.status === 'ok'
      ? [
          parsed.query.village,
          parsed.query.tehsil && tehsilLabel(parsed.query.district, parsed.query.tehsil, locale),
          districtLabel(parsed.query.district, locale),
        ]
          .filter(Boolean)
          .join(', ')
      : '';

  const structuredData: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: locale === 'hi' ? 'हिमलैंड चेक — जमाबंदी खोज' : 'HimLand Check — Jamabandi Search',
      '@id': `${absoluteUrl(`/${locale}/search`)}#webapplication`,
      url: absoluteUrl(`/${locale}/search`),
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any',
      isAccessibleForFree: true,
      inLanguage: locale,
      description: locale === 'hi'
        ? 'हिमाचल प्रदेश के राजस्व स्थान और जमाबंदी विकल्पों के माध्यम से हिमभूमि से जुड़ी इंटरैक्टिव खोज सुविधा। उपयोगकर्ता को आधिकारिक CAPTCHA स्वयं पूरा करना होता है।'
        : 'An interactive HimBhoomi-linked workflow for choosing Himachal Pradesh revenue locations and Jamabandi record options. The user must complete the official CAPTCHA themselves.',
      browserRequirements: 'JavaScript-enabled browser; interactive session and user-completed HimBhoomi CAPTCHA required.',
      featureList: locale === 'hi'
        ? ['जिला, तहसील और गाँव चुनना', 'उपलब्ध जमाबंदी वर्ष और अभिलेख विकल्प देखना', 'आधिकारिक CAPTCHA पूरा करके अभिलेख लोड करना']
        : ['Select district, tehsil and revenue village', 'View available Jamabandi years and record options', 'Load a record after the user completes the official CAPTCHA'],
      isPartOf: { '@id': `${absoluteUrl('/')}#website` },
      provider: { '@id': `${absoluteUrl('/')}#organization` },
    },
  ];

  return (
    <div data-page="search" className="search-page container py-10 sm:py-14">
      <Breadcrumbs current="search" className="mb-6" />
      <JsonLd data={structuredData} />
      <header className="search-hero max-w-4xl">
        <p className="search-eyebrow">{locale === 'hi' ? 'हिमाचल प्रदेश भूलेख' : 'BHULEKH HIMACHAL PRADESH'}</p>
        <h1 className="text-3xl sm:text-4xl">{t('title')}</h1>
        <p className="mt-3 text-lg text-muted-foreground">{t('subtitle')}</p>
        <div className="search-hero-actions mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-primary">
          <Link href="/map" className="inline-flex min-h-11 items-center gap-1.5 underline underline-offset-4"><Map className="size-[18px] shrink-0 text-secondary" aria-hidden="true" />{locale === 'hi' ? 'खसरा नंबर का भू-नक्शा देखें' : 'View the Khasra number on BhuNaksha'}</Link>
          <Link href="/check" className="inline-flex min-h-11 items-center gap-1.5 underline underline-offset-4"><FileCheck2 className="size-[18px] shrink-0 text-tertiary" aria-hidden="true" />{locale === 'hi' ? 'नकल PDF है? उसे जाँचें' : 'Have a Nakal PDF? Check it'}</Link>
        </div>
      </header>

      <section className="search-workspace mt-8 rounded-xl border bg-card p-5 shadow-sm sm:p-6" aria-label={t('title')}>
        <SearchForm key={JSON.stringify(initialLocation)} initialLocation={initialLocation} />
      </section>

      <section className="search-official mt-6 rounded-xl border border-primary/20 bg-primary/5 p-5 sm:p-6" aria-labelledby="search-official-answer">
        <div className="flex items-center gap-3"><span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-tertiary/10 text-tertiary"><Gavel className="size-5" aria-hidden="true" /></span><h2 id="search-official-answer" className="text-lg font-semibold">{locale === 'hi' ? 'हिमाचल जमाबंदी ऑनलाइन: आधिकारिक स्थिति' : 'Himachal Jamabandi online: the official position'}</h2></div>
        <p className="mt-2 max-w-4xl text-sm leading-relaxed text-muted-foreground">
          {locale === 'hi'
            ? 'राजस्व विभाग का ऑनलाइन दृश्य उपलब्धता और रिकॉर्ड खोजने में मदद करता है, लेकिन हर गाँव या हर वर्ष का डेटा उपलब्ध होना सुनिश्चित नहीं है। विभाग सेटलमेंट कार्य, डिजिटलीकरण की स्थिति और केंद्रीय सर्वर पर अंतिम डेटा आयात की तारीख देखने की सलाह देता है। ऑनलाइन दृश्य को प्रमाणित प्रति न मानें: 5 सितंबर 2025 की राजपत्र अधिसूचना के अनुसार e-District से प्राप्त अद्यतन जमाबंदी प्रति सभी प्रयोजनों के लिए वैध है।'
            : 'The Revenue Department’s online view helps locate available records, but it does not guarantee that every village or year is online. The Department advises users to consider settlement operations, village digitisation status and the last data-import date shown for the central server. Do not treat an ordinary online view as a certified copy: under the Gazette notification dated 5 September 2025, an updated Jamabandi copy obtained through e-District is legally valid for all purposes.'}
        </p>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          {locale === 'hi'
            ? 'स्रोत: हिमाचल प्रदेश राजस्व विभाग की नागरिक सेवाएँ और 5 सितंबर 2025 की राजपत्र अधिसूचना। शुल्क/उपलब्धता बदल सकती है; आवेदन से पहले आधिकारिक पोर्टल पर पुष्टि करें।'
            : 'Sources: Himachal Pradesh Revenue Department citizen services and the Gazette notification dated 5 September 2025. Fees and service availability may change; confirm them on the official portal before applying.'}
        </p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
          <a href="https://ehimbhoomi.nic.in/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 underline underline-offset-4"><span>{locale === 'hi' ? 'आधिकारिक eHimBhoomi' : 'Official eHimBhoomi'}</span><ExternalLink className="size-4 shrink-0" aria-hidden="true" /></a>
          <a href="https://rajpatrahimachal.nic.in/OPENFILE1.aspx?ID=39%2FGAZETTE%2F2025-23%2F05%2F2025+&etype=SPECIAL" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 underline underline-offset-4"><span>{locale === 'hi' ? 'राजपत्र अधिसूचना' : 'Gazette notification'}</span><FileText className="size-4 shrink-0" aria-hidden="true" /></a>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-gutter-md lg:px-gutter-lg py-section flex flex-col gap-gutter-lg" aria-labelledby="search-prepare-title">
        <div className="flex flex-col gap-gutter-xs max-w-4xl">
          <h2 id="search-prepare-title" className="font-headline text-headline-lg text-on-surface">{t('prepareTitle')}</h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">{t('prepareIntro')}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
          {(['location', 'year', 'identifier'] as const).map((key, index) => (
            <article key={key} className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm h-full">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-7 h-7 rounded-full bg-primary text-on-primary inline-flex items-center justify-center font-label text-label-sm tabular-nums shrink-0">{index + 1}</span>
                <h3 className="font-title text-title-md text-on-surface">{t(`prepareItems.${key}.title`)}</h3>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">{t(`prepareItems.${key}.body`)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="search-content-card search-name mt-6 rounded-xl border border-primary/20 bg-primary/5 p-5 sm:p-6" aria-labelledby="search-name-title">
        <div className="flex items-center gap-3"><span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-secondary-container text-on-secondary-container"><UserRoundSearch className="size-5" aria-hidden="true" /></span><h2 id="search-name-title" className="text-xl font-semibold">{t('nameSearchTitle')}</h2></div>
        <p className="mt-2 max-w-4xl text-sm leading-relaxed text-muted-foreground">{t('nameSearchBody')}</p>
      </section>

      {parsed.status === 'idle' && (
        <section className="search-terms mt-8" aria-label={t('termsTitle')}>
          <div className="search-terms-grid">
            <article className="search-terms-card">
              <div className="search-terms-heading">
                <span className="search-terms-icon search-terms-icon-primary" aria-hidden="true">
                  <span className="material-symbols-outlined">pin</span>
                </span>
                <h2>{t('termsTitle')}</h2>
              </div>
              <p className="search-terms-intro">{t('termsIntro')}</p>
              <dl className="search-terms-list">
                {(['khewat', 'khatauni', 'khasra'] as const).map((key) => (
                  <div key={key} className={`search-term-item search-term-${key}`}>
                    <dt><span>{t(`terms.${key}.title`)}</span></dt>
                    <dd>{t(`terms.${key}.body`)}</dd>
                  </div>
                ))}
              </dl>
            </article>

            <article className="search-terms-card search-terms-help">
              <div className="search-terms-help-content">
                <div className="search-terms-heading">
                  <span className="search-terms-icon search-terms-icon-help" aria-hidden="true">
                    <span className="material-symbols-outlined">help_outline</span>
                  </span>
                  <h2>{t('helpTitle')}</h2>
                </div>
                <p className="search-terms-intro">{t('captchaNote')}</p>
                <p className="search-terms-intro search-terms-help-body">{t('helpBody')}</p>
              </div>
              <a href="https://himbhoomilmk.nic.in/viewlandrecords.aspx" target="_blank" rel="noopener noreferrer" className="search-terms-official">
                <span>{t('official.openOfficial')}</span>
                <span className="material-symbols-outlined" aria-hidden="true">open_in_new</span>
              </a>
            </article>
          </div>
        </section>
      )}

      {parsed.status === 'idle' && (
        <section className="bg-surface-header border-y border-outline-variant py-section" aria-labelledby="lookup-example-title">
          <div className="max-w-6xl mx-auto px-gutter-md lg:px-gutter-lg">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
              <div className="lg:col-span-7 flex flex-col gap-gutter-md">
                <h2 id="lookup-example-title" className="font-headline text-headline-md text-on-surface">{t('lookupExample.title')}</h2>
                <ol className="flex flex-col gap-gutter-sm">
                  {(['location', 'khasra', 'result'] as const).map((key, index) => (
                    <li key={key} className="flex items-start gap-gutter-sm">
                      <span className="w-6 h-6 rounded-full bg-primary text-on-primary inline-flex items-center justify-center font-label text-label-sm tabular-nums shrink-0 mt-0.5">{index + 1}</span>
                      <span className="font-body text-body-md text-on-surface-variant text-pretty">{t(`lookupExample.${key}`)}</span>
                    </li>
                  ))}
                </ol>
                <div>
                  <Link href="/blog/how-to-read-jamabandi-khewat-khatauni-khasra#jamabandi-fields" className="inline-flex items-center gap-1 font-label text-label-md text-on-surface hover:text-secondary underline">{t('lookupExample.guide')}</Link>
                </div>
              </div>
              <div className="lg:col-span-5 bg-surface-container-low border border-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between border-b border-outline-variant pb-2">
                  <span className="font-label text-label-sm text-on-surface uppercase">{locale === 'hi' ? 'जमाबंदी नकल का अंश' : 'Nakal Jamabandi Excerpt'}</span>
                  <span className="bg-primary-container text-on-primary-container px-2 py-0.5 rounded font-label text-label-sm tabular-nums">{locale === 'hi' ? 'वर्ष 2020–21' : 'Year 2020–21'}</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead><tr className="border-b border-outline-variant font-label text-label-sm text-on-surface-variant">
                      <th className="py-1.5 pr-2">{locale === 'hi' ? 'खेवट' : 'Khewat'}</th>
                      <th className="py-1.5 pr-2">{locale === 'hi' ? 'खतौनी' : 'Khatauni'}</th>
                      <th className="py-1.5 pr-2">{locale === 'hi' ? 'खसरा नं.' : 'Khasra No.'}</th>
                      <th className="py-1.5">{locale === 'hi' ? 'क्षेत्रफल' : 'Area'}</th>
                    </tr></thead>
                    <tbody className="font-body text-body-sm tabular-nums">
                      <tr className="border-b border-outline-variant text-on-surface-variant"><td className="py-2 pr-2">14</td><td className="py-2 pr-2">29</td><td className="py-2 pr-2">128/1</td><td className="py-2">0-08-10</td></tr>
                      <tr className="bg-primary-container text-on-primary-container font-label"><td className="py-2 pr-2 pl-1 rounded-l">14</td><td className="py-2 pr-2">29</td><td className="py-2 pr-2">128/2</td><td className="py-2 pr-1 rounded-r">0-12-04</td></tr>
                      <tr className="text-on-surface-variant"><td className="py-2 pr-2">14</td><td className="py-2 pr-2">30</td><td className="py-2 pr-2">129</td><td className="py-2">0-15-00</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant border-t border-outline-variant pt-2">{t('lookupExample.caption')}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="search-results mt-10" aria-live="polite">
        {parsed.status === 'idle' && (
          <section className="rounded-xl border bg-card p-6" aria-labelledby="search-faq-title">
            <h2 id="search-faq-title" className="text-2xl">{t('results.faq.title')}</h2>
            <div className="mt-4 divide-y">
              {(['a', 'b', 'c', 'd', 'e'] as const).map((key) => (
                <details key={key} className="group py-4 first:pt-0 last:pb-0">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold marker:hidden">{t(`results.faq.${key}.q`)}<ChevronDown className="size-5 shrink-0 text-muted-foreground transition-transform duration-150 group-open:rotate-180" aria-hidden="true" /></summary>
                  <p className="mt-2 text-muted-foreground">{t(`results.faq.${key}.a`)}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {parsed.status === 'invalid' && (
          <Message icon={Info} title={t('results.invalid.title')} body={t('results.invalid.body')} />
        )}

        {result && parsed.status === 'ok' && (
          <>
            {result.mode === 'demo' && (
              <p className="mb-4 flex items-start gap-2 rounded-md border border-notice-border bg-notice px-4 py-3 text-sm text-notice-foreground">
                <TestTube2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {t('results.demoNotice')}
              </p>
            )}

            <Filters
              defaults={{
                khewat: parsed.query.khewatNumber,
                khatauni: parsed.query.khatauniNumber,
                type: parsed.query.landType,
                year: parsed.query.jamabandiYear,
              }}
            />

            {result.error ? (
              <div className="mt-6">
                <Message
                  tone="error"
                  icon={CircleAlert}
                  title={t('results.error.title')}
                  body={t('results.error.body')}
                />
              </div>
            ) : result.records.length === 0 ? (
              <div className="mt-6">
                <Message icon={SearchX} title={t('results.empty.title')} body={t('results.empty.body')} />
              </div>
            ) : (
              <>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h2 className="font-sans text-lg font-semibold tracking-normal">
                      {t('results.searchedIn', { place })}
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {t('results.summary', { page: result.page, count: result.records.length })}
                    </p>
                  </div>
                  {isSupabaseConfigured && (
                    <SaveSearchButton
                      params={currentQuery}
                      name={[place, parsed.query.khasraNumber && `${parsed.query.khasraNumber}`, parsed.query.jamabandiYear]
                        .filter(Boolean)
                        .join(' · ')}
                      isAuthenticated={Boolean(user)}
                    />
                  )}
                </div>

                <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
                  <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  {t('results.notice')}
                </p>

                <ul className="mt-5 grid gap-4 lg:grid-cols-2">
                  {result.records.map((record) => (
                    <li key={record.id} className="flex">
                      <div className="flex w-full flex-col [&>article]:flex-1">
                        <ResultCard record={record} />
                      </div>
                    </li>
                  ))}
                </ul>

                <Pagination page={result.page} hasMore={result.hasMore} query={currentQuery} />
              </>
            )}
          </>
        )}
      </section>
      
      <section className="search-how" aria-labelledby="search-how-title">
        <div className="search-how-inner">
          <div className="search-how-intro">
            <h2 id="search-how-title">{t('howTitle')}</h2>
            <p>{t('howBody')}</p>
          </div>
          <div className="search-how-steps">
            {(['one', 'two', 'three'] as const).map((key, index) => (
              <article key={key} className="search-how-step">
                <span className="search-how-step-label">{t(`steps.${key}.label`)}</span>
                <h3>{t(`steps.${key}.title`)}</h3>
                <p>{t(`steps.${key}.body`)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-gutter-md lg:px-gutter-lg py-section" aria-labelledby="search-what-title">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <h2 id="search-what-title" className="font-headline text-headline-md text-on-surface">{t('whatTitle')}</h2>
            <div className="flex flex-wrap items-center gap-gutter-xs" aria-label={locale === 'hi' ? 'अधिसूचित प्रति शुल्क' : 'Notified copy charges'}>
              <span className="bg-secondary-container text-on-secondary-container px-2.5 py-1 rounded font-label text-label-sm tabular-nums">
                {locale === 'hi' ? 'e-District: ₹50 / आवेदन' : 'e-District: ₹50 / application'}
              </span>
              <span className="bg-surface-container text-on-surface px-2.5 py-1 rounded font-label text-label-sm tabular-nums">
                {locale === 'hi' ? 'लोक मित्र केंद्र: ₹20 / पृष्ठ' : 'Lok Mitra Kendra: ₹20 / page'}
              </span>
            </div>
          </div>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">{t('whatBody')}</p>
          <div>
            <Link href="/blog/ehimbhoomi-himachal-land-records-guide" className="inline-flex items-center gap-1 font-label text-label-md text-on-surface hover:text-secondary underline">
              {locale === 'hi' ? 'ई-हिमभूमि पर जमाबंदी खोजने की मार्गदर्शिका' : 'Read the eHimBhoomi Jamabandi lookup guide'}
            </Link>
          </div>
        </div>
      </section>
      <RelatedTools current="search" />
    </div>
  );
}
