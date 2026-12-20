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
    <article className="container max-w-3xl py-10 sm:py-14">
      <Breadcrumbs current="stampDuty" className="mb-6" />

      <header>
        <h1 className="text-4xl sm:text-5xl">{copy.title}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{copy.intro}</p>
      </header>

      <StampDutyCalculator copy={copy} locale={locale} />


      <section aria-labelledby="stamp-how" className="mt-10 border-t pt-8">
        <h2 id="stamp-how" className="text-2xl">{copy.howTitle}</h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-3">
          {copy.howSteps.map((step, index) => (
            <li key={step} className="rounded-xl border bg-card p-4">
              <span className="text-sm font-semibold text-primary">{String(index + 1).padStart(2, '0')}</span>
              <p className="mt-2 text-sm leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="stamp-rates" className="mt-10 border-t pt-8">
        <h2 id="stamp-rates" className="text-2xl">{copy.ratesTitle}</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">{copy.ratesIntro}</p>
        <div className="mt-4 overflow-x-auto rounded-xl border">
          <table className="w-full min-w-[440px] text-left text-sm">
            <thead className="bg-muted/60"><tr><th className="px-4 py-3">{copy.categoryHead}</th><th className="px-4 py-3">{copy.thresholdHead}</th><th className="px-4 py-3">{copy.rateHead}</th></tr></thead>
            <tbody>{copy.rateRows.map((row) => <tr key={row.category} className="border-t"><td className="px-4 py-3">{row.category}</td><td className="px-4 py-3">{row.threshold}</td><td className="px-4 py-3 font-medium">{row.rate}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{copy.rateNote}</p>
      </section>

      <section aria-labelledby="stamp-examples" className="mt-10 border-t pt-8">
        <h2 id="stamp-examples" className="text-2xl">{copy.examplesTitle}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {copy.examples.map((example) => (
            <div key={example.title} className="rounded-xl border bg-card p-4">
              <h3 className="font-semibold">{example.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{example.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="stamp-section118" className="mt-10 rounded-xl border bg-muted/30 p-5">
        <h2 id="stamp-section118" className="text-xl">{copy.section118Title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{copy.section118Text}</p>
      </section>

      <section aria-labelledby="stamp-overview" className="mt-10 rounded-2xl border bg-card p-5 sm:p-7">
        <div className="max-w-2xl">
          <h2 id="stamp-overview" className="text-2xl font-semibold tracking-tight">{copy.overview}</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">{copy.overviewLead}</p>
        </div>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {copy.overviewPoints.map((point, index) => (
            <li key={point.title} className="flex gap-3 rounded-xl border bg-background p-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
            <a
              href="https://rajpatra.hp.gov.in/OPENFILE1.aspx?ID=52317+&amp;etype=NSPECIAL"
              className="group flex items-start gap-3 rounded-xl border p-4 transition-colors hover:bg-muted/50"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="mt-0.5 text-primary"><svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M8 13h8M8 17h8" /></svg></span>
              <span className="min-w-0">
                <span className="block text-sm font-medium leading-snug group-hover:underline">{copy.source}</span>
                <span className="mt-1 block text-xs text-muted-foreground">{locale === 'hi' ? 'स्टाम्प शुल्क की अनुसूची' : 'Stamp duty schedule'}</span>
              </span>
            </a>
            <a
              href="https://rajpatrahimachal.nic.in/OPENFILE1.aspx?ID=219%2FGAZETTE%2F2012-27%2F01%2F2012&amp;etype=SPECIAL"
              className="group flex items-start gap-3 rounded-xl border p-4 transition-colors hover:bg-muted/50"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="mt-0.5 text-primary"><svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 4h16v16H4z" /><path d="M8 8h8M8 12h8M8 16h5" /></svg></span>
              <span className="min-w-0">
                <span className="block text-sm font-medium leading-snug group-hover:underline">{copy.registrationSource}</span>
                <span className="mt-1 block text-xs text-muted-foreground">{locale === 'hi' ? 'पंजीकरण शुल्क की अनुसूची' : 'Registration fee schedule'}</span>
              </span>
            </a>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{copy.reviewed}</p>
        </div>
      </section>

      <section aria-labelledby="stamp-faq" className="mt-10 border-t pt-8">
        <h2 id="stamp-faq" className="text-2xl">{copy.faqTitle}</h2>
        <dl className="mt-5 space-y-2">
          {copy.faq.map(([question, answer]) => (
            <details key={question} className="group rounded-xl border border-border bg-card">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium">
                <span>{question}</span>
                <svg
                  className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
                    clipRule="evenodd"
                  />
                </svg>
              </summary>
              <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{answer}</p>
            </details>
          ))}
        </dl>
      </section>

      <RelatedTools current="stampDuty" />
    </article>
  );
}