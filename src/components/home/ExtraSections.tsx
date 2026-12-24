import { ArrowUpRight, FileCheck2, FileSearch, MapPinned, Scale, ScrollText } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

const GUIDES = [
  {
    href: '/land-records/himachal-jamabandi-checker-online',
    icon: FileSearch,
    en: ['Jamabandi checker online', 'Find and understand recorded owners, shares, khasra details and mutation entries.'],
    hi: ['ऑनलाइन जमाबंदी जाँच', 'दर्ज मालिकों, हिस्सों, खसरा विवरण और इंतकाल प्रविष्टियों को समझें।'],
  },
  {
    href: '/land-records/himachal-bhunaksha-khasra-map',
    icon: MapPinned,
    en: ['BhuNaksha khasra map', 'Locate a parcel and compare its mapped boundaries with the revenue record.'],
    hi: ['भू-नक्शा खसरा मैप', 'भूखंड का स्थान खोजें और नक्शे की सीमाओं को राजस्व रिकॉर्ड से मिलाएँ।'],
  },
  {
    href: '/land-records/himachal-mutation-intkal-status',
    icon: ScrollText,
    en: ['Mutation / Intkal status', 'Track an existing mutation request and find out what to do if it is pending or objected.'],
    hi: ['इंतकाल की स्थिति', 'पहले से जमा इंतकाल आवेदन की स्थिति देखें और लंबित या आपत्ति वाले मामले में अगला कदम जानें।'],
  },
  {
    href: '/land-records/documents-before-buying-land-himachal',
    icon: FileCheck2,
    en: ['Documents before buying land', 'Use a practical checklist of records and documents to request and verify.'],
    hi: ['भूमि खरीदने से पहले दस्तावेज़', 'माँगे और सत्यापित किए जाने वाले रिकॉर्ड की व्यावहारिक सूची देखें।'],
  },
  {
    href: '/land-records/section-118-land-purchase-himachal',
    icon: Scale,
    en: ['Section 118 and land purchase', 'Understand the permission framework, exceptions and checks to make before an agreement.'],
    hi: ['धारा 118 और भूमि खरीद', 'समझौते से पहले अनुमति व्यवस्था, अपवाद और आवश्यक जाँच समझें।'],
  },
] as const;

