import { ArrowRight, FileKey2, FileUp, Gavel, Landmark } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Reveal } from '@/components/ui/reveal';
import { Link } from '@/i18n/navigation';

const CHECKS = [
  { key: 'ownership', icon: FileKey2 },
  { key: 'encumbrances', icon: Landmark },
  { key: 'litigation', icon: Gavel },
] as const;

export function DueDiligence() {
  const t = useTranslations('Home.dueDiligence');

  return (
    <section className="border-y border-[#D8E0E6] bg-[#F7F6F2]" aria-labelledby="due-diligence-title">
      <div className="container flex flex-col gap-8 py-12 sm:gap-10 sm:py-14">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-[#7D5808]">{t('eyebrow')}</p>
          <h2 id="due-diligence-title" className="mt-2 font-headline text-[28px] font-semibold leading-tight tracking-[-0.25px] text-[#2B102D] sm:text-3xl">
            {t('title')}
          </h2>
          <p className="mt-3 text-[15px] leading-6 text-[#5A4D5B]">{t('intro')}</p>
        </Reveal>

        <ol className="grid items-stretch gap-4 md:grid-cols-3">
          {CHECKS.map(({ key, icon: Icon }, index) => (
            <li key={key} className="min-w-0">
              <Reveal delay={index * 0.08} className="flex h-full flex-col justify-between overflow-hidden rounded-lg border border-[#D8E0E6] bg-white">
                <div className="flex flex-col gap-3 p-5 sm:p-6">
                  <span className="inline-flex size-9 items-center justify-center rounded-md bg-[#F5EFF5] text-[#2B102D]">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-semibold text-[#2B102D]">{t(`checks.${key}.title`)}</h3>
                  <p className="text-sm leading-5 text-[#5A4D5B]">{t(`checks.${key}.description`)}</p>
                </div>
                <p className="border-t border-[#D8E0E6] bg-[#F8FAFB] px-5 py-3 text-xs font-semibold leading-5 text-[#2B102D] sm:px-6">
                  {t(`checks.${key}.evidence`)}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={0.2} className="flex flex-col items-start justify-between gap-4 rounded-lg border border-[#D8E0E6] bg-white p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-3">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-[#E8F3ED] text-[#296A49]">
              <FileUp className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-headline text-lg font-semibold text-[#2B102D]">{t('ctaTitle')}</h3>
              <p className="mt-1 max-w-2xl text-sm leading-5 text-[#5A4D5B]">{t('ctaBody')}</p>
            </div>
          </div>
          <Link href="/check" className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded bg-[#2B102D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5A4D5B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A67C2E] focus-visible:ring-offset-2">
            {t('cta')} <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
