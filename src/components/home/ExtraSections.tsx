import { BookOpen } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';
import { getLocalizedLandingPage } from '@/lib/seo/landing-pages';
import { Link } from '@/i18n/navigation';

export async function HomeExtraSections() {
  const [t, locale] = await Promise.all([getTranslations('Home'), getLocale()]);
  const landingSlugs = [
    'himachal-jamabandi-checker-online',
    'himachal-bhunaksha-khasra-map',
    'documents-before-buying-land-himachal',
    'himachal-mutation-intkal-status',
    'section-118-land-purchase-himachal',
  ];
  const landingPages = landingSlugs
    .map((slug) => getLocalizedLandingPage(slug, locale))
    .filter((page): page is NonNullable<typeof page> => Boolean(page));

  return (
    <>
      <section className="border-t bg-background">
        <div className="container max-w-4xl py-12 sm:py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-leaf">
            {locale === 'hi' ? 'सीधा उत्तर' : 'Direct answers'}
          </p>
          <h2 className="mt-3 text-2xl sm:text-3xl">
            {locale === 'hi' ? 'हिमाचल भूमि रिकॉर्ड जाँच की शुरुआत कैसे करें?' : 'How should you start checking a Himachal land record?'}
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-5">
              <h3 className="text-lg font-semibold">
                {locale === 'hi' ? 'जमाबंदी और इंतकाल' : 'Jamabandi and mutation'}
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {locale === 'hi'
                  ? 'जिला, तहसील और राजस्व गाँव चुनकर नवीनतम जमाबंदी में मालिकों, हिस्सों, खसरा, क्षेत्रफल, भूमि की किस्म और इंतकाल इतिहास मिलाएँ। ऑनलाइन निकला परिणाम प्रमाणित रिकॉर्ड या title opinion नहीं है; महत्वपूर्ण तथ्य पटवारी, तहसील कार्यालय और मूल दस्तावेज़ से सत्यापित करें।'
                  : 'Choose the district, tehsil and revenue village, then compare the latest Jamabandi for recorded owners, shares, khasra, area, land classification and mutation history. An online result is not a certified record or title opinion; verify important facts with the Patwari, Tehsil office and original documents.'}
              </p>
              <Link href="/search" className="mt-2 inline-flex min-h-10 items-center font-semibold text-primary underline underline-offset-4">
                {t('findJamabandi')}
              </Link>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5">
              <h3 className="text-lg font-semibold">
                {locale === 'hi' ? 'भू-नक्शा और प्लॉट' : 'BhuNaksha and the plot'}
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {locale === 'hi'
                  ? 'भू-नक्शा में वही जिला, तहसील, गाँव और खसरा दर्ज करें जो जमाबंदी में है। नक्शा सीमाओं और पड़ोसी प्लॉटों का स्थान-सहायक है; यह अकेले स्वामित्व, कब्जे, रास्ते या वर्तमान कानूनी स्थिति का प्रमाण नहीं देता।'
                  : 'Use the same district, tehsil, village and khasra shown in the Jamabandi when opening BhuNaksha. The map helps compare parcel boundaries and neighbouring plots; by itself it does not prove ownership, possession, access or current legal status.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t bg-background">
        <div className="container max-w-4xl py-16 sm:py-20">
          <h2 className="text-2xl sm:text-3xl">{t('section118.title')}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t('section118.body')}</p>
        </div>
      </section>

      <section className="border-t bg-muted/30">
        <div className="container max-w-4xl py-16 sm:py-20">
          <h2 className="text-2xl sm:text-3xl">{t('checklistTitle')}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t('checklistBody')}</p>
          <Link href="/verify" className="mt-6 inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline">
            Open the verification checklist
          </Link>
        </div>
      </section>

      <section className="border-t bg-background">
        <div className="container max-w-5xl py-16 sm:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-leaf">
            {locale === 'hi' ? 'लोकप्रिय भूमि रिकॉर्ड खोज' : 'Popular land-record searches'}
          </p>
          <h2 className="mt-3 text-2xl sm:text-3xl">
            {locale === 'hi' ? 'अपनी जाँच के लिए सही मार्गदर्शिका चुनें' : 'Find the right guide for your land-record question'}
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {locale === 'hi'
              ? 'जमाबंदी, भू-नक्शा, इंतकाल और भूमि खरीद से जुड़े सामान्य प्रश्नों के लिए सीधे उत्तर और अगले कदम देखें।'
              : 'Get direct answers and next steps for common questions about Jamabandi, BhuNaksha, mutations and buying land.'}
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {landingPages.map((page) => (
              <Link
                key={page.slug}
                href={`/land-records/${page.slug}`}
                className="group relative flex min-h-52 flex-col rounded-2xl border-2 border-primary/20 bg-card p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                  <BookOpen className="size-3.5" aria-hidden="true" />
                  {locale === 'hi' ? 'मार्गदर्शिका' : 'Guide'}
                </span>
                <h3 className="mt-4 text-lg font-semibold leading-snug text-foreground group-hover:text-primary">{page.h1}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{page.description}</p>
                <span className="mt-auto pt-5 text-sm font-semibold text-primary underline decoration-primary/30 underline-offset-4 group-hover:decoration-primary">
                  {locale === 'hi' ? 'मार्गदर्शिका पढ़ें' : 'Read this guide'}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
