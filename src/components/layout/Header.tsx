'use client';
import { ShieldCheck, ChevronDown } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { AuthActions } from '@/components/auth/AuthActions';
import { LanguageToggle } from './LanguageToggle';
import { Logo } from './Logo';
import { MobileNav } from './MobileNav';
import { NAV_ITEMS } from './nav-items';

const PRIMARY_ITEMS = NAV_ITEMS.filter((item) => ['/search', '/check', '/map', '/tools'].includes(item.href));
const LEARN_ITEMS = NAV_ITEMS.filter((item) => ['/blog', '/guides', '/glossary'].includes(item.href));

export function Header() {
  const t = useTranslations('Navigation');
  const pathname = usePathname();
  const learnActive = LEARN_ITEMS.some((item) => pathname === item.href || pathname.startsWith(item.href + '/'));
  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-[#f7f6f2]/[0.98] shadow-[0_2px_12px_rgba(42,16,45,0.045)]">
      <div className="container flex h-16 items-center justify-between gap-2 sm:h-[4.5rem] sm:gap-3 lg:h-20">
        <Logo />
        <nav aria-label={t('mainNavigation')} className="hidden items-center gap-0.5 lg:flex">
          {PRIMARY_ITEMS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + '/');
            return <Link key={item.href} href={item.href} aria-current={active ? 'page' : undefined}
              className={cn('inline-flex min-h-10 items-center whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-semibold transition-colors xl:px-3 xl:text-sm',
                active ? 'bg-[#2a102d]/[0.08] text-[#2a102d]' : 'text-[#69566b] hover:bg-[#2a102d]/[0.06] hover:text-[#2a102d]')}>
              {t(item.key)}
            </Link>;
          })}
          <details className="group relative">
            <summary className={cn('flex min-h-10 cursor-pointer list-none items-center gap-1 rounded-full px-2.5 py-2 text-[13px] font-semibold text-[#69566b] transition-colors hover:bg-[#2a102d]/[0.06] hover:text-[#2a102d] xl:px-3 xl:text-sm [&::-webkit-details-marker]:hidden',
              learnActive && 'bg-[#2a102d]/[0.08] text-[#2a102d]')}>
              {t('learn')} <ChevronDown className="size-3.5 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <div className="absolute right-0 top-full z-50 mt-2 min-w-44 rounded-xl border border-[#2a102d]/10 bg-[#fffefa] p-1.5 shadow-[0_14px_36px_rgba(42,16,45,0.16)]">
              {LEARN_ITEMS.map((item) => {
                const active = pathname === item.href || pathname.startsWith(item.href + '/');
                return <Link key={item.href} href={item.href} aria-current={active ? 'page' : undefined}
                  className={cn('flex min-h-10 items-center rounded-lg px-3 text-sm font-medium transition-colors',
                    active ? 'bg-[#2a102d]/[0.08] text-[#2a102d]' : 'text-[#69566b] hover:bg-[#2a102d]/[0.06] hover:text-[#2a102d]')}>
                  {t(item.key)}
                </Link>;
              })}
            </div>
          </details>
        </nav>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <div className="hidden xl:flex items-center gap-1.5 rounded-full border border-[#2f665b]/15 bg-[#2f665b]/[0.06] px-2.5 py-1.5 text-[11px] font-semibold tracking-wide text-[#28594e]">
            <ShieldCheck className="size-3.5" aria-hidden="true" /> {t('independent')}
          </div>
          <LanguageToggle />
          <div className="hidden md:block"><AuthActions variant="desktop" /></div>
          <MobileNav className="lg:hidden" />
        </div>
      </div>
    </header>
  );
}
