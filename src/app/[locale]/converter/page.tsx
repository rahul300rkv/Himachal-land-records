import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';
import { LandConverter } from '@/components/tools/LandConverter';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { Link } from '@/i18n/navigation';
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

      {/* Why area units matter */}
      {locale === 'en' ? (
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-6 rounded-xl border border-[#D8E0E6] bg-white p-6 lg:grid-cols-12 lg:gap-8 lg:p-8">
            <div className="flex flex-col gap-4 lg:col-span-5">
              <h2 className="font-[Noto_Serif] text-[22px] font-semibold leading-[30px] tracking-tight text-[#2B102D] sm:text-[28px] sm:leading-9">Why area units matter in Himachal land records</h2>
              <div className="flex flex-col gap-2">
                <div className="flex flex-col gap-0.5 rounded-lg border border-[#D8E0E6] bg-[#F8FAFB] p-2">
                  <span className="font-[Hind] text-xs font-semibold leading-4 text-[#2B102D]">57.5″ Patwari karam · Kanal–Marla</span>
                  <span className="font-[Hind] text-[13px] leading-5 text-[#5A4D5B]">Northern and western districts</span>
                </div>
                <div className="flex flex-col gap-0.5 rounded-lg border border-[#D8E0E6] bg-[#F8FAFB] p-2">
                  <span className="font-[Hind] text-xs font-semibold leading-4 text-[#7D5808]">56″ Karam · Bigha–Biswa</span>
                  <span className="font-[Hind] text-[13px] leading-5 text-[#5A4D5B]">Parts of Shimla and Sirmour divisions</span>
                </div>
              </div>
            </div>
            <ul className="flex list-disc flex-col gap-2 pl-5 font-[Hind] text-[15px] leading-6 text-[#5A4D5B] marker:text-[#A67C2E] lg:col-span-7">
              <li>Himachal Pradesh uses two parallel measurement systems inherited from pre-settlement surveys. The kanal-marla system is common in the northern and western districts and in areas that follow the Patwari karam of 57.5 inches.</li>
              <li>The bigha-biswa system is used in parts of the Shimla and Sirmour divisions. It is based on a karam of 56 inches.</li>
              <li>The same plot can be described in different units depending on which settlement survey it was last entered under.</li>
              <li>When you read a Jamabandi, the recorded area appears alongside the khasra number in the unit the Patwari used at settlement.</li>
              <li>The converter lets you translate that figure into square metres or square feet for comparison. However, the official figure in the revenue record is always the controlling value.</li>
              <li>When a plot is sub-divided and both the original and the sub-division appear in the revenue record, check that the areas of the sub-divisions add up to the recorded area of the parent khasra.</li>
              <li>Discrepancies may indicate an unattested mutation or an error in the settlement record. Flag them for confirmation with the Patwari before relying on the area in any agreement or deed.</li>
            </ul>
          </div>
        </section>
      ) : (
        <section className="mt-10 border-t border-border pt-8">
          <h2 className="text-2xl sm:text-3xl">{t('contextTitle')}</h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">{t('contextBody')}</p>
        </section>
      )}

      {/* Frequently Asked Questions */}
      {locale === 'en' ? (
        <section id="faq" className="mx-auto flex max-w-6xl flex-col gap-4 px-4 pb-12 sm:px-6 lg:px-8">
          <h2 className="font-[Noto_Serif] text-[22px] font-semibold leading-[30px] tracking-tight text-[#2B102D] sm:text-[28px] sm:leading-9">Frequently asked questions</h2>
          <div className="divide-y divide-[#D8E0E6] overflow-hidden rounded-xl border border-[#D8E0E6] bg-white">
            {[
              ['Does the converter choose a standard by district?', 'No. Both kanal-marla and bigha-biswa standards depend on the settlement record for your revenue estate. Select the exact unit printed on your Jamabandi.'],
              ['Which unit should I select?', 'Check the area unit header in your Jamabandi or deed. If the record shows a three-part metric entry such as 0-08-09, use the Hectare–Are–Centiare (H-A-C) converter above.'],
              ['Why verify the result?', 'Local settlement conventions or karam lengths can differ slightly across tehsils. Always confirm the controlling figure with the Patwari or Tehsil office.'],
              ['Why can results differ slightly?', 'Differences usually come from rounding in older records or comparing a 57.5-inch karam system with a 56-inch karam system.'],
              ['Can I use the result for a registered deed?', 'Use it as a reference only. Registered deeds and stamp-duty filings rely on the official area recorded in the certified Jamabandi and Tatima.'],
              ['What is the difference between a biswa and a biswansi?', 'One biswa equals 20 biswansi. A biswansi is 1 square karam (2.02322176 sq m under the 56-inch karam standard), and 20 biswa equal 1 bigha.'],
              ['What is a kanal in Himachal Pradesh?', 'Under the 57.5-inch karam standard, 1 kanal equals 20 marla (383.950845 sq m), and 8 kanal equal 1 ghumao.'],
              ['Does area conversion affect Section 118 eligibility?', 'No. Section 118 rules depend on buyer status, land classification, and statutory exceptions rather than unit conversion, though area thresholds may apply in specific permission orders.'],
            ].map(([question, answer], index) => (
              <details key={question} className="group p-4 transition-colors duration-150 open:bg-[#F8FAFB]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-[Hind] text-base font-semibold leading-6 text-[#2B102D]">
                  <span className="flex items-center gap-2"><span className="font-[Hind] text-xs font-semibold leading-4 tabular-nums text-[#7D5808]">{String(index + 1).padStart(2, '0')}</span><span>{question}</span></span>
                  <svg className="size-5 shrink-0 text-[#5A4D5B] transition-transform duration-150 group-open:rotate-180" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </summary>
                <p className="pt-2 pl-7 font-[Hind] text-[13px] leading-5 text-[#5A4D5B]">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      ) : (
        <section id="faq" className="mt-10 border-t border-border pt-8" aria-labelledby="converter-faq">
          <h2 id="converter-faq" className="text-2xl sm:text-3xl">{t('faqTitle')}</h2>
          <dl className="mt-5 space-y-2">
            {FAQ_KEYS.map((key) => (
              <details key={key} className="group rounded-xl border border-border bg-card">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium">
                  <span>{t(`faq.${key}.q`)}</span>
                  <svg className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd"/></svg>
                </summary>
                <dd className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{t(`faq.${key}.a`)}</dd>
              </details>
            ))}
          </dl>
        </section>
      )}

      {/* Related Land-Record Tools */}
      <section id="related-tools" className="mx-auto flex max-w-6xl flex-col gap-4 px-4 pb-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-1">
          <h2 className="font-[Noto_Serif] text-[22px] font-semibold leading-[30px] tracking-tight text-[#2B102D] sm:text-[28px] sm:leading-9">Related land-record tools</h2>
          <p className="font-[Hind] text-[15px] leading-6 text-[#5A4D5B]">Most land checks take more than one step. These tools work well alongside this one.</p>
        </div>
        <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: '/search', icon: 'search', title: 'Jamabandi search', body: "Load a village's jamabandi from HimBhoomi and open it by khewat, khatauni or khasra number." },
            { href: '/map', icon: 'map', title: 'Plot map', body: "See a plot's outline on the BhuNaksha map and match it to the khasra number in the record." },
            { href: '/circle-rate', icon: 'receipt_long', title: 'Circle rates', body: 'Find and download circle-rate notices by district and sub-registrar office.' },
            { href: '/stamp-duty-calculator', icon: 'calculate', title: 'Stamp duty calculator', body: 'Estimate the stamp duty payable on a Himachal property transfer.' },
          ].map((tool) => (
            <Link key={tool.title} href={tool.href} className="group flex h-full flex-col justify-between gap-3 rounded-lg border border-[#D8E0E6] bg-white p-6 transition-colors duration-150 hover:border-[#2B102D] hover:bg-[#F8FAFB]">
              <div className="flex flex-col gap-3">
                <span className="inline-flex size-9 items-center justify-center rounded-md bg-[#F5EFF5] text-[#2B102D]">
                  <span className="material-symbols-outlined text-xl" aria-hidden="true">{tool.icon}</span>
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-[Hind] text-base font-semibold leading-6 text-[#2B102D]">{tool.title}</h3>
                  <p className="font-[Hind] text-[13px] leading-5 text-[#5A4D5B]">{tool.body}</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-lg text-[#5A4D5B] transition-colors group-hover:text-[#2B102D]" aria-hidden="true">arrow_forward</span>
            </Link>
          ))}
        </div>
        <div>
          <Link href="/tools" className="inline-flex items-center gap-1 font-[Hind] text-[13px] font-medium leading-[18px] text-[#2B102D] underline decoration-1 underline-offset-2 transition-colors hover:text-[#7D5808]">See all Himachal land-record tools</Link>
        </div>
      </section>
    </article>
  );
}
