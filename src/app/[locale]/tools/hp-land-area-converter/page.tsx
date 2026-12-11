import type { Metadata } from 'next';
import { HpLandAreaConverter } from '@/components/tools/HpLandAreaConverter';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { pageMetadata } from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };

const EN_TITLE = 'HP Land Area Converter: Bigha, Biswa, Kanal & Marla to Sq Ft | HimLand Check';
const EN_DESCRIPTION = 'Convert Himachal Pradesh land units accurately. Instant Bigha to Sq Ft (8,712 sq ft), Biswa, Kanal, Marla, and eHimBhoomi Hectare calculator for all 12 HP districts.';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const title = locale === 'hi'
    ? 'हिमाचल भूमि क्षेत्र कन्वर्टर: बीघा, बिस्वा, कनाल और मरला | HimLand Check'
    : EN_TITLE;
  const description = locale === 'hi'
    ? 'हिमाचल प्रदेश की भूमि माप इकाइयों को बदलें। बीघा, बिस्वा, कनाल, मरला, वर्ग फुट और ई-हिमभूमि के हेक्टेयर–आर–सेंटीआर क्षेत्रफल की गणना करें।'
    : EN_DESCRIPTION;
  return {
    ...pageMetadata({ locale, path: '/tools/hp-land-area-converter', title, description }),
    title: { absolute: title },
  };
}

export default async function HpLandAreaConverterPage({ params }: Props) {
  const { locale } = await params;
  const isHindi = locale === 'hi';
  return (
    <article className="container max-w-4xl py-10 sm:py-14">
      <Breadcrumbs className="mb-6" trail={[
        { name: isHindi ? 'होम' : 'Home', href: '/' },
        { name: isHindi ? 'टूल्स' : 'Tools', href: '/tools' },
        { name: isHindi ? 'भूमि क्षेत्र कन्वर्टर' : 'HP Land Area Converter', href: '/tools/hp-land-area-converter' },
      ]} />
      <header className="mb-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">HimLand Check · Free land calculator</p>
        <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
          {isHindi ? 'हिमाचल भूमि क्षेत्र कन्वर्टर' : 'HP Land Area Converter'}
        </h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          {isHindi
            ? 'बीघा, बिस्वा, कनाल, मरला, सरसाही, वर्ग फुट और वर्ग मीटर के बीच क्षेत्रफल बदलें। जमाबंदी में दिए गए 0-08-09 जैसे हेक्टेयर–आर–सेंटीआर मान को भी समझें।'
            : 'Convert Bigha, Biswa, Biswansi, Kanal, Marla, Sarsahi, square feet, square metres, hectares and acres. Use the separate H-A-C helper to understand values such as 0-08-09 in an eHimBhoomi Jamabandi.'}
        </p>
      </header>

      <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8">
        <HpLandAreaConverter />
      </div>

      <section className="mt-12 space-y-4">
        <h2 className="text-2xl font-semibold">{isHindi ? '0-08-09 का क्या अर्थ है?' : 'What does 0-08-09 mean in a Jamabandi?'}</h2>
        <p className="leading-7 text-muted-foreground">
          {isHindi
            ? 'हेक्टेयर–आर–सेंटीआर पद्धति में पहला भाग हेक्टेयर, दूसरा आर और तीसरा सेंटीआर दर्शाता है। इसलिए 0-08-09 का अर्थ 0 हेक्टेयर + 8 आर + 9 सेंटीआर, यानी 809 वर्ग मीटर है।'
            : 'In Hectare–Are–Centiare notation, the three parts represent hectares, ares and centiares. Therefore 0-08-09 means 0 hectares + 8 ares + 9 centiares, which is 809 square metres.'}
        </p>
        <p className="leading-7 text-muted-foreground">
          {isHindi
            ? 'कन्वर्टर इस क्षेत्रफल को वर्ग फुट, बीघा और कनाल में गणितीय रूप से बदलता है। बीघा और कनाल का स्थानीय मान अलग हो सकता है, इसलिए अंतिम पुष्टि प्रमाणित जमाबंदी और संबंधित राजस्व कार्यालय से करें।'
            : 'The calculator converts that metric area into square feet, Bigha and Kanal using the reference factors stated above. Local Bigha and Kanal conventions can differ, so verify the applicable standard against the certified Jamabandi and the relevant Revenue office.'}
        </p>
      </section>

      <section className="mt-10 border-t border-border pt-8">
        <h2 className="text-2xl font-semibold">{isHindi ? 'क्षेत्रफल बदलना स्वामित्व का प्रमाण नहीं है' : 'A conversion is not proof of ownership or boundaries'}</h2>
        <p className="mt-3 leading-7 text-muted-foreground">
          {isHindi
            ? 'यह टूल केवल अंकगणितीय रूपांतरण करता है। यह जमाबंदी की प्रविष्टि, खसरा सीमा, कब्जा, रास्ता, स्वामित्व या कानूनी स्थिति सत्यापित नहीं करता। किसी खरीद या बँटवारे से पहले नवीनतम प्रमाणित नकल और संबंधित नक्शे की जाँच करें।'
            : 'This tool performs arithmetic only. It does not verify a Jamabandi entry, khasra boundary, possession, access, ownership or legal status. Before a purchase or partition, check the latest certified record and the relevant cadastral map.'}
        </p>
      </section>
    </article>
  );
}
