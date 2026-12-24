import type { Metadata } from 'next';
import Image from 'next/image';
import { SolanCoverageChart } from './SolanCoverageChart';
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
    path: '/districts/solan',
    title: hi
      ? 'सोलन जमाबंदी और भू-नक्शा | तहसील, गाँव व सर्किल रेट'
      : 'Solan Jamabandi Nakal & BhuNaksha Map Online (2026 Guide)',
    description: hi
      ? 'सोलन की 7 तहसीलों और 7 उप-तहसीलों की जानकारी, भू-नक्शा डिजिटलीकरण के दिनांकित आँकड़े और जमाबंदी व सर्किल रेट के आधिकारिक लिंक।'
      : 'Check Solan district Jamabandi Nakal, Shajra Nasb, BhuNaksha cadastral maps, and NGDRS circle rates across all 7 tehsils and 7 sub-tehsils in Himachal Pradesh.',
  });
}

export default async function SolanDistrictPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const hi = locale === 'hi';
  const t = (en: string, hindi: string) => hi ? hindi : en;
  const reviewed = '15 December 2026';

  const breadcrumbTrail = [
    { name: t('Home', 'होम'), href: '/' },
    { name: t('Solan', 'सोलन'), href: '/districts/solan' },
  ];

  const description = t(
    'Solan district has 7 tehsils and 7 sub-tehsils (31 March 2026). This page explains how to identify the correct revenue village across its valley and mountain regions, check Jamabandi access and interpret the district’s dated BhuNaksha map-status figures.',
    '31 मार्च 2026 के अनुसार सोलन जिले में 7 तहसील और 7 उप-तहसील हैं। यहाँ घाटियों और पर्वतीय क्षेत्रों में सही राजस्व गाँव पहचानने, जमाबंदी देखने और भू-नक्शा स्थिति के दिनांकित जिला आँकड़ों को समझने की जानकारी है।',
  );

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: t('Solan Jamabandi and BhuNaksha', 'सोलन जमाबंदी और भू-नक्शा'),
    description,
    dateModified: '2026-12-15',
    inLanguage: hi ? 'hi-IN' : 'en-IN',
    about: {
      '@type': 'AdministrativeArea',
      name: 'Solan',
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Himachal Pradesh, India' },
    },
  };


  const faqs = [
    {
      q: t('What is the BhuNaksha HP Solan digitisation status?', 'भू-नक्शा HP सोलन में डिजिटलीकरण की स्थिति क्या है?'),
      a: t('In the HimBhoomi dashboard snapshot, 2,523 of 2,623 Solan villages are digitised: 2,251 are georeferenced, 272 are digitised without georeferencing, and 100 are not digitised across 14 map-status units.', 'हिमभूमि डैशबोर्ड स्नैपशॉट में सोलन के 2,623 गाँवों में से 2,523 डिजिटाइज़ हैं: 2,251 जियोरेफरेंस हैं, 272 बिना जियोरेफरेंस के डिजिटाइज़ हैं और 100 डिजिटाइज़ नहीं हैं (14 मैप-स्टेटस इकाइयाँ)।'),
    },
    {
      q: t('How are Baddi, Nalagarh, Kasauli and Parwanoo split across Solan revenue units?', 'बद्दी, नालागढ़, कसौली और परवाणू किन राजस्व इकाइयों में बँटे हैं?'),
      a: t('Solan comprises 7 tehsils (Arki, Kandaghat, Nalagarh, Solan, Baddi, Ramshahr and Kasauli) and 7 sub-tehsils (Darlaghat, Krishangarh, Kunihar, Mamlig, Panjehra, Parwanoo and Loharghat). Industrial plots near Baddi or Nalagarh may fall under Baddi, Nalagarh or Panjehra rather than Solan Sadar.', 'सोलन में 7 तहसीलें (अर्की, कंडाघाट, नालागढ़, सोलन, बद्दी, रामशहर, कसौली) और 7 उप-तहसीलें (दाड़लाघाट, कृष्णगढ़, कुनिहार, ममलीग, पंजहेड़ा, परवाणू, लोहारघाट) हैं। औद्योगिक प्लॉट बद्दी, नालागढ़ या पंजहेड़ा में दर्ज हो सकते हैं।'),
    },
    {
      q: t('How do I pair Solan Jamabandi checks with circle rates and Section 118 rules?', 'सोलन जमाबंदी जाँच को सर्किल रेट और धारा 118 से कैसे जोड़ें?'),
      a: t('Confirm the exact tehsil on your Solan Jamabandi, cross-check the plot on BhuNaksha HP Solan, pull the Sub-Registrar valuation list for Baddi, Kasauli, Kandaghat or Solan, and check land-classification/Section 118 rules separately for industrial or non-agriculturist purchases.', 'सोलन जमाबंदी में सटीक तहसील की पुष्टि करें, भू-नक्शा HP सोलन पर प्लॉट मिलाएँ, बद्दी, कसौली, कंडाघाट या सोलन उप-पंजीयक सूची देखें और गैर-कृषक/औद्योगिक खरीद के लिए धारा 118 के नियम अलग से जाँचें।'),
    },
  ];

  return (
    <article className="solan-district-page">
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
              <p className="text-sm font-semibold uppercase tracking-[.18em] text-primary">{t('Solan district · Himachal Pradesh', 'सोलन जिला · हिमाचल प्रदेश')}</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#172f3d] sm:text-5xl lg:text-6xl">{t('Solan Jamabandi Nakal & BhuNaksha Map Online', 'सोलन जमाबंदी नकल और भू-नक्शा ऑनलाइन')}</h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#405968] sm:text-xl">{description}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/search" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <FileSearch className="size-4" /> {t('Search Jamabandi', 'जमाबंदी खोजें')} <ArrowRight className="size-4" />
                </Link>
                <Link href="/map?district=Solan" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#cbd6d0] bg-white px-5 py-3 text-sm font-semibold text-[#214d42]">
                  <MapPinned className="size-4" /> {t('Open Solan map', 'सोलन नक्शा खोलें')}
                </Link>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[34rem]">
              <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white p-5 shadow-[0_18px_48px_rgba(23,47,61,.12)] sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[.16em] text-primary">{t('District locator illustration', 'जिला लोकेटर चित्र')}</p>
                    <h2 className="mt-1 text-2xl font-semibold text-[#102b4e] sm:text-3xl">{t('Solan', 'सोलन')}</h2>
                  </div>
                  <span className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">HP · IN</span>
                </div>
                <div className="mt-4 flex items-center justify-center overflow-hidden rounded-2xl bg-white px-3 py-2">
                  <Image src="/images/solan-district-map.webp" alt={t('Illustrative Solan district locator graphic in Himachal Pradesh; not an official boundary or cadastral map', 'हिमाचल प्रदेश में सोलन जिले का सांकेतिक लोकेटर चित्र; आधिकारिक सीमा या भूकर नक्शा नहीं')} width={480} height={320} priority sizes="(max-width: 768px) 100vw, 520px" className="h-auto max-h-[23rem] w-full object-contain" />
                </div>
                <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"><Info className="mt-0.5 size-4 shrink-0" />{t('Illustration only. For village and parcel map availability, use the official status dashboard linked below.', 'केवल सांकेतिक चित्र। गाँव और खसरा नक्शे की उपलब्धता के लिए नीचे दिया सरकारी स्टेटस डैशबोर्ड देखें।')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DistrictSectionNav locale={locale} />

      <div className="container max-w-7xl py-8 sm:py-12">
        <section aria-labelledby="solan-coverage">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[.14em] text-primary">{t('HimBhoomi dashboard snapshot', 'हिमभूमि डैशबोर्ड स्नैपशॉट')}</p>
              <h2 id="solan-coverage" className="mt-2 text-2xl font-semibold sm:text-3xl">{t('Solan BhuNaksha digitisation and georeferencing status (HimBhoomi)', 'हिमभूमि पर सोलन भू-नक्शा डिजिटलीकरण और जियोरेफरेंसिंग स्थिति')}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{t('The dashboard recorded 2,523 of 2,623 villages as digitised in this import. Of these, 2,251 are georeferenced and 272 are digitised but not georeferenced; 100 are not digitised. The dashboard lists 14 map-status units, separate from the district directory’s 7 tehsils and 7 sub-tehsils.', 'इस डैशबोर्ड आयात में 2,623 गाँवों में से 2,523 डिजिटाइज़ दर्ज थे। इनमें से 2,251 जियोरेफरेंस हैं और 272 डिजिटाइज़ हैं लेकिन जियोरेफरेंस नहीं; 100 डिजिटाइज़ नहीं हैं। डैशबोर्ड की 14 मैप-स्टेटस इकाइयाँ जिला निर्देशिका की 7 तहसीलों और 7 उप-तहसीलों से अलग रिपोर्टिंग इकाइयाँ हैं।')}</p>
            </div>
            <p className="rounded-lg border border-amber-500/30 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-950">{t('Historical snapshot', 'पुराना स्नैपशॉट')}</p>
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
            <div className="rounded-2xl border border-border/70 bg-card p-4 sm:p-5">
              <h3 className="font-semibold text-foreground">{t('Revenue villages by digitisation status (2,523 of 2,623 villages)', 'डिजिटलीकरण स्थिति के अनुसार राजस्व गाँव (2,623 में से 2,523 गाँव)')}</h3>
              <p className="mb-2 text-xs text-muted-foreground">{t('HimBhoomi dashboard import', 'हिमभूमि डैशबोर्ड आयात')}</p>
              <SolanCoverageChart locale={locale} />
            </div>
            <div className="grid content-center gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <div className="rounded-xl border bg-card p-4"><p className="text-2xl font-semibold text-emerald-700">2,251</p><p className="mt-1 font-semibold">{t('Georeferenced', 'जियोरेफरेंस किए गए')}</p><p className="mt-1 text-sm text-muted-foreground">{t('85.82% of 2,623 dashboard villages', '2,623 डैशबोर्ड गाँवों का 85.82%')}</p></div>
              <div className="rounded-xl border bg-card p-4"><p className="text-2xl font-semibold text-amber-700">272</p><p className="mt-1 font-semibold">{t('Digitised, not georeferenced', 'डिजिटाइज़, जियोरेफरेंस नहीं')}</p><p className="mt-1 text-sm text-muted-foreground">{t('10.78% of digitised villages; 10.37% of all 2,623 villages', 'डिजिटाइज़ गाँवों का 10.78%; कुल 2,623 गाँवों का 10.37%')}</p></div>
              <div className="rounded-xl border bg-card p-4"><p className="text-2xl font-semibold text-slate-600">100</p><p className="mt-1 font-semibold">{t('Not digitised in this import', 'इस आयात में डिजिटाइज़ नहीं')}</p></div>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground"><a href={MAP_STATUS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">{t('View the village-level status on HimBhoomi', 'हिमभूमि पर गाँव-स्तरीय स्थिति देखें')}</a></p>
        </section>

        

        <section className="mt-10" aria-labelledby="solan-administration">
          <div className="relative overflow-hidden rounded-2xl border border-[#263e60]/20 bg-white shadow-[0_14px_36px_rgba(25,48,77,.10)]">
            <div className="relative overflow-hidden bg-[#eaf0f8] px-5 py-5 text-[#1e3553] sm:px-7 sm:py-6">
              <div className="absolute -right-8 -top-12 size-40 rounded-full border-[22px] border-white/10" />
              <div className="relative flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-[#d5e1f0]"><Building2 className="size-6" /></span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#425b7a]">{t('Solan · Revenue administration', 'सोलन · राजस्व प्रशासन')}</p>
                  <h2 id="solan-administration" className="mt-1 text-2xl font-semibold">{t('Tehsils and sub-tehsils in Solan district', 'सोलन जिले की तहसीलें और उप-तहसीलें')}</h2>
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
                  <p className="font-semibold text-[#263e60]">{t('Tehsils (7)', 'तहसीलें (7)')}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#40536b]">{t('Arki · Kandaghat · Nalagarh · Solan · Baddi · Ramshahr (Ramshehar) · Kasauli', 'अर्की · कंडाघाट · नालागढ़ · सोलन · बद्दी · रामशहर (रामशेहर) · कसौली')}</p>
                </div>
                <div className="rounded-xl border border-[#dce4ee] bg-[#f5f7fa] p-4">
                  <p className="font-semibold text-[#263e60]">{t('Sub-tehsils (7)', 'उप-तहसीलें (7)')}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#40536b]">{t('Darlaghat · Krishangarh · Kunihar · Mamlig (Mamligh) · Panjehra · Parwanoo · Loharghat', 'दारलाघाट · कृष्णगढ़ · कुनिहार · ममलिग (ममलीग) · पंजेहरा · परवाणू · लोहाघाट')}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t('Reported by the Solan district administration directory (updated 6 October 2025). For a land-record search, use the tehsil/revenue unit printed on the latest Jamabandi or shown in the portal.', 'सोलन जिला प्रशासन निर्देशिका के अनुसार (अद्यतन: 6 अक्टूबर 2025)। भूमि रिकॉर्ड खोजते समय नवीनतम जमाबंदी या पोर्टल में दर्ज तहसील/राजस्व इकाई चुनें।')}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/search" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#263e60] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#1d304b]">{t('Find village Jamabandi', 'गाँव की जमाबंदी खोजें')} <ArrowRight className="size-4" /></Link>
                <Link href="/map?district=Solan" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#cbd5e1] bg-white px-4 py-3 text-sm font-semibold text-[#263e60]">{t('Open Solan map', 'सोलन नक्शा खोलें')}</Link>
              </div>
            </div>
          </div>
                  </section>

        <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-border/80 bg-muted/35 p-4 text-sm sm:p-5">
          <Link href="/search?districtCode=Solan" className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#174f43] px-4 py-2 font-semibold text-white hover:bg-[#103d33]">{t('Search Solan Jamabandi', 'सोलन जमाबंदी खोजें')}</Link>
          <Link href="/circle-rate" className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#65415f]/30 bg-white px-4 py-2 font-semibold text-[#50334b] hover:bg-[#faf7fa]">{t('Circle-rate lookup', 'सर्किल रेट देखें')}</Link>
          <Link href="/blog/ehimbhoomi-himachal-land-records-guide" className="inline-flex min-h-10 items-center gap-1.5 font-semibold text-primary underline underline-offset-4">{t('Step-by-step Jamabandi guide', 'जमाबंदी गाइड पढ़ें')}</Link>
          <Link href="/check" className="inline-flex min-h-10 items-center gap-1.5 font-semibold text-primary underline underline-offset-4">{t('Check a Nakal PDF', 'नकल PDF जाँचें')}</Link>
        </div>

        <section className="mt-12" aria-labelledby="solan-revenue-context"><h2 id="solan-revenue-context" className="text-2xl font-semibold sm:text-3xl">{t('Solan: why the revenue location matters','सोलन: राजस्व स्थान की सही पहचान क्यों ज़रूरी है')}</h2><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t('Solan includes the Doon Valley in Nalagarh tehsil, Saproon Valley in Solan tehsil and Kunihar Valley in Arki tehsil. Baddi’s industrial belt, Solan town, Kasauli, Chail and Parwanoo are familiar location names, but they do not replace the exact revenue village and tehsil on a Jamabandi. Catchments drain towards the Satluj, Yamuna and Ghaggar systems. Match the recorded revenue village before searching or comparing land records.','सोलन में नालागढ़ तहसील की दून घाटी, सोलन तहसील की सपरून घाटी और अर्की तहसील की कुनिहार घाटी शामिल हैं। बद्दी का औद्योगिक क्षेत्र, सोलन नगर, कसौली, चायल और परवाणू परिचित स्थान नाम हैं, लेकिन ये जमाबंदी में दर्ज राजस्व गाँव और तहसील का विकल्प नहीं हैं। जिले का जल-निकास सतलुज, यमुना और घग्गर प्रणालियों की ओर है। भूमि रिकॉर्ड खोजने या तुलना करने से पहले दर्ज राजस्व गाँव मिलाएँ।')}</p><div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">{t('Village-count note: the HimBhoomi dashboard snapshot reports 2,623 villages. The district administration revenue-village directory reports 2,614, while the 2011 Census District Census Handbook records 2,544 villages (2,383 inhabited and 161 uninhabited). These are different datasets with different reporting bases; the chart above uses only the HimBhoomi snapshot denominator.','गाँवों की संख्या पर ध्यान दें: हिमभूमि डैशबोर्ड स्नैपशॉट में 2,623 गाँव दर्ज हैं। जिला प्रशासन की राजस्व गाँव निर्देशिका में 2,614, जबकि 2011 की जनगणना जिला पुस्तिका में 2,544 गाँव (2,383 आबाद और 161 अनाबाद) दर्ज हैं। ये अलग डेटा सेट और रिपोर्टिंग आधार हैं; ऊपर का चार्ट केवल हिमभूमि स्नैपशॉट के कुल पर आधारित है।')}</div></section>

        


        <section className="mt-12" aria-labelledby="solan-faq">
          <h2 id="solan-faq" className="text-2xl font-semibold sm:text-3xl">{t('Frequently asked questions', 'अक्सर पूछे जाने वाले सवाल')}</h2>
          <div className="mt-5 divide-y rounded-2xl border bg-card px-5">
            {faqs.map(({ q, a }) => (
              <details key={q} className="py-4">
                <summary className="cursor-pointer font-semibold">{q}</summary>
                <p className="mt-2 max-w-4xl text-sm leading-relaxed text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <DistrictInterlinks current="solan" locale={locale} />

        <section className="mt-12 grid gap-5 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border bg-card p-5 sm:p-7">
            <div className="flex items-center gap-3"><BookOpen className="size-6 text-primary" /><h2 id="solan-sources" className="text-xl font-semibold">{t('Sources and data dates', 'स्रोत और डेटा की तारीखें')}</h2></div>
            <ul className="mt-4 space-y-3 text-sm">
              <li><a href="https://hpsolan.nic.in/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Solan District Administration', 'सोलन जिला प्रशासन')}</a> <span className="text-muted-foreground">— {t('district administration and local notices', 'जिला प्रशासन और स्थानीय सूचनाएँ')}</span></li>
              <li><a href="https://hpsolan.nic.in/tehsils-sub-tehsils/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Solan tehsils and sub-tehsils', 'सोलन की तहसीलें और उप-तहसीलें')}</a></li>
              <li><a href="https://hpsolan.nic.in/demography/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Solan district demography', 'सोलन जिले की जनसांख्यिकी')}</a></li>
              <li><a href="https://hpsolan.nic.in/about-district/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Solan district geography and history', 'सोलन जिले का भूगोल और इतिहास')}</a></li>
              <li><a href="https://econstats.hp.gov.in/wp-content/uploads/2026/11/Statistical-Year-Book-2025-26.pdf" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('HP Statistical Year Book 2025–26', 'हिमाचल प्रदेश सांख्यिकी वर्ष-पुस्तिका 2025–26')}</a> — {t('administrative position as at 31 March 2026', '31 मार्च 2026 की प्रशासनिक स्थिति')}</li>
              <li><a href="https://censusindia.gov.in/nada/index.php/catalog/486/download/1592/DH_2011_0209_PART_A_DCHB_SOLAN.pdf" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Solan District Survey Report', 'सोलन जिला सर्वेक्षण रिपोर्ट')}</a></li>
              <li><a href="https://hpsamb.hp.gov.in/solan_home" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Solan agriculture and geographic zones', 'सोलन के कृषि और भौगोलिक क्षेत्र')}</a></li>
              <li><a href={MAP_STATUS_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('HimBhoomi map-status dashboard', 'हिमभूमि मैप-स्टेटस डैशबोर्ड')}</a> <span className="text-muted-foreground">— {t('map figures imported ', 'आयात किए गए नक्शा आँकड़े')}</span></li>
              <li><a href={JAMABANDI_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('HimBhoomi citizen portal', 'हिमभूमि नागरिक पोर्टल')}</a> <span className="text-muted-foreground">— {t('Jamabandi and Shajra Nasb access', 'जमाबंदी और शजरा-नस्ब उपलब्धता')}</span></li>
              <li><a href="https://himachal.nic.in/en-IN/RevenueDepartment" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Himachal Pradesh Revenue Department', 'हिमाचल प्रदेश राजस्व विभाग')}</a></li>
              <li><a href={MEGH_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">MEGH / NGDRS Himachal Pradesh</a> <span className="text-muted-foreground">— {t('registration and circle-rate services', 'पंजीकरण और सर्किल रेट सेवाएँ')}</span></li>
            </ul>

            <div className="mt-4 flex items-center gap-2 border-t pt-4 text-xs text-muted-foreground"><CalendarDays className="size-4" />{t('Page reviewed', 'पृष्ठ समीक्षा')}: {reviewed}</div>
          </div>
          <aside className="rounded-2xl border border-primary/15 bg-primary/[.045] p-5 sm:p-7">
            <h2 id="solan-about" className="text-xl font-semibold">{t('About this information', 'इस जानकारी के बारे में')}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t('HimLand Check is an independent information resource, not a Himachal Pradesh Government website. It does not issue certified records, title opinions or official demarcation orders. Confirm current entries and schedules with the relevant Revenue or Registration Office.', 'HimLand Check एक स्वतंत्र सूचना मंच है, हिमाचल प्रदेश सरकार की वेबसाइट नहीं। यह प्रमाणित रिकॉर्ड, टाइटल राय या आधिकारिक निशानदेही आदेश जारी नहीं करता। वर्तमान प्रविष्टियों और दर-सूचियों की पुष्टि संबंधित राजस्व या पंजीकरण कार्यालय से करें।')}</p>
          </aside>
        </section>
      </div>
    </article>
  );
}
