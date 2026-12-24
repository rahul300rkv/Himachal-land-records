import type { Metadata } from 'next';
import Image from 'next/image';
import { MandiCoverageChart } from './MandiCoverageChart';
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
    path: '/districts/mandi',
    title: hi
      ? 'मंडी जमाबंदी और भू-नक्शा | तहसील, गाँव व सर्किल रेट'
      : 'Mandi Jamabandi Nakal & BhuNaksha Map Online (2026 Guide)',
    description: hi
      ? 'मंडी की 17 तहसीलों और 14 उप-तहसीलों की जानकारी, भू-नक्शा डिजिटलीकरण के दिनांकित आँकड़े और जमाबंदी व सर्किल रेट के आधिकारिक लिंक।'
      : 'Check Mandi district Jamabandi Nakal, Shajra Nasb, BhuNaksha cadastral maps, and NGDRS circle rates across 17 tehsils, 14 sub-tehsils and 12 subdivisions in Himachal Pradesh.',
  });
}

export default async function MandiDistrictPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const hi = locale === 'hi';
  const t = (en: string, hindi: string) => hi ? hindi : en;
  const reviewed = '15 December 2026';

  const breadcrumbTrail = [
    { name: t('Home', 'होम'), href: '/' },
    { name: t('Mandi', 'मंडी'), href: '/districts/mandi' },
  ];

  const description = t(
    'Mandi district has 12 subdivisions, 17 tehsils and 14 sub-tehsils (31 March 2026). This page explains how to find the right revenue unit, check village-level Jamabandi access and interpret the district’s dated BhuNaksha map-status figures.',
    '31 मार्च 2026 के अनुसार मंडी जिले में 12 उपमंडल, 17 तहसील और 14 उप-तहसील हैं। यहाँ सही राजस्व इकाई चुनने, गाँव की जमाबंदी देखने और भू-नक्शा स्थिति के दिनांकित जिला आँकड़ों को समझने की जानकारी है।',
  );

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: t('Mandi Jamabandi and BhuNaksha', 'मंडी जमाबंदी और भू-नक्शा'),
    description,
    dateModified: '2026-12-15',
    inLanguage: hi ? 'hi-IN' : 'en-IN',
    about: {
      '@type': 'AdministrativeArea',
      name: 'Mandi',
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Himachal Pradesh, India' },
    },
  };

  const faqs = [
    {
      q: t('Can I check Jamabandi online for every Mandi village?', 'क्या मंडी के हर गाँव की जमाबंदी ऑनलाइन देख सकते हैं?'),
      a: t('Online access is not guaranteed for every village. Search the specific revenue village through HimLand Check first. If no record appears, check the official HimBhoomi portal or ask the local revenue office; availability can vary by village and settlement status.', 'हर गाँव के लिए ऑनलाइन उपलब्धता की गारंटी नहीं है। पहले HimLand Check पर संबंधित राजस्व गाँव खोजें। रिकॉर्ड न मिले तो सरकारी हिमभूमि पोर्टल या स्थानीय राजस्व कार्यालय से पुष्टि करें; उपलब्धता गाँव और सेटलमेंट स्थिति के अनुसार बदल सकती है।'),
    },
    {
      q: t('How can I search Mandi Jamabandi by Khasra, Khatauni or owner name?', 'खसरा, खतौनी या मालिक के नाम से मंडी जमाबंदी कैसे खोजें?'),
      a: t('Use HimLand Check’s Jamabandi search to select Mandi, the tehsil and revenue village, then follow the available record options. Keep your Khewat, Khatauni or Khasra details handy. The official mHimBhoomi app also supports number and owner-name searches; Aadhaar search works only where Aadhaar is seeded to the land-record account.', 'HimLand Check की जमाबंदी खोज में मंडी, तहसील और राजस्व गाँव चुनें, फिर उपलब्ध रिकॉर्ड विकल्पों का पालन करें। खेवट, खतौनी या खसरा विवरण पास रखें। सरकारी mHimBhoomi ऐप में नंबर और मालिक के नाम से खोज भी उपलब्ध है; आधार खोज केवल वहीं काम करती है जहाँ आधार भूमि रिकॉर्ड खाते से सीड किया गया हो।'),
    },
    {
      q: t('Can I use an online Mandi Jamabandi copy for a bank loan or court?', 'क्या ऑनलाइन मंडी जमाबंदी बैंक ऋण या अदालत में उपयोग कर सकते हैं?'),
      a: t('Do not assume every screen view or downloaded file is a certified copy. The Himachal Pradesh Gazette notification dated 5 September 2025 states that an updated Jamabandi copy obtained through the e-District Portal is legally valid for all purposes. Confirm the required copy type with the bank or court. HimLand Check can help inspect a downloaded Nakal, but it does not certify it.', 'हर स्क्रीन दृश्य या डाउनलोड फ़ाइल को प्रमाणित प्रति न मानें। 5 सितंबर 2025 की हिमाचल प्रदेश राजपत्र अधिसूचना के अनुसार e-District पोर्टल से प्राप्त अद्यतन जमाबंदी प्रति सभी प्रयोजनों के लिए कानूनी रूप से मान्य है। बैंक या अदालत से आवश्यक प्रति की पुष्टि करें। HimLand Check डाउनलोड की गई नकल को समझने में मदद कर सकता है, उसे प्रमाणित नहीं करता।'),
    },
    {
      q: t('Why is my Mandi village or Khasra missing from BhuNaksha?', 'मेरा मंडी गाँव या खसरा भू-नक्शा में क्यों नहीं दिख रहा है?'),
      a: t('First try the HimLand Check BhuNaksha map: select Mandi, the tehsil and revenue village, then search the Khasra number on your Jamabandi. If it is unavailable, confirm the village spelling and revenue unit, then check the official HimBhoomi map-status dashboard or local revenue office.', 'पहले HimLand Check भू-नक्शा खोलें: मंडी, तहसील और राजस्व गाँव चुनें, फिर जमाबंदी में दिया खसरा नंबर खोजें। उपलब्ध न हो तो गाँव की वर्तनी और राजस्व इकाई जाँचें, फिर सरकारी हिमभूमि मैप-स्टेटस डैशबोर्ड या स्थानीय राजस्व कार्यालय से पुष्टि करें।'),
    },
  ];

  return (
    <article className="mandi-district-page">
      <JsonLd data={structuredData} />
      <section className="relative isolate overflow-hidden border-b border-[#e7e1d5] bg-[#f4f1e9]">
        <div className="container max-w-7xl py-8 sm:py-12">
          <Breadcrumbs trail={breadcrumbTrail} className="mb-6" />
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[.18em] text-primary">{t('Mandi district · Himachal Pradesh', 'मंडी जिला · हिमाचल प्रदेश')}</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#172f3d] sm:text-5xl lg:text-6xl">{t('Mandi Jamabandi Nakal & BhuNaksha Map Online', 'मंडी जमाबंदी नकल और भू-नक्शा ऑनलाइन')}</h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#405968] sm:text-xl">{description}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/search" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <FileSearch className="size-4" /> {t('Search Jamabandi', 'जमाबंदी खोजें')} <ArrowRight className="size-4" />
                </Link>
                <Link href="/map?district=Mandi" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#cbd6d0] bg-white px-5 py-3 text-sm font-semibold text-[#214d42]">
                  <MapPinned className="size-4" /> {t('Open Mandi map', 'मंडी नक्शा खोलें')}
                </Link>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[34rem]">
              <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white p-5 shadow-[0_18px_48px_rgba(23,47,61,.12)] sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[.16em] text-primary">{t('District locator illustration', 'जिला लोकेटर चित्र')}</p>
                    <h2 className="mt-1 text-2xl font-semibold text-[#785b4e] sm:text-3xl">{t('Mandi', 'मंडी')}</h2>
                  </div>
                  <span className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">HP · IN</span>
                </div>
                <div className="mt-4 flex items-center justify-center overflow-hidden rounded-2xl bg-white px-3 py-2">
                  <Image src="/images/mandi-district-map.webp" alt={t('Illustrative Mandi district locator graphic in Himachal Pradesh; not an official boundary or cadastral map', 'हिमाचल प्रदेश में मंडी जिले का सांकेतिक लोकेटर चित्र; आधिकारिक सीमा या भूकर नक्शा नहीं')} width={480} height={320} priority sizes="(max-width: 768px) 100vw, 520px" className="h-auto max-h-[23rem] w-full object-contain" />
                </div>
                <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"><Info className="mt-0.5 size-4 shrink-0" />{t('Illustration only. For village and parcel map availability, use the official status dashboard linked below.', 'केवल सांकेतिक चित्र। गाँव और खसरा नक्शे की उपलब्धता के लिए नीचे दिया सरकारी स्टेटस डैशबोर्ड देखें।')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DistrictSectionNav locale={locale} />

      <div className="container max-w-7xl py-8 sm:py-12">
        <section aria-labelledby="mandi-coverage">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[.14em] text-primary">{t('HimBhoomi dashboard snapshot', 'हिमभूमि डैशबोर्ड स्नैपशॉट')}</p>
              <h2 id="mandi-coverage" className="mt-2 text-2xl font-semibold sm:text-3xl">{t('Mandi BhuNaksha digitisation and georeferencing status (HimBhoomi)', 'हिमभूमि पर मंडी भू-नक्शा डिजिटलीकरण और जियोरेफरेंसिंग स्थिति')}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{t('The HimBhoomi map-status dashboard recorded 3,354 of 3,367 villages as digitised in the dashboard import. This dashboard total is used only for the coverage chart. The breakdown distinguishes digitisation from georeferencing.', 'डैशबोर्ड आयात में हिमभूमि मैप-स्टेटस डैशबोर्ड पर 3,367 गाँवों में से 3,354 डिजिटाइज़ दर्ज थे। कवरेज चार्ट में केवल इसी डैशबोर्ड के कुल का उपयोग किया गया है।')}</p>
            </div>
            <p className="rounded-lg border border-amber-500/30 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-950">{t('Historical snapshot', 'पुराना स्नैपशॉट')}</p>
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
            <div className="rounded-2xl border border-border/70 bg-card p-4 sm:p-5">
              <h3 className="font-semibold text-foreground">{t('Revenue villages by digitisation status (3,354 of 3,367 dashboard villages)', 'डिजिटलीकरण स्थिति के अनुसार राजस्व गाँव (3,367 में से 3,354 डैशबोर्ड गाँव)')}</h3>
              <p className="mb-2 text-xs text-muted-foreground">{t('HimBhoomi dashboard import', 'हिमभूमि डैशबोर्ड आयात')}</p>
              <MandiCoverageChart locale={locale} />
            </div>
            <div className="grid content-center gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <div className="rounded-xl border bg-card p-4"><p className="text-2xl font-semibold text-emerald-700" >2,569</p><p className="mt-1 font-semibold">{t('Georeferenced', 'जियोरेफरेंस किए गए')}</p><p className="mt-1 text-sm text-muted-foreground">{t('76.30% of 3,367 dashboard villages', '3,367 डैशबोर्ड गाँवों का 76.30%')}</p></div>
              <div className="rounded-xl border bg-card p-4"><p className="text-2xl font-semibold text-amber-700" >785</p><p className="mt-1 font-semibold">{t('Digitised, not georeferenced', 'डिजिटाइज़, जियोरेफरेंस नहीं')}</p></div>
              <div className="rounded-xl border bg-card p-4"><p className="text-2xl font-semibold text-slate-600" >13</p><p className="mt-1 font-semibold">{t('Not digitised in this import', 'इस आयात में डिजिटाइज़ नहीं')}</p></div>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground"><a href={MAP_STATUS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">{t('View the village-level status on HimBhoomi', 'हिमभूमि पर गाँव-स्तरीय स्थिति देखें')}</a></p>
          <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-950">{t('Source note: the district administration’s administrative setup page reports 3,374 villages, while the HimBhoomi map-status dashboard contains 3,367. These sources may use different reporting contexts. This chart uses the dashboard total (3,367) only; the figures are not combined.', 'स्रोत टिप्पणी: मंडी जिला प्रशासन 3,374 गाँव बताता है, जबकि हिमभूमि मैप-स्टेटस डैशबोर्ड में 3,367 हैं। ये स्रोत अलग रिपोर्टिंग संदर्भों का उपयोग कर सकते हैं। यह चार्ट केवल डैशबोर्ड के 3,367 गाँवों का उपयोग करता है; दोनों आँकड़ों को नहीं मिलाया गया है।')}</p>
        </section>

        <section className="mt-8" aria-labelledby="mandi-quick-tasks">
          <div className="mb-4">
            <p className="text-sm font-semibold uppercase tracking-[.14em] text-primary">{t('Mandi land-record tools', 'मंडी भूमि रिकॉर्ड टूल')}</p>
            <h2 id="mandi-quick-tasks" className="mt-2 text-2xl font-semibold sm:text-3xl">{t('What do you need to find?', 'आप क्या खोजना चाहते हैं?')}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{t('Start with the task you need. The sections below explain the district-specific steps and limitations.', 'अपनी ज़रूरत के अनुसार शुरुआत करें। नीचे दिए गए अनुभाग जिले से जुड़े चरण और सीमाएँ समझाते हैं।')}</p>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <Link href="/search?districtCode=Mandi" className="group rounded-2xl border border-[#174f43]/20 bg-[#f5f8f5] p-5 transition hover:-translate-y-0.5 hover:shadow-md">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#d2e6dc] text-[#174f43]"><FileSearch className="size-5" /></span>
              <h3 className="mt-3 font-semibold text-[#183b32]">{t('Find Jamabandi / Nakal', 'जमाबंदी / नकल खोजें')}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#53675f]">{t('Choose the revenue village and look up available Jamabandi records.', 'राजस्व गाँव चुनें और उपलब्ध जमाबंदी रिकॉर्ड खोजें।')}</p>
              <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#174f43]">{t('Search records', 'रिकॉर्ड खोजें')} <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span>
            </Link>
            <Link href="/map?district=Mandi" className="group rounded-2xl border border-[#263e60]/20 bg-[#f5f7fa] p-5 transition hover:-translate-y-0.5 hover:shadow-md">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#d5e1f0] text-[#263e60]"><MapPinned className="size-5" /></span>
              <h3 className="mt-3 font-semibold text-[#1e3553]">{t('Locate a Khasra on BhuNaksha', 'भू-नक्शा पर खसरा देखें')}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#40536b]">{t('Open the map, select the revenue village and inspect available parcel boundaries.', 'नक्शा खोलें, राजस्व गाँव चुनें और उपलब्ध भूखंड सीमाएँ देखें।')}</p>
              <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#263e60]">{t('Open Mandi map', 'मंडी नक्शा खोलें')} <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span>
            </Link>
            <Link href="/circle-rate" className="group rounded-2xl border border-[#65415f]/20 bg-[#faf7fa] p-5 transition hover:-translate-y-0.5 hover:shadow-md">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#e5d6e3] text-[#65415f]"><Building2 className="size-5" /></span>
              <h3 className="mt-3 font-semibold text-[#4e344b]">{t('Check land circle rates', 'भूमि सर्किल रेट देखें')}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#685968]">{t('Find the applicable location and land-category rate, then verify the current schedule.', 'लागू स्थान और भूमि श्रेणी की दर खोजें, फिर वर्तमान सरकारी सूची से पुष्टि करें।')}</p>
              <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#65415f]">{t('Check rates', 'दरें देखें')} <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span>
            </Link>
          </div>
        </section>

        <section className="mt-12 grid gap-5 lg:grid-cols-[1.1fr_.9fr]" aria-labelledby="mandi-administration">
          <div className="relative overflow-hidden rounded-2xl border border-[#263e60]/20 bg-white shadow-[0_14px_36px_rgba(25,48,77,.10)]">
            <div className="relative overflow-hidden bg-[#eaf0f8] px-5 py-5 text-[#1e3553] sm:px-7 sm:py-6">
              <div className="absolute -right-8 -top-12 size-40 rounded-full border-[22px] border-white/10" />
              <div className="relative flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-[#d5e1f0]"><Building2 className="size-6" /></span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#425b7a]">{t('Mandi · Revenue administration', 'मंडी · राजस्व प्रशासन')}</p>
                  <h2 id="mandi-administration" className="mt-1 text-2xl font-semibold">{t('Tehsils and sub-tehsils in Mandi district', 'मंडी जिले की तहसीलें और उप-तहसीलें')}</h2>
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
                  <p className="text-3xl font-bold tracking-tight text-[#263e60] tabular-nums">14</p>
                  <p className="mt-1 text-sm font-semibold text-[#263e60]">{t('Sub-tehsils', 'उप-तहसील')}</p>
                </div>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#dce4ee] bg-[#f5f7fa] p-4">
                  <p className="font-semibold text-[#263e60]">{t('Tehsils (17)', 'तहसीलें (17)')}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#40536b]">{t('Mandi Sadar · Aut · Kotli · Balah · Chachiyot at Gohar · Bali Chowki · JoginderNagar · Lad-Bharol · Sandhol · Dharmapur · Sarkaghat · Baldwara · SunderNagar · Nihari · Karsog · Padhar · Thunag', 'मंडी सदर · औट · कोटली · बल्ह · चच्योट (गोहर) · बाली चौकी · जोगिंदरनगर · लड़-भड़ोल · संधोल · धर्मपुर · सरकाघाट · बलद्वाड़ा · सुंदरनगर · निहरी · करसोग · पधर · थुनाग')}</p>
                </div>
                <div className="rounded-xl border border-[#dce4ee] bg-[#f5f7fa] p-4">
                  <p className="font-semibold text-[#263e60]">{t('Sub-tehsils (14)', 'उप-तहसीलें (14)')}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#40536b]">{t('Katola · Rewalsar · Thachi · Makreri · Tihra · Mandap · Bhadrota at Dopi · Dhalwan · Dehar · Pangana · Bagshad · Tikkan · Chhatri · Bagachanogi', 'कटौला · रिवालसर · थाची · मकरीड़ी · टिहरा · मंडप · भद्रोटा (डोपी) · ढलवान · डेहर · पांगणा · बगशाड़ · टिक्कन · छतरी · बगाचनोगी')}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t('The Himachal Pradesh Statistical Year Book 2025–26 reports 12 subdivisions, 17 tehsils and 14 sub-tehsils (31 March 2026). The subdivisions are Mandi Sadar, Kotli, Balah, Chachiot at Gohar, Bali Chowki, JoginderNagar, Dharampur, Sarkaghat, SunderNagar, Karsog, Padhar and Thunag; the tehsils are Mandi Sadar, Aut, Kotli, Balah, Chachiyot at Gohar, Bali Chowki, JoginderNagar, Lad-Bharol, Sandhol, Dharmapur, Sarkaghat, Baldwara, SunderNagar, Nihari, Karsog, Padhar and Thunag; the sub-tehsils are Katola, Rewalsar, Thachi, Makreri, Tihra, Mandap, Bhadrota at Dopi, Dhalwan, Dehar, Pangana, Bagshad, Tikkan, Chhatri and Bagachanogi. Use the revenue unit printed on the latest Jamabandi or shown in the portal.', 'हिमाचल प्रदेश सांख्यिकी वर्ष-पुस्तिका 2025–26 के अनुसार 31 मार्च 2026 को 12 उपमंडल, 17 तहसील और 14 उप-तहसील थीं। उपमंडल: मंडी सदर, कोटली, बल्ह, चच्योट (गोहर), बाली चौकी, जोगिंदरनगर, धर्मपुर, सरकाघाट, सुंदरनगर, करसोग, पधर और थुनाग। तहसीलें: मंडी सदर, औट, कोटली, बल्ह, चच्योट (गोहर), बाली चौकी, जोगिंदरनगर, लड़-भड़ोल, संधोल, धर्मपुर, सरकाघाट, बलद्वाड़ा, सुंदरनगर, निहरी, करसोग, पधर और थुनाग। उप-तहसीलें: कटौला, रिवालसर, थाची, मकरीड़ी, टिहरा, मंडप, भद्रोटा (डोपी), ढलवान, डेहर, पांगणा, बगशाड़, टिक्कन, छतरी और बगाचनोगी। भूमि रिकॉर्ड खोजते समय नवीनतम जमाबंदी या पोर्टल में दर्ज राजस्व इकाई चुनें।')}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/search" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#263e60] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#1d304b]">{t('Find village Jamabandi', 'गाँव की जमाबंदी खोजें')} <ArrowRight className="size-4" /></Link>
                <Link href="/map?district=Mandi" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#cbd5e1] bg-white px-4 py-3 text-sm font-semibold text-[#263e60]">{t('Open Mandi map', 'मंडी नक्शा खोलें')}</Link>
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-[#174f43]/20 bg-white shadow-[0_14px_36px_rgba(20,63,53,.12)]">
            <div className="relative overflow-hidden bg-[#e8f2ed] px-5 py-5 text-[#174f43] sm:px-7 sm:py-6">
              <div className="absolute -right-8 -top-12 size-40 rounded-full border-[22px] border-white/10" />
              <div className="relative flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-[#d2e6dc]"><FileSearch className="size-6" /></span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#376b5b]">{t('Start here · Mandi', 'यहाँ से शुरू करें · मंडी')}</p>
                  <h2 id="mandi-jamabandi-guide" className="mt-1 text-2xl font-semibold">{t('How to check Mandi Jamabandi Nakal and Shajra Nasb online', 'मंडी जमाबंदी नकल और शजरा-नस्ब ऑनलाइन कैसे देखें')}</h2>
                </div>
              </div>
              <p className="relative mt-3 max-w-xl text-sm leading-relaxed text-[#405f54]">{t('Use HimLand Check to reach the village-level record search, then complete the official record lookup.', 'गाँव-स्तरीय रिकॉर्ड खोज तक पहुँचने के लिए HimLand Check का उपयोग करें, फिर सरकारी रिकॉर्ड खोज पूरी करें।')}</p>
            </div>
            <div className="p-5 sm:p-7">
              <ol className="grid gap-3 sm:grid-cols-3">
                <li className="rounded-xl border border-[#dce8e2] bg-[#f5f8f5] p-4">
                  <span className="flex size-8 items-center justify-center rounded-full bg-[#174f43] text-sm font-bold text-white">1</span>
                  <h3 className="mt-3 font-semibold text-[#183b32]">{t('Choose location', 'स्थान चुनें')}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#53675f]">{t('Select Mandi, the recorded tehsil and your revenue village.', 'मंडी, दर्ज तहसील और अपना राजस्व गाँव चुनें।')}</p>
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
                <Link href="/search?districtCode=Mandi" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#174f43] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#103d33]">{t('Search Mandi Jamabandi', 'मंडी जमाबंदी खोजें')} <ArrowRight className="size-4" /></Link>
                <Link href="/check" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#cbd8d1] bg-white px-4 py-3 text-sm font-semibold text-[#174f43]">{t('Check a downloaded Nakal', 'डाउनलोड की गई नकल जाँचें')}</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="mandi-circle-rates">
          <div className="relative overflow-hidden rounded-2xl border border-[#65415f]/20 bg-white shadow-[0_14px_36px_rgba(67,42,65,.10)]">
            <div className="relative overflow-hidden bg-[#f2eaf1] px-5 py-5 text-[#50334b] sm:px-7 sm:py-6">
              <div className="absolute -right-8 -top-12 size-40 rounded-full border-[22px] border-white/10" />
              <div className="relative flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-[#e5d6e3]"><Building2 className="size-6" /></span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#76546f]">{t('Before registration · Mandi', 'पंजीकरण से पहले · मंडी')}</p>
                  <h2 id="mandi-circle-rates" className="mt-1 text-2xl font-semibold">{t('Mandi land circle rates', 'मंडी भूमि सर्किल रेट')}</h2>
                </div>
              </div>
              <p className="relative mt-3 max-w-2xl text-sm leading-relaxed text-[#685568]">{t('There is no single rate for the whole district. Start with the location and registration details for the land.', 'पूरे जिले के लिए एक ही दर नहीं है। जमीन के स्थान और पंजीकरण विवरण से शुरुआत करें।')}</p>
            </div>
            <div className="p-5 sm:p-7">
              <ol className="grid gap-3 sm:grid-cols-3">
                <li className="rounded-xl border border-[#e8dfe7] bg-[#faf7fa] p-4">
                  <span className="flex size-8 items-center justify-center rounded-full bg-[#65415f] text-sm font-bold text-white">1</span>
                  <h3 className="mt-3 font-semibold text-[#4e344b]">{t('Select location', 'स्थान चुनें')}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#685968]">{t('Choose Mandi and the relevant registration office or area.', 'मंडी और संबंधित पंजीकरण कार्यालय या क्षेत्र चुनें।')}</p>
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

        <section className="mt-12" aria-labelledby="mandi-revenue-context">
          <div className="mb-5">
            <p className="text-sm font-semibold uppercase tracking-[.14em] text-primary">{t('Mandi district profile', 'मंडी जिले की भौगोलिक और प्रशासनिक पहचान')}</p>
            <h2 id="mandi-revenue-context" className="mt-2 text-2xl font-semibold sm:text-3xl">{t('Mandi: why the revenue location matters', 'मंडी: राजस्व स्थान की सही पहचान क्यों ज़रूरी है')}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{t('Mandi, known as Chhoti Kashi, includes the Beas valley, the agricultural Balh Valley and remote hill settlements in the Seraj and Janjehli areas. A nearby town, valley or river name is not enough to identify the revenue village or tehsil recorded in a land document.', 'छोटी काशी के नाम से प्रसिद्ध मंडी जिले में ब्यास घाटी, कृषि प्रधान बल्ह घाटी और सराज तथा जंजैहली के दूरस्थ पहाड़ी क्षेत्र शामिल हैं। किसी नज़दीकी कस्बे, घाटी या नदी का नाम भूमि दस्तावेज़ में दर्ज राजस्व गाँव या तहसील की पहचान के लिए पर्याप्त नहीं है।')}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[#174f43]/20 bg-[#f5f8f5] p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-[#183b32]">{t('Balh Valley and the Beas corridor', 'बल्ह घाटी और ब्यास क्षेत्र')}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#53675f]">{t('The Balh Valley is an important agricultural belt, while Mandi town sits in the Beas valley. For a land search, use the village and tehsil printed in the revenue record; a nearby market, road or river does not establish the cadastral village.', 'बल्ह घाटी एक महत्वपूर्ण कृषि क्षेत्र है और मंडी नगर ब्यास घाटी में स्थित है। भूमि खोज के लिए राजस्व रिकॉर्ड में दर्ज गाँव और तहसील चुनें; नज़दीकी बाज़ार, सड़क या नदी से राजस्व गाँव की पहचान तय नहीं होती।')}</p>
            </div>
            <div className="rounded-2xl border border-[#263e60]/20 bg-[#f5f7fa] p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-[#1e3553]">{t('Seraj, Janjehli and hill settlements', 'सराज, जंजैहली और पहाड़ी बस्तियाँ')}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#40536b]">{t('In the Seraj and Janjehli side of the district, settlement names and local place names may differ from the revenue-village entry. Match the spelling and administrative unit on the Jamabandi before searching a Khasra or opening a map.', 'जिले के सराज और जंजैहली क्षेत्र में स्थानीय स्थान-नाम और राजस्व गाँव की प्रविष्टि अलग हो सकती है। खसरा खोजने या नक्शा खोलने से पहले जमाबंदी पर लिखी वर्तनी और प्रशासनिक इकाई मिलाएँ।')}</p>
            </div>
            <div className="rounded-2xl border border-[#65415f]/20 bg-[#faf7fa] p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-[#4e344b]">{t('District profile', 'जिला परिचय')}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#685968]">{t('Mandi covers about 3,950 sq km. The 2011 Census recorded a population of 999,777, literacy of 81.53%, a sex ratio of 1,007 and population density of 253 persons per sq km. These are historical Census figures, not current population estimates. The district administration reports 3,374 villages; this count is distinct from the HimBhoomi map-status denominator.', 'मंडी का क्षेत्रफल लगभग 3,950 वर्ग किमी है। 2011 की जनगणना में जनसंख्या 9,99,777, साक्षरता 81.53%, लिंगानुपात 1,007 और जनसंख्या घनत्व 253 व्यक्ति प्रति वर्ग किमी दर्ज था। ये ऐतिहासिक जनगणना आँकड़े हैं, वर्तमान जनसंख्या अनुमान नहीं। जिला प्रशासन 3,374 गाँव बताता है; यह संख्या हिमभूमि मैप-स्टेटस के कुल से अलग है।')}</p>
            </div>
            <div className="rounded-2xl border border-[#263e60]/20 bg-[#f5f7fa] p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-[#1e3553]">{t('Mandi town and district history', 'मंडी नगर और जिले का इतिहास')}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#40536b]">{t('Mandi district was formed on 15 April 1948 through the merger of the former princely states of Mandi and Suket. The district is also known for the Shivratri fair and its historic temples; these place references are useful context, but should not replace the revenue village named in a land record.', 'मंडी जिला 15 अप्रैल 1948 को पूर्व रियासतों मंडी और सुकेत के विलय से बना। यह शिवरात्रि मेले और ऐतिहासिक मंदिरों के लिए भी जाना जाता है; ये स्थान-संदर्भ उपयोगी हैं, लेकिन भूमि रिकॉर्ड में दर्ज राजस्व गाँव का विकल्प नहीं हैं।')}</p>
            </div>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="mandi-faq">
          <h2 id="mandi-faq" className="text-2xl font-semibold sm:text-3xl">{t('Frequently asked questions', 'अक्सर पूछे जाने वाले सवाल')}</h2>
          <div className="mt-5 divide-y rounded-2xl border bg-card px-5">
            {faqs.map(({ q, a }) => (
              <details key={q} className="py-4">
                <summary className="cursor-pointer font-semibold">{q}</summary>
                <p className="mt-2 max-w-4xl text-sm leading-relaxed text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <DistrictInterlinks current="mandi" locale={locale} />

        <section className="mt-12 grid gap-5 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border bg-card p-5 sm:p-7">
            <div className="flex items-center gap-3"><BookOpen className="size-6 text-primary" /><h2 id="mandi-sources" className="text-xl font-semibold">{t('Sources and data dates', 'स्रोत और डेटा की तारीखें')}</h2></div>
            <ul className="mt-4 space-y-3 text-sm">
              <li><a href="https://hpmandi.nic.in/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Mandi District Administration', 'मंडी जिला प्रशासन')}</a> <span className="text-muted-foreground">— {t('district administration, village and local notices', 'जिला प्रशासन और स्थानीय सूचनाएँ')}</span></li>
              <li><a href={MAP_STATUS_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('HimBhoomi map-status dashboard', 'हिमभूमि मैप-स्टेटस डैशबोर्ड')}</a> <span className="text-muted-foreground">— {t('map figures imported ', 'आयात किए गए नक्शा आँकड़े')}</span></li>
              <li><a href={JAMABANDI_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('HimBhoomi citizen portal', 'हिमभूमि नागरिक पोर्टल')}</a> <span className="text-muted-foreground">— {t('Jamabandi and Shajra Nasb access', 'जमाबंदी और शजरा-नस्ब उपलब्धता')}</span></li>
              <li><a href="https://econstats.hp.gov.in/wp-content/uploads/2026/11/Statistical-Year-Book-2025-26.pdf" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('HP Statistical Year Book 2025–26', 'हिमाचल प्रदेश सांख्यिकी वर्ष-पुस्तिका 2025–26')}</a></li>
              <li><a href={MEGH_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">MEGH / NGDRS Himachal Pradesh</a> <span className="text-muted-foreground">— {t('registration and circle-rate services', 'पंजीकरण और सर्किल रेट सेवाएँ')}</span></li>
            </ul>

            <div className="mt-4 flex items-center gap-2 border-t pt-4 text-xs text-muted-foreground"><CalendarDays className="size-4" />{t('Page reviewed', 'पृष्ठ समीक्षा')}: {reviewed}</div>
          </div>
          <aside className="rounded-2xl border border-primary/15 bg-primary/[.045] p-5 sm:p-7">
            <h2 id="mandi-about" className="text-xl font-semibold">{t('About this information', 'इस जानकारी के बारे में')}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t('HimLand Check is an independent information resource, not a Himachal Pradesh Government website. It does not issue certified records, title opinions or official demarcation orders. Confirm current entries and schedules with the relevant Revenue or Registration Office.', 'HimLand Check एक स्वतंत्र सूचना मंच है, हिमाचल प्रदेश सरकार की वेबसाइट नहीं। यह प्रमाणित रिकॉर्ड, टाइटल राय या आधिकारिक निशानदेही आदेश जारी नहीं करता। वर्तमान प्रविष्टियों और दर-सूचियों की पुष्टि संबंधित राजस्व या पंजीकरण कार्यालय से करें।')}</p>
          </aside>
        </section>
      </div>
    </article>
  );
}
