import { Link } from '@/i18n/navigation';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PlotMapLookup } from '@/components/map/PlotMapLookup';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { RelatedTools } from '@/components/seo/RelatedTools';
import { JsonLd } from '@/components/seo/JsonLd';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };

const faqTopics = ['plotNumber', 'openReport', 'missingReport', 'ownership', 'boundary', 'subdivision', 'section118map'] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: 'MapExplorer' });
  return pageMetadata({ locale, path: '/map', title: t('title'), description: t('intro') });
}

export default async function MapPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations('MapExplorer');
  const faqItems = faqTopics.map((topic) => ({
    '@type': 'Question',
    name: t(`faq.${topic}.question`),
    acceptedAnswer: {
      '@type': 'Answer',
      text: t(`faq.${topic}.answer`),
    },
  }));
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems,
  };
  return (
    <article className="container max-w-6xl py-10 sm:py-14">
      <Breadcrumbs current="map" className="mb-6" />
      <header className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-leaf">{t('eyebrow')}</p>
        <h1 className="mt-3 font-sans text-4xl sm:text-5xl">{t('title')}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{t('intro')}</p>
      </header>
      <PlotMapLookup />
      <section aria-labelledby="map-overview" className="mt-10 max-w-3xl">
        <h2 id="map-overview" className="text-2xl sm:text-3xl">{t('overview.title')}</h2>
        <p className="mt-3 text-muted-foreground">{t('overview.body')}</p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>{t('overview.identify')}</li>
          <li>{t('overview.compare')}</li>
        </ul>
      </section>
      <section aria-labelledby="map-district-examples" className="mt-10 max-w-3xl border-t pt-6">
        <h2 id="map-district-examples" className="text-2xl sm:text-3xl">{locale === 'hi' ? 'कांगड़ा और हमीरपुर में खसरा नक्शा कैसे खोजें?' : 'How to find a Khasra map in Kangra or Hamirpur'}</h2>
        <ul className="mt-3 space-y-2 leading-relaxed text-muted-foreground">
          <li><strong>{locale === 'hi' ? 'कांगड़ा' : 'Kangra'}</strong>{' '}{locale === 'hi' ? 'अगर जमाबंदी में पालमपुर तहसील दर्ज है, तो कांगड़ा → पालमपुर → नकल में दर्ज राजस्व गाँव चुनें। फिर पूरा खसरा नंबर दर्ज करें, जैसे 128/2।' : 'If the Jamabandi lists Palampur tehsil, select Kangra → Palampur → the revenue village shown on the nakal. Enter the full Khasra number, including any subdivision such as 128/2.'}</li>
          <li><strong>{locale === 'hi' ? 'हमीरपुर' : 'Hamirpur'}</strong>{' '}{locale === 'hi' ? 'अगर नकल में नादौन तहसील लिखी है, तो हमीरपुर → नादौन → उसी राजस्व गाँव को चुनें। खसरा न दिखे तो पहले गाँव और पूरे खसरा नंबर की पुष्टि करें।' : 'If the nakal lists Nadaun tehsil, select Hamirpur → Nadaun → the same revenue village. If the parcel is missing, first check the village and the complete Khasra number.'}</li>
        </ul>
        <Link href="/search" className="mt-3 inline-flex min-h-10 items-center text-sm font-semibold text-primary underline underline-offset-4">{locale === 'hi' ? 'खसरा नंबर के लिए जमाबंदी खोजें' : 'Find the Khasra number in your Jamabandi'}</Link>
      </section>
      <section aria-labelledby="map-context" className="mt-10 max-w-3xl">
        <h2 id="map-context" className="text-2xl sm:text-3xl">{t('contextTitle')}</h2>
        <p className="mt-3 text-muted-foreground">{t('contextBody')}</p>
        <div className="mt-6 rounded-xl border border-border bg-card p-5 sm:p-6">
          <h3 className="text-xl">{t('tatima.title')}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t('tatima.body')}</p>
        </div>
      </section>
      <section aria-labelledby="map-faq" className="mt-10 max-w-3xl">
        <h2 id="map-faq" className="text-2xl sm:text-3xl">{t('faq.title')}</h2>
        <div className="mt-4 space-y-3">
          {faqTopics.map((topic) => (
            <details key={topic} className="rounded-xl border bg-card">
              <summary className="min-h-12 cursor-pointer px-4 py-3 font-medium">
                {t(`faq.${topic}.question`)}
              </summary>
              <p className="px-4 pb-4 text-muted-foreground">{t(`faq.${topic}.answer`)}</p>
            </details>
          ))}
        </div>
      </section>
      <figure className="mt-10 overflow-hidden rounded-2xl border bg-card">
        <figcaption className="border-b px-5 py-4 sm:px-7">
          <h2 className="text-2xl">{t('sample.title')}</h2>
        </figcaption>
        {/* Use the supplied image directly so its report is available at full resolution. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://mp-sample-docs.s3.ap-south-1.amazonaws.com/hp/hp-bhunaksha-sample-document.jpg"
          alt={t('sample.mapAlt')}
          loading="lazy"
          decoding="async"
          className="mx-auto block h-auto w-full max-w-3xl"
        />
      </figure>
      <p className="mt-5 rounded-xl border border-notice-border bg-notice px-4 py-3 text-sm text-notice-foreground">{t('notice')}</p>
      <RelatedTools current="map" />
      <JsonLd data={faqSchema} />
    </article>
  );
}
