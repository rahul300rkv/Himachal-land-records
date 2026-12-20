const en = {

  marketHelp: 'Enter the assessed value for the whole property. The value used in the estimate varies by deed type; see the valuation explanation below.',
  considerationHelp: 'For a sale, the calculator uses the higher of market value and agreed price. For an indefinite lease, it uses the higher of market value and total lease amount.',
  earlierHelp: 'Enter the combined value of earlier sale deeds registered between this same purchaser and seller during the preceding 12 months, if applicable. Leave blank if none.',
  feeHelp: 'Leave blank to use the 2% estimate. Enter a Sub-Registrar quote only when you have one; it replaces the estimated registration fee in the result.',
  howTitle: 'How to use this calculator',
  howSteps: [
    'Choose the deed type: sale, gift or lease. Lease deeds also require a fixed-term or indefinite-term selection.',
    'Enter the assessed market value. Add the agreed price for a sale or the total lease amount for an indefinite lease.',
    'Complete only the details shown for that deed, such as buyer category, qualifying family gift, Section 118 permission, lease duration or linked earlier deeds.'
  ],
  ratesTitle: 'Himachal Pradesh stamp duty rates for sale and gift deeds',
  ratesIntro: 'For ordinary sale and gift deeds, the applicable rate depends on the buyer or recipient category and the value threshold.',
  categoryHead: 'Buyer category', thresholdHead: 'Value threshold', rateHead: 'Stamp duty rate',
  rateRows: [
    { category: 'Woman', threshold: 'Up to ₹1 crore', rate: '4%' },
    { category: 'Other buyer', threshold: 'Up to ₹40 lakh', rate: '6%' },
    { category: 'Either category', threshold: 'Above the applicable threshold', rate: '8% on the full value' }
  ],
  rateNote: 'Once the applicable threshold is crossed, 8% applies to the entire value, not only the amount above the threshold. The one-year linked-deed provision can also affect the rate where the same purchaser and seller execute further sale deeds.',
  examplesTitle: 'Illustrative stamp duty and registration fee examples',
  examples: [
    { title: '₹35 lakh ordinary sale to an other-category buyer', detail: 'Stamp duty at 6%: ₹2,10,000. Estimated registration fee at 2%: ₹70,000. Combined estimate: ₹2,80,000.' },
    { title: '₹1.2 crore ordinary sale to a woman', detail: 'The threshold is crossed, so 8% applies to the full value: ₹9,60,000 stamp duty. Estimated registration fee: ₹2,40,000. Combined estimate: ₹12,00,000.' },
    { title: '₹35 lakh qualifying family gift', detail: '0.1% is ₹3,500, but the ₹5,000 minimum applies. Estimated registration fee: ₹70,000. Combined estimate: ₹75,000.' },
    { title: '₹1.2 crore qualifying family gift', detail: '0.1% is ₹12,000, but the ₹10,000 maximum applies. Estimated registration fee: ₹2,40,000. Combined estimate: ₹2,50,000.' }
  ],
  section118Title: 'What does Section 118(2)(h) mean for stamp duty?',
  section118Text: 'This special treatment concerns a conveyance or lease for which the State Government has granted permission under Section 118(2)(h) of the Himachal Pradesh Tenancy and Land Reforms Act. The applicable 12% rate replaces the ordinary gender-based sale slabs for that permitted transaction. For a fixed-term lease, the statutory duration formula still applies. Select this option only when the relevant permission has actually been granted.',
  reviewed: 'Legal references reviewed: 20 December 2026. Rates and fee treatment should be reconfirmed with the Sub-Registrar before execution or payment.',
  registrationSource: 'Revenue Department notification dated 12 January 2012 — registration fee schedule',

  title: 'Himachal Pradesh Stamp Duty & Registration Charges Calculator',
  intro: 'Calculate Himachal Pradesh stamp duty and registration charges for sale, gift and lease deeds. Estimate stamp duty under the applicable schedule and the 2% registration fee, subject to deed-specific rules.',
  deed: 'Deed type', sale: 'Sale deed', gift: 'Gift deed', lease: 'Lease deed',
  term: 'Lease term', fixed: 'Fixed term', indefinite: 'Perpetual or indefinite',
  market: 'Assessed market value (₹)', consideration: 'Agreed purchase price (₹)',
  leaseAmount: 'Total amount payable under the lease (₹)', years: 'Lease term in years',
  family: 'Gift between blood relatives with a common ancestor or between spouses',
  section118: 'State permission granted under Section 118(2)(h)',
  exempt: 'Qualifying cultivation lease exempt under Article 35',
  recipient: 'Buyer or recipient category', woman: 'Woman', other: 'Other',
  earlier: 'Earlier sale-deed value between the same buyer and seller in the previous 12 months (₹, optional)',
  fee: 'Registration fee quoted by the Sub-Registrar (₹, optional; replaces the estimate)',
  result: 'Estimated charges', base: 'Value used', rate: 'Schedule rate', duty: 'Stamp duty',
  registration: 'Registration fee (2% of value)', registrationLease: 'Registration fee (2% estimate)', pending: 'Confirm with the Sub-Registrar or enter the quoted fee', registrationQuoted: 'Registration fee (quoted)', total: 'Combined estimate',
  linked: 'The one-year rule may also reprice earlier deeds at 8%. This estimate shows duty on the current deed. Ask the Sub-Registrar to calculate the adjustment.',
  empty: 'Enter a valid market value and complete the fields for your deed.',
  verify: 'Confirm the valuation, registration fee and any local surcharge or special treatment with the Sub-Registrar before payment.',
  overview: 'Stamp duty overview',
  overviewText: 'The value used depends on the deed. For a sale, the calculator uses the higher of assessed market value and agreed price; for a gift or fixed-term lease, it uses market value; for an indefinite lease, it uses the higher of market value and total lease amount. The Revenue Department notification sets a 2% registration fee for sale, gift and immovable-property lease deeds, subject to a ₹100 minimum and rounding to the nearest ₹10. For sale and gift deeds, the fee is calculated on the applicable higher value; for leases, it follows the amount used to assess stamp duty. Qualifying cultivation leases exempt from stamp duty need a Sub-Registrar quote.',
  source: 'Himachal Pradesh e-Gazette, Act No. 17 of 2026, Schedule I-A',
  faqTitle: 'Frequently asked questions',
  faq: [
    ['Which rate applies to an ordinary sale?', 'For women, the rate is 4% up to ₹1 crore. For other buyers, it is 6% up to ₹40 lakh. Above the applicable threshold, 8% applies to the full value. Linked deeds within one year can affect the threshold.'],
    ['How are gifts treated?', 'The standard thresholds also apply to gifts. Qualifying gifts between blood relatives or spouses use 0.1% of market value with a ₹5,000 minimum and ₹10,000 maximum.'],
    ['How are leases calculated?', 'For a fixed term, multiply the market value by the applicable rate and by the term in years divided by 100. For perpetual or indefinite leases, use the higher of market value and the total lease amount. Article 35 exempts certain cultivation leases. Confirm eligibility before selecting that option.'],
    ['When does the 12% rate apply?', 'It applies to sales and leases where the state granted permission under Section 118(2)(h). The rate applies regardless of gender. The fixed-term lease formula still uses the lease duration.'],
    ['How is the registration fee calculated?', 'The Revenue Department notification dated 12 January 2012 sets a 2% registration fee for conveyance/sale, gift and immovable-property lease deeds, subject to a ₹100 minimum and rounding to the nearest ₹10. The calculator estimates this for sale, gift and ordinary lease deeds. Qualifying cultivation leases exempt from stamp duty need confirmation from the Sub-Registrar. Listed miscellaneous documents such as partition, release, settlement, exchange, mortgage without possession and transfer of lease carry a separate 0.05% fee (minimum ₹100, maximum ₹1,000) and are not covered here. Stamp duty and registration fee are separate charges.']
  ],
};

