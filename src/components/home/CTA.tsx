import { Search, Store } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/ui/reveal';
import { Link } from '@/i18n/navigation';

export function CTA() {
  const t = useTranslations('Home.cta');

  return (
    <section className="container pb-12 sm:pb-14">
      <Reveal>
        <div className="relative flex flex-col items-start justify-between gap-5 rounded-lg border border-[#D8E0E6] bg-[#F7F6F2] px-5 py-5 sm:flex-row sm:items-center sm:px-6 sm:py-6">
          <div className="max-w-xl">
            <h2 className="font-headline text-[22px] font-semibold leading-tight text-[#2B102D] sm:text-2xl">{t('title')}</h2>
            <p className="mt-1 text-sm leading-5 text-[#5A4D5B]">{t('body')}</p>
          </div>
          <div className="flex w-full shrink-0 flex-col gap-2 sm:w-auto sm:flex-row">
            <Button asChild size="lg" className="h-10 rounded bg-[#2B102D] px-5 text-sm text-white hover:bg-[#5A4D5B]">
              <Link href="/search">
                <Search />
                {t('button')}
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-10 rounded border-[#D8E0E6] bg-white px-5 text-sm text-[#2B102D] hover:border-[#2B102D]">
              <Link href="/marketplace">
                <Store />
                {t('secondary')}
              </Link>
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
