'use client';

import { ChevronDown, Menu, X } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { AuthActions } from '@/components/auth/AuthActions';
import { Button } from '@/components/ui/button';
import { Link, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { NAV_ITEMS } from './nav-items';

// Keep the full information architecture available from the menu as well as the mobile quick dock.
const DISTRICTS = [
  { href: '/districts/bilaspur', key: 'bilaspur' },
  { href: '/districts/chamba', key: 'chamba' },
  { href: '/districts/hamirpur', key: 'hamirpur' },
  { href: '/districts/kangra', key: 'kangra' },
  { href: '/districts/kinnaur', key: 'kinnaur' },
  { href: '/districts/kullu', key: 'kullu' },
  { href: '/districts/lahaul-spiti', key: 'lahaulSpiti' },
  { href: '/districts/mandi', key: 'mandi' },
  { href: '/districts/shimla', key: 'shimla' },
  { href: '/districts/sirmaur', key: 'sirmaur' },
  { href: '/districts/solan', key: 'solan' },
  { href: '/districts/una', key: 'una' },
] as const;

const DISTRICT_IMAGES: Record<(typeof DISTRICTS)[number]['key'], string> = {
  bilaspur: '/images/bilaspur-district-map.webp',
  chamba: '/images/chamba-district-map.webp',
  hamirpur: '/images/hamirpur-district-map.webp',
  kangra: '/images/kangra-district-map.webp',
  kinnaur: '/images/kinnaur-district-map.webp',
  kullu: '/images/kullu-district-map.webp',
  lahaulSpiti: '/images/lahaul-spiti-district-map.webp',
  mandi: '/images/mandi-district-map.webp',
  shimla: '/images/shimla-district-map.webp',
  sirmaur: '/images/sirmaur-district-map.webp',
  solan: '/images/solan-district-map.webp',
  una: '/images/una-district-map.webp',
};

const MOBILE_PRIMARY_ITEMS = NAV_ITEMS.filter((item) => ['/search', '/check', '/map', '/tools'].includes(item.href));
const MOBILE_MENU_ITEMS = [...NAV_ITEMS.filter((item) => ['/blog', '/guides', '/glossary'].includes(item.href)), { href: '/verify', key: 'verify' }] as const;

const MOBILE_LEGAL_ITEMS = [
  { href: '/about', key: 'about' },
  { href: '/contact', key: 'contact' },
  { href: '/disclaimer', key: 'disclaimer' },
  { href: '/privacy', key: 'privacy' },
  { href: '/terms', key: 'terms' },
] as const;

/**
 * Hamburger menu for screens below `lg`.
 * The panel is absolutely positioned under the (sticky) header rather than using a
 * fixed overlay, because the header's backdrop blur would otherwise trap fixed children.
 */
export function MobileNav({ className }: { className?: string }) {
  const t = useTranslations('Navigation');
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [districtsOpen, setDistrictsOpen] = useState(false);

  // Close after navigating
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Prevent background scrolling while the full-screen menu is open.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [open]);

  // Close with Escape
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <div className={className}>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? t('closeMenu') : t('openMenu')}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X className="!size-5" /> : <Menu className="!size-5" />}
      </Button>

      {open && (
          <>
            <button type="button" aria-label={t('closeMenu')} onClick={() => setOpen(false)}
              className="fixed inset-x-0 bottom-0 top-16 z-40 cursor-default bg-[#211326]/35 backdrop-blur-[2px] sm:top-[4.5rem]" />
            <div id="mobile-nav"
              className="animate-menu-in fixed inset-x-0 bottom-0 top-16 z-50 overflow-y-auto overscroll-contain border-t border-[#2a102d]/10 bg-[#f8f7f3] shadow-2xl sm:top-[4.5rem]">
            <nav aria-label={t('mainNavigation')} className="container flex flex-col gap-1 py-4 pb-8">
              <p className="px-3 pb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">{t('primaryTools')}</p>
              {MOBILE_PRIMARY_ITEMS.map((item) => {
                const active = pathname === item.href || pathname.startsWith(item.href + '/');
                return <Link key={item.href} href={item.href} aria-current={active ? 'page' : undefined}
                  className={cn('flex min-h-12 items-center rounded-md px-3 text-base font-medium transition-colors',
                    active ? 'bg-primary-soft text-primary' : 'text-foreground hover:bg-accent')}>
                  {t(item.key)}
                </Link>;
              })}
              <div className="mt-2 flex flex-col border-t border-border/70 pt-2">
                <button
                  type="button"
                  aria-expanded={districtsOpen}
                  aria-controls="mobile-district-links"
                  onClick={() => setDistrictsOpen((value) => !value)}
                  className={cn(
                    'flex min-h-12 items-center justify-between rounded-md px-3 text-base font-medium transition-colors',
                    pathname.startsWith('/districts')
                      ? 'bg-primary-soft text-primary'
                      : 'text-foreground hover:bg-accent',
                  )}
                >
                  {t('districts')}
                  <ChevronDown className={cn('size-4 transition-transform', districtsOpen && 'rotate-180')} />
                </button>
                {districtsOpen && (
                  <div id="mobile-district-links" className="py-3">
                    <p className="mb-3 px-3 text-sm text-muted-foreground">{t('districtsIntro')}</p>
                    <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3 [scrollbar-width:thin]">
                      {DISTRICTS.map((district) => {
                        const active = pathname === district.href;
                        return (
                          <Link
                            key={district.href}
                            href={district.href}
                            aria-current={active ? 'page' : undefined}
                            className={cn(
                              'group w-[ min(72vw, 15rem)] min-w-[min(72vw,15rem)] snap-start overflow-hidden rounded-xl border bg-card shadow-sm transition-colors hover:border-primary/40',
                              active && 'border-primary ring-1 ring-primary/30',
                            )}
                          >
                            <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                              <Image
                                src={DISTRICT_IMAGES[district.key]}
                                alt=""
                                fill
                                sizes="240px"
                                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                              />
                            </div>
                            <div className="flex items-center justify-between gap-2 px-3 py-3">
                              <span className="text-sm font-semibold text-foreground">{t(district.key)}</span>
                              <span className="shrink-0 text-xs font-medium text-primary">{t('viewDistrictProfile')} →</span>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <p className="mt-3 px-3 pb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">{t('learn')}</p>
              {MOBILE_MENU_ITEMS.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex min-h-12 items-center rounded-md px-3 text-base font-medium transition-colors',
                      active
                        ? 'bg-primary-soft text-primary'
                        : 'text-foreground hover:bg-accent',
                    )}
                  >
                    {t(item.key)}
                  </Link>
                );
              })}

              <div className="mt-4 border-t border-border/70 pt-4">
                <p className="px-3 pb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">{t('more')}</p>
                {MOBILE_LEGAL_ITEMS.map((item) => (
                  <Link key={item.href} href={item.href}
                    className="flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
                    {t(item.key)}
                  </Link>
                ))}
              </div>
              <div className="mt-3 rounded-xl border border-[#2f665b]/15 bg-white/75 px-3 py-3 text-xs font-medium text-[#28594e]">
                {t('independentNote')}
              </div>
              <AuthActions variant="mobile" />
            </nav>
          </div>
          </>
        )}
    </div>
  );
}
