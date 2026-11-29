const OFFICIAL = {
  records: { en: 'eHimBhoomi land records', hi: 'ई-हिमभूमि भूमि रिकॉर्ड', url: 'https://himbhoomilmk.nic.in/viewlandrecords.aspx' },
  map: { en: 'Himachal BhuNaksha', hi: 'हिमाचल भू-नक्शा', url: 'https://bhunakshahp.nic.in/' },
  revenue: { en: 'Himachal Pradesh Revenue Department', hi: 'हिमाचल प्रदेश राजस्व विभाग', url: 'https://himachal.nic.in/revenue' },
} as const;

const COPY = {
  search: {
    en: ["What to match before using a result","Match the revenue village, Jamabandi year and record number to the document you are checking. If an online result and a paper copy disagree, ask for the current certified nakal and record which year each copy represents."],
    hi: ["नतीजे का उपयोग करने से पहले क्या मिलाएँ","राजस्व गाँव, जमाबंदी वर्ष और रिकॉर्ड नंबर को अपने दस्तावेज़ से मिलाएँ। ऑनलाइन नतीजे और कागज़ी प्रति में अंतर हो तो वर्तमान प्रमाणित नकल लें और दोनों प्रतियों का वर्ष लिखें।"],
    source: 'records',
  },
  check: {
    en: ["How to verify the extracted entries","Check the original PDF wherever a name, fraction or mutation entry affects your decision. An extracted recipient or transferred share should be traced to the relevant mutation note and compared with the certified record."],
    hi: ["निकाली गई प्रविष्टियों की पुष्टि कैसे करें","निर्णय पर असर डालने वाले नाम, हिस्से या इंतकाल की प्रविष्टि को मूल PDF में देखें। निकाले गए प्राप्तकर्ता या हस्तांतरित हिस्से को संबंधित इंतकाल टिप्पणी और प्रमाणित रिकॉर्ड से मिलाएँ।"],
    source: 'records',
  },
  map: {
    en: ["Where the parcel outlines come from","The parcel outlines come from Himachal BhuNaksha. Use the official viewer to compare the same village and full Khasra number. If the outline and the documents disagree, take both to the local revenue office."],
    hi: ["भूखंड की सीमाएँ कहाँ से आती हैं","भूखंड की सीमाएँ हिमाचल भू-नक्शा से आती हैं। आधिकारिक व्यूअर में उसी गाँव और पूरे खसरा नंबर को मिलाएँ। यदि सीमा और दस्तावेज़ में अंतर हो तो दोनों स्थानीय राजस्व कार्यालय में दिखाएँ।"],
    source: 'map',
  },
  reports: {
    en: ["Check the evidence behind a report flag","For a flagged mutation, compare its number and date with the underlying order or deed. For a flagged court matter, check the actual case order and confirm that it concerns the same parcel."],
    hi: ["रिपोर्ट में दिखाई गई चेतावनी की पुष्टि करें","चिह्नित इंतकाल के नंबर और तारीख को मूल आदेश या विलेख से मिलाएँ। चिह्नित मुकदमे का वास्तविक आदेश देखें और पुष्टि करें कि वह उसी भूखंड से संबंधित है।"],
    source: 'revenue',
  },
  verify: {
    en: ["Match each result to the same plot","Keep the revenue village and full Khasra number beside each check. Note the source, record date and any difference you still need to resolve before relying on the result."],
    hi: ["हर नतीजे को उसी भूखंड से मिलाएँ","हर जाँच के साथ राजस्व गाँव और पूरा खसरा नंबर रखें। नतीजे पर भरोसा करने से पहले स्रोत, रिकॉर्ड की तारीख और बाकी असंगतियाँ लिखें।"],
    source: 'revenue',
  },
  marketplace: {
    en: ["Verify listing details independently","Ask the seller for the revenue village, full Khasra number and current certified nakal. Compare the stated area and seller’s recorded share before arranging a payment."],
    hi: ["लिस्टिंग की जानकारी की स्वतंत्र पुष्टि करें","विक्रेता से राजस्व गाँव, पूरा खसरा नंबर और वर्तमान प्रमाणित नकल माँगें। भुगतान तय करने से पहले बताए गए क्षेत्रफल और विक्रेता के दर्ज हिस्से को मिलाएँ।"],
    source: 'records',
  },
} as const;

export function VerificationSource({ locale, tool }: { locale: string; tool: keyof typeof COPY }) {
  const language = locale === 'hi' ? 'hi' : 'en';
  const [title, body] = COPY[tool][language];
  const source = OFFICIAL[COPY[tool].source];

  return (
    <section className="mt-8 max-w-3xl border-t border-border pt-5" aria-labelledby="verification-source">
      <h2 id="verification-source" className="text-xl">{title}</h2>
      <p className="mt-2 leading-relaxed text-muted-foreground">{body}</p>
      <a className="mt-2 inline-flex min-h-10 items-center font-semibold text-primary underline underline-offset-4" href={source.url}>{source[language]}</a>
    </section>
  );
}
