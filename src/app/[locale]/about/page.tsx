import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';
import { SITE, formatEditorialDate, formatLegalDate } from '@/lib/site';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: 'About' });
  return pageMetadata({ locale, path: '/about', title: t('title'), description: t('intro') });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations('About');
  const nav = await getTranslations('Navigation');

  return (
    <article className="container max-w-3xl py-12 sm:py-16">
      <header>
        <h1 className="text-4xl sm:text-5xl">{t('title')}</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {t('lastUpdated', { date: formatLegalDate(locale) })}
        </p>
        <p className="mt-6 text-xl leading-relaxed">{t('intro')}</p>
      </header>

      <section className="mt-12 border-t pt-8">
        <h2 className="text-2xl">{t('whatWeDo.title')}</h2>
        <p className="mt-3 text-lg leading-relaxed">{t('whatWeDo.body')}</p>
      </section>

      <section className="mt-10 border-t pt-8">
        <h2 className="text-2xl">{t('howItWorks.title')}</h2>
        <p className="mt-3 text-lg leading-relaxed">{t('howItWorks.body')}</p>
      </section>

      <section className="mt-10 border-t pt-8">
        <h2 className="text-2xl">{t('recordTypes.title')}</h2>
        <p className="mt-3 text-lg leading-relaxed">{t('recordTypes.body')}</p>
      </section>

      <section className="mt-10 border-t pt-8">
        <h2 className="text-2xl">{t('whenToUse.title')}</h2>
        <p className="mt-3 text-lg leading-relaxed">{t('whenToUse.body')}</p>
      </section>

      <section className="mt-10 border-t pt-8">
        <h2 className="text-2xl">{t('whatWeAreNot.title')}</h2>
        <p className="mt-3 text-lg leading-relaxed">{t('whatWeAreNot.body')}</p>
      </section>

      <section className="mt-10 border-t pt-8">
        <h2 className="text-2xl">{t('limitations.title')}</h2>
        <p className="mt-3 text-lg leading-relaxed">{t('limitations.body')}</p>
      </section>

      <section className="mt-10 border-t pt-8">
        <h2 className="text-2xl">{t('whoRuns.title')}</h2>
        <p className="mt-3 text-lg leading-relaxed">{t('whoRuns.body', { company: SITE.companyName })}</p>
        <div className="mt-5 rounded-2xl border bg-card p-5">
          <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">{t('editorialProfile.label')}</p>
          <h3 className="mt-2 text-xl font-semibold">{t('editorialProfile.name')}</h3>
          <p className="mt-2 leading-relaxed text-muted-foreground">{t('editorialProfile.bio')}</p>
        </div>
      </section>
      <section className="mt-10 border-t pt-8">
        <h2 className="text-2xl">{t('editorialStandards.title')}</h2>
        <p className="mt-3 text-lg leading-relaxed">{t('editorialStandards.body')}</p>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed">
          <li>{t('editorialStandards.sources')}</li>
          <li>{t('editorialStandards.checking')}</li>
          <li>{t('editorialStandards.ai')}</li>
          <li>{t('editorialStandards.updates')}</li>
        </ul>
        <p className="mt-4 text-sm text-muted-foreground">{t('editorialStandards.reviewed', { date: formatEditorialDate(locale) })}</p>
      </section>

      <section className="mt-10 border-t pt-8">
        <h2 className="text-2xl">{locale === 'hi' ? 'स्रोत और जाँच की पद्धति' : 'Sources and review method'}</h2>
        <p className="mt-3 text-lg leading-relaxed">
          {locale === 'hi'
            ? 'हम सामग्री तैयार करते समय उपलब्ध सरकारी राजपत्रों, हिमाचल राजस्व विभाग और MEGH/eHimBhoomi जैसे आधिकारिक पोर्टलों को प्राथमिक स्रोत मानते हैं। कानून, शुल्क या प्रक्रिया से जुड़े दावों में जहाँ संभव हो, संबंधित अधिसूचना या आधिकारिक दस्तावेज़ का संदर्भ दिया जाता है। आधिकारिक स्रोत और सक्षम विभाग की नवीनतम सूचना इस वेबसाइट की सामग्री से ऊपर हैं। AI से निकली जानकारी को मूल PDF और प्रमाणित अभिलेख से मिलाना आवश्यक है।'
            : 'Our editorial approach prioritises available government Gazettes, the Himachal Pradesh Revenue Department and official portals such as MEGH/eHimBhoomi. Where practical, statements about laws, fees or procedures refer to the relevant notification or official document. Current official sources and competent departments take precedence over this website. AI-extracted information must be checked against the original PDF and certified records.'}
        </p>
      </section>

      <section className="mt-10 border-t pt-8">
        <h2 className="text-2xl">{t('contact.title')}</h2>
        <p className="mt-3 text-lg leading-relaxed">{t('contact.body')}</p>
        <Link href="/contact" className="mt-4 inline-flex min-h-11 items-center rounded-full bg-primary px-5 font-semibold text-primary-foreground hover:bg-primary/90">{t('editorialStandards.correctionLink')}</Link>
      </section>

      <nav aria-label={t('related')} className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t pt-6 text-sm">
        <span className="font-semibold">{t('related')}:</span>
        <Link href="/disclaimer" className="text-primary hover:underline">{nav('disclaimer')}</Link>
        <Link href="/privacy" className="text-primary hover:underline">{nav('privacy')}</Link>
        <Link href="/terms" className="text-primary hover:underline">{nav('terms')}</Link>
      </nav>
    </article>
  );
}