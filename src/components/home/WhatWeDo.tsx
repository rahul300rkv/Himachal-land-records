import { useTranslations } from 'next-intl';
import { Reveal } from '@/components/ui/reveal';

const RECORDS = ['jamabandi', 'khasra', 'khatauni', 'khewat', 'mutations', 'shajra'] as const;

export function WhatWeDo() {
  const t = useTranslations('Home.whatWeDo');

  return (
    <section className="bg-[#F2F5F7]">
      <div className="container grid items-start gap-6 py-12 sm:py-14 lg:grid-cols-12 lg:gap-6">
        <Reveal className="flex flex-col gap-2 rounded-lg border border-[#D8E0E6] bg-white p-6 lg:col-span-5">
          <span className="text-xs font-semibold uppercase tracking-[0.8px] text-[#7D5808]">Scope</span>
          <h2 className="font-headline text-[22px] font-semibold leading-[30px] text-[#2B102D]">{t('title')}</h2>
          <p className="text-[15px] leading-6 text-[#5A4D5B]">{t('body')}</p>
        </Reveal>

        <Reveal delay={0.1} className="flex min-w-0 flex-col gap-3 lg:col-span-7">
          <h2 className="font-headline text-[22px] font-semibold leading-[30px] text-[#2B102D]">{t('glossary')}</h2>
          <dl className="grid items-stretch gap-3 sm:grid-cols-2">
            {RECORDS.map((key) => (
              <div key={key} className="flex h-full min-w-0 flex-col gap-1.5 rounded-md border border-[#D8E0E6] bg-white p-4">
                <dt className="font-title text-base font-semibold leading-6 text-[#2B102D]">{t(`records.${key}.title`)}</dt>
                <dd className="text-[13px] leading-[1.55] text-[#5A4D5B]">{t(`records.${key}.description`)}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
