import { useTranslations } from 'next-intl';
import { Reveal } from '@/components/ui/reveal';

const RECORDS = ['jamabandi', 'khasra', 'khatauni', 'khewat', 'mutations', 'shajra'] as const;

export function WhatWeDo() {
  const t = useTranslations('Home.whatWeDo');

  return (
    <section className="border-y border-[#D8E0E6] bg-[#F7F6F2]">
      <div className="container grid items-start gap-8 py-12 sm:py-14 lg:grid-cols-12 lg:gap-6">
        <Reveal className="flex flex-col gap-3 rounded-lg border border-[#D8E0E6] bg-white p-5 sm:p-6 lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-[#7D5808]">{t('eyebrow')}</p>
          <h2 className="font-headline text-[22px] font-semibold leading-tight text-[#2B102D]">{t('title')}</h2>
          <p className="text-[15px] leading-6 text-[#5A4D5B]">{t('body')}</p>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <h3 className="sr-only">{t('glossary')}</h3>
          <dl className="grid items-stretch gap-2 sm:grid-cols-2">
            {RECORDS.map((key) => (
              <div key={key} className="rounded-md border border-[#D8E0E6] bg-white p-4">
                <dt className="font-semibold text-base text-[#2B102D]">{t(`records.${key}.title`)}</dt>
                <dd className="mt-1 text-sm leading-5 text-[#5A4D5B]">{t(`records.${key}.description`)}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
