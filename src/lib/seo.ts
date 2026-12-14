import type { Metadata } from 'next';
import { routing } from '@/i18n/routing';
import { absoluteUrl } from '@/lib/utils';

type PageMetadataInput = {
  locale: string;
  /** Path without the locale, e.g. "/about". Use "" for the home page. */
  path: string;
  title: string;
  description: string;
  /** Keep private or personal-data pages out of search engines. */
  noindex?: boolean;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
};

/**
 * Metadata shared by every page: title, description, canonical URL, hreflang alternates,
 * Open Graph. (`metadataBase` is set once in the locale layout.)
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  noindex,
  type = 'website',
  publishedTime,
  modifiedTime,
}: PageMetadataInput): Metadata {
  // Normalize inputs before building URLs so every locale emits its own canonical,
  // even if a caller accidentally supplies an already-localized path.
  const safeLocale = routing.locales.includes(locale as (typeof routing.locales)[number])
    ? locale
    : routing.defaultLocale;
  const normalizedPath = (path === '/' ? '' : path.replace(/\/+$/, ''))
    .replace(/^\/(?:en|hi)(?=\/|$)/, '');
  const url = absoluteUrl(`/${safeLocale}${normalizedPath}`);
  const languages = Object.fromEntries(
    routing.locales.map((language) => [language, absoluteUrl(`/${language}${normalizedPath}`)]),
  );
  const image = absoluteUrl('/images/himachal-concept-hero.webp');
  return {
    title,
    description,
    authors: [{ name: 'HimLand Check' }],
    creator: 'HimLand Check',
    publisher: 'HimLand Check',
    formatDetection: { telephone: false },
    alternates: {
      canonical: url,
      languages: { ...languages, 'x-default': absoluteUrl(`/${routing.defaultLocale}${normalizedPath}`) },
    },
    openGraph: {
      type,
      title,
      description,
      url,
      locale: safeLocale === 'hi' ? 'hi_IN' : 'en_IN',
      alternateLocale: safeLocale === 'hi' ? ['en_IN'] : ['hi_IN'],
      images: [{ url: image, width: 1600, height: 900, alt: title }],
      ...(type === 'article' ? { publishedTime, modifiedTime, authors: ['HimLand Check'] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
    robots: noindex ? { index: false, follow: false } : {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    },
  };
}
