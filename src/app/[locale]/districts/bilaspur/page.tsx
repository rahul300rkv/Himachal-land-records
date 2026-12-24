import type { Metadata } from 'next';
import Image from 'next/image';
import { BilaspurCoverageChart } from './BilaspurCoverageChart';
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
    path: '/districts/bilaspur',
    title: hi
      ? 'बिलासपुर जमाबंदी और भू-नक्शा | तहसील, गाँव व सर्किल रेट'
      : 'Bilaspur Jamabandi Nakal & BhuNaksha Map Online (2026 Guide)',
    description: hi
      ? 'बिलासपुर की 4 तहसीलों और 3 उप-तहसीलों की जानकारी, भू-नक्शा डिजिटलीकरण के दिनांकित आँकड़े और जमाबंदी व सर्किल रेट के आधिकारिक लिंक।'
      : 'Check Bilaspur district Jamabandi Nakal, Shajra Nasb, BhuNaksha cadastral maps, and NGDRS circle rates across 4 tehsils and 3 sub-tehsils in Himachal Pradesh.',
  });
}

export default async function BilaspurDistrictPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const hi = locale === 'hi';
  const t = (en: string, hindi: string) => hi ? hindi : en;
  const reviewed = '15 December 2026';

  const breadcrumbTrail = [
    { name: t('Home', 'होम'), href: '/' },
    { name: t('Bilaspur', 'बिलासपुर'), href: '/districts/bilaspur' },
  ];

  const description = t(
    'Bilaspur district has 4 tehsils and 3 sub-tehsils (31 March 2026). This page explains how to find the right revenue unit, check village-level Jamabandi access and interpret the district’s dated BhuNaksha map-status figures.',
    '31 मार्च 2026 के अनुसार बिलासपुर जिले में 4 तहसील और 3 उप-तहसील हैं। यहाँ सही राजस्व इकाई चुनने, गाँव की जमाबंदी देखने और भू-नक्शा स्थिति के दिनांकित जिला आँकड़ों को समझने की जानकारी है।',
  );

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: t('Bilaspur Jamabandi and BhuNaksha', 'बिलासपुर जमाबंदी और भू-नक्शा'),
    description,
    dateModified: '2026-12-15',
    inLanguage: hi ? 'hi-IN' : 'en-IN',
    about: {
      '@type': 'AdministrativeArea',
      name: 'Bilaspur',
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Himachal Pradesh, India' },
    },
  };


  const faqs = [
    {
      q: t('How many Bilaspur villages appear on BhuNaksha HP?', 'भू-नक्शा HP पर बिलासपुर के कितने गाँव उपलब्ध हैं?'),
      a: t('In the HimBhoomi map-status import shown above, 844 of 1,091 Bilaspur villages are both digitised and georeferenced, with 0 listed as digitised-only and 247 not yet digitised. Note that the district administration separately lists 1,088 villages, so confirm missing parcels directly on the portal or with the local Patwari.', 'ऊपर दिखाए गए हिमभूमि मैप-स्टेटस आयात में 1,091 बिलासपुर गाँवों में से 844 डिजिटाइज़ और जियोरेफरेंस हैं, 0 केवल डिजिटाइज़ हैं और 247 अभी डिजिटाइज़ नहीं हुए हैं। जिला प्रशासन 1,088 गाँव दर्शाता है; अनुपलब्ध खसरे के लिए पोर्टल या पटवारी से पुष्टि करें।'),
    },
    {
      q: t('Which tehsils and sub-tehsils cover Bilaspur Jamabandi records?', 'बिलासपुर जमाबंदी किन तहसीलों और उप-तहसीलों के अंतर्गत आती है?'),
      a: t('Bilaspur’s four tehsils are Bilaspur Sadar, Ghumarwin, Jhandutta and Shri Naina Devi Ji, alongside three sub-tehsils: Bharari, Kalol and Namhol. Match the revenue unit printed on your old Jamabandi rather than assuming a village falls under Bilaspur Sadar.', 'बिलासपुर की चार तहसीलें बिलासपुर सदर, घुमारवीं, झंडूता और श्री नैना देवी जी हैं तथा तीन उप-तहसीलें भराड़ी, कलोल और नम्होल हैं। हर गाँव को सदर मानने के बजाय पुरानी जमाबंदी पर दर्ज राजस्व इकाई चुनें।'),
    },
    {
      q: t('Where should I check Bilaspur Nakal and circle rates before buying land?', 'ज़मीन खरीदने से पहले बिलासपुर नकल और सर्किल रेट कहाँ देखें?'),
      a: t('Look up village records under Bilaspur on the Jamabandi search, compare plot polygons on BhuNaksha HP Bilaspur, and pull the current Sub-Registrar schedule for Ghumarwin, Jhandutta or Sadar on the NGDRS circle-rate page.', 'जमाबंदी खोज में बिलासपुर के गाँव का रिकॉर्ड देखें, भू-नक्शा HP बिलासपुर पर खसरे की स्थिति मिलाएँ और घुमारवीं, झंडूता या सदर उप-पंजीयक कार्यालय की वर्तमान दरें सर्किल रेट पृष्ठ से जाँचें।'),
    },
  ];

  return (
    <article className="bilaspur-district-page">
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
              <p className="text-sm font-semibold uppercase tracking-[.18em] text-primary">{t('Bilaspur district · Himachal Pradesh', 'बिलासपुर जिला · हिमाचल प्रदेश')}</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#172f3d] sm:text-5xl lg:text-6xl">{t('Bilaspur Jamabandi Nakal & BhuNaksha Map Online', 'बिलासपुर जमाबंदी नकल और भू-नक्शा ऑनलाइन')}</h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#405968] sm:text-xl">{description}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/search" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <FileSearch className="size-4" /> {t('Search Jamabandi', 'जमाबंदी खोजें')} <ArrowRight className="size-4" />
                </Link>
                <Link href="/map?district=Bilaspur" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#cbd6d0] bg-white px-5 py-3 text-sm font-semibold text-[#214d42]">
                  <MapPinned className="size-4" /> {t('Open Bilaspur map', 'बिलासपुर नक्शा खोलें')}
                </Link>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[34rem]">
              <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white p-5 shadow-[0_18px_48px_rgba(23,47,61,.12)] sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[.16em] text-primary">{t('District locator illustration', 'जिला लोकेटर चित्र')}</p>
                    <h2 className="mt-1 text-2xl font-semibold text-[#102b4e] sm:text-3xl">{t('Bilaspur', 'बिलासपुर')}</h2>
                  </div>
                  <span className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">HP · IN</span>
                </div>
                <div className="mt-4 flex items-center justify-center overflow-hidden rounded-2xl bg-white px-3 py-2">
                  <Image src="/images/bilaspur-district-map.webp" alt={t('Illustrative Bilaspur district locator graphic in Himachal Pradesh; not an official boundary or cadastral map', 'हिमाचल प्रदेश में बिलासपुर जिले का सांकेतिक लोकेटर चित्र; आधिकारिक सीमा या भूकर नक्शा नहीं')} width={480} height={320} priority sizes="(max-width: 768px) 100vw, 520px" className="h-auto max-h-[23rem] w-full object-contain" />
                </div>
                <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"><Info className="mt-0.5 size-4 shrink-0" />{t('Illustration only. For village and parcel map availability, use the official status dashboard linked below.', 'केवल सांकेतिक चित्र। गाँव और खसरा नक्शे की उपलब्धता के लिए नीचे दिया सरकारी स्टेटस डैशबोर्ड देखें।')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DistrictSectionNav locale={locale} />

      <div className="container max-w-7xl py-8 sm:py-12">
        <section aria-labelledby="bilaspur-coverage">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[.14em] text-primary">{t('HimBhoomi dashboard snapshot', 'हिमभूमि डैशबोर्ड स्नैपशॉट')}</p>
              <h2 id="bilaspur-coverage" className="mt-2 text-2xl font-semibold sm:text-3xl">{t('Bilaspur BhuNaksha digitisation and georeferencing status (HimBhoomi)', 'हिमभूमि पर बिलासपुर भू-नक्शा डिजिटलीकरण और जियोरेफरेंसिंग स्थिति')}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{t('The HimBhoomi map-status dashboard recorded 844 of 1,091 villages as digitised and georeferenced in the dashboard import. This dashboard total is used only for the coverage chart.', 'डैशबोर्ड आयात में हिमभूमि मैप-स्टेटस डैशबोर्ड पर 1,091 गाँवों में से 844 डिजिटाइज़ और जियोरेफरेंस दर्ज थे। कवरेज चार्ट में केवल इसी डैशबोर्ड के कुल का उपयोग किया गया है।')}</p>
            </div>
            <p className="rounded-lg border border-amber-500/30 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-950">{t('Historical snapshot', 'पुराना स्नैपशॉट')}</p>
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
            <div className="rounded-2xl border border-border/70 bg-card p-4 sm:p-5">
              <h3 className="font-semibold text-foreground">{t('Villages by map digitisation status (844 of 1,091 dashboard villages)', 'मैप डिजिटलीकरण स्थिति के अनुसार गाँव (1,091 में से 844 डैशबोर्ड गाँव)')}</h3>
              <p className="mb-2 text-xs text-muted-foreground">{t('HimBhoomi dashboard import', 'हिमभूमि डैशबोर्ड आयात')}</p>
              <BilaspurCoverageChart locale={locale} />
            </div>
            <div className="grid content-center gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <div className="rounded-xl border bg-card p-4"><p className="text-2xl font-semibold text-emerald-700" >844</p><p className="mt-1 font-semibold">{t('Georeferenced', 'जियोरेफरेंस किए गए')}</p><p className="mt-1 text-sm text-muted-foreground">{t('77.36% of 1,091 dashboard villages', '1,091 डैशबोर्ड गाँवों का 77.36%')}</p></div>
              <div className="rounded-xl border bg-card p-4"><p className="text-2xl font-semibold text-amber-700" >0</p><p className="mt-1 font-semibold">{t('Digitised, not georeferenced', 'डिजिटाइज़, जियोरेफरेंस नहीं')}</p></div>
              <div className="rounded-xl border bg-card p-4"><p className="text-2xl font-semibold text-slate-600" >247</p><p className="mt-1 font-semibold">{t('Not digitised in this import', 'इस आयात में डिजिटाइज़ नहीं')}</p></div>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground"><a href={MAP_STATUS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">{t('View the village-level status on HimBhoomi', 'हिमभूमि पर गाँव-स्तरीय स्थिति देखें')}</a></p>
          <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-950">{t('Source note: the district administration reports 1,088 villages, while the HimBhoomi map-status dashboard contains 1,091. These sources may use different reporting contexts. This chart uses the dashboard total (1,091) only; the figures are not combined.', 'स्रोत टिप्पणी: बिलासपुर जिला प्रशासन 1,088 गाँव बताता है, जबकि हिमभूमि मैप-स्टेटस डैशबोर्ड में 1,091 हैं। ये स्रोत अलग रिपोर्टिंग संदर्भों का उपयोग कर सकते हैं। यह चार्ट केवल डैशबोर्ड के 1,091 गाँवों का उपयोग करता है; दोनों आँकड़ों को नहीं मिलाया गया है।')}</p>
        </section>

        

        <section className="mt-10" aria-labelledby="bilaspur-administration">
          <div className="relative overflow-hidden rounded-2xl border border-[#263e60]/20 bg-white shadow-[0_14px_36px_rgba(25,48,77,.10)]">
            <div className="relative overflow-hidden bg-[#eaf0f8] px-5 py-5 text-[#1e3553] sm:px-7 sm:py-6">
              <div className="absolute -right-8 -top-12 size-40 rounded-full border-[22px] border-white/10" />
              <div className="relative flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-[#d5e1f0]"><Building2 className="size-6" /></span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#425b7a]">{t('Bilaspur · Revenue administration', 'बिलासपुर · राजस्व प्रशासन')}</p>
                  <h2 id="bilaspur-administration" className="mt-1 text-2xl font-semibold">{t('Tehsils and sub-tehsils in Bilaspur district', 'बिलासपुर जिले की तहसीलें और उप-तहसीलें')}</h2>
                </div>
              </div>
              <p className="relative mt-3 max-w-xl text-sm leading-relaxed text-[#40536b]">{t('Choose the revenue unit recorded for your village—not simply the nearest town.', 'अपने गाँव के लिए दर्ज राजस्व इकाई चुनें—केवल निकटतम कस्बे के आधार पर नहीं।')}</p>
            </div>
            <div className="p-5 sm:p-7">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[#dce4ee] bg-[#f5f7fa] p-4">
                  <p className="text-3xl font-bold tracking-tight text-[#263e60] tabular-nums">4</p>
                  <p className="mt-1 text-sm font-semibold text-[#263e60]">{t('Tehsils', 'तहसील')}</p>
                </div>
                <div className="rounded-xl border border-[#dce4ee] bg-[#f5f7fa] p-4">
                  <p className="text-3xl font-bold tracking-tight text-[#263e60] tabular-nums">3</p>
                  <p className="mt-1 text-sm font-semibold text-[#263e60]">{t('Sub-tehsils', 'उप-तहसील')}</p>
                </div>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#dce4ee] bg-[#f5f7fa] p-4">
                  <p className="font-semibold text-[#263e60]">{t('Tehsils (4)', 'तहसीलें (4)')}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#40536b]">{t('Bilaspur Sadar · Ghumarwin · Jhandutta · Shri Naina Devi Ji', 'बिलासपुर सदर · घुमारवीं · झंडूत्ता · श्री नैना देवी जी')}</p>
                </div>
                <div className="rounded-xl border border-[#dce4ee] bg-[#f5f7fa] p-4">
                  <p className="font-semibold text-[#263e60]">{t('Sub-tehsils (3)', 'उप-तहसीलें (3)')}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#40536b]">{t('Bharari · Kalol · Namhol', 'भराड़ी · कलोल · नम्होल')}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t('The Himachal Pradesh Statistical Year Book 2025–26 lists four tehsils—Bilaspur, Ghumarwin, Jhandutta and Shri Naina Devi Ji—and three sub-tehsils—Namhol, Bharari and Kalol (31 March 2026). These are the revenue units to match against the village entry on a Jamabandi; do not substitute a nearby town or landmark.', 'हिमाचल प्रदेश सांख्यिकी वर्ष-पुस्तिका 2025–26 के अनुसार 31 मार्च 2026 को चार तहसील—बिलासपुर, घुमारवीं, झंडूत्ता और श्री नैना देवी जी—तथा तीन उप-तहसील—नम्होल, भराड़ी और कलोल थीं। जमाबंदी पर दर्ज गाँव से इन्हीं राजस्व इकाइयों का मिलान करें; किसी नज़दीकी कस्बे या स्थल को विकल्प न मानें।')}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/search" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#263e60] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#1d304b]">{t('Find village Jamabandi', 'गाँव की जमाबंदी खोजें')} <ArrowRight className="size-4" /></Link>
                <Link href="/map?district=Bilaspur" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#cbd5e1] bg-white px-4 py-3 text-sm font-semibold text-[#263e60]">{t('Open Bilaspur map', 'बिलासपुर नक्शा खोलें')}</Link>
              </div>
            </div>
          </div>
                  </section>

        <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-border/80 bg-muted/35 p-4 text-sm sm:p-5">
          <Link href="/search?districtCode=Bilaspur" className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#174f43] px-4 py-2 font-semibold text-white hover:bg-[#103d33]">{t('Search Bilaspur Jamabandi', 'बिलासपुर जमाबंदी खोजें')}</Link>
          <Link href="/circle-rate" className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#65415f]/30 bg-white px-4 py-2 font-semibold text-[#50334b] hover:bg-[#faf7fa]">{t('Circle-rate lookup', 'सर्किल रेट देखें')}</Link>
          <Link href="/blog/ehimbhoomi-himachal-land-records-guide" className="inline-flex min-h-10 items-center gap-1.5 font-semibold text-primary underline underline-offset-4">{t('Step-by-step Jamabandi guide', 'जमाबंदी गाइड पढ़ें')}</Link>
          <Link href="/check" className="inline-flex min-h-10 items-center gap-1.5 font-semibold text-primary underline underline-offset-4">{t('Check a Nakal PDF', 'नकल PDF जाँचें')}</Link>
        </div>

        <section className="mt-12" aria-labelledby="bilaspur-revenue-context">
          <div className="mb-5">
            <p className="text-sm font-semibold uppercase tracking-[.14em] text-primary">{t('DISTRICT PROFILE', 'जिला परिचय')}</p>
            <h2 id="bilaspur-revenue-context" className="mt-2 text-2xl font-semibold sm:text-3xl">{t('Bilaspur: why the revenue location matters', 'बिलासपुर: राजस्व स्थान की सही पहचान क्यों ज़रूरी है')}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{t('Bilaspur district lies in the Sutlej valley and is shaped by the Gobind Sagar reservoir and surrounding outer hills. Familiar names such as the reservoir, Bhakra, Naina Devi or a nearby market are useful location clues, but they are not substitutes for the revenue village and tehsil recorded in a Jamabandi.', 'बिलासपुर जिला सतलुज घाटी और गोबिंद सागर जलाशय के आसपास की बाहरी पहाड़ियों में स्थित है। गोबिंद सागर, भाखड़ा, नैना देवी या किसी नज़दीकी बाज़ार जैसे परिचित नाम स्थान का संकेत दे सकते हैं, लेकिन जमाबंदी में दर्ज राजस्व गाँव और तहसील का विकल्प नहीं हैं।')}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[#174f43]/20 bg-[#f5f8f5] p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-[#183b32]">{t('Sutlej valley and Gobind Sagar', 'सतलुज घाटी और गोबिंद सागर')}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#53675f]">{t('The Sutlej passes through the district, while the Gobind Sagar reservoir is a major geographical feature. A property described as being near the lake, Bhakra or a road corridor still needs to be matched to the exact revenue village shown in the land record.', 'सतलुज नदी जिले से होकर गुजरती है और गोबिंद सागर जलाशय इसकी प्रमुख भौगोलिक पहचान है। झील, भाखड़ा या सड़क के पास बताई गई संपत्ति का मिलान फिर भी भूमि रिकॉर्ड में दर्ज सटीक राजस्व गाँव से करना आवश्यक है।')}</p>
            </div>
            <div className="rounded-2xl border border-[#263e60]/20 bg-[#f5f7fa] p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-[#1e3553]">{t('Four tehsils, three sub-tehsils', 'चार तहसील, तीन उप-तहसील')}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#40536b]">{t('Bilaspur, Ghumarwin, Jhandutta and Shri Naina Devi Ji are the district’s tehsils. Namhol, Bharari and Kalol are sub-tehsils. Names used for a temple area, settlement cluster or market may not match the revenue-village spelling in the portal.', 'बिलासपुर, घुमारवीं, झंडूत्ता और श्री नैना देवी जी जिले की तहसीलें हैं। नम्होल, भराड़ी और कलोल उप-तहसीलें हैं। मंदिर क्षेत्र, बस्ती समूह या बाज़ार के लिए प्रयुक्त नाम पोर्टल में दर्ज राजस्व गाँव की वर्तनी से अलग हो सकते हैं।')}</p>
            </div>
            <div className="rounded-2xl border border-[#65415f]/20 bg-[#faf7fa] p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-[#4e344b]">{t('District profile', 'जिला परिचय')}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#685968]">{t('The district covers about 1,167 sq km. The 2011 Census recorded a population of 381,956. These are historical reference figures, not current population estimates. The district administration lists 1,088 villages, while the HimBhoomi map-status dashboard snapshot used above lists 1,091; the two counts are kept separate because their reporting bases may differ.', 'जिले का क्षेत्रफल लगभग 1,167 वर्ग किमी है। 2011 की जनगणना में जनसंख्या 3,81,956 दर्ज थी। ये ऐतिहासिक संदर्भ आँकड़े हैं, वर्तमान जनसंख्या अनुमान नहीं। जिला प्रशासन 1,088 गाँव बताता है, जबकि ऊपर उपयोग किए गए हिमभूमि मैप-स्टेटस डैशबोर्ड स्नैपशॉट में 1,091 हैं; रिपोर्टिंग आधार अलग हो सकते हैं, इसलिए दोनों संख्याएँ अलग रखी गई हैं।')}</p>
            </div>
            <div className="rounded-2xl border border-[#263e60]/20 bg-[#f5f7fa] p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-[#1e3553]">{t('Naina Devi and local place names', 'नैना देवी और स्थानीय स्थान-नाम')}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#40536b]">{t('Shri Naina Devi Ji and the Bhakra–Swarghat side are prominent location references in the district. For a record search, confirm whether the document identifies Shri Naina Devi Ji tehsil or another revenue unit, then select the exact revenue village. A landmark alone cannot establish a parcel’s administrative location.', 'श्री नैना देवी जी और भाखड़ा–स्वारघाट क्षेत्र जिले के प्रमुख स्थान-संदर्भ हैं। रिकॉर्ड खोजते समय पुष्टि करें कि दस्तावेज़ में श्री नैना देवी जी तहसील दर्ज है या कोई दूसरी राजस्व इकाई, फिर सटीक राजस्व गाँव चुनें। केवल किसी स्थल से भूखंड की प्रशासनिक स्थिति तय नहीं होती।')}</p>
            </div>
          </div>
        </section>

        


        <section className="mt-12" aria-labelledby="bilaspur-faq">
          <h2 id="bilaspur-faq" className="text-2xl font-semibold sm:text-3xl">{t('Frequently asked questions', 'अक्सर पूछे जाने वाले सवाल')}</h2>
          <div className="mt-5 divide-y rounded-2xl border bg-card px-5">
            {faqs.map(({ q, a }) => (
              <details key={q} className="py-4">
                <summary className="cursor-pointer font-semibold">{q}</summary>
                <p className="mt-2 max-w-4xl text-sm leading-relaxed text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <DistrictInterlinks current="bilaspur" locale={locale} />

        <section className="mt-12 grid gap-5 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border bg-card p-5 sm:p-7">
            <div className="flex items-center gap-3"><BookOpen className="size-6 text-primary" /><h2 id="bilaspur-sources" className="text-xl font-semibold">{t('Sources and data dates', 'स्रोत और डेटा की तारीखें')}</h2></div>
            <ul className="mt-4 space-y-3 text-sm">
              <li><a href="https://hpbilaspur.nic.in/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('Bilaspur District Administration', 'बिलासपुर जिला प्रशासन')}</a> <span className="text-muted-foreground">— {t('district administration, village and local notices', 'जिला प्रशासन और स्थानीय सूचनाएँ')}</span></li>
              <li><a href={MAP_STATUS_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('HimBhoomi map-status dashboard', 'हिमभूमि मैप-स्टेटस डैशबोर्ड')}</a> <span className="text-muted-foreground">— {t('map figures imported ', 'आयात किए गए नक्शा आँकड़े')}</span></li>
              <li><a href={JAMABANDI_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('HimBhoomi citizen portal', 'हिमभूमि नागरिक पोर्टल')}</a> <span className="text-muted-foreground">— {t('Jamabandi and Shajra Nasb access', 'जमाबंदी और शजरा-नस्ब उपलब्धता')}</span></li>
              <li><a href="https://econstats.hp.gov.in/wp-content/uploads/2026/11/Statistical-Year-Book-2025-26.pdf" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{t('HP Statistical Year Book 2025–26', 'हिमाचल प्रदेश सांख्यिकी वर्ष-पुस्तिका 2025–26')}</a></li>
              <li><a href={MEGH_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">MEGH / NGDRS Himachal Pradesh</a> <span className="text-muted-foreground">— {t('registration and circle-rate services', 'पंजीकरण और सर्किल रेट सेवाएँ')}</span></li>
            </ul>

            <div className="mt-4 flex items-center gap-2 border-t pt-4 text-xs text-muted-foreground"><CalendarDays className="size-4" />{t('Page reviewed', 'पृष्ठ समीक्षा')}: {reviewed}</div>
          </div>
          <aside className="rounded-2xl border border-primary/15 bg-primary/[.045] p-5 sm:p-7">
            <h2 id="bilaspur-about" className="text-xl font-semibold">{t('About this information', 'इस जानकारी के बारे में')}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t('HimLand Check is an independent information resource, not a Himachal Pradesh Government website. It does not issue certified records, title opinions or official demarcation orders. Confirm current entries and schedules with the relevant Revenue or Registration Office.', 'HimLand Check एक स्वतंत्र सूचना मंच है, हिमाचल प्रदेश सरकार की वेबसाइट नहीं। यह प्रमाणित रिकॉर्ड, टाइटल राय या आधिकारिक निशानदेही आदेश जारी नहीं करता। वर्तमान प्रविष्टियों और दर-सूचियों की पुष्टि संबंधित राजस्व या पंजीकरण कार्यालय से करें।')}</p>
          </aside>
        </section>
      </div>
    </article>
  );
}
