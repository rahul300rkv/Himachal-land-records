import { JsonLd } from '@/components/seo/JsonLd';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getLocalizedLandingPage, LANDING_PAGES } from '@/lib/seo/landing-pages';
import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { setRequestLocale } from 'next-intl/server';
import { routing, type Locale } from '@/i18n/routing';
import { ArrowRight, BookOpen, CheckCircle2, FileSearch, FileText, Landmark, ShieldCheck, ScanText } from 'lucide-react';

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
    step: page.steps.map((step, index) => ({ '@type': 'HowToStep', position: index + 1, name: `Step ${index + 1}`, text: step })),
  };
  const hi = locale === 'hi';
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

  if (slug === 'himachal-jamabandi-checker-online') {
    const copy = hi ? {
      eyebrow: 'हिमाचल प्रदेश · जमाबंदी PDF गाइड',
      title: 'जमाबंदी में दर्ज जानकारी को बेहतर ढंग से समझें',
      intro: 'आपके पास हिमाचल प्रदेश की जमाबंदी नकल PDF है? HimLand Check उसे पढ़कर मालिकों और हिस्सों, खसरा विवरण, इंतकाल टिप्पणियों और उपलब्ध अन्य रिकॉर्ड फ़ील्ड को एक व्यवस्थित समीक्षा में प्रस्तुत करने में मदद करता है।',
      primary: 'अपनी जमाबंदी PDF जाँचें',
      secondary: 'पहले आधिकारिक रिकॉर्ड खोजें',
      note: 'यह स्वतंत्र रिकॉर्ड-रीडिंग सहायता है — प्रमाणित नकल या कानूनी title जाँच का विकल्प नहीं।',
      sectionKicker: 'एक दस्तावेज़, कई महत्वपूर्ण विवरण',
      sectionTitle: 'सिर्फ नाम देखकर फैसला न करें',
      sectionBody: 'जमाबंदी में मालिकों के नाम के अलावा हिस्से, खाता-खतौनी, खसरा, क्षेत्रफल और राजस्व टिप्पणियाँ भी होती हैं। किसी एक पंक्ति को अलग पढ़ने से रिकॉर्ड का संदर्भ छूट सकता है।',
      fieldsTitle: 'PDF में क्या पढ़ने में मदद मिलती है',
      fields: [
        ['मालिक और हिस्से', 'दर्ज मालिकों के समूह और उनके लिखे हुए हिस्से।'],
        ['खसरा और क्षेत्रफल', 'खसरा नंबर, क्षेत्रफल और रिकॉर्ड में उपलब्ध भूमि विवरण।'],
        ['इंतकाल टिप्पणियाँ', 'बिक्री, विरासत, बंधक या अन्य बदलावों से जुड़ी पढ़ी जा सकने वाली टिप्पणियाँ।'],
        ['ध्यान देने योग्य संदर्भ', 'PDF में मौजूद case references या संभावित charges जिन्हें अलग से सत्यापित करना चाहिए।'],
      ],
      processKicker: 'तीन स्पष्ट चरण',
      processTitle: 'अपनी PDF से समीक्षा तक',
      steps: [
        ['पहले सही नकल प्राप्त करें', 'यदि PDF आपके पास नहीं है, तो आधिकारिक HimBhoomi रिकॉर्ड प्रक्रिया में जिला, तहसील और राजस्व गाँव चुनें।'],
        ['PDF checker खोलें', 'अपनी Jamabandi nakal PDF अपलोड करें। पूरी नकल के सभी पृष्ठ शामिल करें ताकि जारी रहने वाली टिप्पणियाँ छूटें नहीं।'],
        ['मूल रिकॉर्ड से मिलान करें', 'रिपोर्ट में दिखाई गई जानकारी और flags को मूल PDF तथा नवीनतम प्रमाणित रिकॉर्ड से जाँचें।'],
      ],
      distinctionTitle: 'रिकॉर्ड खोजना और PDF जाँचना — दो अलग काम',
      distinctionBody: 'HimBhoomi पर उपलब्ध रिकॉर्ड ढूँढना पहला काम है। आपके पास नकल PDF आने के बाद उसे पढ़कर व्यवस्थित समीक्षा करना दूसरा काम है। यह पेज दूसरे काम को समझाता है; वास्तविक PDF upload checker अलग पेज पर है।',
      searchLabel: 'नकल अभी नहीं है?',
      searchCta: 'Himachal रिकॉर्ड खोजें',
      toolLabel: 'PDF तैयार है?',
      toolCta: 'PDF checker खोलें',
      trustTitle: 'रिपोर्ट क्या साबित नहीं करती',
      trustBody: 'यह रिपोर्ट स्वामित्व, कब्ज़ा, साफ़ title या वर्तमान मुकदमे की स्थिति प्रमाणित नहीं करती। यह केवल अपलोड की गई PDF में पढ़े जा सकने वाले विवरणों को व्यवस्थित करती है। यह अपने आप court databases या सरकारी रजिस्टर में नई खोज नहीं करती।',
      trustList: ['मूल PDF और नवीनतम प्रमाणित नकल से हर महत्वपूर्ण विवरण मिलाएँ।', 'बंधक, release, mutation और case status संबंधित कार्यालय, lender या court से अलग सत्यापित करें।', 'धारा 118 की पात्रता और कानूनी स्थिति के लिए सक्षम प्राधिकारी तथा योग्य अधिवक्ता से सलाह लें।'],
      faqTitle: 'अक्सर पूछे जाने वाले प्रश्न',
      closingTitle: 'क्या आपके पास जमाबंदी की PDF है?',
      closingBody: 'अगला कदम सरल है: PDF checker खोलें और मूल रिकॉर्ड के साथ परिणामों का मिलान करें।',
      disclaimer: 'HimLand Check एक स्वतंत्र निजी प्लेटफ़ॉर्म है, सरकारी पोर्टल नहीं। परिणाम सामान्य संदर्भ के लिए हैं और प्रमाणित रिकॉर्ड, title opinion या कानूनी सलाह का विकल्प नहीं हैं।',
    } : {
      eyebrow: 'HIMACHAL PRADESH · JAMABANDI PDF GUIDE',
      title: 'Understand what your Jamabandi actually records',
      intro: 'Have a Himachal Pradesh Jamabandi nakal in PDF format? HimLand Check helps read it and organise recorded owners and shares, Khasra details, mutation remarks and other record fields that can be read from the document.',
      primary: 'Check your Jamabandi PDF',
      secondary: 'Find the official record first',
      note: 'An independent record-reading aid — not a certified nakal or a legal title check.',
      sectionKicker: 'One document. Several important details.',
      sectionTitle: 'A name alone does not tell the whole story',
      sectionBody: 'A Jamabandi contains more than owner names. Shares, account details, Khasra numbers, area and revenue remarks all provide context. Reading one line in isolation can miss how the record fits together.',
      fieldsTitle: 'What the PDF review helps you examine',
      fields: [
        ['Recorded owners and shares', 'Owner groups and the fractional shares written in the record.'],
        ['Khasra and area details', 'Khasra numbers, recorded area and land details available in the PDF.'],
        ['Mutation remarks', 'Readable remarks relating to sale, inheritance, mortgage or other recorded changes.'],
        ['References to follow up', 'Case references or possible charges appearing in the uploaded document and requiring separate confirmation.'],
      ],
      processKicker: 'A simple three-step process',
      processTitle: 'From your PDF to a structured review',
      steps: [
        ['Get the correct nakal', 'If you do not have the PDF, use the official HimBhoomi record workflow and identify the district, tehsil and revenue village.'],
        ['Open the PDF checker', 'Upload your Jamabandi nakal PDF. Include all pages so remarks continuing onto later pages are not missed.'],
        ['Compare with the original', 'Check the report details and flags against the original PDF and the latest certified record.'],
      ],
      distinctionTitle: 'Finding a record and checking a PDF are different tasks',
      distinctionBody: 'Finding an available record through HimBhoomi is the first task. Reading and organising the details after you have the nakal PDF is the next. This page explains the second task; the actual PDF upload checker is on a separate page.',
      searchLabel: 'Do not have the nakal yet?',
      searchCta: 'Search Himachal records',
      toolLabel: 'Already have the PDF?',
      toolCta: 'Open the PDF checker',
      trustTitle: 'What the report cannot establish',
      trustBody: 'The report does not certify ownership, possession, clear title or current case status. It organises details that can be read from the uploaded PDF. It does not independently search court databases or government registers for new information.',
      trustList: ['Compare every important detail with the original PDF and latest certified nakal.', 'Confirm mortgages, releases, mutations and case status separately with the relevant office, lender or court.', 'Ask the competent authority and a qualified advocate about Section 118 eligibility and legal position.'],
      faqTitle: 'Frequently asked questions',
      closingTitle: 'Have your Jamabandi PDF ready?',
      closingBody: 'The next step is simple: open the PDF checker and compare its results with the original record.',
      disclaimer: 'HimLand Check is an independent private platform, not a government portal. Results are for general reference and are not a certified record, title opinion or legal advice.',
    };
    const iconCards = [
      { icon: Landmark, title: copy.fields[0][0], body: copy.fields[0][1] },
      { icon: ScanText, title: copy.fields[1][0], body: copy.fields[1][1] },
      { icon: FileText, title: copy.fields[2][0], body: copy.fields[2][1] },
      { icon: ShieldCheck, title: copy.fields[3][0], body: copy.fields[3][1] },
    ];
    return (
      <article className="jamabandi-landing pb-16">
        <section className="jl-hero relative overflow-hidden bg-primary text-primary-foreground">
          <div className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-8 -top-12 h-64 w-64 rounded-full border border-white/10" />
          <div className="container relative max-w-6xl py-8 sm:py-12">
            <Breadcrumbs className="mb-10 text-primary-foreground/70" trail={[
              { name: ui.home, href: '/' }, { name: ui.tools, href: '/tools' }, { name: page.h1, href: `/land-records/${slug}` },
            ]} />
            <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-[0.14em] text-primary-foreground/90">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-300" /> {copy.eyebrow}
                </p>
                <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.65rem]">{copy.title}</h1>
                <p className="mt-6 max-w-xl text-base leading-8 text-primary-foreground/80 sm:text-lg">{copy.intro}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href={`/${locale}/check`} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-primary shadow-lg transition hover:-translate-y-0.5 hover:bg-white/90">
                    {copy.primary} <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href={`/${locale}/search`} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 font-semibold text-primary-foreground transition hover:bg-white/10">
                    {copy.secondary} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <p className="mt-4 text-xs leading-6 text-primary-foreground/65">{copy.note}</p>
              </div>
              <div className="mx-auto w-full max-w-md">
                <div className="rounded-[1.75rem] border border-white/15 bg-white/[0.08] p-4 shadow-2xl backdrop-blur-sm sm:p-5">
                  <div className="flex items-center justify-between border-b border-white/15 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-white/10 p-2.5"><FileSearch className="h-5 w-5" /></div>
                      <div><p className="text-sm font-semibold">{hi ? 'जमाबंदी नकल' : 'Jamabandi nakal'}</p><p className="mt-0.5 text-xs text-primary-foreground/60">{hi ? 'PDF · रिकॉर्ड फ़ील्ड' : 'PDF · Record fields'}</p></div>
                    </div>
                    <span className="rounded-full bg-amber-300/15 px-3 py-1 text-[10px] font-semibold tracking-wider text-amber-200">{hi ? 'समीक्षा' : 'REVIEW'}</span>
                  </div>
                  <div className="space-y-3 py-5">
                    {(hi ? [['मालिक का विवरण','नाम और हिस्सा'],['खाता / खतौनी','खाता पहचान'],['खसरा नंबर','प्लॉट विवरण'],['टिप्पणी / कैफियत','इंतकाल संदर्भ']] : [['Owner details','Names & shares'],['Khata / Khatauni','Account reference'],['Khasra number','Parcel details'],['Remarks / Kaifiyat','Mutation references']]).map(([label, value], i) => (
                      <div key={label} className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-black/10 px-4 py-3">
                        <div className="flex items-center gap-3"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-xs font-semibold text-amber-200">0{i + 1}</span><span className="text-sm font-medium">{label}</span></div>
                        <span className="text-right text-xs text-primary-foreground/55">{value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-amber-300/10 px-4 py-3 text-xs leading-5 text-amber-100">
                    <BookOpen className="h-4 w-4 shrink-0" /> {hi ? 'यह उदाहरण केवल रिकॉर्ड के प्रकार दिखाता है, किसी वास्तविक व्यक्ति या प्लॉट का परिणाम नहीं।' : 'A field guide only — not a result for a real person or parcel.'}
                  </div>
                </div>
                <p className="mt-3 text-center text-[11px] text-primary-foreground/50">{hi ? 'जमाबंदी PDF की संरचना का सांकेतिक चित्र' : 'Illustrative view of Jamabandi PDF fields'}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="jl-content container max-w-6xl py-16 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-leaf">{copy.sectionKicker}</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{copy.sectionTitle}</h2>
            <p className="mt-4 text-base leading-8 text-muted-foreground">{copy.sectionBody}</p>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {iconCards.map(({ icon: Icon, title, body }, i) => (
              <div key={title} className="group rounded-2xl border border-border bg-card p-5 transition hover:-translate-y-1 hover:border-primary/35 hover:shadow-lg">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></div>
                <p className="mt-5 text-xs font-bold tracking-[0.14em] text-muted-foreground">0{i + 1}</p>
                <h3 className="mt-2 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="jl-process border-y border-border bg-muted/35">
          <div className="container max-w-6xl py-16 sm:py-20">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-leaf">{copy.processKicker}</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{copy.processTitle}</h2>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {copy.steps.map(([title, body], i) => (
                <div key={title} className="relative rounded-2xl border border-border bg-card p-6">
                  <span className="text-sm font-bold text-primary">0{i + 1}</span>
                  <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{body}</p>
                  {i === 0 && <a href="https://himbhoomilmk.nic.in/viewlandrecords.aspx" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">{hi ? 'आधिकारिक HimBhoomi खोलें' : 'Open official HimBhoomi'} <ArrowRight className="h-4 w-4" /></a>}
                  {i === 1 && <Link href={`/${locale}/check`} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">{copy.toolCta} <ArrowRight className="h-4 w-4" /></Link>}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="jl-decision container max-w-6xl py-16 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-3xl bg-primary p-7 text-primary-foreground sm:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-foreground/60">{hi ? 'सही शुरुआत चुनें' : 'Choose the right starting point'}</p>
              <h2 className="mt-3 text-2xl font-semibold">{copy.distinctionTitle}</h2>
              <p className="mt-4 text-sm leading-7 text-primary-foreground/75">{copy.distinctionBody}</p>
              <div className="mt-7 space-y-3">
                <Link href={`/${locale}/search`} className="flex items-center justify-between rounded-xl border border-white/20 px-4 py-3 text-sm font-semibold transition hover:bg-white/10"><span>{copy.searchLabel}<br/><span className="font-normal text-primary-foreground/65">{copy.searchCta}</span></span><ArrowRight className="h-4 w-4" /></Link>
                <Link href={`/${locale}/check`} className="flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm font-semibold text-primary transition hover:bg-white/90"><span>{copy.toolLabel}<br/><span className="font-normal opacity-70">{copy.toolCta}</span></span><ArrowRight className="h-4 w-4" /></Link>
              </div>
            </div>
            <div className="rounded-3xl border border-amber-400/30 bg-amber-50/70 p-7 dark:bg-amber-950/15 sm:p-9">
              <div className="flex items-center gap-3"><div className="rounded-xl bg-amber-500/10 p-2.5 text-amber-700 dark:text-amber-300"><ShieldCheck className="h-5 w-5" /></div><h2 className="text-2xl font-semibold">{copy.trustTitle}</h2></div>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{copy.trustBody}</p>
              <ul className="mt-5 space-y-3">
                {copy.trustList.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><span>{item}</span></li>)}
              </ul>
            </div>
          </div>
        </section>

        <section className="jl-faq container max-w-4xl pb-16 sm:pb-20">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{copy.faqTitle}</h2>
          <div className="mt-7 divide-y divide-border rounded-2xl border border-border bg-card">
            {page.faq.map((item) => <details key={item.question} className="group px-5 py-1"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold marker:hidden">{item.question}<span className="text-xl text-primary transition group-open:rotate-45">+</span></summary><p className="max-w-3xl pb-5 text-sm leading-7 text-muted-foreground">{item.answer}</p></details>)}
          </div>
        </section>

        <section className="jl-closing container max-w-6xl">
          <div className="rounded-3xl bg-primary px-6 py-10 text-center text-primary-foreground sm:px-12 sm:py-14">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{copy.closingTitle}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-primary-foreground/75">{copy.closingBody}</p>
            <Link href={`/${locale}/check`} className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-primary shadow-lg transition hover:-translate-y-0.5 hover:bg-white/90">{copy.primary}<ArrowRight className="h-4 w-4" /></Link>
            <p className="mt-5 text-xs leading-6 text-primary-foreground/55">{copy.disclaimer}</p>
          </div>
        </section>
        <JsonLd data={[faq, howTo]} />
      </article>
    );
  }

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
