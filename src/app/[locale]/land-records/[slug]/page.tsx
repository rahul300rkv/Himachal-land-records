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
  const hi = locale === 'hi';
  const howTo = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: slug === 'himachal-jamabandi-checker-online'
      ? (hi ? 'जमाबंदी PDF की समीक्षा कैसे करें' : 'How to review an existing Jamabandi PDF')
      : page.h1,
    description: slug === 'himachal-jamabandi-checker-online'
      ? (hi ? 'PDF में पढ़े जा सकने वाले विवरण देखें और उन्हें मूल नकल से मिलाएँ।' : 'Review readable fields from an uploaded PDF and compare them with the original Nakal.')
      : page.answer,
    step: page.steps.map((step, index) => ({ '@type': 'HowToStep', position: index + 1, name: `Step ${index + 1}`, text: step })),
  };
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
      eyebrow: 'हिमाचल प्रदेश · जमाबंदी नकल',
      title: 'हिमाचल जमाबंदी ऑनलाइन खोजें',
      intro: 'हिमाचल प्रदेश की उपलब्ध जमाबंदी नकल खोजने के लिए आधिकारिक रिकॉर्ड सेवा से शुरुआत करें। रिकॉर्ड मिलने के बाद उसकी प्रविष्टियों को समझें; यदि आपके पास PDF है, तो HimLand Check का अलग checker पढ़े जा सकने वाले विवरण व्यवस्थित करने में मदद करता है।',
      primary: 'जमाबंदी खोजें',
      secondary: 'मौजूदा PDF जाँचें',
      note: 'HimLand Check स्वतंत्र सहायता है, सरकारी रिकॉर्ड जारी करने वाली सेवा नहीं।',
      lookupTitle: 'अपनी जमाबंदी कहाँ खोजें',
      lookupBody: 'HimBhoomi पर जिला, तहसील, राजस्व गाँव और उपलब्ध रिकॉर्ड वर्ष चुनकर सार्वजनिक रिकॉर्ड देखें। गाँव या वर्ष उपलब्ध न हो, तो उसे रिकॉर्ड के अभाव का प्रमाण न मानें; संबंधित पटवारी या तहसील राजस्व कार्यालय से पुष्टि करें।',
      fieldsTitle: 'नकल मिल जाने पर क्या देखें',
      fieldsBody: 'मालिकों के दर्ज नाम और हिस्से, खाता/खेवट तथा खसरा पहचान, क्षेत्रफल और भूमि किस्म को एक साथ पढ़ें। टिप्पणी या कैफियत में दिए इंतकाल/आदेश नंबर का मूल दस्तावेज़ अलग से प्राप्त करें। विस्तृत field-by-field व्याख्या के लिए हमारी चित्रयुक्त जमाबंदी गाइड देखें।',
      feesTitle: 'ऑनलाइन दृश्य और जारी प्रति अलग हैं',
      feesBody: '5 सितंबर 2025 की राजपत्र अधिसूचना के अनुसार HimSeva (पूर्व e-District) से अद्यतन जमाबंदी प्रति के लिए ₹50 प्रति आवेदन (एक Khata तक) और सीधे Lok Mitra Kendra से प्रति के लिए ₹20 प्रति पृष्ठ सेवा शुल्क अधिसूचित है। आवेदन से पहले आधिकारिक सेवा पर वर्तमान शुल्क और उपलब्धता जाँचें।',
      troubleTitle: 'रिकॉर्ड न मिले या पुराना दिखे?',
      troubleBody: 'कुछ गाँव settlement operations या अधूरी digitisation के कारण ऑनलाइन उपलब्ध नहीं हो सकते। पोर्टल पर दिखाई गई data/import तारीख नोट करें और नई mutation entry या रिकॉर्ड वर्ष की पुष्टि स्थानीय राजस्व कार्यालय से करें। पुराने अनुरोध की receipt number हो तो HimBhoomi की receipt lookup सेवा देखें।',
      faqTitle: 'अक्सर पूछे जाने वाले प्रश्न',
      faqs: [
        ['क्या HimLand Check सरकारी जमाबंदी जारी करता है?', 'नहीं। आधिकारिक रिकॉर्ड और जारी प्रति के लिए HimBhoomi/HimSeva सेवा का उपयोग करें। HimLand Check केवल उपलब्ध जानकारी समझने और PDF की समीक्षा व्यवस्थित करने में मदद करता है।'],
        ['क्या मालिक के नाम से पूरे हिमाचल में जमीन खोज सकते हैं?', 'ऐसी statewide owner-name search की गारंटी नहीं है। उपलब्ध lookup विकल्प चुने गए रिकॉर्ड और पोर्टल workflow पर निर्भर करते हैं; गाँव और खाता/खसरा विवरण से परिणाम की पुष्टि करें।'],
        ['क्या ऑनलाइन रिकॉर्ड दृश्य प्रमाणित प्रति है?', 'साधारण public view को अपने आप जारी प्रति न मानें। जहाँ लेन-देन या आधिकारिक काम के लिए प्रति चाहिए, संबंधित HimSeva/LMK प्रक्रिया से जारी प्रति प्राप्त करें।'],
        ['जमाबंदी में दर्ज इंतकाल टिप्पणी क्या अंतिम प्रमाण है?', 'टिप्पणी एक mutation या आदेश का संदर्भ दे सकती है। उसकी स्थिति और मूल आदेश/दस्तावेज़ संबंधित राजस्व कार्यालय से प्राप्त करके जाँचें।'],
        ['खसरा नक्शा और जमाबंदी में अंतर हो तो?', 'दोनों को स्वयं निर्णायक न मानें। संबंधित गाँव, खसरा, क्षेत्रफल और ततीमा मिलाकर पटवारी/तहसील कार्यालय से लिखित स्पष्टीकरण लें।']
      ],
      relatedTitle: 'आगे की जाँच',
      related: [
        ['जमाबंदी पढ़ने की चित्रयुक्त गाइड', '/blog/how-to-read-jamabandi-khewat-khatauni-khasra'],
        ['इंतकाल और mutation समझें', '/land-records/himachal-mutation-intkal-status'],
        ['उपलब्ध रिकॉर्ड खोजें', '/search'],
        ['अपनी PDF की समीक्षा करें', '/check']
      ],
      disclaimer: 'HimLand Check एक स्वतंत्र निजी प्लेटफ़ॉर्म है। इसकी रिपोर्ट प्रमाणित नकल, स्वामित्व, कब्जे या कानूनी title का प्रमाण नहीं है।'
    } : {
      eyebrow: 'HIMACHAL PRADESH · JAMABANDI NAKAL',
      title: 'Find Himachal Jamabandi Online',
      intro: 'Start with the official record service to locate an available Jamabandi nakal in Himachal Pradesh. Once you have the record, review its entries; if you already have a PDF, the separate HimLand Check tool can organise readable details for further checking.',
      primary: 'Find Jamabandi',
      secondary: 'Check an existing PDF',
      note: 'HimLand Check is an independent aid, not a government record-issuing service.',
      lookupTitle: 'Where to find your Jamabandi',
      lookupBody: 'On HimBhoomi, select the district, tehsil, revenue village and an available record year to view public records. If a village or year is unavailable, do not treat that as proof that no record exists; confirm with the local Patwari or Tehsil Revenue Office.',
      fieldsTitle: 'What to check once you have the Nakal',
      fieldsBody: 'Read recorded owner names and shares alongside the Khata/Khewat and Khasra identifiers, area and land classification. A remark or Kaifiyat entry may refer to a mutation or order; obtain the underlying document separately. For a detailed field-by-field explanation, use our illustrated Jamabandi guide.',
      feesTitle: 'An online view and an issued copy are different',
      feesBody: 'Under the Gazette notification dated 5 September 2025, the notified service charge for an updated Jamabandi copy through HimSeva (formerly e-District) is ₹50 per application (one Khata), while a copy obtained directly through a Lok Mitra Kendra is ₹20 per page. Confirm current charges and availability with the official service before applying.',
      troubleTitle: 'Record missing or appearing outdated?',
      troubleBody: 'Some villages may be unavailable online because settlement operations or digitisation are incomplete. Note the data/import date shown by the portal and ask the local revenue office to confirm the latest mutation entry or record year. If you have a receipt number from an earlier request, use HimBhoomi’s receipt lookup service.',
      faqTitle: 'Frequently asked questions',
      faqs: [
        ['Does HimLand Check issue government Jamabandi copies?', 'No. Use HimBhoomi/HimSeva for official records and issued copies. HimLand Check helps explain available information and organise a review of a PDF you provide.'],
        ['Can I search every land parcel in Himachal by owner name?', 'A statewide owner-name search is not guaranteed. Available lookup options depend on the selected record and portal workflow; confirm the result using the revenue village and Khata/Khasra details.'],
        ['Is an online record view a certified copy?', 'Do not automatically treat an ordinary public view as an issued copy. Where an issued copy is required for an official purpose or transaction, obtain it through the relevant HimSeva/LMK process.'],
        ['Is a mutation remark conclusive proof of a change?', 'A remark may refer to a mutation or order. Obtain the underlying order/document and confirm its status with the relevant revenue office.'],
        ['What if the Khasra map and Jamabandi do not match?', 'Do not treat either display as conclusive on its own. Compare the village, Khasra, area and Tatima, then seek an explanation from the Patwari or Tehsil office.']
      ],
      relatedTitle: 'Continue your checks',
      related: [
        ['Illustrated guide to reading a Jamabandi', '/blog/how-to-read-jamabandi-khewat-khatauni-khasra'],
        ['Understand mutation and Intkal', '/land-records/himachal-mutation-intkal-status'],
        ['Search available records', '/search'],
        ['Review your PDF', '/check']
      ],
      disclaimer: 'HimLand Check is an independent private platform. Its report is not a certified Nakal or proof of ownership, possession or legal title.'
    };
    const article = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: copy.title,
      description: page.description,
      dateModified: '2026-12-21',
      inLanguage: locale,
      author: { '@type': 'Organization', name: 'HimLand Check editorial team' },
      publisher: { '@type': 'Organization', name: 'HimLand Check' },
      mainEntityOfPage: `https://himachal-land-records.vercel.app/${locale}/land-records/${slug}`
    };
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: copy.faqs.map(([question, answer]) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer }
      }))
    };
    return (
      <article className="jamabandi-landing pb-16">
        <section className="jl-hero relative overflow-hidden bg-primary text-primary-foreground">
          <div className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-8 -top-12 h-64 w-64 rounded-full border border-white/10" />
          <div className="container relative max-w-6xl py-8 sm:py-12">
            <Breadcrumbs className="mb-10 text-primary-foreground/70" trail={[
              { name: ui.home, href: '/' }, { name: ui.tools, href: '/tools' }, { name: copy.title, href: `/land-records/${slug}` }
            ]} />
            <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-[0.14em] text-primary-foreground/90"><span className="h-1.5 w-1.5 rounded-full bg-amber-300" />{copy.eyebrow}</p>
                <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.65rem]">{copy.title}</h1>
                <p className="mt-6 max-w-xl text-base leading-8 text-primary-foreground/80 sm:text-lg">{copy.intro}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href={`/${locale}/search`} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-primary shadow-lg transition hover:-translate-y-0.5 hover:bg-white/90">{copy.primary}<ArrowRight className="h-4 w-4" /></Link>
                  <Link href={`/${locale}/check`} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 font-semibold text-primary-foreground transition hover:bg-white/10">{copy.secondary}<ArrowRight className="h-4 w-4" /></Link>
                </div>
                <p className="mt-4 text-xs leading-6 text-primary-foreground/70">{copy.note}</p>
              </div>
              <div className="mx-auto w-full max-w-md rounded-[1.75rem] border border-white/15 bg-white/[0.08] p-5 shadow-2xl backdrop-blur-sm">
                <div className="flex items-center gap-3 border-b border-white/15 pb-4"><div className="rounded-xl bg-white/10 p-2.5"><FileSearch className="h-5 w-5" /></div><div><p className="text-sm font-semibold">{hi ? 'जमाबंदी नकल' : 'Jamabandi Nakal'}</p><p className="text-xs text-primary-foreground/60">{hi ? 'रिकॉर्ड खोजें · फिर जाँचें' : 'Find the record · then review it'}</p></div></div>
                <div className="space-y-3 py-5">
                  {(hi ? [['राजस्व गाँव','सही स्थान'],['जमाबंदी वर्ष','उपलब्ध रिकॉर्ड'],['खाता / खसरा','पहचान मिलाएँ'],['कैफियत','आदेश देखें']] : [['Revenue village','Correct location'],['Jamabandi year','Available record'],['Khata / Khasra','Match identifiers'],['Kaifiyat','Check the order']]).map(([label, value], i) => <div key={label} className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-black/10 px-4 py-3"><span className="text-sm font-medium">{label}</span><span className="text-right text-xs text-primary-foreground/65">{value}</span></div>)}
                </div>
                <p className="rounded-xl bg-amber-300/10 px-4 py-3 text-xs leading-5 text-amber-100">{hi ? 'सांकेतिक उदाहरण — किसी वास्तविक रिकॉर्ड का परिणाम नहीं।' : 'Illustrative only — not a result for a real record.'}</p>
              </div>
            </div>
          </div>
        </section>
        <section className="jl-content container max-w-6xl grid gap-10 py-14 lg:grid-cols-2">
          <div className="rounded-3xl border border-border bg-card p-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-leaf">{hi ? 'आधिकारिक रिकॉर्ड' : 'OFFICIAL RECORDS'}</p>
            <h2 className="mt-3 text-2xl font-semibold">{copy.lookupTitle}</h2>
            <p className="mt-4 leading-7 text-muted-foreground">{copy.lookupBody}</p>
            <a href="https://himbhoomilmk.nic.in/viewlandrecords.aspx" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90">{hi ? 'आधिकारिक HimBhoomi खोलें' : 'Open official HimBhoomi'}<ArrowRight className="h-4 w-4" /></a>
          </div>
          <div className="rounded-3xl border border-border bg-card p-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-leaf">{hi ? 'नकल की समीक्षा' : 'REVIEW THE NAKAL'}</p>
            <h2 className="mt-3 text-2xl font-semibold">{copy.fieldsTitle}</h2>
            <p className="mt-4 leading-7 text-muted-foreground">{copy.fieldsBody}</p>
            <Link href={`/${locale}/blog/how-to-read-jamabandi-khewat-khatauni-khasra`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">{hi ? 'चित्रयुक्त गाइड पढ़ें' : 'Read the illustrated guide'}<ArrowRight className="h-4 w-4" /></Link>
          </div>
        </section>
        <section className="border-y border-border bg-muted/35 py-14">
          <div className="container max-w-6xl grid gap-6 lg:grid-cols-2">
            <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-leaf">{hi ? 'जारी प्रति' : 'ISSUED COPY'}</p><h2 className="mt-3 text-2xl font-semibold">{copy.feesTitle}</h2><p className="mt-4 leading-7 text-muted-foreground">{copy.feesBody}</p><a href="https://rajpatrahimachal.nic.in/OPENFILE1.aspx?ID=124%2FGAZETTE%2F2025-09%2F09%2F2025+&etype=SPECIAL" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex text-sm font-semibold text-primary hover:underline">{hi ? '5 सितंबर 2025 की राजपत्र अधिसूचना देखें' : 'Read the 5 September 2025 Gazette notification'}<ArrowRight className="ml-1 h-4 w-4" /></a></div>
            <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-leaf">{hi ? 'सीमाएँ' : 'LIMITATIONS'}</p><h2 className="mt-3 text-2xl font-semibold">{copy.troubleTitle}</h2><p className="mt-4 leading-7 text-muted-foreground">{copy.troubleBody}</p><p className="mt-4 text-sm leading-7 text-muted-foreground">{copy.disclaimer}</p></div>
          </div>
        </section>
        <section className="container max-w-6xl py-14">
          <h2 className="text-3xl font-semibold tracking-tight">{copy.faqTitle}</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-2">{copy.faqs.map(([question, answer]) => <details key={question} className="rounded-2xl border border-border bg-card p-5"><summary className="cursor-pointer font-semibold">{question}</summary><p className="mt-3 text-sm leading-7 text-muted-foreground">{answer}</p></details>)}</div>
        </section>
        <section className="container max-w-6xl pb-14">
          <h2 className="text-2xl font-semibold">{copy.relatedTitle}</h2>
          <div className="mt-5 flex flex-wrap gap-3">{copy.related.map(([label, href]) => <Link key={href} href={`/${locale}${href}`} className="rounded-full border border-border bg-card px-4 py-2.5 text-sm font-semibold text-primary hover:border-primary/40">{label}</Link>)}</div>
        </section>
        <JsonLd data={article} />
        <JsonLd data={faqSchema} />
      </article>
    );
  }
    const copy = hi ? {
      eyebrow: 'हिमाचल प्रदेश · जमाबंदी PDF गाइड',
      title: 'हिमाचल जमाबंदी ऑनलाइन: नकल खोजें और समझें',
      intro: 'हिमाचल प्रदेश की जमाबंदी नकल खोजनी है? पहले आधिकारिक HimBhoomi सेवा में उपलब्ध राजस्व रिकॉर्ड देखें। यदि आपके पास पहले से PDF है, तो HimLand Check उसमें पढ़े जा सकने वाले मालिकों, हिस्सों, खसरा विवरण और इंतकाल टिप्पणियों को व्यवस्थित समीक्षा में समझने में मदद करता है।',
      primary: 'ऑनलाइन जमाबंदी खोजें',
      secondary: 'मौजूदा PDF जाँचें',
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
      distinctionBody: 'उपलब्ध रिकॉर्ड ढूँढना पहला काम है: इसके लिए आधिकारिक HimBhoomi पोर्टल या HimLand Check का interactive search पेज खोलें। नकल PDF मिलने के बाद अलग PDF checker पढ़े जा सकने वाले फ़ील्ड व्यवस्थित करता है। यह गाइड दोनों चरण समझाती है, लेकिन किसी सेवा का विकल्प नहीं है।',
      searchLabel: 'नकल अभी नहीं है?',
      searchCta: 'Himachal रिकॉर्ड खोजें',
      toolLabel: 'PDF तैयार है?',
      toolCta: 'PDF checker खोलें',
      trustTitle: 'रिपोर्ट क्या साबित नहीं करती',
      trustBody: 'यह रिपोर्ट स्वामित्व, कब्ज़ा, साफ़ title या वर्तमान मुकदमे की स्थिति प्रमाणित नहीं करती। यह केवल अपलोड की गई PDF में पढ़े जा सकने वाले विवरणों को व्यवस्थित करती है। यह अपने आप court databases या सरकारी रजिस्टर में नई खोज नहीं करती।',
      trustList: ['मूल PDF और नवीनतम प्रमाणित नकल से हर महत्वपूर्ण विवरण मिलाएँ।', 'बंधक, release, mutation और case status संबंधित कार्यालय, lender या court से अलग सत्यापित करें।', 'धारा 118 की पात्रता और कानूनी स्थिति के लिए सक्षम प्राधिकारी तथा योग्य अधिवक्ता से सलाह लें।'],
      faqTitle: 'अक्सर पूछे जाने वाले प्रश्न',
      closingTitle: 'अपनी जमाबंदी नकल खोजें और सही रिकॉर्ड पहचानें',
      closingBody: 'पहले आधिकारिक HimBhoomi रिकॉर्ड में सही राजस्व गाँव और वर्ष चुनें। PDF मिलने के बाद उसकी प्रविष्टियों को मूल नकल से मिलाएँ।',
      disclaimer: 'HimLand Check एक स्वतंत्र निजी प्लेटफ़ॉर्म है, सरकारी पोर्टल नहीं। परिणाम सामान्य संदर्भ के लिए हैं और प्रमाणित रिकॉर्ड, title opinion या कानूनी सलाह का विकल्प नहीं हैं।',
    } : {
      eyebrow: 'HIMACHAL PRADESH · JAMABANDI PDF GUIDE',
      title: 'Himachal Jamabandi Online: Find and Understand Your Nakal',
      intro: 'Looking for a Himachal Pradesh Jamabandi nakal? Start by viewing available revenue records through the official HimBhoomi service. If you already have the PDF, HimLand Check helps organise readable owner and share entries, Khasra details and mutation remarks for review.',
      primary: 'Find Jamabandi online',
      secondary: 'Check an existing PDF',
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
      distinctionBody: 'Finding an available record is the first task: use the official HimBhoomi portal or the interactive HimLand Check search page. Once you have the Nakal PDF, the separate PDF checker can organise readable fields for review. This guide explains both stages without replacing either service.',
      searchLabel: 'Do not have the nakal yet?',
      searchCta: 'Search Himachal records',
      toolLabel: 'Already have the PDF?',
      toolCta: 'Open the PDF checker',
      trustTitle: 'What the report cannot establish',
      trustBody: 'The report does not certify ownership, possession, clear title or current case status. It organises details that can be read from the uploaded PDF. It does not independently search court databases or government registers for new information.',
      trustList: ['Compare every important detail with the original PDF and latest certified nakal.', 'Confirm mortgages, releases, mutations and case status separately with the relevant office, lender or court.', 'Ask the competent authority and a qualified advocate about Section 118 eligibility and legal position.'],
      faqTitle: 'Frequently asked questions',
      closingTitle: 'Start with the correct Jamabandi record',
      closingBody: 'Choose the correct revenue village and available year on official HimBhoomi first. Once you have the PDF, compare its entries with the original record.',
      disclaimer: 'HimLand Check is an independent private platform, not a government portal. Results are for general reference and are not a certified record, title opinion or legal advice.',
    };
    const article = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: page.h1,
      description: page.description,
      dateModified: '2026-12-21',
      inLanguage: locale,
      author: { '@type': 'Organization', name: 'HimLand Check editorial team' },
      publisher: { '@type': 'Organization', name: 'HimLand Check' },
      mainEntityOfPage: `https://himachal-land-records.vercel.app/${locale}/land-records/${slug}`,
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
                  <Link href={`/${locale}/search`} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-primary shadow-lg transition hover:-translate-y-0.5 hover:bg-white/90">
                    {copy.primary} <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href={`/${locale}/check`} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 font-semibold text-primary-foreground transition hover:bg-white/10">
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

        <section className="jl-definition container max-w-6xl py-14 sm:py-16" aria-labelledby="jl-what-is-jamabandi">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-leaf">{hi ? 'मूल जानकारी' : 'THE BASICS'}</p>
            <h2 id="jl-what-is-jamabandi" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{hi ? 'हिमाचल प्रदेश में जमाबंदी क्या है?' : 'What is Jamabandi in Himachal Pradesh?'}</h2>
            <p className="mt-4 leading-8 text-muted-foreground">{hi
              ? 'जमाबंदी भूमि का रिकॉर्ड ऑफ राइट्स (Record of Rights / RoR) है। इसमें राजस्व गाँव के खातों, दर्ज मालिकों, काश्तकार या कब्जाधारक, खसरा नंबर, क्षेत्रफल, भूमि की किस्म और टिप्पणियों का विवरण होता है। हिमाचल प्रदेश में राजस्व विभाग और उसके स्थानीय राजस्व अधिकारी इन अभिलेखों को तैयार और अद्यतन करते हैं। जमाबंदी किसी विशेष रिकॉर्ड वर्ष की स्थिति दिखाती है; बाद के बदलाव इंतकाल या अन्य आदेशों में दर्ज हो सकते हैं।'
              : 'Jamabandi is the Record of Rights (RoR) for a revenue estate. It records holding and ownership details alongside entries such as cultivators or occupants, field numbers, area, land classification and remarks. In Himachal Pradesh, these records are maintained through the Revenue Department and its local revenue administration. A Jamabandi represents the record for a stated period; later changes may appear through mutation entries or other orders.'}</p>
            <p className="mt-4 leading-8 text-muted-foreground">{hi
              ? 'इसे शजरा नस्ब से अलग समझें: शजरा नस्ब वंशावली या पारिवारिक उत्तराधिकार संबंध दिखाता है, जबकि जमाबंदी राजस्व खाते और भूमि प्रविष्टियाँ दिखाती है। खरीदार रिकॉर्ड और हिस्से समझने के लिए, वारिस उत्तराधिकार की कड़ी जाँचने के लिए और किसान भूमि की किस्म तथा खेती/कब्जे से जुड़ी प्रविष्टियाँ देखने के लिए इसका उपयोग करते हैं।'
              : 'Do not confuse it with Shajra Nasb: Shajra Nasb is a genealogy or lineage record, while Jamabandi records revenue holdings and land entries. Buyers use it to examine recorded interests and shares, heirs use it alongside succession documents, and farmers may need it to understand land classification and cultivation-related entries.'}</p>
          </div>
        </section>

        <section className="jl-official border-y border-border bg-muted/35 py-14 sm:py-16" aria-labelledby="jl-how-to-check">
          <div className="container max-w-6xl">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-leaf">{hi ? 'सरकारी रिकॉर्ड खोजें' : 'OFFICIAL RECORD LOOKUP'}</p>
              <h2 id="jl-how-to-check" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{hi ? 'हिमाचल में जमाबंदी ऑनलाइन कैसे देखें' : 'How to check Jamabandi online in Himachal Pradesh'}</h2>
              <p className="mt-4 leading-7 text-muted-foreground">{hi
                ? 'HimBhoomi का सार्वजनिक इंटरफ़ेस उपलब्ध राजस्व रिकॉर्ड देखने और पहले किए गए अनुरोध की स्थिति/कॉपी पाने की सुविधा देता है। उपलब्ध गाँव और वर्ष अलग-अलग हो सकते हैं।'
                : 'The public HimBhoomi interface lets visitors view available revenue records and retrieve or check a previous request using its receipt number. Village and year availability can vary.'}</p>
              <a href="https://himbhoomilmk.nic.in/viewlandrecords.aspx" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90">
                {hi ? 'आधिकारिक HimBhoomi पोर्टल खोलें' : 'Open the official HimBhoomi portal'} <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {(hi ? [
                ['जिला और तहसील चुनें', 'अपने रिकॉर्ड का जिला और संबंधित तहसील/उप-तहसील चुनें।'],
                ['राजस्व गाँव और वर्ष चुनें', 'गाँव (हदबस्त नंबर सहित, जहाँ दिखे) और उपलब्ध जमाबंदी वर्ष चुनें।'],
                ['खोज विकल्प भरें', 'पोर्टल पर उपलब्ध खाता/खसरा या नाम-आधारित विकल्प का उपयोग करें और CAPTCHA पूरा करें।'],
                ['रिकॉर्ड देखें और सुरक्षित रखें', 'नकल पढ़ें। उपलब्ध विकल्पों के अनुसार प्रिंट/सेव करें और अनुरोध की रसीद संख्या संभालें।'],
              ] : [
                ['Choose district and tehsil', 'Select the district and the relevant tehsil or sub-tehsil for the record.'],
                ['Choose village and year', 'Select the revenue village (including Hadbast number where shown) and an available Jamabandi year.'],
                ['Enter the lookup details', 'Use the account/parcel or name-based option actually displayed, then complete the portal CAPTCHA.'],
                ['View and keep the record', 'Review the Nakal. Use the available print/save option and keep the receipt number for a previous request.'],
              ]).map(([title, body], i) => (
                <li key={title} className="rounded-2xl border border-border bg-card p-5">
                  <span className="text-sm font-bold text-primary">0{i + 1}</span>
                  <h3 className="mt-3 text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p>
                </li>
              ))}
            </ol>
            <p className="mt-5 max-w-4xl text-sm leading-7 text-muted-foreground">{hi
              ? 'ध्यान दें: सार्वजनिक फॉर्म में जिला, तहसील, गाँव और जमाबंदी वर्ष के चयन दिखते हैं; नकल के शीर्ष भाग में कानूनगो वृत और पटवार वृत जैसी जानकारी भी आ सकती है। इन्हें अलग-अलग अनिवार्य dropdown न मानें। नाम से खोज का विकल्प और उसका दायरा चुने गए रिकॉर्ड/फॉर्म पर निर्भर है—यह पूरे राज्य में किसी व्यक्ति की सभी जमीन खोजने की गारंटी नहीं है।'
              : 'Important: the public form shows district, tehsil, village and Jamabandi-year selectors; the resulting Nakal header may also display Kanungo and Patwar circles. Do not assume those circles are separate mandatory dropdowns. Name-based lookup depends on the form and record option selected; it is not a guaranteed statewide search for every parcel owned by a person.'}</p>
          </div>
        </section>

        <section className="jl-record-fields container max-w-6xl py-14 sm:py-16" aria-labelledby="jl-fields-title">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-leaf">{hi ? 'नकल को पढ़ें' : 'READ THE NAKAL'}</p>
            <h2 id="jl-fields-title" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{hi ? 'हिमाचल जमाबंदी में कौन-सी जानकारी होती है?' : 'What information appears in a Himachal Jamabandi?'}</h2>
            <p className="mt-4 leading-7 text-muted-foreground">{hi
              ? 'प्रविष्टियों के नाम और क्रम रिकॉर्ड के वर्ष तथा प्रारूप के अनुसार बदल सकते हैं। अपने दस्तावेज़ पर छपे वास्तविक heading को प्राथमिकता दें।'
              : 'Column labels and their order can vary by record year and format. Always follow the headings printed on the copy you are reading.'}</p>
          </div>
          <div className="mt-7 overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="bg-muted/60"><tr><th className="px-4 py-3 font-semibold">{hi ? 'फ़ील्ड' : 'Record field'}</th><th className="px-4 py-3 font-semibold">{hi ? 'क्या देखें' : 'What to examine'}</th></tr></thead>
              <tbody className="divide-y divide-border">
                {(hi ? [
                  ['मालिक और सह-मालिक', 'दर्ज नाम, पहचान विवरण और संबंधित हिस्से।'],
                  ['खाता / खेवट और खतौनी', 'खाते तथा काश्तकार/कब्जाधारक से जुड़े identifiers; पुराने और नए प्रारूप में labels अलग हो सकते हैं।'],
                  ['खसरा नंबर', 'प्रत्येक खेत/पार्सल का पूरा नंबर, उप-विभाजन सहित।'],
                  ['क्षेत्रफल और भूमि की किस्म', 'दर्ज क्षेत्रफल, इकाई और भूमि वर्गीकरण।'],
                  ['काश्तकार, कब्जा और सिंचाई', 'जहाँ दर्ज हों, खेती/कब्जे और सिंचाई से जुड़े विवरण।'],
                  ['इंतकाल और टिप्पणी/कैफियत', 'बिक्री, विरासत, बंधक या अन्य बदलावों के संदर्भ; संबंधित आदेश अलग से देखें।'],
                  ['वर्ष और राजस्व स्थान', 'जिला, तहसील, गाँव, हदबस्त नंबर और जमाबंदी वर्ष।'],
                ] : [
                  ['Owner and co-owner entries', 'Recorded names, identifying details and the shares attributed to them.'],
                  ['Khata / Khewat and Khatauni', 'Holding-account and cultivator/tenant-related identifiers; labels can differ between older and newer formats.'],
                  ['Khasra number', 'The complete field or parcel number, including any subdivision.'],
                  ['Area and land classification', 'Recorded area, its unit and the land category shown in the entry.'],
                  ['Cultivator, possession and irrigation', 'Cultivation/occupancy and irrigation details where those columns are present.'],
                  ['Mutation and remarks/Kaifiyat', 'References to sale, inheritance, mortgage or other changes; obtain the underlying order separately.'],
                  ['Year and revenue location', 'District, tehsil, village, Hadbast number and Jamabandi year.'],
                ]).map(([field, meaning]) => <tr key={field}><th scope="row" className="px-4 py-3 align-top font-semibold">{field}</th><td className="px-4 py-3 leading-6 text-muted-foreground">{meaning}</td></tr>)}
              </tbody>
            </table>
          </div>
        </section>

        <section className="jl-copy-validity border-y border-border bg-muted/35 py-14 sm:py-16" aria-labelledby="jl-copy-title">
          <div className="container max-w-6xl grid gap-8 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-leaf">{hi ? 'प्रति प्राप्त करें' : 'OBTAIN AN ISSUED COPY'}</p>
              <h2 id="jl-copy-title" className="mt-3 text-3xl font-semibold tracking-tight">{hi ? 'जमाबंदी नकल की फीस और प्रक्रिया' : 'Jamabandi copy fees and process'}</h2>
              <p className="mt-4 leading-7 text-muted-foreground">{hi
                ? '5 सितंबर 2025 की राजस्व विभाग अधिसूचना के अनुसार HimSeva (पहले e-District) से updated Jamabandi की प्रति के लिए ₹50 प्रति आवेदन सेवा शुल्क है; एक आवेदन एक Khata तक सीमित है। सीधे Lok Mitra Kendra से प्राप्त प्रति के लिए सेवा शुल्क ₹20 प्रति पृष्ठ है। आवेदन करने से पहले वर्तमान शुल्क और उपलब्धता आधिकारिक सेवा पर जाँचें।'
                : 'Under the Revenue Department notification dated 5 September 2025, the service charge for an updated Jamabandi copy through HimSeva (formerly e-District) is ₹50 per application, limited to one Khata per application. A copy obtained directly from a Lok Mitra Kendra carries a service charge of ₹20 per page. Confirm current availability and charges with the official service before applying.'}</p>
              <p className="mt-3 leading-7 text-muted-foreground">{hi
                ? 'ऑनलाइन रिकॉर्ड देखना और जारी की गई प्रति के लिए आवेदन करना अलग प्रक्रियाएँ हैं। सभी आवेदनों के लिए एक समान processing time प्रकाशित नहीं है; यदि रसीद संख्या दी गई है, तो HimBhoomi पर उसी से अनुरोध/कॉपी की स्थिति देखें।'
                : 'Viewing an online record and applying for an issued copy are different processes. A single processing-time promise is not published for every request. If the service gives you a receipt number, use it on HimBhoomi to retrieve or check the status of that request where supported.'}</p>
              <h3 className="mt-5 font-semibold">{hi ? 'आवेदन से पहले क्या तैयार रखें' : 'What to keep ready before applying'}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{hi
                ? 'जिला, तहसील, राजस्व गाँव, Khata/Khatauni या Khasra विवरण और पिछली रसीद (यदि हो) तैयार रखें। पहचान-पत्र, आवेदन फॉर्म या प्रतिनिधि के लिए authority letter सेवा और आवेदनकर्ता के अनुसार माँगे जा सकते हैं। सटीक दस्तावेज़ सूची HimSeva सेवा पृष्ठ या नज़दीकी LMK से पुष्टि करें।'
                : 'Keep the district, tehsil, revenue village, Khata/Khatauni or Khasra details and any previous receipt ready. Identity proof, an application form or an authority letter for a representative may be requested depending on the service and applicant. Confirm the exact document checklist on the HimSeva service page or with the LMK.'}</p>
            </div>
            <div className="rounded-2xl border border-amber-400/30 bg-amber-50/70 p-6 dark:bg-amber-950/15">
              <h2 className="text-2xl font-semibold">{hi ? 'क्या ऑनलाइन जमाबंदी कानूनी रूप से मान्य है?' : 'Is an online Jamabandi copy legally valid?'}</h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{hi
                ? 'साधारण सार्वजनिक रिकॉर्ड-view को अपने आप प्रमाणित प्रति न मानें। 5 सितंबर 2025 की अधिसूचना HimSeva (पहले e-District) से प्राप्त updated Jamabandi प्रतियों को सभी प्रयोजनों के लिए कानूनी रूप से मान्य बताती है। HimBhoomi का LMK सिस्टम Section 45 के तहत LMK द्वारा जारी प्रति को तब तक सही मानने की presumption बताता है जब तक विपरीत सिद्ध न हो या नया entry कानूनन न आ जाए।'
                : 'Do not treat an ordinary public record view as automatically equivalent to an issued copy. The 5 September 2025 notification states that updated Jamabandi copies obtained through HimSeva (formerly e-District) are legally valid for all purposes. HimBhoomi also states the Section 45 presumption for a Jamabandi copy issued through an LMK, until the contrary is proved or a new entry is lawfully substituted.'}</p>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{hi
                ? 'संपत्ति पंजीकरण या भुगतान से पहले नवीनतम प्रति, mutation orders और संबंधित दस्तावेज़ों की जाँच करें। जमाबंदी अकेले हर title dispute, बंधक या मुकदमे का अंतिम उत्तर नहीं देती।'
                : 'Before registration or payment, check the latest issued copy, mutation orders and related documents. A Jamabandi alone does not conclusively resolve every title dispute, mortgage or court matter.'}</p>
            </div>
          </div>
        </section>

        <section className="jl-comparison container max-w-6xl py-14 sm:py-16" aria-labelledby="jl-comparison-title">
          <h2 id="jl-comparison-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">{hi ? 'जमाबंदी और अन्य हिमाचल भूमि रिकॉर्ड में अंतर' : 'Jamabandi vs other Himachal land records'}</h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="bg-muted/60"><tr><th className="px-4 py-3 font-semibold">{hi ? 'रिकॉर्ड' : 'Record'}</th><th className="px-4 py-3 font-semibold">{hi ? 'क्या दिखाता है' : 'What it shows'}</th><th className="px-4 py-3 font-semibold">{hi ? 'सामान्य उपयोग' : 'Typical use'}</th></tr></thead>
              <tbody className="divide-y divide-border">
                {(hi ? [
                  ['जमाबंदी', 'राजस्व अधिकार, खाते, मालिक, हिस्से और भूमि प्रविष्टियाँ', 'दर्ज अधिकारों और भूमि विवरण की समीक्षा'],
                  ['शजरा नस्ब', 'वंशावली/परिवार की lineage और उत्तराधिकार संबंध', 'विरासत की कड़ी को समझना'],
                  ['खसरा गिरदावरी', 'मौसमी निरीक्षण में फसल/खेती और कब्जे से जुड़े विवरण', 'कृषि और मौजूदा खेती की प्रविष्टियाँ देखना'],
                  ['इंतकाल रजिस्टर', 'बिक्री, विरासत या अन्य बदलाव के लिए mutation प्रक्रिया/आदेश', 'रिकॉर्ड में बदलाव का कारण और स्थिति ढूँढना'],
                ] : [
                  ['Jamabandi', 'Revenue rights, holdings, owners, shares and land entries', 'Reviewing recorded interests and land particulars'],
                  ['Shajra Nasb', 'Genealogy/lineage and family succession relationships', 'Understanding the recorded family or succession chain'],
                  ['Khasra Girdawari', 'Seasonal inspection entries about crops/cultivation and possession', 'Checking agricultural and cultivation-related entries'],
                  ['Mutation register', 'The process/order recording sale, inheritance or another change', 'Tracing why and how a revenue entry changed'],
                ]).map(([record, shows, use]) => <tr key={record}><th scope="row" className="px-4 py-3 align-top font-semibold">{record}</th><td className="px-4 py-3 leading-6 text-muted-foreground">{shows}</td><td className="px-4 py-3 leading-6 text-muted-foreground">{use}</td></tr>)}
              </tbody>
            </table>
          </div>
        </section>

        <section className="jl-troubleshooting border-y border-border bg-muted/35 py-14 sm:py-16" aria-labelledby="jl-troubleshooting-title">
          <div className="container max-w-6xl">
            <h2 id="jl-troubleshooting-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">{hi ? 'जमाबंदी खोजते समय आम समस्याएँ' : 'Common problems when checking Jamabandi'}</h2>
            <div className="mt-7 grid gap-4 md:grid-cols-2">
              {(hi ? [
                ['गाँव सूची में नहीं है', 'जिला और तहसील दोबारा जाँचें; पुराने रिकॉर्ड पर दिया गाँव का नाम/हदबस्त नंबर देखें। कुछ गाँव settlement operations या अधूरी digitisation के कारण उपलब्ध नहीं हो सकते।'],
                ['नाम से परिणाम नहीं मिलता', 'नाम की हिंदी वर्तनी और पिता/पति विवरण जाँचें। नाम-आधारित विकल्प का दायरा चुने गए record type तक सीमित हो सकता है; इसे statewide ownership search न मानें।'],
                ['CAPTCHA या session error', 'नया CAPTCHA लें, पेज refresh करके फिर कोशिश करें और session समाप्त होने पर चयन दोबारा करें। CAPTCHA को bypass करने का प्रयास न करें।'],
                ['चुने वर्ष का रिकॉर्ड नहीं मिलता', 'गाँव के लिए उपलब्ध अन्य वर्ष देखें और latest data/import date की पुष्टि करें। पुराना रिकॉर्ड वर्तमान बदलाव नहीं दिखा सकता।'],
                ['ऑनलाइन और कागज़ी रिकॉर्ड अलग हैं', 'दोनों के गाँव, वर्ष, खाता और खसरा identifiers मिलाएँ; नवीनतम certified copy और संबंधित mutation order के लिए पटवारी/तहसील से संपर्क करें।'],
                ['पोर्टल या PDF नहीं खुलती', 'बाद में पुनः प्रयास करें, दूसरा browser/PDF viewer आज़माएँ और receipt number सुरक्षित रखें। जारी प्रति/स्थिति के लिए LMK या संबंधित तहसील से पूछें।'],
              ] : [
                ['Village is missing from the list', 'Recheck the district and tehsil, then compare the village spelling and Hadbast number on an older record. Some villages may be unavailable during settlement operations or while digitisation is incomplete.'],
                ['Name search returns no result', 'Check the Hindi spelling and parent/spouse details. A name field may be limited to the selected record type; it is not a statewide ownership search.'],
                ['CAPTCHA or session error', 'Request a fresh CAPTCHA, refresh and try again; if the session has expired, repeat the selections. Do not attempt to bypass the official CAPTCHA.'],
                ['The selected year has no record', 'Check other years offered for that village and confirm the latest data/import date. An older record may not reflect later changes.'],
                ['Online and paper records differ', 'Compare the village, year, Khata and Khasra identifiers first. Ask the Patwari or Tehsil Revenue Office for the latest issued copy and the relevant mutation order.'],
                ['Portal or PDF will not load', 'Try again later, use another browser/PDF viewer and retain the receipt number. Contact the LMK or relevant Tehsil office about an issued copy or request status.'],
              ]).map(([title, body]) => <article key={title} className="rounded-2xl border border-border bg-card p-5"><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p></article>)}
            </div>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">{hi
              ? 'संपर्क के लिए पहले संबंधित गाँव के पटवारी या तहसील/उप-तहसील राजस्व कार्यालय से पूछें। राज्य स्तर पर Directorate of Land Records, Shimla की संपर्क जानकारी राजस्व विभाग की वेबसाइट पर उपलब्ध है।'
              : 'For help, start with the Patwari for the relevant village or the Tehsil/sub-tehsil Revenue Office. The Revenue Department website also publishes contact details for the Directorate of Land Records in Shimla.'}</p>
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
            <Link href={`/${locale}/search`} className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-primary shadow-lg transition hover:-translate-y-0.5 hover:bg-white/90">{copy.primary}<ArrowRight className="h-4 w-4" /></Link>
            <p className="mt-5 text-xs leading-6 text-primary-foreground/55">{copy.disclaimer}</p>
          </div>
        </section>
        <section className="jl-sources container max-w-6xl py-10" aria-labelledby="jl-sources-title">
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <h2 id="jl-sources-title" className="text-2xl font-semibold">{hi ? 'आधिकारिक स्रोत और संपादकीय जानकारी' : 'Official sources and editorial information'}</h2>
            <ul className="mt-4 flex flex-col gap-3 text-sm font-semibold text-primary sm:flex-row sm:flex-wrap sm:gap-x-7">
              <li><a href="https://himachal.nic.in/revenue" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{hi ? 'हिमाचल प्रदेश राजस्व विभाग' : 'Himachal Pradesh Revenue Department'} ↗</a></li>
              <li><a href="https://himbhoomilmk.nic.in/viewlandrecords.aspx" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{hi ? 'HimBhoomi सार्वजनिक रिकॉर्ड पोर्टल' : 'HimBhoomi public record portal'} ↗</a></li>
              <li><a href="https://himseva.hp.gov.in/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{hi ? 'HimSeva नागरिक सेवा पोर्टल' : 'HimSeva citizen services portal'} ↗</a></li>
              <li><a href="https://rajpatrahimachal.nic.in/OPENFILE1.aspx?ID=124%2FGAZETTE%2F2025-09%2F09%2F2025+&etype=SPECIAL" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{hi ? '5 सितंबर 2025 की राजपत्र अधिसूचना' : 'Gazette notification dated 5 September 2025'} ↗</a></li>
            </ul>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">{hi
              ? 'लेखक: HimLand Check संपादकीय टीम। यह मार्गदर्शिका सार्वजनिक सरकारी स्रोतों और पोर्टल पर उपलब्ध जानकारी के आधार पर तैयार की गई है; इसे किसी अधिवक्ता की कानूनी समीक्षा के रूप में प्रस्तुत नहीं किया जा रहा। अंतिम अपडेट: 21 दिसंबर 2026।'
              : 'Author: HimLand Check editorial team. This guide is based on publicly available government sources and information displayed on the official portal; it is not presented as a legal review by an advocate. Last updated: 21 December 2026.'}</p>
            <div className="mt-5 border-t border-border pt-4">
              <p className="text-sm font-semibold">{hi ? 'आगे पढ़ें' : 'Related HimLand Check guides'}</p>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-primary">
                <li><Link href={`/${locale}/search`} className="underline underline-offset-4">{hi ? 'हिमाचल जमाबंदी खोज' : 'Search Himachal Jamabandi'}</Link></li>
                <li><Link href={`/${locale}/glossary`} className="underline underline-offset-4">{hi ? 'भूमि रिकॉर्ड शब्दावली' : 'Land-record glossary'}</Link></li>
                <li><Link href={`/${locale}/land-records/himachal-mutation-intkal-status`} className="underline underline-offset-4">{hi ? 'इंतकाल और म्यूटेशन गाइड' : 'Mutation and Intkal guide'}</Link></li>
                <li><Link href={`/${locale}/blog/ehimbhoomi-himachal-land-records-guide`} className="underline underline-offset-4">{hi ? 'eHimBhoomi की विस्तृत गाइड' : 'Detailed eHimBhoomi guide'}</Link></li>
                <li><Link href={`/${locale}/blog/7-documents-before-buying-land`} className="underline underline-offset-4">{hi ? 'जमीन खरीद दस्तावेज़ चेकलिस्ट' : 'Land-purchase document checklist'}</Link></li>
              </ul>
            </div>
            <p className="mt-2 text-xs leading-6 text-muted-foreground">{copy.disclaimer}</p>
          </div>
        </section>
        <JsonLd data={[faq, howTo, article]} />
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
