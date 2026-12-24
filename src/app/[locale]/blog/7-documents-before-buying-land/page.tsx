import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowRight, CalendarDays, CheckCircle2, ExternalLink, ListOrdered } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { JsonLd } from '@/components/seo/JsonLd';
import type { Locale } from '@/i18n/routing';
import { BLOG_GUIDES } from '@/lib/blog-guides';
import { pageMetadata } from '@/lib/seo';
import { SITE, formatEditorialDate } from '@/lib/site';
import { absoluteUrl } from '@/lib/utils';

const PUBLISHED_AT = '2026-11-15T09:00:00+05:30';
const UPDATED_AT = '2026-12-03T07:30:00+05:30';

const DOCUMENTS = [
  { key: 'jamabandi', url: 'https://himbhoomilmk.nic.in/viewlandrecords.aspx' },
  { key: 'tatima', url: 'https://bhunakshahp.nic.in/' },
  { key: 'intkal', url: 'https://himbhoomilmk.nic.in/viewlandrecords.aspx' },
  { key: 'titleDeed', url: 'https://ngdrshp.gov.in/NGDRS_HP_LIVE' },
  { key: 'mortgage', url: 'https://ngdrshp.gov.in/NGDRS_HP_LIVE' },
  { key: 'landUse', url: 'https://himachal.nic.in/revenue' },
  { key: 'section118', url: 'https://himachal.nic.in/revenue' },
] as const;

const SOURCES = [
  { label: 'HimBhoomi public land records', url: 'https://himbhoomilmk.nic.in/viewlandrecords.aspx' },
  { label: 'BhuNaksha Himachal Pradesh', url: 'https://bhunakshahp.nic.in/' },
  { label: 'NGDRS Himachal Pradesh (registration)', url: 'https://ngdrshp.gov.in/NGDRS_HP_LIVE' },
  { label: 'Himachal Pradesh Revenue Department', url: 'https://himachal.nic.in/revenue' },
  { label: 'Revenue Department notification amending the H.P. Land Records Manual, 9 January 2012', url: 'https://himachal.nic.in/WriteReadData/l892s/13_l892s/1661490343.pdf' },
];

const SLUG = '7-documents-before-buying-land';

type Props = { params: Promise<{ locale: string }> };
type Lang = 'en' | 'hi';

