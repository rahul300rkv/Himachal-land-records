import type { Metadata } from 'next';
import Image from 'next/image';
import { ShimlaCoverageChart } from './ShimlaCoverageChart';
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
    path: '/districts/shimla',
    title: hi
      ? 'शिमला जमाबंदी और भू-नक्शा | तहसील, गाँव व सर्किल रेट'
      : 'Shimla Jamabandi Nakal & BhuNaksha Map Online (2026 Guide)',
    description: hi
      ? 'शिमला की 17 तहसीलों और 10 उप-तहसीलों की जानकारी, भू-नक्शा डिजिटलीकरण के दिनांकित आँकड़े और जमाबंदी व सर्किल रेट के आधिकारिक लिंक।'
      : 'Check Shimla district Jamabandi Nakal, Shajra Nasb, BhuNaksha cadastral maps, and NGDRS circle rates across all 17 tehsils and 10 sub-tehsils in Himachal Pradesh.',
  });
}

export default async function ShimlaDistrictPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const hi = locale === 'hi';
  const t = (en: string, hindi: string) => hi ? hindi : en;
  const reviewed = '15 December 2026';

  const breadcrumbTrail = [
    { name: t('Home', 'होम'), href: '/' },
    { name: t('Shimla', 'शिमला'), href: '/districts/shimla' },
  ];

  const description = t(
    'Shimla district has 17 tehsils and 10 sub-tehsils, as listed in the current district administration directory. This page explains how to identify the correct revenue village across its valley and mountain regions, check Jamabandi access and interpret the district’s dated BhuNaksha map-status figures.',
    'वर्तमान जिला प्रशासन निर्देशिका के अनुसार शिमला जिले में 17 तहसील और 10 उप-तहसील हैं। यहाँ घाटियों और पर्वतीय क्षेत्रों में सही राजस्व गाँव पहचानने, जमाबंदी देखने और भू-नक्शा स्थिति के दिनांकित जिला आँकड़ों को समझने की जानकारी है।',
  );

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: t('Shimla Jamabandi and BhuNaksha', 'शिमला जमाबंदी और भू-नक्शा'),
    description,
    dateModified: '2026-12-15',
    inLanguage: hi ? 'hi-IN' : 'en-IN',
    about: {
      '@type': 'AdministrativeArea',
      name: 'Shimla',
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Himachal Pradesh, India' },
    },
  };

  const faqs = [
    { q: t('Can I check Jamabandi online for every Shimla village?', 'क्या शिमला के हर गाँव की जमाबंदी ऑनलाइन देख सकते हैं?'), a: t('Online access is not guaranteed for every village. Search the specific revenue village through HimLand Check first. If no record appears, check the official HimBhoomi portal or ask the local revenue office; availability can vary by village and settlement status.', 'हर गाँव के लिए ऑनलाइन उपलब्धता की गारंटी नहीं है। पहले HimLand Check पर संबंधित राजस्व गाँव खोजें। रिकॉर्ड न मिले तो सरकारी हिमभूमि पोर्टल या स्थानीय राजस्व कार्यालय से पुष्टि करें; उपलब्धता गाँव और सेटलमेंट स्थिति के अनुसार बदल सकती है।') },
    { q: t('How do I choose the correct Shimla tehsil and revenue village?', 'शिमला में सही तहसील और राजस्व गाँव कैसे चुनें?'), a: t('Use the tehsil and revenue-village name printed on the latest Jamabandi. Shimla town, Rampur, Rohru, Theog and Kotkhai are geographic or administrative references, but a nearby market, valley or tourist destination is not a substitute for the exact revenue-village entry.', 'नवीनतम जमाबंदी पर दी गई तहसील और राजस्व गाँव का नाम चुनें। शिमला नगर, रामपुर, रोहड़ू, ठियोग और कोटखाई भौगोलिक या प्रशासनिक संदर्भ हैं, लेकिन नज़दीकी बाज़ार, घाटी या पर्यटन स्थल सटीक राजस्व गाँव की प्रविष्टि का विकल्प नहीं है।') },
    { q: t('Why is my Shimla village or Khasra missing from BhuNaksha?', 'मेरा शिमला गाँव या खसरा भू-नक्शा में क्यों नहीं दिख रहा है?'), a: t('First try the HimLand Check BhuNaksha map: select Shimla, the tehsil and revenue village, then search the Khasra number on your Jamabandi. If it is unavailable, confirm the village spelling and revenue unit, then check the official HimBhoomi map-status dashboard or local revenue office.', 'पहले HimLand Check भू-नक्शा खोलें: शिमला, तहसील और राजस्व गाँव चुनें, फिर जमाबंदी में दिया खसरा नंबर खोजें। उपलब्ध न हो तो गाँव की वर्तनी और राजस्व इकाई जाँचें, फिर सरकारी हिमभूमि मैप-स्टेटस डैशबोर्ड या स्थानीय राजस्व कार्यालय से पुष्टि करें।') },
    { q: t('Does the Shimla map-status dashboard show all tehsils and sub-tehsils?', 'क्या शिमला का मैप-स्टेटस डैशबोर्ड सभी तहसील और उप-तहसील दिखाता है?'), a: t('The 17 January 2026 snapshot lists 27 map-status units. The district administration separately lists 17 tehsils and 10 sub-tehsils. These counts describe different reporting structures and should not be added together or treated as a one-to-one match.', '17 जनवरी 2026 के स्नैपशॉट में 27 मैप-स्टेटस इकाइयाँ दर्ज हैं। जिला प्रशासन अलग से 17 तहसील और 10 उप-तहसील सूचीबद्ध करता है। ये संख्याएँ अलग रिपोर्टिंग संरचनाएँ बताती हैं; इन्हें जोड़ना या एक-दूसरे के बराबर मानना सही नहीं है।') },
  ];

  return (
    <article className="shimla-district-page">
      <JsonLd data={structuredData} />
      <section className="relative isolate overflow-hidden border-b border-[#e7e1d5] bg-[#f4f1e9]">
        <div className="container max-w-7xl py-8 sm:py-12">
          <Breadcrumbs trail={breadcrumbTrail} className="mb-6" />
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[.18em] text-primary">{t('Shimla district · Himachal Pradesh', 'शिमला जिला · हिमाचल प्रदेश')}</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#172f3d] sm:text-5xl lg:text-6xl">{t('Shimla Jamabandi Nakal & BhuNaksha Map Online', 'शिमला जमाबंदी नकल और भू-नक्शा ऑनलाइन')}</h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#405968] sm:text-xl">{description}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/search" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <FileSearch className="size-4" /> {t('Search Jamabandi', 'जमाबंदी खोजें')} <ArrowRight className="size-4" />
                </Link>
                <Link href="/map?district=Shimla" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#cbd6d0] bg-white px-5 py-3 text-sm font-semibold text-[#214d42]">
                  <MapPinned className="size-4" /> {t('Open Shimla map', 'शिमला नक्शा खोलें')}
                </Link>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[34rem]">
              <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white p-5 shadow-[0_18px_48px_rgba(23,47,61,.12)] sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[.16em] text-primary">{t('District locator illustration', 'जिला लोकेटर चित्र')}</p>
                    <h2 className="mt-1 text-2xl font-semibold text-[#102b4e] sm:text-3xl">{t('Shimla', 'शिमला')}</h2>
                  </div>
                  <span className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">HP · IN</span>
                </div>
                <div className="mt-4 flex items-center justify-center overflow-hidden rounded-2xl bg-white px-3 py-2">
                  <Image src="/images/shimla-district-map.webp" alt={t('Illustrative Shimla district locator graphic in Himachal Pradesh; not an official boundary or cadastral map', 'हिमाचल प्रदेश में शिमला जिले का सांकेतिक लोकेटर चित्र; आधिकारिक सीमा या भूकर नक्शा नहीं')} width={480} height={320} priority sizes="(max-width: 768px) 100vw, 520px" className="h-auto max-h-[23rem] w-full object-contain" />
                </div>
                <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"><Info className="mt-0.5 size-4 shrink-0" />{t('Illustration only. For village and parcel map availability, use the official status dashboard linked below.', 'केवल सांकेतिक चित्र। गाँव और खसरा नक्शे की उपलब्धता के लिए नीचे दिया सरकारी स्टेटस डैशबोर्ड देखें।')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DistrictSectionNav locale={locale} />

      <div className="container max-w-7xl py-8 sm:py-12">
        <section aria-labelledby="shimla-coverage">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[.14em] text-primary">{t('HimBhoomi dashboard snapshot', 'हिमभूमि डैशबोर्ड स्नैपशॉट')}</p>
              <h2 id="shimla-coverage" className="mt-2 text-2xl font-semibold sm:text-3xl">{t('Shimla BhuNaksha digitisation and georeferencing status (HimBhoomi)', 'हिमभूमि पर शिमला भू-नक्शा डिजिटलीकरण और जियोरेफरेंसिंग स्थिति')}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{t('The dashboard recorded 3,147 of 3,360 villages as digitised in this import. The breakdown distinguishes digitisation from georeferencing; the dashboard lists 27 map-status units, separate from the district’s 17 tehsils and 10 sub-tehsils.', 'इस डैशबोर्ड आयात में 3,360 गाँवों में से 3,147 डिजिटाइज़ दर्ज थे। विवरण डिजिटलीकरण और जियोरेफरेंसिंग में अंतर बताता है; डैशबोर्ड की 27 मैप-स्टेटस इकाइयाँ जिले की 17 तहसीलों और 10 उप-तहसीलों से अलग हैं।')}</p>
            </div>
            <p className="rounded-lg border border-amber-500/30 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-950">{t('Historical snapshot · 17 January 2026', 'पुराना स्नैपशॉट · 17 जनवरी 2026')}</p>
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
            <div className="rounded-2xl border border-border/70 bg-card p-4 sm:p-5">
              <h3 className="font-semibold text-foreground">{t('Revenue villages by digitisation status (3,147 of 3,360 villages)', 'डिजिटलीकरण स्थिति के अनुसार राजस्व गाँव (3,360 में से 3,147 गाँव)')}</h3>
              <p className="mb-2 text-xs text-muted-foreground">{t('HimBhoomi dashboard import dated 17 January 2026', 'हिमभूमि डैशबोर्ड आयात: 17 जनवरी 2026')}</p>
              <ShimlaCoverageChart locale={locale} />
            </div>
            <div className="grid content-center gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <div className="rounded-xl border bg-card p-4"><p className="text-2xl font-semibold text-emerald-700">2,386</p><p className="mt-1 font-semibold">{t('Georeferenced', 'जियोरेफरेंस किए गए')}</p><p className="mt-1 text-sm text-muted-foreground">{t('71.01% of 3,360 dashboard villages', '3,360 डैशबोर्ड गाँवों का 71.01%')}</p></div>
              <div className="rounded-xl border bg-card p-4"><p className="text-2xl font-semibold text-amber-700">761</p><p className="mt-1 font-semibold">{t('Digitised, not georeferenced', 'डिजिटाइज़, जियोरेफरेंस नहीं')}</p><p className="mt-1 text-sm text-muted-foreground">{t('24.18% of digitised villages; 22.65% of all 3,360 villages', 'डिजिटाइज़ गाँवों का 24.18%; कुल 3,360 गाँवों का 22.65%')}</p></div>
              <div className="rounded-xl border bg-card p-4"><p className="text-2xl font-semibold text-slate-600">213</p><p className="mt-1 font-semibold">{t('Not digitised in this import', 'इस आयात में डिजिटाइज़ नहीं')}</p></div>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground"><a href={MAP_STATUS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">{t('View the village-level status on HimBhoomi', 'हिमभूमि पर गाँव-स्तरीय स्थिति देखें')}</a></p>
        </section>

        <section className="mt-8" aria-labelledby="shimla-quick-tasks">
          <div className="mb-4">
            <p className="text-sm font-semibold uppercase tracking-[.14em] text-primary">{t('Shimla land-record tools', 'शिमला भूमि रिकॉर्ड टूल')}</p>
            <h2 id="shimla-quick-tasks" className="mt-2 text-2xl font-semibold sm:text-3xl">{t('What do you need to find?', 'आप क्या खोजना चाहते हैं?')}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{t('Start with the task you need. The sections below explain the district-specific steps and limitations.', 'अपनी ज़रूरत के अनुसार शुरुआत करें। नीचे दिए गए अनुभाग जिले से जुड़े चरण और सीमाएँ समझाते हैं।')}</p>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <Link href="/search?districtCode=Shimla" className="group rounded-2xl border border-[#174f43]/20 bg-[#f5f8f5] p-5 transition hover:-translate-y-0.5 hover:shadow-md">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#d2e6dc] text-[#174f43]"><FileSearch className="size-5" /></span>
              <h3 className="mt-3 font-semibold text-[#183b32]">{t('Find Jamabandi / Nakal', 'जमाबंदी / नकल खोजें')}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#53675f]">{t('Choose the revenue village and look up available Jamabandi records.', 'राजस्व गाँव चुनें और उपलब्ध जमाबंदी रिकॉर्ड खोजें।')}</p>
              <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#174f43]">{t('Search records', 'रिकॉर्ड खोजें')} <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span>
            </Link>
            <Link href="/map?district=Shimla" className="group rounded-2xl border border-[#263e60]/20 bg-[#f5f7fa] p-5 transition hover:-translate-y-0.5 hover:shadow-md">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#d5e1f0] text-[#263e60]"><MapPinned className="size-5" /></span>
              <h3 className="mt-3 font-semibold text-[#1e3553]">{t('Locate a Khasra on BhuNaksha', 'भू-नक्शा पर खसरा देखें')}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#40536b]">{t('Open the map, select the revenue village and inspect available parcel boundaries.', 'नक्शा खोलें, राजस्व गाँव चुनें और उपलब्ध भूखंड सीमाएँ देखें।')}</p>
              <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#263e60]">{t('Open Shimla map', 'शिमला नक्शा खोलें')} <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span>
            </Link>
            <Link href="/circle-rate" className="group rounded-2xl border border-[#65415f]/20 bg-[#faf7fa] p-5 transition hover:-translate-y-0.5 hover:shadow-md">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#e5d6e3] text-[#65415f]"><Building2 className="size-5" /></span>
              <h3 className="mt-3 font-semibold text-[#4e344b]">{t('Check land circle rates', 'भूमि सर्किल रेट देखें')}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#685968]">{t('Find the applicable location and land-category rate, then verify the current schedule.', 'लागू स्थान और भूमि श्रेणी की दर खोजें, फिर वर्तमान सरकारी सूची से पुष्टि करें।')}</p>
              <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#65415f]">{t('Check rates', 'दरें देखें')} <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span>
            </Link>
          </div>
        </section>

        <section className="mt-12 grid gap-5 lg:grid-cols-[1.1fr_.9fr]" aria-labelledby="shimla-administration">
          <div className="relative overflow-hidden rounded-2xl border border-[#263e60]/20 bg-white shadow-[0_14px_36px_rgba(25,48,77,.10)]">
            <div className="relative overflow-hidden bg-[#eaf0f8] px-5 py-5 text-[#1e3553] sm:px-7 sm:py-6">
              <div className="absolute -right-8 -top-12 size-40 rounded-full border-[22px] border-white/10" />
              <div className="relative flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-[#d5e1f0]"><Building2 className="size-6" /></span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#425b7a]">{t('Shimla · Revenue administration', 'शिमला · राजस्व प्रशासन')}</p>
                  <h2 id="shimla-administration" className="mt-1 text-2xl font-semibold">{t('Tehsils and sub-tehsils in Shimla district', 'शिमला जिले की तहसीलें और उप-तहसीलें')}</h2>
                </div>
              </div>
              <p className="relative mt-3 max-w-xl text-sm leading-relaxed text-[#40536b]">{t('Choose the revenue unit recorded for your village—not simply the nearest town.', 'अपने गाँव के लिए दर्ज राजस्व इकाई चुनें—केवल निकटतम कस्बे के आधार पर नहीं।')}</p>
            </div>
            <div className="p-5 sm:p-7">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[#dce4ee] bg-[#f5f7fa] p-4">
                  <p className="text-3xl font-bold tracking-tight text-[#263e60] tabular-nums">17</p>
                  <p className="mt-1 text-sm font-semibold text-[#263e60]">{t('Tehsils', 'तहसील')}</p>
                </div>
                <div className="rounded-xl border border-[#dce4ee] bg-[#f5f7fa] p-4">
                  <p className="text-3xl font-bold tracking-tight text-[#263e60] tabular-nums">10</p>
                  <p className="mt-1 text-sm font-semibold text-[#263e60]">{t('Sub-tehsils', 'उप-तहसील')}</p>
                </div>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#dce4ee] bg-[#f5f7fa] p-4">
                  <p className="font-semibold text-[#263e60]">{t('Tehsils (17)', 'तहसीलें (17)')}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#40536b]">{t('Shimla Urban · Shimla Rural · Chopal · Rampur · Rohru · Theog · Kupvi · Sunni · Kumarsain · Dodra-Kawar · Kotkhai · Jubbal · Chirgaon · Nerwa · Nankhari · Tikkar · Junga', 'शिमला शहरी · शिमला ग्रामीण · चौपाल · रामपुर · रोहड़ू · ठियोग · कुपवी · सुन्नी · कुमारसैन · डोडरा-क्वार · कोटखाई · जुब्बल · चिड़गाँव · नेरवा · ननखड़ी · टिक्कर · जुंगा')}</p>
                </div>
                <div className="rounded-xl border border-[#dce4ee] bg-[#f5f7fa] p-4">
                  <p className="font-semibold text-[#263e60]">{t('Sub-tehsils (10)', 'उप-तहसीलें (10)')}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#40536b]">{t('Dhami · Deha · Kotgarh · Tacklech · Jalog · Sarahan · Jangla · Saraswati Nagar · Kalbog · Dhamwari', 'धामी · देहा · कोटगढ़ · टैकलेच · जलोग · सराहन · जांगला · सरस्वती नगर · कलबोग · धामवारी')}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t('Reported by the Himachal Pradesh Statistical Year Book 2025–26 (administrative position: 31 March 2026). For a land-record search, use the tehsil/revenue unit printed on the latest Jamabandi or shown in the portal.', 'हिमाचल प्रदेश सांख्यिकी वर्ष-पुस्तिका 2025–26 के अनुसार (प्रशासनिक स्थिति: 31 मार्च 2026)। भूमि रिकॉर्ड खोजते समय नवीनतम जमाबंदी या पोर्टल में दर्ज तहसील/राजस्व इकाई चुनें।')}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/search" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#263e60] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#1d304b]">{t('Find village Jamabandi', 'गाँव की जमाबंदी खोजें')} <ArrowRight className="size-4" /></Link>
                <Link href="/map?district=Shimla" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#cbd5e1] bg-white px-4 py-3 text-sm font-semibold text-[#263e60]">{t('Open Shimla map', 'शिमला नक्शा खोलें')}</Link>
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-[#174f43]/20 bg-white shadow-[0_14px_36px_rgba(20,63,53,.12)]">
            <div className="relative overflow-hidden bg-[#e8f2ed] px-5 py-5 text-[#174f43] sm:px-7 sm:py-6">
              <div className="absolute -right-8 -top-12 size-40 rounded-full border-[22px] border-white/10" />
              <div className="relative flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-[#d2e6dc]"><FileSearch className="size-6" /></span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#376b5b]">{t('Start here · Shimla', 'यहाँ से शुरू करें · शिमला')}</p>
                  <h2 id="shimla-jamabandi-guide" className="mt-1 text-2xl font-semibold">{t('How to check Shimla Jamabandi Nakal and Shajra Nasb online', 'शिमला जमाबंदी नकल और शजरा-नस्ब ऑनलाइन कैसे देखें')}</h2>
                </div>
              </div>
              <p className="relative mt-3 max-w-xl text-sm leading-relaxed text-[#405f54]">{t('Use HimLand Check to reach the village-level record search, then complete the official record lookup.', 'गाँव-स्तरीय रिकॉर्ड खोज तक पहुँचने के लिए HimLand Check का उपयोग करें, फिर सरकारी रिकॉर्ड खोज पूरी करें।')}</p>
            </div>
            <div className="p-5 sm:p-7">
              <ol className="grid gap-3 sm:grid-cols-3">
                <li className="rounded-xl border border-[#dce8e2] bg-[#f5f8f5] p-4">
                  <span className="flex size-8 items-center justify-center rounded-full bg-[#174f43] text-sm font-bold text-white">1</span>
                  <h3 className="mt-3 font-semibold text-[#183b32]">{t('Choose location', 'स्थान चुनें')}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#53675f]">{t('Select Shimla, the recorded tehsil and your revenue village.', 'शिमला, दर्ज तहसील और अपना राजस्व गाँव चुनें।')}</p>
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
                <Link href="/search?districtCode=Shimla" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#174f43] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#103d33]">{t('Search Shimla Jamabandi', 'शिमला जमाबंदी खोजें')} <ArrowRight className="size-4" /></Link>
                <Link href="/check" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#cbd8d1] bg-white px-4 py-3 text-sm font-semibold text-[#174f43]">{t('Check a downloaded Nakal', 'डाउनलोड की गई नकल जाँचें')}</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="shimla-circle-rates">
          <div className="relative overflow-hidden rounded-2xl border border-[#65415f]/20 bg-white shadow-[0_14px_36px_rgba(67,42,65,.10)]">
            <div className="relative overflow-hidden bg-[#f2eaf1] px-5 py-5 text-[#50334b] sm:px-7 sm:py-6">
              <div className="absolute -right-8 -top-12 size-40 rounded-full border-[22px] border-white/10" />
              <div className="relative flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-[#e5d6e3]"><Building2 className="size-6" /></span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#76546f]">{t('Before registration · Shimla', 'पंजीकरण से पहले · शिमला')}</p>
                  <h2 id="shimla-circle-rates" className="mt-1 text-2xl font-semibold">{t('Shimla land circle rates', 'शिमला भूमि सर्किल रेट')}</h2>
                </div>
              </div>
              <p className="relative mt-3 max-w-2xl text-sm leading-relaxed text-[#685568]">{t('There is no single rate for the whole district. Start with the location and registration details for the land.', 'पूरे जिले के लिए एक ही दर नहीं है। जमीन के स्थान और पंजीकरण विवरण से शुरुआत करें।')}</p>
            </div>
            <div className="p-5 sm:p-7">
              <ol className="grid gap-3 sm:grid-cols-3">
                <li className="rounded-xl border border-[#e8dfe7] bg-[#faf7fa] p-4">
                  <span className="flex size-8 items-center justify-center rounded-full bg-[#65415f] text-sm font-bold text-white">1</span>
                  <h3 className="mt-3 font-semibold text-[#4e344b]">{t('Select location', 'स्थान चुनें')}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#685968]">{t('Choose Shimla and the relevant registration office or area.', 'शिमला और संबंधित पंजीकरण कार्यालय या क्षेत्र चुनें।')}</p>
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

        <section className="mt-12" aria-labelledby="shimla-revenue-context">
          <div className="mb-5">
            <p className="text-sm font-semibold uppercase tracking-[.14em] text-primary">{t('Shimla district profile', 'शिमला जिला परिचय')}</p>
            <h2 id="shimla-revenue-context" className="mt-2 text-2xl font-semibold sm:text-3xl">{t('Shimla: why the revenue location matters', 'शिमला: राजस्व स्थान की सही पहचान क्यों ज़रूरी है')}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{t('Shimla district spans several distinct river basins and mountain corridors. The Satluj drains about 35.58% of the district, while the Pabbar, Giri, Shalvi and Tons watersheds form the Yamuna catchment across much of the remaining area. Familiar names such as Shimla town, Rampur, Rohru, Theog, Kotkhai or an apple-growing belt are useful geographic references, but they do not replace the exact revenue village and tehsil recorded in a Jamabandi. Match the land record before searching.', 'शिमला जिले में कई अलग-अलग नदी जलग्रहण क्षेत्र और पर्वतीय गलियारे हैं। सतलुज जिले के लगभग 35.58% क्षेत्र में जल निकासी करता है, जबकि पब्बर, गिरी, शालवी और टोंस जलग्रहण क्षेत्र शेष बड़े हिस्से में यमुना जलग्रहण बनाते हैं। शिमला नगर, रामपुर, रोहड़ू, ठियोग, कोटखाई या सेब उत्पादक पट्टी जैसे नाम भौगोलिक पहचान के लिए उपयोगी हैं, लेकिन ये जमाबंदी में दर्ज सटीक राजस्व गाँव और तहसील का विकल्प नहीं हैं। खोज से पहले भूमि रिकॉर्ड का मिलान करें।')}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[#174f43]/20 bg-[#f5f8f5] p-5 sm:p-6"><h3 className="text-lg font-semibold text-[#183b32]">{t('Satluj basin: Rampur and Kumarsain side', 'सतलुज बेसिन: रामपुर और कुमारसैन क्षेत्र')}</h3><p className="mt-2 text-sm leading-relaxed text-[#53675f]">{t('The Satluj watershed covers about 1,825.5 sq km, or 35.58% of Shimla district. Rampur, Kumarsain and Sunni are useful regional references in this broad drainage area. A river valley or market name still cannot identify the revenue village for a parcel; use the tehsil and village shown on its Jamabandi.', 'सतलुज जलग्रहण लगभग 1,825.5 वर्ग किमी यानी शिमला जिले के 35.58% क्षेत्र में फैला है। रामपुर, कुमारसैन और सुन्नी इस व्यापक जल निकासी क्षेत्र के उपयोगी क्षेत्रीय संदर्भ हैं। नदी घाटी या बाज़ार का नाम किसी भूखंड का राजस्व गाँव निर्धारित नहीं करता; जमाबंदी में दर्ज तहसील और गाँव का उपयोग करें।')}</p></div>
            <div className="rounded-2xl border border-[#263e60]/20 bg-[#f5f7fa] p-5 sm:p-6"><h3 className="text-lg font-semibold text-[#1e3553]">{t('Pabbar basin: Rohru and Chirgaon', 'पब्बर बेसिन: रोहड़ू और चिड़गाँव')}</h3><p className="mt-2 text-sm leading-relaxed text-[#40536b]">{t('The Pabbar watershed covers about 1,260.48 sq km (24.57%). Rohru and Chirgaon are prominent local references in this basin, with settlements spread across steep slopes and valley floors. Orchard names, road heads and river-side descriptions should be checked against the official revenue-village entry.', 'पब्बर जलग्रहण लगभग 1,260.48 वर्ग किमी (24.57%) में फैला है। रोहड़ू और चिड़गाँव इस बेसिन के प्रमुख स्थानीय संदर्भ हैं; बस्तियाँ तीखी ढलानों और घाटी तल में फैली हैं। बाग़, सड़क-जंक्शन और नदी किनारे के नामों का मिलान आधिकारिक राजस्व गाँव की प्रविष्टि से करें।')}</p></div>
            <div className="rounded-2xl border border-[#65415f]/20 bg-[#faf7fa] p-5 sm:p-6"><h3 className="text-lg font-semibold text-[#4e344b]">{t('Giri, Shalvi and Tons: the Yamuna catchment', 'गिरी, शालवी और टोंस: यमुना जलग्रहण')}</h3><p className="mt-2 text-sm leading-relaxed text-[#685968]">{t('The Giri (18.42%), Shalvi (14.53%) and Tons (6.90%) watersheds together form a major part of the Yamuna catchment in Shimla district. Southern and western hill areas can be described by river basin or ridge names, but those descriptions do not establish a cadastral identity or boundary.', 'गिरी (18.42%), शालवी (14.53%) और टोंस (6.90%) जलग्रहण क्षेत्र मिलकर शिमला जिले में यमुना जलग्रहण का बड़ा हिस्सा बनाते हैं। दक्षिणी और पश्चिमी पहाड़ी क्षेत्रों को नदी बेसिन या धार के नाम से बताया जा सकता है, लेकिन ये विवरण भूकर पहचान या सीमा स्थापित नहीं करते।')}</p></div>
            <div className="rounded-2xl border border-[#263e60]/20 bg-[#f5f7fa] p-5 sm:p-6"><h3 className="text-lg font-semibold text-[#1e3553]">{t('District profile and historical figures', 'जिला परिचय और ऐतिहासिक आँकड़े')}</h3><p className="mt-2 text-sm leading-relaxed text-[#40536b]">{t('Shimla covers 5,131 sq km. The 2011 Census recorded 814,010 residents: 612,659 rural and 201,351 urban. The sex ratio was 915 and population density was 159 persons per sq km; the reported literacy rate was 83.64%. These are historical Census-era indicators, not current population estimates. The district administration lists 17 tehsils and 10 sub-tehsils, while the HimBhoomi import lists 27 map-status units. The two totals happen to match but describe separate administrative and map-reporting structures.', 'शिमला का क्षेत्रफल 5,131 वर्ग किमी है। 2011 की जनगणना में 8,14,010 निवासी दर्ज थे: 6,12,659 ग्रामीण और 2,01,351 शहरी। लिंगानुपात 915 और जनसंख्या घनत्व 159 व्यक्ति प्रति वर्ग किमी था; साक्षरता दर 83.64% दर्ज थी। ये जनगणना-काल के ऐतिहासिक संकेतक हैं, वर्तमान जनसंख्या अनुमान नहीं। जिला प्रशासन 17 तहसील और 10 उप-तहसील सूचीबद्ध करता है, जबकि हिमभूमि आयात में 27 मैप-स्टेटस इकाइयाँ हैं। दोनों संख्याएँ संयोग से समान हैं, लेकिन अलग प्रशासनिक और नक्शा-रिपोर्टिंग संरचनाएँ बताती हैं।')}</p></div>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="shimla-faq">
          <h2 id="shimla-faq" className="text-2xl font-semibold sm:text-3xl">{t('Frequently asked questions', 'अक्सर पूछे जाने वाले सवाल')}</h2>
          <div className="mt-5 divide-y rounded-2xl border bg-card px-5">
            {faqs.map(({ q, a }) => (
              <details key={q} className="py-4">
                <summary className="cursor-pointer font-semibold">{q}</summary>
                <p className="mt-2 max-w-4xl text-sm leading-relaxed text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <DistrictInterlinks current="shimla" locale={locale} />

        <section className="mt-12 grid gap-5 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border bg-card p-5 sm:p-7">
            <div className="flex items-center gap-3"><BookOpen className="size-6 text-primary" /><h2 id="shimla-sources" className="text-xl font-semibold">{t('Sources and data dates', 'स्रोत और डेटा की तारीखें')}</h2></div>
            <ul className="mt-4 space-y-3 text-sm">
              <li><a href="https://hpshimla.nic.in/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Shimla District Administration', 'शिमला जिला प्रशासन')}</a> <span className="text-muted-foreground">— {t('district administration and local notices', 'जिला प्रशासन और स्थानीय सूचनाएँ')}</span></li>
              <li><a href="https://hpshimla.nic.in/tehsil/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Shimla tehsils and sub-tehsils', 'शिमला की तहसीलें और उप-तहसीलें')}</a></li>
              <li><a href="https://hpshimla.nic.in/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Shimla district profile and demographic overview', 'शिमला जिले का परिचय और जनसांख्यिकी')}</a></li>
              <li><a href="https://hpshimla.nic.in/about-district/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Shimla district geography and history', 'शिमला जिले का भूगोल और इतिहास')}</a></li>
              <li><a href="https://econstats.hp.gov.in/wp-content/uploads/2026/11/Statistical-Year-Book-2025-26.pdf" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('HP Statistical Year Book 2025–26', 'हिमाचल प्रदेश सांख्यिकी वर्ष-पुस्तिका 2025–26')}</a> — {t('administrative divisions as at 31 March 2026', '31 मार्च 2026 की प्रशासनिक इकाइयाँ')}</li>
              <li><a href="https://himachalservices.nic.in/economics/pdf/StatisticalAbstract2024-25.pdf" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('HP Statistical Abstract 2024–25', 'हिमाचल प्रदेश सांख्यिकी सार 2024–25')}</a> — {t('2011 Census rural and urban population tables', '2011 की जनगणना के ग्रामीण और शहरी जनसंख्या आँकड़े')}</li>
              <li><a href="https://dest.hp.gov.in/sites/default/files/DSR%20Shimla_1.pdf" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Shimla District Survey Report', 'शिमला जिला सर्वेक्षण रिपोर्ट')}</a></li>
              <li><a href="https://hpsamb.hp.gov.in/shimla_kinnaur_home" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Shimla and Kinnaur agriculture and horticulture profile', 'शिमला के कृषि और भौगोलिक क्षेत्र')}</a></li>
              <li><a href={MAP_STATUS_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('HimBhoomi map-status dashboard', 'हिमभूमि मैप-स्टेटस डैशबोर्ड')}</a> <span className="text-muted-foreground">— {t('map figures imported 17 January 2026', '17 जनवरी 2026 को आयात किए गए नक्शा आँकड़े')}</span></li>
              <li><a href={JAMABANDI_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('HimBhoomi citizen portal', 'हिमभूमि नागरिक पोर्टल')}</a> <span className="text-muted-foreground">— {t('Jamabandi and Shajra Nasb access', 'जमाबंदी और शजरा-नस्ब उपलब्धता')}</span></li>
              <li><a href="https://himachal.nic.in/en-IN/RevenueDepartment" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Himachal Pradesh Revenue Department', 'हिमाचल प्रदेश राजस्व विभाग')}</a></li>
              <li><a href={MEGH_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">MEGH / NGDRS Himachal Pradesh</a> <span className="text-muted-foreground">— {t('registration and circle-rate services', 'पंजीकरण और सर्किल रेट सेवाएँ')}</span></li>
            </ul>

            <div className="mt-4 flex items-center gap-2 border-t pt-4 text-xs text-muted-foreground"><CalendarDays className="size-4" />{t('Page reviewed', 'पृष्ठ समीक्षा')}: {reviewed}</div>
          </div>
          <aside className="rounded-2xl border border-primary/15 bg-primary/[.045] p-5 sm:p-7">
            <h2 id="shimla-about" className="text-xl font-semibold">{t('About this information', 'इस जानकारी के बारे में')}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t('HimLand Check is an independent information resource, not a Himachal Pradesh Government website. It does not issue certified records, title opinions or official demarcation orders. Confirm current entries and schedules with the relevant Revenue or Registration Office.', 'HimLand Check एक स्वतंत्र सूचना मंच है, हिमाचल प्रदेश सरकार की वेबसाइट नहीं। यह प्रमाणित रिकॉर्ड, टाइटल राय या आधिकारिक निशानदेही आदेश जारी नहीं करता। वर्तमान प्रविष्टियों और दर-सूचियों की पुष्टि संबंधित राजस्व या पंजीकरण कार्यालय से करें।')}</p>
          </aside>
        </section>
      </div>
    </article>
  );
}
