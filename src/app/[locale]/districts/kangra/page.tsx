import type { Metadata } from 'next';
import Image from 'next/image';
import { KangraCoverageChart } from './KangraCoverageChart';
import { ArrowRight, BookOpen, Building2, CalendarDays, CheckCircle2, FileSearch, Info, MapPinned, Map as MapIcon, ShieldCheck } from 'lucide-react';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };

const SOURCES = [
  { name: 'Kangra District Administration', url: 'https://hpkangra.nic.in/' },
  { name: 'HimBhoomi map digitisation dashboard', url: 'https://himbhoomilmk.nic.in/mapstatusreport.aspx' },
  { name: 'HimBhoomi citizen portal', url: 'https://ehimbhoomi.nic.in/' },
  { name: 'Himachal Pradesh Revenue Department', url: 'https://himachal.nic.in/en-IN/RevenueDepartment' },
  { name: 'MEGH / NGDRS Himachal Pradesh', url: 'https://ngdrshp.gov.in/NGDRS_HP_LIVE/' },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const hi = locale === 'hi';
  return pageMetadata({
    locale,
    path: '/districts/kangra',
    title: hi ? 'कांगड़ा भूमि रिकॉर्ड और भू-नक्शा | HimLand Check' : 'Kangra Land Records, Jamabandi & BhuNaksha | HimLand Check',
    description: hi
      ? 'कांगड़ा जिले के राजस्व क्षेत्र, जमाबंदी उपलब्धता, भू-नक्शा डिजिटलीकरण और आधिकारिक भूमि रिकॉर्ड सेवाओं के बारे में जिला-विशिष्ट जानकारी।'
      : 'A district-specific guide to Kangra’s revenue administration, Jamabandi access, BhuNaksha digitisation status and official land-record services.',
  });
}

function Stat({ value, label, note }: { value: string; label: string; note?: string }) {
  return (
    <div className="rounded-2xl border border-border/70 bg-card/90 p-4 sm:p-5">
      <p className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">{value}</p>
      <p className="mt-1 text-sm font-semibold">{label}</p>
      {note && <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{note}</p>}
    </div>
  );
}

