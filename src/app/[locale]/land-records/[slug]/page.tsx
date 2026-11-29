import { JsonLd } from '@/components/seo/JsonLd';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getLocalizedLandingPage, LANDING_PAGES } from '@/lib/seo/landing-pages';
import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { setRequestLocale } from 'next-intl/server';
import { routing, type Locale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => LANDING_PAGES.map(({ slug }) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const page = getLocalizedLandingPage(slug, locale);
  if (!page) return {};
  return pageMetadata({ locale, path: `/land-records/${slug}`, title: page.title, description: page.description });
}

export default async function BottomFunnelPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale as Locale);
  const page = getLocalizedLandingPage(slug, locale);
  if (!page) notFound();

  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
  const howTo = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: page.h1,
    description: page.answer,
    step: page.steps.map((step, index) => ({ '@type': 'HowToStep', position: index + 1, name: locale === 'hi' ? `चरण ${index + 1}` : `Step ${index + 1}`, text: step })),
  };
  const hi = locale === 'hi';
  const examples: Record<string, readonly [string, string]> = {
    'himachal-jamabandi-checker-online': ["Compare the record year with the mutation date. If the owner table and a later mutation name different parties, keep the recorded shares and the later transfer separate until you have checked the certified record and underlying documents.","रिकॉर्ड वर्ष और इंतकाल की तारीख मिलाएँ। मालिकों की तालिका और बाद के इंतकाल में अलग नाम हों तो प्रमाणित रिकॉर्ड और मूल दस्तावेज़ देखने तक दर्ज हिस्से और बाद का हस्तांतरण अलग रखें।"],
    'himachal-bhunaksha-khasra-map': ["A subdivision such as 128/2 needs an exact match. When the map does not show it, compare the full number against the nakal and request the plot-specific Tatima or field verification before assuming an adjacent outline is the parcel.","128/2 जैसे उपविभाजन का पूरा नंबर मिलाएँ। नक्शे में वह न मिले तो नकल से नंबर मिलाएँ और किसी पास की सीमा को अपना भूखंड मानने से पहले उसका ततीमा या मैदानी पुष्टि लें।"],
    'himachal-mutation-intkal-status': ["For each mutation, note the number, status, date, parties and transferred fraction. Check whether a share refers to the whole khasra or to a particular holder’s interest before comparing it with the subsequent record.","हर इंतकाल का नंबर, स्थिति, तारीख, पक्ष और हस्तांतरित अंश लिखें। अगली प्रविष्टि से मिलाने से पहले देखें कि अंश पूरे खसरे का है या किसी खास हिस्सेदार के हक का।"],
    'documents-before-buying-land-himachal': ["Keep one row per plot: Khasra number, deed schedule, recorded share, map reference and any unresolved checks. This makes it easier to identify when two documents refer to different parcels or when only part of an undivided holding is offered.","हर भूखंड के लिए एक पंक्ति रखें: खसरा नंबर, विलेख का विवरण, दर्ज हिस्सा, नक्शे का संदर्भ और लंबित जाँच। इससे अलग भूखंड वाले दस्तावेज़ या साझा खाते में बेचे जा रहे सीमित हिस्से की पहचान होती है।"],
    'section-118-land-purchase-himachal': ["Collect the land classification, the buyer’s relevant documents and the intended use before seeking confirmation. Keep the applicable authority’s written response with the purchase file.","पुष्टि लेने से पहले भूमि की दर्ज किस्म, खरीदार के संबंधित दस्तावेज़ और प्रस्तावित उपयोग जुटाएँ। सक्षम प्राधिकारी का लिखित उत्तर खरीद की फ़ाइल में रखें।"],
  };
  const example = examples[slug]?.[hi ? 1 : 0];
  const officialSources = [
    { label: hi ? 'हिमाचल राजस्व विभाग' : 'Himachal Pradesh Revenue Department', url: 'https://himachal.nic.in/revenue' },
    { label: hi ? 'ई-हिमभूमि नागरिक रिकॉर्ड' : 'eHimBhoomi citizen land records', url: 'https://himbhoomilmk.nic.in/viewlandrecords.aspx' },
    ...(slug === 'himachal-bhunaksha-khasra-map'
      ? [{ label: hi ? 'हिमाचल भू-नक्शा पोर्टल' : 'Himachal BhuNaksha portal', url: 'https://bhunakshahp.nic.in/' }]
      : []),
  ];
  const ui = hi ? {
    home: 'होम', tools: 'भूमि रिकॉर्ड टूल', eyebrow: 'हिमाचल भूमि रिकॉर्ड', steps: 'इस जाँच का उपयोग कैसे करें', checks: 'क्या जाँचें', audience: 'यह किसके लिए है', local: 'स्थानीय जाँच के महत्वपूर्ण बिंदु', faq: 'अक्सर पूछे जाने वाले प्रश्न', related: 'सत्यापन जारी रखें', disclaimer: 'HimLand Check एक स्वतंत्र संदर्भ टूल है। ऑनलाइन परिणाम प्रमाणित रिकॉर्ड, title opinion या स्वामित्व का प्रमाण नहीं हैं। कार्रवाई से पहले आधिकारिक पोर्टल, पटवारी, तहसील कार्यालय और योग्य अधिवक्ता से सत्यापन करें।',
  } : {
    home: 'Home', tools: 'Land-record tools', eyebrow: 'Himachal land records', steps: 'How to use this check', checks: 'What to verify', audience: 'Who this is for', local: 'Local checks that matter', faq: 'Frequently asked questions', related: 'Continue your verification', disclaimer: 'HimLand Check is an independent reference tool. Online results are not certified records, title opinions or proof of ownership. Verify important facts with the official portal, Patwari, Tehsil office and a qualified advocate before acting.',
  };

  return (
    <article className="container max-w-5xl py-8 sm:py-12">
      <Breadcrumbs
        className="mb-8"
        trail={[
          { name: ui.home, href: '/' },
          { name: ui.tools, href: '/tools' },
          { name: page.h1, href: `/land-records/${slug}` },
        ]}
      />

      <header className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-leaf">{ui.eyebrow}</p>
        <h1 className="mt-3 text-4xl leading-tight sm:text-5xl">{page.h1}</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{page.answer}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href={`/${locale}${page.cta.href}`} className="rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground shadow-sm transition hover:opacity-90">
            {page.cta.label} →
          </Link>
          {page.related.slice(0, 1).map((link) => (
            <Link key={link.href} href={`/${locale}${link.href}`} className="rounded-full border border-border bg-card px-5 py-3 font-semibold transition hover:bg-muted">
              {link.label}
            </Link>
          ))}
        </div>
      </header>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-2xl border border-border bg-card p-6 sm:p-8" aria-labelledby="steps">
          <h2 id="steps" className="text-2xl sm:text-3xl">{ui.steps}</h2>
          <ol className="mt-5 list-decimal space-y-4 pl-5 text-muted-foreground">
            {page.steps.map((step) => <li key={step} className="pl-1 leading-relaxed">{step}</li>)}
          </ol>
        </section>
        <section className="rounded-2xl border border-amber-300/70 bg-amber-50/70 p-6 dark:border-amber-400/30 dark:bg-amber-950/20 sm:p-8" aria-labelledby="checks">
          <h2 id="checks" className="text-2xl sm:text-3xl">{ui.checks}</h2>
          <ul className="mt-5 space-y-3 text-muted-foreground">
            {page.checks.map((check) => <li key={check} className="flex gap-3 leading-relaxed"><span className="text-primary">✓</span><span>{check}</span></li>)}
          </ul>
        </section>
      </div>

      <section className="mt-12 max-w-3xl" aria-labelledby="for-who">
        <h2 id="for-who" className="text-2xl sm:text-3xl">{ui.audience}</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">{page.audience}</p>
      </section>

      <section className="mt-12 rounded-2xl border border-primary/20 bg-primary/5 p-6 sm:p-8" aria-labelledby="local-checks">
        <h2 id="local-checks" className="text-2xl sm:text-3xl">{page.localGuide.title}</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{page.localGuide.body}</p>
        {example && <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{example}</p>}
        <ul className="mt-5 grid gap-3 text-muted-foreground sm:grid-cols-2">
          {page.localGuide.checks.map((check) => (
            <li key={check} className="flex gap-3 leading-relaxed"><span className="text-primary">✓</span><span>{check}</span></li>
          ))}
        </ul>
      </section>

      <section className="mt-12 rounded-2xl border border-border bg-muted/40 p-6 sm:p-8" aria-labelledby="official-sources">
        <h2 id="official-sources" className="text-2xl sm:text-3xl">{hi ? 'आधिकारिक स्रोत और अंतिम पुष्टि' : 'Official sources and final verification'}</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          {hi
            ? 'यह मार्गदर्शिका सरकारी रिकॉर्ड का विकल्प नहीं है। नीचे दिए आधिकारिक स्रोतों से वर्तमान प्रविष्टि, पोर्टल की उपलब्धता और लागू प्रक्रिया की स्वतंत्र पुष्टि करें।'
            : 'This guide is not a government record. Use the official sources below to independently confirm the current entry, portal availability and applicable process.'}
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {officialSources.map((source) => (
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline-offset-4 hover:underline">
                {source.label} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="faq">
        <h2 id="faq" className="text-2xl sm:text-3xl">{ui.faq}</h2>
        <div className="mt-5 divide-y divide-border rounded-2xl border border-border bg-card">
          {page.faq.map((item) => (
            <details key={item.question} className="px-5 py-1">
              <summary className="cursor-pointer py-4 font-semibold">{item.question}</summary>
              <p className="pb-4 leading-relaxed text-muted-foreground">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-2xl border border-border bg-card p-6 sm:p-8" aria-labelledby="related">
        <h2 id="related" className="text-2xl">{ui.related}</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {page.related.map((link) => (
            <Link key={link.href} href={`/${locale}${link.href}`} className="rounded-xl border border-border px-4 py-4 font-semibold transition hover:border-primary hover:bg-muted">
              {link.label} <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>

      <p className="mt-8 text-sm leading-relaxed text-muted-foreground">{ui.disclaimer}</p>
      <JsonLd data={[faq, howTo]} />
    </article>
  );
}