function formatDate(iso: string, language: Lang) {
  return new Intl.DateTimeFormat(language === 'hi' ? 'hi-IN' : 'en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  }).format(new Date(iso));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: 'Blog.sevenDocuments' });
  return pageMetadata({
    locale,
    path: `/blog/${SLUG}`,
    title: t('title'),
    description: t('intro'),
    type: 'article',
    publishedTime: PUBLISHED_AT,
    modifiedTime: UPDATED_AT,
  });
}

export default async function SevenDocumentsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const language: Lang = locale === 'hi' ? 'hi' : 'en';
  const t = await getTranslations('Blog.sevenDocuments');
  const articleUrl = absoluteUrl(`/${locale}/blog/${SLUG}`);

  const labels =
    language === 'hi'
      ? {
          home: 'होम',
          blog: 'ब्लॉग',
          published: 'प्रकाशित',
          updated: 'अद्यतन',
          editoriallyMaintained: 'संपादकीय रूप से देखरेख',
          readTime: '7 दस्तावेज़ों की जाँच-सूची',
          toc: 'इस लेख में',
          checklist: 'त्वरित जाँच-सूची',
          checklistHint: 'सौदे में पैसा देने से पहले इन सातों की प्रमाणित प्रतियाँ और सत्यापन पूरा करें।',
          sources: 'आधिकारिक स्रोत',
          related: 'और मार्गदर्शिकाएँ पढ़ें',
          allGuides: 'सभी मार्गदर्शिकाएँ',
          readMore: 'पढ़ें',
        }
      : {
          home: 'Home',
          blog: 'Blog',
          published: 'Published',
          updated: 'Last updated',
          editoriallyMaintained: 'Editorially maintained by',
          readTime: '7-document checklist',
          toc: 'In this guide',
          checklist: 'Quick checklist',
          checklistHint: 'Get certified copies and independent verification of all seven before any money changes hands.',
          sources: 'Official sources',
          related: 'More guides',
          allGuides: 'All guides',
          readMore: 'Read guide',
        };

  const relatedSlugs = [
    'how-to-read-jamabandi-khewat-khatauni-khasra',
    'section-118-permission-himachal-land-buyers',
    'himachal-land-mutation-intkal-guide',
  ];
  const relatedGuides = relatedSlugs.flatMap((slug) => {
    const guide = BLOG_GUIDES.find((item) => item.slug === slug);
    return guide ? [guide] : [];
  });

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': `${articleUrl}#article`,
      headline: t('title'),
      description: t('intro'),
      image: [absoluteUrl('/images/seven-land-documents.webp')],
      datePublished: PUBLISHED_AT,
      dateModified: UPDATED_AT,
      inLanguage: language === 'hi' ? 'hi-IN' : 'en-IN',
      mainEntityOfPage: articleUrl,
      author: { '@type': 'Person', name: SITE.operatorName, url: absoluteUrl(`/${locale}/about`) },
      editor: { '@type': 'Person', name: SITE.operatorName, url: absoluteUrl(`/${locale}/about`) },
      publisher: { '@id': `${absoluteUrl('/')}#organization` },
      about: DOCUMENTS.map(({ key }) => t(`items.${key}.title`)),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: labels.home, item: absoluteUrl(`/${locale}`) },
        { '@type': 'ListItem', position: 2, name: labels.blog, item: absoluteUrl(`/${locale}/blog`) },
        { '@type': 'ListItem', position: 3, name: t('title'), item: articleUrl },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      '@id': `${articleUrl}#documents`,
      name: t('title'),
      itemListOrder: 'https://schema.org/ItemListOrderAscending',
      numberOfItems: DOCUMENTS.length,
      itemListElement: DOCUMENTS.map(({ key }, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: t(`items.${key}.title`),
        url: `${articleUrl}#${key}`,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      '@id': `${articleUrl}#how-to`,
      name: t('title'),
      description: t('intro'),
      step: DOCUMENTS.map(({ key }, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        name: t(`items.${key}.title`),
        text: `${t(`items.${key}.shows`)} ${t(`items.${key}.flags`)}`,
        url: `${articleUrl}#${key}`,
      })),
    },
  ];

  return (
    <article className="container max-w-5xl py-8 sm:py-12">
      <JsonLd data={jsonLd} />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li><a href={`/${locale}`} className="hover:underline">{labels.home}</a></li>
          <li aria-hidden="true">/</li>
          <li><a href={`/${locale}/blog`} className="hover:underline">{labels.blog}</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="line-clamp-1 text-foreground">{t('title')}</li>
        </ol>
      </nav>

      <header className="relative overflow-hidden rounded-[1.75rem] border border-primary/15 bg-card px-5 py-7 shadow-[0_16px_48px_hsl(var(--shadow-color)/0.07)] sm:px-9 sm:py-10">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-leaf via-accent to-primary" />
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-leaf">{t('eyebrow')}</p>
        <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{labels.readTime}</p>
        <h1 className="mt-3 max-w-4xl text-4xl font-medium leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">{t('title')}</h1>
        <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium text-muted-foreground sm:text-sm">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-4" aria-hidden="true" />
            {labels.published}: <time dateTime={PUBLISHED_AT}>{formatDate(PUBLISHED_AT, language)}</time>
          </span>
          <span>
            {labels.updated}: <time dateTime={UPDATED_AT}>{formatDate(UPDATED_AT, language)}</time>
          </span>
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          {language === 'hi' ? 'लेखन व संपादकीय समीक्षा:' : 'Written & reviewed by'}{' '}
          <a href={`/${locale}/about`} className="font-semibold text-primary underline underline-offset-4">{SITE.operatorName}</a>
          {' · '}
          {language === 'hi' ? `संपादकीय समीक्षा तिथि: ${formatEditorialDate(locale)}` : `Editorial review: ${formatEditorialDate(locale)}`}
        </p>
        <p className="mt-6 max-w-3xl border-t border-border/70 pt-5 text-base leading-8 text-foreground/80 sm:text-lg">{t('intro')}</p>
      </header>

      <figure className="concept-card relative mt-8 aspect-[16/8] overflow-hidden rounded-[1.75rem] border bg-muted shadow-[0_18px_48px_hsl(var(--shadow-color)/0.12)]">
        <Image src="/images/seven-land-documents.webp" alt={t('title')} fill priority sizes="(min-width: 1024px) 896px, 100vw" className="object-cover" />
      </figure>

      <aside className="mt-8 rounded-2xl border border-notice-border bg-notice p-5 text-sm leading-relaxed text-notice-foreground sm:p-6">{t('warning')}</aside>

      {/* Table of contents */}
      <nav aria-label={labels.toc} className="mt-8 rounded-2xl border border-primary/15 bg-muted/45 p-5 shadow-sm sm:p-7">
        <h2 className="flex items-center gap-2 text-lg font-serif text-foreground">
          <ListOrdered className="size-5" aria-hidden="true" />
          {labels.toc}
        </h2>
        <ol className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
          {DOCUMENTS.map(({ key }, index) => (
            <li key={key} className="flex gap-2">
              <span className="font-semibold text-primary">{index + 1}.</span>
              <a href={`#${key}`} className="block rounded-lg border border-transparent bg-card/75 px-3 py-2.5 text-foreground/80 transition hover:border-primary/20 hover:bg-card hover:text-primary hover:underline">
                {t(`items.${key}.title`)}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Document sections */}
      <div className="mt-12 space-y-6">
        {DOCUMENTS.map(({ key, url }, index) => (
          <section key={key} className="scroll-mt-24 rounded-2xl border bg-card p-5 shadow-[0_10px_32px_hsl(var(--shadow-color)/0.05)] transition-shadow hover:shadow-[0_16px_40px_hsl(var(--shadow-color)/0.09)] sm:p-8" id={key}>
            <div className="flex gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent font-serif text-lg font-semibold text-accent-foreground ring-1 ring-inset ring-primary/10">{index + 1}</span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t('documentLabel')}</p>
                <h2 className="mt-1 text-2xl sm:text-3xl">{t(`items.${key}.title`)}</h2>
              </div>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div><h3 className="text-base">{t('whatItShows')}</h3><p className="mt-2 leading-relaxed text-muted-foreground">{t(`items.${key}.shows`)}</p></div>
              <div><h3 className="text-base">{t('redFlags')}</h3><p className="mt-2 leading-relaxed text-muted-foreground">{t(`items.${key}.flags`)}</p></div>
            </div>
            <div className="mt-6 rounded-xl border border-primary/10 bg-muted/55 p-4 sm:p-5">
              <h3 className="text-base">{t('onlineCheck')}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(`items.${key}.online`)}</p>
              <a href={url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                {t(`items.${key}.link`)} <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            </div>
          </section>
        ))}
      </div>

      {/* Final takeaway */}
      <section className="mt-12 overflow-hidden rounded-[1.75rem] bg-primary p-6 text-primary-foreground shadow-[0_18px_48px_hsl(var(--shadow-color)/0.16)] sm:p-9">
        <h2 className="text-2xl text-primary-foreground">{t('final.title')}</h2>
        <p className="mt-3 leading-relaxed text-primary-foreground/85">{t('final.body')}</p>
      </section>

      {/* Quick checklist */}
      <section className="mt-8 rounded-2xl border bg-card p-5 shadow-sm sm:p-8" aria-labelledby="quick-checklist">
        <h2 id="quick-checklist" className="text-xl font-serif text-foreground">{labels.checklist}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{labels.checklistHint}</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {DOCUMENTS.map(({ key }) => (
            <li key={key} className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-leaf" aria-hidden="true" />
              <a href={`#${key}`} className="text-foreground hover:underline">{t(`items.${key}.title`)}</a>
            </li>
          ))}
        </ul>
      </section>

      {/* Sources */}
      <section className="mt-8 rounded-2xl border bg-card p-5 shadow-sm sm:p-7">
        <h2 className="text-xl">{labels.sources}</h2>
        <ul className="mt-4 space-y-3">
          {SOURCES.map((source) => (
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
                {source.label}
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Related guides */}
      {relatedGuides.length > 0 && (
        <section className="mt-14 rounded-[1.75rem] border bg-muted/30 p-5 sm:p-7" aria-labelledby="related-guides">
          <div className="flex items-end justify-between gap-4">
            <h2 id="related-guides" className="text-2xl font-serif text-foreground">{labels.related}</h2>
            <a href={`/${locale}/blog`} className="text-sm font-semibold text-primary hover:underline">
              {labels.allGuides} →
            </a>
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {relatedGuides.map((related) => (
              <a
                key={related.slug}
                href={`/${locale}/blog/${related.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
              >
                <div className="relative aspect-[16/9] bg-muted">
                  <Image
                    src={related.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 420px, (min-width: 640px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{related.readTime[language]}</p>
                  <h3 className="mt-2 text-base font-serif leading-snug text-foreground group-hover:underline">{related.title[language]}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{related.summary[language]}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    {labels.readMore}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}