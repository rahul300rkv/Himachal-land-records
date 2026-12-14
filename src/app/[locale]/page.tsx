import type { Metadata } from 'next';
import { Link } from '@/i18n/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CTA } from '@/components/home/CTA';
import { DisclaimerSection } from '@/components/home/DisclaimerSection';
import { DueDiligence } from '@/components/home/DueDiligence';
import { Features } from '@/components/home/Features';
import { Hero } from '@/components/home/Hero';
import { HowItWorks } from '@/components/home/HowItWorks';
import { WhatWeDo } from '@/components/home/WhatWeDo';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';
import { HomeExtraSections } from '@/components/home/ExtraSections';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: 'Metadata' });
  // `absolute` keeps the full site title instead of "<title> | HimLand Check".
  return { ...pageMetadata({ locale, path: '', title: t('title'), description: t('description') }), title: { absolute: t('title') } };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  return (
    <main className="home-landing-page">
      <Hero />
      <DueDiligence />
      <Features />
      <HowItWorks />
      <WhatWeDo />
      <HomeExtraSections />
      <section className="container py-10 sm:py-14" aria-labelledby="hp-land-records-guide">
        <div className="mx-auto max-w-5xl rounded-2xl border bg-card p-6 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">
            {locale === 'hi' ? 'हिमाचल प्रदेश भू-अभिलेख मार्गदर्शिका' : 'Himachal Pradesh land records guide'}
          </p>
          <h2 id="hp-land-records-guide" className="mt-2 max-w-3xl text-2xl font-semibold tracking-tight sm:text-3xl">
            {locale === 'hi'
              ? 'हिमाचल में जमाबंदी, भूलेख और भू-नक्शा कैसे देखें?'
              : 'How to find Himachal Pradesh land records, Jamabandi and BhuNaksha'}
          </h2>
          <p className="mt-4 max-w-4xl leading-relaxed text-muted-foreground">
            {locale === 'hi'
              ? 'हिमाचल प्रदेश में भूमि अभिलेख देखने के लिए HimBhoomi / eHimBhoomi राजस्व विभाग का आधिकारिक ऑनलाइन माध्यम है। जिला, तहसील और राजस्व गाँव चुनकर उपलब्ध जमाबंदी (अधिकार अभिलेख) तथा शजरा-नस्ब देखें। उपलब्धता और अद्यतन स्थिति गाँव तथा अभिलेख के अनुसार अलग हो सकती है। HimLand Check एक स्वतंत्र सहायता मंच है—यह सरकारी पोर्टल नहीं है और न ही सरकारी अभिलेख जारी करता है।'
              : 'HimBhoomi / eHimBhoomi is the Himachal Pradesh Revenue Department’s official online route for viewing available land records. Select the district, tehsil and revenue village to look for the Jamabandi (Record of Rights) and Shajra Nasb. Availability and update status can vary by village and record. HimLand Check is an independent assistance platform, not a government portal, and it does not issue government records.'}
          </p>
          <div className="mt-5 rounded-xl border border-primary/20 bg-primary/5 p-4 sm:p-5">
            <h3 className="font-semibold">{locale === 'hi' ? 'आधिकारिक स्रोत क्या बताते हैं?' : 'What the official sources establish'}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {locale === 'hi'
                ? 'राजस्व विभाग के अनुसार चल रहे सेटलमेंट कार्य वाले गाँवों को छोड़कर जमाबंदी और शजरा-नस्ब के ऑनलाइन दृश्य उपलब्ध हैं; नक्शे की उपलब्धता डिजिटलीकरण पर निर्भर करती है और डेटा आयात की तारीख से रिकॉर्ड की नवीनता प्रभावित हो सकती है। 5 सितंबर 2025 की राजपत्र अधिसूचना e-District से प्राप्त अद्यतन जमाबंदी प्रति को सभी प्रयोजनों के लिए वैध बताती है।'
                : 'The Revenue Department provides online Jamabandi and Shajra Nasb views for villages outside ongoing settlement operations; map availability depends on digitisation, and the date of data import can affect record freshness. A Gazette notification dated 5 September 2025 states that updated Jamabandi copies obtained through e-District are legally valid for all purposes.'}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
              <a href="https://himachal.nic.in/en-IN/RevenueDepartment" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                {locale === 'hi' ? 'राजस्व विभाग: रिकॉर्ड और डिजिटलीकरण' : 'Revenue Department: records and digitisation'}
              </a>
              <a href="https://rajpatrahimachal.nic.in/OPENFILE1.aspx?ID=39%2FGAZETTE%2F2025-23%2F05%2F2025+&etype=SPECIAL" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                {locale === 'hi' ? '5 सितंबर 2025 की राजपत्र अधिसूचना' : 'Gazette notification: 5 September 2025'}
              </a>
            </div>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <article className="rounded-xl border p-4">
              <h3 className="font-semibold">{locale === 'hi' ? 'जमाबंदी / अधिकार अभिलेख' : 'Jamabandi / Record of Rights'}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {locale === 'hi'
                  ? 'दर्ज मालिकों, हिस्सों, काश्तकारों, खेवट/खाता, खतौनी, खसरा और भूमि विवरण को पढ़ें। केवल नाम देखकर स्वामित्व या साफ़ टाइटल का निष्कर्ष न निकालें।'
                  : 'Read recorded owners, shares, cultivators, Khewat/Khata, Khatauni, Khasra and land particulars. A name appearing in a record alone is not a title opinion or proof of clear title.'}
              </p>
            </article>
            <article className="rounded-xl border p-4">
              <h3 className="font-semibold">{locale === 'hi' ? 'इंतकाल / म्यूटेशन' : 'Intkal / Mutation'}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {locale === 'hi'
                  ? 'बिक्री, विरासत, बँटवारे या अन्य बदलाव की प्रविष्टि और आदेश देखें। जमाबंदी के साथ संबंधित इंतकाल की पूरी कड़ी मिलाएँ।'
                  : 'Review entries and orders for sale, inheritance, partition or other changes. Read the relevant mutation history alongside the Jamabandi.'}
              </p>
            </article>
            <article className="rounded-xl border p-4">
              <h3 className="font-semibold">{locale === 'hi' ? 'भू-नक्शा / शजरा' : 'BhuNaksha / village map'}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {locale === 'hi'
                  ? 'खसरा नंबर की नक्शे में स्थिति समझें। ऑनलाइन नक्शा, स्क्रीनशॉट या ततीमा अपने-आप मौके की सीमा, कब्ज़ा या कानूनी रास्ता प्रमाणित नहीं करता।'
                  : 'Use the map to understand a Khasra number’s plotted location. An online map, screenshot or Tatima does not by itself establish the on-ground boundary, possession or legal access.'}
              </p>
            </article>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold">
            <Link href="/search" className="underline underline-offset-4">
              {locale === 'hi' ? 'हिमाचल जमाबंदी खोजें' : 'Search Himachal Jamabandi'}
            </Link>
            <Link href="/blog/ehimbhoomi-himachal-land-records-guide" className="underline underline-offset-4">
              {locale === 'hi' ? 'ई-हिमभूमि उपयोग मार्गदर्शिका' : 'Read the eHimBhoomi guide'}
            </Link>
            <Link href="/blog/how-to-read-jamabandi-khewat-khatauni-khasra" className="underline underline-offset-4">
              {locale === 'hi' ? 'जमाबंदी के कॉलम समझें' : 'Understand Jamabandi entries'}
            </Link>
            <Link href="/map" className="underline underline-offset-4">
              {locale === 'hi' ? 'भू-नक्शा देखें' : 'Explore BhuNaksha'}
            </Link>
            <a href="https://ehimbhoomi.nic.in/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              {locale === 'hi' ? 'आधिकारिक eHimBhoomi पोर्टल' : 'Official eHimBhoomi portal'}
            </a>
          </div>
          <p className="mt-5 border-t pt-4 text-xs leading-relaxed text-muted-foreground">
            {locale === 'hi'
              ? 'महत्वपूर्ण: ऑनलाइन दृश्य को प्रमाणित नकल न मानें। लेन-देन से पहले नवीनतम प्रमाणित जमाबंदी, इंतकाल आदेश, पंजीकृत दस्तावेज़, बंधक/न्यायालय रिकॉर्ड और आवश्यक होने पर तहसील से निशानदेही की स्वतंत्र जाँच करें।'
              : 'Important: Do not treat an online view as a certified copy. Before a transaction, independently check the latest certified Jamabandi, mutation orders, registered instruments, encumbrance and court records, and obtain official demarcation from the Tehsil where needed.'}
          </p>
        </div>
      </section>
      <DisclaimerSection />
      <CTA />
      <style jsx global>{`
        .home-landing-page {
          overflow: clip;
          background: #fbfaf8;
        }
        .home-landing-page .due-diligence {
          position: relative;
          isolation: isolate;
          background:
            radial-gradient(ellipse at 8% 12%, rgba(216, 228, 216, .62), transparent 42%),
            linear-gradient(180deg, #f4f5f0 0%, #fbfaf8 100%);
          border-block: 1px solid rgba(42, 16, 45, .08);
        }
        .home-landing-page .due-diligence__card {
          height: 100%;
          border: 1px solid rgba(42, 16, 45, .12);
          border-radius: 1.35rem;
          background: rgba(255, 255, 255, .88);
          box-shadow: 0 14px 36px rgba(42, 16, 45, .055);
          transition: transform .2s ease, box-shadow .2s ease, border-color .2s ease;
        }
        .home-landing-page .due-diligence__card:hover {
          transform: translateY(-3px);
          border-color: rgba(42, 16, 45, .24);
          box-shadow: 0 20px 42px rgba(42, 16, 45, .09);
        }
        .home-landing-page #home-tools-title {
          text-wrap: balance;
        }
        .home-landing-page #home-tools-title + p {
          text-wrap: pretty;
        }
        .home-landing-page #hp-land-records-guide {
          scroll-margin-top: 6rem;
        }
        .home-landing-page section[aria-labelledby="hp-land-records-guide"] > div {
          border-color: rgba(42, 16, 45, .12);
          border-radius: 1.5rem;
          background: linear-gradient(145deg, #fff 0%, #f7f8f5 100%);
          box-shadow: 0 18px 48px rgba(42, 16, 45, .055);
        }
        .home-landing-page .blueprint-grid {
          position: relative;
          isolation: isolate;
        }
        .home-landing-page .blueprint-grid .concept-card {
          border-radius: 1.35rem;
          backdrop-filter: blur(8px);
        }
        @media (prefers-reduced-motion: reduce) {
          .home-landing-page .due-diligence__card {
            transition: none;
          }
          .home-landing-page .due-diligence__card:hover {
            transform: none;
          }
        }
      `}</style>
    </main>
  );
}
