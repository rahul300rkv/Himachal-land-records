import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getLandingPage, LANDING_PAGES } from '@/lib/seo/landing-pages';
import { absoluteUrl } from '@/lib/utils';
import { pageMetadata } from '@/lib/seo';
import { setRequestLocale } from 'next-intl/server';
import { routing, type Locale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => LANDING_PAGES.map(({ slug }) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const page = getLandingPage(slug);
  if (!page) return {};
  return pageMetadata({ locale, path: `/land-records/${slug}`, title: page.title, description: page.description });
}

export default async function BottomFunnelPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale as Locale);
  const page = getLandingPage(slug);
  if (!page) notFound();

  const url = absoluteUrl(`/${locale}/land-records/${page.slug}`);
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'HimLand Check', item: absoluteUrl(`/${locale}`) },
      { '@type': 'ListItem', position: 2, name: 'Land-record tools', item: absoluteUrl(`/${locale}/tools`) },
      { '@type': 'ListItem', position: 3, name: page.h1, item: url },
    ],
  };
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <article className="container max-w-5xl py-8 sm:py-12">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground">
        <Link href={`/${locale}`}>Home</Link><span className="mx-2">/</span>
        <Link href={`/${locale}/tools`}>Land-record tools</Link><span className="mx-2">/</span>
        <span>{page.h1}</span>
      </nav>

      <header className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-leaf">Himachal land records</p>
        <h1 className="mt-3 text-4xl leading-tight sm:text-5xl">{page.h1}</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{page.answer}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href={`/${locale}${page.cta.href}`} className="rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground shadow-sm transition hover:opacity-90">
            {page.cta.label} →
          </Link>
          {page.related.slice(0, 1).map((link) => (
            <Link key={link.href} href={`/${locale}${link.href}`} className="rounded-full border border-border bg-card px-5 py-3 font-semibold transition hover:bg-muted">
              {link.label}
            </Link>
          ))}
        </div>
      </header>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-2xl border border-border bg-card p-6 sm:p-8" aria-labelledby="steps">
          <h2 id="steps" className="text-2xl sm:text-3xl">How to use this check</h2>
          <ol className="mt-5 list-decimal space-y-4 pl-5 text-muted-foreground">
            {page.steps.map((step) => <li key={step} className="pl-1 leading-relaxed">{step}</li>)}
          </ol>
        </section>
        <section className="rounded-2xl border border-amber-300/70 bg-amber-50/70 p-6 dark:border-amber-400/30 dark:bg-amber-950/20 sm:p-8" aria-labelledby="checks">
          <h2 id="checks" className="text-2xl sm:text-3xl">What to verify</h2>
          <ul className="mt-5 space-y-3 text-muted-foreground">
            {page.checks.map((check) => <li key={check} className="flex gap-3 leading-relaxed"><span className="text-primary">✓</span><span>{check}</span></li>)}
          </ul>
        </section>
      </div>

      <section className="mt-12 max-w-3xl" aria-labelledby="for-who">
        <h2 id="for-who" className="text-2xl sm:text-3xl">Who this is for</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">{page.audience}</p>
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="faq">
        <h2 id="faq" className="text-2xl sm:text-3xl">Frequently asked questions</h2>
        <div className="mt-5 divide-y divide-border rounded-2xl border border-border bg-card">
          {page.faq.map((item) => (
            <details key={item.question} className="px-5 py-1">
              <summary className="cursor-pointer py-4 font-semibold">{item.question}</summary>
              <p className="pb-4 leading-relaxed text-muted-foreground">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-2xl border border-border bg-card p-6 sm:p-8" aria-labelledby="related">
        <h2 id="related" className="text-2xl">Continue your verification</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {page.related.map((link) => (
            <Link key={link.href} href={`/${locale}${link.href}`} className="rounded-xl border border-border px-4 py-4 font-semibold transition hover:border-primary hover:bg-muted">
              {link.label} <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>

      <p className="mt-8 text-sm leading-relaxed text-muted-foreground">HimLand Check is an independent reference tool. Online results are not certified records, title opinions or proof of ownership. Verify important facts with the official portal, Patwari, Tehsil office and a qualified advocate before acting.</p>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
    </article>
  );
}
