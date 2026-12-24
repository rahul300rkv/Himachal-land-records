import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowRight, CalendarDays, ChevronDown, ExternalLink, ListOrdered, ShieldAlert } from 'lucide-react';
import { setRequestLocale } from 'next-intl/server';
import { JsonLd } from '@/components/seo/JsonLd';
import { JamabandiWalkthrough } from '@/components/seo/JamabandiWalkthrough';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { GuideReadingTools } from '@/components/blog/GuideReadingTools';
import type { Locale } from '@/i18n/routing';
import { BLOG_GUIDES, getBlogGuide, type BlogGuide } from '@/lib/blog-guides';
import { pageMetadata } from '@/lib/seo';
import { SITE, formatEditorialDate } from '@/lib/site';
import { absoluteUrl } from '@/lib/utils';

type Props = { params: Promise<{ locale: string; slug: string }> };
type Lang = 'en' | 'hi';
type Section = BlogGuide['sections'][number];

/* ---------- helpers ---------- */

function isFaqSection(section: Section) {
  return /^(?:frequently asked questions|अक्सर पूछे जाने वाले प्रश्न)/i.test(section.title.en) ||
    /^(?:frequently asked questions|अक्सर पूछे जाने वाले प्रश्न)/i.test(section.title.hi);
}

/** Splits "Question? Answer." strings at the first "? ". */
function parseFaq(items: string[]) {
  return items
    .map((item) => {
      const idx = item.indexOf('? ');
      if (idx === -1) return null;
      return { question: item.slice(0, idx + 1).trim(), answer: item.slice(idx + 2).trim() };
    })
    .filter((x): x is { question: string; answer: string } => Boolean(x && x.answer));
}

/** Group complete sentences into compact editorial paragraphs without changing wording. */
function splitIntoReadingParagraphs(value: string, maxWords = 42) {
  const sentences = value.trim().split(/(?<=[.!?।])\s+/).filter(Boolean);
  const paragraphs: string[] = [];
  let current: string[] = [];
  let currentWords = 0;

  for (const sentence of sentences) {
    const sentenceWords = sentence.split(/\s+/).length;
    if (current.length > 0 && (current.length >= 2 || currentWords + sentenceWords > maxWords)) {
      paragraphs.push(current.join(' '));
      current = [];
      currentWords = 0;
    }
    current.push(sentence);
    currentWords += sentenceWords;
  }

  if (current.length > 0) paragraphs.push(current.join(' '));
  return paragraphs;
}

