import type { Metadata } from 'next';
import Image from 'next/image';
import { KangraCoverageChart } from './KangraCoverageChart';
import { ArrowRight, BookOpen, Building2, CalendarDays, FileSearch, Info, MapPinned } from 'lucide-react';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/seo';
import { DistrictInterlinks } from '@/components/seo/DistrictInterlinks';
import { DistrictSectionNav } from '@/components/districts/DistrictSectionNav';

type Props = { params: Promise<{ locale: string }> };

const MAP_STATUS_URL = 'https://himbhoomilmk.nic.in/mapstatusreport.aspx';
const JAMABANDI_URL = 'https://ehimbhoomi.nic.in/';
const MEGH_URL = 'https://ngdrshp.gov.in/NGDRS_HP_LIVE/';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const hi = locale === 'hi';
  return pageMetadata({
    locale,
    path: '/districts/kangra',
    title: hi
      ? 'कांगड़ा जमाबंदी और भू-नक्शा | तहसील, गाँव व सर्किल रेट'
      : 'Kangra Jamabandi Nakal & BhuNaksha Map Online (2026 Guide)',
    description: hi
      ? 'कांगड़ा की 25 तहसीलों और 16 उप-तहसीलों की जानकारी, भू-नक्शा डिजिटलीकरण के दिनांकित आँकड़े और जमाबंदी व सर्किल रेट के आधिकारिक लिंक।'
      : 'Check Kangra district Jamabandi Nakal, Shajra Nasb, BhuNaksha cadastral maps, and NGDRS circle rates across all 25 tehsils and 16 sub-tehsils in Himachal Pradesh.',
  });
}