export async function HomeExtraSections() {
  const [t, locale] = await Promise.all([getTranslations('Home'), getLocale()]);
  const isHindi = locale === 'hi';

  return (
    <>
      <section className="border-y border-[#D8E0E6] bg-white" aria-labelledby="home-guides-title">
        <div className="container py-12 sm:py-14">
          <div className="mb-5 max-w-3xl">
            <div className="mb-2 flex items-center gap-2">
              <span className="h-0.5 w-6 rounded-full bg-[#A67C2E]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.8px] text-[#7D5808]">{isHindi ? 'निर्णय से पहले जानें' : 'Learn Before You Decide'}</span>
            </div>
            <h2 id="home-guides-title" className="font-headline text-[28px] font-semibold leading-tight tracking-[-0.25px] text-[#2B102D] sm:text-3xl">
              {isHindi ? 'हिमाचल भूमि रिकॉर्ड मार्गदर्शिकाएँ' : 'Explore Himachal land record guides'}
            </h2>
            <p className="mt-2 text-[15px] leading-6 text-[#5A4D5B]">
              {isHindi
                ? 'आम भूमि-अभिलेख सवालों और खरीद से पहले की जाँच के लिए चरण-दर-चरण जानकारी।'
                : 'Step-by-step explanations for common land-record questions and checks to make before a purchase.'}
            </p>
          </div>

          <ul className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {GUIDES.map(({ href, icon: Icon, en, hi }, index) => {
              const [title, description] = isHindi ? hi : en;
              return (
                <li key={href} className="lg:col-span-2">
                  <Link href={href} className="group flex h-full min-h-36 items-start gap-3 rounded-lg border border-[#D8E0E6] bg-white p-4 sm:p-5 transition-colors hover:border-[#2B102D] hover:bg-[#F8FAFB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A67C2E] focus-visible:ring-offset-2">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-[#F5EFF5] text-[#2B102D]">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold text-[#2B102D] group-hover:text-[#7D5808]">{title}</span>
                      <span className="mt-1 block text-sm leading-5 text-[#5A4D5B]">{description}</span>
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#2B102D]">
                        {isHindi ? 'मार्गदर्शिका पढ़ें' : 'Read guide'}
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
            <li className="lg:col-span-2">
              <Link href="/guides" className="group flex h-full min-h-36 flex-col justify-between gap-3 rounded-lg border border-[#D8E0E6] bg-[#F8FAFB] p-4 sm:p-5 transition-colors hover:border-[#2B102D] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A67C2E] focus-visible:ring-offset-2">
                <span className="flex size-9 items-center justify-center rounded-md bg-[#E8F3ED] text-[#296A49]"><ArrowUpRight className="size-5" aria-hidden="true" /></span>
                <span>
                  <span className="block font-semibold text-[#2B102D]">{isHindi ? 'सभी मार्गदर्शिकाएँ देखें' : 'Browse all guides'}</span>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#2B102D]">{isHindi ? 'सभी गाइड देखें' : 'Explore the guide library'} <ArrowUpRight className="size-3.5" aria-hidden="true" /></span>
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="border-y border-[#D8E0E6] bg-[#F7F6F2]">
        <div className="container max-w-6xl py-12 sm:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-[#7D5808]">{isHindi ? 'सीधा उत्तर' : 'Direct answers'}</p>
          <h2 className="mt-2 font-headline text-[28px] font-semibold leading-tight tracking-[-0.25px] text-[#2B102D] sm:text-3xl">
            {isHindi ? 'हिमाचल भूमि रिकॉर्ड जाँच की शुरुआत कैसे करें?' : 'How should you start checking a Himachal land record?'}
          </h2>
          <div className="flex flex-col gap-4">
          <div className="mt-5 grid items-stretch gap-4 md:grid-cols-2">
            <div className="flex h-full min-w-0 flex-col justify-between gap-4 rounded-lg border border-[#D8E0E6] bg-white p-5 sm:p-6">
              <h3 className="font-semibold text-base text-[#2B102D]">{isHindi ? 'जमाबंदी और इंतकाल' : 'Jamabandi and mutation'}</h3>
              <p className="mt-2 text-sm leading-5 text-[#5A4D5B]">
                {isHindi
                  ? 'जिला, तहसील और राजस्व गाँव चुनकर नवीनतम जमाबंदी में मालिकों, हिस्सों, खसरा, क्षेत्रफल, भूमि की किस्म और इंतकाल इतिहास मिलाएँ। ऑनलाइन परिणाम प्रमाणित नकल या टाइटल राय नहीं है; महत्वपूर्ण तथ्य पटवारी, तहसील कार्यालय और मूल दस्तावेज़ से सत्यापित करें।'
                  : 'Choose the district, tehsil and revenue village, then compare the latest Jamabandi for recorded owners, shares, khasra, area, land classification and mutation history. An online result is not a certified copy or title opinion; verify important facts with the Patwari, Tehsil office and original documents.'}
              </p>
              <Link href="/search" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#2B102D] underline underline-offset-4 hover:text-[#7D5808]">
                {t('findJamabandi')}
              </Link>
            </div>
            <div className="flex h-full flex-col justify-between gap-4 rounded-lg border border-[#D8E0E6] bg-white p-5 sm:p-6">
              <h3 className="font-semibold text-base text-[#2B102D]">{isHindi ? 'भू-नक्शा और प्लॉट' : 'BhuNaksha and the plot'}</h3>
              <p className="mt-2 text-sm leading-5 text-[#5A4D5B]">
                {isHindi
                  ? 'भू-नक्शा में वही जिला, तहसील, गाँव और खसरा दर्ज करें जो जमाबंदी में है। नक्शा सीमाओं और पड़ोसी प्लॉटों का स्थान-सहायक है; यह अकेले स्वामित्व, कब्जे, रास्ते या वर्तमान कानूनी स्थिति का प्रमाण नहीं देता।'
                  : 'Use the same district, tehsil, village and khasra shown in the Jamabandi when opening BhuNaksha. The map helps compare parcel boundaries and neighbouring plots; by itself it does not prove ownership, possession, legal access or current legal status.'}
              </p>
              <Link href="/map" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#2B102D] underline underline-offset-4 hover:text-[#7D5808]">
                {isHindi ? 'भू-नक्शा खोलें' : 'Open the plot map'}
              </Link>
            </div>
          </div>
          <div className="mt-4 grid items-stretch gap-4 md:grid-cols-2">
              <div className="flex h-full flex-col justify-between gap-4 rounded-lg border border-[#D8E0E6] bg-white p-5 sm:p-6">
                <div>
                  <h3 className="font-title text-base font-semibold leading-6 text-[#2B102D]">{t('section118.title')}</h3>
                  <p className="mt-2 text-sm leading-5 text-[#5A4D5B]">{t('section118.body')}</p>
                </div>
                <Link href="/land-records/section-118-land-purchase-himachal" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#2B102D] underline underline-offset-4 hover:text-[#7D5808]">
                  {isHindi ? 'धारा 118 की विस्तृत मार्गदर्शिका पढ़ें' : 'Read the detailed Section 118 guide'}
                </Link>
              </div>
              <div className="flex h-full flex-col justify-between gap-4 rounded-lg border border-[#D8E0E6] bg-white p-5 sm:p-6">
                <div>
                  <h3 className="font-title text-base font-semibold leading-6 text-[#2B102D]">{t('checklistTitle')}</h3>
                  <p className="mt-2 text-sm leading-5 text-[#5A4D5B]">{t('checklistBody')}</p>
                </div>
                <Link href="/land-records/documents-before-buying-land-himachal" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#2B102D] underline underline-offset-4 hover:text-[#7D5808]">
                  {isHindi ? 'भूमि खरीद से पहले दस्तावेज़ों की सूची पढ़ें' : 'Read the land-purchase document checklist'}
                </Link>
              </div>
          </div>
          </div>
        </div>
      </section>    </>
  );
}
