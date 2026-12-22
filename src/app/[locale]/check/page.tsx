import { Link } from '@/i18n/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';
import { NakalChecker } from '@/components/nakal/NakalChecker';
import { DisclaimerPanel } from '@/components/layout/DisclaimerPanel';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { RelatedTools } from '@/components/seo/RelatedTools';
import { JsonLd } from '@/components/seo/JsonLd';
import { ArrowRight, Landmark, ShieldCheck, Upload, Users, History, Gavel, Building2, FileCheck2 } from 'lucide-react';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: 'NakalCheck' });
  return pageMetadata({ locale, path: '/check', title: t('metaTitle'), description: t('intro') });
}

export default async function CheckPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations('NakalCheck');
  const faqKeys = ['file', 'score', 'mortgage', 'cases', 'privacy'] as const;
  const faqStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqKeys.map((key) => ({
      '@type': 'Question',
      name: t(`guide.faq.${key}.q`),
      acceptedAnswer: { '@type': 'Answer', text: t(`guide.faq.${key}.a`) },
    })),
  };

  const pillars = [
    { icon: Users, title: locale === 'hi' ? 'मालिक और हिस्से' : 'Owners & shares', body: locale === 'hi' ? 'पढ़े जा सकने वाले सह-हिस्सेदारों के नाम और दर्ज हिस्से दिखाता है।' : 'Extracts co-sharer names and fractional shares for review against the original record.', tone: 'green' },
    { icon: History, title: locale === 'hi' ? 'इंतकाल प्रविष्टियाँ' : 'Mutation entries', body: locale === 'hi' ? 'टिप्पणियों में दर्ज इंतकाल नंबर और उनकी स्थिति को सामने लाता है।' : 'Highlights mutation numbers and readable status references in the remarks.', tone: 'ochre' },
    { icon: Gavel, title: locale === 'hi' ? 'मामले के संदर्भ' : 'Case references', body: locale === 'hi' ? 'PDF में छपे आदेश, अदालत के केस नंबर या राजस्व विवाद नोट दिखाता है।' : 'Surfaces orders, court case numbers or revenue dispute notes printed in the PDF.', tone: 'plum' },
    { icon: Building2, title: locale === 'hi' ? 'संभावित भार' : 'Possible charges', body: locale === 'hi' ? 'बैंक बंधक, KCC ऋण या भार संबंधी टिप्पणियों को चिह्नित करता है।' : 'Flags bank mortgages, KCC loans or encumbrance remarks that need clearance.', tone: 'red' },
  ];

  return (
    <main id="top" className="min-h-screen bg-[#F2F5F7] text-[#2B102D]">
      <section className="mx-auto max-w-6xl px-4 pb-7 pt-6 sm:px-6 lg:px-8">
        <Breadcrumbs current="nakal" />
        <JsonLd data={faqStructuredData} />
        <div className="mt-6 flex max-w-4xl flex-col gap-4">
          <div className="flex items-center gap-2">
            <span className="h-0.5 w-6 rounded-full bg-[#A67C2E]" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7D5808]">Jamabandi Checker</span>
          </div>
          <h1 className="font-serif text-[30px] font-semibold leading-[1.25] tracking-tight text-[#2B102D] sm:text-[40px] sm:leading-[1.2]">{t('title')}</h1>
          <p className="max-w-4xl text-base leading-[1.65] text-[#5A4D5B]">{t('intro')}</p>
        </div>
      </section>

      <section className="mx-auto flex max-w-6xl flex-col gap-4 px-4 pb-12 sm:px-6 lg:px-8">
        <NakalChecker />
        <div>
          <Link href="/search" className="inline-flex items-center gap-2 text-sm font-semibold text-[#2B102D] underline decoration-[#A67C2E] underline-offset-4 hover:text-[#7D5808]">
            {locale === 'hi' ? 'नकल PDF नहीं है? पहले जमाबंदी खोजें' : 'Need a Nakal PDF? Find your Jamabandi online'}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="border-y border-[#D8E0E6] bg-[#F7F6F2] py-12 sm:py-14">
        <div className="mx-auto flex max-w-6xl flex-col gap-7 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h2 className="font-serif text-2xl font-semibold leading-tight text-[#2B102D] sm:text-[28px]">{t('guide.title')}</h2>
            <p className="mt-3 text-[15px] leading-6 text-[#5A4D5B]">{t('guide.body')}</p>
          </div>
          <div className="rounded-2xl border border-[#D8E0E6] bg-white p-4 sm:p-6">
            <div className="grid items-center gap-4 border-b border-[#D8E0E6] pb-5 lg:grid-cols-12">
              <div className="flex items-center gap-4 rounded-xl border border-[#D8E0E6] bg-[#F8FAFB] p-4 lg:col-span-4">
                <div className="flex size-16 shrink-0 flex-col items-center justify-center rounded-full border-4 border-[#296A49] bg-[#E8F3ED] text-[#003921]">
                  <span className="font-serif text-xl font-semibold leading-none tabular-nums">82</span>
                  <span className="mt-1 text-[10px] font-semibold">/ 100</span>
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#7D5808]">Rule-based Score</span>
                  <p className="mt-0.5 text-sm font-semibold text-[#2B102D]">Preliminary Document Review</p>
                  <p className="text-xs text-[#5A4D5B]">Sample preview layout</p>
                </div>
              </div>
              <div className="grid gap-2 sm:grid-cols-3 lg:col-span-8">
                {[
                  ['Village & Hadbast', 'Mohal Ghuggar · 112'],
                  ['Khewat / Khatauni', '14 / 29'],
                  ['Jamabandi Year', '2020–2021'],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg border border-[#D8E0E6] bg-[#F8FAFB] px-3 py-3">
                    <p className="text-xs text-[#5A4D5B]">{label}</p>
                    <p className="mt-1 text-sm font-semibold text-[#2B102D]">{value}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-3 pt-5 sm:grid-cols-2 lg:grid-cols-4">
              {pillars.map(({ icon: Icon, title, body, tone }) => {
                const styles = tone === 'green' ? 'bg-[#E8F3ED] text-[#003921]' : tone === 'ochre' ? 'bg-[#FFEED9] text-[#422C00]' : tone === 'red' ? 'bg-[#FFDAD6] text-[#93000A]' : 'bg-[#F5EFF5] text-[#2B102D]';
                const status = tone === 'green' ? 'Readable' : tone === 'ochre' ? 'Highlighted' : tone === 'red' ? 'Flagged' : 'Remarks';
                return (
                  <div key={title} className="flex h-full flex-col gap-2 rounded-xl border border-[#D8E0E6] bg-[#F8FAFB] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`inline-flex size-8 items-center justify-center rounded-md ${styles}`}><Icon className="size-[18px]" aria-hidden="true" /></span>
                      <span className={`rounded px-2 py-1 text-[10px] font-semibold ${styles}`}>{status}</span>
                    </div>
                    <h3 className="pt-1 text-base font-semibold text-[#2B102D]">{title}</h3>
                    <p className="text-[13px] leading-5 text-[#5A4D5B]">{body}</p>
                  </div>
                );
              })}
            </div>
          </div>
          <figure className="overflow-hidden rounded-xl border border-[#D8E0E6] bg-white">
            <Image src="/images/nakal-checker-sample.webp" alt={t('guide.sample')} width={1200} height={675} sizes="(max-width: 896px) 100vw, 896px" className="h-auto w-full" />
          </figure>
        </div>
      </section>

      <section id="faq" className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl font-semibold text-[#2B102D] sm:text-[28px]">{t('guide.faqTitle')}</h2>
        <div className="divide-y divide-[#D8E0E6] overflow-hidden rounded-xl border border-[#D8E0E6] bg-white">
          {faqKeys.map((key) => (
            <details key={key} className="group px-4 sm:px-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[15px] font-semibold text-[#2B102D] [&::-webkit-details-marker]:hidden">
                <span>{t(`guide.faq.${key}.q`)}</span>
                <span className="shrink-0 text-xl text-[#5A4D5B] transition-transform group-open:rotate-180" aria-hidden="true">⌄</span>
              </summary>
              <p className="pb-4 text-sm leading-6 text-[#5A4D5B]">{t(`guide.faq.${key}.a`)}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
        <RelatedTools current="nakal" />
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
        <DisclaimerPanel />
      </section>
    </main>
  );
}
