import Link from 'next/link';
import { setRequestLocale } from 'next-intl/server';
import { StampDutyCalculator } from '@/components/tools/StampDutyCalculator';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { RelatedTools } from '@/components/seo/RelatedTools';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';
import { getStampDutyCopy } from '@/lib/stamp-duty-copy';

type Props = { params: Promise<{ locale: string }> };
const path = '/stamp-duty-calculator';

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const copy = getStampDutyCopy(locale);
  return pageMetadata({ locale, path, title: copy.title, description: copy.intro });
}

export default async function StampDutyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const copy = getStampDutyCopy(locale);

  return (
    <article className="stamp-duty-page container max-w-6xl py-6 sm:py-10">
      <Breadcrumbs current="stampDuty" className="mb-5" />
      <header className="relative overflow-hidden rounded-3xl border border-border bg-card px-5 py-7 shadow-sm sm:px-8 sm:py-9 lg:px-10">
        <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-primary">
          <span className="h-0.5 w-7 rounded-full bg-secondary" aria-hidden="true" />
          <span>HimLand Check · {locale === 'hi' ? 'भूमि उपकरण' : 'Land tools'}</span>
        </div>
        <h1 className="max-w-4xl text-3xl font-bold leading-[1.12] tracking-tight text-foreground sm:text-4xl lg:text-[3.25rem]">{copy.title}</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">{copy.intro}</p>
      </header>

      <nav aria-label={locale === 'hi' ? 'इस पेज के अनुभाग' : 'On this page'} className="mt-5 rounded-2xl border border-border bg-muted/30 p-3 sm:p-4">
        <div className="mb-3 text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">{locale === 'hi' ? 'इस पेज पर' : 'On this page'}</div>
        <div className="flex flex-wrap gap-2 sm:gap-2.5">
          <a href="#calculator-workspace" className="inline-flex min-h-9 items-center rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold leading-tight text-foreground shadow-sm transition-colors hover:border-primary/35 hover:bg-primary/[0.06] hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:min-h-10 sm:px-4 sm:text-sm dark:bg-card">{copy.result}</a>
          <a href="#rate-schedule" className="inline-flex min-h-9 items-center rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold leading-tight text-foreground shadow-sm transition-colors hover:border-primary/35 hover:bg-primary/[0.06] hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:min-h-10 sm:px-4 sm:text-sm dark:bg-card">{copy.ratesTitle}</a>
          <a href="#worked-examples" className="inline-flex min-h-9 items-center rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold leading-tight text-foreground shadow-sm transition-colors hover:border-primary/35 hover:bg-primary/[0.06] hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:min-h-10 sm:px-4 sm:text-sm dark:bg-card">{copy.examplesTitle}</a>
          <a href="#stamp-faq" className="inline-flex min-h-9 items-center rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold leading-tight text-foreground shadow-sm transition-colors hover:border-primary/35 hover:bg-primary/[0.06] hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:min-h-10 sm:px-4 sm:text-sm dark:bg-card">{copy.faqTitle}</a>
        </div>
      </nav>

      <StampDutyCalculator copy={copy} locale={locale} />

      <section aria-labelledby="circle-rate-prompt" className="mt-7 scroll-mt-24 rounded-2xl border border-amber-300/50 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-950/20 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>
          </span>
          <div>
            <h2 id="circle-rate-prompt" className="text-lg font-semibold">{copy.circleRateTitle}</h2>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-muted-foreground">{copy.circleRateText}</p>
          </div>
        </div>
        <Link href={`/${locale}/circle-rate`} className="mt-4 inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:mt-0">
          {copy.circleRateLink}<span aria-hidden="true">→</span>
        </Link>
      </section>

      <section aria-labelledby="stamp-how" className="mt-14 scroll-mt-24 border-t border-border pt-9">
        <h2 id="stamp-how" className="text-2xl font-semibold tracking-tight">{copy.howTitle}</h2>
        <ol className="mt-5 grid gap-3 sm:grid-cols-3">
          {copy.howSteps.map((step, index) => (
            <li key={step} className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
              <span className="inline-flex size-9 items-center justify-center rounded-xl bg-primary/10 text-sm font-bold text-primary">{String(index + 1).padStart(2, '0')}</span>
              <p className="mt-2 text-sm leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="rate-schedule" aria-labelledby="stamp-rates" className="mt-14 scroll-mt-24 border-t border-border pt-9">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary-foreground">Schedule I-A · Act No. 17 of 2026</p>
          <h2 id="stamp-rates" className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{copy.ratesTitle}</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">{copy.ratesIntro}</p>
        </div>
        <div className="mt-6">
          <div className="grid gap-3 sm:grid-cols-3">
            {copy.rateRows.map((row) => (
              <article key={row.category} className="flex h-full flex-col rounded-2xl border border-primary/15 bg-primary/[0.025] p-4 shadow-sm">
                <span className="mb-3 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
                    <path d="M14 3v5h5M9 13h6M9 17h6" />
                  </svg>
                </span>
                <p className="text-2xl font-bold tracking-tight tabular-nums text-foreground">{row.rate.split(' ')[0]}</p>
                <h3 className="mt-2 font-semibold leading-snug">{row.category}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{row.threshold}</p>
              </article>
            ))}
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <article className="flex h-full flex-col rounded-2xl border border-amber-700/20 bg-amber-50/50 p-4 dark:border-amber-500/20 dark:bg-amber-950/10">
              <span className="mb-3 flex size-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6M8 10h.01M16 10h.01" />
                </svg>
              </span>
              <p className="text-2xl font-bold tracking-tight tabular-nums text-foreground">12%</p>
              <h3 className="mt-2 font-semibold">{copy.section118Title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{copy.section118Card}</p>
            </article>
            <article className="flex h-full flex-col rounded-2xl border border-emerald-700/20 bg-emerald-50/50 p-4 dark:border-emerald-500/20 dark:bg-emerald-950/10">
              <span className="mb-3 flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM20 8v6M23 11h-6" />
                </svg>
              </span>
              <p className="text-2xl font-bold tracking-tight tabular-nums text-foreground">0.1%</p>
              <h3 className="mt-2 font-semibold">{locale === 'hi' ? 'पात्र पारिवारिक उपहार' : 'Qualifying family gift'}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{copy.familyGiftCard}</p>
            </article>
          </div>
        </div>
        <aside aria-label={locale === 'hi' ? 'महत्वपूर्ण दर नियम' : 'Important rate rules'} className="mt-4 rounded-xl border border-sky-200/80 bg-sky-50/60 px-4 py-3 dark:border-sky-800/50 dark:bg-sky-950/20">
          <div className="flex items-center gap-2 text-sm font-semibold text-sky-950 dark:text-sky-100">
            <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 11v5M12 8h.01" />
            </svg>
            {locale === 'hi' ? 'महत्वपूर्ण दर नियम' : 'Important rate rules'}
          </div>
          <ul className="mt-2 grid gap-2 text-sm leading-relaxed text-sky-950/85 dark:text-sky-100/85 sm:grid-cols-2">
            <li>{copy.thresholdNote}</li>
            <li>{copy.linkedDeedNote}</li>
          </ul>
        </aside>
      </section>

      <section id="worked-examples" aria-labelledby="stamp-examples" className="mt-14 scroll-mt-24 border-t border-border pt-9">
        <h2 id="stamp-examples" className="text-2xl font-semibold tracking-tight">{copy.examplesTitle}</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {copy.examples.map((example, index) => {
            const tone = [
              'border-primary/20 bg-primary/[0.035] dark:border-primary-foreground/15 dark:bg-primary-foreground/[0.045]',
              'border-primary/20 bg-secondary/45 dark:border-primary-foreground/15 dark:bg-secondary/10',
              'border-emerald-700/20 bg-emerald-50/70 dark:border-emerald-500/25 dark:bg-emerald-950/25',
              'border-emerald-700/20 bg-emerald-50/45 dark:border-emerald-500/25 dark:bg-emerald-950/15'
            ][index % 4];
            const labelTone = [
              'bg-primary/10 text-primary dark:bg-primary-foreground/10 dark:text-primary-foreground',
              'bg-secondary text-secondary-foreground dark:bg-secondary/20 dark:text-foreground',
              'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/70 dark:text-emerald-100',
              'bg-emerald-100/75 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-100'
            ][index % 4];
            return (
              <article key={example.title} className={`rounded-2xl border p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6 ${tone}`}>
                <div className="mb-3">
                  <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold leading-tight ${labelTone}`}>{example.label}</span>
                </div>
                <h3 className="font-semibold leading-snug text-foreground">{example.title}</h3>
                <p className="mt-3 border-t border-current/10 pt-3 text-sm leading-relaxed text-muted-foreground">{example.detail}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="stamp-section118" className="mt-10 rounded-2xl border border-amber-700/20 bg-amber-50/60 p-5 sm:p-7 dark:border-amber-500/20 dark:bg-amber-950/15">
        <h2 id="stamp-section118" className="text-xl font-semibold">{copy.section118Title}</h2>
        <p className="mt-2 max-w-4xl text-sm leading-relaxed text-muted-foreground">{copy.section118Text}</p>
      </section>

      <section aria-labelledby="stamp-overview" className="mt-10 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-7">
        <div className="max-w-3xl">
          <h2 id="stamp-overview" className="text-2xl font-semibold tracking-tight">{copy.overview}</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">{copy.overviewLead}</p>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {copy.overviewPoints.map((point, index) => (
            <li key={point.title} className="flex gap-3 rounded-xl border bg-background p-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary" aria-hidden="true">
                <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {index === 0 && <><path d="M12 3 3 7l9 4 9-4-9-4Z" /><path d="M3 12l9 4 9-4M3 17l9 4 9-4" /></>}
                  {index === 1 && <><path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></>}
                  {index === 2 && <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 10h18M7 15h4" /></>}
                  {index === 3 && <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>}
                </svg>
              </span>
              <div className="min-w-0">
                <h3 className="font-semibold leading-snug">{point.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{point.detail}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-5 rounded-lg bg-muted/60 px-4 py-3 text-sm leading-relaxed text-muted-foreground">{copy.overviewNote}</p>
        <div className="mt-6 border-t pt-5">
          <h3 className="text-sm font-semibold">{locale === 'hi' ? 'आधिकारिक कानूनी संदर्भ' : 'Official legal references'}</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <a href="https://rajpatra.hp.gov.in/OPENFILE1.aspx?ID=52317+&etype=NSPECIAL#page=24" className="group flex min-h-24 items-start gap-3 rounded-2xl border border-border bg-background p-4 transition-colors hover:border-primary/40 hover:bg-muted/40" target="_blank" rel="noopener noreferrer">
              <span className="mt-0.5 text-primary" aria-hidden="true">▤</span>
              <span className="min-w-0">
                <span className="block text-sm font-medium leading-snug group-hover:underline">{copy.source}</span>
                <span className="mt-1 block text-xs text-muted-foreground">{locale === 'hi' ? 'स्टाम्प शुल्क की अनुसूची' : 'Stamp duty schedule'}</span>
              </span>
            </a>
            <a href="https://rajpatrahimachal.nic.in/OPENFILE1.aspx?ID=219%2FGAZETTE%2F2012-27%2F01%2F2012&etype=SPECIAL#page=2" className="group flex items-start gap-3 rounded-xl border p-4 transition-colors hover:bg-muted/50" target="_blank" rel="noopener noreferrer">
              <span className="mt-0.5 text-primary" aria-hidden="true">▤</span>
              <span className="min-w-0">
                <span className="block text-sm font-medium leading-snug group-hover:underline">{copy.registrationSource}</span>
                <span className="mt-1 block text-xs text-muted-foreground">{locale === 'hi' ? 'पंजीकरण शुल्क की अनुसूची' : 'Registration fee schedule'}</span>
              </span>
            </a>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{copy.reviewed}</p>
        </div>
      </section>

      <section id="stamp-faq" aria-labelledby="faq-heading" className="mt-14 scroll-mt-24 border-t border-border pt-9">
        <h2 id="faq-heading" className="text-2xl font-semibold tracking-tight">{copy.faqTitle}</h2>
        <dl className="mt-5 space-y-2">
          {copy.faq.map(([question, answer]) => (
            <details key={question} className="group rounded-xl border border-border bg-card">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium">
                <span>{question}</span>
                <svg className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                </svg>
              </summary>
              <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{answer}</p>
            </details>
          ))}
        </dl>
      </section>
      <div className="mt-12"><RelatedTools current="stampDuty" /></div>
    </article>
  );
}
