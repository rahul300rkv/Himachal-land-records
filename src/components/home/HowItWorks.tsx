import { ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Reveal } from '@/components/ui/reveal';

const STEPS = [
  { key: 'search', href: '/search' },
  { key: 'review', href: '/map' },
  { key: 'verify', href: '/verify' },
] as const;

export function HowItWorks() {
  const t = useTranslations('Home.howItWorks');

  return (
    <section className="bg-white">
      <div className="container py-12 sm:py-14">
        <Reveal>
          <h2 className="font-headline text-[28px] font-semibold leading-tight tracking-[-0.25px] text-[#2B102D] sm:text-3xl">{t('title')}</h2>
        </Reveal>

        {/* The steps are a real sequence, so numbering carries meaning here */}
        <ol className="mt-5 grid items-stretch gap-4 md:grid-cols-3">
          {STEPS.map(({ key, href }, index) => (
            <li key={key}>
              <Reveal delay={index * 0.1} className="flex h-full flex-col justify-between gap-4 rounded-lg border border-[#D8E0E6] bg-white p-5 sm:p-6">
                <span
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#2B102D] font-semibold text-sm text-white"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-headline text-lg font-semibold leading-snug text-[#2B102D]">{t(`steps.${key}.title`)}</h3>
                  <p className="mt-2 text-sm leading-5 text-[#5A4D5B]">{t(`steps.${key}.description`)}</p>
                  <Link href={href} className="mt-4 inline-flex min-h-9 items-center gap-2 text-sm font-semibold text-[#2B102D] transition-colors hover:text-[#7D5808]">
                    {t(`steps.${key}.action`)} <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
