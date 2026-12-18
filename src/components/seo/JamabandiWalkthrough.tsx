import Image from 'next/image';
import { Link } from '@/i18n/navigation';

const examples = [
  {
    file: 'record-header',
    en: ['Record header and units', 'Match the revenue village, Hadbast and record year first. The area-unit field tells you how to read the numbers in the parcel rows.'],
    hi: ['नकल का शीर्ष भाग और इकाई', 'पहले राजस्व गाँव, हदबस्त और जमाबंदी वर्ष मिलाएँ। खसरे के सामने लिखे अंक पढ़ने के लिए क्षेत्रफल की इकाई यहीं देखें।'],
  },
  {
    file: 'accounts-and-shares',
    en: ['Accounts, owner shares and possession', 'Khata 41 is the ownership account. Khatauni 57 is the cultivation account. The owner entry shows 3 and 5 shares out of 8. Read the cultivator or occupant entry separately.'],
    hi: ['खाते, मालिकों के हिस्से और कब्जा', 'खाता 41 मालिकाना खाता है। खतौनी 57 काश्त का खाता है। मालिकों के हिस्से कुल 8 में से 3 और 5 हैं। काश्तकार या कब्जाधारक की प्रविष्टि अलग से पढ़ें।'],
  },
  {
    file: 'parcels-and-area',
    en: ['Khasra, area, land class and irrigation', 'Read the area beside the full Khasra number, including the slash. Here 128/2 has 640 m² and 129 has 360 m². The neighbouring fields show recorded land class and irrigation.'],
    hi: ['खसरा, रकबा, भूमि की किस्म और सिंचाई', 'स्लैश सहित पूरे खसरा नंबर के सामने का क्षेत्रफल पढ़ें। यहाँ 128/2 का रकबा 640 वर्ग मीटर और 129 का 360 वर्ग मीटर है। साथ के खाने भूमि की दर्ज किस्म और सिंचाई का साधन दिखाते हैं।'],
  },
  {
    file: 'mutation-remarks',
    en: ['Remarks and later mutations', 'Note the mutation number, entry date, status, parcel and fraction. Here mutation 2061 refers to a 1/8 transfer of Khasra 128/2. Check the underlying mutation order and deed before revising the owner list.'],
    hi: ['कैफियत और बाद के इंतकाल', 'इंतकाल नंबर, तारीख, स्थिति, खसरा और हिस्सा लिखें। यहाँ इंतकाल 2061 खसरा 128/2 के 1/8 हिस्से के हस्तांतरण का संदर्भ है। मालिकों की सूची बदलने से पहले मूल इंतकाल आदेश और विलेख मिलाएँ।'],
  },
] as const;

