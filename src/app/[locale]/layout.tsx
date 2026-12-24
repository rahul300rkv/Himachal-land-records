import type { Metadata, Viewport } from 'next';
import { Hind, Noto_Serif, Noto_Serif_Devanagari } from 'next/font/google';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import Script from 'next/script';
import { JsonLd } from '@/components/seo/JsonLd';
import { Footer } from '@/components/layout/Footer';
import { ConsentBanner } from '@/components/layout/ConsentBanner';
import { DesktopMagnificationDock } from '@/components/layout/DesktopMagnificationDock';
import { MobileQuickDock } from '@/components/layout/MobileQuickDock';
import { Header } from '@/components/layout/Header';
import { routing, type Locale } from '@/i18n/routing';
import { SITE } from '@/lib/site';
import { absoluteUrl } from '@/lib/utils';
import { AuthSessionHandler } from '@/components/auth/AuthSessionHandler';
import '../globals.css';

// Hind: one family that covers both Latin and Devanagari for body/UI text.
const hind = Hind({
  subsets: ['latin', 'devanagari'],
  // Keep only weights used by the public UI; fewer font files improve mobile LCP.
  weight: ['400', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

// Noto Serif for headings: Latin glyphs from Noto Serif, Hindi from Noto Serif Devanagari.
const serifLatin = Noto_Serif({
  subsets: ['latin'],
  variable: '--font-serif-latin',
  display: 'swap',
});
const serifDeva = Noto_Serif_Devanagari({
  subsets: ['devanagari'],
  variable: '--font-serif-deva',
  display: 'swap',
  // Hindi headings are uncommon on the default English route; avoid blocking its LCP.
  preload: false,
});

// Only these message namespaces are sent to the browser (for Client Components). Long legal
// text, PDF strings and the like stay on the server, which keeps every page lighter.
const CLIENT_NAMESPACES = [
  'Metadata',
  'Navigation',
  'Common',
  'Home',
  'Search',
  'LandTypes',
  'Units',
  'Converter',
  'Record',
  'Marketplace',
  'MutationTypes',
  'MutationStatus',
  'ListingStatus',
  'Auth',
  'Dashboard',
  'SaveSearch',
  'Errors',
  'NotFound',
  'NakalCheck',
  'Verification',
  'MapExplorer',
] as const;

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  minimumScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)',  color: '#2a102d' },
  ],
};

const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim() || 'ca-pub-3532554351654388';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: 'Metadata' });

  const googleVerification =
    process.env.GOOGLE_SITE_VERIFICATION ?? 'RBbljzCIw3mPRaMp6kDl03gswB9HqiyYYwUSdhC8cEA';
  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? 'https://himachal-land-records.vercel.app',
    ),
    title: { default: t('title'), template: `%s | ${t('siteName')}` },
    description: t('description'),
    applicationName: t('siteName'),
    category: 'real estate',
    authors: [{ name: 'HimLand Check' }],
    creator: 'HimLand Check',
    publisher: 'HimLand Check',
    formatDetection: { telephone: false },
    manifest: '/manifest.webmanifest',
    ...(googleVerification ? { verification: { google: googleVerification } } : {}),
    other: { 'google-adsense-account': ADSENSE_CLIENT },
    openGraph: {
      type: 'website',
      siteName: t('siteName'),
      title: t('title'),
      description: t('description'),
      locale: locale === 'hi' ? 'hi_IN' : 'en_IN',
      images: [{ url: '/images/himachal-concept-hero.webp', width: 1600, height: 900, alt: t('title') }],
    },
    twitter: { card: 'summary_large_image', title: t('title'), description: t('description'), images: ['/images/himachal-concept-hero.webp'] },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Enables static rendering for next-intl in Server Components.
  setRequestLocale(locale);

  const allMessages = await getMessages();
  const messages = Object.fromEntries(
    CLIENT_NAMESPACES.filter((ns) => ns in allMessages).map((ns) => [ns, allMessages[ns as keyof typeof allMessages]]),
  );
  const t = await getTranslations('Common');
  const metadata = await getTranslations({ locale: locale as Locale, namespace: 'Metadata' });
  const homeUrl = absoluteUrl(`/${locale}`);
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${absoluteUrl('/')}#organization`,
      name: SITE.name,
      url: absoluteUrl('/'),
      logo: absoluteUrl('/icon.svg'),
      description: metadata('description'),
      areaServed: { '@type': 'AdministrativeArea', name: 'Himachal Pradesh, India' },
      knowsAbout: ['Himachal Pradesh land records', 'Jamabandi', 'BhuNaksha', 'khasra verification', 'mutation and intkal', 'land purchase due diligence'],
      contactPoint: { '@type': 'ContactPoint', email: SITE.contactEmail, contactType: 'customer support', availableLanguage: ['English', 'Hindi'] },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${absoluteUrl('/')}#website`,
      name: SITE.name,
      url: homeUrl,
      inLanguage: locale === 'hi' ? 'hi-IN' : 'en-IN',
      description: metadata('description'),
      publisher: { '@id': `${absoluteUrl('/')}#organization` },
    },
  ];

  return (
    <html
      lang={locale}
      className={`${hind.variable} ${serifLatin.variable} ${serifDeva.variable}`}
      suppressHydrationWarning
    >
      <head>
        <JsonLd data={structuredData} />
      </head>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PFF37C2L"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
            title="Google Tag Manager"
          />
        </noscript>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <AuthSessionHandler />
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
          >
            {t('skipToContent')}
          </a>

          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <DesktopMagnificationDock />
          <MobileQuickDock />
          <Footer />
          <ConsentBanner />
        </NextIntlClientProvider>
        <Script
          id="google-consent-and-gtm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;var s=null;try{s=window.localStorage.getItem('himland_consent_v1');}catch(e){}var v=s==='granted'?'granted':'denied';gtag('consent','default',{ad_storage:v,ad_user_data:v,ad_personalization:v,analytics_storage:v,wait_for_update:500});(function(w,d,t,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(t)[0],j=d.createElement(t),dl=l!=='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-PFF37C2L');`,
          }}
        />
        <Script
          id="google-adsense"
          async
          strategy="afterInteractive"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
        />
      </body>
    </html>
  );
}