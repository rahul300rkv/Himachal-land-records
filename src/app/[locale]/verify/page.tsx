import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { VerificationWorkspace } from '@/components/verification/VerificationWorkspace';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { RelatedTools } from '@/components/seo/RelatedTools';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';
import { PageIntro } from '@/components/layout/PageIntro';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: 'Verification' });
  return pageMetadata({ locale, path: '/verify', title: t('title'), description: t('intro'), noindex: true });
}

export default async function VerifyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations('Verification');
  const summarySteps = t('summaryBody').split(';').map((step) => step.trim()).filter(Boolean);
  return (
    <article className="container max-w-6xl py-8 sm:py-12">
      <Breadcrumbs current="verify" className="mb-6" />
      <PageIntro
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('intro')}
        titleClassName="text-3xl sm:text-5xl"
      />
      <div className="mt-10"><VerificationWorkspace /></div>

      <section className="mt-14 border-t border-border pt-10" aria-labelledby="verification-why-title">
        <h2 id="verification-why-title" className="text-2xl sm:text-3xl">{t('whyTitle')}</h2>
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          <article className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-lg font-semibold">{locale === 'hi' ? 'स्वामित्व और हिस्से' : 'Ownership and shares'}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t('whyOwnership')}</p>
          </article>
          <article className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-lg font-semibold">{locale === 'hi' ? 'इंतकाल का इतिहास' : 'Mutation history'}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t('whyMutation')}</p>
          </article>
          <article className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-lg font-semibold">{locale === 'hi' ? 'न्यायालय के मामले' : 'Court records'}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t('whyCourt')}</p>
          </article>
        </div>
      </section>

      <section className="mt-12 rounded-xl border border-border bg-card p-5 sm:p-7" aria-labelledby="verification-evidence-title">
        <h2 id="verification-evidence-title" className="text-2xl">{t('evidenceTitle')}</h2>
        <p className="mt-3 max-w-4xl leading-relaxed text-muted-foreground">{t('evidenceBody')}</p>
      </section>

      <section className="mt-12 rounded-xl border border-primary/20 bg-primary/5 p-5 sm:p-7" aria-labelledby="verification-summary-title">
        <h2 id="verification-summary-title" className="text-2xl">{t('summaryTitle')}</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-muted-foreground">
          {summarySteps.map((step, index) => <li key={index}>{step.replace(/[.]$/, '')}</li>)}
        </ul>
      </section>

      <RelatedTools current="verify" />
    </article>
  );
}
