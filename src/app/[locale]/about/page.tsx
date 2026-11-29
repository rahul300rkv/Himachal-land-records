import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';
import { SITE, formatLegalDate } from '@/lib/site';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: 'About' });
  return pageMetadata({ locale, path: '/about', title: t('title'), description: t('intro') });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations('About');
  const nav = await getTranslations('Navigation');

  return (
    <article className="container max-w-3xl py-12 sm:py-16">
      <header>
        <h1 className="text-4xl sm:text-5xl">{t('title')}</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {t('lastUpdated', { date: formatLegalDate(locale) })}
        </p>
        <p className="mt-6 text-xl leading-relaxed">{t('intro')}</p>
      </header>

      <section className="mt-12 border-t pt-8">
        <h2 className="text-2xl">{t('whatWeDo.title')}</h2>
        <p className="mt-3 text-lg leading-relaxed">{t('whatWeDo.body')}</p>
      </section>

      <section className="mt-10 border-t pt-8">
        <h2 className="text-2xl">{t('howItWorks.title')}</h2>
        <p className="mt-3 text-lg leading-relaxed">{t('howItWorks.body')}</p>
      </section>

      <section className="mt-10 border-t pt-8">
        <h2 className="text-2xl">{t('recordTypes.title')}</h2>
        <p className="mt-3 text-lg leading-relaxed">{t('recordTypes.body')}</p>
      </section>

      <section className="mt-10 border-t pt-8">
        <h2 className="text-2xl">{t('whenToUse.title')}</h2>
        <p className="mt-3 text-lg leading-relaxed">{t('whenToUse.body')}</p>
      </section>

      <section className="mt-10 border-t pt-8">
        <h2 className="text-2xl">{t('whatWeAreNot.title')}</h2>
        <p className="mt-3 text-lg leading-relaxed">{t('whatWeAreNot.body')}</p>
      </section>

      <section className="mt-10 border-t pt-8">
        <h2 className="text-2xl">{t('limitations.title')}</h2>
        <p className="mt-3 text-lg leading-relaxed">{t('limitations.body')}</p>
      </section>

      <section className="mt-10 border-t pt-8">
        <h2 className="text-2xl">{t('whoRuns.title')}</h2>
        <p className="mt-3 text-lg leading-relaxed">{t('whoRuns.body', { company: SITE.companyName })}</p>
      </section>

      <section id="review-method" className="mt-10 scroll-mt-24 border-t pt-8">
        <h2 className="text-2xl">{locale === 'hi' ? 'स्रोत और जाँच की पद्धति' : 'Sources and review method'}</h2>
        <p className="mt-3 text-lg leading-relaxed">
          {locale === 'hi'
            ? 'HimLand Check सार्वजनिक हिमाचल भूमि-रिकॉर्ड workflows, उपलब्ध Jamabandi और BhuNaksha जानकारी तथा उपयोगकर्ता द्वारा दिए दस्तावेज़ों को व्यवस्थित करने में सहायता करता है। AI से निकली जानकारी को मूल PDF, प्रमाणित नकल, mutation register, registered deed और संबंधित राजस्व कार्यालय से मिलाना आवश्यक है।'
            : 'HimLand Check organises public Himachal land-record workflows, available Jamabandi and BhuNaksha information, and documents supplied by users. Information extracted with AI must be compared with the original PDF, certified nakal, mutation register, registered deed and the relevant revenue office.'}
        </p>
        <p className="mt-3 text-lg leading-relaxed">
          {locale === 'hi'
            ? 'स्थानीय संपर्क पता: नेहरू चौक, पालमपुर, तहसील पालमपुर, जिला कांगड़ा, हिमाचल प्रदेश — 176061। यह पता सेवा-संपर्क के लिए है; इसे सरकारी कार्यालय या प्रमाणित रिकॉर्ड जारी करने वाला केंद्र न मानें।'
            : 'Local service address: Nehru Chowk, Palampur, Tehsil Palampur, District Kangra, Himachal Pradesh — 176061. This is a service contact address; it is not a government office or a centre issuing certified records.'}
        </p>
      </section>

      <section className="mt-10 border-t pt-8">
        <h2 className="text-2xl">{t('contact.title')}</h2>
        <p className="mt-3 text-lg leading-relaxed">{t('contact.body')}</p>
      </section>

      <section id="editorial-corrections" className="mt-10 scroll-mt-24 border-t pt-8">
        <h2 className="text-2xl">{locale === 'hi' ? 'मार्गदर्शिकाओं में सुधार' : 'Editorial corrections'}</h2>
        <p className="mt-3 text-lg leading-relaxed">
          {locale === 'hi'
            ? 'गलती बताने के लिए पेज का लिंक, संबंधित अंश और उपलब्ध आधिकारिक संदर्भ भेजें। सुधार की पुष्टि के लिए मूल स्रोत देखे जाते हैं। सामग्री में महत्वपूर्ण बदलाव होने पर लेख की अद्यतन तारीख बदलती है।'
            : 'Send the page link, the relevant passage and any available official reference. Corrections are checked against the underlying source. A substantive change to a guide is reflected in its update date.'}
        </p>
        <Link href="/contact" className="mt-3 inline-flex min-h-10 items-center font-semibold text-primary underline">
          {locale === 'hi' ? 'सुधार भेजें' : 'Suggest a correction'}
        </Link>
      </section>

      <nav aria-label={t('related')} className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t pt-6 text-sm">
        <span className="font-semibold">{t('related')}:</span>
        <Link href="/disclaimer" className="text-primary hover:underline">{nav('disclaimer')}</Link>
        <Link href="/privacy" className="text-primary hover:underline">{nav('privacy')}</Link>
        <Link href="/terms" className="text-primary hover:underline">{nav('terms')}</Link>
      </nav>
    </article>
  );
}