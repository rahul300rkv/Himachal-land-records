import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';
import { LandConverter } from '@/components/tools/LandConverter';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { RelatedTools } from '@/components/seo/RelatedTools';
import { PageIntro } from '@/components/layout/PageIntro';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const title = locale === 'hi'
    ? 'हिमाचल भूमि माप कन्वर्टर: बीघा, बिस्वा, कनाल और मरला | HimLand Check'
    : 'Himachal Land Measurement Converter: Bigha, Biswa, Kanal & Marla | HimLand Check';
  const description = locale === 'hi'
    ? 'हिमाचल प्रदेश की भूमि माप इकाइयों को बदलें। बीघा, बिस्वा, कनाल, मरला और ई-हिमभूमि के हेक्टेयर–आर–सेंटीआर प्रारूप जैसे 0-08-09 की गणना करें।'
    : 'Convert Himachal Pradesh land units accurately. Instant Bigha to Sq Ft (8,712 sq ft), Biswa, Kanal, Marla, and eHimBhoomi Hectare calculator for all 12 HP districts.';
  return {
    ...pageMetadata({ locale, path: '/converter', title, description }),
    title: { absolute: title },
    description,
  };
}

const FAQ_KEYS = [
  'districts', 'which', 'records', 'rounding',
  'ownership', 'biswa', 'kanal', 'section118',
] as const;

