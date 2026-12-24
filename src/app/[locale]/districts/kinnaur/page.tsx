import type { Metadata } from 'next';
import Image from 'next/image';
import { KinnaurCoverageChart } from './KinnaurCoverageChart';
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
    path: '/districts/kinnaur',
    title: hi
      ? 'किन्नौर जमाबंदी और भू-नक्शा | तहसील, गाँव व सर्किल रेट'
      : 'Kinnaur Jamabandi Nakal & BhuNaksha Map Online (2026 Guide)',
    description: hi
      ? 'किन्नौर की 5 तहसीलों और 2 उप-तहसीलों की जानकारी, भू-नक्शा डिजिटलीकरण के दिनांकित आँकड़े और जमाबंदी व सर्किल रेट के आधिकारिक लिंक।'
      : 'Check Kinnaur district Jamabandi Nakal, Shajra Nasb, BhuNaksha cadastral maps, and NGDRS circle rates across all 5 tehsils and 2 sub-tehsils in Himachal Pradesh.',
  });
}

export default async function KinnaurDistrictPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const hi = locale === 'hi';
  const t = (en: string, hindi: string) => hi ? hindi : en;
  const reviewed = '15 December 2026';

  const breadcrumbTrail = [
    { name: t('Home', 'होम'), href: '/' },
    { name: t('Kinnaur', 'किन्नौर'), href: '/districts/kinnaur' },
  ];

  const description = t(
    'Kinnaur district has 5 tehsils and 2 sub-tehsils (31 March 2026). This page explains how to find the right revenue unit, check village-level Jamabandi access and interpret the district’s dated BhuNaksha map-status figures.',
    '31 मार्च 2026 के अनुसार किन्नौर जिले में 5 तहसील और 2 उप-तहसील हैं। यहाँ सही राजस्व इकाई चुनने, गाँव की जमाबंदी देखने और भू-नक्शा स्थिति के दिनांकित जिला आँकड़ों को समझने की जानकारी है।',
  );

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: t('Kinnaur Jamabandi and BhuNaksha', 'किन्नौर जमाबंदी और भू-नक्शा'),
    description,
    dateModified: '2026-12-15',
    inLanguage: hi ? 'hi-IN' : 'en-IN',
    about: {
      '@type': 'AdministrativeArea',
      name: 'Kinnaur',
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Himachal Pradesh, India' },
    },
  };


  const faqs = [
    {
      q: t('What share of Kinnaur is digitised on BhuNaksha HP Kinnaur?', 'भू-नक्शा HP किन्नौर पर कितने गाँव डिजिटाइज़ हैं?'),
      a: t('HimBhoomi’s snapshot tracks 660 Kinnaur revenue villages: 510 are georeferenced (77.27%), 22 are digitised only, and 128 are not digitised. Because the district administration separately cites 662 revenue villages, cross-check unmapped high-altitude parcels with the local office.', 'हिमभूमि स्नैपशॉट में किन्नौर के 660 राजस्व गाँव दर्ज हैं: 510 जियोरेफरेंस (77.27%) हैं, 22 केवल डिजिटाइज़ हैं और 128 डिजिटाइज़ नहीं हैं। जिला प्रशासन 662 गाँव बताता है; न दिखने वाले उच्च-पर्वतीय खसरों की पुष्टि स्थानीय कार्यालय से करें।'),
    },
    {
      q: t('How are Kinnaur’s 5 tehsils and 2 sub-tehsils structured?', 'किन्नौर की 5 तहसीलों और 2 उप-तहसीलों की संरचना क्या है?'),
      a: t('Kinnaur comprises five tehsils — Kalpa, Morang, Nichar, Poo and Sangla — and two sub-tehsils: Hangrang and Tapri. Reckong Peo sits inside the Kalpa area, so never substitute a valley name such as Sangla Valley for the recorded revenue unit.', 'किन्नौर में पाँच तहसीलें — कल्पा, मोरांग, निचार, पूह और सांगला — तथा दो उप-तहसीलें हांगरांग और टापरी हैं। रिकांग पिओ कल्पा क्षेत्र में आता है; दर्ज राजस्व इकाई के स्थान पर केवल घाटी का नाम न चुनें।'),
    },
    {
      q: t('What makes Kinnaur Jamabandi checks different across Sutlej and Baspa valleys?', 'सतलुज और बास्पा घाटी में किन्नौर जमाबंदी जाँचते समय क्या अलग है?'),
      a: t('High mountain settlements can sit close on a road yet belong to separate tehsils or sub-tehsils (for instance Tapri versus Nichar, or Hangrang versus Poo). Verify the exact village spelling on the Jamabandi before checking BhuNaksha HP Kinnaur or registration valuation rates.', 'सड़क से नज़दीक दिखने वाली बस्तियाँ अलग तहसील या उप-तहसील (जैसे टापरी बनाम निचार, या हांगरांग बनाम पूह) में हो सकती हैं। भू-नक्शा HP किन्नौर या सर्किल रेट देखने से पहले जमाबंदी पर दर्ज गाँव की वर्तनी मिलाएँ।'),
    },
  ];

  return (
    <article className="kinnaur-district-page">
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
              <p className="text-sm font-semibold uppercase tracking-[.18em] text-primary">{t('Kinnaur district · Himachal Pradesh', 'किन्नौर जिला · हिमाचल प्रदेश')}</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#172f3d] sm:text-5xl lg:text-6xl">{t('Kinnaur Jamabandi Nakal & BhuNaksha Map Online', 'किन्नौर जमाबंदी नकल और भू-नक्शा ऑनलाइन')}</h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#405968] sm:text-xl">{description}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/search" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <FileSearch className="size-4" /> {t('Search Jamabandi', 'जमाबंदी खोजें')} <ArrowRight className="size-4" />
                </Link>
                <Link href="/map?district=Kinnaur" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#cbd6d0] bg-white px-5 py-3 text-sm font-semibold text-[#214d42]">
                  <MapPinned className="size-4" /> {t('Open Kinnaur map', 'किन्नौर नक्शा खोलें')}
                </Link>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[34rem]">
              <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white p-5 shadow-[0_18px_48px_rgba(23,47,61,.12)] sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[.16em] text-primary">{t('District locator illustration', 'जिला लोकेटर चित्र')}</p>
                    <h2 className="mt-1 text-2xl font-semibold text-[#102b4e] sm:text-3xl">{t('Kinnaur', 'किन्नौर')}</h2>
                  </div>
                  <span className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">HP · IN</span>
                </div>
                <div className="mt-4 flex items-center justify-center overflow-hidden rounded-2xl bg-white px-3 py-2">
                  <Image src="/images/kinnaur-district-map.webp" alt={t('Illustrative Kinnaur district locator graphic in Himachal Pradesh; not an official boundary or cadastral map', 'हिमाचल प्रदेश में किन्नौर जिले का सांकेतिक लोकेटर चित्र; आधिकारिक सीमा या भूकर नक्शा नहीं')} width={480} height={320} priority sizes="(max-width: 768px) 100vw, 520px" className="h-auto max-h-[23rem] w-full object-contain" />
                </div>
                <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"><Info className="mt-0.5 size-4 shrink-0" />{t('Illustration only. For village and parcel map availability, use the official status dashboard linked below.', 'केवल सांकेतिक चित्र। गाँव और खसरा नक्शे की उपलब्धता के लिए नीचे दिया सरकारी स्टेटस डैशबोर्ड देखें।')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DistrictSectionNav locale={locale} />

      <div className="container max-w-7xl py-8 sm:py-12">
        <section aria-labelledby="kinnaur-coverage">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[.14em] text-primary">{t('HimBhoomi dashboard snapshot', 'हिमभूमि डैशबोर्ड स्नैपशॉट')}</p>
              <h2 id="kinnaur-coverage" className="mt-2 text-2xl font-semibold sm:text-3xl">{t('Kinnaur BhuNaksha digitisation and georeferencing status (HimBhoomi)', 'हिमभूमि पर किन्नौर भू-नक्शा डिजिटलीकरण और जियोरेफरेंसिंग स्थिति')}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{t('The dashboard recorded 532 of 660 revenue villages as digitised in this import. The breakdown distinguishes digitisation from georeferencing.', 'इस डैशबोर्ड आयात में 660 राजस्व गाँवों में से 532 डिजिटाइज़ दर्ज थे। विवरण डिजिटलीकरण और जियोरेफरेंसिंग में अंतर बताता है।')}</p>
            </div>
            <p className="rounded-lg border border-amber-500/30 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-950">{t('Historical snapshot', 'पुराना स्नैपशॉट')}</p>
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
            <div className="rounded-2xl border border-border/70 bg-card p-4 sm:p-5">
              <h3 className="font-semibold text-foreground">{t('Revenue villages by digitisation status (532 of 660 villages)', 'डिजिटलीकरण स्थिति के अनुसार राजस्व गाँव (660 में से 532 गाँव)')}</h3>
              <p className="mb-2 text-xs text-muted-foreground">{t('HimBhoomi dashboard import', 'हिमभूमि डैशबोर्ड आयात')}</p>
              <KinnaurCoverageChart locale={locale} />
            </div>
            <div className="grid content-center gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <div className="rounded-xl border bg-card p-4"><p className="text-2xl font-semibold text-emerald-700">510</p><p className="mt-1 font-semibold">{t('Georeferenced', 'जियोरेफरेंस किए गए')}</p><p className="mt-1 text-sm text-muted-foreground">{t('77.27% of 660 revenue villages', '660 राजस्व गाँवों का 77.27%')}</p></div>
              <div className="rounded-xl border bg-card p-4"><p className="text-2xl font-semibold text-amber-700">22</p><p className="mt-1 font-semibold">{t('Digitised, not georeferenced', 'डिजिटाइज़, जियोरेफरेंस नहीं')}</p></div>
              <div className="rounded-xl border bg-card p-4"><p className="text-2xl font-semibold text-slate-600">128</p><p className="mt-1 font-semibold">{t('Not digitised in this import', 'इस आयात में डिजिटाइज़ नहीं')}</p></div>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground"><a href={MAP_STATUS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">{t('View the village-level status on HimBhoomi', 'हिमभूमि पर गाँव-स्तरीय स्थिति देखें')}</a></p>
          <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-950">{t('Source note: the Kinnaur district administration page lists 662 revenue villages, while the HimBhoomi map-status table uses 660. This chart uses the dashboard denominator (660) only; the two figures are not combined.', 'स्रोत टिप्पणी: किन्नौर जिला प्रशासन के पृष्ठ पर 662 राजस्व गाँव दर्ज हैं, जबकि हिमभूमि मैप-स्टेटस तालिका में 660 हैं। यह चार्ट केवल डैशबोर्ड के 660 गाँवों को आधार बनाता है; दोनों आँकड़ों को जोड़ा नहीं गया है।')}</p>
        </section>

        

        <section className="mt-10" aria-labelledby="kinnaur-administration">
          <div className="relative overflow-hidden rounded-2xl border border-[#263e60]/20 bg-white shadow-[0_14px_36px_rgba(25,48,77,.10)]">
            <div className="relative overflow-hidden bg-[#eaf0f8] px-5 py-5 text-[#1e3553] sm:px-7 sm:py-6">
              <div className="absolute -right-8 -top-12 size-40 rounded-full border-[22px] border-white/10" />
              <div className="relative flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-[#d5e1f0]"><Building2 className="size-6" /></span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#425b7a]">{t('Kinnaur · Revenue administration', 'किन्नौर · राजस्व प्रशासन')}</p>
                  <h2 id="kinnaur-administration" className="mt-1 text-2xl font-semibold">{t('Tehsils and sub-tehsils in Kinnaur district', 'किन्नौर जिले की तहसीलें और उप-तहसीलें')}</h2>
                </div>
              </div>
              <p className="relative mt-3 max-w-xl text-sm leading-relaxed text-[#40536b]">{t('Choose the revenue unit recorded for your village—not simply the nearest town.', 'अपने गाँव के लिए दर्ज राजस्व इकाई चुनें—केवल निकटतम कस्बे के आधार पर नहीं।')}</p>
            </div>
            <div className="p-5 sm:p-7">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[#dce4ee] bg-[#f5f7fa] p-4">
                  <p className="text-3xl font-bold tracking-tight text-[#263e60] tabular-nums">5</p>
                  <p className="mt-1 text-sm font-semibold text-[#263e60]">{t('Tehsils', 'तहसील')}</p>
                </div>
                <div className="rounded-xl border border-[#dce4ee] bg-[#f5f7fa] p-4">
                  <p className="text-3xl font-bold tracking-tight text-[#263e60] tabular-nums">2</p>
                  <p className="mt-1 text-sm font-semibold text-[#263e60]">{t('Sub-tehsils', 'उप-तहसील')}</p>
                </div>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#dce4ee] bg-[#f5f7fa] p-4">
                  <p className="font-semibold text-[#263e60]">{t('Tehsils (5)', 'तहसीलें (5)')}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#40536b]">{t('Kalpa · Morang · Nichar · Poo · Sangla', 'कल्पा · मोरांग · निचार · पूह · सांगला')}</p>
                </div>
                <div className="rounded-xl border border-[#dce4ee] bg-[#f5f7fa] p-4">
                  <p className="font-semibold text-[#263e60]">{t('Sub-tehsils (2)', 'उप-तहसीलें (2)')}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#40536b]">{t('Hangrang · Tapri', 'हांगरांग · टापरी')}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t('Reported by the Himachal Pradesh Statistical Year Book 2025–26 (administrative position: 31 March 2026). For a land-record search, use the tehsil/revenue unit printed on the latest Jamabandi or shown in the portal.', 'हिमाचल प्रदेश सांख्यिकी वर्ष-पुस्तिका 2025–26 के अनुसार (प्रशासनिक स्थिति: 31 मार्च 2026)। भूमि रिकॉर्ड खोजते समय नवीनतम जमाबंदी या पोर्टल में दर्ज तहसील/राजस्व इकाई चुनें।')}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/search" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#263e60] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#1d304b]">{t('Find village Jamabandi', 'गाँव की जमाबंदी खोजें')} <ArrowRight className="size-4" /></Link>
                <Link href="/map?district=Kinnaur" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#cbd5e1] bg-white px-4 py-3 text-sm font-semibold text-[#263e60]">{t('Open Kinnaur map', 'किन्नौर नक्शा खोलें')}</Link>
              </div>
            </div>
          </div>
                  </section>

        <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-border/80 bg-muted/35 p-4 text-sm sm:p-5">
          <Link href="/search?districtCode=Kinnaur" className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#174f43] px-4 py-2 font-semibold text-white hover:bg-[#103d33]">{t('Search Kinnaur Jamabandi', 'किन्नौर जमाबंदी खोजें')}</Link>
          <Link href="/circle-rate" className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#65415f]/30 bg-white px-4 py-2 font-semibold text-[#50334b] hover:bg-[#faf7fa]">{t('Circle-rate lookup', 'सर्किल रेट देखें')}</Link>
          <Link href="/blog/ehimbhoomi-himachal-land-records-guide" className="inline-flex min-h-10 items-center gap-1.5 font-semibold text-primary underline underline-offset-4">{t('Step-by-step Jamabandi guide', 'जमाबंदी गाइड पढ़ें')}</Link>
          <Link href="/check" className="inline-flex min-h-10 items-center gap-1.5 font-semibold text-primary underline underline-offset-4">{t('Check a Nakal PDF', 'नकल PDF जाँचें')}</Link>
        </div>

        <section className="mt-12" aria-labelledby="kinnaur-revenue-context">
          <div className="mb-5">
            <p className="text-sm font-semibold uppercase tracking-[.14em] text-primary">{t('Kinnaur district profile', 'किन्नौर जिला परिचय')}</p>
            <h2 id="kinnaur-revenue-context" className="mt-2 text-2xl font-semibold sm:text-3xl">{t('Kinnaur: why the revenue location matters', 'किन्नौर: राजस्व स्थान की सही पहचान क्यों ज़रूरी है')}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{t('Kinnaur’s settlements lie across the Sutlej, Baspa and Spiti valley systems and high mountain terrain. Local place names, valley names and administrative names are not interchangeable. Use the tehsil and revenue-village entry on the Jamabandi rather than relying on a broad location such as “near Reckong Peo” or “Sangla Valley”.', 'किन्नौर की बस्तियाँ सतलुज, बास्पा और स्पीति घाटियों तथा ऊँचे पर्वतीय भूभाग में फैली हैं। स्थानीय स्थान-नाम, घाटी के नाम और प्रशासनिक नाम एक-दूसरे के स्थान पर उपयोग नहीं किए जा सकते। “रिकांग पिओ के पास” या “सांगला घाटी” जैसे व्यापक स्थान-विवरण के बजाय जमाबंदी में दर्ज तहसील और राजस्व गाँव चुनें।')}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[#174f43]/20 bg-[#f5f8f5] p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-[#183b32]">{t('Kalpa, Sangla and Nichar areas', 'कल्पा, सांगला और निचार क्षेत्र')}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#53675f]">{t('The district administration lists Kalpa, Nichar and Pooh as subdivisions, with tehsils including Kalpa, Sangla and Nichar. Reckong Peo is the district headquarters within the Kalpa area. These administrative relationships help orient a search, but the exact revenue village and tehsil must still match the land record.', 'जिला प्रशासन कल्पा, निचार और पूह को उपमंडल बताता है तथा तहसीलों में कल्पा, सांगला और निचार शामिल हैं। रिकांग पिओ, कल्पा क्षेत्र में जिला मुख्यालय है। ये प्रशासनिक संबंध खोज को दिशा देते हैं, लेकिन राजस्व गाँव और तहसील का मिलान भूमि रिकॉर्ड से ही करें।')}</p>
            </div>
            <div className="rounded-2xl border border-[#263e60]/20 bg-[#f5f7fa] p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-[#1e3553]">{t('Pooh, Moorang and Hangrang', 'पूह, मोरंग और हंगरंग')}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#40536b]">{t('The official administrative setup places Pooh and Moorang tehsils, and Hangrang and Tapri sub-tehsils, within the district structure. In this high-altitude region, do not assume that a village belongs to the nearest named valley or market. Confirm the exact tehsil, sub-tehsil and village spelling shown in the record before searching a Khasra.', 'आधिकारिक प्रशासनिक व्यवस्था में पूह और मोरंग तहसील तथा हंगरंग और तपरी उप-तहसील शामिल हैं। इस ऊँचे पर्वतीय क्षेत्र में यह न मानें कि गाँव निकटतम प्रसिद्ध घाटी या बाज़ार की ही राजस्व इकाई में आता है। खसरा खोजने से पहले रिकॉर्ड में दर्ज तहसील, उप-तहसील और गाँव की वर्तनी की पुष्टि करें।')}</p>
            </div>
          </div>
        </section>

        


        <section className="mt-12" aria-labelledby="kinnaur-faq">
          <h2 id="kinnaur-faq" className="text-2xl font-semibold sm:text-3xl">{t('Frequently asked questions', 'अक्सर पूछे जाने वाले सवाल')}</h2>
          <div className="mt-5 divide-y rounded-2xl border bg-card px-5">
            {faqs.map(({ q, a }) => (
              <details key={q} className="py-4">
                <summary className="cursor-pointer font-semibold">{q}</summary>
                <p className="mt-2 max-w-4xl text-sm leading-relaxed text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <DistrictInterlinks current="kinnaur" locale={locale} />

        <section className="mt-12 grid gap-5 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border bg-card p-5 sm:p-7">
            <div className="flex items-center gap-3"><BookOpen className="size-6 text-primary" /><h2 id="kinnaur-sources" className="text-xl font-semibold">{t('Sources and data dates', 'स्रोत और डेटा की तारीखें')}</h2></div>
            <ul className="mt-4 space-y-3 text-sm">
              <li><a href="https://hpkinnaur.nic.in/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Kinnaur District Administration', 'किन्नौर जिला प्रशासन')}</a> <span className="text-muted-foreground">— {t('district administration and local notices', 'जिला प्रशासन और स्थानीय सूचनाएँ')}</span></li>
              <li><a href="https://hpkinnaur.nic.in/administrative-setup/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Kinnaur administrative setup', 'किन्नौर की प्रशासनिक व्यवस्था')}</a></li>
              <li><a href="https://hpkinnaur.nic.in/about-district/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('About Kinnaur and its valley geography', 'किन्नौर और इसकी घाटियों का भूगोल')}</a></li>
              <li><a href={MAP_STATUS_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('HimBhoomi map-status dashboard', 'हिमभूमि मैप-स्टेटस डैशबोर्ड')}</a> <span className="text-muted-foreground">— {t('map figures imported ', 'आयात किए गए नक्शा आँकड़े')}</span></li>
              <li><a href={JAMABANDI_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('HimBhoomi citizen portal', 'हिमभूमि नागरिक पोर्टल')}</a> <span className="text-muted-foreground">— {t('Jamabandi and Shajra Nasb access', 'जमाबंदी और शजरा-नस्ब उपलब्धता')}</span></li>
              <li><a href="https://econstats.hp.gov.in/wp-content/uploads/2026/11/Statistical-Year-Book-2025-26.pdf" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('HP Statistical Year Book 2025–26', 'हिमाचल प्रदेश सांख्यिकी वर्ष-पुस्तिका 2025–26')}</a></li>
              <li><a href={MEGH_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">MEGH / NGDRS Himachal Pradesh</a> <span className="text-muted-foreground">— {t('registration and circle-rate services', 'पंजीकरण और सर्किल रेट सेवाएँ')}</span></li>
            </ul>

            <div className="mt-4 flex items-center gap-2 border-t pt-4 text-xs text-muted-foreground"><CalendarDays className="size-4" />{t('Page reviewed', 'पृष्ठ समीक्षा')}: {reviewed}</div>
          </div>
          <aside className="rounded-2xl border border-primary/15 bg-primary/[.045] p-5 sm:p-7">
            <h2 id="kinnaur-about" className="text-xl font-semibold">{t('About this information', 'इस जानकारी के बारे में')}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t('HimLand Check is an independent information resource, not a Himachal Pradesh Government website. It does not issue certified records, title opinions or official demarcation orders. Confirm current entries and schedules with the relevant Revenue or Registration Office.', 'HimLand Check एक स्वतंत्र सूचना मंच है, हिमाचल प्रदेश सरकार की वेबसाइट नहीं। यह प्रमाणित रिकॉर्ड, टाइटल राय या आधिकारिक निशानदेही आदेश जारी नहीं करता। वर्तमान प्रविष्टियों और दर-सूचियों की पुष्टि संबंधित राजस्व या पंजीकरण कार्यालय से करें।')}</p>
          </aside>
        </section>
      </div>
    </article>
  );
}
