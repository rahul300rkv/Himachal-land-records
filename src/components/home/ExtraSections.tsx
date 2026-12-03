import { getLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

export async function HomeExtraSections() {
  const [t, locale] = await Promise.all([getTranslations('Home'), getLocale()]);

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
                  ? 'जिला, तहसील और राजस्व गाँव चुनकर नवीनतम जमाबंदी में मालिकों, हिस्सों, खसरा, क्षेत्रफल, भूमि की किस्म और इंतकाल इतिहास मिलाएँ। ऑनलाइन परिणाम प्रमाणित नकल या टाइटल राय नहीं है; महत्वपूर्ण तथ्य पटवारी, तहसील कार्यालय और मूल दस्तावेज़ से सत्यापित करें।'
                  : 'Choose the district, tehsil and revenue village, then compare the latest Jamabandi for recorded owners, shares, khasra, area, land classification and mutation history. An online result is not a certified copy or title opinion; verify important facts with the Patwari, Tehsil office and original documents.'}
              </p>
              <Link href="/search" className="mt-3 inline-flex min-h-10 items-center font-semibold text-primary underline underline-offset-4">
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
                  : 'Use the same district, tehsil, village and khasra shown in the Jamabandi when opening BhuNaksha. The map helps compare parcel boundaries and neighbouring plots; by itself it does not prove ownership, possession, legal access or current legal status.'}
              </p>
              <Link href="/map" className="mt-3 inline-flex min-h-10 items-center font-semibold text-primary underline underline-offset-4">
                {locale === 'hi' ? 'भू-नक्शा खोलें' : 'Open the plot map'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t bg-background">
        <div className="container max-w-4xl py-14 sm:py-16">
          <h2 className="text-2xl sm:text-3xl">{t('section118.title')}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t('section118.body')}</p>
          <Link href="/blog/section-118-permission-himachal-land-buyers" className="mt-4 inline-flex min-h-10 items-center font-semibold text-primary underline underline-offset-4">
            {locale === 'hi' ? 'धारा 118 की विस्तृत मार्गदर्शिका पढ़ें' : 'Read the detailed Section 118 guide'}
          </Link>
        </div>
      </section>

      <section className="border-t bg-muted/30">
        <div className="container max-w-4xl py-14 sm:py-16">
          <h2 className="text-2xl sm:text-3xl">{t('checklistTitle')}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t('checklistBody')}</p>
          <Link href="/blog/7-documents-before-buying-land" className="mt-5 inline-flex min-h-10 items-center font-semibold text-primary underline underline-offset-4">
            {locale === 'hi' ? 'भूमि खरीद से पहले दस्तावेज़ों की सूची पढ़ें' : 'Read the land-purchase document checklist'}
          </Link>
        </div>
      </section>
    </>
  );
}