export type StampDutyCopy = typeof en;

const hi: StampDutyCopy = {

  marketHelp: 'पूरी संपत्ति का आकलित मूल्य दर्ज करें। गणना में लिया जाने वाला मूल्य विलेख के प्रकार के अनुसार बदलता है; नीचे मूल्यांकन का विवरण देखें।',
  considerationHelp: 'बिक्री में बाजार मूल्य और तय कीमत में से अधिक राशि ली जाती है। अनिश्चित पट्टे में बाजार मूल्य और कुल पट्टा राशि में से अधिक राशि ली जाती है।',
  earlierHelp: 'यदि लागू हो, तो पिछले 12 महीनों में इसी खरीदार और विक्रेता के बीच पंजीकृत पुराने बिक्री विलेखों का संयुक्त मूल्य दर्ज करें। कोई पुराना विलेख न हो तो खाली छोड़ें।',
  feeHelp: '2% अनुमान के लिए खाली छोड़ें। उप-पंजीयक द्वारा बताया गया शुल्क तभी दर्ज करें जब उपलब्ध हो; इससे परिणाम में अनुमानित पंजीकरण शुल्क बदल जाएगा।',
  howTitle: 'इस कैलकुलेटर का उपयोग कैसे करें',
  howSteps: [
    'विलेख का प्रकार चुनें: बिक्री, उपहार या पट्टा। पट्टे के लिए निश्चित या अनिश्चित अवधि भी चुनें।',
    'आकलित बाजार मूल्य दर्ज करें। बिक्री के लिए तय कीमत या अनिश्चित पट्टे के लिए कुल पट्टा राशि भी भरें।',
    'केवल उसी विलेख पर लागू विवरण भरें—जैसे खरीदार की श्रेणी, पात्र पारिवारिक उपहार, धारा 118 की अनुमति, पट्टे की अवधि या पहले के जुड़े विलेख।'
  ],
  ratesTitle: 'हिमाचल प्रदेश में बिक्री और उपहार विलेख पर स्टाम्प शुल्क',
  ratesIntro: 'सामान्य बिक्री और उपहार विलेखों में दर खरीदार या प्राप्तकर्ता की श्रेणी और मूल्य सीमा पर निर्भर करती है।',
  categoryHead: 'खरीदार की श्रेणी', thresholdHead: 'मूल्य सीमा', rateHead: 'स्टाम्प शुल्क दर',
  rateRows: [
    { category: 'महिला', threshold: '₹1 करोड़ तक', rate: '4%' },
    { category: 'अन्य खरीदार', threshold: '₹40 लाख तक', rate: '6%' },
    { category: 'दोनों श्रेणियाँ', threshold: 'लागू सीमा से अधिक', rate: 'पूरे मूल्य पर 8%' }
  ],
  rateNote: 'लागू सीमा पार होने पर 8% केवल अतिरिक्त राशि पर नहीं, बल्कि पूरे मूल्य पर लगता है। एक वर्ष के भीतर उसी खरीदार और विक्रेता के बीच हुए आगे के बिक्री विलेख भी दर को प्रभावित कर सकते हैं।',
  examplesTitle: 'स्टाम्प शुल्क और पंजीकरण शुल्क के उदाहरण',
  examples: [
    { title: 'अन्य श्रेणी के खरीदार को ₹35 लाख की सामान्य बिक्री', detail: '6% स्टाम्प शुल्क: ₹2,10,000। 2% अनुमानित पंजीकरण शुल्क: ₹70,000। कुल अनुमान: ₹2,80,000।' },
    { title: 'महिला को ₹1.2 करोड़ की सामान्य बिक्री', detail: 'सीमा पार होने पर पूरे मूल्य पर 8%: ₹9,60,000 स्टाम्प शुल्क। अनुमानित पंजीकरण शुल्क: ₹2,40,000। कुल अनुमान: ₹12,00,000।' },
    { title: '₹35 लाख का पात्र पारिवारिक उपहार', detail: '0.1% की राशि ₹3,500 है, लेकिन ₹5,000 न्यूनतम लागू होगा। अनुमानित पंजीकरण शुल्क: ₹70,000। कुल अनुमान: ₹75,000।' },
    { title: '₹1.2 करोड़ का पात्र पारिवारिक उपहार', detail: '0.1% की राशि ₹12,000 है, लेकिन ₹10,000 अधिकतम सीमा लागू होगी। अनुमानित पंजीकरण शुल्क: ₹2,40,000। कुल अनुमान: ₹2,50,000।' }
  ],
  section118Title: 'स्टाम्प शुल्क में धारा 118(2)(h) का क्या अर्थ है?',
  section118Text: 'यह विशेष प्रावधान उस हस्तांतरण या पट्टे पर लागू होता है जिसके लिए हिमाचल प्रदेश टेनेंसी एंड लैंड रिफॉर्म्स एक्ट की धारा 118(2)(h) के तहत राज्य सरकार ने अनुमति दी हो। ऐसी अनुमति वाले लेन-देन पर 12% की दर सामान्य लिंग-आधारित बिक्री दरों के स्थान पर लागू होती है। निश्चित अवधि के पट्टे में अवधि का वैधानिक सूत्र लागू रहता है। यह विकल्प तभी चुनें जब संबंधित अनुमति वास्तव में मिली हो।',
  reviewed: 'कानूनी संदर्भों की समीक्षा: 20 दिसंबर 2026। विलेख या भुगतान से पहले दरों और शुल्क की उप-पंजीयक से पुष्टि करें।',
  registrationSource: 'राजस्व विभाग की 12 जनवरी 2012 की अधिसूचना — पंजीकरण शुल्क अनुसूची',

  title: 'हिमाचल प्रदेश स्टाम्प शुल्क और पंजीकरण शुल्क कैलकुलेटर',
  intro: 'बिक्री, उपहार और पट्टा विलेख के लिए हिमाचल प्रदेश का स्टाम्प शुल्क और पंजीकरण शुल्क अनुमानित करें। लागू अनुसूची के अनुसार स्टाम्प शुल्क और विलेख-विशिष्ट नियमों के अधीन 2% पंजीकरण शुल्क देखें।',
  deed: 'दस्तावेज़ का प्रकार', sale: 'बिक्री विलेख', gift: 'उपहार विलेख', lease: 'पट्टा विलेख',
  term: 'पट्टे की अवधि', fixed: 'निश्चित अवधि', indefinite: 'स्थायी या अनिश्चित अवधि',
  market: 'आकलित बाजार मूल्य (₹)', consideration: 'तय बिक्री मूल्य (₹)',
  leaseAmount: 'पट्टे के तहत कुल देय राशि (₹)', years: 'पट्टे की अवधि (वर्ष)',
  family: 'साझा पूर्वज वाले रक्त संबंधियों या पति-पत्नी के बीच उपहार',
  section118: 'धारा 118(2)(h) के तहत राज्य की अनुमति मिली है',
  exempt: 'अनुच्छेद 35 के तहत छूट वाला कृषि पट्टा',
  recipient: 'खरीदार या प्राप्तकर्ता की श्रेणी', woman: 'महिला', other: 'अन्य',
  earlier: 'पिछले 12 महीनों में उसी खरीदार और विक्रेता के बीच हुए पुराने बिक्री विलेखों का मूल्य (₹, वैकल्पिक)',
  fee: 'उप-पंजीयक द्वारा बताया गया पंजीकरण शुल्क (₹, वैकल्पिक; अनुमान के स्थान पर लागू)',
  result: 'अनुमानित शुल्क', base: 'गणना का आधार', rate: 'अनुसूची की दर', duty: 'स्टाम्प शुल्क',
  registration: 'पंजीकरण शुल्क (मूल्य का 2%)', registrationLease: 'पंजीकरण शुल्क (2% अनुमान)', pending: 'उप-पंजीयक से पुष्टि करें या बताया गया शुल्क दर्ज करें', registrationQuoted: 'पंजीकरण शुल्क (बताया गया)', total: 'कुल अनुमान',
  linked: 'एक वर्ष के नियम के तहत पुराने विलेखों पर भी 8% लग सकता है। यहां केवल मौजूदा विलेख का शुल्क दिखाया गया है। समायोजन की गणना उप-पंजीयक से कराएं।',
  empty: 'सही बाजार मूल्य और विलेख के लिए जरूरी विवरण दर्ज करें।',
  verify: 'भुगतान से पहले मूल्यांकन, पंजीकरण शुल्क और स्थानीय अधिभार या विशेष नियम की पुष्टि उप-पंजीयक से करें।',
  overview: 'स्टाम्प शुल्क का परिचय',
  overviewText: 'गणना का आधार विलेख के प्रकार पर निर्भर करता है। बिक्री में आकलित बाजार मूल्य और तय कीमत में से अधिक राशि; उपहार या निश्चित अवधि के पट्टे में बाजार मूल्य; और अनिश्चित पट्टे में बाजार मूल्य तथा कुल पट्टा राशि में से अधिक राशि ली जाती है। राजस्व विभाग की अधिसूचना बिक्री, उपहार और अचल संपत्ति के पट्टा विलेख पर 2% पंजीकरण शुल्क निर्धारित करती है; न्यूनतम ₹100 और निकटतम ₹10 तक पूर्णांकित। बिक्री और उपहार में लागू अधिक मूल्य पर तथा पट्टे में स्टाम्प शुल्क के आकलन वाले मूल्य पर पंजीकरण शुल्क लगता है। स्टाम्प शुल्क से छूट वाले पात्र कृषि पट्टे का शुल्क उप-पंजीयक से पुष्ट करें।',
  source: 'हिमाचल प्रदेश ई-राजपत्र, 2026 का अधिनियम संख्या 17, अनुसूची I-A',
  faqTitle: 'अक्सर पूछे जाने वाले सवाल',
  faq: [
    ['सामान्य बिक्री पर कौन-सी दर लगती है?', 'महिलाओं के लिए ₹1 करोड़ तक 4% और अन्य खरीदारों के लिए ₹40 लाख तक 6% है। लागू सीमा पार होने पर पूरे मूल्य पर 8% लगता है। एक वर्ष के भीतर जुड़े विलेख सीमा को प्रभावित कर सकते हैं।'],
    ['उपहार पर शुल्क कैसे लगता है?', 'सामान्य दर सीमाएं उपहार पर भी लागू होती हैं। पात्र रक्त संबंधियों या पति-पत्नी के बीच उपहार पर बाजार मूल्य का 0.1% लगता है। न्यूनतम ₹5,000 और अधिकतम ₹10,000 है।'],
    ['पट्टे का शुल्क कैसे निकलता है?', 'निश्चित अवधि के लिए बाजार मूल्य को लागू दर और वर्षों की संख्या ÷ 100 से गुणा करें। स्थायी या अनिश्चित पट्टे में बाजार मूल्य और कुल पट्टा राशि में से अधिक राशि लें। कृषि पट्टे की छूट चुनने से पहले पात्रता की पुष्टि करें।'],
    ['12% की दर कब लागू होती है?', 'राज्य सरकार द्वारा धारा 118(2)(h) के तहत अनुमति मिलने पर बिक्री और पट्टे पर यह दर लागू होती है। दर लिंग पर निर्भर नहीं है। निश्चित अवधि के पट्टे में अवधि का सूत्र लागू रहता है।'],
    ['पंजीकरण शुल्क कैसे निकलता है?', 'राजस्व विभाग की 12 जनवरी 2012 की अधिसूचना बिक्री/हस्तांतरण, उपहार और अचल संपत्ति के पट्टा विलेख पर 2% पंजीकरण शुल्क निर्धारित करती है; न्यूनतम ₹100 और निकटतम ₹10 तक पूर्णांकित। कैलकुलेटर बिक्री, उपहार और सामान्य पट्टा विलेख का अनुमान लगाता है। स्टाम्प शुल्क से छूट वाले पात्र कृषि पट्टे की पुष्टि उप-पंजीयक से करें। सूचीबद्ध विविध दस्तावेज़ों—जैसे बँटवारा, रिलीज़, सेटलमेंट, विनिमय, कब्जे के बिना बंधक और पट्टे का अंतरण—पर अलग 0.05% शुल्क है (न्यूनतम ₹100, अधिकतम ₹1,000); यह कैलकुलेटर उन्हें शामिल नहीं करता। स्टाम्प शुल्क और पंजीकरण शुल्क अलग हैं।']
  ],
};

export function getStampDutyCopy(locale: string) {
  return locale === 'hi' ? hi : en;
}