export default async function KangraDistrictPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const hi = locale === 'hi';
  const t = (en: string, hindi: string) => hi ? hindi : en;
  const districtName = t('Kangra', 'कांगड़ा');
  const title = t('Kangra land records', 'कांगड़ा भूमि रिकॉर्ड');
  const reviewed = '15 December 2026';

  const breadcrumbTrail = [
    { name: t('Home', 'होम'), href: '/' },
    { name: districtName, href: '/districts/kangra' },
  ];

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description: t(
      'District-specific information about Kangra revenue administration, land-record access and map digitisation.',
      'कांगड़ा के राजस्व प्रशासन, भूमि रिकॉर्ड और नक्शा डिजिटलीकरण की जिला-विशिष्ट जानकारी।',
    ),
    dateModified: '2026-12-15',
    inLanguage: hi ? 'hi-IN' : 'en-IN',
    about: { '@type': 'AdministrativeArea', name: 'Kangra, Himachal Pradesh, India' },
  };

  return (
    <article className="kangra-district-page">
      <JsonLd data={structuredData} />
      <section className="relative isolate overflow-hidden border-b border-border/60 bg-[#f2f6f8]">
        <div className="absolute inset-0 -z-20">
          <Image
            src="/images/himachal-valley.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071d36]/95 via-[#0c2e4e]/80 to-[#102b4e]/45" />
        <div className="container max-w-7xl py-8 sm:py-12">
          <Breadcrumbs trail={breadcrumbTrail} className="mb-6" />
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[.18em] text-primary">{t('District guide · Himachal Pradesh', 'जिला मार्गदर्शिका · हिमाचल प्रदेश')}</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl">{t('Kangra Land Records', 'कांगड़ा भूमि रिकॉर्ड')}</h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">
                {t(
                  'A local guide to revenue administration, Jamabandi access, cadastral-map coverage and the official services used to check land in Kangra.',
                  'कांगड़ा में राजस्व प्रशासन, जमाबंदी, भू-नक्शा कवरेज और भूमि रिकॉर्ड जाँचने की आधिकारिक सेवाओं की स्थानीय जानकारी।',
                )}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/search" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <FileSearch className="size-4" /> {t('Find Jamabandi', 'जमाबंदी खोजें')} <ArrowRight className="size-4" />
                </Link>
                <Link href="/map?district=Kangra" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-primary/30 bg-white/85 px-5 py-3 text-sm font-semibold text-primary transition hover:bg-white">
                  <MapPinned className="size-4" /> {t('Explore Kangra maps', 'कांगड़ा के नक्शे देखें')}
                </Link>
              </div>
              <p className="mt-3 text-xs text-white/75">{t('Independent information resource · Not a government website', 'स्वतंत्र सूचना मंच · सरकारी वेबसाइट नहीं')}</p>
            </div>

            <div className="relative mx-auto w-full max-w-[34rem]">
              <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/95 p-5 shadow-[0_24px_70px_rgba(0,0,0,.28)] backdrop-blur-sm sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[.16em] text-primary">{t('District locator', 'जिला लोकेटर')}</p>
                    <h2 className="mt-1 text-2xl font-semibold text-[#102b4e] sm:text-3xl">{districtName}</h2>
                  </div>
                  <span className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">HP · IN</span>
                </div>
                <div className="relative mt-4 flex min-h-[15rem] items-center justify-center overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_50%_45%,#e4f0e7_0%,#d7e8e9_45%,#c7dbe8_100%)]">
                  <svg viewBox="0 0 520 330" role="img" aria-label={t('Illustrative Kangra district locator, not a cadastral boundary map', 'कांगड़ा का सांकेतिक जिला लोकेटर, भू-अभिलेख सीमा नक्शा नहीं')} className="h-auto w-full max-w-[31rem] drop-shadow-[0_14px_12px_rgba(35,73,75,.2)]">
                    <defs>
                      <pattern id="kangra-contours" width="22" height="22" patternUnits="userSpaceOnUse">
                        <path d="M0 11 Q5 2 11 11 T22 11" fill="none" stroke="#7caa91" strokeOpacity=".22" strokeWidth="1" />
                      </pattern>
                    </defs>
                    <path d="M108 72 L151 45 L198 54 L226 32 L274 48 L312 37 L346 62 L392 58 L419 91 L452 110 L439 148 L458 176 L430 205 L439 237 L402 253 L378 283 L335 268 L301 291 L264 270 L224 283 L193 256 L154 263 L131 229 L94 214 L104 180 L76 151 L95 119 Z" fill="#e4efdc" stroke="#5d8b72" strokeWidth="5" strokeLinejoin="round" />
                    <path d="M108 72 L151 45 L198 54 L226 32 L274 48 L312 37 L346 62 L392 58 L419 91 L452 110 L439 148 L458 176 L430 205 L439 237 L402 253 L378 283 L335 268 L301 291 L264 270 L224 283 L193 256 L154 263 L131 229 L94 214 L104 180 L76 151 L95 119 Z" fill="url(#kangra-contours)" />
                    <path d="M128 142 Q205 94 272 133 T408 137 M118 194 Q203 151 272 184 T416 191 M167 235 Q244 205 325 232" fill="none" stroke="#8ab39a" strokeWidth="2" strokeDasharray="5 7" />
                    <circle cx="262" cy="165" r="8" fill="#1e5c8d" stroke="white" strokeWidth="4" />
                    <text x="262" y="207" textAnchor="middle" fill="#173b4c" fontSize="30" fontWeight="700">{t('Kangra', 'कांगड़ा')}</text>
                  </svg>
                </div>
                <div className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                  <Info className="mt-0.5 size-4 shrink-0" />
                  <span>{t('Illustrative locator only. It does not show surveyed tehsil, village or parcel boundaries.', 'यह केवल सांकेतिक लोकेटर है। इसमें सत्यापित तहसील, गाँव या खसरा सीमाएँ नहीं दिखाई गई हैं।')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container max-w-7xl py-8 sm:py-12">
        <section aria-labelledby="kangra-snapshot">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[.14em] text-primary">{t('District snapshot', 'जिले की झलक')}</p>
              <h2 id="kangra-snapshot" className="mt-2 text-2xl font-semibold sm:text-3xl">{t('Kangra at a glance', 'कांगड़ा एक नज़र में')}</h2>
            </div>
            <p className="text-xs text-muted-foreground">{t('Administrative figures: 31 March 2026 · Map status import: 17 January 2026', 'प्रशासनिक आँकड़े: 31 मार्च 2026 · नक्शा स्थिति आयात: 17 जनवरी 2026')}</p>
          </div>
          <div className="mt-5 grid gap-3 grid-cols-2 lg:grid-cols-4">
            <Stat value="3,908" label={t('Revenue villages', 'राजस्व गाँव')} note={t('District administration figure', 'जिला प्रशासन का आँकड़ा')} />
            <Stat value="847" label={t('Gram panchayats', 'ग्राम पंचायतें')} note={t('District administration figure', 'जिला प्रशासन का आँकड़ा')} />
            <Stat value="25 + 16" label={t('Tehsils + sub-tehsils', 'तहसील + उप-तहसील')} note={t('State statistical yearbook, 2025–26', 'राज्य सांख्यिकी वर्ष-पुस्तिका, 2025–26')} />
            <Stat value="96.49%" label={t('Villages digitised', 'डिजिटाइज़ गाँव')} note={t('3,771 of 3,908 villages', '3,908 में से 3,771 गाँव')} />
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
            <div className="rounded-2xl border border-border/70 bg-card p-4 sm:p-5">
              <h3 className="font-semibold text-foreground">{t('BhuNaksha digitisation status', 'भू-नक्शा डिजिटलीकरण स्थिति')}</h3>
              <p className="mb-2 text-xs text-muted-foreground">{t('Village status shown in the HimBhoomi dashboard', 'हिमभूमि डैशबोर्ड में दिखाई गई गाँव स्थिति')}</p>
              <KangraCoverageChart locale={locale} />
            </div>
            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <div className="rounded-2xl border bg-card p-4"><p className="text-2xl font-semibold text-emerald-700">3,476</p><p className="mt-1 font-semibold">{t('Georeferenced villages', 'जियोरेफरेंस किए गए गाँव')}</p><p className="mt-1 text-sm text-muted-foreground">{t('88.95% of all revenue villages', 'कुल राजस्व गाँवों का 88.95%')}</p></div>
              <div className="rounded-2xl border bg-card p-4"><p className="text-2xl font-semibold text-amber-700">295</p><p className="mt-1 font-semibold">{t('Digitised, not georeferenced', 'डिजिटाइज़, पर जियोरेफरेंस नहीं')}</p></div>
              <div className="rounded-2xl border bg-card p-4"><p className="text-2xl font-semibold text-slate-600">137</p><p className="mt-1 font-semibold">{t('Not digitised in the dashboard', 'डैशबोर्ड में डिजिटाइज़ नहीं')}</p></div>
            </div>
          </div>
          <p className="mt-4 rounded-xl border border-amber-500/25 bg-amber-50/70 p-4 text-sm leading-relaxed text-amber-950">
            {t(
              'Digitised does not necessarily mean that a current map is publicly viewable for every village. Georeferencing is a map-data status, not verification of ownership, possession or legal boundaries. Check the live dashboard for the village you need.',
              'डिजिटाइज़ होने का अर्थ यह नहीं कि हर गाँव का नवीनतम नक्शा सार्वजनिक रूप से उपलब्ध है। जियोरेफरेंसिंग नक्शा डेटा की स्थिति है, स्वामित्व, कब्ज़े या कानूनी सीमा का प्रमाण नहीं। संबंधित गाँव की स्थिति लाइव डैशबोर्ड पर जाँचें।',
            )}
          </p>
        </section>

        <section className="mt-12 grid gap-5 lg:grid-cols-[1.15fr_.85fr]" aria-label={t('Local administration and record access', 'स्थानीय प्रशासन और रिकॉर्ड उपलब्धता')}>
          <div className="rounded-2xl border bg-card p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <Building2 className="size-6 text-primary" />
              <h2 className="text-2xl font-semibold">{t('Revenue administration in Kangra', 'कांगड़ा में राजस्व प्रशासन')}</h2>
            </div>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {t(
                'The state statistical yearbook reports 25 tehsils and 16 sub-tehsils for Kangra as at 31 March 2026. The district’s administrative directory and live record systems may use different labels or reflect later changes, so use the unit shown on the latest Jamabandi or official portal when selecting a location.',
                'राज्य सांख्यिकी वर्ष-पुस्तिका 31 मार्च 2026 तक कांगड़ा में 25 तहसील और 16 उप-तहसील बताती है। जिला निर्देशिका और लाइव रिकॉर्ड प्रणालियों में नाम या वर्गीकरण अलग हो सकता है; स्थान चुनते समय नवीनतम जमाबंदी या सरकारी पोर्टल में दर्ज इकाई का उपयोग करें।',
              )}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/map?district=Kangra" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">{t('Open map with Kangra selected', 'कांगड़ा चयनित करके नक्शा खोलें')} <ArrowRight className="size-4" /></Link>
              <Link href="/search" className="inline-flex min-h-11 items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold">{t('Open Jamabandi search', 'जमाबंदी खोज खोलें')} <ArrowRight className="size-4" /></Link>
            </div>
          </div>
          <div className="rounded-2xl border border-sky-900/10 bg-[#edf5f8] p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <MapIcon className="size-6 text-primary" />
              <h2 className="text-2xl font-semibold text-[#153c58]">{t('What the map statistics mean', 'नक्शा आँकड़ों का अर्थ')}</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#345268]">
              {t(
                'Digitisation, georeferencing and public access are different stages. A village may appear as digitised while its map is not georeferenced, or the public viewer may not return the map you expect. Treat the dashboard as a status indicator and the official viewer as the place to test a specific village and Khasra.',
                'डिजिटलीकरण, जियोरेफरेंसिंग और सार्वजनिक उपलब्धता अलग-अलग चरण हैं। कोई गाँव डिजिटाइज़ दिख सकता है, लेकिन उसका नक्शा जियोरेफरेंस न हो या सार्वजनिक व्यूअर में अपेक्षित नक्शा न मिले। डैशबोर्ड को स्थिति संकेतक और सरकारी व्यूअर को विशिष्ट गाँव/खसरा जाँचने का माध्यम मानें।',
              )}
            </p>
            <a href="https://himbhoomilmk.nic.in/mapstatusreport.aspx" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-primary underline underline-offset-4">{t('Check live village map status', 'गाँव की लाइव नक्शा स्थिति देखें')} <ArrowRight className="size-4" /></a>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="kangra-next-steps">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[.14em] text-primary">{t('A practical route through the records', 'रिकॉर्ड जाँचने का व्यावहारिक तरीका')}</p>
            <h2 id="kangra-next-steps" className="mt-2 text-2xl font-semibold sm:text-3xl">{t('What are you trying to verify?', 'आप क्या सत्यापित करना चाहते हैं?')}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{t('Start with the revenue location and the question you need answered. These steps take you to the existing HimLand Check tools; they do not create a second search or map system.', 'राजस्व स्थान और अपने सवाल से शुरुआत करें। ये चरण आपको HimLand Check के मौजूदा टूल तक ले जाते हैं; कोई अलग खोज या नक्शा प्रणाली नहीं बनाते।')}</p>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <Link href="/search" className="group rounded-2xl border bg-card p-5 transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"><span className="inline-flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-800"><FileSearch className="size-5" /></span><h3 className="mt-4 text-lg font-semibold">{t('1. Read the revenue entry', '1. राजस्व प्रविष्टि देखें')}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t('Find the relevant Jamabandi and review recorded owners, shares, land classification and mutation references.', 'संबंधित जमाबंदी खोजें और दर्ज मालिकों, हिस्सों, भूमि वर्गीकरण तथा इंतकाल संदर्भों को देखें।')}</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">{t('Open Jamabandi search', 'जमाबंदी खोजें')} <ArrowRight className="size-4" /></span></Link>
            <Link href="/map?district=Kangra" className="group rounded-2xl border bg-card p-5 transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"><span className="inline-flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800"><MapPinned className="size-5" /></span><h3 className="mt-4 text-lg font-semibold">{t('2. Locate the parcel', '2. भूखंड का स्थान देखें')}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t('Open the existing BhuNaksha viewer with Kangra selected, then choose the revenue unit and village available in the map data.', 'कांगड़ा चयनित करके मौजूदा भू-नक्शा व्यूअर खोलें, फिर नक्शा डेटा में उपलब्ध राजस्व इकाई और गाँव चुनें।')}</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">{t('Open Kangra map', 'कांगड़ा नक्शा खोलें')} <ArrowRight className="size-4" /></span></Link>
            <Link href="/verify" className="group rounded-2xl border bg-card p-5 transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"><span className="inline-flex size-11 items-center justify-center rounded-xl bg-violet-50 text-violet-800"><ShieldCheck className="size-5" /></span><h3 className="mt-4 text-lg font-semibold">{t('3. Check beyond the map', '3. नक्शे से आगे जाँचें')}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t('Treat the map as a location aid. Check registered documents, encumbrances, court matters and physical access separately.', 'नक्शे को स्थान सहायता मानें। पंजीकृत दस्तावेज़, बंधक, न्यायालय मामले और मौके के रास्ते की अलग जाँच करें।')}</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">{t('Explore verification', 'सत्यापन देखें')} <ArrowRight className="size-4" /></span></Link>
          </div>
        </section>

        <section className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border bg-card p-5 sm:p-7">
            <div className="flex items-center gap-3"><FileSearch className="size-6 text-primary" /><h2 className="text-2xl font-semibold">{t('Jamabandi access in Kangra', 'कांगड़ा में जमाबंदी उपलब्धता')}</h2></div>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {t(
                'The Revenue Department’s citizen portal provides online views of Jamabandi and Shajra Nasb for villages outside ongoing settlement operations. Availability can vary by village and server import date. We do not have a verified current count of Kangra villages with publicly accessible Jamabandi, so this page does not estimate one from the district’s total village count.',
                'राजस्व विभाग का नागरिक पोर्टल चल रहे सेटलमेंट कार्य वाले गाँवों को छोड़कर जमाबंदी और शजरा-नस्ब के ऑनलाइन दृश्य देता है। उपलब्धता गाँव और सर्वर आयात तारीख के अनुसार बदल सकती है। कांगड़ा में सार्वजनिक जमाबंदी वाले गाँवों की वर्तमान प्रमाणित संख्या उपलब्ध नहीं है; इसलिए कुल गाँवों से अनुमान नहीं लगाया गया है।',
              )}
            </p>
            <Link href="/search" className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline underline-offset-4">{t('Go to Jamabandi search', 'जमाबंदी खोज पर जाएँ')} <ArrowRight className="size-4" /></Link>
          </div>
          <div className="rounded-2xl border bg-card p-5 sm:p-7">
            <div className="flex items-center gap-3"><Building2 className="size-6 text-primary" /><h2 className="text-2xl font-semibold">{t('Circle rates and registration', 'सर्किल रेट और पंजीकरण')}</h2></div>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {t(
                'Circle rates are notified by the relevant registration office and can vary by village, land category, road classification and distance. A schedule for Tehsil Kangra alone should not be presented as a district-wide rate. Select the correct district and Sub-Registrar Office in the official lookup and check the effective date of the schedule.',
                'सर्किल रेट संबंधित पंजीकरण कार्यालय द्वारा अधिसूचित होते हैं और गाँव, भूमि श्रेणी, सड़क वर्गीकरण तथा दूरी के अनुसार बदल सकते हैं। केवल कांगड़ा तहसील की दर को पूरे जिले की दर न मानें। सरकारी खोज में सही जिला और उप-पंजीयक कार्यालय चुनें और दर की प्रभावी तारीख जाँचें।',
              )}
            </p>
            <Link href="/circle-rate" className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline underline-offset-4">{t('Open circle-rate lookup', 'सर्किल रेट खोज खोलें')} <ArrowRight className="size-4" /></Link>
          </div>
        </section>

        <section className="mt-12 rounded-2xl border bg-[#f4f6f2] p-5 sm:p-7" aria-labelledby="kangra-buyer-checks">
          <div className="flex items-center gap-3"><ShieldCheck className="size-6 text-primary" /><h2 id="kangra-buyer-checks" className="text-2xl font-semibold">{t('Before relying on a Kangra land record', 'कांगड़ा भूमि रिकॉर्ड पर निर्भर होने से पहले')}</h2></div>
          <p className="mt-3 max-w-4xl leading-relaxed text-muted-foreground">
            {t(
              'Use the district page to identify the right revenue location, then follow the existing HimLand Check guides for the actual checks. Compare the latest Jamabandi with mutation orders and shares; separately investigate registered instruments, mortgages, relevant court proceedings and physical access. Obtain official demarcation where the boundary is material or disputed.',
              'इस जिला पृष्ठ से सही राजस्व स्थान पहचानें, फिर वास्तविक जाँच के लिए HimLand Check की मौजूदा मार्गदर्शिकाएँ पढ़ें। नवीनतम जमाबंदी को इंतकाल आदेश और हिस्सों से मिलाएँ; पंजीकृत दस्तावेज़, बंधक, संबंधित न्यायालय कार्यवाही और मौके के रास्ते की अलग जाँच करें। सीमा महत्वपूर्ण या विवादित हो तो आधिकारिक निशानदेही लें।',
            )}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/guides#buyLand" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">{t('Read the existing land-buying guide', 'मौजूदा भूमि खरीद मार्गदर्शिका पढ़ें')} <ArrowRight className="size-4" /></Link>
            <Link href="/blog/land-demarcation-nishandehi-himachal-pradesh" className="inline-flex min-h-11 items-center gap-2 rounded-lg border bg-white px-4 py-2 text-sm font-semibold text-primary">{t('Nishandehi guide', 'निशानदेही मार्गदर्शिका')} <ArrowRight className="size-4" /></Link>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="kangra-faq">
          <h2 id="kangra-faq" className="text-2xl font-semibold sm:text-3xl">{t('Kangra land-record questions', 'कांगड़ा भूमि रिकॉर्ड से जुड़े प्रश्न')}</h2>
          <div className="mt-5 divide-y rounded-2xl border bg-card px-5">
            {[
              [t('Can I view Kangra Jamabandi online?', 'क्या कांगड़ा की जमाबंदी ऑनलाइन देख सकते हैं?'), t('The official portal provides online views for eligible villages, but settlement operations, village coverage and data-import dates can affect availability.', 'सरकारी पोर्टल पात्र गाँवों के ऑनलाइन दृश्य देता है, लेकिन सेटलमेंट कार्य, गाँव की कवरेज और डेटा आयात तारीख उपलब्धता को प्रभावित कर सकती है।')],
              [t('Does 96.49% digitisation mean every Kangra map is available?', 'क्या 96.49% डिजिटलीकरण का अर्थ हर कांगड़ा नक्शा उपलब्ध है?'), t('No. Digitisation, georeferencing and public access are different statuses. Test the specific village in the official map viewer.', 'नहीं। डिजिटलीकरण, जियोरेफरेंसिंग और सार्वजनिक उपलब्धता अलग स्थितियाँ हैं। संबंधित गाँव को सरकारी नक्शा व्यूअर में जाँचें।')],
              [t('Are the 41 listed units all tehsils?', 'क्या सूची की 41 इकाइयाँ सभी तहसील हैं?'), t('No. The list includes tehsils, sub-tehsils and other revenue-unit labels in the location dataset. The state yearbook separately reports 25 tehsils and 16 sub-tehsils as at 31 March 2026.', 'नहीं। सूची में स्थान डेटा के अनुसार तहसील, उप-तहसील और अन्य राजस्व इकाइयों के लेबल शामिल हैं। राज्य वर्ष-पुस्तिका 31 मार्च 2026 तक 25 तहसील और 16 उप-तहसील बताती है।')],
              [t('Can I use the map to prove ownership or boundaries?', 'क्या नक्शे से स्वामित्व या सीमा साबित होती है?'), t('No. Use the map as a location aid only. Ownership, mutations, encumbrances, court proceedings and official demarcation require separate checks.', 'नहीं। नक्शे को केवल स्थान सहायता मानें। स्वामित्व, इंतकाल, बंधक, न्यायालय कार्यवाही और आधिकारिक निशानदेही की अलग जाँच आवश्यक है।')],
              [t('Where do I check current circle rates?', 'वर्तमान सर्किल रेट कहाँ जाँचें?'), t('Use the official MEGH/NGDRS lookup and select the relevant registration office. Rates can vary by village and land category.', 'सरकारी MEGH/NGDRS खोज में संबंधित पंजीकरण कार्यालय चुनें। दर गाँव और भूमि श्रेणी के अनुसार बदल सकती है।')],
            ].map(([question, answer]) => (
              <details key={question} className="py-4">
                <summary className="cursor-pointer font-semibold">{question}</summary>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-12 grid gap-5 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border bg-card p-5 sm:p-7">
            <div className="flex items-center gap-3"><BookOpen className="size-6 text-primary" /><h2 className="text-xl font-semibold">{t('Official sources and data notes', 'सरकारी स्रोत और डेटा नोट')}</h2></div>
            <ul className="mt-4 space-y-3 text-sm">
              {SOURCES.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">{source.name}</a></li>)}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{t('Administrative figures refer to 31 March 2026. Map-status figures show the dashboard import dated 17 January 2026. The 41-name location list comes from HimLand Check’s supplied Himachal Pradesh village-directory dataset dated 15 November 2026.', 'प्रशासनिक आँकड़े 31 मार्च 2026 के हैं। नक्शा स्थिति आँकड़े 17 जनवरी 2026 के डैशबोर्ड आयात के हैं। 41 नामों की स्थान सूची HimLand Check के 15 नवंबर 2026 दिनांकित उपलब्ध हिमाचल गाँव निर्देशिका डेटा से है।')}</p>
            <div className="mt-4 flex items-center gap-2 border-t pt-4 text-xs text-muted-foreground"><CalendarDays className="size-4" /> {t('Page reviewed', 'पृष्ठ समीक्षा')}: {reviewed}</div>
          </div>
          <aside className="rounded-2xl border border-primary/15 bg-primary/[.045] p-5 sm:p-7">
            <div className="flex items-center gap-3"><CheckCircle2 className="size-6 text-primary" /><h2 className="text-xl font-semibold">{t('Use official records for decisions', 'निर्णय के लिए सरकारी रिकॉर्ड देखें')}</h2></div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t('HimLand Check is an independent information and assistance platform. It is not affiliated with the Himachal Pradesh Government and does not issue certified records, legal title opinions or official boundary orders. Confirm current information with the relevant Revenue or Registration Office.', 'HimLand Check एक स्वतंत्र सूचना और सहायता मंच है। यह हिमाचल प्रदेश सरकार से संबद्ध नहीं है और प्रमाणित रिकॉर्ड, कानूनी टाइटल राय या आधिकारिक सीमा आदेश जारी नहीं करता। वर्तमान जानकारी संबंधित राजस्व या पंजीकरण कार्यालय से सत्यापित करें।')}</p>
          </aside>
        </section>
      </div>
    </article>
  );
}