function formatDate(iso: string, language: Lang) {
  return new Intl.DateTimeFormat(language === 'hi' ? 'hi-IN' : 'en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  }).format(new Date(iso));
}

/** Data links are written as /en/...; point them at the active locale. */
function localizeHref(href: string, locale: string) {
  if (!href.startsWith('/')) return href;
  return href.replace(/^\/(en|hi)(?=\/|$)/, `/${locale}`);
}

const TABLE_HEADERS: Record<Lang, string[]> = {
  en: ['Term', 'What it records', 'When', 'Handled by', 'Legal effect'],
  hi: ['शब्द', 'क्या दर्ज करता है', 'कब', 'कौन संभालता है', 'कानूनी प्रभाव'],
};

/* ---------- section renderer ---------- */

function renderSectionContent(language: Lang, locale: string, section: Section, isEhimBhoomi = false, improveReadingFlow = false, isNishandehi = false) {
  const items = section.list?.[language] ?? [];
  const faq = isFaqSection(section);
  const hasTable = !faq && items.length > 0 && items.every((item) => item.includes('|'));
  const faqItems = faq ? parseFaq(items) : [];
  const showFaq = faq && faqItems.length > 0;
  const isOnlineApplication = isNishandehi && section.title.en === 'How to apply for Nishandehi online';
  const processSteps = isOnlineApplication
    ? (section.body[language].match(/(?:Step|चरण)\s+\d+:[\s\S]*?(?=(?:Step|चरण)\s+\d+:|$)/g) ?? [])
    : [];

  return (
    <div className="space-y-5">
      <h2 className="max-w-3xl text-2xl font-serif tracking-tight text-foreground sm:text-3xl">{section.title[language]}</h2>
      {section.citation && (
        <p className={isEhimBhoomi ? "mt-1 border-l-4 border-primary/50 pl-3 text-sm font-medium leading-6 text-foreground" : improveReadingFlow ? "mt-2 max-w-3xl rounded-r-lg border-l-4 border-primary/35 bg-muted/35 px-4 py-3 text-sm font-medium leading-6 text-foreground/85" : "mt-1 text-xs italic text-muted-foreground/80 border-l-2 border-muted pl-3"}>
          {section.citation[language]}
        </p>
      )}
      <div className={isEhimBhoomi ? "max-w-[68ch] space-y-7 text-base leading-7 text-foreground" : "max-w-3xl space-y-4 text-base leading-7 text-foreground/80"}>
        {isOnlineApplication ? (
          <ol className="space-y-3.5">
            {processSteps.map((step, stepIndex) => {
              const prefix = step.match(/^(Step|चरण)\s+(\d+):\s*/);
              const detail = prefix ? step.slice(prefix[0].length) : step;
              const label = language === 'hi' ? `चरण ${stepIndex + 1}` : `Step ${stepIndex + 1}`;
              return (
                <li key={stepIndex} className="flex items-start gap-3 rounded-xl border border-primary/10 bg-muted/25 p-4 sm:p-5">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">{stepIndex + 1}</span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-foreground">{label}</h3>
                    <p className="mt-1.5 text-sm leading-7 text-foreground/85 sm:text-base">{detail}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        ) : (isEhimBhoomi || improveReadingFlow ? splitIntoReadingParagraphs(section.body[language], 42) : [section.body[language]]).map((paragraph, paragraphIndex) => {
          const lead = improveReadingFlow ? paragraph.match(/^(.+?[.!?।])\s+([\s\S]+)$/) : null;
          return (
            <p key={paragraphIndex}>
              {lead ? <><strong className="font-semibold text-foreground">{lead[1]}</strong> {lead[2]}</> : paragraph}
            </p>
          );
        })}
      </div>

      {hasTable && (
        <div className="mt-4 overflow-x-auto">
          <table className={`w-full text-sm border-collapse border border-muted ${improveReadingFlow ? 'min-w-[760px]' : ''}`}>
            <thead>
              <tr>
                {TABLE_HEADERS[language].map((header) => (
                  <th key={header} className="text-left bg-muted/70 font-semibold text-foreground border-b border-muted p-3">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map((item, ri) => (
                <tr key={ri} className="border-b border-muted/50">
                  {item.split('|').map((cell, ci) => {
                    const text = cell.trim();
                    if (ci === 0) {
                      const [name, ...rest] = text.split(': ');
                      return (
                        <td key={ci} className="p-3 align-top">
                          <span className="font-semibold text-foreground">{name}</span>
                          {rest.length > 0 && (
                            <span className="mt-1 block text-xs text-muted-foreground">{rest.join(': ')}</span>
                          )}
                        </td>
                      );
                    }
                    return (
                      <td key={ci} className={isEhimBhoomi || improveReadingFlow ? "p-3 align-top text-foreground/90 leading-6" : "p-3 align-top text-muted-foreground"}>
                        {text}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showFaq && (
        <div id="faq-section" className="mt-4 space-y-3">
          {faqItems.map((faqItem, i) => (
            <details key={i} className="group rounded-xl border bg-muted/20 px-4 py-4 transition-colors open:border-primary/20 open:bg-card open:shadow-sm">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-3 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                <span>{faqItem.question}</span>
                <ChevronDown className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="mt-3 max-w-3xl leading-7 text-foreground/80">{faqItem.answer}</p>
            </details>
          ))}
        </div>
      )}

      {!hasTable && !showFaq && items.length > 0 && (
        isEhimBhoomi && section.title.en === 'A safer pre-purchase sequence' ? (
          <ol className="mt-5 max-w-3xl space-y-3">
            {items.map((item, itemIndex) => (
              <li key={itemIndex} className="flex items-start gap-3 rounded-xl border border-primary/10 bg-muted/25 p-3.5 text-sm leading-6 text-foreground/80">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">{itemIndex + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        ) : (
          <ul className={isEhimBhoomi ? "mt-4 max-w-3xl space-y-3 list-disc list-outside pl-5 text-foreground leading-7 sm:text-base marker:text-primary" : improveReadingFlow ? "mt-5 max-w-3xl space-y-3.5 list-disc list-outside pl-5 text-foreground/85 leading-7 sm:text-base marker:text-primary" : "mt-4 space-y-2 list-disc list-inside text-muted-foreground leading-relaxed sm:text-sm"}>
            {items.map((item, itemIndex) => (
              <li key={itemIndex}>{item}</li>
            ))}
          </ul>
        )
      )}

      {section.note && (
        <aside className="mt-5 flex max-w-3xl items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-950 shadow-sm sm:p-5 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100" role="note">
          <ShieldAlert className="mt-0.5 size-5 shrink-0 text-amber-800 dark:text-amber-300" aria-hidden="true" />
          <p className="text-sm font-medium leading-6 text-amber-950 sm:text-base sm:leading-7 dark:text-amber-100">{section.note[language]}</p>
        </aside>
      )}

      {section.link && (() => {
        const href = localizeHref(section.link.href, locale);
        const external = !href.startsWith('/');
        return (
          <a
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className={isEhimBhoomi || improveReadingFlow
              ? external
                ? 'mt-3 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2'
                : 'mt-3 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-primary/25 bg-background px-4 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2'
              : 'mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline'}
          >
            {section.link.label[language]}
            {isEhimBhoomi || improveReadingFlow
              ? external ? <ExternalLink className="size-4" aria-hidden="true" /> : <ArrowRight className="size-4" aria-hidden="true" />
              : ' →'}
          </a>
        );
      })()}
    </div>
  );
}

/* ---------- Next.js hooks ---------- */

export function generateStaticParams() {
  return BLOG_GUIDES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const guide = getBlogGuide(slug);
  if (!guide) return {};
  const language: Lang = locale === 'hi' ? 'hi' : 'en';
  return pageMetadata({
    locale,
    path: `/blog/${slug}`,
    title: guide.title[language],
    description: guide.summary[language],
    type: 'article',
    publishedTime: guide.publishedAt,
    modifiedTime: guide.updatedAt ?? guide.publishedAt,
  });
}

/* ---------- page ---------- */

export default async function GuidePage({ params }: Props) {
  const { locale, slug } = await params;
  const guide = getBlogGuide(slug);
  if (!guide) notFound();
  setRequestLocale(locale as Locale);
  const language: Lang = locale === 'hi' ? 'hi' : 'en';
  const articleUrl = absoluteUrl(`/${locale}/blog/${slug}`);
  const showJamabandiWalkthrough = slug === 'how-to-read-jamabandi-khewat-khasra-khatauni-khasra';
  const isEhimBhoomi = slug === 'ehimbhoomi-himachal-land-records-guide';
  const improveReadingFlow = !isEhimBhoomi;

  const labels =
    language === 'hi'
      ? {
          eyebrow: 'भूमि जाँच मार्गदर्शिका',
          takeaway: 'मुख्य निष्कर्ष',
          sources: 'आधिकारिक स्रोत',
          quickAnswer: 'संक्षिप्त उत्तर',
          sourceNote: 'लिंक किए गए स्रोत में प्रकाशन तिथि, लागू अवधि, अधिकार-क्षेत्र और बाद के संशोधन अवश्य जाँचें। इस मार्गदर्शिका की समीक्षा के बाद सरकारी पृष्ठ अपडेट हो सकता है।',
          home: 'होम',
          blog: 'ब्लॉग',
          published: 'प्रकाशित',
          updated: 'अद्यतन',
          toc: 'इस लेख में',
          related: 'और मार्गदर्शिकाएँ पढ़ें',
          readMore: 'पढ़ें',
          disclaimerTitle: 'सूचना',
          disclaimer:
            'यह मार्गदर्शिका केवल सामान्य जानकारी के लिए है और कानूनी सलाह नहीं है। कानून और प्रक्रियाएँ बदल सकती हैं। किसी भी लेन-देन से पहले वर्तमान आधिकारिक पाठ की पुष्टि करें और योग्य हिमाचली संपत्ति वकील से सलाह लें।',
          faqJump: 'अक्सर पूछे जाने वाले प्रश्न',
          progress: 'पढ़ने की प्रगति',
          backToTop: 'ऊपर जाएँ',
          allGuides: 'सभी मार्गदर्शिकाएँ',
        }
      : {
          eyebrow: 'Land due-diligence guide',
          takeaway: 'Key takeaway',
          sources: 'Official sources',
          quickAnswer: 'Quick answer',
          sourceNote: 'Check the publication date, effective period, jurisdiction and any later amendments in the linked source. A linked government page may be updated after this guide was reviewed.',
          home: 'Home',
          blog: 'Blog',
          published: 'Published',
          updated: 'Last updated',
          toc: 'In this guide',
          related: 'More guides',
          readMore: 'Read guide',
          disclaimerTitle: 'Please note',
          disclaimer:
            'This guide is for general information only and is not legal advice. Laws and procedures change. Confirm the current official text and consult a qualified Himachal property lawyer before any transaction.',
          faqJump: 'Frequently asked questions',
          progress: 'Reading progress',
          backToTop: 'Back to top',
          allGuides: 'All guides',
        };

  const faqSection = guide.sections.find(isFaqSection);
  const faqItems = faqSection ? parseFaq(faqSection.list?.[language] ?? []) : [];
  const modifiedAt = guide.updatedAt ?? guide.publishedAt;
  // Keep recommendations topical and limited to guides that exist in BLOG_GUIDES.
  const relatedBySlug: Record<string, string[]> = {
    'how-to-read-jamabandi-khewat-khatauni-khasra': [
      'ehimbhoomi-himachal-land-records-guide',
      'himachal-land-mutation-intkal-guide',
      'tatima-plot-map-boundary-access-check',
    ],
    'section-118-permission-himachal-land-buyers': [
      'land-registry-vs-mutation-himachal-pradesh',
      'stamp-duty-registration-charges-himachal-pradesh-2026',
      'how-to-read-jamabandi-khewat-khatauni-khasra',
    ],
    'tatima-plot-map-boundary-access-check': [
      'land-demarcation-nishandehi-himachal-pradesh',
      'how-to-read-jamabandi-khewat-khatauni-khasra',
      'himachal-land-mutation-intkal-guide',
    ],
    'himachal-land-mutation-intkal-guide': [
      'how-to-read-jamabandi-khewat-khatauni-khasra',
      'land-registry-vs-mutation-himachal-pradesh',
      'section-118-permission-himachal-land-buyers',
    ],
    'land-registry-vs-mutation-himachal-pradesh': [
      'himachal-land-mutation-intkal-guide',
      'stamp-duty-registration-charges-himachal-pradesh-2026',
      'how-to-read-jamabandi-khewat-khatauni-khasra',
    ],
    'land-demarcation-nishandehi-himachal-pradesh': [
      'tatima-plot-map-boundary-access-check',
      'how-to-read-jamabandi-khewat-khatauni-khasra',
      'himachal-land-mutation-intkal-guide',
    ],
    'stamp-duty-registration-charges-himachal-pradesh-2026': [
      'land-registry-vs-mutation-himachal-pradesh',
      'section-118-permission-himachal-land-buyers',
      'himachal-land-mutation-intkal-guide',
    ],
    'ehimbhoomi-himachal-land-records-guide': [
      'how-to-read-jamabandi-khewat-khatauni-khasra',
      'himachal-land-mutation-intkal-guide',
      'tatima-plot-map-boundary-access-check',
    ],
  };
  const relatedSlugs = relatedBySlug[slug] ?? [];
  const relatedGuides = relatedSlugs.flatMap((relatedSlug) => {
    const related = getBlogGuide(relatedSlug);
    return related ? [related] : [];
  });

  const jsonLd: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': `${articleUrl}#article`,
      headline: guide.title[language],
      description: guide.summary[language],
      image: [absoluteUrl(guide.image), ...(guide.secondaryImage ? [absoluteUrl(guide.secondaryImage)] : [])],
      datePublished: guide.publishedAt,
      dateModified: modifiedAt,
      inLanguage: language === 'hi' ? 'hi-IN' : 'en-IN',
      mainEntityOfPage: articleUrl,
      author: { '@type': 'Person', name: SITE.operatorName, url: absoluteUrl(`/${locale}/about`) },
      editor: { '@type': 'Person', name: SITE.operatorName, url: absoluteUrl(`/${locale}/about`) },
      publisher: { '@id': `${absoluteUrl('/')}#organization` },
    },
  ];


  // Keep FAQ structured data limited to questions and answers visibly rendered on this article.
  if (faqItems.length > 0) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${articleUrl}#faq`,
      inLanguage: language === 'hi' ? 'hi-IN' : 'en-IN',
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    });
  }

  const takeawayHtml = guide.takeaway[language]
    .replace(/\/(en|hi)\//g, `/${locale}/`)
    .replace(
      /class="takeaway-link"/g,
      'style="color: inherit; text-decoration: underline; text-underline-offset: 2px; font-weight: 600;"',
    );

  return (
    <article id="guide-top" className="container max-w-5xl py-8 sm:py-12">
      <JsonLd data={jsonLd} />

      {/* Breadcrumb */}
      <Breadcrumbs
        trail={[
          { name: labels.home, href: '/' },
          { name: labels.blog, href: '/blog' },
          { name: guide.title[language], href: `/blog/${slug}` },
        ]}
        className="mb-6"
      />

      <header className="relative overflow-hidden rounded-[1.75rem] border border-primary/15 bg-card px-5 py-7 shadow-[0_16px_48px_hsl(var(--shadow-color)/0.07)] sm:px-9 sm:py-10">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-leaf via-accent to-primary" />
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-leaf">{labels.eyebrow}</p>
        <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{guide.readTime[language]}</p>
        <h1 className="mt-3 max-w-4xl text-4xl font-medium leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">{guide.title[language]}</h1>

        <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium text-muted-foreground sm:text-sm">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-4" aria-hidden="true" />
            {labels.published}: <time dateTime={guide.publishedAt}>{formatDate(guide.publishedAt, language)}</time>
          </span>
          <span>
            {labels.updated}: <time dateTime={modifiedAt}>{formatDate(modifiedAt, language)}</time>
          </span>
        </p>

        <p className="mt-3 text-sm text-muted-foreground">
          {language === 'hi' ? 'लेखन व संपादकीय समीक्षा:' : 'Written & reviewed by'}{' '}
          <a href={`/${locale}/about`} className="font-semibold text-primary underline underline-offset-4">{SITE.operatorName}</a>
          {' · '}
          {language === 'hi' ? `संपादकीय समीक्षा तिथि: ${formatEditorialDate(locale)}` : `Editorial review: ${formatEditorialDate(locale)}`}
        </p>
        <section id="quick-answer" className="mt-6 rounded-2xl border border-leaf/30 bg-accent/45 p-5 shadow-sm sm:p-6" aria-label={labels.quickAnswer}>
          <h2 className="flex items-center gap-2 text-base font-semibold text-foreground"><span aria-hidden="true" className="size-2 rounded-full bg-leaf" />{labels.quickAnswer}</h2>
          <p className="mt-2 max-w-3xl text-base leading-7 text-foreground/85">{guide.summary[language]}</p>
          {slug === 'ehimbhoomi-himachal-land-records-guide' && (
            <ul className="mt-3 flex flex-wrap gap-2 text-xs font-medium text-muted-foreground" aria-label={language === 'hi' ? 'इस गाइड के विषय' : 'Topics covered in this guide'}>
              <li className="rounded-full border border-border bg-background/70 px-3 py-1">{language === 'hi' ? 'जमाबंदी' : 'Jamabandi'}</li>
              <li className="rounded-full border border-border bg-background/70 px-3 py-1">BhuNaksha</li>
              <li className="rounded-full border border-border bg-background/70 px-3 py-1">{language === 'hi' ? 'इंतकाल' : 'Mutation'}</li>
            </ul>
          )}
        </section>
        <section className={slug === 'ehimbhoomi-himachal-land-records-guide' ? "mt-7 max-w-3xl rounded-2xl border border-primary/15 bg-muted/30 p-4 shadow-sm sm:p-5" : "mt-7 max-w-3xl border-t border-border/70 pt-5"} aria-label={language === 'hi' ? 'पृष्ठभूमि' : 'Background'}>
          <h2 className="text-lg font-semibold text-foreground">{slug === 'ehimbhoomi-himachal-land-records-guide' ? (language === 'hi' ? 'eHimBhoomi एक नज़र में' : 'eHimBhoomi at a glance') : (language === 'hi' ? 'संदर्भ' : 'Background')}</h2>
          <div className="mt-3 space-y-3 text-base leading-7 text-foreground/85">
            {splitIntoReadingParagraphs(guide.intro[language]).map((paragraph, paragraphIndex) => (
              <p key={paragraphIndex}>{paragraph}</p>
            ))}
          </div>
        </section>
        {slug === 'land-demarcation-nishandehi-himachal-pradesh' && (
          <a
            href="https://ehimbhoomi.nic.in/Demarcation/frmOnlineDemReq.aspx"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            {language === 'hi' ? 'आधिकारिक ई-हिमभूमि निशानदेही अनुरोध खोलें' : 'Open the official eHimbhoomi demarcation request'}
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        )}
        {slug === 'ehimbhoomi-himachal-land-records-guide' && (
          <section className="mt-6 rounded-2xl border border-primary/20 bg-muted/40 p-5 sm:p-6" aria-label={language === 'hi' ? 'जमाबंदी खोज शुरू करें' : 'Start your Jamabandi lookup'}>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-xl">
                <h2 className="text-lg font-semibold text-foreground">
                  {language === 'hi' ? 'जमाबंदी देखने का सबसे सीधा रास्ता' : 'The quickest way to view a Jamabandi'}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {language === 'hi'
                    ? 'आधिकारिक रिकॉर्ड के लिए पहले सरकारी खोज खोलें। रिकॉर्ड समझने या आगे की जाँच व्यवस्थित करने के लिए HimLand Check का उपयोग अलग से करें।'
                    : 'Open the government search first for the source record. Use HimLand Check separately when you need help exploring or understanding the information.'}
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-2 sm:min-w-52">
                <a href="https://himbhoomilmk.nic.in/viewlandrecords.aspx" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">
                  {language === 'hi' ? 'आधिकारिक जमाबंदी खोजें' : 'Official Jamabandi search'}
                  <ExternalLink className="size-4" aria-hidden="true" />
                </a>
                <a href={`/${locale}/search`} className="inline-flex min-h-11 items-center justify-center rounded-lg border bg-background px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted">
                  {language === 'hi' ? 'HimLand Check पर खोजें' : 'Search with HimLand Check'}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </div>
            <ol className="mt-5 grid gap-3 border-t pt-4 text-sm sm:grid-cols-3">
              <li className="flex gap-2"><span className="font-semibold text-primary">1.</span><span className="text-muted-foreground">{language === 'hi' ? 'जिला और तहसील/उप-तहसील चुनें।' : 'Choose the district and tehsil/sub-tehsil.'}</span></li>
              <li className="flex gap-2"><span className="font-semibold text-primary">2.</span><span className="text-muted-foreground">{language === 'hi' ? 'राजस्व गाँव और उपलब्ध जमाबंदी वर्ष चुनें।' : 'Select the revenue village and available Jamabandi year.'}</span></li>
              <li className="flex gap-2"><span className="font-semibold text-primary">3.</span><span className="text-muted-foreground">{language === 'hi' ? 'खाता/खेवट, खसरा और डेटा तिथि नोट करें।' : 'Note the Khata/Khewat, Khasra and displayed data date.'}</span></li>
            </ol>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              {language === 'hi' ? 'गाँव और रिकॉर्ड वर्ष के अनुसार विकल्प अलग हो सकते हैं। HimLand Check सरकारी पोर्टल नहीं है।' : 'Available options can vary by village and record year. HimLand Check is not a government portal.'}
            </p>
          </section>
        )}
      </header>

      <figure className="concept-card relative mt-8 aspect-[16/8] overflow-hidden rounded-[1.75rem] border bg-muted shadow-[0_18px_48px_hsl(var(--shadow-color)/0.12)]">
        <Image src={guide.image} alt={guide.title[language]} fill priority sizes="(min-width: 1024px) 896px, 100vw" className="object-cover" />
      </figure>

      <GuideReadingTools
          sections={guide.sections.map((section, index) => ({ id: `section-${index + 1}`, title: section.title[language] }))}
          quickAnswerLabel={labels.quickAnswer}
          navigationLabel={labels.toc}
          faqLabel={labels.faqJump}
          faqId={faqSection ? `section-${guide.sections.findIndex(isFaqSection) + 1}` : undefined}
          sourcesLabel={labels.sources}
          progressLabel={labels.progress}
          backToTopLabel={labels.backToTop}
        />

      {/* Table of contents */}
      <nav aria-label={labels.toc} className="mt-9 rounded-2xl border border-primary/15 bg-muted/45 p-5 shadow-sm sm:p-7">
        <h2 className="flex items-center gap-2 text-lg font-serif text-foreground">
          <ListOrdered className="size-5" aria-hidden="true" />
          {labels.toc}
        </h2>
        {showJamabandiWalkthrough && (
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-primary">
            <li><a className="underline underline-offset-4" href="#jamabandi-fields">{language === 'hi' ? 'जमाबंदी के चित्र' : 'Annotated Jamabandi fields'}</a></li>
            <li><a className="underline underline-offset-4" href="#jamabandi-share-calculation">{language === 'hi' ? 'हिस्से की गणना' : 'Worked share calculation'}</a></li>
          </ul>
        )}
        <ol className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
          {guide.sections.map((section, index) => (
            <li key={section.title.en} className="flex gap-2">
              <span className="font-semibold text-primary">{index + 1}.</span>
              <a href={`#section-${index + 1}`} className="block rounded-lg border border-transparent bg-card/75 px-3 py-2.5 text-foreground/80 transition hover:border-primary/20 hover:bg-card hover:text-primary hover:underline">
                {section.title[language]}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {guide.relatedTools && guide.relatedTools.length > 0 && slug !== 'ehimbhoomi-himachal-land-records-guide' && (
        <section className="mt-8 rounded-xl border bg-muted/40 p-5 sm:p-6" aria-labelledby="related-tools-title">
          <h2 id="related-tools-title" className="text-xl font-serif text-foreground">
            {language === 'hi' ? 'इस प्रक्रिया के लिए उपयोगी भूमि रिकॉर्ड टूल' : 'Useful land-record tools for this process'}
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {guide.relatedTools.map((tool) => {
              const href = localizeHref(tool.href, locale);
              return (
                <a key={tool.href} href={href} className="rounded-lg border bg-card p-4 text-sm font-semibold text-primary hover:underline">
                  {tool.label[language]} <span aria-hidden="true">→</span>
                </a>
              );
            })}
          </div>
        </section>
      )}

      {guide.secondaryImage && slug !== 'ehimbhoomi-himachal-land-records-guide' && (
        <figure className="relative mt-8 aspect-[4/3] overflow-hidden rounded-3xl border bg-muted shadow-[8px_9px_0_rgba(42,16,45,0.08)] sm:aspect-[16/8]">
          <Image
            src={guide.secondaryImage}
            alt={guide.secondaryImageAlt?.[language] ?? guide.title[language]}
            fill
            sizes="(min-width: 1024px) 896px, 100vw"
            className="object-cover"
          />
        </figure>
      )}

      {showJamabandiWalkthrough && <JamabandiWalkthrough language={language} />}

      {/* Sections */}
      <div className={`mt-12 ${improveReadingFlow ? 'space-y-8' : 'space-y-6'}`}>
        {guide.sections.map((section, index) => (
          <div key={section.title.en} className="contents">
          <section
            key={section.title.en}
            id={`section-${index + 1}`}
            className={`${improveReadingFlow ? 'scroll-mt-28 p-6 sm:p-9' : 'scroll-mt-24 p-5 sm:p-8'} rounded-2xl border shadow-[0_10px_32px_hsl(var(--shadow-color)/0.05)] transition-shadow hover:shadow-[0_16px_40px_hsl(var(--shadow-color)/0.09)] ${index % 2 === 0 ? 'bg-card' : 'bg-muted/25'}`}
          >
            <div className="flex items-start gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent font-serif text-lg font-semibold text-accent-foreground ring-1 ring-inset ring-primary/10">
                {index + 1}
              </span>
              <div className="min-w-0 flex-1">{renderSectionContent(language, locale, section, isEhimBhoomi, improveReadingFlow, slug === 'land-demarcation-nishandehi-himachal-pradesh')}</div>
            </div>
          </section>
          {slug === 'ehimbhoomi-himachal-land-records-guide' && index === 3 && guide.secondaryImage && (
            <figure className="relative mt-8 aspect-[4/3] overflow-hidden rounded-3xl border bg-muted shadow-[8px_9px_0_rgba(42,16,45,0.08)] sm:aspect-[16/8]">
              <Image
                src={guide.secondaryImage}
                alt={guide.secondaryImageAlt?.[language] ?? guide.title[language]}
                fill
                sizes="(min-width: 1024px) 896px, 100vw"
                className="object-cover"
              />
            </figure>
          )}
          </div>
        ))}
      </div>

      {/* Takeaway */}
      <section className="mt-12 overflow-hidden rounded-[1.75rem] bg-primary p-6 text-primary-foreground shadow-[0_18px_48px_hsl(var(--shadow-color)/0.16)] sm:p-9">
        <h2 className="text-2xl text-primary-foreground">{labels.takeaway}</h2>
        <p className="mt-3 leading-7 text-primary-foreground/85" dangerouslySetInnerHTML={{ __html: takeawayHtml }} />
      </section>

      {/* Disclaimer */}
      <aside className="mt-8 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-amber-950 shadow-sm sm:p-6 dark:border-amber-900/60 dark:bg-amber-950/25 dark:text-amber-100" role="note">
        <ShieldAlert className="mt-0.5 size-5 shrink-0 text-amber-800 dark:text-amber-300" aria-hidden="true" />
        <div>
          <p className="text-sm font-bold text-amber-950 dark:text-amber-100">{labels.disclaimerTitle}</p>
          <p className="mt-1 text-sm leading-relaxed text-amber-950 dark:text-amber-100">{labels.disclaimer}</p>
        </div>
      </aside>

      {/* Sources */}
      <section id="official-sources" className="mt-8 rounded-2xl border bg-card p-5 shadow-sm sm:p-7">
        <h2 className="text-xl">{labels.sources}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{labels.sourceNote}</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {guide.sources.map((source) => (
            <li key={source.url} className="rounded-xl border bg-muted/20 p-3.5">
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-primary hover:underline"
              >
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
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
                    sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {related.readTime[language]}
                  </p>
                  <h3 className="mt-2 text-base font-serif leading-snug text-foreground group-hover:underline">
                    {related.title[language]}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                    {related.summary[language]}
                  </p>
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