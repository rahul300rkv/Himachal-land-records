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

// Primary tasks live in the fixed mobile dock; keep secondary tools reachable here.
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

const MOBILE_MENU_ITEMS = [
  { href: '/verify', key: 'verify' },
  ...NAV_ITEMS.filter((item) => item.href === '/guides' || item.href === '/glossary'),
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
          <div
            id="mobile-nav"
            className="animate-menu-in absolute inset-x-0 top-full border-b bg-background shadow-lg"
          >
            <nav aria-label={t('mainNavigation')} className="container flex flex-col py-3">
              <div className="flex flex-col">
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

              <AuthActions variant="mobile" />
            </nav>
          </div>
        )}
    </div>
  );
}
