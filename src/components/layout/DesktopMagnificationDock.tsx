'use client';

import { useState } from 'react';
import { FileCheck2, Map, Newspaper, Search, Wrench, X, Zap } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

const DOCK_ITEMS = [
  { href: '/search', key: 'search', icon: Search },
  { href: '/check', key: 'nakalChecker', icon: FileCheck2 },
  { href: '/map', key: 'map', icon: Map },
  { href: '/blog', key: 'blog', icon: Newspaper },
  { href: '/tools', key: 'tools', icon: Wrench },
] as const;

export function DesktopMagnificationDock() {
  const t = useTranslations('Navigation');
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 hidden flex-col items-end gap-2 lg:flex">
      {expanded && (
        <nav aria-label={t('quickAccess')} className="flex flex-col gap-1 rounded-2xl border border-border/80 bg-card/95 p-2 shadow-[0_12px_30px_hsl(var(--shadow-color)/0.18)] backdrop-blur-md">
          {DOCK_ITEMS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + '/');
            const Icon = item.icon;
            return <Link key={item.href} href={item.href} aria-current={active ? 'page' : undefined}
              onClick={() => setExpanded(false)}
              className={cn('flex min-h-10 min-w-44 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors',
                active ? 'bg-primary-soft text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground')}>
              <Icon className="size-4 shrink-0" strokeWidth={1.9} aria-hidden="true" /> {t(item.key)}
            </Link>;
          })}
        </nav>
      )}
      <button type="button" aria-expanded={expanded} aria-label={expanded ? t('closeQuickAccess') : t('openQuickAccess')}
        onClick={() => setExpanded((value) => !value)}
        className="flex size-12 items-center justify-center rounded-full border border-[#2a102d]/15 bg-[#2a102d] text-white shadow-[0_8px_24px_rgba(42,16,45,0.24)] transition-transform hover:-translate-y-0.5 hover:bg-[#3a1c3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d49a2d]">
        {expanded ? <X className="size-5" aria-hidden="true" /> : <Zap className="size-5" aria-hidden="true" />}
      </button>
    </div>
  );
}
