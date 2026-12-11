import type { Metadata } from 'next';
import { BookOpenText, ArrowRight, Search, FileSearch, MapPinned } from 'lucide-react';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/seo';
import { absoluteUrl } from '@/lib/utils';

type Props = { params: Promise<{ locale: string }> };
type Term = { term: string; hindi: string; meaning: string; relevance: string; caution?: string; category: string };

const TERMS: Record<'en' | 'hi', Term[]> = {
  en: [
    { term: 'Jamabandi (जमाबंदी)', hindi: 'जमाबंदी / अधिकार अभिलेख', category: 'Core record', meaning: 'The village-level Record of Rights that brings together recorded ownership, cultivation or possession details, khasra parcels, area, land classification and remarks for a particular period.', relevance: 'Check the revenue village, record year, owner shares, khasra entries and remarks together. A name in one column does not answer every question about title or physical possession.', caution: 'An online view or an old copy is not a substitute for the latest certified record and the underlying deeds.' },
    { term: 'Khewat (खेवट)', hindi: 'मालिकाना खाता', category: 'Core record', meaning: 'A traditional label used in many Jamabandis for the ownership holding/account in which proprietors and their recorded shares are grouped. Newer formats may label the corresponding field as Khata.', relevance: 'Read every co-owner and fractional share. Do not assume a seller owns the whole holding because their name appears in it.', caution: 'Column names and layouts can vary by record year and format.' },
    { term: 'Khata (खाता)', hindi: 'खाता / होल्डिंग खाता', category: 'Core record', meaning: 'The ownership holding/account label used in the notified newer Jamabandi layout. It groups the recorded proprietors and related land details.', relevance: 'Use the Khata number to follow the correct ownership account and compare it with the Khasra and Khatauni entries.', caution: 'Do not automatically treat a Khata as one physically separate plot.' },
    { term: 'Khatauni (खतौनी)', hindi: 'काश्त / किरायेदारी / कब्जे का खाता', category: 'Core record', meaning: 'An account associated with cultivation, tenancy or recorded occupation of land under the relevant holding. The exact entries and terminology depend on the record format.', relevance: 'Compare the cultivator or occupant entry with the proprietor entry; the person cultivating or occupying land may not be the recorded owner.', caution: 'A Khatauni entry alone does not establish vacant possession or settle a title dispute.' },
    { term: 'Khasra (खसरा)', hindi: 'सर्वे भूखंड संख्या', category: 'Core record', meaning: 'The identifier assigned to a surveyed parcel within a revenue estate or village. Its row may show area, land use/classification and links to the relevant accounts.', relevance: 'Match the exact number, sub-division, area and village across Jamabandi, map, deed and site documents.', caution: 'A khasra number without its revenue village and subdivision can be ambiguous.' },
    { term: 'Tatima (ततीमा)', hindi: 'भूखंड का पूरक / विभाजन नक्शा', category: 'Maps and boundaries', meaning: 'A supplementary cadastral sketch or map used to show a parcel, subdivision or change in parcel detail in the revenue record context.', relevance: 'Ask for the relevant tatima when only part of a khasra is being sold or when the on-ground shape or boundary needs to be reconciled.', caution: 'A screenshot or web map is not a substitute for the applicable official map and field demarcation.' },
    { term: 'Shajra (शजरा)', hindi: 'राजस्व गाँव का नक्शा', category: 'Maps and boundaries', meaning: 'A village cadastral map showing the layout and relationship of recorded parcels and other mapped features.', relevance: 'Use it with the correct village and khasra references to understand the parcel’s mapped setting.', caution: 'Map coverage, scale and revisions matter; it does not independently prove ownership or legal access.' },
    { term: 'Gair Mumkin (गैर मुमकिन)', hindi: 'गैर-मुमकिन / खेती के लिए अनुपयुक्त दर्ज भूमि', category: 'Land classification', meaning: 'A land-classification expression generally used for land recorded as not cultivable or not fit for ordinary cultivation, with the specific use often stated alongside it.', relevance: 'Read the complete classification, such as a path, building, watercourse or other use, rather than treating the words alone as a full description.', caution: 'The entry is not by itself a planning, building, forest or conversion permission.' },
    { term: 'Gair Mumkin Abadi (गैर मुमकिन आबादी)', hindi: 'आबादी / बस्ती के उपयोग में दर्ज भूमि', category: 'Land classification', meaning: 'A record description commonly associated with land used for habitation or settlement rather than ordinary cultivation.', relevance: 'Compare the entry with the actual site, village map, ownership account and applicable local permissions.', caution: 'The classification alone does not confirm building approval, ownership of a structure or unrestricted development rights.' },
    { term: 'Barani (बरानी)', hindi: 'वर्षा-आधारित / असिंचित कृषि भूमि', category: 'Land classification', meaning: 'Agricultural land whose cultivation is primarily dependent on rainfall rather than assured irrigation.', relevance: 'It helps interpret the recorded agricultural character and should be compared with the irrigation and land-use details in the record.', caution: 'Local record conventions and spelling can differ; confirm the entry in context.' },
    { term: 'Shamlat (शामलात)', hindi: 'सामुदायिक / साझा भूमि से जुड़ी प्रविष्टि', category: 'Land classification', meaning: 'A term used for common or jointly held village land in some revenue contexts; the legal character depends on the exact entry, history and applicable law.', relevance: 'Investigate the recorded proprietors, shares, vesting or management status and any applicable orders before relying on a claim.', caution: 'Do not assume every land entry containing “Shamlat” is freely saleable private land.' },
    { term: 'Banjar (बंजर)', hindi: 'परती / अनुपजाऊ या खाली पड़ी भूमि', category: 'Land classification', meaning: 'A land description commonly associated with land left uncultivated or lying fallow; the precise sub-classification may add important detail.', relevance: 'Read the full land-class entry and compare it with current use, possession and any restrictions.', caution: '“Banjar” does not automatically mean government land or land without an owner.' },
    { term: 'Ghasni (घासनी)', hindi: 'घास उगने / चराई से जुड़ी भूमि', category: 'Land classification', meaning: 'A local revenue description commonly associated with grass-growing or grazing land.', relevance: 'Check whether the parcel is privately recorded, common, or subject to a specific use or restriction.', caution: 'The word alone does not settle access, grazing rights or transferability.' },
    { term: 'Abadi Deh (आबादी देह)', hindi: 'गाँव की आबादी वाला क्षेत्र', category: 'Land classification', meaning: 'The inhabited settlement area of a revenue village, as distinguished from its agricultural fields in common usage.', relevance: 'Check the exact parcel record, map and applicable local or planning requirements when a property is described as being in Abadi Deh.', caution: 'The label alone is not proof of title, regularisation or building permission.' },
    { term: 'Intkal / Mutation (इंतकाल / म्यूटेशन)', hindi: 'राजस्व रिकॉर्ड में बदलाव की प्रविष्टि', category: 'Changes and proceedings', meaning: 'A revenue-record entry process that records a reported change such as sale, inheritance, gift, partition or another event affecting recorded rights.', relevance: 'Trace the mutation number, date, parties, order and whether it was sanctioned, rejected or remains pending; compare it with the underlying deed or order.', caution: 'Mutation is not the same as registration and does not by itself create or conclusively prove title.' },
    { term: 'Takseem (तकसीम)', hindi: 'बँटवारा / विभाजन', category: 'Changes and proceedings', meaning: 'Partition or division of jointly held land or shares, through the applicable legal or revenue process.', relevance: 'Check the partition order, finality, resulting khasra numbers, tatima and updated revenue entries.', caution: 'A private family sketch or informal boundary agreement may not be a sanctioned partition.' },
    { term: 'Nishandehi (निशानदेही)', hindi: 'राजस्व भूमि की मौके पर सीमा पहचान', category: 'Maps and boundaries', meaning: 'A field process for identifying or marking the boundary of a parcel with reference to revenue records and maps.', relevance: 'Useful when the boundary on the ground is disputed or unclear; keep the application, notice, report and map references.', caution: 'A digital map view is not a substitute for official field demarcation.' },
    { term: 'Rasta (रास्ता)', hindi: 'रास्ता / मार्ग', category: 'Maps and boundaries', meaning: 'A path or access-way entry or feature that may appear in a revenue record or cadastral map.', relevance: 'Check the exact map alignment, recorded status, width and any easement or right-of-way documents before assuming legal access.', caution: 'A visible track or map line does not automatically establish a legally enforceable access right.' },
  ],
  hi: [
    { term: 'जमाबंदी (Jamabandi)', hindi: 'अधिकार अभिलेख', category: 'मूल राजस्व रिकॉर्ड', meaning: 'राजस्व गाँव का अधिकार अभिलेख, जिसमें दर्ज मालिकों, काश्त/कब्जे, खसरा भूखंडों, क्षेत्रफल, भूमि की किस्म और टिप्पणी जैसी जानकारी एक अवधि के लिए दी जाती है।', relevance: 'गाँव, जमाबंदी वर्ष, मालिकों के हिस्से, खसरा और कैफियत साथ पढ़ें। केवल एक कॉलम में नाम होने से मालिकाना हक या मौके का कब्जा पूरी तरह स्पष्ट नहीं होता।', caution: 'ऑनलाइन दृश्य या पुरानी प्रति नवीनतम प्रमाणित नकल और मूल दस्तावेजों का विकल्प नहीं है।' },
    { term: 'खेवट (Khewat)', hindi: 'मालिकाना खाता', category: 'मूल राजस्व रिकॉर्ड', meaning: 'कई पुरानी जमाबंदियों में मालिकाना खाते के लिए प्रयुक्त पारंपरिक शब्द, जिसमें दर्ज मालिक और उनके हिस्से समूहित होते हैं। नए प्रारूप में संबंधित खाना “खाता” कहलाया जा सकता है।', relevance: 'सभी सह-मालिकों और उनके अंश पढ़ें। केवल नाम दर्ज होने से विक्रेता पूरे खाते का मालिक नहीं हो जाता।', caution: 'कॉलम का नाम और क्रम रिकॉर्ड के वर्ष व प्रारूप के अनुसार बदल सकता है।' },
    { term: 'खाता (Khata)', hindi: 'मालिकाना होल्डिंग खाता', category: 'मूल राजस्व रिकॉर्ड', meaning: 'नए अधिसूचित जमाबंदी प्रारूप में प्रयुक्त मालिकाना खाते का नाम, जिसमें दर्ज मालिक और संबंधित भूमि विवरण आते हैं।', relevance: 'सही मालिकाना खाते को पहचानने और खसरा व खतौनी प्रविष्टियों से मिलाने के लिए खाता नंबर देखें।', caution: 'खाते को अपने-आप एक अलग भौतिक प्लॉट न मानें।' },
    { term: 'खतौनी (Khatauni)', hindi: 'काश्त / किरायेदारी / कब्जे का खाता', category: 'मूल राजस्व रिकॉर्ड', meaning: 'संबंधित मालिकाना खाते के अधीन काश्त, किरायेदारी या दर्ज कब्जे से जुड़ा खाता। इसका सटीक अर्थ रिकॉर्ड के प्रारूप और प्रविष्टि पर निर्भर करता है।', relevance: 'काश्तकार या कब्जाधारी का नाम मालिक वाले कॉलम से मिलाएँ; जमीन पर खेती या कब्जा करने वाला व्यक्ति दर्ज मालिक से अलग हो सकता है।', caution: 'खतौनी की प्रविष्टि अकेले खाली कब्जा या निर्विवाद मालिकाना हक सिद्ध नहीं करती।' },
    { term: 'खसरा (Khasra)', hindi: 'सर्वे भूखंड संख्या', category: 'मूल राजस्व रिकॉर्ड', meaning: 'राजस्व गाँव के भीतर सर्वे किए गए भूखंड की पहचान संख्या। संबंधित पंक्ति में क्षेत्रफल, भूमि वर्ग और खाते से जुड़ी जानकारी हो सकती है।', relevance: 'जमाबंदी, नक्शे, डीड और मौके पर नंबर, उप-विभाजन, क्षेत्रफल तथा गाँव का मिलान करें।', caution: 'राजस्व गाँव और उप-विभाजन के बिना खसरा नंबर अस्पष्ट हो सकता है।' },
    { term: 'ततीमा (Tatima)', hindi: 'पूरक / विभाजन नक्शा', category: 'नक्शे और सीमाएँ', meaning: 'राजस्व रिकॉर्ड के संदर्भ में किसी भूखंड, उसके उप-विभाजन या बदलाव को दिखाने वाला पूरक नक्शा या रेखाचित्र।', relevance: 'जब खसरे का केवल एक हिस्सा बेचा जा रहा हो या मौके की सीमा मिलानी हो, तो संबंधित ततीमा माँगें।', caution: 'स्क्रीनशॉट या वेब मैप लागू आधिकारिक नक्शे और मौके की निशानदेही का विकल्प नहीं है।' },
    { term: 'शजरा (Shajra)', hindi: 'राजस्व गाँव का नक्शा', category: 'नक्शे और सीमाएँ', meaning: 'राजस्व गाँव का कैडस्ट्रल नक्शा, जिसमें दर्ज भूखंडों और अन्य नक्शे की विशेषताओं का स्थानिक संबंध दिखता है।', relevance: 'सही गाँव और खसरा संदर्भ के साथ इसे पढ़कर भूखंड की नक्शे में स्थिति समझें।', caution: 'नक्शे की उपलब्धता, पैमाना और संशोधन महत्त्वपूर्ण हैं; यह अकेले मालिकाना हक या कानूनी रास्ता सिद्ध नहीं करता।' },
    { term: 'गैर मुमकिन (Gair Mumkin)', hindi: 'खेती के लिए अनुपयुक्त दर्ज भूमि', category: 'भूमि की किस्म', meaning: 'भूमि वर्ग का ऐसा शब्द जो सामान्यतः ऐसी भूमि के लिए आता है जिसे साधारण खेती योग्य नहीं माना गया हो। इसके साथ वास्तविक उपयोग—जैसे रास्ता, भवन या जलस्रोत—भी दर्ज हो सकता है।', relevance: 'पूरा भूमि-वर्ग पढ़ें; केवल “गैर मुमकिन” शब्द से जमीन का विशिष्ट उपयोग तय न करें।', caution: 'यह प्रविष्टि अपने-आप भवन, योजना, वन या भूमि उपयोग परिवर्तन की अनुमति नहीं है।' },
    { term: 'गैर मुमकिन आबादी (Gair Mumkin Abadi)', hindi: 'आवासीय / बस्ती उपयोग में दर्ज भूमि', category: 'भूमि की किस्म', meaning: 'राजस्व रिकॉर्ड में सामान्यतः खेती के बजाय आवास या बस्ती के उपयोग से जुड़ी भूमि का वर्णन।', relevance: 'प्रविष्टि को मौके की स्थिति, गाँव के नक्शे, मालिकाना खाते और लागू अनुमतियों से मिलाएँ।', caution: 'यह शब्द अकेले भवन स्वीकृति, संरचना का मालिकाना हक या असीमित निर्माण अधिकार सिद्ध नहीं करता।' },
    { term: 'बरानी (Barani)', hindi: 'वर्षा-आधारित / असिंचित कृषि भूमि', category: 'भूमि की किस्म', meaning: 'ऐसी कृषि भूमि जिसकी खेती मुख्यतः वर्षा पर निर्भर हो, न कि सुनिश्चित सिंचाई पर।', relevance: 'यह दर्ज कृषि प्रकृति समझने में मदद करता है; इसे सिंचाई और भूमि-वर्ग के अन्य विवरणों के साथ पढ़ें।', caution: 'स्थानीय रिकॉर्ड में शब्द और वर्तनी बदल सकती है; संदर्भ सहित पुष्टि करें।' },
    { term: 'शामलात (Shamlat)', hindi: 'सामुदायिक / साझा भूमि से जुड़ी प्रविष्टि', category: 'भूमि की किस्म', meaning: 'कुछ राजस्व संदर्भों में साझा या गाँव की सामुदायिक भूमि के लिए प्रयुक्त शब्द; इसका कानूनी स्वरूप वास्तविक प्रविष्टि, इतिहास और लागू कानून पर निर्भर करता है।', relevance: 'दर्ज मालिकों, हिस्सों, निहित/प्रबंधन स्थिति और लागू आदेशों की जाँच किए बिना बिक्री के दावे पर भरोसा न करें।', caution: 'हर “शामलात” प्रविष्टि वाली जमीन को स्वतंत्र रूप से बिकाऊ निजी भूमि न मानें।' },
    { term: 'बंजर (Banjar)', hindi: 'परती / खाली पड़ी भूमि', category: 'भूमि की किस्म', meaning: 'ऐसी भूमि का सामान्य वर्णन जो खेती में न हो या परती पड़ी हो; इसके उप-वर्ग में अतिरिक्त अर्थ हो सकता है।', relevance: 'पूरा भूमि-वर्ग पढ़ें और वर्तमान उपयोग, कब्जे तथा किसी प्रतिबंध से मिलाएँ।', caution: '“बंजर” होने से जमीन अपने-आप सरकारी या मालिक-विहीन नहीं हो जाती।' },
    { term: 'घासनी (Ghasni)', hindi: 'घास / चराई से जुड़ी भूमि', category: 'भूमि की किस्म', meaning: 'स्थानीय राजस्व शब्द, जो सामान्यतः घास उगने या चराई से जुड़ी भूमि के लिए प्रयुक्त होता है।', relevance: 'देखें कि भूखंड निजी खाते में दर्ज है, साझा है या किसी विशेष उपयोग/प्रतिबंध के अधीन है।', caution: 'यह शब्द अकेले रास्ते, चराई अधिकार या हस्तांतरण की अनुमति तय नहीं करता।' },
    { term: 'आबादी देह (Abadi Deh)', hindi: 'गाँव का आबादी क्षेत्र', category: 'भूमि की किस्म', meaning: 'राजस्व गाँव का बसा हुआ क्षेत्र, जिसे आम बोलचाल में कृषि खेतों से अलग समझा जाता है।', relevance: 'ऐसी जमीन के दावे पर सही भूखंड रिकॉर्ड, नक्शा और स्थानीय/योजना संबंधी नियम जाँचें।', caution: 'यह नाम अकेले मालिकाना हक, नियमितीकरण या निर्माण अनुमति का प्रमाण नहीं है।' },
    { term: 'इंतकाल / म्यूटेशन (Intkal / Mutation)', hindi: 'राजस्व रिकॉर्ड में बदलाव की प्रविष्टि', category: 'बदलाव और कार्यवाही', meaning: 'बिक्री, विरासत, उपहार, बँटवारे या अन्य अधिकार परिवर्तन की सूचना पर राजस्व रिकॉर्ड में दर्ज की जाने वाली प्रविष्टि/प्रक्रिया।', relevance: 'इंतकाल नंबर, तारीख, पक्षकार, आदेश और स्वीकृत/अस्वीकृत/लंबित स्थिति देखें; मूल डीड या आदेश से मिलाएँ।', caution: 'इंतकाल रजिस्ट्री से अलग है और अकेले मालिकाना हक पैदा या निर्णायक रूप से सिद्ध नहीं करता।' },
    { term: 'तकसीम (Takseem)', hindi: 'बँटवारा / विभाजन', category: 'बदलाव और कार्यवाही', meaning: 'संयुक्त रूप से दर्ज भूमि या हिस्सों का लागू कानूनी या राजस्व प्रक्रिया के तहत विभाजन।', relevance: 'बँटवारा आदेश, उसकी अंतिम स्थिति, नए खसरा नंबर, ततीमा और अद्यतन राजस्व प्रविष्टियाँ देखें।', caution: 'परिवार का निजी नक्शा या अनौपचारिक सीमा समझौता आवश्यक नहीं कि स्वीकृत बँटवारा हो।' },
    { term: 'निशानदेही (Nishandehi)', hindi: 'मौके पर राजस्व भूमि की सीमा पहचान', category: 'नक्शे और सीमाएँ', meaning: 'राजस्व रिकॉर्ड और नक्शे के आधार पर मौके पर भूखंड की सीमा पहचानने या चिह्नित करने की प्रक्रिया।', relevance: 'सीमा अस्पष्ट या विवादित हो तो आवेदन, नोटिस, रिपोर्ट और नक्शे के संदर्भ सुरक्षित रखें।', caution: 'डिजिटल नक्शा आधिकारिक मौके की निशानदेही का विकल्प नहीं है।' },
    { term: 'रास्ता (Rasta)', hindi: 'मार्ग / पहुँच का रास्ता', category: 'नक्शे और सीमाएँ', meaning: 'राजस्व रिकॉर्ड या कैडस्ट्रल नक्शे में दर्ज रास्ता या पहुँच मार्ग।', relevance: 'कानूनी पहुँच मानने से पहले नक्शे में स्थिति, दर्ज स्वरूप, चौड़ाई और रास्ते के अधिकार से जुड़े दस्तावेज देखें।', caution: 'मौके पर दिखने वाला रास्ता या नक्शे की रेखा अपने-आप कानूनी रास्ते का अधिकार सिद्ध नहीं करती।' },
  ],
};

