import type { Metadata } from 'next';
import { ArrowRight, Calculator, FileSearch, Map, Search, ShieldCheck } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd, absoluteUrl } from '@/components/seo/JsonLd';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';
import { getStampDutyCopy } from '@/lib/stamp-duty-copy';

const TOOLS = [
  { key: 'search', href: '/search', icon: Search },
  { key: 'nakal', href: '/check', icon: FileSearch },
  { key: 'map', href: '/map', icon: Map },
  { key: 'circleRate', href: '/circle-rate', icon: Calculator },
  { key: 'stampDuty', href: '/stamp-duty-calculator', icon: Calculator },
  { key: 'converter', href: '/converter', icon: Calculator },
  { key: 'verify', href: '/verify', icon: ShieldCheck },
] as const;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: 'Tools' });
  return pageMetadata({ locale, path: '/tools', title: t('title'), description: t('intro') });
}

export default async function ToolsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations('Tools');
  const stampDuty = getStampDutyCopy(locale);
  const circleRate = await getTranslations('CircleRateTool');
  const toolTitle = (key: (typeof TOOLS)[number]['key']) =>
    key === 'circleRate' ? circleRate('title') : key === 'stampDuty' ? stampDuty.title : t(`items.${key}.title`);
  const toolBody = (key: (typeof TOOLS)[number]['key']) =>
    key === 'circleRate' ? circleRate('intro') : key === 'stampDuty' ? stampDuty.intro : t(`items.${key}.body`);
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: t('title'),
    itemListElement: TOOLS.map(({ key, href }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: toolTitle(key),
      url: absoluteUrl(locale, href),
      item: {
        '@type': 'WebApplication',
        name: toolTitle(key),
        description: toolBody(key),
        url: absoluteUrl(locale, href),
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Any',
        isAccessibleForFree: true,
        inLanguage: locale,
        provider: {
          '@type': 'Organization',
          name: 'HimLand Check',
          url: absoluteUrl(locale, ''),
        },
      },
    })),
  };
  return (
    <article className="container py-10 sm:py-14">
      <Breadcrumbs className="mb-6" />
      <header className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-leaf">{t('eyebrow')}</p>
        <h1 className="mt-3 text-4xl sm:text-5xl">{t('title')}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{t('intro')}</p>
      </header>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {TOOLS.map(({ key, href, icon: Icon }) => (
          <li key={key}>
            <Link href={href} className="group flex h-full flex-col rounded-lg border bg-card p-6 transition-colors hover:border-primary/50">
              <span className="flex size-11 items-center justify-center rounded-lg bg-primary-soft text-primary"><Icon className="size-5" aria-hidden="true" /></span>
              <h2 className="mt-5 text-xl">{toolTitle(key)}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{toolBody(key)}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">{t('open')} <ArrowRight className="size-4" aria-hidden="true" /></span>
            </Link>
          </li>
        ))}
      </ul>
      <section className="mt-6 rounded-xl border border-primary/30 bg-primary/5 p-6" aria-labelledby="hp-land-converter-card">
        <h2 id="hp-land-converter-card" className="text-xl font-semibold">
          {locale === 'hi' ? 'हिमाचल भूमि क्षेत्र कन्वर्टर' : 'HP Land Area Converter'}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          {locale === 'hi'
            ? 'बीघा, बिस्वा, कनाल, मरला और वर्ग फुट बदलें। जमाबंदी के 0-08-09 हेक्टेयर–आर–सेंटीआर प्रारूप को भी कन्वर्ट करें।'
            : 'Convert Bigha, Biswa, Kanal, Marla and square feet. Includes a dedicated converter for the 0-08-09 Hectare–Are–Centiare format found in Jamabandi records.'}
        </p>
        <Link href="/tools/hp-land-area-converter" className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
          {locale === 'hi' ? 'कन्वर्टर खोलें' : 'Open land area converter'} <ArrowRight className="ml-2 size-4" aria-hidden="true" />
        </Link>
      </section>

      <section className="mt-14 max-w-4xl border-t border-border pt-8" aria-labelledby="tool-workflow-title">
        <h2 id="tool-workflow-title" className="text-2xl sm:text-3xl">
          {locale === 'hi' ? 'हिमाचल भूमि रिकॉर्ड जाँच का सही क्रम' : 'A practical order for checking Himachal land records'}
        </h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          {locale === 'hi'
            ? 'पहले जिला, तहसील और गाँव से सही रिकॉर्ड पहचानें। फिर जमाबंदी में मालिक, खसरा, क्षेत्रफल और इंतकाल देखें; भू-नक्शा से स्थान और सीमा मिलाएँ; अंत में दस्तावेज़, रास्ता, मुकदमे और लागू भूमि-कानून की पेशेवर जाँच करें।'
            : 'Start by identifying the correct district, tehsil and village. Then read the Jamabandi for owners, khasra, area and mutations; use BhuNaksha to compare location and boundaries; and finish with professional checks of documents, access, litigation and applicable land rules.'}
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {(
            locale === 'hi'
              ? [
                  ['रिकॉर्ड खोजें', 'जिला, तहसील, गाँव और खसरा की पहचान करें।', '/search'],
                  ['दस्तावेज़ पढ़ें', 'जमाबंदी और इंतकाल की प्रविष्टियाँ मिलाएँ।', '/check'],
                  ['प्लॉट सत्यापित करें', 'भू-नक्शा, रास्ता और खरीद से जुड़े जोखिम देखें।', '/verify'],
                ]
              : [
                  ['Find the record', 'Identify the district, tehsil, village and khasra.', '/search'],
                  ['Read the documents', 'Compare Jamabandi and mutation entries.', '/check'],
                  ['Verify the plot', 'Review BhuNaksha, access and purchase risks.', '/verify'],
                ]
          ).map(([title, body, href]) => (
            <Link key={href} href={href as '/search' | '/check' | '/verify'} className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/50">
              <span className="font-semibold text-primary">{title}</span>
              <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">{body}</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="mt-14 max-w-4xl rounded-2xl border border-border bg-muted/40 p-6 sm:p-8" aria-labelledby="official-sources">
        <h2 id="official-sources" className="text-2xl sm:text-3xl">
          {locale === 'hi' ? 'अंतिम जाँच के लिए आधिकारिक स्रोत' : 'Official sources for final verification'}
        </h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          {locale === 'hi'
            ? 'HimLand Check जानकारी व्यवस्थित करता है; प्रमाणित रिकॉर्ड और वर्तमान कानूनी स्थिति के लिए संबंधित सरकारी स्रोत से पुष्टि करें।'
            : 'HimLand Check organises information; confirm certified records and the current legal position with the relevant government source.'}
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          {[
            ['Himachal Revenue Department', 'https://himachal.nic.in/revenue'],
            ['eHimBhoomi land records', 'https://himbhoomilmk.nic.in/viewlandrecords.aspx'],
            ['Himachal BhuNaksha', 'https://bhunakshahp.nic.in/'],
          ].map(([label, href]) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline-offset-4 hover:underline">
                {locale === 'hi' ? (label === 'Himachal Revenue Department' ? 'हिमाचल राजस्व विभाग' : label === 'eHimBhoomi land records' ? 'ई-हिमभूमि भूमि रिकॉर्ड' : 'हिमाचल भू-नक्शा') : label} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <JsonLd data={itemList} />
    </article>
  );
}
