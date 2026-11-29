import { VerificationSource } from '@/components/seo/VerificationSource';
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
      <VerificationSource locale={locale} tool="verify" />
      <RelatedTools current="verify" />
    </article>
  );
}
