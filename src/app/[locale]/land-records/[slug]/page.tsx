import { JsonLd } from '@/components/seo/JsonLd';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getLocalizedLandingPage, LANDING_PAGES } from '@/lib/seo/landing-pages';
import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { setRequestLocale } from 'next-intl/server';
import { routing, type Locale } from '@/i18n/routing';
import { absoluteUrl } from '@/lib/utils';
import { ArrowRight, BookOpen, CheckCircle2, FileSearch, FileText, Gavel, Landmark, ShieldCheck, ScanText, ChevronDown, Search as SearchIcon } from 'lucide-react';

const NOINDEX_DOORWAY_SLUGS = new Set([
  'himachal-bhunaksha-khasra-map',
  'documents-before-buying-land-himachal',
]);

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => LANDING_PAGES.map(({ slug }) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const page = getLocalizedLandingPage(slug, locale);
  if (!page) return {};
  const meta = pageMetadata({ locale, path: `/land-records/${slug}`, title: page.title, description: page.description });
  if (NOINDEX_DOORWAY_SLUGS.has(slug)) {
    return { ...meta, robots: { index: false, follow: true } };
  }
  return meta;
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
  const section118 = slug === 'section-118-land-purchase-himachal';
  const section118Documents = page.verificationDocuments ?? [];
  const section118PermissionChecks = page.permissionChecks ?? [];
  const section118RedFlags = page.redFlags ?? [];
  const officialSources = [
    ...(slug === 'himachal-mutation-intkal-status' ? [
      { label: hi ? 'MEGH ऑनलाइन इंतकाल अनुरोध / स्थिति' : 'MEGH online mutation request / status lookup', url: 'https://ehimbhoomi.nic.in/OMR/frmOnlineMutReq.aspx' },
      { label: hi ? 'जिला-वार ऑनलाइन इंतकाल अनुरोध डैशबोर्ड' : 'District-wise online mutation request dashboard', url: 'https://ehimbhoomi.nic.in/ehimbhoomidashboard.aspx' },
      { label: hi ? 'तहसीलदार के इंतकाल फील्ड-विजिट का कार्यक्रम' : 'Scheduled Tehsildar field visits for mutations', url: 'https://ehimbhoomi.nic.in/OMR/frmScheduleMutation_Teh_Pub.aspx' },
      { label: hi ? 'राजस्व अधिकारी प्रक्रिया एवं ग्राम अधिकारी नियम, 2025' : 'Revenue Officers’ Procedure and Village Officers Rules, 2025', url: 'https://rajpatra.hp.gov.in/OPENFILE1.aspx?ID=19%2FGAZETTE%2F2026-27%2F04%2F2026+&etype=SPECIAL' },
    ] : []),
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
      intro: 'हिमाचल प्रदेश की जमाबंदी या Bhulekh Himachal रिकॉर्ड खोजने के लिए आधिकारिक HimBhoomi सेवा से शुरुआत करें। जिला, तहसील और राजस्व गाँव के आधार पर उपलब्ध रिकॉर्ड देखें। यह पेज खोज की तैयारी, ऑनलाइन रिकॉर्ड दृश्य और जारी नकल के अंतर को समझाता है। PDF मिलने के बाद ही अलग HimLand Check checker का उपयोग करें।',
      primary: 'जमाबंदी खोजें',
      secondary: 'मौजूदा PDF जाँचें',
      note: 'HimLand Check स्वतंत्र सहायता है, सरकारी रिकॉर्ड जारी करने वाली सेवा नहीं।',
      lookupTitle: 'HimBhoomi पर जमाबंदी कैसे खोजें',
      lookupBody: 'आधिकारिक HimBhoomi public land-record सेवा खोलें। जिला, तहसील/उप-तहसील, राजस्व गाँव और उपलब्ध जमाबंदी वर्ष चुनकर रिकॉर्ड देखें। आसपास के शहर या डाक पते के बजाय रिकॉर्ड में दर्ज राजस्व गाँव चुनें। कुछ गाँव settlement operations या अधूरी digitisation के कारण ऑनलाइन न दिखें; ऐसी स्थिति में पटवारी या तहसील राजस्व कार्यालय से पुष्टि करें।',
      fieldsTitle: 'खोज शुरू करने से पहले क्या जानकारी रखें',
      fieldsBody: 'जिला, तहसील/उप-तहसील और राजस्व गाँव का सही नाम पहले नोट करें। उपलब्ध होने पर खाता/खेवट, खतौनी या खसरा नंबर भी साथ रखें। हर lookup में मालिक के नाम से statewide search उपलब्ध हो, यह मानकर न चलें। नकल मिलने पर दर्ज नाम, हिस्सा, क्षेत्रफल और भूमि किस्म मिलाएँ; शब्दों और कॉलम की विस्तृत व्याख्या के लिए चित्रयुक्त जमाबंदी गाइड देखें।',
      feesTitle: 'ऑनलाइन दृश्य और जारी प्रति अलग हैं',
      feesBody: '5 सितंबर 2025 की राजपत्र अधिसूचना के अनुसार HimSeva (पूर्व e-District) से अद्यतन जमाबंदी प्रति के लिए ₹50 प्रति आवेदन (एक Khata तक) और सीधे Lok Mitra Kendra से प्रति के लिए ₹20 प्रति पृष्ठ सेवा शुल्क अधिसूचित है। आवेदन से पहले आधिकारिक सेवा पर वर्तमान शुल्क और उपलब्धता जाँचें।',
      troubleTitle: 'जमाबंदी ऑनलाइन न मिले या पुरानी दिखे तो?',
      troubleBody: 'कुछ राजस्व गाँवों का रिकॉर्ड settlement operations, digitisation या data import में देरी के कारण उपलब्ध नहीं हो सकता। पोर्टल पर दिखाई गई अंतिम data/import तारीख नोट करें और नवीनतम जमाबंदी या इंतकाल की पुष्टि पटवारी/तहसील कार्यालय से करें। पहले किए गए अनुरोध की receipt number हो तो HimBhoomi की receipt lookup सेवा से उसकी स्थिति देखें।',
      searchIntentTitle: 'आप जमाबंदी में क्या खोज रहे हैं?',
      searchIntentIntro: 'लोग आम तौर पर हिमाचल जमाबंदी खोजते समय इनमें से किसी एक काम के लिए आते हैं। सही रास्ता इस बात पर निर्भर करता है कि आपके पास कौन-सी जानकारी है और आपको किस तरह की प्रति चाहिए।',
      searchIntentItems: [
        ['Bhulekh Himachal पर ऑनलाइन रिकॉर्ड देखना', 'जिला, तहसील और राजस्व गाँव चुनकर उपलब्ध जमाबंदी देखें। रिकॉर्ड न दिखे तो पहले गाँव के सही राजस्व नाम और उपलब्ध रिकॉर्ड वर्ष की पुष्टि करें।'],
        ['Jamabandi HP की नकल या PDF पाना', 'ऑनलाइन public view और आधिकारिक रूप से जारी नकल एक ही चीज़ नहीं हैं। आधिकारिक उपयोग के लिए HimSeva या लोकमित्र केंद्र से लागू प्रक्रिया के अनुसार प्रति लें।'],
        ['मालिक के नाम से जमाबंदी खोजना', 'पूरे राज्य में हर जमीन के लिए एक समान owner-name search उपलब्ध होने की गारंटी नहीं है। नाम के साथ राजस्व गाँव, खाता/खेवट या खसरा नंबर से पहचान की पुष्टि करें।'],
        ['पुरानी जमाबंदी या इंतकाल की स्थिति समझना', 'रिकॉर्ड वर्ष और अंतिम data/import तारीख देखें। बाद का इंतकाल या आदेश जानने के लिए संबंधित राजस्व कार्यालय से नवीनतम प्रविष्टि और मूल आदेश की पुष्टि करें।']
      ],
      faqTitle: 'अक्सर पूछे जाने वाले प्रश्न',
      faqs: [
        ['हिमाचल में जमाबंदी ऑनलाइन कैसे खोजें?', 'आधिकारिक HimBhoomi public-record सेवा खोलें और जिला, तहसील/उप-तहसील, राजस्व गाँव तथा उपलब्ध रिकॉर्ड वर्ष चुनें। सही राजस्व गाँव चुनना जरूरी है; आसपास के शहर का नाम पर्याप्त नहीं हो सकता।'],
        ['क्या Bhulekh Himachal में मालिक के नाम से हर जमीन खोज सकते हैं?', 'पूरे हिमाचल के लिए statewide owner-name search की गारंटी नहीं है। उपलब्ध विकल्प पोर्टल के workflow पर निर्भर करते हैं; गाँव और खाता/खसरा पहचान से रिकॉर्ड की पुष्टि करें।'],
        ['क्या HimLand Check सरकारी जमाबंदी जारी करता है?', 'नहीं। आधिकारिक रिकॉर्ड और जारी प्रति के लिए HimBhoomi/HimSeva सेवा का उपयोग करें। HimLand Check स्वतंत्र सहायता है; यह सरकारी रिकॉर्ड जारी नहीं करता।'],
        ['क्या ऑनलाइन जमाबंदी दृश्य प्रमाणित नकल है?', 'साधारण public view को अपने आप जारी या प्रमाणित प्रति न मानें। जहाँ आधिकारिक काम के लिए प्रति चाहिए, संबंधित HimSeva/लोकमित्र केंद्र प्रक्रिया से प्राप्त करें।'],
        ['गाँव या रिकॉर्ड वर्ष ऑनलाइन न मिले तो क्या करें?', 'कुछ गाँव settlement operations, अधूरी digitisation या data import में देरी के कारण उपलब्ध नहीं हो सकते। संबंधित पटवारी या तहसील राजस्व कार्यालय से वर्तमान रिकॉर्ड की पुष्टि करें।']
      ],
      relatedTitle: 'संबंधित गाइड और टूल',
      related: [
        ['जमाबंदी पढ़ने की चित्रयुक्त गाइड', '/blog/how-to-read-jamabandi-khewat-khatauni-khasra'],
        ['इंतकाल आवेदन की स्थिति देखें', '/land-records/himachal-mutation-intkal-status'],
        ['उपलब्ध रिकॉर्ड खोजें', '/search'],
        ['अपनी PDF की समीक्षा करें', '/check']
      ],
      disclaimer: 'HimLand Check एक स्वतंत्र निजी प्लेटफ़ॉर्म है। इसकी रिपोर्ट प्रमाणित नकल, स्वामित्व, कब्जे या कानूनी title का प्रमाण नहीं है।'
    } : {
      eyebrow: 'HIMACHAL PRADESH · JAMABANDI NAKAL',
      title: 'Check Himachal Pradesh Jamabandi Online',
      intro: 'Looking for Himachal land records or Bhulekh Himachal? Use the official HimBhoomi public-record service to find an available Jamabandi by district, tehsil, revenue village and record year. This page explains where to start, what details to keep ready and how an online view differs from an issued Nakal. Use the separate HimLand Check PDF checker only after you have a record file.',
      primary: 'Find Jamabandi',
      secondary: 'Check an existing PDF',
      note: 'HimLand Check is an independent aid, not a government record-issuing service.',
      lookupTitle: 'How to check Jamabandi on HimBhoomi',
      lookupBody: 'Open the official HimBhoomi public land-record service. Select the district, tehsil or sub-tehsil, revenue village and an available Jamabandi year to view the record. Choose the revenue village used in the land record, not just a nearby town or postal locality. Some villages may not appear online because settlement operations or digitisation are incomplete; confirm availability with the local Patwari or Tehsil Revenue Office.',
      fieldsTitle: 'What information to keep ready before searching',
      fieldsBody: 'First note the district, tehsil or sub-tehsil and exact revenue-village name. If available, keep the Khata/Khewat, Khatauni or Khasra number ready as well. Do not assume that every lookup offers a statewide owner-name search. Once you find the Nakal, compare recorded names, shares, area and land classification; use our illustrated Jamabandi guide for a detailed explanation of its fields.',
      feesTitle: 'An online view and an issued copy are different',
      feesBody: 'Under the Gazette notification dated 5 September 2025, the notified service charge for an updated Jamabandi copy through HimSeva (formerly e-District) is ₹50 per application (one Khata), while a copy obtained directly through a Lok Mitra Kendra is ₹20 per page. Confirm current charges and availability with the official service before applying.',
      troubleTitle: 'Jamabandi not appearing or looking outdated?',
      troubleBody: 'A revenue village may be missing because settlement operations, digitisation or data import are incomplete. Note the last data/import date shown by the portal and ask the Patwari or Tehsil office to confirm the latest Jamabandi or mutation entry. If you have a receipt number from an earlier request, use HimBhoomi’s receipt lookup service.',
      searchIntentTitle: 'What are you trying to find?',
      searchIntentIntro: 'People searching for Himachal Jamabandi usually want to complete one of these tasks. The right route depends on the details you have and whether you need an online view or an officially issued copy.',
      searchIntentItems: [
        ['View a record through Bhulekh Himachal', 'Select the district, tehsil and revenue village to view an available Jamabandi. If it does not appear, first confirm the exact revenue-village name and available record year.'],
        ['Get a Jamabandi HP Nakal or PDF', 'An online public view is not the same as an officially issued copy. For official use, request the copy through the applicable HimSeva or Lok Mitra Kendra process.'],
        ['Find Jamabandi by owner name', 'A single statewide owner-name search for every land parcel is not guaranteed. Confirm the identity using the revenue village and, where available, Khata/Khewat or Khasra number as well as the name.'],
        ['Check an older Jamabandi or mutation', 'Check the record year and last data/import date shown by the portal. For a later mutation or order, confirm the latest entry and obtain the underlying order from the relevant revenue office.']
      ],
      faqTitle: 'Frequently asked questions',
      faqs: [
        ['How do I check Jamabandi online in Himachal Pradesh?', 'Open the official HimBhoomi public-record service and select the district, tehsil or sub-tehsil, revenue village and an available record year. Choose the revenue village used in the land record, not just a nearby town.'],
        ['Can I search every Himachal land record by owner name?', 'A statewide owner-name search is not guaranteed. Available options depend on the portal workflow; confirm the record using its revenue village and Khata/Khasra identifiers.'],
        ['Does HimLand Check issue government Jamabandi copies?', 'No. Use HimBhoomi or HimSeva for official records and issued copies. HimLand Check is an independent aid and does not issue government records.'],
        ['Is an online Jamabandi view a certified Nakal?', 'Do not automatically treat an ordinary public view as an issued or certified copy. Where an official copy is required, obtain it through the relevant HimSeva or Lok Mitra Kendra process.'],
        ['What if my village or record year is unavailable online?', 'Some villages may be missing because settlement operations, digitisation or data import are incomplete. Confirm the current record with the local Patwari or Tehsil Revenue Office.']
      ],
      relatedTitle: 'Related guides and tools',
      related: [
        ['Illustrated guide to reading a Jamabandi', '/blog/how-to-read-jamabandi-khewat-khatauni-khasra'],
        ['Check mutation application status', '/land-records/himachal-mutation-intkal-status'],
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
      mainEntityOfPage: absoluteUrl(`/${locale}/land-records/${slug}`)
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
      <article className="jamabandi-landing pb-3">
        <section className="bg-background text-foreground">
          <div className="container max-w-6xl py-7 sm:py-10">
            <Breadcrumbs className="mb-8" trail={[
              { name: ui.home, href: '/' }, { name: copy.title, href: `/land-records/${slug}` }
            ]} />
            <div className="grid items-start gap-9 lg:grid-cols-2 lg:gap-12">
              <div className="flex flex-col items-start">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-leaf"><span className="h-0.5 w-6 rounded-full bg-amber-600" />{copy.eyebrow}</p>
                <h1 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{copy.title}</h1>
                <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground">{copy.intro}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href="https://himbhoomilmk.nic.in/viewlandrecords.aspx" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90">{copy.primary}<ArrowRight className="h-4 w-4" /></a>
                  <Link href={`/${locale}/check`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition hover:border-primary hover:bg-muted">{copy.secondary}<ArrowRight className="h-4 w-4" /></Link>
                </div>
                <p className="mt-4 flex items-start gap-2 text-xs leading-6 text-muted-foreground"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />{copy.note}</p>
              </div>
              <aside className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                <div className="border-b border-border bg-muted/50 px-5 py-4 sm:px-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.17em] text-leaf">{hi ? 'भूमि अभिलेख · हिमाचल प्रदेश' : 'LAND RECORD · HIMACHAL PRADESH'}</p>
                  <div className="mt-2 flex items-start justify-between gap-4">
                    <div><h2 className="text-xl font-semibold tracking-tight sm:text-2xl">{hi ? 'जमाबंदी के मुख्य भाग' : 'What a Jamabandi contains'}</h2><p className="mt-1 text-sm leading-6 text-muted-foreground">{hi ? 'रिकॉर्ड में अलग-अलग विवरणों की भूमिका समझें।' : 'A quick guide to the identifiers and entries found in the record.'}</p></div>
                    <FileSearch className="h-8 w-8 shrink-0 text-amber-700" strokeWidth={1.5} />
                  </div>
                </div>
                <dl className="divide-y divide-border">
                  {(hi ? [
                    ['राजस्व गाँव', 'उस गाँव की पहचान जहाँ भूमि दर्ज है'], ['जमाबंदी वर्ष', 'जिस अवधि का अधिकार अभिलेख दिखाया गया है'], ['खेवट / खाता', 'खातेदारों की जोत या खाते का संदर्भ'], ['खतौनी', 'काश्तकारों और संबंधित खातों का विवरण'], ['खसरा संख्या', 'भूमि के अलग-अलग खेत या भूखंड की पहचान'], ['कैफियत', 'टिप्पणियाँ और दर्ज आदेशों से जुड़ी प्रविष्टियाँ']
                  ] : [
                    ['Revenue village', 'Identifies the revenue estate where the land is recorded'], ['Jamabandi year', 'Shows the period covered by that record'], ['Khewat / Khata', 'Reference for the recorded holding or account'], ['Khatauni', 'Details of cultivators and their associated holdings'], ['Khasra number', 'Identifies an individual field or parcel'], ['Remarks', 'Notes and entries relating to orders or other changes']
                  ]).map(([label, description]) => <div key={label} className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-start gap-4 px-5 py-3.5 sm:gap-6 sm:px-6"><dt className="text-sm font-semibold leading-6">{label}</dt><dd className="text-sm leading-6 text-muted-foreground">{description}</dd></div>)}
                </dl>
                <p className="border-t border-border bg-muted/40 px-5 py-3 text-xs leading-5 text-muted-foreground sm:px-6">{hi ? 'यह समझाने के लिए बनाया गया उदाहरण है, किसी वास्तविक भूमि रिकॉर्ड का डेटा नहीं।' : 'Explanatory illustration only — not data from an actual land record.'}</p>
              </aside>
            </div>
            <nav aria-label={hi ? 'इस पेज पर' : 'On this page'} className="mt-8 rounded-xl border border-primary/15 bg-primary/[0.045] px-4 py-4 sm:px-5">
              <div className="mb-3 flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-leaf" />
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-leaf">{hi ? 'इस पेज पर जाएँ' : 'ON THIS PAGE'}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <a href="#himbhoomi-portal" className="inline-flex min-h-9 items-center rounded-full border border-primary/20 bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90">{hi ? 'आधिकारिक पोर्टल' : 'Official portal'}</a>
                <a href="#before-search" className="inline-flex min-h-9 items-center rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary">{hi ? 'खोज से पहले' : 'Before you search'}</a>
                <a href="#fees-and-availability" className="inline-flex min-h-9 items-center rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary">{hi ? 'शुल्क और उपलब्धता' : 'Fees & availability'}</a>
                <a href="#search-by-task" className="inline-flex min-h-9 items-center rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary">{hi ? 'काम के अनुसार खोजें' : 'Search by task'}</a>
                <a href="#faq" className="inline-flex min-h-9 items-center rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary">{hi ? 'सामान्य प्रश्न' : 'FAQs'}</a>
              </div>
            </nav>
          </div>
        </section>

        <section id="himbhoomi-portal" className="border-y border-border bg-muted/35 py-10 sm:py-12">
          <div className="container max-w-6xl space-y-5">
            <article className="rounded-xl border border-border bg-card p-5 shadow-sm sm:p-7">
              <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start">
                <div className="max-w-3xl">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-leaf"><Landmark className="h-4 w-4" />{hi ? 'आधिकारिक पोर्टल' : 'OFFICIAL PORTAL'}</p>
                  <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{copy.lookupTitle}</h2>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">{copy.lookupBody}</p>
                </div>
                <a href="https://himbhoomilmk.nic.in/viewlandrecords.aspx" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90">{hi ? 'आधिकारिक HimBhoomi खोलें' : 'Open official HimBhoomi'}<ArrowRight className="h-4 w-4" /></a>
              </div>
              <ol className="mt-6 grid gap-2 border-t border-border pt-5 sm:grid-cols-2 lg:grid-cols-4">
                {(hi ? ['जिला', 'तहसील / उप-तहसील', 'राजस्व गाँव', 'जमाबंदी वर्ष'] : ['District', 'Tehsil / Sub-tehsil', 'Revenue village', 'Jamabandi year']).map((item, index) => <li key={item} className="flex items-center gap-3 rounded-lg border border-border bg-muted/40 px-3 py-3"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{index + 1}</span><span className="text-sm font-semibold">{item}</span></li>)}
              </ol>
            </article>
            <div id="before-search" className="grid gap-4 lg:grid-cols-12">
              <article className="flex flex-col justify-between gap-5 rounded-xl border border-border bg-card p-5 lg:col-span-7 sm:p-6">
                <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-leaf">{hi ? 'खोज से पहले' : 'BEFORE YOU SEARCH'}</p><h2 className="mt-2 text-xl font-semibold">{copy.fieldsTitle}</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">{copy.fieldsBody}</p></div>
                <div className="flex flex-wrap gap-2">{(hi ? ['जिला और तहसील', 'सही राजस्व गाँव', 'खाता / खेवट / खसरा'] : ['District & tehsil', 'Exact revenue village', 'Khata / Khewat / Khasra']).map((item) => <span key={item} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 px-3 py-1.5 text-xs font-semibold"><CheckCircle2 className="h-3.5 w-3.5 text-leaf" />{item}</span>)}</div>
              </article>
              <article className="flex flex-col justify-between gap-5 rounded-xl border border-border bg-card p-5 lg:col-span-5 sm:p-6">
                <div><div className="flex items-center justify-between gap-3"><p className="text-xs font-bold uppercase tracking-[0.16em] text-leaf">{hi ? 'जमाबंदी समझें' : 'UNDERSTAND THE NAKAL'}</p><BookOpen className="h-6 w-6 text-primary" /></div><p className="mt-3 text-sm leading-7 text-muted-foreground">{hi ? 'खातेदार, हिस्से, क्षेत्रफल, भूमि वर्गीकरण और कैफियत जैसे विवरण समझने के लिए चित्रयुक्त गाइड देखें।' : 'Use the illustrated guide to understand recorded names, shares, area, land classification and remarks.'}</p></div>
                <Link href={`/${locale}/blog/how-to-read-jamabandi-khewat-khatauni-khasra`} className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">{hi ? 'चित्रयुक्त गाइड पढ़ें' : 'Read the illustrated guide'}<ArrowRight className="h-4 w-4" /></Link>
              </article>
            </div>
          </div>
        </section>

        <section id="fees-and-availability" className="container max-w-6xl py-10 sm:py-12">
          <div className="grid items-stretch gap-5 lg:grid-cols-2">
            <article className="flex flex-col justify-between gap-6 rounded-xl border border-amber-900/30 bg-amber-950 p-6 text-white sm:p-7">
              <div><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-200"><FileText className="h-4 w-4" />{hi ? 'जारी प्रति और शुल्क' : 'ISSUED COPY & FEES'}</p><h2 className="mt-3 text-2xl font-semibold text-white">{copy.feesTitle}</h2><p className="mt-3 text-sm leading-7 text-amber-50">{copy.feesBody}</p></div>
              <div>
                <div className="grid gap-2 sm:grid-cols-2">
                  <div className="rounded-lg border border-white/20 bg-white/10 p-4"><p className="text-xs font-bold uppercase tracking-wide text-amber-200">HimSeva (e-District)</p><p className="mt-1 text-2xl font-semibold text-white">₹50</p><p className="text-xs leading-5 text-amber-100">{hi ? 'प्रति आवेदन (एक खाता)' : 'per application (one Khata)'}</p></div>
                  <div className="rounded-lg border border-white/20 bg-white/10 p-4"><p className="text-xs font-bold uppercase tracking-wide text-amber-200">{hi ? 'लोक मित्र केंद्र' : 'Lok Mitra Kendra'}</p><p className="mt-1 text-2xl font-semibold text-white">₹20</p><p className="text-xs leading-5 text-amber-100">{hi ? 'प्रति पृष्ठ' : 'per page'}</p></div>
                </div>
                <a href="https://rajpatrahimachal.nic.in/OPENFILE1.aspx?ID=124%2FGAZETTE%2F2025-09%2F09%2F2025+&etype=SPECIAL" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amber-200 underline underline-offset-4 hover:text-white">{hi ? 'राजपत्र अधिसूचना देखें' : 'Read the Gazette notification'}<ArrowRight className="h-4 w-4" /></a>
              </div>
            </article>
            <article className="flex flex-col justify-between gap-5 rounded-xl border border-border bg-card p-6 sm:p-7">
              <div><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-leaf"><ShieldCheck className="h-4 w-4" />{hi ? 'उपलब्धता और सीमाएँ' : 'AVAILABILITY & LIMITATIONS'}</p><h2 className="mt-3 text-2xl font-semibold">{copy.troubleTitle}</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">{copy.troubleBody}</p></div>
              <div className="flex items-start gap-2 rounded-md border border-[#e5d4b3] bg-[#f4ead5] p-4 text-[#654b26]">
                <Gavel className="mt-0.5 h-5 w-5 shrink-0 text-[#795515]" aria-hidden="true" />
                <p className="text-sm leading-5">{copy.disclaimer}</p>
              </div>
            </article>
          </div>
        </section>

        <section id="search-by-task" className="bg-muted/35 py-10 sm:py-12">
          <div className="container max-w-6xl">
            <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-leaf">{hi ? 'खोज का उद्देश्य' : 'SEARCH BY TASK'}</p><h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{copy.searchIntentTitle}</h2><p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">{copy.searchIntentIntro}</p></div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {copy.searchIntentItems.map(([title, body], index) => {
                const TaskIcon = [SearchIcon, FileText, ShieldCheck, ScanText][index];
                return <article key={title} className="flex h-full items-start gap-4 rounded-xl border border-border bg-card p-4 sm:p-5"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><TaskIcon className="h-5 w-5" /></span><div className="min-w-0"><h3 className="font-semibold leading-snug">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p></div></article>;
              })}
            </div>
          </div>
        </section>

        <section id="faq" className="container max-w-6xl py-10 sm:py-12">
          <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-leaf">{hi ? 'सहायता' : 'HELP & CLARITY'}</p><h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{copy.faqTitle}</h2></div>
          <div className="mt-6 max-w-4xl divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
            {copy.faqs.map(([question, answer], index) => <details key={question} className="group px-5 sm:px-6" open={index === 0}><summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold marker:content-none [&::-webkit-details-marker]:hidden"><span>{question}</span><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground transition group-open:rotate-180"><ChevronDown className="h-4 w-4" /></span></summary><p className="max-w-3xl pb-5 pr-8 text-sm leading-7 text-muted-foreground">{answer}</p></details>)}
          </div>
        </section>

        <section id="related-tools" className="container max-w-6xl pb-4 sm:pb-5">
          <div className="border-t border-border pt-5"><h2 className="text-xl font-semibold">{copy.relatedTitle}</h2>
            <nav aria-label={hi ? 'संबंधित पेज' : 'Related pages'} className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {copy.related.map(([label, href]) => <Link key={href} href={`/${locale}${href}`} className="group flex min-h-12 items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium transition hover:border-primary/40 hover:bg-muted/50"><span className="leading-5">{label}</span><ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary" /></Link>)}
            </nav>
          </div>
        </section>
        <JsonLd data={article} />
        <JsonLd data={faqSchema} />
      </article>
    );
  }

  if (slug === 'himachal-mutation-intkal-status') {
    return (
      <article className="container max-w-6xl py-7 sm:py-10">
        <Breadcrumbs className="mb-6" trail={[{ name: ui.home, href: '/' }, { name: page.h1, href: '/land-records/' + slug }]} />
        <header id="top" className="border-b border-border pb-8 sm:pb-10">
          <div className="flex flex-wrap items-center gap-3">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-leaf"><Landmark className="h-4 w-4" />{ui.eyebrow}</p>
            {page.lastUpdated && <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground"><FileText className="h-3.5 w-3.5" />{page.lastUpdated}</span>}
          </div>
          <h1 className="mt-4 max-w-4xl text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">{page.h1}</h1>
          <p className="mt-5 max-w-4xl text-base leading-8 text-muted-foreground sm:text-lg">{page.answer}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="https://ehimbhoomi.nic.in/OMR/frmOnlineMutReq.aspx" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-90">{hi ? 'आधिकारिक MEGH पर स्थिति देखें' : 'Check status on the official MEGH portal'}<ArrowRight className="h-4 w-4" /></a>
            <Link href={'/' + locale + page.cta.href} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border bg-card px-5 py-3 text-sm font-semibold transition hover:border-primary/40 hover:bg-muted">{page.cta.label}<ArrowRight className="h-4 w-4" /></Link>
          </div>
          <nav aria-label={hi ? 'इस पेज पर' : 'On this page'} className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-5">
            <span className="text-xs font-bold uppercase tracking-wider text-leaf">{hi ? 'इस पेज पर' : 'On this page'}</span>
            <a href="#how-to-check" className="text-sm font-semibold text-foreground/80 hover:text-primary">{hi ? 'स्थिति कैसे देखें' : 'How to check'}</a>
            <a href="#megh-categories" className="text-sm font-semibold text-foreground/80 hover:text-primary">{hi ? 'MEGH श्रेणियाँ' : 'MEGH categories'}</a>
            <a href="#follow-up" className="text-sm font-semibold text-foreground/80 hover:text-primary">{hi ? 'Follow-up' : 'Follow-up'}</a>
            <a href="#troubleshooting" className="text-sm font-semibold text-foreground/80 hover:text-primary">{hi ? 'समस्या समाधान' : 'Troubleshooting'}</a>
            <a href="#escalation" className="text-sm font-semibold text-foreground/80 hover:text-primary">{hi ? 'किससे संपर्क करें' : 'Whom to contact'}</a>
            <a href="#faq" className="text-sm font-semibold text-foreground/80 hover:text-primary">FAQ</a>
          </nav>
        </header>

        <section id="how-to-check" className="scroll-mt-24 py-8 sm:py-10">
          <div className="grid items-stretch gap-5 lg:grid-cols-12">
            <article className="overflow-hidden rounded-xl border border-border bg-card shadow-sm lg:col-span-7">
              <div className="flex items-center justify-between gap-4 border-b border-border bg-muted/40 px-5 py-4 sm:px-6">
                <div><p className="text-xs font-bold uppercase tracking-[0.15em] text-leaf">{hi ? 'चरण-दर-चरण' : 'STEP-BY-STEP LOOKUP'}</p><h2 className="mt-1 text-xl font-semibold sm:text-2xl">{hi ? 'ऑनलाइन इंतकाल स्थिति कैसे देखें' : 'How to check mutation status online'}</h2></div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><FileSearch className="h-5 w-5" /></span>
              </div>
              <ol className="divide-y divide-border">
                {page.steps.map((step, index) => <li key={step} className="flex items-start gap-3 px-5 py-4 sm:px-6"><span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold tabular-nums text-primary-foreground">{index + 1}</span><p className="text-sm leading-7 text-foreground/90">{step}</p></li>)}
              </ol>
            </article>
            <article className="rounded-xl border border-[#d8c49a] bg-[#fbf7ed] p-5 text-[#3d3020] sm:p-6 lg:col-span-5">
              <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eadfc8] text-[#694d20]"><ShieldCheck className="h-5 w-5" /></span><h2 className="text-xl font-semibold sm:text-2xl">{ui.checks}</h2></div>
              <ul className="mt-5 space-y-3">
                {page.checks.map((check) => <li key={check} className="flex items-start gap-2.5 text-sm leading-6"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#47704c]" /><span>{check}</span></li>)}
              </ul>
            </article>
          </div>
        </section>

        {page.statusRows?.length ? <section id="megh-categories" className="scroll-mt-24 border-y border-border bg-muted/25 py-8 sm:py-10">
          <div className="rounded-xl border border-border bg-card p-5 shadow-sm sm:p-7">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-leaf">{hi ? 'स्थिति संदर्भ' : 'STATUS REFERENCE'}</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{hi ? 'MEGH डैशबोर्ड की आवेदन श्रेणियाँ' : 'MEGH dashboard request categories'}</h2>
            {page.statusNote && <p className="mt-3 max-w-4xl text-sm leading-7 text-muted-foreground">{page.statusNote}</p>}
            <div className="mt-5 overflow-x-auto rounded-lg border border-border">
              <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                <thead className="bg-muted/70"><tr><th className="w-[28%] px-4 py-3 font-semibold">{hi ? 'स्थिति / चरण' : 'Status / stage'}</th><th className="px-4 py-3 font-semibold">{hi ? 'संभावित अर्थ' : 'Possible meaning'}</th></tr></thead>
                <tbody>{page.statusRows.map((item) => <tr key={item.label} className="border-t border-border align-top"><th scope="row" className="px-4 py-3 font-semibold text-foreground">{item.label}</th><td className="px-4 py-3 leading-6 text-muted-foreground">{item.meaning}</td></tr>)}</tbody>
              </table>
            </div>
          </div>
        </section> : null}

        {page.timeline && <section id="follow-up" className="scroll-mt-24 py-8 sm:py-10">
          <div className="grid gap-5 rounded-xl border border-[#d8c49a] bg-[#fbf7ed] p-5 text-[#3d3020] sm:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(230px,0.7fr)] lg:items-center">
            <div><p className="text-xs font-bold uppercase tracking-[0.15em] text-[#795515]">{hi ? 'लंबित आवेदन' : 'PENDING REQUESTS'}</p><h2 className="mt-2 text-2xl font-semibold">{hi ? 'लंबित आवेदन पर कब follow-up करें?' : 'When should you follow up on a pending request?'}</h2><p className="mt-3 text-sm leading-7">{page.timeline}</p></div>
            <div className="rounded-lg border border-[#d8c49a] bg-white/70 p-4">
              <p className="text-sm font-semibold">{hi ? 'कार्यालय से ये प्रश्न पूछें' : 'Ask the office these questions'}</p>
              <ol className="mt-3 space-y-2 text-sm leading-6">
                {(hi ? ['क्या आवेदन इंतकाल रजिस्टर में दर्ज है?', 'क्या नोटिस या तामील लंबित है?', 'क्या कोई आपत्ति प्राप्त हुई है?', 'क्या मौके की जाँच या सुनवाई तय है?', 'अगला आदेश किस अधिकारी को देना है?'] : ['Has the application been entered in the mutation register?', 'Is any notice or service pending?', 'Has an objection been received?', 'Is a field visit or hearing scheduled?', 'Which officer must pass the next order?']).map((item, index) => <li key={item} className="flex gap-2"><span className="font-bold tabular-nums text-[#795515]">{index + 1}.</span><span>{item}</span></li>)}
              </ol>
            </div>
          </div>
        </section>}

        {page.troubleshooting?.length ? <section id="troubleshooting" className="scroll-mt-24 py-8 sm:py-10">
          <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.15em] text-leaf">{hi ? 'सामान्य स्थितियाँ' : 'COMMON SITUATIONS'}</p><h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{hi ? 'लंबित, अस्वीकृत या अपडेट न हुए इंतकाल में क्या करें' : 'What to do about a pending, rejected or unupdated mutation'}</h2></div>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {page.troubleshooting.map((item, index) => <article key={item.title} className="rounded-xl border border-border bg-card p-5 transition hover:border-primary/30"><div className="flex items-start gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-primary">{index === 0 ? <FileSearch className="h-4 w-4" /> : index === 1 ? <Gavel className="h-4 w-4" /> : index === 2 ? <FileText className="h-4 w-4" /> : index === 3 ? <ShieldCheck className="h-4 w-4" /> : <SearchIcon className="h-4 w-4" />}</span><div><h3 className="font-semibold leading-6">{item.title}</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">{item.body}</p></div></div></article>)}
          </div>
        </section> : null}

        {page.escalation?.length ? <section id="escalation" className="scroll-mt-24 border-y border-border bg-muted/25 py-8 sm:py-10">
          <div className="rounded-xl border border-border bg-card p-5 sm:p-7">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-leaf">{hi ? 'संपर्क मार्ग' : 'ESCALATION PATH'}</p><h2 className="mt-2 text-2xl font-semibold sm:text-3xl">{hi ? 'अटके हुए इंतकाल के लिए किससे संपर्क करें' : 'Whom to contact about a stuck mutation'}</h2>
            <ol className="mt-5 grid gap-3 sm:grid-cols-2">
              {page.escalation.map((item, index) => <li key={item} className="flex items-start gap-3 rounded-lg border border-border bg-muted/30 p-4"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{index + 1}</span><span className="text-sm leading-7 text-foreground/90">{item}</span></li>)}
            </ol>
          </div>
        </section> : null}

        <section id="official-sources" className="scroll-mt-24 py-8 sm:py-10">
          <div className="grid gap-5 lg:grid-cols-2">
            <article className="rounded-xl border border-border bg-card p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-leaf">{hi ? 'आवेदक और पक्षकार' : 'AUDIENCE'}</p><h2 className="mt-2 text-xl font-semibold sm:text-2xl">{ui.audience}</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">{page.audience}</p>
            </article>
            <article className="rounded-xl border border-border bg-card p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-leaf">{hi ? 'तैयारी' : 'PREPARATION'}</p><h2 className="mt-2 text-xl font-semibold sm:text-2xl">{hi ? 'जाँच से पहले ये विवरण तैयार रखें' : 'Keep these details ready before checking'}</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">{page.localGuide.body}</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">{page.localGuide.checks.map((item) => <li key={item} className="flex items-start gap-2 text-sm leading-6"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-leaf" /><span>{item}</span></li>)}</ul>
            </article>
          </div>
          <article className="mt-5 rounded-xl border border-border bg-muted/35 p-5 sm:p-6">
            <h2 className="text-xl font-semibold sm:text-2xl">{hi ? 'आधिकारिक स्रोत और अंतिम पुष्टि' : 'Official sources and final verification'}</h2>
            <p className="mt-3 max-w-4xl text-sm leading-7 text-muted-foreground">{hi ? 'यह मार्गदर्शिका सरकारी रिकॉर्ड का विकल्प नहीं है। नीचे दिए आधिकारिक स्रोतों से वर्तमान प्रविष्टि, पोर्टल की उपलब्धता और लागू प्रक्रिया की स्वतंत्र पुष्टि करें।' : 'This guide is not a government record. Use the official sources below to independently confirm the current entry, portal availability and applicable process.'}</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {officialSources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm font-semibold transition hover:border-primary/40 hover:bg-muted"><span>{source.label}</span><ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" /></a></li>)}
            </ul>
          </article>
        </section>

        <section id="faq" className="scroll-mt-24 py-8 sm:py-10">
          <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.15em] text-leaf">{hi ? 'सहायता और स्पष्टता' : 'HELP & CLARITY'}</p><h2 className="mt-2 text-2xl font-semibold sm:text-3xl">{ui.faq}</h2></div>
          <div className="mt-5 max-w-4xl divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
            {page.faq.map((item, index) => <details key={item.question} className="group px-5 sm:px-6" open={index === 0}><summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold marker:content-none [&::-webkit-details-marker]:hidden"><span>{item.question}</span><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground transition group-open:rotate-180"><ChevronDown className="h-4 w-4" /></span></summary><p className="max-w-3xl pb-5 pr-8 text-sm leading-7 text-muted-foreground">{item.answer}</p></details>)}
          </div>
        </section>

        <section id="continue-verification" className="scroll-mt-24 pb-4 sm:pb-6">
          <div className="border-t border-border pt-6"><h2 className="text-xl font-semibold sm:text-2xl">{ui.related}</h2>
            <nav aria-label={hi ? 'संबंधित पेज' : 'Related pages'} className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {page.related.map((link, index) => <Link key={link.href} href={'/' + locale + link.href} className="group flex min-h-28 flex-col justify-between gap-4 rounded-xl border border-border bg-card p-4 transition hover:border-primary/40 hover:bg-muted/40"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">{index === 0 ? <BookOpen className="h-4 w-4" /> : index === 1 ? <FileText className="h-4 w-4" /> : index === 2 ? <Landmark className="h-4 w-4" /> : <ScanText className="h-4 w-4" />}</span><span className="flex items-center justify-between gap-2 text-sm font-semibold"><span>{link.label}</span><ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:translate-x-1" /></span></Link>)}
            </nav>
          </div>
        </section>
        <p className="border-t border-border py-5 text-sm leading-7 text-muted-foreground">{ui.disclaimer}</p>
        <JsonLd data={[faq, howTo]} />
      </article>
    );
  }

  return (
    <article className={section118 ? "section118-page mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8" : "container max-w-5xl py-8 sm:py-12"}>
      <Breadcrumbs
        className="mb-8"
        trail={[
          { name: ui.home, href: '/' },
          { name: page.h1, href: `/land-records/${slug}` },
        ]}
      />

      <header className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-leaf">{ui.eyebrow}</p>
        <h1 className="mt-3 text-4xl leading-tight sm:text-5xl">{page.h1}</h1>
        {page.lastUpdated && <p className="mt-2 text-xs font-medium text-muted-foreground">{page.lastUpdated}</p>}
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{page.answer}</p>
        {slug === 'himachal-mutation-intkal-status' && <a href="https://ehimbhoomi.nic.in/OMR/frmOnlineMutReq.aspx" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground shadow-sm transition hover:opacity-90">{hi ? 'आधिकारिक MEGH इंतकाल स्टेटस देखें' : 'Check status on the official MEGH portal'} <span aria-hidden="true">↗</span></a>}
        <div className={section118 ? "mt-7 flex flex-wrap items-start gap-2.5" : "mt-7 flex flex-wrap gap-3"}>
          {section118 ? (
            <>
              <a href="#section118-documents" className="s118-cta inline-flex items-center justify-center gap-2 rounded-md bg-[#2b102d] font-semibold text-white shadow-sm transition hover:bg-[#463049]">
                {hi ? 'प्लॉट रिकॉर्ड जाँचें' : 'Check the plot record'} <ArrowRight className="h-4 w-4" />
              </a>
              {page.related.slice(0, 1).map((link) => (
                <Link key={link.href} href={`/${locale}${link.href}`} className="s118-cta inline-flex items-center justify-center border border-border bg-white font-semibold text-[#2b102d] transition hover:border-[#2b102d] hover:bg-[#f8fafb]">
                  {hi ? 'धारा 118 का कानून, अपवाद और आवेदन प्रक्रिया' : 'Section 118 law, exceptions and application process'}
                </Link>
              ))}
            </>
          ) : (
            <>
              <Link href={`/${locale}${page.cta.href}`} className="rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground shadow-sm transition hover:opacity-90">
                {page.cta.label} →
              </Link>
              {page.related.slice(0, 1).map((link) => (
                <Link key={link.href} href={`/${locale}${link.href}`} className="rounded-full border border-border bg-card px-5 py-3 font-semibold transition hover:bg-muted">
                  {link.label}
                </Link>
              ))}
            </>
          )}
        </div>
      </header>

      {section118 && (
        <nav aria-label={hi ? 'इस पेज पर' : 'On this page'} className="section118-jumps mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-border py-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#7d5808]">{hi ? 'इस पेज पर' : 'ON THIS PAGE'}</span>
          <a href="#section118-documents">{hi ? 'दस्तावेज़' : 'Documents to collect'}</a>
          <a href="#section118-permission">{hi ? 'अनुमति आदेश' : 'Permission-order review'}</a>
          <a href="#section118-red-flags">{hi ? 'जोखिम संकेत' : 'Red flags'}</a>
          <a href="#section118-route">{hi ? 'पाँच जाँच' : 'Five checks'}</a>
          <a href="#official-sources">{hi ? 'आधिकारिक स्रोत' : 'Official sources'}</a>
          <a href="#faq">{hi ? 'FAQ' : 'FAQ'}</a>
        </nav>
      )}
      {section118 && (
        <div className="section118-content">
          <section id="section118-documents" aria-labelledby="section118-documents-title" className="s118-documents">
            <div className="s118-section-heading">
              <span className="s118-kicker">{hi ? 'दस्तावेज़ जाँच' : 'DOCUMENT CHECKLIST'}</span>
              <h2 id="section118-documents-title">{hi ? 'सत्यापन के लिए कौन-से दस्तावेज़ लें?' : 'Documents to collect for verification'}</h2>
              <p>{hi ? 'हर दस्तावेज़ को उसी प्लॉट और प्रस्तावित सौदे से जोड़कर देखें। ऑनलाइन दृश्य को आवश्यक होने पर जारी या प्रमाणित प्रति का विकल्प न मानें।' : 'Review each document against the same parcel and proposed transaction. Do not treat an ordinary online view as a substitute for an issued or certified copy where one is required.'}</p>
            </div>
            <div className="s118-document-grid">
              {section118Documents.map((item, index) => {
                const icons = ['badge', 'gavel', 'map', 'fact_check', 'description'];
                return <article key={item.title} className="s118-document-card">
                  <span className="s118-icon s118-icon-plum" aria-hidden="true">{icons[index] ?? 'description'}</span>
                  <div><h3>{item.title}</h3><p>{item.purpose}</p></div>
                </article>;
              })}
            </div>
          </section>

          <section id="section118-permission" aria-labelledby="section118-permission-title" className="s118-permission">
            <div className="s118-permission-heading">
              <div><span className="s118-kicker">{hi ? 'आदेश की पुष्टि' : 'PERMISSION-ORDER REVIEW'}</span>
              <h2 id="section118-permission-title">{hi ? 'मौजूदा धारा 118 अनुमति आदेश में क्या जाँचें?' : 'What to check in an existing Section 118 permission order'}</h2>
              <p>{hi ? 'यह सूची आदेश की जाँच के लिए है, आवेदन प्रक्रिया का विकल्प नहीं।' : 'This checklist is for reviewing an order that has already been issued; it is not an application guide.'}</p></div>
              <span className="s118-icon s118-icon-green" aria-hidden="true">task_alt</span>
            </div>
            <dl className="s118-permission-list">
              {section118PermissionChecks.map((item, index) => {
                const labels = hi ? ['पक्षकार', 'पार्सल', 'उद्देश्य', 'शर्तें', 'वर्तमान प्रभाव'] : ['Parties', 'Parcel', 'Purpose', 'Conditions', 'Current effect'];
                return <div key={item}><dt><span className="s118-icon" aria-hidden="true">check_circle</span>{labels[index] ?? ''}</dt><dd>{item}</dd></div>;
              })}
            </dl>
          </section>

          <section id="section118-red-flags" className="s118-redflags">
            <div className="s118-section-heading"><span className="s118-kicker">{hi ? 'लेन-देन से पहले सावधानी' : 'BEFORE YOU COMMIT'}</span>
              <h2>{hi ? 'अग्रिम राशि देने से पहले इन जोखिम संकेतों पर ध्यान दें' : 'Red flags to resolve before paying an advance'}</h2></div>
            <div className="s118-redflag-grid">
              {section118RedFlags.map((item, index) => <article key={item.title}>
                <span className={`s118-icon ${index < 3 ? 's118-icon-error' : 's118-icon-ochre'}`} aria-hidden="true">{['warning','person_alert','wrong_location','edit_note','schedule','help'][index] ?? 'warning'}</span>
                <h3>{item.title}</h3><p>{item.detail}</p>
              </article>)}
            </div>
          </section>
        </div>
      )}
      {section118 ? (
        <section className="s118-five-checks" aria-labelledby="section118-route">
          <div className="s118-five-main"><div className="s118-five-heading"><span className="s118-kicker">{hi ? 'निर्णय से पहले' : 'BEFORE YOU COMMIT'}</span><h2 id="section118-route">{hi ? 'सौदे को आगे बढ़ाने से पहले पाँच चरण' : 'Five checks before the transaction moves forward'}</h2></div>
            <ol>{page.steps.map((step, index) => <li key={step}><span>{index + 1}</span><p>{step}</p></li>)}</ol>
          </div>
          <aside className="s118-minimum"><h2>{hi ? 'अग्रिम राशि देने से पहले न्यूनतम पुष्टि' : 'Minimum confirmation before paying an advance'}</h2>
            <ul>{page.checks.map((check) => <li key={check}><span className="s118-icon" aria-hidden="true">check_circle</span><span>{check}</span></li>)}</ul>
          </aside>
        </section>
      ) : (
      <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-2xl border border-border bg-card p-6 sm:p-8" aria-labelledby="steps">
          <h2 id="steps" className="text-2xl sm:text-3xl">{slug === 'himachal-mutation-intkal-status' ? (hi ? 'ऑनलाइन इंतकाल स्टेटस कैसे देखें' : 'How to check mutation status online') : ui.steps}</h2>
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
      )}

      {page.statusRows?.length ? (
        <section className="mt-12" aria-labelledby="status-meanings">
          <h2 id="status-meanings" className="text-2xl sm:text-3xl">{hi ? 'MEGH डैशबोर्ड की आवेदन श्रेणियाँ' : 'MEGH dashboard request categories'}</h2>
          {page.statusNote && <p className="mt-3 max-w-4xl text-sm leading-7 text-muted-foreground">{page.statusNote}</p>}
          <div className="mt-5 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead className="bg-muted/60"><tr><th className="px-4 py-3 font-semibold">{hi ? 'स्थिति / चरण' : 'Status / stage'}</th><th className="px-4 py-3 font-semibold">{hi ? 'संभावित अर्थ' : 'Possible meaning'}</th></tr></thead>
              <tbody>{page.statusRows.map((item) => <tr key={item.label} className="border-t border-border align-top"><th scope="row" className="px-4 py-3 font-semibold">{item.label}</th><td className="px-4 py-3 leading-6 text-muted-foreground">{item.meaning}</td></tr>)}</tbody>
            </table>
          </div>
        </section>
      ) : null}
      {page.timeline && <section className="mt-12 rounded-xl border border-border bg-muted/35 p-6"><h2 className="text-2xl font-semibold">{hi ? 'लंबित आवेदन पर कब अनुवर्ती कार्रवाई करें?' : 'When should you follow up on a pending request?'}</h2><p className="mt-3 leading-7 text-muted-foreground">{page.timeline}</p></section>}
      {page.troubleshooting?.length ? <section className="mt-12"><h2 className="text-2xl sm:text-3xl">{hi ? 'लंबित, अस्वीकृत या अपडेट न हुए इंतकाल में क्या करें' : 'What to do about a pending, rejected or unupdated mutation'}</h2><div className="mt-5 grid gap-3 md:grid-cols-2">{page.troubleshooting.map((item) => <article key={item.title} className="rounded-xl border border-border bg-card p-5"><h3 className="font-semibold">{item.title}</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">{item.body}</p></article>)}</div></section> : null}
      {page.escalation?.length ? <section className="mt-12 rounded-xl border border-border bg-card p-6"><h2 className="text-2xl font-semibold">{hi ? 'अटका हुआ इंतकाल: किससे संपर्क करें' : 'Whom to contact about a stuck mutation'}</h2><ol className="mt-4 space-y-3">{page.escalation.map((item, index) => <li key={item} className="flex gap-3 text-sm leading-7"><span className="font-semibold text-primary">{index + 1}.</span><span>{item}</span></li>)}</ol></section> : null}
      {!section118 && (
      <section className="mt-12 max-w-3xl" aria-labelledby="for-who">
        <h2 id="for-who" className="text-2xl sm:text-3xl">{ui.audience}</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">{page.audience}</p>
      </section>


      )}

      {!section118 && (
      <section className="mt-12 rounded-2xl border border-primary/20 bg-primary/5 p-6 sm:p-8" aria-labelledby="local-checks">
        <h2 id="local-checks" className="text-2xl sm:text-3xl">{page.localGuide.title}</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{page.localGuide.body}</p>
        <ul className="mt-5 grid gap-3 text-muted-foreground sm:grid-cols-2">
          {page.localGuide.checks.map((check) => (
            <li key={check} className="flex gap-3 leading-relaxed"><span className="text-primary">✓</span><span>{check}</span></li>
          ))}
        </ul>
      </section>
      )}

      <section className={section118 ? "s118-official mt-12 rounded-lg border border-border bg-muted/40 p-6 sm:p-8" : "mt-12 rounded-2xl border border-border bg-muted/40 p-6 sm:p-8"} aria-labelledby="official-sources">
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

      <section className={section118 ? "s118-faq mt-12 max-w-4xl" : "mt-12 max-w-3xl"} aria-labelledby="faq">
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

      <section className={section118 ? "s118-related mt-12 rounded-lg border border-border bg-card p-6 sm:p-8" : "mt-12 rounded-2xl border border-border bg-card p-6 sm:p-8"} aria-labelledby="related">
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
