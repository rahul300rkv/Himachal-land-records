import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CircleRateLookup } from '@/components/tools/CircleRateLookup';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';
import { meghDistricts } from '@/lib/megh-circle-rates';
import { districtLabel } from '@/lib/data/districts';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { RelatedTools } from '@/components/seo/RelatedTools';
import { PageIntro } from '@/components/layout/PageIntro';
import { MapPinned, Route, Ruler, ArrowDownRight, MapPin, Layers3, CalendarCheck } from 'lucide-react';

const topics = ['meaning', 'update', 'market', 'below', 'stampDuty', 'terminology', 'variation', 'building', 'missing', 'lookup', 'unit'] as const;
const lookupKeys = ['district', 'office', 'choose', 'submit', 'loading', 'failed', 'empty', 'file', 'uploaded', 'download'] as const;
type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'CircleRateTool' });
  return pageMetadata({ locale, path: '/circle-rate', title: t('metaTitle'), description: t('metaDescription') });
}

export default async function CircleRatePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('CircleRateTool');

  return (
    <article className="container max-w-6xl py-6 sm:py-10">
      <Breadcrumbs current="circleRate" className="mb-3" />
      <PageIntro
        title={t('title')}
        description={t('intro')}
        className="max-w-4xl"
        titleClassName="text-3xl sm:text-5xl"
        descriptionClassName="mt-3 text-base leading-relaxed sm:text-lg"
      />

      <section aria-label={t('lookup')} className="mt-6 grid items-start gap-5 lg:grid-cols-12 lg:gap-6">
        <article aria-labelledby="circle-rate-lookup" className="min-w-0 overflow-hidden rounded-2xl border border-primary/20 bg-card p-4 shadow-[0_18px_52px_hsl(var(--shadow-color)/0.10)] sm:rounded-3xl sm:p-7 lg:col-span-7">
          <div className="mb-4 flex items-center gap-2.5">
            <span aria-hidden="true" className="h-1 w-10 rounded-full bg-leaf" />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">{t('lookupEyebrow')}</span>
          </div>
          <h2 id="circle-rate-lookup" className="text-xl font-serif sm:text-2xl">{t('lookup')}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">{t.rich('lookupHelp', { strong: (chunks) => <strong className="font-semibold text-foreground">{chunks}</strong> })}</p>

          <ol className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-border bg-muted/45 p-2.5 sm:gap-3 sm:p-3">
            {(['district', 'sro', 'pdf'] as const).map((step, index) => (
              <li key={step} className="flex min-w-0 items-center gap-2">
                <span className={`grid size-6 shrink-0 place-items-center rounded-full text-xs font-semibold ${index === 0 ? 'bg-primary text-primary-foreground' : 'bg-background text-foreground'}`}>{index + 1}</span>
                <span className="text-xs font-semibold leading-tight text-foreground sm:text-sm">{t(`steps.${step}`)}</span>
              </li>
            ))}
          </ol>

          <CircleRateLookup
            districts={meghDistricts.map(([id, name]) => [id, districtLabel(name === 'Lahaul-Spiti' ? 'Lahaul and Spiti' : name, locale)])}
            copy={Object.fromEntries(lookupKeys.map((key) => [key, t(`form.${key}`)])) as Record<(typeof lookupKeys)[number], string>}
          />
          <p className="mt-4 flex items-start gap-2 border-t border-border/80 pt-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            <CalendarCheck className="mt-0.5 size-4 shrink-0 text-leaf" aria-hidden="true" />
            <span>{t('lookupNote')}</span>
          </p>
        </article>

        <figure className="min-w-0 overflow-hidden rounded-2xl border border-border bg-card shadow-[0_12px_36px_hsl(var(--shadow-color)/0.07)] sm:rounded-3xl lg:col-span-5">
          <figcaption className="flex flex-col gap-2 border-b border-border bg-muted/35 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">{t('sample.eyebrow')}</span>
              <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">{t('sample.badge')}</span>
            </div>
            <span className="text-xl font-serif font-semibold">{t('sample.title')}</span>
            <span className="text-sm leading-relaxed text-muted-foreground">{t('sample.caption')}</span>
          </figcaption>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://mp-sample-docs.s3.ap-south-1.amazonaws.com/hp/hp-circle-rate-sample-document.jpg"
            alt={t('sample.alt')}
            loading="lazy"
            decoding="async"
            className="mx-auto block h-auto max-h-[31rem] w-full bg-background object-contain p-2 sm:p-3"
          />
        </figure>
      </section>

      <section aria-labelledby="circle-rate-overview" className="mx-auto mt-12 max-w-5xl border-y border-border/70 py-7 sm:mt-14 sm:py-9">
        <div className="grid gap-7 lg:grid-cols-5 lg:gap-10">
          <div className="lg:col-span-2">
            <h2 id="circle-rate-overview" className="text-2xl font-serif sm:text-3xl">{t('overview')}</h2>
            <div className="mt-3 space-y-3 leading-relaxed text-muted-foreground">
              <p>{t.rich('overviewBody1', { strong: (chunks) => <strong className="font-semibold text-foreground">{chunks}</strong> })}</p>
              <p>{t.rich('overviewBody2', { strong: (chunks) => <strong className="font-semibold text-foreground">{chunks}</strong> })}</p>
              <p>{t.rich('overviewBody3', { strong: (chunks) => <strong className="font-semibold text-foreground">{chunks}</strong> })}</p>
            </div>
            <Link href="/stamp-duty-calculator" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
              {t('stampDuty')}
            </Link>
          </div>
          <div className="lg:col-span-3">
            <h2 className="text-xl font-serif sm:text-2xl">{t('readTitle')}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {([
                ['location', MapPin, 'readLocation'],
                ['category', Layers3, 'readCategory'],
                ['unit', Ruler, 'readUnit'],
                ['period', CalendarCheck, 'readPeriod'],
              ] as const).map(([key, Icon, copyKey]) => (
                <div key={key} className="flex h-full gap-3 rounded-xl border border-border bg-card p-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><Icon className="size-4" aria-hidden="true" /></span>
                  <p className="text-sm leading-relaxed text-muted-foreground">{t(copyKey)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="circle-rate-context" className="mx-auto mt-12 max-w-4xl">
        <h2 id="circle-rate-context" className="text-2xl font-serif sm:text-3xl">{t('contextTitle')}</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">{t('contextBody')}</p>
        <h3 className="mt-6 text-xl font-semibold">{t('categoryTitle')}</h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">{t('categoryBody')}</p>
        <h3 className="mt-6 text-xl font-semibold">{t('verificationTitle')}</h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">{t('verificationBody')}</p>
        <a href="https://ngdrshp.gov.in/NGDRS_HP_LIVE/" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-12 items-center font-medium text-primary underline">{t('officialPortal')}</a>
      </section>

      <section aria-labelledby="circle-rate-categories" className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-2xl border border-primary/15 bg-card shadow-[0_14px_40px_hsl(var(--shadow-color)/0.07)]">
        <div className="border-b bg-muted/35 px-5 py-5 sm:px-7">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{t('classificationEyebrow')}</p>
          <h2 id="circle-rate-categories" className="mt-2 text-2xl font-serif sm:text-3xl">{t('classificationTitle')}</h2>
          <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">{t('classificationIntro')}</p>
        </div>
        <div className="grid gap-px bg-border sm:grid-cols-3">
          {(['estate', 'road', 'unit'] as const).map((item) => (
            <div key={item} className="bg-card p-5 sm:p-6">
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                {item === 'estate' ? <MapPinned className="size-5" aria-hidden="true" /> : item === 'road' ? <Route className="size-5" aria-hidden="true" /> : <Ruler className="size-5" aria-hidden="true" />}
              </span>
              <h3 className="mt-4 text-base font-semibold">{t(`classificationCards.${item}.title`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(`classificationCards.${item}.body`)}</p>
            </div>
          ))}
        </div>
        <div className="border-t border-primary/15 bg-primary/[0.045] px-5 py-4 sm:px-7">
          <h3 className="text-sm font-semibold">{t('sameVillageTitle')}</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t('sameVillageBody')}</p>
        </div>
      </section>

      <section aria-labelledby="circle-rate-faq" className="mx-auto mt-12 max-w-4xl border-t border-border/70 pt-8 sm:pt-10">
        <h2 id="circle-rate-faq" className="text-2xl font-serif sm:text-3xl">{t('faq')}</h2>
        <div className="mt-5 divide-y divide-border/80 border-y border-border/80">
          {topics.map((topic, index) => (
            <details key={topic} className="group py-1 transition-colors open:bg-muted/25" open={index === 0}>
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-3 py-4 text-[0.98rem] font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
                <span>{t(`questions.${topic}.q`)}</span>
                <ArrowDownRight className="size-4 shrink-0 text-primary transition-transform group-open:rotate-90" aria-hidden="true" />
              </summary>
              <p className="max-w-3xl px-3 pb-5 pr-8 text-sm leading-relaxed text-muted-foreground sm:text-base">{t(`questions.${topic}.a`)}</p>
            </details>
          ))}
        </div>
      </section>

      <RelatedTools current="circleRate" />
    </article>
  );
}
