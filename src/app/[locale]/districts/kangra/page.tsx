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
      : 'Kangra Jamabandi & BhuNaksha | Tehsils, Villages and Circle Rates',
    description: hi
      ? 'कांगड़ा की 25 तहसीलों और 16 उप-तहसीलों की जानकारी, भू-नक्शा डिजिटलीकरण के दिनांकित आँकड़े और जमाबंदी व सर्किल रेट के आधिकारिक लिंक।'
      : 'Kangra district land-record reference: tehsil structure, dated BhuNaksha digitisation figures, village-level Jamabandi access and official circle-rate lookup.',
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
      q: t('Can I check Jamabandi online for every Kangra village?', 'क्या कांगड़ा के हर गाँव की जमाबंदी ऑनलाइन देख सकते हैं?'),
      a: t('Online access is not guaranteed for every village. Search the specific revenue village through HimLand Check first. If no record appears, check the official HimBhoomi portal or ask the local revenue office; availability can vary by village and settlement status.', 'हर गाँव के लिए ऑनलाइन उपलब्धता की गारंटी नहीं है। पहले HimLand Check पर संबंधित राजस्व गाँव खोजें। रिकॉर्ड न मिले तो सरकारी हिमभूमि पोर्टल या स्थानीय राजस्व कार्यालय से पुष्टि करें; उपलब्धता गाँव और सेटलमेंट स्थिति के अनुसार बदल सकती है।'),
    },
    {
      q: t('How can I search Kangra Jamabandi by Khasra, Khatauni or owner name?', 'खसरा, खतौनी या मालिक के नाम से कांगड़ा जमाबंदी कैसे खोजें?'),
      a: t('Use HimLand Check’s Jamabandi search to select Kangra, the tehsil and revenue village, then follow the available record options. Keep your Khewat, Khatauni or Khasra details handy. The official mHimBhoomi app also supports number and owner-name searches; Aadhaar search works only where Aadhaar is seeded to the land-record account.', 'HimLand Check की जमाबंदी खोज में कांगड़ा, तहसील और राजस्व गाँव चुनें, फिर उपलब्ध रिकॉर्ड विकल्पों का पालन करें। खेवट, खतौनी या खसरा विवरण पास रखें। सरकारी mHimBhoomi ऐप में नंबर और मालिक के नाम से खोज भी उपलब्ध है; आधार खोज केवल वहीं काम करती है जहाँ आधार भूमि रिकॉर्ड खाते से सीड किया गया हो।'),
    },
    {
      q: t('Can I use an online Kangra Jamabandi copy for a bank loan or court?', 'क्या ऑनलाइन कांगड़ा जमाबंदी बैंक ऋण या अदालत में उपयोग कर सकते हैं?'),
      a: t('Do not assume every screen view or downloaded file is a certified copy. The Himachal Pradesh Gazette notification dated 5 September 2025 states that an updated Jamabandi copy obtained through the e-District Portal is legally valid for all purposes. Confirm the required copy type with the bank or court. HimLand Check can help inspect a downloaded Nakal, but it does not certify it.', 'हर स्क्रीन दृश्य या डाउनलोड फ़ाइल को प्रमाणित प्रति न मानें। 5 सितंबर 2025 की हिमाचल प्रदेश राजपत्र अधिसूचना के अनुसार e-District पोर्टल से प्राप्त अद्यतन जमाबंदी प्रति सभी प्रयोजनों के लिए कानूनी रूप से मान्य है। बैंक या अदालत से आवश्यक प्रति की पुष्टि करें। HimLand Check डाउनलोड की गई नकल को समझने में मदद कर सकता है, उसे प्रमाणित नहीं करता।'),
    },
    {
      q: t('Why is my Kangra village or Khasra missing from BhuNaksha?', 'मेरा कांगड़ा गाँव या खसरा भू-नक्शा में क्यों नहीं दिख रहा है?'),
      a: t('First try the HimLand Check BhuNaksha map: select Kangra, the tehsil and revenue village, then search the Khasra number on your Jamabandi. If it is unavailable, confirm the village spelling and revenue unit, then check the official HimBhoomi map-status dashboard or local revenue office.', 'पहले HimLand Check भू-नक्शा खोलें: कांगड़ा, तहसील और राजस्व गाँव चुनें, फिर जमाबंदी में दिया खसरा नंबर खोजें। उपलब्ध न हो तो गाँव की वर्तनी और राजस्व इकाई जाँचें, फिर सरकारी हिमभूमि मैप-स्टेटस डैशबोर्ड या स्थानीय राजस्व कार्यालय से पुष्टि करें।'),
    },
  ];

  return (
    <article className="kangra-district-page">
      <JsonLd data={structuredData} />
      <section className="relative isolate overflow-hidden border-b border-[#e7e1d5] bg-[#f4f1e9]">
        <div className="container max-w-7xl py-8 sm:py-12">
          <Breadcrumbs trail={breadcrumbTrail} className="mb-6" />
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[.18em] text-primary">{t('Kangra district · Himachal Pradesh', 'कांगड़ा जिला · हिमाचल प्रदेश')}</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#172f3d] sm:text-5xl lg:text-6xl">{t('Kangra Jamabandi & BhuNaksha', 'कांगड़ा जमाबंदी और भू-नक्शा')}</h1>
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
                  <Image src="/images/kangra-district-map.webp" alt={t('Illustrative Himalayan valley and Kangra locator graphic, not an official boundary map', 'हिमालयी घाटी और कांगड़ा का सांकेतिक चित्र, आधिकारिक सीमा नक्शा नहीं')} width={480} height={320} priority sizes="(max-width: 768px) 100vw, 520px" className="h-auto max-h-[23rem] w-full object-contain" />
                </div>
                <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"><Info className="mt-0.5 size-4 shrink-0" />{t('Illustration only. For village and parcel map availability, use the official status dashboard linked below.', 'केवल सांकेतिक चित्र। गाँव और खसरा नक्शे की उपलब्धता के लिए नीचे दिया सरकारी स्टेटस डैशबोर्ड देखें।')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container max-w-7xl py-8 sm:py-12">
        <section aria-labelledby="kangra-coverage">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[.14em] text-primary">{t('HimBhoomi dashboard snapshot', 'हिमभूमि डैशबोर्ड स्नैपशॉट')}</p>
              <h2 id="kangra-coverage" className="mt-2 text-2xl font-semibold sm:text-3xl">{t('Kangra BhuNaksha digitisation status', 'कांगड़ा भू-नक्शा डिजिटलीकरण स्थिति')}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{t('The dashboard recorded 3,771 of 3,908 revenue villages as digitised in this import. The breakdown distinguishes digitisation from georeferencing.', 'इस डैशबोर्ड आयात में 3,908 राजस्व गाँवों में से 3,771 डिजिटाइज़ दर्ज थे। विवरण डिजिटलीकरण और जियोरेफरेंसिंग में अंतर बताता है।')}</p>
            </div>
            <p className="rounded-lg border border-amber-500/30 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-950">{t('Historical snapshot · 17 January 2026', 'पुराना स्नैपशॉट · 17 जनवरी 2026')}</p>
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
            <div className="rounded-2xl border border-border/70 bg-card p-4 sm:p-5">
              <h3 className="font-semibold text-foreground">{t('Revenue villages by digitisation status', 'डिजिटलीकरण स्थिति के अनुसार राजस्व गाँव')}</h3>
              <p className="mb-2 text-xs text-muted-foreground">{t('HimBhoomi dashboard import dated 17 January 2026', 'हिमभूमि डैशबोर्ड आयात: 17 जनवरी 2026')}</p>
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

        <section className="mt-12 grid gap-5 lg:grid-cols-[1.1fr_.9fr]" aria-labelledby="kangra-administration">
          <div className="rounded-2xl border bg-card p-5 sm:p-7">
            <div className="flex items-center gap-3"><Building2 className="size-6 text-primary" /><h2 id="kangra-administration" className="text-2xl font-semibold">{t('Tehsils and sub-tehsils in Kangra', 'कांगड़ा की तहसील और उप-तहसील')}</h2></div>
            <p className="mt-3 leading-relaxed text-muted-foreground">{t('The Himachal Pradesh Statistical Year Book 2025–26 reports 25 tehsils and 16 sub-tehsils in Kangra as at 31 March 2026. When searching for a village, use the revenue unit shown in its latest Jamabandi or the official portal. A nearby town name is not a reliable substitute for the village’s recorded tehsil.', 'हिमाचल प्रदेश सांख्यिकी वर्ष-पुस्तिका 2025–26 के अनुसार 31 मार्च 2026 को कांगड़ा में 25 तहसील और 16 उप-तहसील थीं। गाँव खोजते समय उसकी नवीनतम जमाबंदी या सरकारी पोर्टल में दर्ज राजस्व इकाई चुनें। पास के कस्बे का नाम गाँव की दर्ज तहसील का विकल्प नहीं है।')}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/search" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">{t('Find the village Jamabandi', 'गाँव की जमाबंदी खोजें')} <ArrowRight className="size-4" /></Link>
              <Link href="/map?district=Kangra" className="inline-flex min-h-11 items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold">{t('Choose Kangra on the map', 'नक्शे पर कांगड़ा चुनें')} <ArrowRight className="size-4" /></Link>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-[#174f43]/20 bg-white shadow-[0_14px_36px_rgba(20,63,53,.12)]">
            <div className="relative overflow-hidden bg-[#174f43] px-5 py-5 text-white sm:px-7 sm:py-6">
              <div className="absolute -right-8 -top-12 size-40 rounded-full border-[22px] border-white/10" />
              <div className="relative flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-white/15"><FileSearch className="size-6" /></span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[.16em] text-emerald-100">{t('Start here · Kangra', 'यहाँ से शुरू करें · कांगड़ा')}</p>
                  <h2 className="mt-1 text-2xl font-semibold">{t('Find your Jamabandi Nakal', 'अपनी जमाबंदी नकल खोजें')}</h2>
                </div>
              </div>
              <p className="relative mt-3 max-w-xl text-sm leading-relaxed text-emerald-50">{t('Use HimLand Check to reach the village-level record search, then complete the official record lookup.', 'गाँव-स्तरीय रिकॉर्ड खोज तक पहुँचने के लिए HimLand Check का उपयोग करें, फिर सरकारी रिकॉर्ड खोज पूरी करें।')}</p>
            </div>
            <div className="p-5 sm:p-7">
              <ol className="grid gap-3 sm:grid-cols-3">
                <li className="rounded-xl border border-[#dce8e2] bg-[#f5f8f5] p-4">
                  <span className="flex size-8 items-center justify-center rounded-full bg-[#174f43] text-sm font-bold text-white">1</span>
                  <h3 className="mt-3 font-semibold text-[#183b32]">{t('Choose location', 'स्थान चुनें')}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#53675f]">{t('Select Kangra, the recorded tehsil and your revenue village.', 'कांगड़ा, दर्ज तहसील और अपना राजस्व गाँव चुनें।')}</p>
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
                <Link href="/search?districtCode=Kangra" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#174f43] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#103d33]">{t('Search Kangra Jamabandi', 'कांगड़ा जमाबंदी खोजें')} <ArrowRight className="size-4" /></Link>
                <Link href="/check" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#cbd8d1] bg-white px-4 py-3 text-sm font-semibold text-[#174f43]">{t('Check a downloaded Nakal', 'डाउनलोड की गई नकल जाँचें')}</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-12 rounded-2xl border bg-card p-5 sm:p-7" aria-labelledby="kangra-circle-rates">
          <div className="flex items-center gap-3"><Building2 className="size-6 text-primary" /><h2 id="kangra-circle-rates" className="text-2xl font-semibold">{t('Circle rates and registration in Kangra', 'कांगड़ा में सर्किल रेट और पंजीकरण')}</h2></div>
          <p className="mt-3 max-w-4xl leading-relaxed text-muted-foreground">{t('There is no single circle rate for the whole Kangra district. The applicable rate depends on the selected location, land category and registration office. In the official MEGH/NGDRS lookup, select Kangra and the relevant Sub-Registrar Office, then verify the location, category and schedule effective date. Do not apply a rate listed for Kangra tehsil to another tehsil without checking its schedule.', 'पूरे कांगड़ा जिले के लिए एक ही सर्किल रेट नहीं है। लागू दर चुने गए स्थान, भूमि श्रेणी और पंजीकरण कार्यालय पर निर्भर करती है। सरकारी MEGH/NGDRS खोज में कांगड़ा और संबंधित उप-पंजीयक कार्यालय चुनें, फिर स्थान, श्रेणी और दर-सूची की प्रभावी तारीख जाँचें। कांगड़ा तहसील की दर दूसरी तहसील पर बिना पुष्टि लागू न करें।')}</p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
            <Link href="/circle-rate" className="inline-flex min-h-11 items-center gap-2 text-primary underline underline-offset-4">{t('Check Kangra circle rates with HimLand Check', 'HimLand Check से कांगड़ा सर्किल रेट देखें')} <ArrowRight className="size-4" /></Link>
            <a href={MEGH_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-primary underline underline-offset-4">{t('Open official MEGH / NGDRS source', 'सरकारी MEGH / NGDRS स्रोत खोलें')}</a>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="kangra-faq">
          <h2 id="kangra-faq" className="text-2xl font-semibold sm:text-3xl">{t('Kangra district: common land-record questions', 'कांगड़ा जिला: भूमि रिकॉर्ड से जुड़े आम सवाल')}</h2>
          <div className="mt-5 divide-y rounded-2xl border bg-card px-5">
            {faqs.map(({ q, a }) => (
              <details key={q} className="py-4">
                <summary className="cursor-pointer font-semibold">{q}</summary>
                <p className="mt-2 max-w-4xl text-sm leading-relaxed text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-12 grid gap-5 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border bg-card p-5 sm:p-7">
            <div className="flex items-center gap-3"><BookOpen className="size-6 text-primary" /><h2 className="text-xl font-semibold">{t('Sources and data dates', 'स्रोत और डेटा की तारीखें')}</h2></div>
            <ul className="mt-4 space-y-3 text-sm">
              <li><a href="https://hpkangra.nic.in/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Kangra District Administration', 'कांगड़ा जिला प्रशासन')}</a> <span className="text-muted-foreground">— {t('district administration and local notices', 'जिला प्रशासन और स्थानीय सूचनाएँ')}</span></li>
              <li><a href={MAP_STATUS_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('HimBhoomi map-status dashboard', 'हिमभूमि मैप-स्टेटस डैशबोर्ड')}</a> <span className="text-muted-foreground">— {t('map figures imported 17 January 2026', '17 जनवरी 2026 को आयात किए गए नक्शा आँकड़े')}</span></li>
              <li><a href={JAMABANDI_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('HimBhoomi citizen portal', 'हिमभूमि नागरिक पोर्टल')}</a> <span className="text-muted-foreground">— {t('Jamabandi and Shajra Nasb access', 'जमाबंदी और शजरा-नस्ब उपलब्धता')}</span></li>
              <li><a href="https://himachal.nic.in/en-IN/RevenueDepartment" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Himachal Pradesh Revenue Department', 'हिमाचल प्रदेश राजस्व विभाग')}</a></li>
              <li><a href={MEGH_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">MEGH / NGDRS Himachal Pradesh</a> <span className="text-muted-foreground">— {t('registration and circle-rate services', 'पंजीकरण और सर्किल रेट सेवाएँ')}</span></li>
            </ul>

            <div className="mt-4 flex items-center gap-2 border-t pt-4 text-xs text-muted-foreground"><CalendarDays className="size-4" />{t('Page reviewed', 'पृष्ठ समीक्षा')}: {reviewed}</div>
          </div>
          <aside className="rounded-2xl border border-primary/15 bg-primary/[.045] p-5 sm:p-7">
            <h2 className="text-xl font-semibold">{t('About this information', 'इस जानकारी के बारे में')}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t('HimLand Check is an independent information resource, not a Himachal Pradesh Government website. It does not issue certified records, title opinions or official demarcation orders. Confirm current entries and schedules with the relevant Revenue or Registration Office.', 'HimLand Check एक स्वतंत्र सूचना मंच है, हिमाचल प्रदेश सरकार की वेबसाइट नहीं। यह प्रमाणित रिकॉर्ड, टाइटल राय या आधिकारिक निशानदेही आदेश जारी नहीं करता। वर्तमान प्रविष्टियों और दर-सूचियों की पुष्टि संबंधित राजस्व या पंजीकरण कार्यालय से करें।')}</p>
          </aside>
        </section>
      </div>
    </article>
  );
}
