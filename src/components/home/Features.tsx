import { ArrowUpRight, FileSearch, Map, ShieldCheck, Store } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Reveal } from '@/components/ui/reveal';
import { Link } from '@/i18n/navigation';

const FEATURES = [
  { key: 'search', icon: FileSearch, href: '/search', tone: 'bg-primary-soft text-primary' },
  { key: 'maps', icon: Map, href: '/map', tone: 'bg-sky-100 text-sky-800' },
  { key: 'reports', icon: ShieldCheck, href: '/check', tone: 'bg-amber-100 text-amber-900' },
  { key: 'marketplace', icon: Store, href: '/marketplace', tone: 'bg-emerald-100 text-emerald-900' },
] as const;

export function Features() {
  const t = useTranslations('Home.features');

  return (
    <section className="container py-16 sm:py-20" aria-labelledby="home-tools-title">
      <Reveal className="mx-auto max-w-3xl text-center">
        <p className="field-note justify-center text-leaf">{t('eyebrow')}</p>
        <h2 id="home-tools-title" className="mt-4 text-3xl sm:text-4xl lg:text-5xl">{t('title')}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{t('subtitle')}</p>
      </Reveal>

      <ul className="mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {FEATURES.map(({ key, icon: Icon, href, tone }, index) => (
          <li key={key} className="min-w-0">
            <Reveal delay={index * 0.06} className="h-full">
              <Link
                href={href}
                className="group flex h-full min-h-64 flex-col rounded-2xl border border-border bg-card p-6 shadow-[0_8px_24px_hsl(var(--shadow-color)/0.045)] transition duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_16px_34px_hsl(var(--shadow-color)/0.10)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <span className={`flex size-12 items-center justify-center rounded-xl ${tone}`}>
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-foreground group-hover:text-primary sm:text-2xl">
                  {t(`items.${key}.title`)}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {t(`items.${key}.description`)}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  {t(`items.${key}.title`)}
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
