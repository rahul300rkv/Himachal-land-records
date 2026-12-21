export type LandingPage = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  answer: string;
  audience: string;
  localGuide: {
    title: string;
    body: string;
    checks: string[];
  };
  steps: string[];
  checks: string[];
  cta: { label: string; href: string };
  related: { label: string; href: string }[];
  faq: { question: string; answer: string }[];
};

export const LANDING_PAGES: LandingPage[] = [
  {
    slug: 'himachal-jamabandi-checker-online',
    title: 'Himachal Pradesh Jamabandi Online – Check Bhulekh & Nakal | HimLand Check',
    description: 'Check Himachal Pradesh Jamabandi and Bhulekh Himachal records through the official HimBhoomi portal. Find available land records by district, tehsil and revenue village, and understand how to obtain an issued Nakal.',
    h1: 'Check Himachal Pradesh Jamabandi Online',
    answer: 'Looking for Himachal land records or Bhulekh Himachal? Use the official HimBhoomi public-record service to find an available Jamabandi by district, tehsil, revenue village and record year. This page explains where to start, what details to keep ready and how an online view differs from an issued Nakal. Use the separate HimLand Check PDF checker only after you have a record file.',
    audience: 'For people who need to find an available Himachal Jamabandi Nakal and know which official service or guide to use next.',
    localGuide: {
      title: 'Match the exact revenue location',
      body: 'Choose the district, tehsil or sub-tehsil and revenue village shown by the official service. A nearby town or postal locality may not be the revenue-village name used in the record.',
      checks: ['District and tehsil match the property record', 'Revenue village is confirmed', 'Record year and Khata/Khasra details are copied accurately'],
    },
    steps: ['Open the official HimBhoomi public record service.', 'Select the district, tehsil, revenue village and an available Jamabandi year.', 'Review the available record and obtain an issued copy through the prescribed service when required.'],
    checks: ['Owner names and recorded shares', 'Khata/Khewat and full Khasra identifiers', 'Area and land classification', 'Remarks that refer to a mutation or underlying order'],
    cta: { label: 'Find a Jamabandi', href: '/search' },
    related: [
      { label: 'Read the illustrated Jamabandi guide', href: '/blog/how-to-read-jamabandi-khewat-khatauni-khasra' },
      { label: 'Understand mutation and Intkal', href: '/land-records/himachal-mutation-intkal-status' },
      { label: 'Search available records', href: '/search' },
      { label: 'Review a Jamabandi PDF', href: '/check' },
    ],
    faq: [
      { question: 'Does HimLand Check issue government Jamabandi copies?', answer: 'No. Use HimBhoomi or HimSeva for official records and issued copies. HimLand Check is an independent aid for understanding available information and reviewing a PDF you provide.' },
      { question: 'Can I search every land parcel in Himachal by owner name?', answer: 'A statewide owner-name search is not guaranteed. Available lookup options depend on the selected record and portal workflow; confirm the result using the revenue village and Khata/Khasra details.' },
      { question: 'Is an online record view a certified copy?', answer: 'Do not automatically treat an ordinary public view as an issued copy. Where an issued copy is required, obtain it through the relevant HimSeva or Lok Mitra Kendra process.' },
      { question: 'What if a village or year is missing?', answer: 'Some villages may be unavailable online because settlement operations or digitisation are incomplete. Confirm the current record with the local Patwari or Tehsil Revenue Office.' },
    ],
  },
  {
    slug: 'himachal-bhunaksha-khasra-map',
    title: 'Himachal Pradesh BhuNaksha Khasra Map | HimLand Check',
    description: 'Open a Himachal Pradesh BhuNaksha khasra map, compare parcel boundaries with Jamabandi and use the map as a location aid before a land transaction.',
    h1: 'Himachal Pradesh BhuNaksha Khasra map',
    answer: 'Himachal BhuNaksha helps locate a digitised khasra parcel within its revenue village and compare its outline with neighbouring parcels. Select the district, tehsil and village, enter the plot number, and compare the map with the Jamabandi or Patwari-certified tatima. The map is a location and boundary aid; it does not prove ownership, possession or legal access.',
    audience: 'For someone who has a khasra number and needs to see where the parcel sits in the village map.',
    localGuide: {
      title: 'A BhuNaksha result is village-specific',
      body: 'Kangra, Shimla, Mandi, Chamba and other districts contain many revenue villages with similar or transliterated names. The correct sequence is district, tehsil or sub-tehsil, village and then khasra number. If the map is empty, do not substitute a nearby village or assume that the parcel has no legal record; ask for a tatima or local field verification.',
      checks: ['Village name and sub-tehsil are verified', 'Khasra and sub-division notation match the Jamabandi', 'Roads, channels and neighbouring parcels are compared', 'Missing digital coverage is recorded as an uncertainty'],
    },
    steps: ['Select the official BhuNaksha location in order.', 'Enter the khasra or plot number exactly as written in the Jamabandi.', 'Compare the parcel shape, neighbouring plots, roads and landmarks with the record and tatima.'],
    checks: ['Khasra number and parcel outline', 'Relationship with neighbouring plots and roads', 'Differences between BhuNaksha, Jamabandi and tatima', 'Whether the map is available for the selected village'],
    cta: { label: 'Open the Khasra map', href: '/map' },
    related: [{ label: 'Check the Jamabandi', href: '/check' }, { label: 'Verify a plot', href: '/verify' }, { label: 'Read the boundary and tatima guide', href: '/blog/tatima-plot-map-boundary-access-check' }],
    faq: [
      { question: 'Does BhuNaksha prove ownership?', answer: 'No. It shows a cadastral parcel map. Ownership, shares, mutations and encumbrances must be checked in the Jamabandi and other official records.' },
      { question: 'What if a khasra map does not load?', answer: 'The village may have partial or unavailable digital coverage. Request a manual tatima or field verification from the Patwari.' },
    ],
  },
  {
    slug: 'himachal-mutation-intkal-status',
    title: 'Himachal Mutation and Intkal Status Check | HimLand Check',
    description: 'Understand sale, inheritance and other mutation or intkal entries in a Himachal land record and identify what needs verification.',
    h1: 'Check mutation and intkal entries in Himachal land records',
    answer: 'A mutation or intkal records a revenue entry such as sale, inheritance, gift, partition or mortgage. It helps explain how the record changed, but a mutation entry alone is not a title certificate. Check the mutation number, date, transferor, beneficiary, share or area and acceptance note against the deed and the latest certified Jamabandi.',
    audience: 'For buyers and heirs trying to understand how the names and shares in a Jamabandi changed over time.',
    localGuide: {
      title: 'Read an intkal in the context of the local record',
      body: 'A mutation number is meaningful only with its village, khata, khasra, acceptance date and revenue note. In a Kangra or Mandi record, for example, a later sale or inheritance entry may explain a change that is not yet reflected in an older Jamabandi owner block. Treat the entry as a chain to verify, not as a standalone ownership certificate.',
      checks: ['Mutation number belongs to the selected village and khata', 'Transferor, beneficiary and vahak wording are kept separate', 'Share or area is calculated from the note, not guessed', 'The deed, order or inheritance document is available'],
    },
    steps: ['Read the original Jamabandi owner block as the historical starting point.', 'Follow each accepted mutation in date order.', 'Separate transferors from beneficiaries and verify the stated share or area against the underlying deed.'],
    checks: ['Mutation number and accepted date', 'Transferor and beneficiary names', 'Share or area transferred', 'Mortgage, litigation and post-mutation changes'],
    cta: { label: 'Review a Jamabandi PDF', href: '/check' },
    related: [{ label: 'Verify a plot before purchase', href: '/verify' }, { label: 'Search records', href: '/search' }, { label: 'Read the Jamabandi guide', href: '/blog/how-to-read-jamabandi-khewat-khatauni-khasra' }],
    faq: [
      { question: 'Is mutation the same as registration?', answer: 'No. Registration and mutation are different processes. Mutation updates the revenue record and should be checked against the registered deed and the latest record.' },
      { question: 'Can old owners remain in a Jamabandi after a sale?', answer: 'Yes. A Jamabandi may reflect an earlier record year while later mutation remarks describe subsequent changes. Always check the latest certified record.' },
    ],
  },
  {
    slug: 'documents-before-buying-land-himachal',
    title: 'Documents to Check Before Buying Land in Himachal Pradesh',
    description: 'Use this Himachal land-buying checklist to compare Jamabandi, khasra, BhuNaksha, mutations, mortgage entries, litigation and Section 118 eligibility.',
    h1: 'Documents to check before buying land in Himachal Pradesh',
    answer: 'Before buying land in Himachal Pradesh, check the latest certified Jamabandi, khasra and khata details, mutation history, BhuNaksha or tatima, mortgage and charge entries, court or partition cases, land classification, access and Section 118 eligibility. No single online page proves clear title; the documents must agree and should be verified with the competent Revenue and registration authorities.',
    audience: 'For a buyer who is evaluating a specific plot rather than looking for general property advice.',
    localGuide: {
      title: 'Match the documents to the exact Himachal plot',
      body: 'A property advertisement may use a market, panchayat or nearby town name, while the revenue record uses a different village and tehsil. Before paying a token or signing an agreement, create one consistent identity for the property using district, tehsil, village, khata and khasra. Then compare the Jamabandi, mutation history, BhuNaksha or tatima, access and encumbrance information.',
      checks: ['Seller’s location description matches the revenue village', 'Latest Jamabandi is compared with earlier mutations', 'Map boundaries and physical access are inspected', 'Unresolved differences are documented before payment'],
    },
    steps: ['Record the exact district, tehsil, village, khata and khasra identifiers.', 'Compare the Jamabandi ownership and mutation chain with the plot map.', 'Ask the Patwari, Tehsil office and advocate to verify unresolved differences before paying or signing.'],
    checks: ['Latest certified Jamabandi or nakal', 'Khasra, khata, khewat and khatauni consistency', 'BhuNaksha, tatima, access and boundaries', 'Mutation, mortgage, litigation and Section 118 issues'],
    cta: { label: 'Start a plot verification', href: '/verify' },
    related: [{ label: 'Check a Jamabandi', href: '/check' }, { label: 'Open the BhuNaksha map', href: '/map' }, { label: 'View the full checklist', href: '/blog/7-documents-before-buying-land' }],
    faq: [
      { question: 'Is an online land record enough to buy land?', answer: 'No. Online records are useful for screening. Obtain certified records and verify title, access, possession, encumbrances, litigation and permissions before completing a transaction.' },
      { question: 'Why compare Jamabandi and BhuNaksha?', answer: 'Jamabandi describes the revenue record and shares, while BhuNaksha helps locate the parcel. A mismatch should be investigated rather than ignored.' },
    ],
  },
  {
    slug: 'section-118-land-purchase-himachal',
    title: 'Section 118 Himachal Land Purchase Check | HimLand Check',
    description: 'Understand the Section 118 eligibility question before buying land in Himachal Pradesh and identify the records and permissions to verify.',
    h1: 'Section 118 land-purchase check for Himachal Pradesh',
    answer: 'Section 118 of the Himachal Pradesh Tenancy and Land Reforms Act can restrict land transfers to non-agriculturists and may require permission or a qualifying exception. Treat this as a legal eligibility question, not a simple ownership check. Confirm the buyer’s status, land classification, proposed use and current government requirements with a qualified advocate and the competent authority.',
    audience: 'For a prospective buyer who has identified a plot and needs to assess whether a transaction can legally proceed.',
    localGuide: {
      title: 'Section 118 requires parcel-specific advice',
      body: 'The fact that land is in Kangra, Shimla, Solan or another Himachal district does not by itself answer the Section 118 question. The buyer’s status, land classification, proposed use, ownership structure and the current permission or exception must be considered together. Use the online record to prepare questions for the competent authority and advocate, not to make the legal decision alone.',
      checks: ['Land classification is read from the latest record', 'Buyer category and intended use are stated clearly', 'Any permission or exception is confirmed in writing', 'Registration is not treated as proof that every restriction was satisfied'],
    },
    steps: ['Check the land classification and recorded use in the Jamabandi.', 'Identify the buyer’s eligibility and proposed use under the current rules.', 'Obtain written professional and authority-level confirmation before entering the transaction.'],
    checks: ['Agricultural or non-agricultural classification', 'Buyer status and eligibility', 'Required permission or applicable exception', 'Consistency between Jamabandi, mutation and proposed use'],
    cta: { label: 'Check the plot record', href: '/verify' },
    related: [{ label: 'Read the Section 118 guide', href: '/blog/section-118-permission-himachal-land-buyers' }, { label: 'Check a Jamabandi', href: '/check' }, { label: 'Review land documents', href: '/blog/7-documents-before-buying-land' }],
    faq: [
      { question: 'Does HimLand Check decide Section 118 eligibility?', answer: 'No. It can surface land classification and record facts that may require attention, but eligibility and permission must be confirmed with the competent authority and a qualified advocate.' },
      { question: 'Can a seller’s promise overcome Section 118 restrictions?', answer: 'Do not rely on a private promise. Verify the applicable permission, exception and registration requirements before paying consideration.' },
    ],
  },
];

