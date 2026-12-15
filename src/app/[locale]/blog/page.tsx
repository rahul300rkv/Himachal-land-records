import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowRight, FileCheck2 } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { BLOG_GUIDES } from '@/lib/blog-guides';
import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: 'Blog' });
  return pageMetadata({ locale, path: '/blog', title: t('title'), description: t('intro') });
}

export default async function BlogPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations('Blog');
  const tSevenDocuments = await getTranslations({ locale: locale as Locale, namespace: 'Blog.sevenDocuments' });
  const tSeo = await getTranslations('Seo');
  const breadcrumbTrail = [
    { name: tSeo('breadcrumb.home'), href: '/' },
    { name: tSeo('breadcrumb.blog'), href: '/blog' },
  ];
  const language = locale === 'hi' ? 'hi' : 'en';
  const featuredGuide = BLOG_GUIDES.find((guide) => guide.slug === 'land-demarcation-nishandehi-himachal-pradesh') ?? BLOG_GUIDES[0];
  return (
    <article className="container max-w-5xl py-10 sm:py-14">
      <Breadcrumbs trail={breadcrumbTrail} className="mb-6" />
      <header className="max-w-3xl"><p className="text-sm font-semibold uppercase tracking-[0.18em] text-leaf">{t('eyebrow')}</p><h1 className="mt-3 text-4xl sm:text-5xl">{t('title')}</h1><p className="mt-4 text-lg text-muted-foreground">{t('intro')}</p></header>
      <Link href={`/blog/${featuredGuide.slug}`} className="concept-card group mt-10 grid overflow-hidden rounded-3xl border bg-card shadow-[8px_9px_0_rgba(42,16,45,0.08)] transition hover:-translate-y-1 hover:border-primary/40 lg:grid-cols-[1.15fr_1fr]">
        <div className="relative min-h-64 overflow-hidden lg:min-h-[28rem]">
          <Image src={featuredGuide.image} alt={featuredGuide.title[language]} fill sizes="(min-width: 1024px) 52vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.03]" />
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-9">
          <span className="flex size-12 items-center justify-center rounded-lg bg-primary-soft text-primary"><FileCheck2 className="size-6" aria-hidden="true" /></span>
          <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{featuredGuide.readTime[language]}</p>
          <h2 className="mt-2 text-3xl sm:text-4xl">{featuredGuide.title[language]}</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">{featuredGuide.summary[language]}</p>
          <span className="mt-5 inline-flex items-center gap-2 font-semibold text-primary">{t('read')} <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" /></span>
        </div>
      </Link>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {BLOG_GUIDES.filter((guide) => guide.slug !== featuredGuide.slug).map((guide) => {
          return <Link key={guide.slug} href={`/blog/${guide.slug}`} className="concept-card group overflow-hidden rounded-3xl border bg-card shadow-[6px_7px_0_rgba(42,16,45,0.07)] transition hover:-translate-y-1 hover:border-primary/40">
            <div className="relative aspect-[16/9] overflow-hidden"><Image src={guide.image} alt={guide.title[language]} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.03]" /></div>
            <div className="p-6"><p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{guide.readTime[language]}</p><h2 className="mt-2 text-2xl">{guide.title[language]}</h2><p className="mt-3 leading-relaxed text-muted-foreground">{guide.summary[language]}</p><span className="mt-5 inline-flex items-center gap-2 font-semibold text-primary">{t('read')} <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" /></span></div>
          </Link>;
        })}
        <Link href="/blog/7-documents-before-buying-land" className="concept-card group overflow-hidden rounded-3xl border bg-card shadow-[6px_7px_0_rgba(42,16,45,0.07)] transition hover:-translate-y-1 hover:border-primary/40">
          <div className="relative aspect-[16/9] overflow-hidden">
            <Image src="/images/seven-land-documents.webp" alt={tSevenDocuments('title')} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.03]" />
          </div>
          <div className="p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{language === 'hi' ? '7 दस्तावेज़ों की जाँच-सूची' : '7-document checklist'}</p>
            <h2 className="mt-2 text-2xl">{tSevenDocuments('title')}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{tSevenDocuments('intro')}</p>
            <span className="mt-5 inline-flex items-center gap-2 font-semibold text-primary">{t('read')} <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" /></span>
          </div>
        </Link>
      </div>
      <section aria-labelledby="buying-guide-heading" className="mt-7 rounded-2xl border border-primary/20 bg-primary/[0.04] p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-3xl">
            <h2 id="buying-guide-heading" className="text-lg font-semibold">{language === 'hi' ? 'हिमाचल में जमीन खरीदने की पूरी प्रक्रिया समझें' : 'Planning to buy land in Himachal Pradesh?'}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{language === 'hi' ? 'धारा 118, जमाबंदी, स्वामित्व जाँच, ततीमा, रास्ता, खर्च और रजिस्ट्री को एक क्रम में समझने के लिए मौजूदा खरीदार मार्गदर्शिका पढ़ें।' : 'Follow the existing buyer guide for a practical sequence covering Section 118, Jamabandi, title checks, Tatima, access, costs and registration.'}</p>
          </div>
          <Link href="/guides#buyLand" className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">
            {language === 'hi' ? 'जमीन खरीदने की गाइड' : 'Read the buying guide'} <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
      <section aria-labelledby="blog-tools-heading" className="mt-8 rounded-2xl border bg-muted/30 p-5 sm:p-6">
        <h2 id="blog-tools-heading" className="text-xl font-semibold">{t('tools.title')}</h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">{t('tools.intro')}</p>
        <nav aria-label={t('tools.title')} className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { href: '/search', title: t('tools.search.title'), description: t('tools.search.description') },
            { href: '/map', title: t('tools.map.title'), description: t('tools.map.description') },
            { href: '/check', title: t('tools.check.title'), description: t('tools.check.description') },
            { href: '/circle-rate', title: t('tools.circleRates.title'), description: t('tools.circleRates.description') },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="group rounded-xl border bg-card p-4 transition hover:border-primary/40">
              <span className="font-semibold text-primary group-hover:underline">{item.title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{item.description}</span>
            </Link>
          ))}
        </nav>
      </section>
    </article>
  );
}
