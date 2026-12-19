import type { Metadata } from 'next';
import Image from 'next/image';
import { UnaCoverageChart } from './UnaCoverageChart';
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
    path: '/districts/una',
    title: hi
      ? 'ऊना जमाबंदी और भू-नक्शा | तहसील, गाँव व सर्किल रेट'
      : 'Una Jamabandi Nakal & BhuNaksha Map Online (2026 Guide)',
    description: hi
      ? 'ऊना की 5 तहसीलों और 7 उप-तहसीलों की जानकारी, भू-नक्शा डिजिटलीकरण के दिनांकित आँकड़े और जमाबंदी व सर्किल रेट के आधिकारिक लिंक।'
      : 'Check Una district Jamabandi Nakal, Shajra Nasb, BhuNaksha cadastral maps, and NGDRS circle rates across all 5 tehsils and 7 sub-tehsils in Himachal Pradesh.',
  });
}

export default async function UnaDistrictPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const hi = locale === 'hi';
  const t = (en: string, hindi: string) => hi ? hindi : en;
  const reviewed = '15 December 2026';

  const breadcrumbTrail = [
    { name: t('Home', 'होम'), href: '/' },
    { name: t('Una', 'ऊना'), href: '/districts/una' },
  ];

  const description = t(
    'Una district has 5 tehsils and 7 sub-tehsils according to the Himachal Pradesh Statistical Year Book 2025–26 (31 March 2026). This guide explains how to identify the correct revenue village across the Una Siwalik, Soan Valley and Satluj Basin, check Jamabandi access and interpret the dated HimBhoomi map-status figures.',
    'हिमाचल प्रदेश सांख्यिकी वर्ष-पुस्तिका 2025–26 (31 मार्च 2026) के अनुसार ऊना जिले में 5 तहसील और 7 उप-तहसील हैं। यह मार्गदर्शिका ऊना शिवालिक, सोआन घाटी और सतलुज बेसिन में सही राजस्व गाँव पहचानने, जमाबंदी देखने और हिमभूमि के दिनांकित भू-नक्शा आँकड़ों को समझने में मदद करती है।',
  );

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: t('Una Jamabandi and BhuNaksha', 'ऊना जमाबंदी और भू-नक्शा'),
    description,
    dateModified: '2026-12-15',
    inLanguage: hi ? 'hi-IN' : 'en-IN',
    about: {
      '@type': 'AdministrativeArea',
      name: 'Una',
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Himachal Pradesh, India' },
    },
  };

  const faqs = [
    { q: t('Can I check Jamabandi online for every Una village?', 'क्या ऊना के हर गाँव की जमाबंदी ऑनलाइन देख सकते हैं?'), a: t('Online access is not guaranteed for every village. Search the specific revenue village through HimLand Check first. If no record appears, check the official HimBhoomi portal or ask the local revenue office; availability can vary by village and settlement status.', 'हर गाँव के लिए ऑनलाइन उपलब्धता की गारंटी नहीं है। पहले HimLand Check पर संबंधित राजस्व गाँव खोजें। रिकॉर्ड न मिले तो सरकारी हिमभूमि पोर्टल या स्थानीय राजस्व कार्यालय से पुष्टि करें; उपलब्धता गाँव और सेटलमेंट स्थिति के अनुसार बदल सकती है।') },
    { q: t('How do I choose the correct Una tehsil and revenue village?', 'ऊना में सही तहसील और राजस्व गाँव कैसे चुनें?'), a: t('Use the tehsil and revenue-village name printed on the latest Jamabandi. A familiar town, valley, pilgrimage place or industrial centre is not a substitute for the exact revenue-village entry.', 'नवीनतम जमाबंदी पर दी गई तहसील और राजस्व गाँव का नाम चुनें। परिचित कस्बा, घाटी, तीर्थस्थल या औद्योगिक केंद्र सटीक राजस्व गाँव की प्रविष्टि का विकल्प नहीं है।') },
    { q: t('Why is my Una village or Khasra missing from BhuNaksha?', 'मेरा ऊना गाँव या खसरा भू-नक्शा में क्यों नहीं दिख रहा है?'), a: t('First try the HimLand Check BhuNaksha map: select Una, the recorded tehsil and revenue village, then search the Khasra number on your Jamabandi. If it is unavailable, confirm the village spelling and revenue unit, then check the official HimBhoomi map-status dashboard or local revenue office.', 'पहले HimLand Check भू-नक्शा खोलें: ऊना, दर्ज तहसील और राजस्व गाँव चुनें, फिर जमाबंदी में दिया खसरा नंबर खोजें। उपलब्ध न हो तो गाँव की वर्तनी और राजस्व इकाई जाँचें, फिर सरकारी हिमभूमि मैप-स्टेटस डैशबोर्ड या स्थानीय राजस्व कार्यालय से पुष्टि करें।') },
    { q: t('Why do Una village totals differ across official sources?', 'आधिकारिक स्रोतों में ऊना के गाँवों की संख्या अलग क्यों है?'), a: t('The 17 January 2026 HimBhoomi dashboard snapshot reports 868 villages. The 2011 Census District Handbook records 848 villages: 790 inhabited and 58 uninhabited. These are different datasets and reference dates; the digitisation chart uses only the dated HimBhoomi total.', '17 जनवरी 2026 के हिमभूमि डैशबोर्ड स्नैपशॉट में 868 गाँव दर्ज हैं। 2011 की जनगणना जिला पुस्तिका में 848 गाँव दर्ज हैं: 790 आबाद और 58 अनाबाद। ये अलग डेटा सेट और संदर्भ तिथियाँ हैं; डिजिटलीकरण चार्ट केवल दिनांकित हिमभूमि कुल पर आधारित है।') }
  ];

  return (
    <article className="una-district-page">
      <JsonLd data={structuredData} />
      <section className="relative isolate overflow-hidden border-b border-[#e7e1d5] bg-[#f4f1e9]">
        <div className="container max-w-7xl py-8 sm:py-12">
          <Breadcrumbs trail={breadcrumbTrail} className="mb-6" />
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[.18em] text-primary">{t('Una district · Himachal Pradesh', 'ऊना जिला · हिमाचल प्रदेश')}</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#172f3d] sm:text-5xl lg:text-6xl">{t('Una Jamabandi Nakal & BhuNaksha Map Online', 'ऊना जमाबंदी नकल और भू-नक्शा ऑनलाइन')}</h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#405968] sm:text-xl">{description}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/search" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <FileSearch className="size-4" /> {t('Search Jamabandi', 'जमाबंदी खोजें')} <ArrowRight className="size-4" />
                </Link>
                <Link href="/map?district=Una" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#cbd6d0] bg-white px-5 py-3 text-sm font-semibold text-[#214d42]">
                  <MapPinned className="size-4" /> {t('Open Una map', 'ऊना नक्शा खोलें')}
                </Link>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[34rem]">
              <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white p-5 shadow-[0_18px_48px_rgba(23,47,61,.12)] sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[.16em] text-primary">{t('District locator illustration', 'जिला लोकेटर चित्र')}</p>
                    <h2 className="mt-1 text-2xl font-semibold text-[#102b4e] sm:text-3xl">{t('Una', 'ऊना')}</h2>
                  </div>
                  <span className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">HP · IN</span>
                </div>
                <div className="mt-4 flex items-center justify-center overflow-hidden rounded-2xl bg-white px-3 py-2">
                  <Image src="/images/una-district-map.webp" alt={t('Illustrative Una district locator graphic in Himachal Pradesh; not an official boundary or cadastral map', 'हिमाचल प्रदेश में ऊना जिले का सांकेतिक लोकेटर चित्र; आधिकारिक सीमा या भूकर नक्शा नहीं')} width={480} height={320} priority sizes="(max-width: 768px) 100vw, 520px" className="h-auto max-h-[23rem] w-full object-contain" />
                </div>
                <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"><Info className="mt-0.5 size-4 shrink-0" />{t('Illustration only. For village and parcel map availability, use the official status dashboard linked below.', 'केवल सांकेतिक चित्र। गाँव और खसरा नक्शे की उपलब्धता के लिए नीचे दिया सरकारी स्टेटस डैशबोर्ड देखें।')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DistrictSectionNav locale={locale} />

      <div className="container max-w-7xl py-8 sm:py-12">
        <section aria-labelledby="una-coverage">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[.14em] text-primary">{t('HimBhoomi dashboard snapshot', 'हिमभूमि डैशबोर्ड स्नैपशॉट')}</p>
              <h2 id="una-coverage" className="mt-2 text-2xl font-semibold sm:text-3xl">{t('Una BhuNaksha digitisation and georeferencing status (HimBhoomi)', 'हिमभूमि पर ऊना भू-नक्शा डिजिटलीकरण और जियोरेफरेंसिंग स्थिति')}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{t('The 17 January 2026 dashboard import records 849 of 868 villages as digitised: 817 are georeferenced and 32 are digitised but not georeferenced; 19 are not digitised. The dashboard lists 12 map-status units, while the current statistical yearbook separately lists 5 tehsils and 7 sub-tehsils.', '17 जनवरी 2026 के डैशबोर्ड आयात में 868 गाँवों में से 849 डिजिटाइज़ दर्ज हैं: 817 जियोरेफरेंस हैं और 32 डिजिटाइज़ हैं लेकिन जियोरेफरेंस नहीं; 19 डिजिटाइज़ नहीं हैं। डैशबोर्ड में 12 मैप-स्टेटस इकाइयाँ हैं, जबकि वर्तमान सांख्यिकी वर्ष-पुस्तिका अलग से 5 तहसील और 7 उप-तहसील सूचीबद्ध करती है।')}</p>
            </div>
            <p className="rounded-lg border border-amber-500/30 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-950">{t('Historical snapshot · 17 January 2026', 'पुराना स्नैपशॉट · 17 जनवरी 2026')}</p>
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
            <div className="rounded-2xl border border-border/70 bg-card p-4 sm:p-5">
              <h3 className="font-semibold text-foreground">{t('Revenue villages by digitisation status (849 of 868 villages)', 'डिजिटलीकरण स्थिति के अनुसार राजस्व गाँव (868 में से 849 गाँव)')}</h3>
              <p className="mb-2 text-xs text-muted-foreground">{t('HimBhoomi dashboard import dated 17 January 2026', 'हिमभूमि डैशबोर्ड आयात: 17 जनवरी 2026')}</p>
              <UnaCoverageChart locale={locale} />
            </div>
            <div className="grid content-center gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <div className="rounded-xl border bg-card p-4"><p className="text-2xl font-semibold text-emerald-700">817</p><p className="mt-1 font-semibold">{t('Georeferenced', 'जियोरेफरेंस किए गए')}</p><p className="mt-1 text-sm text-muted-foreground">{t('94.12% of 868 dashboard villages', '868 डैशबोर्ड गाँवों का 94.12%')}</p></div>
              <div className="rounded-xl border bg-card p-4"><p className="text-2xl font-semibold text-amber-700">32</p><p className="mt-1 font-semibold">{t('Digitised, not georeferenced', 'डिजिटाइज़, जियोरेफरेंस नहीं')}</p><p className="mt-1 text-sm text-muted-foreground">{t('3.77% of digitised villages; 3.69% of all 868 villages', 'डिजिटाइज़ गाँवों का 3.77%; कुल 868 गाँवों का 3.69%')}</p></div>
              <div className="rounded-xl border bg-card p-4"><p className="text-2xl font-semibold text-slate-600">19</p><p className="mt-1 font-semibold">{t('Not digitised in this import', 'इस आयात में डिजिटाइज़ नहीं')}</p></div>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground"><a href={MAP_STATUS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">{t('View the village-level status on HimBhoomi', 'हिमभूमि पर गाँव-स्तरीय स्थिति देखें')}</a></p>
        </section>

        <section className="mt-8" aria-labelledby="una-quick-tasks">
          <div className="mb-4">
            <p className="text-sm font-semibold uppercase tracking-[.14em] text-primary">{t('Una land-record tools', 'ऊना भूमि रिकॉर्ड टूल')}</p>
            <h2 id="una-quick-tasks" className="mt-2 text-2xl font-semibold sm:text-3xl">{t('What do you need to find?', 'आप क्या खोजना चाहते हैं?')}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{t('Start with the task you need. The sections below explain the district-specific steps and limitations.', 'अपनी ज़रूरत के अनुसार शुरुआत करें। नीचे दिए गए अनुभाग जिले से जुड़े चरण और सीमाएँ समझाते हैं।')}</p>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <Link href="/search?districtCode=Una" className="group rounded-2xl border border-[#174f43]/20 bg-[#f5f8f5] p-5 transition hover:-translate-y-0.5 hover:shadow-md">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#d2e6dc] text-[#174f43]"><FileSearch className="size-5" /></span>
              <h3 className="mt-3 font-semibold text-[#183b32]">{t('Find Jamabandi / Nakal', 'जमाबंदी / नकल खोजें')}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#53675f]">{t('Choose the revenue village and look up available Jamabandi records.', 'राजस्व गाँव चुनें और उपलब्ध जमाबंदी रिकॉर्ड खोजें।')}</p>
              <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#174f43]">{t('Search records', 'रिकॉर्ड खोजें')} <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span>
            </Link>
            <Link href="/map?district=Una" className="group rounded-2xl border border-[#263e60]/20 bg-[#f5f7fa] p-5 transition hover:-translate-y-0.5 hover:shadow-md">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#d5e1f0] text-[#263e60]"><MapPinned className="size-5" /></span>
              <h3 className="mt-3 font-semibold text-[#1e3553]">{t('Locate a Khasra on BhuNaksha', 'भू-नक्शा पर खसरा देखें')}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#40536b]">{t('Open the map, select the revenue village and inspect available parcel boundaries.', 'नक्शा खोलें, राजस्व गाँव चुनें और उपलब्ध भूखंड सीमाएँ देखें।')}</p>
              <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#263e60]">{t('Open Una map', 'ऊना नक्शा खोलें')} <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span>
            </Link>
            <Link href="/circle-rate" className="group rounded-2xl border border-[#65415f]/20 bg-[#faf7fa] p-5 transition hover:-translate-y-0.5 hover:shadow-md">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#e5d6e3] text-[#65415f]"><Building2 className="size-5" /></span>
              <h3 className="mt-3 font-semibold text-[#4e344b]">{t('Check land circle rates', 'भूमि सर्किल रेट देखें')}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#685968]">{t('Find the applicable location and land-category rate, then verify the current schedule.', 'लागू स्थान और भूमि श्रेणी की दर खोजें, फिर वर्तमान सरकारी सूची से पुष्टि करें।')}</p>
              <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#65415f]">{t('Check rates', 'दरें देखें')} <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span>
            </Link>
          </div>
        </section>

        <section className="mt-12 grid gap-5 lg:grid-cols-[1.1fr_.9fr]" aria-labelledby="una-administration">
          <div className="relative overflow-hidden rounded-2xl border border-[#263e60]/20 bg-white shadow-[0_14px_36px_rgba(25,48,77,.10)]">
            <div className="relative overflow-hidden bg-[#eaf0f8] px-5 py-5 text-[#1e3553] sm:px-7 sm:py-6">
              <div className="absolute -right-8 -top-12 size-40 rounded-full border-[22px] border-white/10" />
              <div className="relative flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-[#d5e1f0]"><Building2 className="size-6" /></span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#425b7a]">{t('Una · Revenue administration', 'ऊना · राजस्व प्रशासन')}</p>
                  <h2 id="una-administration" className="mt-1 text-2xl font-semibold">{t('Tehsils and sub-tehsils in Una district', 'ऊना जिले की तहसीलें और उप-तहसीलें')}</h2>
                </div>
              </div>
              <p className="relative mt-3 max-w-xl text-sm leading-relaxed text-[#40536b]">{t('Choose the revenue unit recorded for your village—not simply the nearest town.', 'अपने गाँव के लिए दर्ज राजस्व इकाई चुनें—केवल निकटतम कस्बे के आधार पर नहीं।')}</p>
            </div>
            <div className="p-5 sm:p-7">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[#dce4ee] bg-[#f5f7fa] p-4">
                  <p className="text-3xl font-bold tracking-tight text-[#263e60] tabular-nums">7</p>
                  <p className="mt-1 text-sm font-semibold text-[#263e60]">{t('Tehsils', 'तहसील')}</p>
                </div>
                <div className="rounded-xl border border-[#dce4ee] bg-[#f5f7fa] p-4">
                  <p className="text-3xl font-bold tracking-tight text-[#263e60] tabular-nums">7</p>
                  <p className="mt-1 text-sm font-semibold text-[#263e60]">{t('Sub-tehsils', 'उप-तहसील')}</p>
                </div>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#dce4ee] bg-[#f5f7fa] p-4">
                  <p className="font-semibold text-[#263e60]">{t('Tehsils (5)', 'तहसीलें (5)')}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#40536b]">{t('Una · Amb · Bangana · Haroli · Ghanari', 'ऊना · अंब · बंगाणा · हरोली · घनारी')}</p>
                </div>
                <div className="rounded-xl border border-[#dce4ee] bg-[#f5f7fa] p-4">
                  <p className="font-semibold text-[#263e60]">{t('Sub-tehsils (7)', 'उप-तहसीलें (7)')}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#40536b]">{t('Basdehra at Mehatpur · Ispur · Dulaher · Jhol · Bihru Kalan · Gagret at Kaloh · Bharwain', 'बसदेहरा एट मेहतपुर · इसपुर · दुलैहर · झोल · बिहरू कलां · गगरेट एट कलोह · भरवाईं')}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t('Reported by the Una district administration directory (administrative position: 31 March 2026). For a land-record search, use the tehsil/revenue unit printed on the latest Jamabandi or shown in the portal.', 'ऊना जिला प्रशासन निर्देशिका के अनुसार (प्रशासनिक स्थिति: 31 मार्च 2026)। भूमि रिकॉर्ड खोजते समय नवीनतम जमाबंदी या पोर्टल में दर्ज तहसील/राजस्व इकाई चुनें।')}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/search" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#263e60] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#1d304b]">{t('Find village Jamabandi', 'गाँव की जमाबंदी खोजें')} <ArrowRight className="size-4" /></Link>
                <Link href="/map?district=Una" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#cbd5e1] bg-white px-4 py-3 text-sm font-semibold text-[#263e60]">{t('Open Una map', 'ऊना नक्शा खोलें')}</Link>
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-[#174f43]/20 bg-white shadow-[0_14px_36px_rgba(20,63,53,.12)]">
            <div className="relative overflow-hidden bg-[#e8f2ed] px-5 py-5 text-[#174f43] sm:px-7 sm:py-6">
              <div className="absolute -right-8 -top-12 size-40 rounded-full border-[22px] border-white/10" />
              <div className="relative flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-[#d2e6dc]"><FileSearch className="size-6" /></span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#376b5b]">{t('Start here · Una', 'यहाँ से शुरू करें · ऊना')}</p>
                  <h2 id="una-jamabandi-guide" className="mt-1 text-2xl font-semibold">{t('How to check Una Jamabandi Nakal and Shajra Nasb online', 'ऊना जमाबंदी नकल और शजरा-नस्ब ऑनलाइन कैसे देखें')}</h2>
                </div>
              </div>
              <p className="relative mt-3 max-w-xl text-sm leading-relaxed text-[#405f54]">{t('Use HimLand Check to reach the village-level record search, then complete the official record lookup.', 'गाँव-स्तरीय रिकॉर्ड खोज तक पहुँचने के लिए HimLand Check का उपयोग करें, फिर सरकारी रिकॉर्ड खोज पूरी करें।')}</p>
            </div>
            <div className="p-5 sm:p-7">
              <ol className="grid gap-3 sm:grid-cols-3">
                <li className="rounded-xl border border-[#dce8e2] bg-[#f5f8f5] p-4">
                  <span className="flex size-8 items-center justify-center rounded-full bg-[#174f43] text-sm font-bold text-white">1</span>
                  <h3 className="mt-3 font-semibold text-[#183b32]">{t('Choose location', 'स्थान चुनें')}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#53675f]">{t('Select Una, the recorded tehsil and your revenue village.', 'ऊना, दर्ज तहसील और अपना राजस्व गाँव चुनें।')}</p>
                </li>
                <li className="rounded-xl border border-[#dce8e2] bg-[#f5f8f5] p-4">
                  <span className="flex size-8 items-center justify-center rounded-full bg-[#174f43] text-sm font-bold text-white">2</span>
                  <h3 className="mt-3 font-semibold text-[#183b32]">{t('Select the record', 'रिकॉर्ड चुनें')}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#53675f]">{t('Choose an available Jamabandi year and use Khewat, Khatauni or Khasra details when asked.', 'उपलब्ध जमाबंदी वर्ष चुनें और पूछे जाने पर खेवट, खतौनी या खसरा विवरण दें।')}</p>
                </li>
                <li className="rounded-xl border border-[#dce8e2] bg-[#f5f8f5] p-4">
                  <span className="flex size-8 items-center justify-center rounded-full bg-[#174f43] text-sm font-bold text-white">3</span>
                  <h3 className="mt-3 font-semibold text-[#183b32]">{t('Open the Nakal', 'नकल खोलें')}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#53675f]">{t('Complete the official CAPTCHA. The record is fetched from the government system.', 'सरकारी CAPTCHA पूरा करें। रिकॉर्ड सरकारी सिस्टम से प्राप्त होता है।')}</p>
                </li>
              </ol>
              <div className="mt-5 flex flex-col gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950 sm:flex-row sm:items-center sm:justify-between">
                <p className="leading-relaxed">{t('Village/year availability varies. HimLand Check does not issue certified copies.', 'गाँव और वर्ष के अनुसार उपलब्धता बदलती है। HimLand Check प्रमाणित प्रतियाँ जारी नहीं करता।')}</p>
                <a href={JAMABANDI_URL} target="_blank" rel="noopener noreferrer" className="shrink-0 font-semibold underline underline-offset-4">{t('Official portal', 'सरकारी पोर्टल')} ↗</a>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/search?districtCode=Una" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#174f43] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#103d33]">{t('Search Una Jamabandi', 'ऊना जमाबंदी खोजें')} <ArrowRight className="size-4" /></Link>
                <Link href="/check" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#cbd8d1] bg-white px-4 py-3 text-sm font-semibold text-[#174f43]">{t('Check a downloaded Nakal', 'डाउनलोड की गई नकल जाँचें')}</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="una-circle-rates">
          <div className="relative overflow-hidden rounded-2xl border border-[#65415f]/20 bg-white shadow-[0_14px_36px_rgba(67,42,65,.10)]">
            <div className="relative overflow-hidden bg-[#f2eaf1] px-5 py-5 text-[#50334b] sm:px-7 sm:py-6">
              <div className="absolute -right-8 -top-12 size-40 rounded-full border-[22px] border-white/10" />
              <div className="relative flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-[#e5d6e3]"><Building2 className="size-6" /></span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#76546f]">{t('Before registration · Una', 'पंजीकरण से पहले · ऊना')}</p>
                  <h2 id="una-circle-rates" className="mt-1 text-2xl font-semibold">{t('Una land circle rates', 'ऊना भूमि सर्किल रेट')}</h2>
                </div>
              </div>
              <p className="relative mt-3 max-w-2xl text-sm leading-relaxed text-[#685568]">{t('There is no single rate for the whole district. Start with the location and registration details for the land.', 'पूरे जिले के लिए एक ही दर नहीं है। जमीन के स्थान और पंजीकरण विवरण से शुरुआत करें।')}</p>
            </div>
            <div className="p-5 sm:p-7">
              <ol className="grid gap-3 sm:grid-cols-3">
                <li className="rounded-xl border border-[#e8dfe7] bg-[#faf7fa] p-4">
                  <span className="flex size-8 items-center justify-center rounded-full bg-[#65415f] text-sm font-bold text-white">1</span>
                  <h3 className="mt-3 font-semibold text-[#4e344b]">{t('Select location', 'स्थान चुनें')}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#685968]">{t('Choose Una and the relevant registration office or area.', 'ऊना और संबंधित पंजीकरण कार्यालय या क्षेत्र चुनें।')}</p>
                </li>
                <li className="rounded-xl border border-[#e8dfe7] bg-[#faf7fa] p-4">
                  <span className="flex size-8 items-center justify-center rounded-full bg-[#65415f] text-sm font-bold text-white">2</span>
                  <h3 className="mt-3 font-semibold text-[#4e344b]">{t('Match land category', 'भूमि श्रेणी मिलाएँ')}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#685968]">{t('Check the applicable location and land-use/category entry; rates can differ within a tehsil.', 'लागू स्थान और भूमि उपयोग/श्रेणी की प्रविष्टि देखें; एक तहसील में भी दरें अलग हो सकती हैं।')}</p>
                </li>
                <li className="rounded-xl border border-[#e8dfe7] bg-[#faf7fa] p-4">
                  <span className="flex size-8 items-center justify-center rounded-full bg-[#65415f] text-sm font-bold text-white">3</span>
                  <h3 className="mt-3 font-semibold text-[#4e344b]">{t('Verify effective date', 'प्रभावी तारीख जाँचें')}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#685968]">{t('Confirm the schedule year and effective date before using a rate for a transaction.', 'लेन-देन में दर उपयोग करने से पहले सूची का वर्ष और प्रभावी तारीख जाँचें।')}</p>
                </li>
              </ol>
              <div className="mt-5 flex flex-col gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950 sm:flex-row sm:items-center sm:justify-between">
                <p className="leading-relaxed">{t('Use the official schedule as the final reference. Do not apply a rate from another tehsil or category.', 'अंतिम पुष्टि के लिए सरकारी दर-सूची देखें। दूसरी तहसील या श्रेणी की दर लागू न करें।')}</p>
                <a href={MEGH_URL} target="_blank" rel="noopener noreferrer" className="shrink-0 font-semibold underline underline-offset-4">{t('Official MEGH / NGDRS', 'सरकारी MEGH / NGDRS')} ↗</a>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/circle-rate" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#65415f] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#50334b]">{t('Check circle rates with HimLand Check', 'HimLand Check से सर्किल रेट देखें')} <ArrowRight className="size-4" /></Link>
                <a href={MEGH_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#decfdd] bg-white px-4 py-3 text-sm font-semibold text-[#65415f]">{t('Open government schedule', 'सरकारी दर-सूची खोलें')}</a>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="una-revenue-context">
          <div className="mb-5"><p className="text-sm font-semibold uppercase tracking-[.14em] text-primary">{t('Una district profile', 'ऊना जिला परिचय')}</p><h2 id="una-revenue-context" className="mt-2 text-2xl font-semibold sm:text-3xl">{t('Una: why the revenue location matters', 'ऊना: राजस्व स्थान की सही पहचान क्यों ज़रूरी है')}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{t('Una is a transition district between the Shivalik foothills and the Punjab plains. The Census District Handbook describes three physical sub-regions: Una Siwalik, Soan Valley and the Satluj Basin. A property described by a familiar regional, pilgrimage, town or industrial name may fall under a different revenue village than expected. Confirm the exact village and tehsil on the Jamabandi before searching or comparing land records.', 'ऊना शिवालिक की तलहटी और पंजाब के मैदानी क्षेत्र के बीच स्थित संक्रमण जिला है। जनगणना जिला पुस्तिका इसके तीन भौतिक उप-क्षेत्र बताती है: ऊना शिवालिक, सोआन घाटी और सतलुज बेसिन। किसी परिचित क्षेत्रीय, तीर्थ, कस्बाई या औद्योगिक नाम से बताई गई संपत्ति अपेक्षा से अलग राजस्व गाँव में हो सकती है। भूमि रिकॉर्ड खोजने या तुलना करने से पहले जमाबंदी में दर्ज सटीक गाँव और तहसील की पुष्टि करें।')}</p></div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[#174f43]/20 bg-[#f5f8f5] p-5 sm:p-6"><h3 className="text-lg font-semibold text-[#183b32]">{t('Una Siwalik and the hill settlements', 'ऊना शिवालिक और पहाड़ी बस्तियाँ')}</h3><p className="mt-2 text-sm leading-relaxed text-[#53675f]">{t('The Siwalik sub-region includes hill ranges and dhars around the district. Sola Singhi (also known locally as Jaswan or Chintpurni Dhar), Chaumukhi Dhar, Dhionsar Dhar and Ramgarh Ki Dhar are geographic references. A ridge, temple or settlement name helps with orientation but does not identify the cadastral revenue village. Check the Jamabandi village and tehsil.', 'शिवालिक उप-क्षेत्र में जिले की पहाड़ी श्रेणियाँ और धारें शामिल हैं। सोला सिंगी (जिसे स्थानीय रूप से जसवां या चिंतपूर्णी धार भी कहा जाता है), चौमुखी धार, धियोंसर धार और रामगढ़ की धार भौगोलिक संदर्भ हैं। पहाड़ी धार, मंदिर या बस्ती का नाम दिशा समझने में मदद करता है, लेकिन भू-अभिलेख वाला राजस्व गाँव नहीं बताता। जमाबंदी में गाँव और तहसील जाँचें।')}</p></div>
            <div className="rounded-2xl border border-[#263e60]/20 bg-[#f5f7fa] p-5 sm:p-6"><h3 className="text-lg font-semibold text-[#1e3553]">{t('Soan (Swan) Valley', 'सोआन (स्वां) घाटी')}</h3><p className="mt-2 text-sm leading-relaxed text-[#40536b]">{t('The Soan/Swan river valley extends across parts of several revenue tehsils, including Una, Haroli, Amb and Bangana areas. The river is a major local drainage feature and eventually joins the Satluj beyond the district. A Soan Valley address alone is not enough to identify a parcel: use the exact revenue village and tehsil in the land record.', 'सोआन/स्वां नदी की घाटी ऊना, हरोली, अंब और बंगाणा क्षेत्रों सहित कई राजस्व तहसीलों के हिस्सों में फैली है। यह स्थानीय जल-निकास की प्रमुख विशेषता है और जिले से बाहर सतलुज में मिलती है। केवल सोआन घाटी का पता भूखंड की पहचान के लिए पर्याप्त नहीं है: भूमि रिकॉर्ड में दर्ज राजस्व गाँव और तहसील का उपयोग करें।')}</p></div>
            <div className="rounded-2xl border border-[#65415f]/20 bg-[#faf7fa] p-5 sm:p-6"><h3 className="text-lg font-semibold text-[#4e344b]">{t('Satluj Basin and eastern Una', 'सतलुज बेसिन और पूर्वी ऊना')}</h3><p className="mt-2 text-sm leading-relaxed text-[#685968]">{t('The eastern and south-eastern parts include drainage towards the Satluj basin, with Lunkhar Khad among the local drainage channels. The river basin, khad or nearby village cluster can help describe the landscape, but none is a substitute for the cadastral village and Khasra reference.', 'पूर्वी और दक्षिण-पूर्वी हिस्सों का जल-निकास सतलुज बेसिन की ओर है; लुंखर खड्ड स्थानीय जल-निकास धाराओं में से एक है। नदी बेसिन, खड्ड या पास की बस्ती भू-दृश्य समझने में मदद कर सकती है, लेकिन इनमें से कोई भी भूकर गाँव और खसरा संदर्भ का विकल्प नहीं है।')}</p></div>
            <div className="rounded-2xl border border-[#263e60]/20 bg-[#f5f7fa] p-5 sm:p-6"><h3 className="text-lg font-semibold text-[#1e3553]">{t('District profile and historical figures', 'जिला परिचय और ऐतिहासिक आँकड़े')}</h3><p className="mt-2 text-sm leading-relaxed text-[#40536b]">{t('Una covers 1,540 sq km. The 2011 Census recorded 521,173 residents: 476,260 rural and 44,913 urban. The sex ratio was 976 and population density 338 persons per sq km. Literacy was 86.53% (male 91.89%, female 81.11%). These are historical Census-era figures, not current estimates. The 2025–26 Statistical Year Book lists 5 tehsils and 7 sub-tehsils; development blocks are a separate administrative unit.', 'ऊना का क्षेत्रफल 1,540 वर्ग किमी है। 2011 की जनगणना में 5,21,173 निवासी दर्ज थे: 4,76,260 ग्रामीण और 44,913 शहरी। लिंगानुपात 976 और जनसंख्या घनत्व 338 व्यक्ति प्रति वर्ग किमी था। साक्षरता 86.53% (पुरुष 91.89%, महिला 81.11%) थी। ये जनगणना काल के ऐतिहासिक आँकड़े हैं, वर्तमान अनुमान नहीं। 2025–26 सांख्यिकी वर्ष-पुस्तिका में जिले की 5 तहसील और 7 उप-तहसील हैं; विकास खंड अलग प्रशासनिक इकाई हैं।')}</p></div>
          </div>
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">{t('Village-count note: the 17 January 2026 HimBhoomi dashboard snapshot reports 868 villages. The 2011 Census District Handbook records 848 villages (790 inhabited and 58 uninhabited). The dashboard and Census use different datasets and reference dates; the chart above uses only the HimBhoomi snapshot denominator.', 'गाँवों की संख्या पर ध्यान दें: 17 जनवरी 2026 के हिमभूमि डैशबोर्ड स्नैपशॉट में 868 गाँव दर्ज हैं। 2011 की जनगणना जिला पुस्तिका में 848 गाँव (790 आबाद और 58 अनाबाद) दर्ज हैं। डैशबोर्ड और जनगणना अलग डेटा सेट तथा संदर्भ तिथियाँ उपयोग करते हैं; ऊपर का चार्ट केवल हिमभूमि स्नैपशॉट के कुल पर आधारित है।')}</div>
        </section>

        <section className="mt-12" aria-labelledby="una-faq">
          <h2 id="una-faq" className="text-2xl font-semibold sm:text-3xl">{t('Frequently asked questions', 'अक्सर पूछे जाने वाले सवाल')}</h2>
          <div className="mt-5 divide-y rounded-2xl border bg-card px-5">
            {faqs.map(({ q, a }) => (
              <details key={q} className="py-4">
                <summary className="cursor-pointer font-semibold">{q}</summary>
                <p className="mt-2 max-w-4xl text-sm leading-relaxed text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <DistrictInterlinks current="una" locale={locale} />

        <section className="mt-12 grid gap-5 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border bg-card p-5 sm:p-7">
            <div className="flex items-center gap-3"><BookOpen className="size-6 text-primary" /><h2 id="una-sources" className="text-xl font-semibold">{t('Sources and data dates', 'स्रोत और डेटा की तारीखें')}</h2></div>
            <ul className="mt-4 space-y-3 text-sm">
              <li><a href="https://hpuna.nic.in/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Una District Administration', 'ऊना जिला प्रशासन')}</a> <span className="text-muted-foreground">— {t('district administration and local notices', 'जिला प्रशासन और स्थानीय सूचनाएँ')}</span></li>
              <li><a href="https://hpuna.nic.in/tehsil-sub-tehsil/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Una tehsils and sub-tehsils', 'ऊना की तहसीलें और उप-तहसीलें')}</a></li>
              <li><a href="https://hpuna.nic.in/demography/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Una district demography', 'ऊना जिले की जनसांख्यिकी')}</a></li>
              <li><a href="https://hpuna.nic.in/about-district/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Una district homepage and geographic overview', 'ऊना जिला वेबसाइट और भौगोलिक परिचय')}</a></li>
              <li><a href="https://econstats.hp.gov.in/wp-content/uploads/2026/11/Statistical-Year-Book-2025-26.pdf" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('HP Statistical Year Book 2025–26', 'हिमाचल प्रदेश सांख्यिकी वर्ष-पुस्तिका 2025–26')}</a> — {t('administrative position as at 31 March 2026', '31 मार्च 2026 की प्रशासनिक स्थिति')}</li>
              <li><a href="https://hpuna.nic.in/document/handbook-census-2011-una/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Una District Census Handbook 2011', 'ऊना जिला जनगणना पुस्तिका 2011')}</a></li>
              <li><a href="https://hpsamb.hp.gov.in/una_home" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Una agriculture and geographic zones', 'ऊना के कृषि और भौगोलिक क्षेत्र')}</a></li>
              <li><a href={MAP_STATUS_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('HimBhoomi map-status dashboard', 'हिमभूमि मैप-स्टेटस डैशबोर्ड')}</a> <span className="text-muted-foreground">— {t('map figures imported 17 January 2026', '17 जनवरी 2026 को आयात किए गए नक्शा आँकड़े')}</span></li>
              <li><a href={JAMABANDI_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('HimBhoomi citizen portal', 'हिमभूमि नागरिक पोर्टल')}</a> <span className="text-muted-foreground">— {t('Jamabandi and Shajra Nasb access', 'जमाबंदी और शजरा-नस्ब उपलब्धता')}</span></li>
              <li><a href="https://himachal.nic.in/en-IN/RevenueDepartment" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Himachal Pradesh Revenue Department', 'हिमाचल प्रदेश राजस्व विभाग')}</a></li>
              <li><a href={MEGH_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">MEGH / NGDRS Himachal Pradesh</a> <span className="text-muted-foreground">— {t('registration and circle-rate services', 'पंजीकरण और सर्किल रेट सेवाएँ')}</span></li>
            </ul>

            <div className="mt-4 flex items-center gap-2 border-t pt-4 text-xs text-muted-foreground"><CalendarDays className="size-4" />{t('Page reviewed', 'पृष्ठ समीक्षा')}: {reviewed}</div>
          </div>
          <aside className="rounded-2xl border border-primary/15 bg-primary/[.045] p-5 sm:p-7">
            <h2 id="una-about" className="text-xl font-semibold">{t('About this information', 'इस जानकारी के बारे में')}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t('HimLand Check is an independent information resource, not a Himachal Pradesh Government website. It does not issue certified records, title opinions or official demarcation orders. Confirm current entries and schedules with the relevant Revenue or Registration Office.', 'HimLand Check एक स्वतंत्र सूचना मंच है, हिमाचल प्रदेश सरकार की वेबसाइट नहीं। यह प्रमाणित रिकॉर्ड, टाइटल राय या आधिकारिक निशानदेही आदेश जारी नहीं करता। वर्तमान प्रविष्टियों और दर-सूचियों की पुष्टि संबंधित राजस्व या पंजीकरण कार्यालय से करें।')}</p>
          </aside>
        </section>
      </div>
    </article>
  );
}
