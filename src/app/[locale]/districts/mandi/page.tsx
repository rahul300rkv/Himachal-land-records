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
      q: t('What is the BhuNaksha HP Mandi village coverage rate?', 'भू-नक्शा HP मंडी पर गाँवों का कवरेज कितना है?'),
      a: t('Mandi shows very high digitisation in the HimBhoomi dashboard snapshot: 3,354 of 3,367 villages are digitised — 2,569 georeferenced, 785 digitised without georeferencing, and only 13 not digitised. District administration pages list 3,374 villages separately.', 'हिमभूमि डैशबोर्ड स्नैपशॉट में मंडी में उच्च डिजिटलीकरण दर्ज है: 3,367 गाँवों में से 3,354 डिजिटाइज़ हैं — 2,569 जियोरेफरेंस, 785 बिना जियोरेफरेंस के डिजिटाइज़ और केवल 13 डिजिटाइज़ नहीं हैं। प्रशासनिक पृष्ठ 3,374 गाँव बताता है।'),
    },
    {
      q: t('How many tehsils and sub-tehsils handle Mandi Jamabandi records?', 'मंडी जमाबंदी रिकॉर्ड कितनी तहसीलों और उप-तहसीलों में बँटे हैं?'),
      a: t('Mandi has 12 subdivisions, 17 tehsils (including Mandi Sadar, Balh/Balah, Sundernagar, JoginderNagar, Sarkaghat, Karsog, Padhar, Thunag and Dharmapur) and 14 sub-tehsils (such as Rewalsar, Pangana, Dehar, Thachi and Bagachanogi). Always verify which unit holds your mohal.', 'मंडी में 12 उपमंडल, 17 तहसीलें (मंडी सदर, बल्ह, सुंदरनगर, जोगिंद्रनगर, सरकाघाट, करसोग, पधर, थुनाग, धर्मपुर आदि) और 14 उप-तहसीलें (रिवालसर, पांगणा, डैहर, थाची, बगचानोगी आदि) हैं। अपने मुहाल की सटीक इकाई की पुष्टि करें।'),
    },
    {
      q: t('Why do 785 Mandi villages show as digitised but not georeferenced?', 'मंडी के 785 गाँव केवल डिजिटाइज़ पर जियोरेफरेंस क्यों नहीं दिखते?'),
      a: t('In those 785 villages, the cadastral parcel sheet may be digitised on BhuNaksha HP Mandi for boundary viewing without satellite coordinate alignment. Confirm on-ground alignment and local circle rates through Sundernagar, Sarkaghat, Karsog or Mandi Sadar before closing a deal.', 'इन 785 गाँवों में भू-नक्शा HP मंडी पर भूखंड शीट दिख सकती है, लेकिन उसका सैटेलाइट समन्वय (जियोरेफरेंसिंग) पूरा नहीं हुआ है। सौदे से पहले सुंदरनगर, सरकाघाट, करसोग या सदर कार्यालय से सीमा और सर्किल रेट की पुष्टि करें।'),
    },
  ];

  return (
    <article className="mandi-district-page">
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

        

        <section className="mt-10" aria-labelledby="mandi-administration">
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
                  </section>

        <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-border/80 bg-muted/35 p-4 text-sm sm:p-5">
          <Link href="/search?districtCode=Mandi" className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#174f43] px-4 py-2 font-semibold text-white hover:bg-[#103d33]">{t('Search Mandi Jamabandi', 'मंडी जमाबंदी खोजें')}</Link>
          <Link href="/circle-rate" className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#65415f]/30 bg-white px-4 py-2 font-semibold text-[#50334b] hover:bg-[#faf7fa]">{t('Circle-rate lookup', 'सर्किल रेट देखें')}</Link>
          <Link href="/blog/ehimbhoomi-himachal-land-records-guide" className="inline-flex min-h-10 items-center gap-1.5 font-semibold text-primary underline underline-offset-4">{t('Step-by-step Jamabandi guide', 'जमाबंदी गाइड पढ़ें')}</Link>
          <Link href="/check" className="inline-flex min-h-10 items-center gap-1.5 font-semibold text-primary underline underline-offset-4">{t('Check a Nakal PDF', 'नकल PDF जाँचें')}</Link>
        </div>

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
