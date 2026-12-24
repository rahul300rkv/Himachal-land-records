import { Link } from '@/i18n/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PlotMapLookup } from '@/components/map/PlotMapLookup';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { RelatedTools } from '@/components/seo/RelatedTools';
import { JsonLd } from '@/components/seo/JsonLd';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };

const faqTopics = ['plotNumber', 'openReport', 'missingReport', 'ownership', 'boundary', 'subdivision', 'section118map', 'demarcation'] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: 'MapExplorer' });
  return pageMetadata({ locale, path: '/map', title: t('metaTitle'), description: t('metaDescription') });
}

export default async function MapPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations('MapExplorer');
  const faqItems = faqTopics.map((topic) => ({
    '@type': 'Question',
    name: t(`faq.${topic}.question`),
    acceptedAnswer: {
      '@type': 'Answer',
      text: t(`faq.${topic}.answer`),
    },
  }));
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems,
  };
  return (
    <article data-page="map" className="container map-page max-w-7xl pt-6 pb-0 sm:pt-10 sm:pb-0">
      <Breadcrumbs current="map" className="mb-6" />
      <header className="map-hero" aria-labelledby="map-page-title">
        <div className="map-hero-copy">
          <p className="map-eyebrow">{t('eyebrow')}</p>
          <h1 id="map-page-title" className="map-page-title">{t('title')}</h1>
          <p className="map-lede">{locale === 'hi' ? 'हिमाचल प्रदेश के उपलब्ध राजस्व गाँवों में खसरा नंबर के अनुसार भू-नक्शा देखें। अपनी जमाबंदी में दर्ज स्थान चुनें और पूरा खसरा नंबर दर्ज करें।' : 'Find a mapped plot by its Khasra number in available revenue villages across Himachal Pradesh. Match the location in your Jamabandi, then enter the complete plot number.'}</p>
        </div>
        <div className="map-steps" aria-label={locale === 'hi' ? 'नक्शा देखने के चरण' : 'Steps to view a plot'}>
          <div className="map-step-card"><span className="map-step-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z"/><circle cx="12" cy="10" r="2.3"/></svg></span><span className="map-step-number">01</span><h2>{locale === 'hi' ? 'स्थान चुनें' : 'Choose location'}</h2><p>{locale === 'hi' ? 'जिला, तहसील या उप-तहसील और राजस्व गाँव चुनें।' : 'Select the district, tehsil or sub-tehsil, and revenue village.'}</p></div>
          <div className="map-step-card"><span className="map-step-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z"/><path d="M4 6h13M8 10h8M8 14h5"/></svg></span><span className="map-step-number">02</span><h2>{locale === 'hi' ? 'खसरा नंबर दर्ज करें' : 'Enter Khasra number'}</h2><p>{locale === 'hi' ? '128/2 जैसे उप-विभाजन सहित पूरा नंबर दर्ज करें।' : 'Enter the full number, including subdivisions such as 128/2.'}</p></div>
          <div className="map-step-card"><span className="map-step-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m3 7 6-3 6 3 6-3v13l-6 3-6-3-6 3V7Z"/><path d="M9 4v13M15 7v13"/></svg></span><span className="map-step-number">03</span><h2>{locale === 'hi' ? 'नक्शा देखें' : 'View the map'}</h2><p>{locale === 'hi' ? 'उपलब्ध प्लॉट डेटा देखें या आधिकारिक प्लॉट रिपोर्ट खोलें।' : 'View available parcel data or open the official plot report.'}</p></div>
        </div>
        <aside className="map-notice" role="note"><span className="map-notice-mark" aria-hidden="true">i</span><p>{locale === 'hi' ? 'नक्शे की उपलब्धता गाँव के अनुसार अलग हो सकती है। भू-नक्शा स्थान देखने का संदर्भ है; यह स्वामित्व साबित नहीं करता और न ही कानूनी रूप से तय सीमा स्थापित करता है।' : 'Map coverage varies by village. BhuNaksha is a location reference; it does not prove ownership or establish a legally settled boundary.'}</p></aside>
        <p className="map-independence">{locale === 'hi' ? 'HimLand Check एक स्वतंत्र प्लेटफ़ॉर्म है, सरकारी वेबसाइट नहीं।' : 'HimLand Check is an independent platform, not a government website.'}</p>
      </header>
      <section className="map-workspace" aria-label={t('title')}>
        <PlotMapLookup />
      </section>
      <section aria-labelledby="map-district-examples" className="map-support-section map-example-section mt-8 rounded-2xl border bg-muted/25 p-5 sm:p-7">
        <h2 id="map-district-examples" className="text-2xl sm:text-3xl">{locale === 'hi' ? 'कांगड़ा में खसरा नक्शा कैसे खोजें?' : 'Khasra map example: Kangra district'}</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">{locale === 'hi' ? 'नीचे दिया गया उदाहरण दिखाता है कि अपनी जमाबंदी में दर्ज स्थान का मिलान भू-नक्शा चयन से कैसे करें।' : 'Use this example to see how the location details in your Jamabandi should match the BhuNaksha selectors.'}</p>
        <div className="mt-4 overflow-hidden rounded-xl border bg-card shadow-sm">
          <div className="flex items-center gap-3 border-b bg-primary/5 px-4 py-3">
            <span aria-hidden="true" className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
            </span>
            <div>
              <p className="text-sm font-semibold">{locale === 'hi' ? 'जमाबंदी में दर्ज स्थान' : 'Location recorded in the Jamabandi'}</p>
              <p className="text-xs text-muted-foreground">{locale === 'hi' ? 'उदाहरण: पालमपुर, कांगड़ा' : 'Example: Palampur, Kangra'}</p>
            </div>
          </div>
          <div className="grid gap-3 p-4 sm:grid-cols-[1fr_auto_1fr_auto_1.2fr] sm:items-center">
            <div className="rounded-lg border bg-muted/30 px-3 py-3">
              <p className="text-xs font-medium text-muted-foreground">{locale === 'hi' ? 'जिला' : 'District'}</p>
              <p className="mt-1 font-semibold">{locale === 'hi' ? 'कांगड़ा' : 'Kangra'}</p>
            </div>
            <span aria-hidden="true" className="hidden text-muted-foreground sm:block">→</span>
            <div className="rounded-lg border bg-muted/30 px-3 py-3">
              <p className="text-xs font-medium text-muted-foreground">{locale === 'hi' ? 'तहसील' : 'Tehsil'}</p>
              <p className="mt-1 font-semibold">{locale === 'hi' ? 'पालमपुर' : 'Palampur'}</p>
            </div>
            <span aria-hidden="true" className="hidden text-muted-foreground sm:block">→</span>
            <div className="rounded-lg border border-primary/25 bg-primary/5 px-3 py-3">
              <p className="text-xs font-medium text-muted-foreground">{locale === 'hi' ? 'राजस्व गाँव' : 'Revenue village'}</p>
              <p className="mt-1 font-semibold">{locale === 'hi' ? 'अपनी जमाबंदी में दर्ज गाँव' : 'Village named in your record'}</p>
            </div>
          </div>
          <div className="mx-4 mb-4 flex flex-wrap items-center gap-2 rounded-lg border border-primary/15 bg-primary/5 px-3 py-3">
            <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-md bg-primary/10 text-primary">
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16v16H4z" /><path d="M8 8h8M8 12h5M8 16h3" /></svg>
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-muted-foreground">{locale === 'hi' ? 'पूरा खसरा नंबर दर्ज करें' : 'Enter the complete Khasra number'}</p>
              <p className="font-semibold tracking-wide">128/2</p>
            </div>
            <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">{locale === 'hi' ? 'उप-विभाजन सहित' : 'Including subdivision'}</span>
          </div>
        </div>
        <aside role="note" className="mt-4 rounded-xl border border-notice-border bg-notice px-4 py-3 text-sm leading-6 text-notice-foreground">
          <p className="font-semibold">{locale === 'hi' ? 'महत्वपूर्ण' : 'Important'}</p>
          <p className="mt-1">{locale === 'hi' ? 'यह केवल समझाने के लिए उदाहरण है, उपलब्ध गाँवों की सूची या नक्शे की उपलब्धता की गारंटी नहीं। अपने रिकॉर्ड में दर्ज सही राजस्व गाँव और पूरा खसरा नंबर इस्तेमाल करें।' : 'This is an illustrative example, not a list of available villages or a guarantee that a map is available. Use the exact revenue village and complete Khasra number recorded in your own Jamabandi.'}</p>
        </aside>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/search" className="inline-flex min-h-10 items-center text-sm font-semibold text-primary underline underline-offset-4">{locale === 'hi' ? 'खसरा नंबर के लिए जमाबंदी खोजें' : 'Find the Khasra number in your Jamabandi'}</Link>
          <Link href="/districts/kangra" className="inline-flex min-h-10 items-center text-sm font-semibold text-primary underline underline-offset-4">{locale === 'hi' ? 'कांगड़ा जिला भूमि रिकॉर्ड मार्गदर्शिका' : 'Kangra district land-record guide'}</Link>
        </div>
      </section>
      <section aria-labelledby="map-context" className="map-support-section map-limit-section mt-10 overflow-hidden rounded-2xl border bg-card shadow-sm">
        <div className="map-limit-heading">
          <span aria-hidden="true" className="map-limit-heading-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" />
              <path d="M9 3v15M15 6v15" />
              <path d="m11 10 2 2-2 2" />
            </svg>
          </span>
          <div className="min-w-0">
            <p className="map-limit-kicker">{locale === 'hi' ? 'भू-नक्शा को समझें' : 'UNDERSTANDING THE MAP'}</p>
            <h2 id="map-context">{locale === 'hi' ? 'हिमाचल भू-नक्शा क्या दिखाता है—और क्या पुष्टि नहीं करता' : 'What the Himachal BhuNaksha map shows—and what it cannot confirm'}</h2>
          </div>
        </div>
        <div className="map-limit-content">
          <div className="map-limit-copy">
            <p>
              {locale === 'hi'
                ? <><strong>हिमाचल प्रदेश भू-नक्शा</strong> उन राजस्व गाँवों के लिए डिजिटल कैडस्ट्रल जानकारी दिखाता है जहाँ प्लॉट डेटा उपलब्ध है। उपलब्ध रिकॉर्ड के आधार पर इसमें <strong>प्लॉट की रूपरेखा, खसरा नंबर और आसपास के भूखंड</strong> दिखाई दे सकते हैं।</>
                : <><strong>The Himachal Pradesh BhuNaksha map</strong> displays digital cadastral information for revenue villages where parcel data is available. Depending on the available records, it may show <strong>mapped parcel outlines, Khasra numbers and neighbouring parcels</strong>.</>}
            </p>
            <p>
              {locale === 'hi'
                ? <>हालाँकि, नक्शा केवल भूखंड की स्थिति समझने का <strong>संदर्भ</strong> है। यह अपने आप में <strong>वर्तमान स्वामित्व, इंतकाल की स्थिति, भार या अन्य कानूनी प्रतिबंध, कानूनी रास्ते</strong> या मौके पर मौजूद सटीक सीमा की पुष्टि नहीं करता। इन बातों की जाँच संबंधित <strong>नवीनतम राजस्व रिकॉर्ड, पंजीकृत दस्तावेज़ों और आधिकारिक कार्यवाही</strong> से अलग से करें।</>
                : <>However, the map is a <strong>location reference</strong>, not a complete verification of land rights or boundaries. It cannot by itself confirm <strong>current ownership, mutation status, encumbrances, legal access</strong> or the exact boundary on the ground. Check these separately against the relevant <strong>current revenue records, registered documents and official proceedings</strong>.</>}
            </p>
          </div>
          <div className="map-limit-note" role="note">
            <span aria-hidden="true" className="map-limit-note-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 11v5M12 8h.01" />
              </svg>
            </span>
            <p>{locale === 'hi'
              ? <><strong>महत्वपूर्ण:</strong> भू-नक्शा स्थान समझने का साधन है, स्वामित्व या कानूनी सीमा का प्रमाण नहीं।</>
              : <><strong>Important:</strong> Treat BhuNaksha as a location reference—not as proof of ownership or a legally settled boundary.</>}</p>
          </div>
        </div>
        <div className="map-unavailable">
          <div className="map-unavailable-heading">
            <span aria-hidden="true" className="map-unavailable-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 6.5 9 3l6 3 6-3v14l-6 3-6-3-6 3v-14Z" />
                <path d="M9 3v14M15 6v14" />
                <path d="M12 9v3M12 15h.01" />
              </svg>
            </span>
            <div>
              <p className="map-limit-kicker">{locale === 'hi' ? 'अगले कदम' : 'NEXT STEPS'}</p>
              <h3>{locale === 'hi' ? 'खसरा नक्शा उपलब्ध न हो तो क्या करें?' : 'What if your Khasra map is not available?'}</h3>
            </div>
          </div>
          <p className="map-unavailable-intro">
            {locale === 'hi'
              ? <>नक्शे की <strong>उपलब्धता और विवरण गाँव के अनुसार अलग</strong> हो सकते हैं। खाली परिणाम का यह अर्थ ज़रूरी नहीं कि भूखंड मौजूद नहीं है—संभव है कि उसका डेटा व्यूअर में उपलब्ध न हो या सेवा अस्थायी रूप से काम न कर रही हो।</>
              : <><strong>Map coverage and detail vary by village.</strong> An empty result does not necessarily mean that a parcel does not exist. Its data may not be available in the viewer, or the service may be temporarily unavailable.</>}
          </p>
          <ol className="map-help-steps">
            <li>
              <span className="map-help-step-number">01</span>
              <span className="map-help-step-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3h9l4 4v14H6z" /><path d="M14 3v5h5M9 13h7M9 17h7" /></svg>
              </span>
              <span>{locale === 'hi'
                ? <><strong>नवीनतम जमाबंदी देखें</strong> और उसमें दर्ज स्वामित्व तथा भूमि विवरण जाँचें।</>
                : <><strong>Check the latest Jamabandi</strong> for ownership and recorded land details.</>}</span>
            </li>
            <li>
              <span className="map-help-step-number">02</span>
              <span className="map-help-step-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m3 7 6-4 6 4 6-4v14l-6 4-6-4-6 4V7Z" /><path d="M9 3v14M15 7v14" /></svg>
              </span>
              <span>{locale === 'hi'
                ? <><strong>शजरा और ततीमा मिलाएँ</strong>, जहाँ लागू हो, ताकि दर्ज भूखंड की रूपरेखा और उप-विभाजन समझ सकें।</>
                : <><strong>Compare the Shajra and Tatima</strong>, where applicable, to understand the recorded parcel layout and subdivisions.</>}</span>
            </li>
            <li>
              <span className="map-help-step-number">03</span>
              <span className="map-help-step-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 21h16M6 21V7l6-4 6 4v14M9 10h6M9 14h6" /></svg>
              </span>
              <span>{locale === 'hi'
                ? <><strong>पटवारी या संबंधित तहसील कार्यालय से संपर्क करें</strong> और उपलब्ध राजस्व रिकॉर्ड तथा आवश्यक दस्तावेज़ों की पुष्टि करें।</>
                : <><strong>Contact the Patwari or concerned Tehsil office</strong> to confirm the available revenue records and obtain the relevant documents.</>}</span>
            </li>
          </ol>
          <p className="map-limit-remember">
            {locale === 'hi'
              ? <><strong>याद रखें:</strong> भू-नक्शा का उपयोग प्लॉट की स्थिति समझने के लिए करें। स्वामित्व, कानूनी स्थिति और सीमा की पुष्टि संबंधित वर्तमान आधिकारिक रिकॉर्ड और कार्यवाही से करें।</>
              : <><strong>Remember:</strong> Use BhuNaksha to help locate and understand a mapped parcel. For ownership, legal status and boundary verification, rely on the relevant current official records and proceedings.</>}
          </p>
        </div>
      </section>
      <section aria-labelledby="map-tatima" className="map-support-section mt-8 overflow-hidden rounded-2xl border bg-card shadow-sm">
        <div className="border-b bg-muted/25 px-5 py-5 sm:px-7">
          <div className="flex items-start gap-3">
            <span aria-hidden="true" className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16v16H4z" /><path d="M8 8h8M8 12h5M8 16h8" /></svg>
            </span>
            <div>
              <h2 id="map-tatima" className="text-2xl font-semibold sm:text-3xl">{t('tatima.title')}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{t('tatima.body')}</p>
            </div>
          </div>
        </div>
        <div className="px-5 py-5 sm:px-7 sm:py-6">
          <div className="flex items-start gap-3">
            <span aria-hidden="true" className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v18M3 12h18" /><path d="m5 5 14 14M19 5 5 19" /></svg>
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-xl font-semibold sm:text-2xl">
                {locale === 'hi' ? 'नक्शे और मौके की सीमा में अंतर हो तो क्या करें?' : 'What if the map and the boundary on the ground do not match?'}
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {locale === 'hi'
                  ? 'BhuNaksha या ततीमा को अंतिम सीमा आदेश न मानें। नवीनतम जमाबंदी, उप-विभाजन का इंतकाल और वर्तमान मुसावी मिलाएँ। सीमा अस्पष्ट या विवादित हो तो MEGH की आधिकारिक निशानदेही सेवा से अनुरोध करें। पावती संख्या सुरक्षित रखें और संबंधित तहसील के दस्तावेज़ व प्रक्रिया की पुष्टि करें।'
                  : 'Do not treat BhuNaksha or a Tatima as the final boundary order. Compare the latest Jamabandi, the mutation sheet for any subdivision and the current Musavi. If the boundary is unclear or disputed, request official Nishandehi through MEGH. Keep the acknowledgement number and confirm the required documents and process with the concerned Tehsil.'}
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <Link href="/blog/land-demarcation-nishandehi-himachal-pradesh" className="group flex min-h-14 items-center justify-between gap-3 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/10">
                  <span>{locale === 'hi' ? 'निशानदेही की चरण-दर-चरण मार्गदर्शिका' : 'Read the step-by-step Nishandehi guide'}</span>
                  <span aria-hidden="true" className="text-lg">↗</span>
                </Link>
                <a href="https://ehimbhoomi.nic.in/Demarcation/frmOnlineDemReq.aspx" target="_blank" rel="noreferrer" className="group flex min-h-14 items-center justify-between gap-3 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/10">
                  <span>{locale === 'hi' ? 'सरकारी निशानदेही अनुरोध खोलें' : 'Open the official demarcation request'}</span>
                  <span aria-hidden="true" className="text-lg">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="map-faq" className="map-faq mt-12 rounded-2xl border border-[#2B102D]/15 bg-[#F8F6F1] px-5 py-6 sm:px-7 sm:py-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7D5808]">
            {locale === 'hi' ? 'सामान्य प्रश्न' : 'HELP & INFORMATION'}
          </p>
          <h2 id="map-faq" className="mt-2 font-serif text-2xl font-semibold leading-tight text-[#2B102D] sm:text-3xl">
            {t('faq.title')}
          </h2>
          <p className="mt-2 text-sm leading-6 text-[#625B63] sm:text-base">
            {locale === 'hi' ? 'हिमाचल भू-नक्शा, खसरा खोज और प्लॉट रिपोर्ट से जुड़े सामान्य सवालों के जवाब।' : 'Answers to common questions about Himachal BhuNaksha, Khasra searches and plot reports.'}
          </p>
        </div>
        <div className="mt-6 grid gap-3">
          {faqTopics.map((topic, index) => (
            <details key={topic} className="group overflow-hidden rounded-xl border border-[#2B102D]/15 bg-white transition-colors open:border-[#A67C2E]/50">
              <summary className="flex min-h-[64px] cursor-pointer list-none items-center gap-3 px-4 py-4 marker:hidden [&::-webkit-details-marker]:hidden sm:px-5">
                <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#2B102D]/[0.06] font-serif text-sm font-semibold text-[#2B102D]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0 flex-1 text-sm font-semibold leading-6 text-[#2B102D] sm:text-base">
                  {t(`faq.${topic}.question`)}
                </span>
                <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#A67C2E]/35 text-lg font-medium text-[#7D5808] transition-transform duration-200 group-open:rotate-45">
                  +
                </span>
              </summary>
              <div className="border-t border-[#2B102D]/10 px-4 pb-5 pt-4 sm:pl-[4.25rem] sm:pr-5">
                <p className="text-sm leading-7 text-[#625B63] sm:text-[15px]">
                  {t(`faq.${topic}.answer`)}
                </p>
              </div>
            </details>
          ))}
        </div>
      </section>
      <figure className="map-sample mt-10 overflow-hidden rounded-2xl border bg-card">
        <figcaption className="border-b px-5 py-4 sm:px-7">
          <h2 className="text-2xl">{t('sample.title')}</h2>
        </figcaption>
        <Image
          src="/images/bhunaksha-sample-diagram.jpg"
          alt={t('sample.mapAlt')}
          width={1200}
          height={900}
          sizes="(max-width: 768px) 100vw, 768px"
          className="mx-auto block h-auto w-full max-w-3xl"
        />
        <figcaption className="border-t bg-muted/30 px-5 py-3 text-xs leading-relaxed text-muted-foreground sm:px-7">
          {t('sample.caption')}
        </figcaption>
      </figure>
      <p className="mt-5 rounded-xl border border-notice-border bg-notice px-4 py-3 text-sm text-notice-foreground">{t('notice')}</p>
      <RelatedTools current="map" />
      <JsonLd data={faqSchema} />
    </article>
  );
}