export function getLandingPage(slug: string) {
  return LANDING_PAGES.find((page) => page.slug === slug);
}

type HindiCopy = Omit<LandingPage, 'slug'>;

const HI_COPY: Record<string, HindiCopy> = {
  'himachal-jamabandi-checker-online': {
    title: 'हिमाचल प्रदेश जमाबंदी ऑनलाइन – भुलेख और नकल खोजें | HimLand Check',
    description: 'आधिकारिक HimBhoomi पोर्टल पर हिमाचल प्रदेश जमाबंदी और भुलेख रिकॉर्ड खोजें। जिला, तहसील और राजस्व गाँव से उपलब्ध रिकॉर्ड देखें और जारी नकल पाने की प्रक्रिया समझें।',
    h1: 'हिमाचल प्रदेश जमाबंदी ऑनलाइन खोजें',
    answer: 'हिमाचल प्रदेश की जमाबंदी या भुलेख रिकॉर्ड खोजने के लिए आधिकारिक HimBhoomi public-record सेवा का उपयोग करें। जिला, तहसील, राजस्व गाँव और उपलब्ध रिकॉर्ड वर्ष चुनकर नकल देखें। यह पेज खोज की तैयारी और ऑनलाइन दृश्य तथा जारी प्रति का अंतर समझाता है। PDF मिलने के बाद ही अलग HimLand Check checker का उपयोग करें।',
    audience: 'उन लोगों के लिए जिन्हें हिमाचल की उपलब्ध जमाबंदी नकल खोजनी है और अगली आधिकारिक सेवा या गाइड चुननी है।',
    localGuide: {
      title: 'सही राजस्व स्थान चुनें',
      body: 'आधिकारिक सेवा में जिला, तहसील/उप-तहसील और राजस्व गाँव चुनें। पास के शहर या डाक पते का नाम रिकॉर्ड में दर्ज राजस्व गाँव से अलग हो सकता है।',
      checks: ['जिला और तहसील रिकॉर्ड से मिलते हैं', 'राजस्व गाँव की पुष्टि की गई है', 'रिकॉर्ड वर्ष और खाता/खसरा विवरण सही लिखे हैं'],
    },
    steps: ['आधिकारिक HimBhoomi सार्वजनिक रिकॉर्ड सेवा खोलें।', 'जिला, तहसील, राजस्व गाँव और उपलब्ध जमाबंदी वर्ष चुनें।', 'उपलब्ध रिकॉर्ड देखें और आवश्यकता होने पर निर्धारित सेवा से जारी प्रति प्राप्त करें।'],
    checks: ['मालिकों के नाम और दर्ज हिस्से', 'खाता/खेवट और पूरा खसरा नंबर', 'क्षेत्रफल और भूमि की किस्म', 'इंतकाल या मूल आदेश का संदर्भ देने वाली टिप्पणियाँ'],
    cta: { label: 'जमाबंदी खोजें', href: '/search' },
    related: [
      { label: 'चित्रयुक्त जमाबंदी गाइड पढ़ें', href: '/blog/how-to-read-jamabandi-khewat-khatauni-khasra' },
      { label: 'इंतकाल और mutation समझें', href: '/land-records/himachal-mutation-intkal-status' },
      { label: 'उपलब्ध रिकॉर्ड खोजें', href: '/search' },
      { label: 'जमाबंदी PDF की समीक्षा करें', href: '/check' },
    ],
    faq: [
      { question: 'क्या HimLand Check सरकारी जमाबंदी जारी करता है?', answer: 'नहीं। आधिकारिक रिकॉर्ड और जारी प्रति के लिए HimBhoomi या HimSeva उपयोग करें। HimLand Check उपलब्ध जानकारी समझने और आपके दिए PDF की समीक्षा व्यवस्थित करने में मदद करता है।' },
      { question: 'क्या पूरे हिमाचल में मालिक के नाम से हर जमीन खोज सकते हैं?', answer: 'राज्यव्यापी मालिक-नाम खोज की गारंटी नहीं है। उपलब्ध विकल्प चुने गए रिकॉर्ड और पोर्टल प्रक्रिया पर निर्भर करते हैं; राजस्व गाँव और खाता/खसरा विवरण से परिणाम मिलाएँ।' },
      { question: 'क्या ऑनलाइन रिकॉर्ड दृश्य प्रमाणित प्रति है?', answer: 'साधारण सार्वजनिक दृश्य को अपने आप जारी प्रति न मानें। जहाँ जारी प्रति चाहिए, संबंधित HimSeva या लोकमित्र केंद्र प्रक्रिया से प्राप्त करें।' },
      { question: 'गाँव या वर्ष उपलब्ध न हो तो क्या करें?', answer: 'कुछ गाँव settlement operations या अधूरी digitisation के कारण ऑनलाइन उपलब्ध नहीं हो सकते। संबंधित पटवारी या तहसील राजस्व कार्यालय से वर्तमान रिकॉर्ड की पुष्टि करें।' },
    ],
  },
  'himachal-bhunaksha-khasra-map': {
    title: 'हिमाचल प्रदेश भू-नक्शा खसरा मैप | HimLand Check',
    description: 'हिमाचल भू-नक्शा में खसरा प्लॉट देखें और उसकी सीमा को जमाबंदी या ततीमा से मिलाएँ।',
    h1: 'हिमाचल प्रदेश भू-नक्शा खसरा मैप',
    answer: 'हिमाचल भू-नक्शा राजस्व गाँव में डिजिटल खसरा प्लॉट का स्थान और आसपास के प्लॉटों की सीमा देखने में सहायता करता है। जिला, तहसील और गाँव चुनकर खसरा नंबर दर्ज करें और मैप को जमाबंदी या पटवारी की प्रमाणित ततीमा से मिलाएँ। मैप स्वामित्व, कब्जे या रास्ते का कानूनी प्रमाण नहीं है।',
    audience: 'यह उन लोगों के लिए है जिनके पास खसरा नंबर है और वे गाँव के मैप में प्लॉट का स्थान देखना चाहते हैं।',
    localGuide: {
      title: 'भू-नक्शा का परिणाम गाँव-विशेष होता है',
      body: 'कांगड़ा, शिमला, मंडी और चंबा जैसे जिलों में मिलते-जुलते या अलग लिप्यंतरण वाले कई राजस्व गाँव हो सकते हैं। सही क्रम जिला, तहसील या उप-तहसील, गाँव और फिर खसरा नंबर है। मैप खाली हो तो पास का गाँव चुनकर निष्कर्ष न निकालें; ततीमा या स्थानीय मैदानी सत्यापन लें।',
      checks: ['गाँव और उप-तहसील की पुष्टि होती है', 'खसरा और उप-विभाजन जमाबंदी से मिलते हैं', 'सड़क, नाला और पड़ोसी प्लॉट मिलाए जाते हैं', 'डिजिटल कवरेज न मिलने को uncertainty माना जाता है'],
    },
    steps: ['आधिकारिक भू-नक्शा स्थान का क्रम सही चुनें।', 'जमाबंदी में लिखे खसरा नंबर को ठीक उसी रूप में दर्ज करें।', 'प्लॉट की सीमा, पड़ोसी प्लॉट, सड़क और स्थल-चिह्न को रिकॉर्ड और ततीमा से मिलाएँ।'],
    checks: ['खसरा नंबर और प्लॉट की सीमा', 'पड़ोसी प्लॉट और रास्तों से संबंध', 'भू-नक्शा, जमाबंदी और ततीमा में अंतर', 'चयनित गाँव में मैप की उपलब्धता'],
    cta: { label: 'खसरा मैप खोलें', href: '/map' },
    related: [{ label: 'जमाबंदी जाँचें', href: '/check' }, { label: 'प्लॉट सत्यापित करें', href: '/verify' }, { label: 'ततीमा और सीमा गाइड पढ़ें', href: '/blog/tatima-plot-map-boundary-access-check' }],
    faq: [{ question: 'क्या भू-नक्शा स्वामित्व साबित करता है?', answer: 'नहीं। यह कैडस्ट्रल प्लॉट मैप है। स्वामित्व, हिस्से, इंतकाल और बंधक की जाँच जमाबंदी और अन्य आधिकारिक रिकॉर्ड से करें।' }, { question: 'खसरा मैप लोड न हो तो क्या करें?', answer: 'गाँव में डिजिटल कवरेज अधूरा या अनुपलब्ध हो सकता है। पटवारी से मैनुअल ततीमा या मैदानी सत्यापन माँगें।' }],
  },
  'himachal-mutation-intkal-status': {
    title: 'हिमाचल इंतकाल और म्यूटेशन जाँच | HimLand Check',
    description: 'हिमाचल भूमि रिकॉर्ड में बिक्री, विरासत और अन्य इंतकाल प्रविष्टियों को समझें और जाँच योग्य बिंदु पहचानें।',
    h1: 'हिमाचल भूमि रिकॉर्ड में इंतकाल जाँचें',
    answer: 'इंतकाल या म्यूटेशन बिक्री, विरासत, उपहार, बँटवारे या बंधक जैसी राजस्व प्रविष्टि को दर्ज करता है। इससे रिकॉर्ड में बदलाव समझने में सहायता मिलती है, लेकिन अकेली इंतकाल प्रविष्टि स्वामित्व प्रमाणपत्र नहीं है। इंतकाल नंबर, तारीख, हस्तांतरक, लाभार्थी, हिस्सा या क्षेत्रफल और स्वीकृति टिप्पणी को deed और नवीनतम प्रमाणित जमाबंदी से मिलाएँ।',
    audience: 'यह उन खरीदारों और वारिसों के लिए है जो समझना चाहते हैं कि जमाबंदी में नाम और हिस्से समय के साथ कैसे बदले।',
    localGuide: {
      title: 'स्थानीय रिकॉर्ड के संदर्भ में इंतकाल पढ़ें',
      body: 'इंतकाल नंबर तभी अर्थपूर्ण है जब गाँव, खाता, खसरा, स्वीकृति तारीख और राजस्व टिप्पणी भी साथ पढ़ी जाए। कांगड़ा या मंडी के रिकॉर्ड में बाद की बिक्री या विरासत प्रविष्टि पुराने जमाबंदी मालिक ब्लॉक में न दिखने वाले बदलाव को समझा सकती है। इसे अकेला स्वामित्व प्रमाण न मानें।',
      checks: ['इंतकाल उसी गाँव और खाते का है', 'हस्तांतरक, लाभार्थी और वाहक शब्द अलग रखे जाते हैं', 'हिस्सा या क्षेत्रफल टिप्पणी से निकाला जाता है', 'deed, आदेश या विरासत दस्तावेज़ उपलब्ध है'],
    },
    steps: ['पुरानी जमाबंदी के मालिकों को ऐतिहासिक प्रारंभिक रिकॉर्ड मानें।', 'हर स्वीकृत इंतकाल को तारीख के क्रम में पढ़ें।', 'हस्तांतरक और लाभार्थी अलग करें तथा हिस्सा या क्षेत्रफल deed से मिलाएँ।'],
    checks: ['इंतकाल नंबर और स्वीकृति तारीख', 'हस्तांतरक और लाभार्थी के नाम', 'हस्तांतरित हिस्सा या क्षेत्रफल', 'बंधक, मुकदमा और बाद के बदलाव'],
    cta: { label: 'जमाबंदी PDF जाँचें', href: '/check' },
    related: [{ label: 'प्लॉट सत्यापित करें', href: '/verify' }, { label: 'रिकॉर्ड खोजें', href: '/search' }, { label: 'जमाबंदी गाइड पढ़ें', href: '/blog/how-to-read-jamabandi-khewat-khatauni-khasra' }],
    faq: [{ question: 'क्या इंतकाल और रजिस्ट्री एक ही हैं?', answer: 'नहीं। रजिस्ट्री और इंतकाल अलग प्रक्रियाएँ हैं। इंतकाल राजस्व रिकॉर्ड को अपडेट करता है और उसे registered deed तथा नवीनतम रिकॉर्ड से मिलाना चाहिए।' }, { question: 'बिक्री के बाद पुराने मालिक जमाबंदी में क्यों दिख सकते हैं?', answer: 'जमाबंदी किसी पुराने रिकॉर्ड वर्ष की हो सकती है, जबकि बाद की टिप्पणियाँ नए बदलाव बताती हैं। नवीनतम प्रमाणित रिकॉर्ड अवश्य जाँचें।' }],
  },
  'documents-before-buying-land-himachal': {
    title: 'हिमाचल में जमीन खरीदने से पहले दस्तावेज़ जाँचें',
    description: 'जमाबंदी, खसरा, भू-नक्शा, इंतकाल, बंधक, मुकदमे और धारा 118 की जाँच के लिए हिमाचल भूमि खरीद चेकलिस्ट।',
    h1: 'हिमाचल प्रदेश में जमीन खरीदने से पहले जाँचें',
    answer: 'हिमाचल में जमीन खरीदने से पहले नवीनतम प्रमाणित जमाबंदी, खसरा और खाता विवरण, इंतकाल इतिहास, भू-नक्शा या ततीमा, बंधक और charge entries, अदालत या बँटवारे के मामले, भूमि की किस्म, रास्ता और धारा 118 की पात्रता जाँचें। कोई एक ऑनलाइन पेज साफ title साबित नहीं करता; सभी दस्तावेज़ों का आपस में मिलना और राजस्व तथा पंजीकरण अधिकारियों से सत्यापन आवश्यक है।',
    audience: 'यह उस खरीदार के लिए है जो किसी विशेष प्लॉट का मूल्यांकन कर रहा है, केवल सामान्य जानकारी नहीं खोज रहा।',
    localGuide: {
      title: 'दस्तावेज़ों को उसी हिमाचली प्लॉट से मिलाएँ',
      body: 'विज्ञापन में बाजार, पंचायत या नज़दीकी शहर का नाम हो सकता है, जबकि राजस्व रिकॉर्ड में अलग गाँव और तहसील लिखी हो। token या agreement से पहले जिला, तहसील, गाँव, खाता और खसरा से संपत्ति की एक समान पहचान बनाएँ। फिर जमाबंदी, इंतकाल, भू-नक्शा या ततीमा, रास्ता और बंधक की जानकारी मिलाएँ।',
      checks: ['विक्रेता का स्थान-विवरण राजस्व गाँव से मिलता है', 'नवीनतम जमाबंदी पुराने इंतकाल से मिलती है', 'सीमा और वास्तविक रास्ता देखा जाता है', 'भुगतान से पहले अंतर लिखित रूप में दर्ज है'],
    },
    steps: ['जिला, तहसील, गाँव, खाता और खसरा नंबर लिख लें।', 'जमाबंदी के मालिक और इंतकाल श्रृंखला को प्लॉट मैप से मिलाएँ।', 'भुगतान या agreement से पहले पटवारी, तहसील कार्यालय और अधिवक्ता से अंतर की जाँच कराएँ।'],
    checks: ['नवीनतम प्रमाणित जमाबंदी या नकल', 'खसरा, खाता, खेवट और खतौनी की संगति', 'भू-नक्शा, ततीमा, रास्ता और सीमाएँ', 'इंतकाल, बंधक, मुकदमा और धारा 118'],
    cta: { label: 'प्लॉट सत्यापन शुरू करें', href: '/verify' },
    related: [{ label: 'जमाबंदी जाँचें', href: '/check' }, { label: 'भू-नक्शा खोलें', href: '/map' }, { label: 'पूरी चेकलिस्ट देखें', href: '/blog/7-documents-before-buying-land' }],
    faq: [{ question: 'क्या ऑनलाइन land record से जमीन खरीदना सुरक्षित है?', answer: 'नहीं। ऑनलाइन रिकॉर्ड screening के लिए उपयोगी हैं। खरीद से पहले प्रमाणित रिकॉर्ड, title, रास्ता, कब्जा, encumbrance, मुकदमा और permissions की जाँच करें।' }, { question: 'जमाबंदी और भू-नक्शा दोनों क्यों मिलाएँ?', answer: 'जमाबंदी राजस्व रिकॉर्ड और हिस्से बताती है, जबकि भू-नक्शा प्लॉट का स्थान और सीमा समझने में सहायता करता है। अंतर हो तो जाँच करें।' }],
  },
  'section-118-land-purchase-himachal': {
    title: 'हिमाचल धारा 118 भूमि खरीद जाँच | HimLand Check',
    description: 'हिमाचल प्रदेश में जमीन खरीदने से पहले धारा 118 की पात्रता, भूमि की किस्म और आवश्यक अनुमति से जुड़े प्रश्न समझें।',
    h1: 'हिमाचल में धारा 118 भूमि खरीद जाँच',
    answer: 'हिमाचल प्रदेश Tenancy and Land Reforms Act की धारा 118 गैर-कृषक को भूमि हस्तांतरण पर रोक लगा सकती है या अनुमति तथा किसी लागू अपवाद की आवश्यकता हो सकती है। इसे केवल स्वामित्व की जाँच न मानें। खरीदार की स्थिति, भूमि की किस्म, प्रस्तावित उपयोग और वर्तमान सरकारी आवश्यकताओं की पुष्टि योग्य अधिवक्ता तथा सक्षम प्राधिकारी से करें।',
    audience: 'यह उस संभावित खरीदार के लिए है जिसने प्लॉट पहचान लिया है और जानना चाहता है कि लेन-देन आगे बढ़ सकता है या नहीं।',
    localGuide: {
      title: 'धारा 118 के लिए प्लॉट-विशेष सलाह लें',
      body: 'भूमि कांगड़ा, शिमला, सोलन या किसी अन्य जिले में है, इससे अकेले धारा 118 का उत्तर नहीं मिलता। खरीदार की स्थिति, भूमि की किस्म, प्रस्तावित उपयोग, स्वामित्व संरचना और लागू permission या exception को साथ देखना पड़ता है। ऑनलाइन रिकॉर्ड से प्रश्न तैयार करें, अंतिम कानूनी निर्णय सक्षम प्राधिकारी और अधिवक्ता से लें।',
      checks: ['नवीनतम रिकॉर्ड से भूमि की किस्म पढ़ी जाती है', 'खरीदार की श्रेणी और उपयोग स्पष्ट हैं', 'permission या exception लिखित रूप में पुष्ट है', 'registration को सभी restrictions की पूर्ति न माना जाए'],
    },
    steps: ['जमाबंदी में भूमि की किस्म और दर्ज उपयोग देखें।', 'वर्तमान नियमों के अनुसार खरीदार की पात्रता और प्रस्तावित उपयोग जाँचें।', 'लेन-देन से पहले लिखित professional और authority-level पुष्टि लें।'],
    checks: ['कृषि या गैर-कृषि भूमि की किस्म', 'खरीदार की स्थिति और पात्रता', 'आवश्यक अनुमति या लागू अपवाद', 'जमाबंदी, इंतकाल और प्रस्तावित उपयोग की संगति'],
    cta: { label: 'प्लॉट रिकॉर्ड जाँचें', href: '/verify' },
    related: [{ label: 'धारा 118 गाइड पढ़ें', href: '/blog/section-118-permission-himachal-land-buyers' }, { label: 'जमाबंदी जाँचें', href: '/check' }, { label: 'भूमि दस्तावेज़ देखें', href: '/blog/7-documents-before-buying-land' }],
    faq: [{ question: 'क्या HimLand Check धारा 118 की पात्रता तय करता है?', answer: 'नहीं। यह भूमि की किस्म और रिकॉर्ड से जुड़े ध्यान योग्य तथ्य दिखा सकता है, लेकिन पात्रता और permission सक्षम प्राधिकारी तथा योग्य अधिवक्ता से निश्चित करें।' }, { question: 'क्या seller का आश्वासन धारा 118 की रोक को हटा सकता है?', answer: 'नहीं मानें। भुगतान से पहले लागू permission, exception और registration requirements की स्वतंत्र पुष्टि करें।' }],
  },
};

