import { Mail, TriangleAlert } from 'lucide-react';
import Image from 'next/image';
import { getLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Logo } from './Logo';
import { SITE } from '@/lib/site';
import { getLocalizedLandingPage } from '@/lib/seo/landing-pages';

const LEGAL_LINKS = [
  { href: '/disclaimer', key: 'disclaimer' },
  { href: '/privacy', key: 'privacy' },
  { href: '/terms', key: 'terms' },
] as const;

const linkClass = 'inline-flex min-h-12 items-center text-muted-foreground hover:text-primary hover:underline';

export async function Footer() {
  const [t, nav, locale] = await Promise.all([
    getTranslations('Footer'),
    getTranslations('Navigation'),
    getLocale(),
  ]);
  const year = new Date().getFullYear();
  const landingSlugs = [
    'himachal-bhunaksha-khasra-map',
    'himachal-mutation-intkal-status',
    'documents-before-buying-land-himachal',
    'section-118-land-purchase-himachal',
  ];
  const landingPages = landingSlugs
    .map((slug) => getLocalizedLandingPage(slug, locale))
    .filter((page): page is NonNullable<typeof page> => Boolean(page));

  return (
    <footer className="mt-12 border-t border-[#2a102d]/10 bg-[#f1f0ec] pb-[calc(5.25rem+env(safe-area-inset-bottom))] lg:pb-20">
      <div className="container py-12 sm:py-14">
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr] lg:gap-x-12">
          <div className="max-w-sm space-y-4 sm:col-span-2 lg:col-span-1">
            <Logo />
            <p className="text-sm text-muted-foreground">{t('tagline')}</p>
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#2f665b]"><span className="size-1.5 rounded-full bg-[#2f665b]" aria-hidden="true" />{t('independentEcho')}</p>
          </div>

          <nav aria-label={t('company')}>
            <h2 className="font-sans text-sm font-bold tracking-wide text-[#2a102d]">{t('company')}</h2>
            <ul className="mt-3 space-y-0.5 text-base">
              <li>
                <Link href="/about" className={linkClass}>
                  {nav('about')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className={linkClass}>
                  {nav('contact')}
                </Link>
              </li>
              <li>
                <a href={`mailto:${SITE.contactEmail}`} className={linkClass}>
                  <Mail className="mr-2 size-4" aria-hidden="true" />
                  {SITE.contactEmail}
                </a>
              </li>
              {SITE.bloggerUrl && (
                <li>
                  <a href={SITE.bloggerUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    <Image src="/images/blogger-logo.webp" alt="" width={16} height={16} className="mr-2 size-4 rounded-[3px]" />
                    Blogger
                  </a>
                </li>
              )}
            </ul>
          </nav>

          <nav aria-label={locale === 'hi' ? 'लोकप्रिय खोज' : 'Popular searches'}>
            <h2 className="font-sans text-sm font-semibold tracking-normal">
              {locale === 'hi' ? 'लोकप्रिय खोज' : 'Popular searches'}
            </h2>
            <ul className="mt-3 text-base">
              <li><Link href="/search" className={linkClass}>{t('findJamabandi')}</Link></li>
              {landingPages.map((page) => (
                <li key={page.slug}>
                  <Link href={`/land-records/${page.slug}`} className={linkClass}>
                    {page.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t('legal')}>
            <h2 className="font-sans text-sm font-semibold tracking-normal">{t('legal')}</h2>
            <ul className="mt-3 text-base">
              {LEGAL_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {nav(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Short legal notice on every page; the banner above the header and /disclaimer carry the rest. */}
        <p
          role="note"
          className="mt-12 flex items-start gap-3 rounded-xl border border-notice-border border-l-4 border-l-[#bd8422] bg-notice p-4 text-sm leading-relaxed text-notice-foreground shadow-sm sm:mt-14 sm:p-5"
        >
          <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>
            {t('disclaimerShort')}{' '}
            <Link href="/disclaimer" className="whitespace-nowrap font-semibold underline underline-offset-2">
              {t('readDisclaimer')}
            </Link>
          </span>
        </p>

        <div className="mt-8 flex flex-col gap-2 border-t border-[#2a102d]/10 pt-6 text-xs leading-relaxed text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:text-sm">
          <p>{t('copyright', { year })}</p>
          <p>{t('independentNote')}</p>
        </div>
      </div>
    </footer>
  );
}