export default async function KangraDistrictPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const hi = locale === 'hi';
  const t = (en: string, hindi: string) => hi ? hindi : en;
  const reviewed = '15 December 2026';

  const breadcrumbTrail = [
    { name: t('Home', 'होम'), href: '/' },
    { name: t('Kangra', 'कांगड़ा'), href: '/districts/kangra' },
  ];

  const description = t(
    'Kangra district has 25 tehsils and 16 sub-tehsils (31 March 2026). This page explains how to find the right revenue unit, check village-level Jamabandi access and interpret the district’s dated BhuNaksha map-status figures.',
    '31 मार्च 2026 के अनुसार कांगड़ा जिले में 25 तहसील और 16 उप-तहसील हैं। यहाँ सही राजस्व इकाई चुनने, गाँव की जमाबंदी देखने और भू-नक्शा स्थिति के दिनांकित जिला आँकड़ों को समझने की जानकारी है।',
  );

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: t('Kangra Jamabandi and BhuNaksha', 'कांगड़ा जमाबंदी और भू-नक्शा'),
    description,
    dateModified: '2026-12-15',
    inLanguage: hi ? 'hi-IN' : 'en-IN',
    about: {
      '@type': 'AdministrativeArea',
      name: 'Kangra',
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Himachal Pradesh, India' },
    },
  };


  const faqs = [
    {
      q: t('How many villages are live on BhuNaksha HP Kangra?', 'भू-नक्शा HP काँगड़ा पर कितने गाँव उपलब्ध हैं?'),
      a: t('In the dated HimBhoomi dashboard snapshot, Kangra records 3,908 revenue villages: 3,476 are georeferenced, 295 are digitised without georeferencing, and 137 are not digitised (3,771 digitised total). If your Khasra in Dharmsala, Palampur or Nurpur is missing, check whether the village sits in the 137 unmapped entries.', 'दिनांकित हिमभूमि डैशबोर्ड स्नैपशॉट में काँगड़ा के 3,908 राजस्व गाँव दर्ज हैं: 3,476 जियोरेफरेंस हैं, 295 बिना जियोरेफरेंस के डिजिटाइज़ हैं और 137 डिजिटाइज़ नहीं हैं (कुल 3,771)। धर्मशाला, पालमपुर या नूरपुर का खसरा न दिखे तो देखें कि गाँव इन 137 में तो नहीं है।'),
    },
    {
      q: t('Which Kangra tehsils and sub-tehsils should I pick on eHimBhoomi?', 'ई-हिमभूमि पर काँगड़ा की कौन-सी तहसील और उप-तहसील चुनें?'),
      a: t('The directory lists 24 tehsils — including Kangra, Dharmsala, Palampur, Baijnath, Dehra Gopipur, Nurpur, Jawali, Indora, Shahpur, Nagrota Bagwan, Fatehpur and Jawalamukhi — plus 17 sub-tehsil units such as Bhawarna, Sulah, Pragpur, Panchrukhi and Raja Ka Talab (statistical summaries count 25 tehsils and 16 sub-tehsils). Select the exact mohal and tehsil printed on your Jamabandi.', 'निर्देशिका में 24 तहसीलें (काँगड़ा, धर्मशाला, पालमपुर, बैजनाथ, देहरा गोपीपुर, नूरपुर, ज्वाली, इंदौरा, शाहपुर, नगरोटा बगवाँ, फतेहपुर, ज्वालामुखी आदि) तथा 17 उप-तहसील इकाइयाँ (भवारना, सुलह, प्रागपुर, पंचरुखी, राजा का तालाब आदि) हैं (सांख्यिकी सारांश में 25 तहसील व 16 उप-तहसील)। जमाबंदी में दर्ज सटीक मुहाल और तहसील चुनें।'),
    },
    {
      q: t('How do I match a Kangra Jamabandi Nakal with BhuNaksha HP Kangra and circle rates?', 'काँगड़ा जमाबंदी नकल को भू-नक्शा HP काँगड़ा और सर्किल रेट से कैसे मिलाएँ?'),
      a: t('Copy the mohal name, Hadbast number and full Khasra number from your Kangra Jamabandi, open the same tehsil on BhuNaksha HP Kangra to view adjoining plots, and then verify the matching Sub-Registrar rate schedule for Dharmsala, Palampur, Kangra, Dehra or Nurpur before drafting a deed.', 'अपनी काँगड़ा जमाबंदी से मुहाल नाम, हदबस्त और पूरा खसरा नंबर लें, भू-नक्शा HP काँगड़ा में वही तहसील खोलकर पड़ोसी भूखंड देखें और डीड से पहले धर्मशाला, पालमपुर, काँगड़ा, देहरा या नूरपुर उप-पंजीयक की सर्किल रेट सूची सत्यापित करें।'),
    },
  ];

  return (
    <article className="kangra-district-page">
      <JsonLd data={structuredData} />
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: hi ? 'hi-IN' : 'en-IN',
        mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      }} />
      <section className="relative isolate overflow-hidden border-b border-[#e7e1d5] bg-[#f4f1e9]">
        <div className="container max-w-7xl py-8 sm:py-12">
          <Breadcrumbs trail={breadcrumbTrail} className="mb-6" />
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[.18em] text-primary">{t('Kangra district · Himachal Pradesh', 'कांगड़ा जिला · हिमाचल प्रदेश')}</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#172f3d] sm:text-5xl lg:text-6xl">{t('Kangra Jamabandi Nakal & BhuNaksha Map Online', 'कांगड़ा जमाबंदी नकल और भू-नक्शा ऑनलाइन')}</h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#405968] sm:text-xl">{description}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/search" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <FileSearch className="size-4" /> {t('Search Jamabandi', 'जमाबंदी खोजें')} <ArrowRight className="size-4" />
                </Link>
                <Link href="/map?district=Kangra" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#cbd6d0] bg-white px-5 py-3 text-sm font-semibold text-[#214d42]">
                  <MapPinned className="size-4" /> {t('Open Kangra map', 'कांगड़ा नक्शा खोलें')}
                </Link>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[34rem]">
              <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white p-5 shadow-[0_18px_48px_rgba(23,47,61,.12)] sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[.16em] text-primary">{t('District locator illustration', 'जिला लोकेटर चित्र')}</p>
                    <h2 className="mt-1 text-2xl font-semibold text-[#102b4e] sm:text-3xl">{t('Kangra', 'कांगड़ा')}</h2>
                  </div>
                  <span className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">HP · IN</span>
                </div>
                <div className="mt-4 flex items-center justify-center overflow-hidden rounded-2xl bg-white px-3 py-2">
                  <Image src="/images/kangra-district-map.webp" alt={t('Illustrative Kangra district locator graphic in Himachal Pradesh; not an official boundary or cadastral map', 'हिमाचल प्रदेश में कांगड़ा जिले का सांकेतिक लोकेटर चित्र; आधिकारिक सीमा या भूकर नक्शा नहीं')} width={480} height={320} priority sizes="(max-width: 768px) 100vw, 520px" className="h-auto max-h-[23rem] w-full object-contain" />
                </div>
                <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"><Info className="mt-0.5 size-4 shrink-0" />{t('Illustration only. For village and parcel map availability, use the official status dashboard linked below.', 'केवल सांकेतिक चित्र। गाँव और खसरा नक्शे की उपलब्धता के लिए नीचे दिया सरकारी स्टेटस डैशबोर्ड देखें।')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DistrictSectionNav locale={locale} />

      <div className="container max-w-7xl py-8 sm:py-12">
        <section aria-labelledby="kangra-coverage">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[.14em] text-primary">{t('HimBhoomi dashboard snapshot', 'हिमभूमि डैशबोर्ड स्नैपशॉट')}</p>
              <h2 id="kangra-coverage" className="mt-2 text-2xl font-semibold sm:text-3xl">{t('Kangra BhuNaksha digitisation and georeferencing status (HimBhoomi)', 'हिमभूमि पर कांगड़ा भू-नक्शा डिजिटलीकरण और जियोरेफरेंसिंग स्थिति')}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{t('The dashboard recorded 3,771 of 3,908 revenue villages as digitised in this import. The breakdown distinguishes digitisation from georeferencing.', 'इस डैशबोर्ड आयात में 3,908 राजस्व गाँवों में से 3,771 डिजिटाइज़ दर्ज थे। विवरण डिजिटलीकरण और जियोरेफरेंसिंग में अंतर बताता है।')}</p>
            </div>
            <p className="rounded-lg border border-amber-500/30 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-950">{t('Historical snapshot', 'पुराना स्नैपशॉट')}</p>
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
            <div className="rounded-2xl border border-border/70 bg-card p-4 sm:p-5">
              <h3 className="font-semibold text-foreground">{t('Revenue villages by digitisation status (3,771 of 3,908 villages)', 'डिजिटलीकरण स्थिति के अनुसार राजस्व गाँव (3,908 में से 3,771 गाँव)')}</h3>
              <p className="mb-2 text-xs text-muted-foreground">{t('HimBhoomi dashboard import', 'हिमभूमि डैशबोर्ड आयात')}</p>
              <KangraCoverageChart locale={locale} />
            </div>
            <div className="grid content-center gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <div className="rounded-xl border bg-card p-4"><p className="text-2xl font-semibold text-emerald-700">3,476</p><p className="mt-1 font-semibold">{t('Georeferenced', 'जियोरेफरेंस किए गए')}</p><p className="mt-1 text-sm text-muted-foreground">{t('88.95% of 3,908 revenue villages', '3,908 राजस्व गाँवों का 88.95%')}</p></div>
              <div className="rounded-xl border bg-card p-4"><p className="text-2xl font-semibold text-amber-700">295</p><p className="mt-1 font-semibold">{t('Digitised, not georeferenced', 'डिजिटाइज़, जियोरेफरेंस नहीं')}</p></div>
              <div className="rounded-xl border bg-card p-4"><p className="text-2xl font-semibold text-slate-600">137</p><p className="mt-1 font-semibold">{t('Not digitised in this import', 'इस आयात में डिजिटाइज़ नहीं')}</p></div>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground"><a href={MAP_STATUS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">{t('View the village-level status on HimBhoomi', 'हिमभूमि पर गाँव-स्तरीय स्थिति देखें')}</a></p>
        </section>

        

        <section className="mt-10" aria-labelledby="kangra-administration">
          <div className="relative overflow-hidden rounded-2xl border border-[#263e60]/20 bg-white shadow-[0_14px_36px_rgba(25,48,77,.10)]">
            <div className="relative overflow-hidden bg-[#eaf0f8] px-5 py-5 text-[#1e3553] sm:px-7 sm:py-6">
              <div className="absolute -right-8 -top-12 size-40 rounded-full border-[22px] border-white/10" />
              <div className="relative flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-[#d5e1f0]"><Building2 className="size-6" /></span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#425b7a]">{t('Kangra · Revenue administration', 'कांगड़ा · राजस्व प्रशासन')}</p>
                  <h2 id="kangra-administration" className="mt-1 text-2xl font-semibold">{t('Tehsils and sub-tehsils in Kangra district', 'कांगड़ा जिले की तहसीलें और उप-तहसीलें')}</h2>
                </div>
              </div>
              <p className="relative mt-3 max-w-xl text-sm leading-relaxed text-[#40536b]">{t('Choose the revenue unit recorded for your village—not simply the nearest town.', 'अपने गाँव के लिए दर्ज राजस्व इकाई चुनें—केवल निकटतम कस्बे के आधार पर नहीं।')}</p>
            </div>
            <div className="p-5 sm:p-7">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[#dce4ee] bg-[#f5f7fa] p-4">
                  <p className="text-3xl font-bold tracking-tight text-[#263e60] tabular-nums">25</p>
                  <p className="mt-1 text-sm font-semibold text-[#263e60]">{t('Tehsils', 'तहसील')}</p>
                </div>
                <div className="rounded-xl border border-[#dce4ee] bg-[#f5f7fa] p-4">
                  <p className="text-3xl font-bold tracking-tight text-[#263e60] tabular-nums">16</p>
                  <p className="mt-1 text-sm font-semibold text-[#263e60]">{t('Sub-tehsils', 'उप-तहसील')}</p>
                </div>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#dce4ee] bg-[#f5f7fa] p-4">
                  <p className="font-semibold text-[#263e60]">{t('Tehsils in directory (24)', 'निर्देशिका में तहसीलें (24)')}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#40536b]">{t('Baijnath · Baroh · Chachian · Dadasiba · Dehra Gopipur · Dharmsala · Dhira · Fatehpur · Haripur · Indora · Jaisinghpur · Jaswan · Jawalamukhi · Jawali · Kangra · Khundian · Multhan · Nagrota Bagwan · Nagrota Surian · Nurpur · Palampur · Rakkar · Shahpur · Thural', 'बैजनाथ · बड़ोह · चचियां · डाडासीबा · देहरा गोपीपुर · धर्मशाला · धीरा · फतेहपुर · हरिपुर · इंदौरा · जयसिंहपुर · जसवां · ज्वालामुखी · ज्वाली · कांगड़ा · खुंडियां · मुल्थान · नगरोटा बगवां · नगरोटा सूरियां · नूरपुर · पालमपुर · रक्कड़ · शाहपुर · थुरल')}</p>
                </div>
                <div className="rounded-xl border border-[#dce4ee] bg-[#f5f7fa] p-4">
                  <p className="font-semibold text-[#263e60]">{t('Sub-tehsils & other units (17)', 'उप-तहसीलें व अन्य इकाइयाँ (17)')}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#40536b]">{t('Alampur · Bhawarna · Chadiyar · Harchakian · Kotla · Lagru · Pragpur · Raja Ka Talab · Sadwan · Sulah · Thakurdwara · Bharoli · Dareeni · Gangath · Majheen · Panchrukhi · Rey', 'आलमपुर · भवारना · चडियार · हरचकियां · कोटला · लगड़ू · प्रागपुर · राजा का तालाब · सदवां · सुलह · ठाकुरद्वारा · भड़ोली · दरीणी · गंगथ · मझीन · पंचरुखी · रे')}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t('The summary counts (25 tehsils, 16 sub-tehsils) are from the Himachal Pradesh Statistical Year Book 2025–26 (31 March 2026). The imported village directory lists 24 units tagged as tehsils, 11 as sub-tehsils and 6 additional administrative units (Bharoli, Dareeni, Gangath, Majheen, Panchrukhi, Rey). Always select the revenue unit printed on the latest Jamabandi or shown in the portal.', 'कुल संख्या (25 तहसील, 16 उप-तहसील) हिमाचल प्रदेश सांख्यिकी वर्ष-पुस्तिका 2025–26 (31 मार्च 2026) पर आधारित है। आयातित गाँव निर्देशिका में 24 तहसील, 11 उप-तहसील और 6 अतिरिक्त प्रशासनिक इकाइयाँ (भड़ोली, दरीणी, गंगथ, मझीन, पंचरुखी, रे) दर्ज हैं। हमेशा नवीनतम जमाबंदी या पोर्टल में दर्ज राजस्व इकाई चुनें।')}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/search" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#263e60] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#1d304b]">{t('Find village Jamabandi', 'गाँव की जमाबंदी खोजें')} <ArrowRight className="size-4" /></Link>
                <Link href="/map?district=Kangra" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#cbd5e1] bg-white px-4 py-3 text-sm font-semibold text-[#263e60]">{t('Open Kangra map', 'कांगड़ा नक्शा खोलें')}</Link>
              </div>
            </div>
          </div>
                  </section>

        <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-border/80 bg-muted/35 p-4 text-sm sm:p-5">
          <Link href="/search?districtCode=Kangra" className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#174f43] px-4 py-2 font-semibold text-white hover:bg-[#103d33]">{t('Search Kangra Jamabandi', 'काँगड़ा जमाबंदी खोजें')}</Link>
          <Link href="/circle-rate" className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#65415f]/30 bg-white px-4 py-2 font-semibold text-[#50334b] hover:bg-[#faf7fa]">{t('Circle-rate lookup', 'सर्किल रेट देखें')}</Link>
          <Link href="/blog/ehimbhoomi-himachal-land-records-guide" className="inline-flex min-h-10 items-center gap-1.5 font-semibold text-primary underline underline-offset-4">{t('Step-by-step Jamabandi guide', 'जमाबंदी गाइड पढ़ें')}</Link>
          <Link href="/check" className="inline-flex min-h-10 items-center gap-1.5 font-semibold text-primary underline underline-offset-4">{t('Check a Nakal PDF', 'नकल PDF जाँचें')}</Link>
        </div>

        <section className="mt-12" aria-labelledby="kangra-revenue-context">
          <div className="mb-5">
            <p className="text-sm font-semibold uppercase tracking-[.14em] text-primary">{t('Kangra district profile', 'कांगड़ा जिला परिचय')}</p>
            <h2 id="kangra-revenue-context" className="mt-2 text-2xl font-semibold sm:text-3xl">{t('Kangra: why the revenue location matters', 'कांगड़ा: राजस्व स्थान की सही पहचान क्यों ज़रूरी है')}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{t('Kangra spans the Shivalik foothills, the Dhauladhar slopes and the broad Kangra Valley. A familiar place name or nearby town may not be the revenue village used in a Jamabandi or cadastral map. Start with the village and tehsil written on the land record, then match the spelling in the search.', 'कांगड़ा जिले में शिवालिक की तलहटी, धौलाधार की ढलानें और विस्तृत कांगड़ा घाटी शामिल हैं। किसी प्रसिद्ध स्थान या नज़दीकी कस्बे का नाम जमाबंदी या भू-नक्शे में दर्ज राजस्व गाँव से अलग हो सकता है। भूमि रिकॉर्ड पर लिखे गाँव और तहसील से शुरुआत करें और खोज में उसी वर्तनी का मिलान करें।')}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[#174f43]/20 bg-[#f5f8f5] p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-[#183b32]">{t('Kangra Valley and the Dhauladhar belt', 'कांगड़ा घाटी और धौलाधार क्षेत्र')}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#53675f]">{t('The district administration describes a marked change in terrain and altitude from the Shivaliks through the Dhauladhar and higher Himalayan ranges. Agricultural and settlement patterns also vary between the valley, foothills and mid-hill areas. Do not select a tehsil solely because a property is described as being near Dharamshala, Palampur or Kangra town.', 'जिला प्रशासन के अनुसार शिवालिक से धौलाधार और ऊँचे हिमालयी क्षेत्रों तक भू-आकृति और ऊँचाई में बड़ा अंतर है। घाटी, तलहटी और मध्य-पहाड़ी क्षेत्रों में कृषि तथा बस्तियों का स्वरूप भी अलग है। केवल संपत्ति के धर्मशाला, पालमपुर या कांगड़ा नगर के पास बताए जाने से तहसील तय न करें।')}</p>
            </div>
            <div className="rounded-2xl border border-[#263e60]/20 bg-[#f5f7fa] p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-[#1e3553]">{t('Match the revenue village, not just the locality', 'केवल इलाके नहीं, राजस्व गाँव का मिलान करें')}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#40536b]">{t('Kangra’s official agriculture profile distinguishes areas such as Kangra Valley, Dhauladhar, Shivalik foothills and the Beas Basin. These are useful geographic descriptions, not substitutes for a revenue-village name. Check the Jamabandi’s village, tehsil and Khasra details before opening BhuNaksha or comparing circle rates.', 'कांगड़ा की आधिकारिक कृषि प्रोफ़ाइल में कांगड़ा घाटी, धौलाधार, शिवालिक की तलहटी और ब्यास बेसिन जैसे क्षेत्र अलग बताए गए हैं। ये भौगोलिक विवरण हैं, राजस्व गाँव के नाम का विकल्प नहीं। भू-नक्शा खोलने या सर्किल रेट की तुलना करने से पहले जमाबंदी में गाँव, तहसील और खसरा विवरण जाँचें।')}</p>
            </div>
          </div>
        </section>

        


        <section className="mt-12" aria-labelledby="kangra-faq">
          <h2 id="kangra-faq" className="text-2xl font-semibold sm:text-3xl">{t('Frequently asked questions', 'अक्सर पूछे जाने वाले सवाल')}</h2>
          <div className="mt-5 divide-y rounded-2xl border bg-card px-5">
            {faqs.map(({ q, a }) => (
              <details key={q} className="py-4">
                <summary className="cursor-pointer font-semibold">{q}</summary>
                <p className="mt-2 max-w-4xl text-sm leading-relaxed text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <DistrictInterlinks current="kangra" locale={locale} />

        <section className="mt-12 grid gap-5 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border bg-card p-5 sm:p-7">
            <div className="flex items-center gap-3"><BookOpen className="size-6 text-primary" /><h2 id="kangra-sources" className="text-xl font-semibold">{t('Sources and data dates', 'स्रोत और डेटा की तारीखें')}</h2></div>
            <ul className="mt-4 space-y-3 text-sm">
              <li><a href="https://hpkangra.nic.in/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Kangra District Administration', 'कांगड़ा जिला प्रशासन')}</a> <span className="text-muted-foreground">— {t('district administration and local notices', 'जिला प्रशासन और स्थानीय सूचनाएँ')}</span></li>
              <li><a href="https://hpkangra.nic.in/about-district/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Kangra district geography and history', 'कांगड़ा जिले का भूगोल और इतिहास')}</a></li>
              <li><a href="https://hpsamb.hp.gov.in/kangra_about" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Kangra agriculture and geographic zones', 'कांगड़ा के कृषि और भौगोलिक क्षेत्र')}</a></li>
              <li><a href={MAP_STATUS_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('HimBhoomi map-status dashboard', 'हिमभूमि मैप-स्टेटस डैशबोर्ड')}</a> <span className="text-muted-foreground">— {t('map figures imported ', 'आयात किए गए नक्शा आँकड़े')}</span></li>
              <li><a href={JAMABANDI_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('HimBhoomi citizen portal', 'हिमभूमि नागरिक पोर्टल')}</a> <span className="text-muted-foreground">— {t('Jamabandi and Shajra Nasb access', 'जमाबंदी और शजरा-नस्ब उपलब्धता')}</span></li>
              <li><a href="https://himachal.nic.in/en-IN/RevenueDepartment" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Himachal Pradesh Revenue Department', 'हिमाचल प्रदेश राजस्व विभाग')}</a></li>
              <li><a href={MEGH_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">MEGH / NGDRS Himachal Pradesh</a> <span className="text-muted-foreground">— {t('registration and circle-rate services', 'पंजीकरण और सर्किल रेट सेवाएँ')}</span></li>
            </ul>

            <div className="mt-4 flex items-center gap-2 border-t pt-4 text-xs text-muted-foreground"><CalendarDays className="size-4" />{t('Page reviewed', 'पृष्ठ समीक्षा')}: {reviewed}</div>
          </div>
          <aside className="rounded-2xl border border-primary/15 bg-primary/[.045] p-5 sm:p-7">
            <h2 id="kangra-about" className="text-xl font-semibold">{t('About this information', 'इस जानकारी के बारे में')}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t('HimLand Check is an independent information resource, not a Himachal Pradesh Government website. It does not issue certified records, title opinions or official demarcation orders. Confirm current entries and schedules with the relevant Revenue or Registration Office.', 'HimLand Check एक स्वतंत्र सूचना मंच है, हिमाचल प्रदेश सरकार की वेबसाइट नहीं। यह प्रमाणित रिकॉर्ड, टाइटल राय या आधिकारिक निशानदेही आदेश जारी नहीं करता। वर्तमान प्रविष्टियों और दर-सूचियों की पुष्टि संबंधित राजस्व या पंजीकरण कार्यालय से करें।')}</p>
          </aside>
        </section>
      </div>
    </article>
  );
}