type LocalFaq = { question: string; answer: string };

const LOCAL_FAQS: Record<string, LocalFaq[]> = {
  'himachal-jamabandi-checker-online': [
    {
      question: 'How do I check a Jamabandi from Kangra, Palampur or another Himachal district?',
      answer: 'Start with the district, then choose the relevant tehsil or sub-tehsil and revenue village in the official record workflow. For a Kangra or Palampur record, confirm the village spelling and the khata or khasra details in the nakal before comparing the PDF or extracted result.',
    },
    {
      question: 'What if the village name appears differently in Hindi and English?',
      answer: 'Use the spelling shown in the official location selector and compare the village, tehsil and district together. Transliteration differences are common, but a different village or sub-tehsil should not be treated as the same record without confirmation from the Patwari or Tehsil office.',
    },
  ],
  'himachal-bhunaksha-khasra-map': [
    {
      question: 'Can I locate a Kangra or Palampur khasra on BhuNaksha?',
      answer: 'Yes, when the selected revenue village has published digital parcel coverage. Choose Kangra, the relevant tehsil or sub-tehsil and village, then enter the khasra exactly as shown in the Jamabandi. Availability can vary by village, so a missing map is not proof that the parcel does not exist.',
    },
    {
      question: 'Which location details are needed to find a Himachal plot map?',
      answer: 'You generally need the district, tehsil or sub-tehsil, revenue village and khasra or plot number. A locality, market name or nearby town such as Palampur is not always the revenue-village name, so match the official BhuNaksha selector before searching.',
    },
  ],
  'himachal-mutation-intkal-status': [
    {
      question: 'How can I understand a mutation entry for land in Kangra or Mandi?',
      answer: 'Read the mutation number, acceptance date, recorded parties, transferred share or area and the revenue officer’s note in sequence. Then compare the entry with the registered deed, inheritance document or order and obtain the latest certified Jamabandi for the relevant village.',
    },
    {
      question: 'Where should I verify an unclear Himachal mutation note?',
      answer: 'Verify it with the Patwari and the competent Tehsil or sub-tehsil revenue office for the village named in the record. Online extraction can help organise a long note, but it cannot replace the original mutation register, deed or certified revenue record.',
    },
  ],
  'documents-before-buying-land-himachal': [
    {
      question: 'What should a buyer check for a plot in Kangra, Shimla or another Himachal district?',
      answer: 'Check the latest certified Jamabandi, khata and khasra details, mutation chain, BhuNaksha or tatima, access, possession, mortgage or charge entries, court matters and Section 118 position. The district and tehsil determine which local revenue office and records should be consulted.',
    },
    {
      question: 'Does a plot near a Himachal town have the same record as the town name?',
      answer: 'Not necessarily. A property marketed as being near Shimla, Dharamshala, Palampur or Mandi may fall in a different revenue village and tehsil. Use the exact district, tehsil, village, khata and khasra identifiers from the official record rather than the marketing locality alone.',
    },
  ],
  'section-118-land-purchase-himachal': [
    {
      question: 'Does Section 118 apply in every Himachal district and village in the same way?',
      answer: 'Do not assume that a district, town or village name alone answers the question. The assessment depends on the buyer’s status, land classification, proposed use and the applicable law, permissions and exceptions. Confirm the position for the specific parcel with the competent authority and a qualified advocate.',
    },
    {
      question: 'Which local records help with a Section 118 land-purchase check?',
      answer: 'Use the latest Jamabandi for land classification and recorded use, the mutation history for changes, and the BhuNaksha or tatima for the parcel location. Then confirm the current permission process with the relevant district or tehsil authority before making a commitment.',
    },
  ],
};