const copy = {
  en: {
    fields: 'Part 1 · Find the fields on a Jamabandi',
    units: 'Part 2 · Calculate the area represented by a share',
    intro: 'These are fictional teaching examples, not extracts from a real owner’s record. Himachal Pradesh notified a Jamabandi format in May 2025 with Khata, Khatauni, owner, cultivator/occupant, irrigation, Khasra with ULPIN, area/classification and remarks. Older copies may use different labels or column positions. Always match the headings printed on your own nakal.',
    gazette: 'Read the 2025 Gazette notification for the notified Jamabandi format',
    source: 'View the official HimBhoomi nakal layout',
    metric: 'With hectares, ares and centiares, multiply the first number by 10,000, the second by 100, and add the third. For Khasra 128/2, 00–06–40 means 640 m². Khasra 129 adds 360 m².',
    share: 'If the original 3/8 and 5/8 shares apply to both parcels, multiply each parcel area by the fraction and then add across parcels.',
    headers: ['Recorded share', '128/2 · 640 m²', '129 · 360 m²', 'Total'],
    limits: 'These figures are equivalent areas for the recorded fractions. Use the certified partition or demarcation record to establish any separate ground boundary. If a later mutation affects one parcel, verify the transferred fraction and parties before recalculating that parcel. For a record in local units, use its stated unit and the relevant local conversion.',
    converter: 'Open the Himachal land-area converter',
    checker: 'Review a Jamabandi PDF',
    map: 'Match a Khasra on the plot map',
    buyer: 'Open the buyer’s document checklist',
    fullSize: 'Open image at full size',
    mutationHeading: 'How a later mutation affects the calculation',
    mutation: 'In the fictional remark, 1/8 of Khasra 128/2 represents 80 m². If the order confirms that Owner A sold 1/8 of the whole parcel, A’s recorded share for 128/2 goes from 3/8 to 2/8, or 160 m². The example gives no transfer for Khasra 129, so A’s 135 m² equivalent for that parcel stays the same. If the entry instead refers to 1/8 of A’s own share, use that different denominator.'
  },
  hi: {
    fields: 'भाग 1 · जमाबंदी में ज़रूरी खाने पहचानें',
    units: 'भाग 2 · दर्ज हिस्से का क्षेत्रफल निकालें',
    intro: 'ये वास्तविक मालिक के रिकॉर्ड से लिए गए अंश नहीं, केवल समझाने के लिए काल्पनिक उदाहरण हैं। हिमाचल प्रदेश ने मई 2025 में खाता, खतौनी, मालिक, काश्तकार/कब्जाधारक, सिंचाई, ULPIN सहित खसरा, क्षेत्रफल/भूमि की किस्म और टिप्पणी वाला प्रारूप अधिसूचित किया। पुरानी नकल में नाम या कॉलम क्रम अलग हो सकता है। अपनी नकल के शीर्षक ही मिलाएँ।',
    gazette: 'जमाबंदी के अधिसूचित प्रारूप की 2025 राजपत्र अधिसूचना पढ़ें',
    source: 'हिमभूमि पर नकल का आधिकारिक प्रारूप देखें',
    metric: 'हेक्टेयर, आर और सेंटिआर में पहले अंक को 10,000 से और दूसरे को 100 से गुणा करें, फिर तीसरा अंक जोड़ें। खसरा 128/2 का 00–06–40 यानी 640 वर्ग मीटर है। खसरा 129 का रकबा 360 वर्ग मीटर है।',
    share: 'यदि मूल 3/8 और 5/8 हिस्से दोनों खसरों पर लागू हों, तो हर खसरे का क्षेत्रफल उस अंश से गुणा करें और फिर जोड़ें।',
    headers: ['दर्ज हिस्सा', '128/2 · 640 वर्ग मीटर', '129 · 360 वर्ग मीटर', 'कुल'],
    limits: 'यह दर्ज अंशों के बराबर क्षेत्रफल है। मौके पर किसी हिस्से की अलग सीमा जानने के लिए प्रमाणित बँटवारा या निशानदेही रिकॉर्ड देखें। बाद का इंतकाल किसी एक खसरे पर लागू हो तो उसका हिस्सा और पक्ष मिलाकर उसी खसरे की गणना करें। स्थानीय इकाई वाले रिकॉर्ड में उसी इकाई और स्थानीय रूपांतरण का उपयोग करें।',
    converter: 'हिमाचल भूमि क्षेत्रफल कन्वर्टर खोलें',
    checker: 'जमाबंदी PDF जाँचें',
    map: 'नक्शे पर खसरा मिलाएँ',
    buyer: 'खरीद से पहले दस्तावेज़ों की सूची देखें',
    fullSize: 'चित्र पूरे आकार में देखें',
    mutationHeading: 'बाद का इंतकाल गणना को कैसे बदलता है?',
    mutation: 'काल्पनिक कैफियत में खसरा 128/2 का 1/8 हिस्सा 80 वर्ग मीटर के बराबर है। यदि आदेश पुष्टि करे कि मालिक A ने पूरे खसरे का 1/8 बेचा, तो इस खसरे में A का हिस्सा 3/8 से घटकर 2/8, यानी 160 वर्ग मीटर रह जाएगा। उदाहरण में खसरा 129 का हस्तांतरण नहीं है, इसलिए वहाँ A का 135 वर्ग मीटर के बराबर हिस्सा वैसा ही रहेगा। यदि प्रविष्टि A के अपने हिस्से के 1/8 की बात करती है, तो गणना का आधार अलग होगा।'
  },
} as const;

