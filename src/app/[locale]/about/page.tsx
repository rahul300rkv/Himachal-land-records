import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';
import { SITE, formatEditorialDate, formatLegalDate } from '@/lib/site';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: 'About' });
  return pageMetadata({ locale, path: '/about', title: t('title'), description: t('intro') });
}

const accessItems = [
  { key: 'search', href: '/search' },
  { key: 'check', href: '/check' },
  { key: 'map', href: '/map' },
  { key: 'tools', href: '/tools' },
] as const;

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations('About');
  const nav = await getTranslations('Navigation');

  return (
    <article className="container max-w-4xl py-10 sm:py-14">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">{t('eyebrow')}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{t('title')}</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {t('lastUpdated', { date: formatLegalDate(locale) })}
        </p>
        <p className="mt-6 text-lg leading-8 text-foreground/90 sm:text-xl">{t('intro')}</p>
      </header>

      <section aria-labelledby="about-access" className="mt-10">
        <h2 id="about-access" className="text-xl font-semibold">{t('quickAccess.title')}</h2>
        <p className="mt-2 max-w-3xl leading-7 text-muted-foreground">{t('quickAccess.intro')}</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {accessItems.map(({ key, href }) => (
            <Link
              key={key}
              href={href}
              className="group rounded-2xl border bg-card p-5 transition-colors hover:border-primary/50 hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="font-semibold text-foreground group-hover:text-primary">{t(`quickAccess.items.${key}.title`)}</span>
              <span className="mt-2 block text-sm leading-6 text-muted-foreground">{t(`quickAccess.items.${key}.body`)}</span>
              <span className="mt-3 inline-flex text-sm font-semibold text-primary">{t('quickAccess.open')} <span aria-hidden="true" className="ml-1">→</span></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12 border-t pt-8">
        <h2 className="text-2xl font-semibold">{t('whatWeDo.title')}</h2>
        <p className="mt-3 text-base leading-8 sm:text-lg">{t('whatWeDo.body')}</p>
      </section>

      <section className="mt-10 border-t pt-8">
        <h2 className="text-2xl font-semibold">{t('howItWorks.title')}</h2>
        <p className="mt-3 text-base leading-8 sm:text-lg">{t('howItWorks.body')}</p>
      </section>

      <section className="mt-10 border-t pt-8">
        <h2 className="text-2xl font-semibold">{t('recordTypes.title')}</h2>
        <p className="mt-3 text-base leading-8 sm:text-lg">{t('recordTypes.body')}</p>
      </section>

      <section className="mt-10 border-t pt-8">
        <h2 className="text-2xl font-semibold">{t('whenToUse.title')}</h2>
        <p className="mt-3 text-base leading-8 sm:text-lg">{t('whenToUse.body')}</p>
      </section>

      <section className="mt-10 rounded-2xl border border-primary/20 bg-primary/[0.035] p-6 sm:p-7">
        <h2 className="text-2xl font-semibold">{t('whatWeAreNot.title')}</h2>
        <p className="mt-3 text-base leading-8 sm:text-lg">{t('whatWeAreNot.body')}</p>
      </section>

      <section className="mt-10 border-t pt-8">
        <h2 className="text-2xl font-semibold">{t('limitations.title')}</h2>
        <p className="mt-3 text-base leading-8 sm:text-lg">{t('limitations.body')}</p>
      </section>

      <section className="mt-10 border-t pt-8">
        <h2 className="text-2xl font-semibold">{t('whoRuns.title')}</h2>
        <p className="mt-3 text-base leading-8 sm:text-lg">{t('whoRuns.body', { operator: SITE.operatorName, address: SITE.operatorAddress })}</p>
        <div className="mt-5 rounded-2xl border bg-card p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">{t('editorialProfile.label')}</p>
          <h3 className="mt-2 text-xl font-semibold">{t('editorialProfile.name')}</h3>
          <p className="mt-2 leading-7 text-muted-foreground">{t('editorialProfile.bio')}</p>
        </div>
      </section>

      <section className="mt-10 border-t pt-8">
        <h2 className="text-2xl font-semibold">{t('editorialStandards.title')}</h2>
        <p className="mt-3 text-base leading-8 sm:text-lg">{t('editorialStandards.body')}</p>
        <ul className="mt-4 list-disc space-y-3 pl-6 leading-7">
          <li>{t('editorialStandards.sources')}</li>
          <li>{t('editorialStandards.checking')}</li>
          <li>{t('editorialStandards.ai')}</li>
          <li>{t('editorialStandards.updates')}</li>
        </ul>
        <p className="mt-4 text-sm text-muted-foreground">{t('editorialStandards.reviewed', { date: formatEditorialDate(locale) })}</p>
      </section>

      <section className="mt-10 border-t pt-8">
        <h2 className="text-2xl font-semibold">{t('contact.title')}</h2>
        <p className="mt-3 text-base leading-8 sm:text-lg">{t('contact.body')}</p>
        <Link href="/contact" className="mt-4 inline-flex min-h-11 items-center rounded-full bg-primary px-5 font-semibold text-primary-foreground hover:bg-primary/90">
          {t('editorialStandards.correctionLink')}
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