const COPY = {
  en: {
    title: 'Himachal Land Records Glossary: Jamabandi Terms in Hindi & English',
    description: 'Understand Himachal Pradesh Jamabandi and land record terms: Khewat, Khatauni, Khasra, Gair Mumkin, Barani, Shamlat, Tatima, Intkal and more.',
    eyebrow: 'HIMACHAL LAND RECORDS • GLOSSARY',
    intro: 'A practical, Hindi-first reference to words found in Himachal Pradesh Jamabandi, revenue records and cadastral maps. Each definition explains what to look for and what the entry does not prove.',
    noteTitle: 'Read the complete entry, not just the word',
    note: 'Revenue terminology can vary by district, record year and notified format. Treat these explanations as a reading aid, then confirm an important entry against the original record and the local Revenue Department.',
    search: 'Terms are grouped by subject so you can scan the record vocabulary quickly.',
    toolsTitle: 'Use the terms in a real record check',
    toolsBody: 'After identifying a term, compare the actual Jamabandi entry, parcel map and mutation history. Do not rely on a glossary definition as a title opinion.',
    check: 'Check a Jamabandi PDF',
    searchRecords: 'Find a land record',
    map: 'Open BhuNaksha map',
    count: '18 essential terms',
    faqTitle: 'Frequently asked questions',
    faqs: [
      ['Does a Jamabandi entry prove ownership?', 'A Jamabandi is an important revenue record, but it should be read with the underlying registered deeds, mutation orders, court orders and the latest certified record. No single glossary term proves title by itself.'],
      ['Does Gair Mumkin mean government land?', 'No. Gair Mumkin is a land-classification expression. The complete entry, recorded ownership, history and applicable restrictions must be checked.'],
      ['Is mutation the same as registry?', 'No. Registration of a deed and mutation in revenue records are separate processes. Check the registered instrument and the mutation order/status.'],
      ['Does Tatima prove the boundary on the ground?', 'A tatima is a relevant cadastral document, but disputed or unclear boundaries may require official field demarcation and supporting records.'],
    ],
  },
  hi: {
    title: 'हिमाचल भूमि रिकॉर्ड शब्दावली: जमाबंदी के शब्द सरल हिंदी में',
    description: 'हिमाचल जमाबंदी और भूमि रिकॉर्ड के शब्द समझें: खेवट, खतौनी, खसरा, गैर मुमकिन, बरानी, शामलात, ततीमा, इंतकाल और अन्य राजस्व शब्द।',
    eyebrow: 'हिमाचल भूमि रिकॉर्ड • शब्दावली',
    intro: 'हिमाचल प्रदेश की जमाबंदी, राजस्व रिकॉर्ड और गाँव के नक्शों में मिलने वाले शब्दों की सरल हिंदी संदर्भ-पुस्तिका। हर शब्द के साथ बताया गया है कि रिकॉर्ड में क्या देखें और वह प्रविष्टि अपने-आप क्या साबित नहीं करती।',
    noteTitle: 'केवल शब्द नहीं, पूरी प्रविष्टि पढ़ें',
    note: 'राजस्व शब्दों का अर्थ जिला, रिकॉर्ड वर्ष और अधिसूचित प्रारूप के अनुसार बदल सकता है। इन परिभाषाओं को पढ़ने में सहायता मानें और महत्त्वपूर्ण प्रविष्टि की पुष्टि मूल रिकॉर्ड तथा स्थानीय राजस्व विभाग से करें।',
    search: 'रिकॉर्ड की शब्दावली जल्दी समझने के लिए विषय के अनुसार शब्द दिए गए हैं।',
    toolsTitle: 'वास्तविक रिकॉर्ड जाँच में शब्दों का उपयोग करें',
    toolsBody: 'शब्द समझने के बाद जमाबंदी की वास्तविक प्रविष्टि, भूखंड का नक्शा और इंतकाल इतिहास मिलाएँ। शब्दावली को मालिकाना हक पर अंतिम राय न मानें।',
    check: 'जमाबंदी PDF जाँचें',
    searchRecords: 'भूमि रिकॉर्ड खोजें',
    map: 'भू-नक्शा खोलें',
    count: '18 जरूरी शब्द',
    faqTitle: 'अक्सर पूछे जाने वाले प्रश्न',
    faqs: [
      ['क्या जमाबंदी की प्रविष्टि मालिकाना हक सिद्ध करती है?', 'जमाबंदी महत्त्वपूर्ण राजस्व रिकॉर्ड है, लेकिन इसे मूल पंजीकृत डीड, इंतकाल आदेश, न्यायालय आदेश और नवीनतम प्रमाणित प्रति के साथ पढ़ना चाहिए। कोई एक शब्द अपने-आप मालिकाना हक सिद्ध नहीं करता।'],
      ['क्या गैर मुमकिन का अर्थ सरकारी जमीन है?', 'नहीं। गैर मुमकिन भूमि-वर्ग बताने वाला शब्द है। पूरी प्रविष्टि, दर्ज मालिकाना हक, इतिहास और लागू प्रतिबंध जाँचना जरूरी है।'],
      ['क्या इंतकाल और रजिस्ट्री एक ही हैं?', 'नहीं। डीड का पंजीकरण और राजस्व रिकॉर्ड में इंतकाल दो अलग प्रक्रियाएँ हैं। पंजीकृत दस्तावेज और इंतकाल आदेश/स्थिति दोनों देखें।'],
      ['क्या ततीमा मौके की सीमा सिद्ध करता है?', 'ततीमा महत्त्वपूर्ण कैडस्ट्रल दस्तावेज है, लेकिन सीमा विवादित या अस्पष्ट हो तो आधिकारिक मौके की निशानदेही और सहायक रिकॉर्ड की जरूरत हो सकती है।'],
    ],
  },
} as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const lang = locale === 'hi' ? 'hi' : 'en';
  return pageMetadata({ locale, path: '/glossary', title: COPY[lang].title, description: COPY[lang].description });
}