export function JamabandiWalkthrough({ language }: { language: 'en' | 'hi' }) {
  const t = copy[language];
  const unit = language === 'hi' ? 'वर्ग मीटर' : 'm²';

  return (
    <div className="mt-10 space-y-12">
      <section id="jamabandi-fields" className="scroll-mt-24" aria-labelledby="jamabandi-fields-title">
        <h2 id="jamabandi-fields-title" className="text-2xl sm:text-3xl">{t.fields}</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">{t.intro}</p>
        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold"><a className="text-primary underline underline-offset-4" href="https://himbhoomilmk.nic.in/viewNakal.aspx">{t.source}</a><a className="text-primary underline underline-offset-4" href="https://rajpatrahimachal.nic.in/OPENFILE1.aspx?ID=39%2FGAZETTE%2F2025-23%2F05%2F2025+&etype=SPECIAL">{t.gazette}</a></div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {examples.map(({ file, [language]: [title, caption] }) => (
            <figure key={file} className="overflow-hidden rounded-xl border bg-card shadow-sm">
              <Image src={`/images/jamabandi/${file}.webp`} width={640} height={430}
                sizes="(min-width: 928px) 430px, (min-width: 640px) calc((100vw - 3.25rem) / 2), calc(100vw - 2rem)" alt={title} className="h-auto w-full" />
              <figcaption className="border-t p-5">
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{caption}</p>
                <a href={`/images/jamabandi/${file}.webp`} aria-label={`${t.fullSize}: ${title}`} className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-lg border border-primary/25 bg-muted/30 px-3 py-2 text-sm font-semibold text-primary transition hover:border-primary/40 hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                  {t.fullSize}
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section id="jamabandi-share-calculation" className="scroll-mt-24 rounded-xl border bg-card p-5 sm:p-7" aria-labelledby="jamabandi-share-title">
        <h2 id="jamabandi-share-title" className="text-2xl sm:text-3xl">{t.units}</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">{t.metric}</p>
        <p className="mt-3 leading-relaxed text-muted-foreground">{t.share}</p>
        <div className="mt-6 overflow-x-auto rounded-lg border">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-muted/80 text-foreground">
              <tr>{t.headers.map(header => <th key={header} scope="col" className="p-3">{header}</th>)}</tr>
            </thead>
            <tbody>
              {[[3, 240, 135, 375], [5, 400, 225, 625]].map(([share, parcelOne, parcelTwo, total]) => (
                <tr key={share} className="border-b">
                  <th scope="row" className="p-3">{share}/8</th>
                  {[parcelOne, parcelTwo, total].map(value => <td key={value} className="p-3">{value} {unit}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50/70 p-4 text-sm leading-6 text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/25 dark:text-amber-100">{t.limits}</p>
        <h3 className="mt-6 text-lg font-semibold">{t.mutationHeading}</h3>
        <p className="mt-2 leading-7 text-muted-foreground">{t.mutation}</p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
          <Link className="font-semibold text-primary underline underline-offset-4" href="/converter">{t.converter}</Link>
          <Link className="font-semibold text-primary underline underline-offset-4" href="/check">{t.checker}</Link>
          <Link className="font-semibold text-primary underline underline-offset-4" href="/map">{t.map}</Link>
          <Link className="font-semibold text-primary underline underline-offset-4" href="/blog/7-documents-before-buying-land">{t.buyer}</Link>
        </div>
      </section>
    </div>
  );
}
