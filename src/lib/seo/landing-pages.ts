export type LandingPage = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  answer: string;
  audience: string;
  steps: string[];
  checks: string[];
  cta: { label: string; href: string };
  related: { label: string; href: string }[];
  faq: { question: string; answer: string }[];
};

export const LANDING_PAGES: LandingPage[] = [
  {
    slug: 'himachal-jamabandi-checker-online',
    title: 'Check Himachal Jamabandi Online | HimLand Check',
    description: 'Check a Himachal Pradesh Jamabandi nakal, owners, khasra parcels, mutations and litigation notes before relying on a land record.',
    h1: 'Check Himachal Pradesh Jamabandi online',
    answer: 'To check a Himachal Jamabandi, use the official location details to identify the district, tehsil and village, then review the nakal for the khata, khasra, recorded owners, area, land classification, mutation entries and litigation notes. HimLand Check helps organise the record and highlights items that should be verified with the Revenue Department.',
    audience: 'For buyers, owners, heirs and professionals who already have a Jamabandi PDF or want to locate the correct record.',
    steps: ['Locate the record using the official district, tehsil and village sequence.', 'Upload the Jamabandi PDF to read its record fields and mutation remarks.', 'Compare the extracted owner and khasra information with the certified nakal before acting.'],
    checks: ['Recorded owner groups and shares', 'Khasra number, area and land classification', 'Inheritance, sale, mortgage and other mutation remarks', 'Pending litigation references and Section 118 questions'],
    cta: { label: 'Check a Jamabandi', href: '/check' },
    related: [{ label: 'Search Himachal records', href: '/search' }, { label: 'Verify a plot before purchase', href: '/verify' }, { label: 'Open the BhuNaksha map', href: '/map' }],
    faq: [
      { question: 'Is a HimLand Check report an official Jamabandi?', answer: 'No. It is an independent reading aid. Use the official portal or a certified copy from the Patwari or Tehsil office for legal reliance.' },
      { question: 'What should I compare in a Jamabandi?', answer: 'Compare the owner names and shares, khata and khasra numbers, area, land classification, possession, mutations, mortgage entries and litigation references.' },
    ],
  },
  {
    slug: 'himachal-bhunaksha-khasra-map',
    title: 'Himachal Pradesh BhuNaksha Khasra Map | HimLand Check',
    description: 'Open a Himachal Pradesh BhuNaksha khasra map, compare parcel boundaries with Jamabandi and use the map as a location aid before a land transaction.',
    h1: 'Himachal Pradesh BhuNaksha Khasra map',
    answer: 'Himachal BhuNaksha helps locate a digitised khasra parcel within its revenue village and compare its outline with neighbouring parcels. Select the district, tehsil and village, enter the plot number, and compare the map with the Jamabandi or Patwari-certified tatima. The map is a location and boundary aid; it does not prove ownership, possession or legal access.',
    audience: 'For someone who has a khasra number and needs to see where the parcel sits in the village map.',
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
    title: 'हिमाचल जमाबंदी ऑनलाइन जाँचें | HimLand Check',
    description: 'हिमाचल प्रदेश की जमाबंदी नकल में मालिक, खसरा, क्षेत्रफल, इंतकाल और मुकदमे से जुड़ी प्रविष्टियाँ जाँचें।',
    h1: 'हिमाचल प्रदेश की जमाबंदी ऑनलाइन जाँचें',
    answer: 'हिमाचल की जमाबंदी जाँचने के लिए जिला, तहसील और गाँव की सही जानकारी से रिकॉर्ड पहचानें। इसके बाद खाता, खसरा, दर्ज मालिक, क्षेत्रफल, भूमि की किस्म, इंतकाल और मुकदमे से जुड़ी प्रविष्टियाँ देखें। HimLand Check रिकॉर्ड को व्यवस्थित करने और जाँच योग्य बिंदु पहचानने में सहायता करता है; कानूनी उपयोग के लिए प्रमाणित नकल आवश्यक है।',
    audience: 'यह उन खरीदारों, मालिकों, वारिसों और पेशेवरों के लिए है जिनके पास जमाबंदी PDF है या जो सही रिकॉर्ड ढूँढना चाहते हैं।',
    steps: ['जिला, तहसील और गाँव के क्रम से रिकॉर्ड ढूँढें।', 'जमाबंदी PDF अपलोड करके उसके रिकॉर्ड और इंतकाल की टिप्पणियाँ पढ़ें।', 'कार्रवाई से पहले निकली जानकारी को प्रमाणित नकल से मिलाएँ।'],
    checks: ['दर्ज मालिकों के समूह और हिस्से', 'खसरा नंबर, क्षेत्रफल और भूमि की किस्म', 'विरासत, बिक्री, बंधक और अन्य इंतकाल टिप्पणियाँ', 'लंबित मुकदमे और धारा 118 से जुड़े प्रश्न'],
    cta: { label: 'जमाबंदी जाँचें', href: '/check' },
    related: [{ label: 'हिमाचल रिकॉर्ड खोजें', href: '/search' }, { label: 'प्लॉट का सत्यापन करें', href: '/verify' }, { label: 'भू-नक्शा खोलें', href: '/map' }],
    faq: [{ question: 'क्या HimLand Check की रिपोर्ट सरकारी जमाबंदी है?', answer: 'नहीं। यह स्वतंत्र संदर्भ-सहायता है। कानूनी भरोसे के लिए आधिकारिक पोर्टल या पटवारी/तहसील कार्यालय से प्रमाणित नकल लें।' }, { question: 'जमाबंदी में क्या मिलाना चाहिए?', answer: 'मालिकों के नाम और हिस्से, खाता-खसरा नंबर, क्षेत्रफल, भूमि की किस्म, कब्जा, इंतकाल, बंधक और मुकदमे की प्रविष्टियाँ मिलाएँ।' }],
  },
  'himachal-bhunaksha-khasra-map': {
    title: 'हिमाचल प्रदेश भू-नक्शा खसरा मैप | HimLand Check',
    description: 'हिमाचल भू-नक्शा में खसरा प्लॉट देखें और उसकी सीमा को जमाबंदी या ततीमा से मिलाएँ।',
    h1: 'हिमाचल प्रदेश भू-नक्शा खसरा मैप',
    answer: 'हिमाचल भू-नक्शा राजस्व गाँव में डिजिटल खसरा प्लॉट का स्थान और आसपास के प्लॉटों की सीमा देखने में सहायता करता है। जिला, तहसील और गाँव चुनकर खसरा नंबर दर्ज करें और मैप को जमाबंदी या पटवारी की प्रमाणित ततीमा से मिलाएँ। मैप स्वामित्व, कब्जे या रास्ते का कानूनी प्रमाण नहीं है।',
    audience: 'यह उन लोगों के लिए है जिनके पास खसरा नंबर है और वे गाँव के मैप में प्लॉट का स्थान देखना चाहते हैं।',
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
    steps: ['जमाबंदी में भूमि की किस्म और दर्ज उपयोग देखें।', 'वर्तमान नियमों के अनुसार खरीदार की पात्रता और प्रस्तावित उपयोग जाँचें।', 'लेन-देन से पहले लिखित professional और authority-level पुष्टि लें।'],
    checks: ['कृषि या गैर-कृषि भूमि की किस्म', 'खरीदार की स्थिति और पात्रता', 'आवश्यक अनुमति या लागू अपवाद', 'जमाबंदी, इंतकाल और प्रस्तावित उपयोग की संगति'],
    cta: { label: 'प्लॉट रिकॉर्ड जाँचें', href: '/verify' },
    related: [{ label: 'धारा 118 गाइड पढ़ें', href: '/blog/section-118-permission-himachal-land-buyers' }, { label: 'जमाबंदी जाँचें', href: '/check' }, { label: 'भूमि दस्तावेज़ देखें', href: '/blog/7-documents-before-buying-land' }],
    faq: [{ question: 'क्या HimLand Check धारा 118 की पात्रता तय करता है?', answer: 'नहीं। यह भूमि की किस्म और रिकॉर्ड से जुड़े ध्यान योग्य तथ्य दिखा सकता है, लेकिन पात्रता और permission सक्षम प्राधिकारी तथा योग्य अधिवक्ता से निश्चित करें।' }, { question: 'क्या seller का आश्वासन धारा 118 की रोक को हटा सकता है?', answer: 'नहीं मानें। भुगतान से पहले लागू permission, exception और registration requirements की स्वतंत्र पुष्टि करें।' }],
  },
};

export function getLocalizedLandingPage(slug: string, locale: string): LandingPage | undefined {
  const page = getLandingPage(slug);
  if (!page || locale !== 'hi') return page;
  return { ...page, ...HI_COPY[slug] };
}