export default async function GlossaryPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as 'en' | 'hi');
  const lang = locale === 'hi' ? 'hi' : 'en';
  const copy = COPY[lang];
  const terms = TERMS[lang];
  const categories = [...new Set(terms.map((term) => term.category))];
  const definedTerms = terms.map((term) => ({
    '@type': 'DefinedTerm',
    name: term.term,
    description: term.meaning,
    inDefinedTermSet: absoluteUrl(locale, '/glossary'),
  }));
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: copy.faqs.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };

  return (
    <article className="container max-w-5xl py-10 sm:py-14">
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'DefinedTermSet', name: copy.title, description: copy.description, url: absoluteUrl(locale, '/glossary'), hasDefinedTerm: definedTerms }} />
      <JsonLd data={faqJsonLd} />
      <Breadcrumbs trail={[
        { name: lang === 'hi' ? 'होम' : 'Home', href: '/' },
        { name: lang === 'hi' ? 'शब्दावली' : 'Glossary', href: '/glossary' },
      ]} className="mb-6" />
      <header className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-leaf">{copy.eyebrow}</p>
        <h1 className="mt-3 text-4xl sm:text-5xl">{copy.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{copy.intro}</p>
        <p className="mt-4 inline-flex rounded-full border bg-muted/40 px-3 py-1.5 text-sm font-medium">{copy.count}</p>
      </header>

      <aside className="mt-8 rounded-2xl border border-amber-500/30 bg-amber-50/70 p-5 text-amber-950 dark:bg-amber-950/20 dark:text-amber-100">
        <h2 className="font-semibold">{copy.noteTitle}</h2>
        <p className="mt-2 text-sm leading-relaxed">{copy.note}</p>
      </aside>

      <nav aria-label={lang === 'hi' ? 'शब्दावली विषय' : 'Glossary topics'} className="mt-8 flex flex-wrap gap-2">
        {categories.map((category, index) => (
          <a key={category} href={`#category-${index}`} className="rounded-full border px-3 py-1.5 text-sm hover:border-primary/50 hover:text-primary">{category}</a>
        ))}
      </nav>

      <div className="mt-8 space-y-10">
        {categories.map((category, index) => (
          <section key={category} id={`category-${index}`} aria-labelledby={`category-title-${index}`}>
            <h2 id={`category-title-${index}`} className="border-b pb-3 text-2xl font-semibold">{category}</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {terms.filter((term) => term.category === category).map((term) => (
                <article key={term.term} className="rounded-xl border bg-card p-5">
                  <h3 className="text-xl font-semibold">{term.term}</h3>
                  <p className="mt-1 text-sm font-medium text-primary">{term.hindi}</p>
                  <p className="mt-3 leading-relaxed">{term.meaning}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground"><strong>{lang === 'hi' ? 'रिकॉर्ड में क्या देखें: ' : 'What to check: '}</strong>{term.relevance}</p>
                  {term.caution && <p className="mt-3 rounded-lg bg-muted/50 p-3 text-sm leading-relaxed text-muted-foreground"><strong>{lang === 'hi' ? 'ध्यान दें: ' : 'Important: '}</strong>{term.caution}</p>}
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="mt-12 rounded-2xl border bg-muted/30 p-5 sm:p-7" aria-labelledby="glossary-tools-title">
        <h2 id="glossary-tools-title" className="text-2xl font-semibold">{copy.toolsTitle}</h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">{copy.toolsBody}</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <Link href="/check" className="flex items-center gap-3 rounded-xl border bg-card p-4 font-semibold hover:border-primary/50"><FileSearch className="size-5 text-primary" />{copy.check}<ArrowRight className="ml-auto size-4" /></Link>
          <Link href="/search" className="flex items-center gap-3 rounded-xl border bg-card p-4 font-semibold hover:border-primary/50"><Search className="size-5 text-primary" />{copy.searchRecords}<ArrowRight className="ml-auto size-4" /></Link>
          <Link href="/map" className="flex items-center gap-3 rounded-xl border bg-card p-4 font-semibold hover:border-primary/50"><MapPinned className="size-5 text-primary" />{copy.map}<ArrowRight className="ml-auto size-4" /></Link>
        </div>
      </section>

      <section className="mt-12" aria-labelledby="glossary-faq-title">
        <h2 id="glossary-faq-title" className="text-2xl font-semibold">{copy.faqTitle}</h2>
        <div className="mt-4 space-y-3">
          {copy.faqs.map(([question, answer]) => (
            <details key={question} className="group rounded-xl border bg-card p-4">
              <summary className="cursor-pointer font-semibold">{question}</summary>
              <p className="mt-3 leading-relaxed text-muted-foreground">{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </article>
  );
}
