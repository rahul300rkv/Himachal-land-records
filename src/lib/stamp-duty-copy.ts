const en = {

  marketHelp: 'Enter the assessed value for the whole property. The value used in the estimate varies by deed type; see the valuation explanation below.',
  considerationHelp: 'For a sale, the calculator uses the higher of market value and agreed price. For an indefinite lease, it uses the higher of market value and total lease amount.',
  earlierHelp: 'Enter the combined value of earlier sale deeds registered between this same purchaser and seller during the preceding 12 months, if applicable. Leave blank if none.',
  feeHelp: 'Leave blank to use the 2% estimate. Enter a Sub-Registrar quote only when you have one; it replaces the estimated registration fee in the result.',
  circleRateTitle: 'Need the notified circle rate?',
  circleRateText: 'Find the official district and Sub-Registrar Office notice on the MEGH circle-rate page. Check the applicable village, land category, rate unit and effective period before entering an assessed value.',
  circleRateLink: 'Find official circle-rate notices',
  section118Card: '12% applies to a conveyance or lease only when the State Government has actually granted permission under Section 118(2)(h).',
  familyGiftCard: '0.1% of market value, subject to a ₹5,000 minimum and ₹10,000 maximum for qualifying blood relatives or spouses.',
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
  rateNote: 'Once the applicable threshold is crossed, 8% applies to the entire value, not only the amount above the threshold. The one-year linked-deed provision can also affect the rate where the same purchaser and seller execute further sale deeds.',\n  thresholdNote: 'When the applicable ₹1 crore or ₹40 lakh threshold is crossed, 8% applies to the full value used for assessment.',\n  linkedDeedNote: 'Further sale deeds between the same purchaser and seller within the statutory one-year period may also affect the rate applied to earlier deeds.',
  examplesTitle: 'Illustrative stamp duty and registration fee examples',
  examples: [
    { label: 'Ordinary sale · Other-category buyer', title: '₹35 lakh ordinary sale to an other-category buyer', detail: 'Stamp duty at 6%: ₹2,10,000. Estimated registration fee at 2%: ₹70,000. Combined estimate: ₹2,80,000.' },
    { label: 'Ordinary sale · Woman buyer', title: '₹1.2 crore ordinary sale to a woman', detail: 'The threshold is crossed, so 8% applies to the full value: ₹9,60,000 stamp duty. Estimated registration fee: ₹2,40,000. Combined estimate: ₹12,00,000.' },
    { label: 'Family gift · Minimum duty', title: '₹35 lakh qualifying family gift', detail: '0.1% is ₹3,500, but the ₹5,000 minimum applies. Estimated registration fee: ₹70,000. Combined estimate: ₹75,000.' },
    { label: 'Family gift · Maximum duty', title: '₹1.2 crore qualifying family gift', detail: '0.1% is ₹12,000, but the ₹10,000 maximum applies. Estimated registration fee: ₹2,40,000. Combined estimate: ₹2,50,000.' }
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
  overview: 'How stamp duty and registration fees are calculated in Himachal Pradesh',
  overviewLead: 'The amount payable depends on two things: the type of deed and the value used for its assessment. The calculator separates stamp duty from the registration fee so you can see how each part is estimated.',
  overviewPoints: [
    { title: 'Value used for a sale deed', detail: 'The higher of the assessed market value and the agreed consideration is used.' },
    { title: 'Value used for a gift or lease', detail: 'A gift deed or fixed-term lease uses the assessed market value. A perpetual or indefinite lease uses the higher of the assessed market value and the total amount payable under the lease.' },
    { title: 'Registration fee', detail: 'For covered sale, gift and immovable-property lease deeds, the fee is 2%, subject to a ₹100 minimum and rounding to the nearest ₹10. Sale and gift fees use the applicable higher value; lease fees follow the value used to assess stamp duty.' },
    { title: 'Special cases', detail: 'A qualifying cultivation lease exempt under Article 35 may not follow the ordinary estimate. Confirm the applicable treatment and fee with the Sub-Registrar.' }
  ],
  overviewNote: 'This calculator provides an estimate based on the details entered. The registering office determines the final assessment and amount payable.',
  source: 'Himachal Pradesh e-Gazette, Act No. 17 of 2026, Schedule I-A',
  faqTitle: 'Frequently asked questions',
  faq: [
    ['What are the Himachal Pradesh stamp duty rates for sale deeds in 2026?', 'For an ordinary sale deed, the rate is 4% for a woman buyer on a value up to ₹1 crore and 6% for other buyers on a value up to ₹40 lakh. Once the applicable threshold is crossed, the rate becomes 8% on the full value. A transaction covered by the special Section 118(2)(h) permission rule is treated separately.'],
    ['How much stamp duty does a woman pay when buying property in Himachal Pradesh?', 'For an ordinary sale deed, a woman buyer pays 4% where the applicable value is up to ₹1 crore. If the value exceeds ₹1 crore, 8% applies to the entire value, not just the amount above ₹1 crore. The special 12% rule for a transaction permitted under Section 118(2)(h) can override the ordinary slab.'],
    ['Does 8% stamp duty apply only to the amount above the Himachal Pradesh limit?', 'No. When the applicable ₹1 crore or ₹40 lakh threshold is crossed, the 8% rate applies to the full value used for stamp-duty assessment. Also, further sale deeds between the same purchaser and seller within the statutory one-year period may trigger the linked-deed rule and affect the rate on earlier deeds.'],
    ['What is the stamp duty on a gift deed between family members in Himachal Pradesh?', 'A qualifying gift between blood relatives who share a common ancestor, or between spouses, attracts 0.1% of market value, subject to a minimum of ₹5,000 and a maximum of ₹10,000. The relationship and eligibility must meet the statutory conditions; an ordinary gift does not automatically qualify for this concession.'],
    ['How is stamp duty calculated on a lease deed in Himachal Pradesh?', 'For a fixed-term lease, the calculation uses the market value, the applicable rate and the lease term in years divided by 100. For a perpetual or indefinite lease, the assessment uses the higher of market value and the total lease amount. Certain cultivation leases may be exempt under Article 35, but eligibility should be confirmed with the Sub-Registrar.'],
    ['When does 12% stamp duty apply under Section 118(2)(h) in Himachal Pradesh?', 'The special 12% treatment applies to a conveyance or lease for which the State Government has actually granted permission under Section 118(2)(h) of the Himachal Pradesh Tenancy and Land Reforms Act. It is not a general rate for every non-agriculturist purchase. For a fixed-term lease, the statutory duration formula continues to apply.'],
    ['What are the property registration charges in Himachal Pradesh apart from stamp duty?', 'The Revenue Department notification dated 12 January 2012 provides a 2% registration fee for sale/conveyance, gift and immovable-property lease deeds, subject to a ₹100 minimum and rounding to the nearest ₹10. For sale and gift deeds, the fee is based on the applicable higher value; for leases, it follows the amount used to assess stamp duty. Registration fee is separate from stamp duty. Certain miscellaneous documents have a different fee schedule and are not calculated by this tool.']
  ],
};

export type StampDutyCopy = typeof en;

const hi: StampDutyCopy = {

  marketHelp: 'पूरी संपत्ति का आकलित मूल्य दर्ज करें। गणना में लिया जाने वाला मूल्य विलेख के प्रकार के अनुसार बदलता है; नीचे मूल्यांकन का विवरण देखें।',
  considerationHelp: 'बिक्री में बाजार मूल्य और तय कीमत में से अधिक राशि ली जाती है। अनिश्चित पट्टे में बाजार मूल्य और कुल पट्टा राशि में से अधिक राशि ली जाती है।',
  earlierHelp: 'यदि लागू हो, तो पिछले 12 महीनों में इसी खरीदार और विक्रेता के बीच पंजीकृत पुराने बिक्री विलेखों का संयुक्त मूल्य दर्ज करें। कोई पुराना विलेख न हो तो खाली छोड़ें।',
  feeHelp: '2% अनुमान के लिए खाली छोड़ें। उप-पंजीयक द्वारा बताया गया शुल्क तभी दर्ज करें जब उपलब्ध हो; इससे परिणाम में अनुमानित पंजीकरण शुल्क बदल जाएगा।',
  circleRateTitle: 'अधिसूचित सर्किल रेट चाहिए?',
  circleRateText: 'MEGH सर्किल रेट पेज पर जिले और उप-पंजीयक कार्यालय की आधिकारिक अधिसूचना खोजें। आकलित मूल्य दर्ज करने से पहले लागू गाँव, भूमि श्रेणी, दर की इकाई और प्रभावी अवधि जाँचें।',
  circleRateLink: 'आधिकारिक सर्किल रेट नोटिस खोजें',
  section118Card: '12% की दर तभी लागू होती है जब राज्य सरकार ने धारा 118(2)(h) के तहत हस्तांतरण या पट्टे के लिए वास्तव में अनुमति दी हो।',
  familyGiftCard: 'पात्र रक्त संबंधियों या पति-पत्नी के बीच उपहार पर बाजार मूल्य का 0.1%; न्यूनतम ₹5,000 और अधिकतम ₹10,000।',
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
  rateNote: 'लागू सीमा पार होने पर 8% केवल अतिरिक्त राशि पर नहीं, बल्कि पूरे मूल्य पर लगता है। एक वर्ष के भीतर उसी खरीदार और विक्रेता के बीच हुए आगे के बिक्री विलेख भी दर को प्रभावित कर सकते हैं।',\n  thresholdNote: 'लागू ₹1 करोड़ या ₹40 लाख की सीमा पार होने पर आकलन के पूरे मूल्य पर 8% दर लागू होती है।',\n  linkedDeedNote: 'एक वर्ष की वैधानिक अवधि में उसी खरीदार और विक्रेता के बीच हुए आगे के बिक्री विलेख, पुराने विलेखों पर लागू दर को भी प्रभावित कर सकते हैं।'
  examplesTitle: 'स्टाम्प शुल्क और पंजीकरण शुल्क के उदाहरण',
  examples: [
    { label: 'सामान्य बिक्री · अन्य श्रेणी का खरीदार', title: 'अन्य श्रेणी के खरीदार को ₹35 लाख की सामान्य बिक्री', detail: '6% स्टाम्प शुल्क: ₹2,10,000। 2% अनुमानित पंजीकरण शुल्क: ₹70,000। कुल अनुमान: ₹2,80,000।' },
    { label: 'सामान्य बिक्री · महिला खरीदार', title: 'महिला को ₹1.2 करोड़ की सामान्य बिक्री', detail: 'सीमा पार होने पर पूरे मूल्य पर 8%: ₹9,60,000 स्टाम्प शुल्क। अनुमानित पंजीकरण शुल्क: ₹2,40,000। कुल अनुमान: ₹12,00,000।' },
    { label: 'पारिवारिक उपहार · न्यूनतम शुल्क', title: '₹35 लाख का पात्र पारिवारिक उपहार', detail: '0.1% की राशि ₹3,500 है, लेकिन ₹5,000 न्यूनतम लागू होगा। अनुमानित पंजीकरण शुल्क: ₹70,000। कुल अनुमान: ₹75,000।' },
    { label: 'पारिवारिक उपहार · अधिकतम शुल्क', title: '₹1.2 करोड़ का पात्र पारिवारिक उपहार', detail: '0.1% की राशि ₹12,000 है, लेकिन ₹10,000 अधिकतम सीमा लागू होगी। अनुमानित पंजीकरण शुल्क: ₹2,40,000। कुल अनुमान: ₹2,50,000।' }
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
  overview: 'हिमाचल प्रदेश में स्टाम्प शुल्क और पंजीकरण शुल्क की गणना कैसे होती है',
  overviewLead: 'देय राशि विलेख के प्रकार और उसके मूल्यांकन के आधार पर तय होती है। यह कैलकुलेटर स्टाम्प शुल्क और पंजीकरण शुल्क को अलग-अलग दिखाता है, ताकि दोनों की गणना समझना आसान हो।',
  overviewPoints: [
    { title: 'बिक्री विलेख का मूल्यांकन', detail: 'आकलित बाजार मूल्य और तय प्रतिफल में से अधिक राशि ली जाती है।' },
    { title: 'उपहार और पट्टा विलेख का मूल्यांकन', detail: 'उपहार विलेख या निश्चित अवधि के पट्टे में आकलित बाजार मूल्य लिया जाता है। स्थायी या अनिश्चित अवधि के पट्टे में आकलित बाजार मूल्य और कुल देय पट्टा राशि में से अधिक राशि ली जाती है।' },
    { title: 'पंजीकरण शुल्क', detail: 'संबंधित बिक्री, उपहार और अचल संपत्ति के पट्टा विलेखों पर शुल्क 2% है; न्यूनतम ₹100 और निकटतम ₹10 तक पूर्णांकित। बिक्री और उपहार में लागू अधिक मूल्य तथा पट्टे में स्टाम्प शुल्क के आकलन वाला मूल्य आधार होता है।' },
    { title: 'विशेष मामले', detail: 'अनुच्छेद 35 के तहत छूट वाला पात्र कृषि पट्टा सामान्य अनुमान से अलग हो सकता है। लागू नियम और शुल्क उप-पंजीयक से पुष्ट करें।' }
  ],
  overviewNote: 'यह कैलकुलेटर दर्ज विवरण के आधार पर अनुमान देता है। अंतिम आकलन और देय राशि पंजीकरण कार्यालय निर्धारित करता है.',
  source: 'हिमाचल प्रदेश ई-राजपत्र, 2026 का अधिनियम संख्या 17, अनुसूची I-A',
  faqTitle: 'अक्सर पूछे जाने वाले सवाल',
  faq: [
    ['हिमाचल प्रदेश में 2026 में बिक्री विलेख पर स्टाम्प शुल्क की दर क्या है?', 'सामान्य बिक्री विलेख में महिला खरीदार के लिए ₹1 करोड़ तक 4% और अन्य खरीदारों के लिए ₹40 लाख तक 6% दर है। लागू सीमा पार होने पर पूरे मूल्य पर 8% लगता है। धारा 118(2)(h) की विशेष अनुमति वाले लेन-देन पर अलग नियम लागू होता है।'],
    ['हिमाचल प्रदेश में संपत्ति खरीदने पर महिला खरीदार को कितना स्टाम्प शुल्क देना होता है?', 'सामान्य बिक्री विलेख में महिला खरीदार के लिए ₹1 करोड़ तक 4% दर है। मूल्य ₹1 करोड़ से अधिक होने पर केवल अतिरिक्त राशि पर नहीं, बल्कि पूरे मूल्य पर 8% लगता है। धारा 118(2)(h) के तहत अनुमति वाले लेन-देन पर विशेष 12% नियम लागू हो सकता है।'],
    ['क्या हिमाचल प्रदेश में 8% स्टाम्प शुल्क केवल सीमा से ऊपर की राशि पर लगता है?', 'नहीं। लागू ₹1 करोड़ या ₹40 लाख की सीमा पार होने पर स्टाम्प शुल्क के लिए निर्धारित पूरे मूल्य पर 8% लगता है। एक वर्ष की वैधानिक अवधि में उसी खरीदार और विक्रेता के बीच हुए आगे के बिक्री विलेख भी पुराने विलेखों की दर को प्रभावित कर सकते हैं।'],
    ['हिमाचल प्रदेश में परिवार के सदस्यों के बीच उपहार विलेख पर कितना स्टाम्प शुल्क लगता है?', 'साझा पूर्वज वाले पात्र रक्त संबंधियों या पति-पत्नी के बीच उपहार पर बाजार मूल्य का 0.1% शुल्क लगता है। न्यूनतम ₹5,000 और अधिकतम ₹10,000 है। संबंध और पात्रता को कानून की शर्तें पूरी करनी होंगी; हर पारिवारिक उपहार को स्वतः यह छूट नहीं मिलती।'],
    ['हिमाचल प्रदेश में पट्टा विलेख पर स्टाम्प शुल्क की गणना कैसे होती है?', 'निश्चित अवधि के पट्टे में बाजार मूल्य, लागू दर और पट्टे के वर्षों को 100 से भाग देने वाले सूत्र के आधार पर गणना होती है। स्थायी या अनिश्चित पट्टे में बाजार मूल्य और कुल पट्टा राशि में से अधिक राशि ली जाती है। अनुच्छेद 35 के तहत कुछ कृषि पट्टों को छूट मिल सकती है; पात्रता उप-पंजीयक से जाँचें।'],
    ['हिमाचल प्रदेश में धारा 118(2)(h) के तहत 12% स्टाम्प शुल्क कब लगता है?', 'यह विशेष 12% प्रावधान उस हस्तांतरण या पट्टे पर लागू होता है जिसके लिए हिमाचल प्रदेश टेनेंसी एंड लैंड रिफॉर्म्स एक्ट की धारा 118(2)(h) के तहत राज्य सरकार ने वास्तव में अनुमति दी हो। यह हर गैर-कृषक की खरीद पर सामान्य दर नहीं है। निश्चित अवधि के पट्टे में अवधि का वैधानिक सूत्र लागू रहता है।'],
    ['हिमाचल प्रदेश में स्टाम्प शुल्क के अलावा संपत्ति पंजीकरण शुल्क कितना है?', 'राजस्व विभाग की 12 जनवरी 2012 की अधिसूचना के अनुसार बिक्री/हस्तांतरण, उपहार और अचल संपत्ति के पट्टा विलेख पर 2% पंजीकरण शुल्क है। न्यूनतम ₹100 है और राशि निकटतम ₹10 तक पूर्णांकित होती है। बिक्री और उपहार में शुल्क लागू उच्चतर मूल्य पर तथा पट्टे में स्टाम्प शुल्क के आकलन वाले मूल्य पर आधारित होता है। पंजीकरण शुल्क, स्टाम्प शुल्क से अलग है। कुछ विविध दस्तावेज़ों की दर अलग है और यह टूल उनकी गणना नहीं करता।']
  ],
};

export function getStampDutyCopy(locale: string) {
  return locale === 'hi' ? hi : en;
}