const LOCAL_HI_FAQS: Record<string, LocalFaq[]> = {
  'himachal-jamabandi-checker-online': [
    {
      question: 'कांगड़ा, पालमपुर या हिमाचल के किसी अन्य जिले की जमाबंदी कैसे जाँचें?',
      answer: 'पहले जिला चुनें, फिर संबंधित तहसील या उप-तहसील और राजस्व गाँव चुनें। कांगड़ा या पालमपुर के रिकॉर्ड में गाँव की वर्तनी तथा नकल में दिए खाता या खसरा विवरण को PDF या निकली जानकारी से अवश्य मिलाएँ।',
    },
    {
      question: 'हिंदी और अंग्रेज़ी में गाँव का नाम अलग दिखाई दे तो क्या करें?',
      answer: 'आधिकारिक location selector में दिख रहे नाम से जिला, तहसील और गाँव तीनों मिलाएँ। लिप्यंतरण में अंतर सामान्य है, लेकिन अलग गाँव या उप-तहसील को पटवारी या तहसील कार्यालय से पुष्टि किए बिना एक ही रिकॉर्ड न मानें।',
    },
  ],
  'himachal-bhunaksha-khasra-map': [
    {
      question: 'क्या कांगड़ा या पालमपुर का खसरा भू-नक्शा में खोज सकते हैं?',
      answer: 'हाँ, यदि चुने गए राजस्व गाँव में डिजिटल प्लॉट कवरेज उपलब्ध है। कांगड़ा, संबंधित तहसील या उप-तहसील और गाँव चुनकर जमाबंदी में लिखा खसरा दर्ज करें। मैप उपलब्ध न होना इस बात का प्रमाण नहीं है कि प्लॉट मौजूद नहीं है।',
    },
    {
      question: 'हिमाचल में प्लॉट मैप खोजने के लिए कौन-सी जानकारी चाहिए?',
      answer: 'आमतौर पर जिला, तहसील या उप-तहसील, राजस्व गाँव और खसरा या प्लॉट नंबर चाहिए। पालमपुर जैसे नज़दीकी शहर का नाम हमेशा राजस्व गाँव का नाम नहीं होता, इसलिए आधिकारिक भू-नक्शा selector से सही गाँव मिलाएँ।',
    },
  ],
  'himachal-mutation-intkal-status': [
    {
      question: 'कांगड़ा या मंडी की भूमि के इंतकाल को कैसे समझें?',
      answer: 'इंतकाल नंबर, स्वीकृति तारीख, दर्ज पक्षों, हस्तांतरित हिस्से या क्षेत्रफल और राजस्व टिप्पणी को क्रम से पढ़ें। फिर उसे registered deed, विरासत दस्तावेज़ या आदेश और संबंधित गाँव की नवीनतम प्रमाणित जमाबंदी से मिलाएँ।',
    },
    {
      question: 'हिमाचल की अस्पष्ट इंतकाल टिप्पणी की पुष्टि कहाँ करें?',
      answer: 'रिकॉर्ड में दिए गाँव के संबंधित पटवारी और सक्षम तहसील या उप-तहसील राजस्व कार्यालय से पुष्टि करें। ऑनलाइन extraction लंबी टिप्पणी व्यवस्थित करने में सहायता कर सकता है, लेकिन मूल रजिस्टर, deed या प्रमाणित रिकॉर्ड का विकल्प नहीं है।',
    },
  ],
  'documents-before-buying-land-himachal': [
    {
      question: 'कांगड़ा, शिमला या हिमाचल के किसी अन्य जिले में प्लॉट खरीदने से पहले क्या जाँचें?',
      answer: 'नवीनतम प्रमाणित जमाबंदी, खाता-खसरा, इंतकाल श्रृंखला, भू-नक्शा या ततीमा, रास्ता, कब्जा, बंधक, charge entries, मुकदमे और धारा 118 की स्थिति जाँचें। जिला और तहसील से यह भी तय होता है कि किस स्थानीय राजस्व कार्यालय से सत्यापन करना है।',
    },
    {
      question: 'क्या हिमाचल के किसी शहर के पास का प्लॉट उसी शहर के नाम से दर्ज होता है?',
      answer: 'ज़रूरी नहीं। शिमला, धर्मशाला, पालमपुर या मंडी के पास बताया गया प्लॉट किसी अलग राजस्व गाँव और तहसील में हो सकता है। केवल marketing locality पर निर्भर न रहें; आधिकारिक जिला, तहसील, गाँव, खाता और खसरा पहचान मिलाएँ।',
    },
  ],
  'section-118-land-purchase-himachal': [
    {
      question: 'क्या धारा 118 हर हिमाचल जिले और गाँव में एक ही तरह लागू होती है?',
      answer: 'केवल जिले, शहर या गाँव के नाम से निष्कर्ष न निकालें। स्थिति खरीदार की श्रेणी, भूमि की किस्म, प्रस्तावित उपयोग और लागू कानून, permission तथा exceptions पर निर्भर करती है। संबंधित सक्षम प्राधिकारी और योग्य अधिवक्ता से विशेष प्लॉट की पुष्टि करें।',
    },
    {
      question: 'धारा 118 की भूमि खरीद जाँच में कौन-से स्थानीय रिकॉर्ड उपयोगी हैं?',
      answer: 'भूमि की किस्म और दर्ज उपयोग के लिए नवीनतम जमाबंदी, बदलावों के लिए इंतकाल इतिहास और स्थान के लिए भू-नक्शा या ततीमा देखें। भुगतान या commitment से पहले संबंधित जिला या तहसील प्राधिकारी से वर्तमान permission process की पुष्टि करें।',
    },
  ],
};

export function getLocalizedLandingPage(slug: string, locale: string): LandingPage | undefined {
  const page = getLandingPage(slug);
  if (!page) return undefined;
  const localized = locale === 'hi' ? { ...page, ...HI_COPY[slug] } : page;
  const faq = locale === 'hi' ? LOCAL_HI_FAQS[slug] : LOCAL_FAQS[slug];
  return faq?.length ? { ...localized, faq: [...localized.faq, ...faq] } : localized;
}