export default async function ConverterPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations('Converter');

  return (
    <article className="container mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Breadcrumbs current="converter" className="mb-6" />

      <PageIntro
        className="mb-8 sm:mb-10"
        eyebrow="HimLand Check · Field guide"
        title={t('title')}
        description={t('intro')}
        descriptionClassName="leading-7"
      />

      {/* Calculator card */}
      <div className="rounded-xl border border-border bg-card p-4 shadow-sm sm:p-6 lg:p-8">
        <LandConverter />
        <p className="mt-7 border-t border-border pt-5 text-sm leading-6 text-muted-foreground">
          {t('note')}
        </p>
      </div>

      {/* Measurement standards — HTML reference parity */}
      {locale === 'en' ? (
        <section className="mt-12 border-y border-[#D8E0E6] bg-[#F7F6F2] py-12 sm:mt-14 sm:py-12" aria-labelledby="converter-standards">
          <div className="flex flex-col gap-6">
            <div className="flex max-w-4xl flex-col gap-2">
              <h2 id="converter-standards" className="font-[Noto_Serif] text-2xl font-semibold leading-9 tracking-tight text-[#2B102D] sm:text-[28px]">Himachal measurement standards</h2>
              <p className="font-[Hind] text-[15px] leading-6 text-[#5A4D5B]">
                These reference values are not automatic district rules. Select the unit stated in your record and verify it with the Patwari or Revenue Department.
              </p>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2">
              <div className="flex h-full flex-col gap-4 rounded-xl border border-[#D8E0E6] bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center justify-between gap-2 border-b border-[#D8E0E6] pb-3">
                  <h3 className="font-[Hind] text-base font-semibold leading-6 text-[#2B102D]">Kanal and marla standard</h3>
                  <span className="shrink-0 rounded bg-[#F5EFF5] px-2.5 py-1 font-[Hind] text-xs font-semibold tabular-nums text-[#2B102D]">57.5 in karam</span>
                </div>
                <div className="flex flex-col divide-y divide-[#D8E0E6] font-[Hind] text-[13px] leading-5 tabular-nums">
                  <div className="flex items-center justify-between gap-3 py-2"><span className="text-[#5A4D5B]">1 karam</span><span className="text-right font-semibold text-[#2B102D]">57.5 inches = 1.4605 m</span></div>
                  <div className="flex items-center justify-between gap-3 py-2"><span className="text-[#5A4D5B]">1 sq karam (sarshai)</span><span className="text-right font-semibold text-[#2B102D]">2.13306025 sq m</span></div>
                  <div className="flex items-center justify-between gap-3 py-2"><span className="text-[#5A4D5B]">1 marla</span><span className="text-right font-semibold text-[#2B102D]">19.19754225 sq m</span></div>
                  <div className="flex items-center justify-between gap-3 py-2"><span className="text-[#5A4D5B]">1 kanal</span><span className="text-right font-semibold text-[#2B102D]">20 marla · 383.950845 sq m</span></div>
                  <div className="flex items-center justify-between gap-3 py-2"><span className="text-[#5A4D5B]">1 ghumao</span><span className="text-right font-semibold text-[#2B102D]">3,071.60676 sq m</span></div>
                </div>
              </div>

              <div className="flex h-full flex-col gap-4 rounded-xl border border-[#D8E0E6] bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center justify-between gap-2 border-b border-[#D8E0E6] pb-3">
                  <h3 className="font-[Hind] text-base font-semibold leading-6 text-[#2B102D]">Biswa and bigha standard</h3>
                  <span className="shrink-0 rounded bg-[#FFEED9] px-2.5 py-1 font-[Hind] text-xs font-semibold tabular-nums text-[#422C00]">56 in karam</span>
                </div>
                <div className="flex flex-col divide-y divide-[#D8E0E6] font-[Hind] text-[13px] leading-5 tabular-nums">
                  <div className="flex items-center justify-between gap-3 py-2"><span className="text-[#5A4D5B]">1 karam (56 inches)</span><span className="text-right font-semibold text-[#2B102D]">1.4224 m</span></div>
                  <div className="flex items-center justify-between gap-3 py-2"><span className="text-[#5A4D5B]">1 sq karam (biswansi)</span><span className="text-right font-semibold text-[#2B102D]">2.02322176 sq m</span></div>
                  <div className="flex items-center justify-between gap-3 py-2"><span className="text-[#5A4D5B]">1 biswa</span><span className="text-right font-semibold text-[#2B102D]">20 biswansi · 40.4644352 sq m</span></div>
                  <div className="flex items-center justify-between gap-3 py-2"><span className="text-[#5A4D5B]">1 bigha</span><span className="text-right font-semibold text-[#2B102D]">20 biswa · 809.288704 sq m</span></div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 rounded-xl bg-[#2B102D] p-5 text-[#F7F6F2] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-[Hind] text-xs font-semibold uppercase tracking-wider text-[#FFEED9]">Worked example</span>
                <span className="font-[Hind] text-[13px] leading-5 text-[#F7F6F2]/80">Arithmetic only · do not mix the two standards</span>
              </div>
              <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12">
                <div className="flex flex-col gap-2 lg:col-span-5">
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-white/15 bg-white/10 p-3 tabular-nums">
                    <span className="font-[Hind] text-[13px] text-[#F7F6F2]/85">2 kanal</span>
                    <span className="font-[Hind] text-base font-semibold text-[#FFEED9]">767.90169 sq m</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-white/15 bg-white/10 p-3 tabular-nums">
                    <span className="font-[Hind] text-[13px] text-[#F7F6F2]/85">3 biswa</span>
                    <span className="font-[Hind] text-base font-semibold text-[#FFEED9]">121.3933056 sq m</span>
                  </div>
                  <p className="pt-1 font-[Hind] text-[13px] leading-5 text-[#F7F6F2]/80">
                    These examples show arithmetic only; they do not decide which standard applies.
                  </p>
                </div>
                <div className="flex flex-col gap-2 rounded-lg border border-white/15 bg-white/10 p-4 lg:col-span-7">
                  <span className="font-[Hind] text-xs font-semibold text-[#FFEED9]">Common situation: 1 kanal 5 marla</span>
                  <p className="font-[Hind] text-[13px] leading-5 text-[#F7F6F2]">
                    To convert: 1 kanal = 20 marla, so the total is 25 marla. 25 × 19.19754225 sq m = 479.938556 sq m. Confirm the unit with the Patwari before using this in any agreement. If the record uses the bigha system, work from the karam value stated in that settlement — do not mix the two standards.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <>
          <section className="mt-12 space-y-6 sm:mt-14" aria-labelledby="converter-standards">
            <h2 id="converter-standards" className="text-2xl sm:text-3xl">{t('standardsTitle')}</h2>
            <p className="text-muted-foreground">{t('standardsIntro')}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-muted/30 p-6">
                <h3 className="text-lg font-medium">{t('kanalTitle')}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t('kanalStandards')}</p>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-6">
                <h3 className="text-lg font-medium">{t('bighaTitle')}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t('bighaStandards')}</p>
              </div>
            </div>
          </section>
          <section className="mt-8 rounded-xl bg-primary p-6 text-primary-foreground sm:mt-10 sm:p-8">
            <h2 className="text-xl font-semibold">{t('exampleTitle')}</h2>
            <p className="mt-3 text-sm leading-relaxed opacity-90">{t('exampleBody')}</p>
          </section>
        </>
      )}

      {/* Why units matter */}
      <section className="mt-10 border-t border-border pt-8">
        <h2 className="text-2xl sm:text-3xl">{t('contextTitle')}</h2>
        {locale === 'en' ? (
          <div className="mt-4 space-y-4 text-sm leading-7 text-muted-foreground sm:text-base">
            <p>Himachal Pradesh uses two parallel measurement systems inherited from pre-settlement surveys. The kanal-marla system is common in the northern and western districts and in areas that follow the Patwari karam of 57.5 inches. The bigha-biswa system is used in parts of the Shimla and Sirmour divisions and is based on a karam of 56 inches.</p>
            <p>The same plot can be described in different units depending on which settlement survey it was last entered under. When you read a Jamabandi, the recorded area appears alongside the Khasra number in the unit the Patwari used at settlement.</p>
            <ul className="list-disc space-y-2 pl-5 marker:text-[#A67C2E]">
              <li>Use the converter to translate the recorded figure into square metres or square feet for comparison.</li>
              <li>Treat the area entered in the official revenue record as the controlling value; a converted figure is only a comparison aid.</li>
              <li>When a plot is subdivided, check that the areas of all recorded subdivisions add up to the parent Khasra area.</li>
              <li>If the figures do not match, the difference may point to an unattested mutation or an error in the settlement record. Flag it with the Patwari for confirmation before relying on the area in an agreement or deed.</li>
            </ul>
          </div>
        ) : (
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">{t('contextBody')}</p>
        )}
      </section>

      {/* FAQ — collapsible */}
      <section className="mt-10 border-t border-border pt-8" aria-labelledby="converter-faq">
        <h2 id="converter-faq" className="text-2xl sm:text-3xl">{t('faqTitle')}</h2>
        <dl className="mt-5 space-y-2">
          {FAQ_KEYS.map((key) => (
            <details key={key} className="group rounded-xl border border-border bg-card">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium">
                <span>{t(`faq.${key}.q`)}</span>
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
              <dd className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                {t(`faq.${key}.a`)}
              </dd>
            </details>
          ))}
        </dl>
      </section>

      <RelatedTools current="converter" />
    </article>
  );
}
