type Localized = { en: string; hi: string };

export type BlogGuide = {
  slug: string;
  image: string;
  /** Optional second editorial image used inside longer guides. */
  secondaryImage?: string;
  secondaryImageAlt?: Localized;
  publishedAt: string;
  /** Optional. Used for the "Last updated" line and for dateModified in JSON-LD and metadata. */
  updatedAt?: string;
  readTime: Localized;
  title: Localized;
  summary: Localized;
  intro: Localized;
  sections: Array<{
    title: Localized;
    body: Localized;
    /** Statutory or source reference shown under the heading. */
    citation?: Localized;
    /** Bulleted list shown after the body. */
    list?: { en: string[]; hi: string[] };
    /** Highlighted note shown after the list. */
    note?: Localized;
    /** Link button shown at the end of the section. */
    link?: { href: string; label: Localized };
  }>;
  takeaway: Localized;
  sources: Array<{ label: string; url: string }>;
  /** Contextual tool links shown on guides where they directly support the workflow. */
  relatedTools?: Array<{ href: string; label: Localized }>;
};
export const BLOG_GUIDES: BlogGuide[] = [
  {
    slug: 'how-to-read-jamabandi-khewat-khatauni-khasra',
    image: '/images/land-record-guides.webp',
    publishedAt: '2026-11-17T10:00:00+05:30',
    updatedAt: '2026-12-16T14:00:00+05:30',
    readTime: { en: '8 minute guide', hi: '8 मिनट की मार्गदर्शिका' },
    title: { en: 'How to read a Himachal Jamabandi: Khewat, Khatauni and Khasra explained', hi: 'हिमाचल जमाबंदी कैसे पढ़ें: खेवट, खतौनी और खसरा समझें' },
    summary: { en: 'Understand the 2025 Himachal Jamabandi columns, ownership shares, Khatauni, Khasra and ULPIN. Includes a simple share calculation and checks for matching the record with the deed and parcel.', hi: '2025 के हिमाचल जमाबंदी कॉलम, मालिकाना हिस्सा, खतौनी, खसरा और ULPIN समझें। सरल हिस्सेदारी गणना और डीड व भूखंड से रिकॉर्ड मिलाने की जाँच।' },
    intro: {
      en: 'A Himachal Jamabandi (Record of Rights) links the ownership account, cultivator/tenant details, Khasra parcels, area, land class and remarks. The revised format was notified on 19 May 2025 and published on 23 May 2025. Older copies may use Khewat or a different column order, so follow the headings on your copy. Read it in this order: identify the village and year; check every owner and share; compare cultivator/tenant entries; match each Khasra and area; then trace remarks and mutations. Treat the online view as a starting point and verify the latest legally valid copy and registered documents.',
      hi: 'हिमाचल की जमाबंदी (Record of Rights) में मालिकाना खाता, काश्तकार/किरायेदार, खसरा भूखंड, क्षेत्रफल, भूमि की किस्म और टिप्पणियाँ दर्ज होती हैं। नया प्रारूप 19 मई 2025 को अधिसूचित और 23 मई 2025 को राजपत्र में प्रकाशित हुआ। पुरानी नकल में खेवट या अलग कॉलम क्रम हो सकता है; अपनी प्रति के शीर्षक देखें। इसे इस क्रम में पढ़ें: गाँव और वर्ष पहचानें; सभी मालिकों व हिस्सों की जाँच करें; काश्तकार/किरायेदार मिलाएँ; हर खसरा और क्षेत्रफल देखें; अंत में टिप्पणी व इंतकाल जाँचें। ऑनलाइन दृश्य शुरुआती संदर्भ है—नवीनतम वैध नकल और पंजीकृत दस्तावेज़ अलग से सत्यापित करें।',
    },
    sections: [
      { title: { en: 'What changed in the 2025 notified Jamabandi format', hi: '2025 के अधिसूचित जमाबंदी प्रारूप में क्या बदला' }, body: { en: 'The 2025 notified layout has two parts. First, the header identifies the district, tehsil/sub-tehsil, revenue village, Hadbast number, LGD code, area unit and Jamabandi year. Then read the entries: Khata (ownership account) and land revenue; Khatauni (cultivation/tenancy account) and rent; owner; cultivator/occupant; irrigation source; Khasra number with ULPIN; area and land class; and remarks. Older copies may arrange or name fields differently. Compare the meaning, not just column position, and ask the Patwari/Tehsil office about an unclear entry.', hi: '2025 के प्रारूप के दो भाग समझें। शीर्ष भाग में जिला, तहसील/उप-तहसील, राजस्व गाँव, हदबस्त नंबर, LGD कोड, क्षेत्रफल की इकाई और जमाबंदी वर्ष है। इसके बाद खाता व भू-राजस्व; खतौनी व किराया; मालिक; काश्तकार/कब्जाधारक; सिंचाई; ULPIN सहित खसरा; क्षेत्रफल व भूमि किस्म; और टिप्पणी पढ़ें। पुरानी नकल में क्रम या नाम अलग हो सकते हैं। केवल कॉलम की जगह नहीं, प्रविष्टि का अर्थ मिलाएँ; अस्पष्टता पर पटवारी/तहसील से पूछें।' } },
      { title: { en: 'Start with the record identity', hi: 'पहले अभिलेख की पहचान जाँचें' }, body: { en: 'Before reading any owner entry, confirm the district, tehsil or sub-tehsil, revenue village, Hadbast number and Jamabandi year. Villages with similar names can exist in different administrative units, and the same visible plot number can be meaningless without the correct estate. Note whether the copy is the latest available year or an older settlement record. The Revenue Department explains that some tehsils may rely on data imported to a central server, so also look for the displayed update date. Save the receipt or reference number, because it helps reproduce the exact copy that was reviewed. If the seller supplied a printout, independently retrieve the same combination instead of trusting the heading on the paper.', hi: 'मालिक का नाम पढ़ने से पहले जिला, तहसील/उप-तहसील, राजस्व गाँव, हदबस्त नंबर और जमाबंदी वर्ष मिलाएँ। एक जैसे नाम वाले गाँव अलग इकाइयों में हो सकते हैं। प्रति नवीनतम है या पुरानी, यह भी देखें और उपलब्ध अपडेट तिथि तथा रसीद नंबर सुरक्षित रखें। विक्रेता की दी हुई प्रति पर निर्भर न रहकर वही संयोजन स्वयं खोजें।' } },
      { title: { en: 'Khata / Khewat is the ownership account', hi: 'खाता / खेवट मालिकाना खाता है' }, body: { en: 'The 2025 format uses Khata; many older copies use Khewat for the ownership account. Read every owner, identifying detail and fraction in that account. A Khata/Khewat may cover several Khasras and co-owners; it is not automatically one physical plot. A seller’s 1/2 or 1/8 share does not, by itself, identify a separate corner for sale. Match names and relationships with identity and succession documents, registered deeds and later inheritance mutations.', hi: '2025 के प्रारूप में मालिकाना खाते को खाता कहा गया है; पुरानी नकल में खेवट लिखा हो सकता है। उस खाते के सभी मालिक, पहचान विवरण और अंश पढ़ें। एक खाते में कई खसरे और सह-मालिक हो सकते हैं—यह अपने-आप एक भौतिक भूखंड नहीं है। विक्रेता का 1/2 या 1/8 हिस्सा किसी अलग कोने का अधिकार अपने-आप नहीं बताता। नाम व रिश्ते पहचान/उत्तराधिकार दस्तावेज़, पंजीकृत डीड और बाद के इंतकाल से मिलाएँ।' } },
      { title: { en: 'Khatauni connects possession or cultivation', hi: 'खतौनी काश्त या कब्जे को जोड़ती है' }, body: { en: 'Khatauni is the cultivation or tenancy account associated with land under an ownership holding. Depending on the entry, the recorded cultivator or tenant may be the owner or another person. Read this as a revenue entry about recorded cultivation/tenancy—not conclusive proof of who physically occupies the land today. A buyer should not assume that a seller shown in the Khata/Khewat ownership account has vacant physical possession of every Khasra linked to it. Compare the owner and cultivator/tenant particulars, investigate unfamiliar names, tenancy terms or rent entries, and inspect the site. If the on-ground situation differs, seek the supporting orders and a lawful explanation; obtain demarcation or possession documentation where appropriate.', hi: 'खतौनी मालिकाना होल्डिंग से जुड़ा काश्त/किरायेदारी का खाता है। इसमें दर्ज काश्तकार या किरायेदार मालिक भी हो सकता है और कोई अन्य व्यक्ति भी। इसे राजस्व अभिलेख की काश्त/किरायेदारी प्रविष्टि समझें—यह आज के वास्तविक भौतिक कब्जे का अंतिम प्रमाण नहीं है। खाता/खेवट में नाम होने से विक्रेता का हर जुड़े खसरे पर खाली कब्जा सिद्ध नहीं होता। मालिक और काश्तकार/किरायेदार का विवरण मिलाएँ, अपरिचित नाम, लगान और किरायेदारी की जाँच करें। मौके की स्थिति अलग हो तो संबंधित आदेश और वैध स्पष्टीकरण लें; जहाँ आवश्यक हो, निशानदेही या कब्जे के दस्तावेज़ प्राप्त करें।' } },
      { title: { en: 'Khasra identifies the survey parcel', hi: 'खसरा सर्वे भूखंड की पहचान है' }, body: { en: 'A Khasra number identifies a surveyed parcel within the revenue estate. The corresponding row normally records area, land type, irrigation and links back to the relevant accounts. It does not by itself show the boundary that a broker points out on a hillside. Copy every Khasra number from the proposed deed and compare it with the Jamabandi, Tatima or BhuNaksha view, the total area and the site. Watch for subdivisions, old and new number references, repeated numbers across villages and sales of an undivided share. If only part of a Khasra is offered, demand the lawful subdivision record and a clear map rather than relying on painted stones or oral measurements.', hi: 'खसरा राजस्व गाँव के भीतर सर्वे किए भूखंड की पहचान करता है। उसकी पंक्ति में क्षेत्रफल, भूमि किस्म और संबंधित खाते होते हैं। दलाल द्वारा मौके पर दिखाई सीमा इससे अपने-आप सिद्ध नहीं होती। डीड, जमाबंदी, ततीमा/भू-नक्शा और मौके के सभी खसरा नंबर व क्षेत्रफल मिलाएँ।' } },
      { title: { en: 'Read land class and area together', hi: 'भूमि किस्म और क्षेत्रफल साथ पढ़ें' }, body: { en: 'The area and classification columns affect far more than price. They may indicate agricultural land, orchard, grazing, uncultivable area, built use or another locally recorded category. Classification does not replace planning, forest, municipal or development permission, but a mismatch with the seller’s advertised use is an immediate question. Add the areas of the offered Khasras and verify the unit used in that estate; do not casually convert local units using a generic internet calculator. Compare the revenue area with the deed schedule, Tatima and any sanctioned plan. A small difference may reflect measurement history, but it still needs a written, professional explanation before consideration is fixed.', hi: 'क्षेत्रफल और भूमि वर्ग कीमत तथा उपयोग दोनों को प्रभावित करते हैं। कृषि, बागीचा, चरागाह, गैर-मुमकिन या निर्मित उपयोग जैसी प्रविष्टि विक्रेता के दावे से मेल खानी चाहिए। स्थानीय इकाई की सही समझ लें और राजस्व क्षेत्रफल को डीड, ततीमा तथा स्वीकृत योजना से मिलाएँ।' } },
      { title: { en: 'Remarks and mutations tell the later story', hi: 'टिप्पणी और इंतकाल बाद की कहानी बताते हैं' }, body: { en: 'The remarks or Kaifiyat column can point to mutations, mortgages, releases, court orders, partitions, acquisitions or corrections that changed the apparent position after the main entry. Treat every referenced mutation number as a document to retrieve, not a decorative note. Check whether it is proposed, attested, rejected or later superseded and compare its date with the sale deed chain. A mutation is a revenue entry; it does not cure an invalid underlying transfer or replace title due diligence. Conversely, a valid registered transaction may not yet appear in an older Jamabandi. Build a chronology of deeds, mutations and Jamabandi years so gaps and reversals become visible.', hi: 'कैफियत/टिप्पणी कॉलम इंतकाल, बंधक, मुक्ति, न्यायालय आदेश, बँटवारा, अधिग्रहण या सुधार की ओर संकेत कर सकता है। हर इंतकाल नंबर का आदेश और स्थिति लें। इंतकाल राजस्व प्रविष्टि है; यह गलत मूल हस्तांतरण को वैध नहीं बनाता। डीड, इंतकाल और जमाबंदी वर्षों की समयरेखा बनाएँ।' } },
      {
        title: { en: 'A fictional example: read the share and area together', hi: 'काल्पनिक उदाहरण: हिस्सा और क्षेत्रफल साथ पढ़ें' },
        body: {
          en: 'Example only: if the relevant holding is 1 hectare and an owner’s recorded fraction is 3/8, the proportional arithmetic is 1 × 3/8 = 0.375 hectare (3,750 m²). First confirm that the fraction applies to that holding and those Khasra entries. This calculation does not create a separately demarcated plot or identify a physical corner. Check partition/transfer mutations and the registered deed. Read the area unit in the Jamabandi header before converting; do not assume every local notation uses hectares.',
          hi: 'केवल उदाहरण: यदि संबंधित खाते का क्षेत्रफल 1 हेक्टेयर और मालिक का दर्ज अंश 3/8 है, तो गणना 1 × 3/8 = 0.375 हेक्टेयर (3,750 वर्ग मीटर) होगी। पहले पुष्टि करें कि अंश उसी खाते और संबंधित खसरों पर लागू है। यह गणना अलग सीमांकित भूखंड या किसी खास कोने का अधिकार नहीं बनाती। बँटवारे/हस्तांतरण के इंतकाल और पंजीकृत डीड देखें। क्षेत्रफल बदलने से पहले जमाबंदी के शीर्ष भाग में दी इकाई पढ़ें; हर स्थानीय अंकन को हेक्टेयर न मानें।',
        },
        note: {
          en: 'The example is fictional and illustrates arithmetic only. A fractional revenue share is not, by itself, a map, partition order or right to a particular physical spot.',
          hi: 'यह उदाहरण काल्पनिक है और केवल गणना समझाने के लिए है। राजस्व अभिलेख में दर्ज अंश अपने-आप नक्शा, बँटवारा आदेश या किसी खास भौतिक स्थान का अधिकार नहीं होता।',
        },
      },
      {
        title: { en: 'Match a Khasra number without losing its details', hi: 'खसरा नंबर का पूरा विवरण मिलाएँ' },
        body: {
          en: 'Treat the Khasra number as a complete identifier tied to its revenue village—not as a number that can be checked in isolation. If the deed says 128/2, do not shorten it to 128 or silently compare it with 128/1. Match the district, tehsil, village and Hadbast first; then compare the full number, any old/new number reference, area, land class and ULPIN where shown. ULPIN is an additional parcel identifier in the notified format; it does not replace the Khasra number or prove title. Where the deed describes only part of a Khasra, look for the lawful subdivision/partition record and corresponding Tatima or approved map. A BhuNaksha display is a location aid, not proof of ownership, exact boundary, access or possession.',
          hi: 'खसरा नंबर को उसके राजस्व गाँव से जुड़ी पूरी पहचान मानें—ऐसी संख्या नहीं जिसे अकेले देखकर मिलान कर लिया जाए। यदि विलेख में 128/2 है, तो उसे 128 न लिखें और न ही चुपचाप 128/1 से मिलाएँ। पहले जिला, तहसील, गाँव और हदबस्त नंबर मिलाएँ; फिर पूरा खसरा नंबर, पुराना/नया नंबर संदर्भ, क्षेत्रफल, भूमि किस्म और जहाँ उपलब्ध हो ULPIN मिलाएँ। अधिसूचित प्रारूप में ULPIN अतिरिक्त भूखंड पहचान है; यह खसरा नंबर का विकल्प नहीं और न स्वामित्व का प्रमाण है। विलेख में खसरे का केवल हिस्सा हो तो वैध उप-विभाजन/बँटवारा अभिलेख और संबंधित ततीमा या स्वीकृत नक्शा देखें। भू-नक्शा स्थान समझने का साधन है; यह स्वामित्व, सटीक सीमा, रास्ते या कब्जे का प्रमाण नहीं।',
        },
      },
      {
        title: { en: 'Common mistakes when reading a Himachal Jamabandi', hi: 'हिमाचल जमाबंदी पढ़ते समय आम गलतियाँ' },
        body: {
          en: 'Avoid these shortcuts: treating Khata/Khewat, Khatauni and Khasra as interchangeable numbers; assuming a name in the owner column proves exclusive possession; assuming a fractional share identifies a physical corner; dropping a slash or subdivision from a Khasra number; comparing records from villages with similar names; assuming an older copy is current; or treating a map label, ULPIN or mutation entry as a title certificate. For each proposed transaction, reconcile the latest available record, registered instruments, mutation orders, parcel map and the actual site. Ask the Patwari/Tehsil Revenue Office to explain an unclear entry and obtain certified records where required.',
          hi: 'ये गलतियाँ न करें: खाता/खेवट, खतौनी और खसरा को एक ही प्रकार की संख्या मानना; मालिक कॉलम में नाम देखकर अकेला कब्जा मान लेना; हिस्सेदारी के अंश को किसी खास भौतिक कोने का अधिकार समझना; खसरा नंबर से स्लैश या उप-विभाजन हटाना; मिलते-जुलते नाम वाले अलग गाँवों के रिकॉर्ड मिलाना; पुरानी प्रति को वर्तमान मान लेना; या नक्शे के लेबल, ULPIN अथवा इंतकाल प्रविष्टि को टाइटल प्रमाणपत्र समझना। हर लेन-देन में नवीनतम उपलब्ध रिकॉर्ड, पंजीकृत दस्तावेज़, इंतकाल आदेश, भूखंड नक्शा और वास्तविक स्थल का मिलान करें। अस्पष्ट प्रविष्टि पटवारी/तहसील राजस्व कार्यालय से समझें और जहाँ आवश्यक हो प्रमाणित रिकॉर्ड लें।',
        },
      },
      {
        title: { en: 'Frequently asked questions', hi: 'अक्सर पूछे जाने वाले प्रश्न' },
        body: { en: 'Use the record heading, the parcel row and the remarks together when reading these entries.', hi: 'इन प्रविष्टियों को पढ़ते समय नकल का शीर्ष भाग, खसरे की पंक्ति और कैफियत साथ देखें।' },
        list: {
          en: [
            'What does total shares (कुल भाग) mean in a Jamabandi? It is the denominator for the share group being described. If the owner entry says 3 shares out of 8, the fraction is 3/8 for that group. Confirm which holding or parcel the figure refers to.',
            'Can I use an online HimBhoomi view as a certified copy? No. The Revenue Department’s 5 September 2025 Gazette notification says updated Jamabandi copies may be obtained through the e-District portal and that those copies are legally valid for all intents and purposes. The notified e-District service charge is ₹50 per application, limited to one Khata. The same notification sets the Lok Mitra Kendra charge at ₹20 per page. Check the live service for current availability and payment details.',
            'How do I read 00–06–40 in a Himachal Jamabandi? If the header uses hectares, ares and centiares, it means 0 hectares, 6 ares and 40 centiares, or 640 square metres. Read the unit first because the same three-part notation can be used with local units.',
            'Does a 3/8 share identify a separate plot on the ground? No. It is a fractional share in the relevant holding/share group. It does not identify a particular corner or prove that a lawful partition has taken place.',
            'Does ULPIN replace the Khasra number? No. Treat ULPIN as an additional identifier in the notified format. Match it with the full Khasra number, revenue village and area; it is not a title certificate.',
            'What if a later mutation names a different owner? Read the mutation number, status, parties, parcel and transferred fraction, then compare the underlying documents and latest certified entry. Keep the original owner entry and the later transfer separate while checking them.',
          ],
          hi: [
            'जमाबंदी में कुल भाग का क्या मतलब है? यह संबंधित हिस्सेदारी समूह का कुल अंश है। किसी मालिक के 8 में से 3 भाग हों तो उसका हिस्सा 3/8 है। पहले देखें कि ये भाग किस खाते या खसरे पर लागू हैं।',
            'क्या हिमभूमि का ऑनलाइन दृश्य प्रमाणित नकल है? नहीं। राजस्व विभाग की 5 सितंबर 2025 की राजपत्र अधिसूचना के अनुसार अद्यतन जमाबंदी की प्रतियाँ e-District पोर्टल से प्राप्त की जा सकती हैं और वे सभी प्रयोजनों के लिए वैध होंगी। अधिसूचित e-District शुल्क ₹50 प्रति आवेदन है और एक आवेदन केवल एक खाते तक सीमित है। उसी अधिसूचना में लोक मित्र केंद्र से प्रति पृष्ठ शुल्क ₹20 किया गया है। वर्तमान उपलब्धता और भुगतान विवरण लाइव सेवा पर जाँचें।',
            'जमाबंदी में 00–06–40 कैसे पढ़ें? अगर शीर्ष भाग में इकाई हेक्टेयर, आर और सेंटिआर है तो यह 0 हेक्टेयर, 6 आर और 40 सेंटिआर, यानी 640 वर्ग मीटर है। स्थानीय इकाई में यही अंक अलग अर्थ दे सकते हैं।',
            'क्या 3/8 हिस्सा जमीन पर अलग भूखंड बताता है? नहीं। यह संबंधित खाते/हिस्सेदारी समूह में अनुपातिक हिस्सा है। इससे कोई खास कोना तय नहीं होता और न वैध बँटवारा सिद्ध होता है।',
            'क्या ULPIN खसरा नंबर की जगह लेता है? नहीं। अधिसूचित प्रारूप में ULPIN अतिरिक्त पहचान है। इसे पूरे खसरा नंबर, राजस्व गाँव और क्षेत्रफल से मिलाएँ; यह टाइटल प्रमाणपत्र नहीं है।',
            'बाद के इंतकाल में अलग मालिक दिखे तो क्या करें? इंतकाल नंबर, स्थिति, पक्ष, खसरा और हस्तांतरित अंश देखें। फिर मूल दस्तावेज़ और नवीनतम प्रमाणित प्रविष्टि मिलाएँ। जाँच के दौरान पुरानी मालिकाना प्रविष्टि और बाद का हस्तांतरण अलग रखें।',
          ],
        },
      },
    ],
    takeaway: { en: 'A reliable reading moves from record identity to Khewat ownership, Khatauni possession, Khasra parcel, area and class, and finally remarks. All of those elements must agree with the registered chain, map and site inspection. Any mismatch is a reason to investigate before money moves—not something to “correct later” after registration.', hi: 'विश्वसनीय जाँच क्रम है: अभिलेख पहचान, खेवट स्वामित्व, खतौनी कब्जा, खसरा भूखंड, क्षेत्रफल/किस्म और अंत में टिप्पणी। इन्हें पंजीकृत डीड, नक्शे और मौके की जाँच से मेल खाना चाहिए। असंगति हो तो भुगतान से पहले समाधान लें।' },
    sources: [
        { label: 'Himachal Pradesh Gazette: notified Jamabandi format dated 19 May 2025 (published 23 May 2025)', url: 'https://rajpatrahimachal.nic.in/OPENFILE1.aspx?ID=39%2FGAZETTE%2F2025-23%2F05%2F2025+&etype=SPECIAL' },
        { label: 'Official HimBhoomi Jamabandi format and sample nakal', url: 'https://himbhoomilmk.nic.in/viewNakal.aspx' },
        { label: 'HimBhoomi public land records', url: 'https://himbhoomilmk.nic.in/viewlandrecords.aspx' }
      ],
  },
  {
    slug: 'section-118-permission-himachal-land-buyers',
    image: '/images/himachal-valley.jpg',
    publishedAt: '2026-11-17T10:30:00+05:30',
    updatedAt: '2026-12-16T14:00:00+05:30',
    readTime: { en: '13 minute guide', hi: '13 मिनट की मार्गदर्शिका' },
    title: {
      en: 'Section 118 in Himachal Pradesh: a due-diligence guide for land buyers',
      hi: 'हिमाचल प्रदेश में धारा 118: भूमि खरीदारों के लिए जाँच मार्गदर्शिका',
    },
    summary: {
      en: 'Who counts as an agriculturist, which transfers and exceptions Section 118 covers, how Form LR-XIV permission works, and the utilisation deadlines that can make land vest in the State.',
      hi: 'कृषक कौन है, धारा 118 किन हस्तांतरणों और अपवादों पर लागू होती है, फॉर्म LR-XIV से अनुमति कैसे मिलती है और उपयोग की समय-सीमा चूकने पर भूमि राज्य सरकार में कैसे निहित हो सकती है।',
    },
    intro: { en: 'Section 118 of the H.P. Tenancy and Land Reforms Act does not mean that every non-local buyer is automatically barred. The result depends on the legal definition of agriculturist, the type of transfer, statutory exceptions, the property and the proposed use. A transfer to a non-agriculturist may require prior State permission through the prescribed process; a broker’s assurance or residence certificate alone does not decide eligibility. This guide separates the Act from the Revenue Department compendium, whose compilation runs only through 2012, and points to the Act, the Department’s 2 November 2023 guidelines and later legislative material. A Bill is not an enacted amendment: check its current status and subsequent notifications. Have a Himachal property lawyer assess the current law and the buyer’s documents before committing funds.', hi: 'हि.प्र. काश्तकारी एवं भूमि सुधार अधिनियम की धारा 118 का अर्थ यह नहीं कि हर गैर-स्थानीय खरीदार पर स्वतः पूर्ण प्रतिबंध है। परिणाम कृषक की कानूनी परिभाषा, हस्तांतरण के प्रकार, वैधानिक अपवाद, संपत्ति और प्रस्तावित उपयोग पर निर्भर करता है। गैर-कृषक के पक्ष में हस्तांतरण के लिए निर्धारित प्रक्रिया से राज्य की पूर्व अनुमति आवश्यक हो सकती है; दलाल का आश्वासन या केवल निवास प्रमाणपत्र पात्रता तय नहीं करता। यह मार्गदर्शिका अधिनियम, 2012 तक संकलित राजस्व विभाग की सामग्री और 2 नवंबर 2023 के अनुमति दिशा-निर्देशों में अंतर बताती है। विधेयक अपने-आप लागू कानून नहीं होता—उसकी वर्तमान स्थिति और बाद की अधिसूचनाएँ जाँचें। धन देने से पहले हिमाचल के संपत्ति-वकील से वर्तमान कानून और खरीदार के दस्तावेज़ जँचवाएँ।' },
    sections: [
      {
        title: {
          en: 'Identify the buyer’s legal status first: who is an “agriculturist”',
          hi: 'पहले खरीदार की कानूनी स्थिति तय करें: “कृषक” कौन है',
        },
        citation: {
          en: 'H.P. Tenancy and Land Reforms Act, 1972, sections 2(2), 2(4), 2(5) and 2(10); Revenue Department clarifications of 12 December 2011 and 2 July 2012',
          hi: 'हि.प्र. काश्तकारी एवं भूमि सुधार अधिनियम, 1972, धारा 2(2), 2(4), 2(5) और 2(10); राजस्व विभाग के स्पष्टीकरण दिनांक 12 दिसंबर 2011 और 2 जुलाई 2012',
        },
        body: {
          en: 'The first question is not the plot number; it is whether the proposed transferee is an agriculturist. Section 2(2), as amended in 1997, defines an agriculturist as a landowner who cultivates land personally in an estate situated in Himachal Pradesh. Section 2(4) says personal cultivation means cultivating on one’s own account, by one’s own labour, by the labour of a family member, or under the personal supervision of oneself or a family member using hired labour or servants paid wages in cash. In a joint family, cultivation by any member counts. Section 2(5) defines “family” to include a spouse, children, parents, grandparents, brothers and certain categories of sisters. Because section 2(10) treats a landowner’s predecessors and successors in interest as landowners, the Revenue Department has clarified that a Himachali woman whose parents are agriculturists remains one after marrying a non-agriculturist (her own successors do not inherit that status), and that people made landless by acquisition of their land are also covered. Residence, an Aadhaar address or farmland in another State does not satisfy the definition. Collect the buyer’s revenue records, ancestry or succession papers and any agriculturist certificate issued by the revenue authorities. Where a company, trust, society, partnership or several purchasers are involved, examine each proposed holder separately. Put the lawyer’s conclusion and the evidence behind it in writing before signing a binding agreement.',
          hi: 'पहला प्रश्न प्लॉट नंबर नहीं, बल्कि यह है कि प्रस्तावित खरीदार कृषक है या नहीं। 1997 के संशोधन के बाद धारा 2(2) के अनुसार कृषक वह भू-स्वामी है जो हिमाचल प्रदेश के किसी राजस्व गाँव (एस्टेट) में स्वयं भूमि जोतता है। धारा 2(4) के अनुसार “स्वयं जोतना” का अर्थ है अपने खाते से, अपने श्रम से, परिवार के सदस्य के श्रम से, या स्वयं/परिवार के सदस्य की व्यक्तिगत देखरेख में नकद मजदूरी पर रखे मजदूरों या नौकरों से खेती करना। संयुक्त परिवार में किसी भी सदस्य की खेती मान्य है। धारा 2(5) में “परिवार” में पति/पत्नी, बच्चे, माता-पिता, दादा-दादी, भाई और कुछ श्रेणियों की बहनें शामिल हैं। धारा 2(10) भू-स्वामी के पूर्ववर्ती और उत्तराधिकारी को भी भू-स्वामी मानती है; इसी आधार पर राजस्व विभाग ने स्पष्ट किया है कि जिस हिमाचली महिला के माता-पिता कृषक हैं, वह गैर-कृषक से विवाह के बाद भी कृषक रहती है (उसके अपने उत्तराधिकारियों को यह दर्जा नहीं मिलता), और जिनकी भूमि अधिग्रहण से चली गई है वे भी शामिल हैं। केवल निवास, आधार का पता या दूसरे राज्य की कृषि भूमि इस परिभाषा को पूरा नहीं करती। खरीदार के राजस्व रिकॉर्ड, वंश/उत्तराधिकार दस्तावेज़ और राजस्व अधिकारियों से जारी कृषक प्रमाणपत्र लें। कंपनी, ट्रस्ट, सोसाइटी, साझेदारी या कई खरीदार हों तो हर प्रस्तावित धारक की अलग जाँच करें। बाध्यकारी समझौते से पहले वकील का निष्कर्ष और उसका आधार लिखित में लें।',
        },
      },
      {
        title: {
          en: 'Check whether the transaction itself is covered',
          hi: 'हस्तांतरण का प्रकार जाँचें',
        },
        citation: {
          en: 'Section 118(1), Explanations I and II to section 118, and section 118(3)',
          hi: 'धारा 118(1), धारा 118 के स्पष्टीकरण I और II, तथा धारा 118(3)',
        },
        body: {
          en: 'Section 118(1) bars any transfer of land in favour of a non-agriculturist, whether by sale, gift, will, exchange, lease, mortgage with possession, creation of a tenancy or any other manner. It expressly includes transfers by a civil-court decree or for recovery of arrears of land revenue. The Explanation says three things are not treated as a “transfer”: inheritance; a gift made or will executed in favour of legal heirs of the donor or testator; and a lease of land or building in a municipal area. It also says two things are treated as transfers: a benami transaction in which land goes to an agriculturist for a price paid or provided by a non-agriculturist, and any general or special power of attorney, or agreement, meant to put a non-agriculturist in possession so that he can deal with the land as if he were the owner. For this section “land” also includes land recorded as Gair-mumkin and the site of a building in a town or village not used for agriculture, but not a built-up area in a municipal area (a Nagar Panchayat, Cantonment Board, Municipal Council or Municipal Corporation). Sub-section (3) bars registration of a document that contravenes sub-section (1), with limited provisos for leases of the whole or part of a building and for mortgages taken to raise construction or improvement loans from the Government or a recognised financial institution. An agreement dressed up as a long lease, power of attorney or company transfer is therefore exactly what the Explanation targets. Ask counsel to classify the instrument, identify the applicable clause and confirm whether permission or an exclusion is needed before possession or money changes hands.',
          hi: 'धारा 118(1) गैर-कृषक के पक्ष में भूमि के किसी भी हस्तांतरण पर रोक लगाती है, चाहे वह बिक्री, दान, वसीयत, विनिमय, पट्टा, कब्जे सहित बंधक, किरायेदारी सृजन या किसी अन्य तरीके से हो। इसमें दीवानी न्यायालय की डिक्री या भू-राजस्व बकाया की वसूली के लिए किया गया हस्तांतरण भी शामिल है। स्पष्टीकरण के अनुसार तीन बातें “हस्तांतरण” नहीं मानी जातीं: विरासत; दाता या वसीयतकर्ता के विधिक वारिसों के पक्ष में दान या वसीयत; और नगरीय क्षेत्र में भूमि या भवन का पट्टा। दो बातें हस्तांतरण मानी जाती हैं: बेनामी लेन-देन, जिसमें भूमि कृषक के नाम पर पर कीमत गैर-कृषक देता है, और ऐसी कोई सामान्य या विशेष मुख्तारनामा या करार जिसका उद्देश्य गैर-कृषक को कब्जा देकर उसे मालिक की तरह भूमि पर अधिकार देना है। इस धारा के लिए “भूमि” में गैर-मुमकिन दर्ज भूमि और नगर/गाँव में गैर-कृषि उपयोग वाली भवन-भूमि भी शामिल है, पर नगरीय क्षेत्र (नगर पंचायत, छावनी बोर्ड, नगर परिषद या नगर निगम) का निर्मित क्षेत्र नहीं। उप-धारा (3) के अनुसार उप-धारा (1) के विरुद्ध दस्तावेज़ का पंजीकरण नहीं हो सकता; अपवाद केवल भवन के पूरे या कुछ हिस्से के पट्टे और सरकार या मान्यता प्राप्त वित्तीय संस्था से निर्माण/सुधार हेतु ऋण के लिए बंधक के हैं। लंबी लीज, मुख्तारनामा या कंपनी हस्तांतरण के रूप में सजाया गया समझौता ठीक वही है जिसे स्पष्टीकरण पकड़ता है। कब्जा या पैसा देने से पहले वकील से दस्तावेज़ का वर्गीकरण कराएँ और पता करें कि अनुमति या अपवाद की आवश्यकता है या नहीं।',
        },
      },
      {
        title: {
          en: 'Know the statutory exceptions, and what each one still requires',
          hi: 'वैधानिक अपवाद जानें और हर एक की शेष शर्तें समझें',
        },
        citation: {
          en: 'Section 118(2)(a) to (h) and its provisos; section 5 of the Amendment Act 6 of 1988 (savings)',
          hi: 'धारा 118(2)(a) से (h) और उसके परंतुक; संशोधन अधिनियम संख्या 6 सन् 1988 की धारा 5 (व्यावृत्ति)',
        },
        body: {
          en: 'Section 118(2) lists the people and bodies in whose favour a transfer is not prohibited. The list below follows the Revenue Department’s compendium, which compiles the section and instructions up to 2012. Check each clause against the current statutory text, later amendments and notifications before relying on it. An exception is a legal route, not a substitute for paperwork: obtain the document that proves the buyer qualifies.',
          hi: 'धारा 118(2) उन व्यक्तियों और निकायों की सूची देती है जिनके पक्ष में हस्तांतरण निषिद्ध नहीं है। नीचे की सूची राजस्व विभाग के संकलन पर आधारित है, जिसमें धारा और निर्देश 2012 तक संकलित हैं। किसी अपवाद पर भरोसा करने से पहले उसे वर्तमान वैधानिक पाठ, बाद के संशोधनों और अधिसूचनाओं से मिलाएँ। अपवाद कानूनी मार्ग है, कागज़ी कार्रवाई का विकल्प नहीं: खरीदार की पात्रता सिद्ध करने वाला दस्तावेज़ लें।',
        },
        list: {
          en: [
            '(a) A landless labourer.',
            '(b) A landless person belonging to a Scheduled Caste or Scheduled Tribe.',
            '(c) A village artisan.',
            '(d) A landless person carrying on an allied pursuit (dairy farming, poultry, livestock breeding, grazing and similar pursuits under section 2(14)).',
            '(dd) A person who, at the commencement of the Act, worked and continues to work for gain in an estate in Himachal Pradesh, buying land in a municipal area to build a dwelling house (up to 500 square metres) or a shop or commercial establishment (up to 300 square metres), provided he owns no vacant land or dwelling house in any municipal area of the State.',
            '(e) The State or Central Government, a Government company, a company incorporated under the Companies Act, 1956 for which land is acquired through the State Government under the Land Acquisition Act, 1894, or a statutory body, corporation or board owned and controlled by either Government.',
            '(f) A person who became a non-agriculturist because his land was acquired for a public purpose under the Land Acquisition Act, 1894, or vested in tenants under the Act. The Revenue Department has directed that a certificate be issued for this clause, and the benefit extends to successors and predecessors in interest.',
            '(g) A non-agriculturist buying land to build a house or shop, or buying a built-up house or shop, from the Himachal Pradesh Housing and Urban Development Authority (HIMUDA), a Development Authority under the Town and Country Planning Act, 1977, or another statutory housing corporation.',
            '(h) A non-agriculturist with the State Government’s permission for a prescribed purpose (covered in the next two sections).',
          ],
          hi: [
            '(a) भूमिहीन मजदूर।',
            '(b) अनुसूचित जाति या अनुसूचित जनजाति का भूमिहीन व्यक्ति।',
            '(c) ग्रामीण कारीगर।',
            '(d) संबद्ध व्यवसाय (डेयरी, मुर्गी पालन, पशु-प्रजनन, चराई आदि, धारा 2(14)) करने वाला भूमिहीन व्यक्ति।',
            '(dd) जो व्यक्ति अधिनियम के प्रारंभ पर हिमाचल प्रदेश के किसी एस्टेट में लाभ के लिए कार्यरत था और अब भी है, और नगरीय क्षेत्र में आवासीय मकान (अधिकतम 500 वर्ग मीटर) या दुकान/वाणिज्यिक प्रतिष्ठान (अधिकतम 300 वर्ग मीटर) के लिए भूमि ले रहा है, बशर्ते प्रदेश के किसी नगरीय क्षेत्र में उसके पास खाली भूमि या आवासीय मकान न हो।',
            '(e) राज्य या केंद्र सरकार, सरकारी कंपनी, कंपनी अधिनियम, 1956 के अंतर्गत पंजीकृत वह कंपनी जिसके लिए भूमि भूमि अधिग्रहण अधिनियम, 1894 के तहत राज्य सरकार ने अधिगृहीत की हो, या राज्य/केंद्र सरकार के स्वामित्व व नियंत्रण वाला सांविधिक निकाय, निगम या बोर्ड।',
            '(f) वह व्यक्ति जो भूमि अधिग्रहण अधिनियम, 1894 के तहत सार्वजनिक प्रयोजन के लिए भूमि अधिग्रहण से, या अधिनियम के तहत भूमि के काश्तकारों में निहित होने से गैर-कृषक हो गया है। राजस्व विभाग ने इस खंड के लिए प्रमाणपत्र जारी करने के निर्देश दिए हैं, और लाभ पूर्ववर्ती व उत्तराधिकारी को भी मिलता है।',
            '(g) गैर-कृषक जो हिमाचल प्रदेश आवास एवं शहरी विकास प्राधिकरण (हिमुडा), नगर एवं ग्राम योजना अधिनियम, 1977 के तहत विकास प्राधिकरण या किसी अन्य सांविधिक आवास निगम से मकान या दुकान के निर्माण के लिए भूमि या बना-बनाया मकान/दुकान खरीदता है।',
            '(h) राज्य सरकार की अनुमति से गैर-कृषक, निर्धारित प्रयोजनों के लिए (अगले दो अनुभागों में विवरण)।',
          ],
        },
        note: {
          en: 'Cautions. A buyer under clause (dd), (g) or (h) stays a non-agriculturist for the purposes of the Act, so any later transfer needs fresh scrutiny. Clauses (dd) and (h) also carry a utilisation condition with a forfeiture consequence. The Explanation to sub-section (1) separately excludes inheritance, gifts or wills to legal heirs and leases in municipal areas from the meaning of “transfer”. Transfers made before the 1988 amendment within municipal limits for houses, shops, offices or industrial units are protected by a savings clause. Do not rely on a broker’s label: obtain the certificate, allotment letter or order that proves the exception.',
          hi: 'सावधानियाँ। खंड (dd), (g) या (h) के अंतर्गत खरीदने वाला अधिनियम के प्रयोजन के लिए गैर-कृषक ही रहता है, इसलिए आगे के हर हस्तांतरण की नई जाँच चाहिए। खंड (dd) और (h) में उपयोग की शर्त भी है जिसका उल्लंघन होने पर भूमि राज्य में निहित हो सकती है। उप-धारा (1) का स्पष्टीकरण अलग से विरासत, विधिक वारिसों को दान/वसीयत और नगरीय क्षेत्र के पट्टे को “हस्तांतरण” से बाहर रखता है। 1988 के संशोधन से पहले नगरीय सीमा में मकान, दुकान, कार्यालय या औद्योगिक इकाई के लिए हुए हस्तांतरण व्यावृत्ति खंड से सुरक्षित हैं। दलाल के कथन पर निर्भर न रहें: अपवाद सिद्ध करने वाला प्रमाणपत्र, आवंटन पत्र या आदेश प्राप्त करें।',
        },
      },
      {
        title: {
          en: 'How the permission process works (Rule 38-A and Form LR-XIV)',
          hi: 'अनुमति प्रक्रिया कैसे चलती है (नियम 38-A और फॉर्म LR-XIV)',
        },
        citation: {
          en: 'Section 118(2)(h); Rule 38-A, H.P. Tenancy and Land Reforms Rules, 1975; Revenue Department letters of 22 September 2011 and 30 July 2012',
          hi: 'धारा 118(2)(h); नियम 38-A, हि.प्र. काश्तकारी एवं भूमि सुधार नियम, 1975; राजस्व विभाग के पत्र दिनांक 22 सितंबर 2011 और 30 जुलाई 2012',
        },
        body: {
          en: 'A non-agriculturist who wants to acquire land by sale, gift, will, exchange, lease or mortgage with possession applies on Form LR-XIV to the Collector (Deputy Commissioner) of the district where the land lies. The Collector checks that the application and documents are complete, returns it once with all objections stated together if they are not, and otherwise recommends it to the State Government. The Rules prescribe 30 days for the Collector’s recommendation and 30 days for the State Government to allow or reject the application, but real processing can take longer, so do not build a closing date around them. A rejected applicant may seek review within 60 days of the order. The Revenue Department’s instructions treat six situations as part of this machinery: an application to buy for a purpose listed in the Rules; permission to sell land bought with permission; permission for a non-agriculturist to buy from such a seller; change of purpose; extension of the utilisation period; and extension of the period for registering the sale deed. The online permission module began in 2019. In its 2 November 2023 guidelines, the Revenue Department directed that Section 118 permission cases be submitted through the Single Window Clearance portal and that physical files should not be sent to the Government. The guidelines require the proposed land’s Jamabandi and a Patwari report, countersigned by the Tehsildar or Naib-Tehsildar, on title, ownership and other land details. They also specify “put to use” certificates for approved commercial and residential purposes. Check the live portal for the current application workflow and ask the Deputy Commissioner’s office to confirm the applicable purpose and utilisation deadline before relying on an approval. The documents below are those listed in Part II of Form LR-XIV and should be read with later government instructions.',
          hi: 'जो गैर-कृषक बिक्री, दान, वसीयत, विनिमय, पट्टे या कब्जे सहित बंधक से भूमि लेना चाहता है, वह भूमि जिस जिले में है उसके कलेक्टर (उपायुक्त) को फॉर्म LR-XIV पर आवेदन करता है। कलेक्टर आवेदन और दस्तावेज़ों की पूर्णता जाँचता है; कमी हो तो सभी आपत्तियाँ एक साथ बताकर आवेदन लौटा देता है, अन्यथा राज्य सरकार को अनुशंसा भेजता है। नियमों में कलेक्टर की अनुशंसा के लिए 30 दिन और राज्य सरकार के निर्णय के लिए 30 दिन निर्धारित हैं, पर वास्तविक समय अधिक लग सकता है, इसलिए सौदे की तिथि इन पर आधारित न करें। अस्वीकृति के आदेश से 60 दिन के भीतर पुनर्विचार का आवेदन किया जा सकता है। राजस्व विभाग के निर्देश छह स्थितियों को इसी प्रक्रिया में रखते हैं: नियमों में सूचीबद्ध प्रयोजन के लिए खरीद का आवेदन; अनुमति से खरीदी भूमि बेचने की अनुमति; ऐसे विक्रेता से गैर-कृषक द्वारा खरीदने की अनुमति; प्रयोजन में बदलाव; उपयोग की अवधि में विस्तार; और बिक्री विलेख के पंजीकरण की अवधि में विस्तार। धारा 118 अनुमतियों का ऑनलाइन मॉड्यूल 2019 में शुरू हुआ। राजस्व विभाग ने 2 नवंबर 2023 के दिशा-निर्देशों में धारा 118 के अनुमति मामलों को Single Window Clearance पोर्टल के माध्यम से जमा करने और सरकार को भौतिक फाइलें न भेजने का निर्देश दिया। प्रस्तावित भूमि की जमाबंदी तथा शीर्षक, स्वामित्व और अन्य भूमि विवरणों पर पटवारी की रिपोर्ट—जिस पर तहसीलदार या नायब तहसीलदार के हस्ताक्षर हों—आवश्यक बताई गई है। दिशा-निर्देश स्वीकृत व्यावसायिक और आवासीय प्रयोजनों के लिए “उपयोग में लाने” के प्रमाणपत्र भी निर्दिष्ट करते हैं। वर्तमान आवेदन प्रक्रिया के लिए लाइव पोर्टल देखें और स्वीकृति पर निर्भर होने से पहले लागू प्रयोजन तथा उपयोग-अवधि की पुष्टि उपायुक्त कार्यालय से करें। नीचे फॉर्म LR-XIV के भाग-II में सूचीबद्ध दस्तावेज़ हैं; इन्हें बाद के सरकारी निर्देशों के साथ पढ़ें।',
        },
        list: {
          en: [
            'Latest Jamabandi and Tatima (shajra) of the land.',
            'A copy of the agreement between the transferor and the transferee.',
            'A declaration by the transferor that he will not become landless after the transfer and will not claim benefits under schemes for the landless. Since July 2012 a self-attested declaration with a photo-ID copy is accepted instead of an affidavit.',
            'Where one Khasra or part of it is transferred out of a joint holding, a no-objection from all co-sharers and tenants. This is not needed when a share in the entire holding is transferred.',
            'Proof that the applicant is eligible for the chosen purpose, such as a certificate from a revenue officer or, for most commercial purposes, an Essentiality Certificate from the department concerned.',
            'For a resale of land bought under Section 118, proof that the land was used for the permitted purpose within the allowed period.',
          ],
          hi: [
            'भूमि की नवीनतम जमाबंदी और ततीमा (शजरा)।',
            'हस्तांतरणकर्ता और हस्तांतरिती के बीच हुए करार की प्रति।',
            'हस्तांतरणकर्ता की घोषणा कि हस्तांतरण के बाद वह भूमिहीन नहीं होगा और भूमिहीनों की योजनाओं का लाभ नहीं माँगेगा। जुलाई 2012 से शपथ-पत्र के स्थान पर फोटो पहचान-पत्र की प्रति सहित स्व-सत्यापित घोषणा स्वीकार्य है।',
            'संयुक्त जोत में से कोई खसरा या उसका भाग हस्तांतरित हो तो सभी सह-हिस्सेदारों और काश्तकारों की अनापत्ति। पूरी जोत में हिस्सा हस्तांतरित हो तो यह आवश्यक नहीं।',
            'चुने गए प्रयोजन के लिए आवेदक की पात्रता का प्रमाण, जैसे राजस्व अधिकारी का प्रमाणपत्र या अधिकांश वाणिज्यिक प्रयोजनों के लिए संबंधित विभाग का आवश्यकता प्रमाणपत्र (Essentiality Certificate)।',
            'धारा 118 के तहत खरीदी भूमि के पुनर्विक्रय पर, अनुमत अवधि में उस प्रयोजन के लिए उपयोग का प्रमाण।',
          ],
        },
        link: {
          href: 'https://emerginghimachal.hp.gov.in/',
          label: {
            en: 'Himachal Pradesh Single Window portal (Essentiality Certificates)',
            hi: 'हिमाचल प्रदेश सिंगल विंडो पोर्टल (आवश्यकता प्रमाणपत्र)',
          },
        },
      },
      {
        title: {
          en: 'Permission must match the land and purpose',
          hi: 'अनुमति भूमि और उद्देश्य से मेल खाए',
        },
        citation: {
          en: 'Rule 38-A(3), H.P. Tenancy and Land Reforms Rules, 1975 (as reproduced in the Revenue Department compendium, amended up to 2012)',
          hi: 'नियम 38-A(3), हि.प्र. काश्तकारी एवं भूमि सुधार नियम, 1975 (राजस्व विभाग के संकलन के अनुसार, 2012 तक संशोधित)',
        },
        body: {
          en: 'A Section 118 permission is not a reusable licence to buy any property. Rule 38-A(3) allows permission only for listed purposes and within stated area limits, and it ties each purpose to who may qualify. Verify the applicant, seller, Khasra numbers, area, village, purpose and every condition in the actual order. If the permission was obtained for a residence, industry or tourism project, confirm that the present deed and intended development stay within it. A mismatch should be cleared by the issuing authority in writing, not explained orally by an intermediary. The purposes and limits below are as reproduced in the compendium, so check the current Rule 38-A.',
          hi: 'धारा 118 की अनुमति किसी भी संपत्ति को खरीदने का दोबारा उपयोग होने वाला लाइसेंस नहीं है। नियम 38-A(3) केवल सूचीबद्ध प्रयोजनों और निर्धारित क्षेत्रफल सीमा के भीतर अनुमति देता है और हर प्रयोजन को पात्र व्यक्तियों से जोड़ता है। आदेश में खरीदार, विक्रेता, खसरा, क्षेत्रफल, गाँव, उद्देश्य और सभी शर्तें मिलाएँ। आवास, उद्योग या पर्यटन परियोजना के लिए मिली अनुमति हो तो देखें कि वर्तमान डीड और प्रस्तावित विकास उसी दायरे में रहें। असंगति जारी करने वाले प्राधिकरण से लिखित में दूर कराएँ, बिचौलिए के मौखिक स्पष्टीकरण से नहीं। नीचे के प्रयोजन और सीमाएँ संकलन के अनुसार हैं; वर्तमान नियम 38-A से मिलान करें।',
        },
        list: {
          en: [
            'Agriculture or horticulture: up to 4 acres, rural area only. The transferor must not become landless or houseless, and an Essentiality Certificate from the department concerned is needed.',
            'Residential house: 150 to 500 square metres. Eligible categories include those who worked in the State for gain since the Act began, those who have worked in the State for more than 30 years with the local body’s recommendation, employees with a bona fide Himachali certificate, Padma or gallantry award winners, and other eminent persons recommended by a committee of Principal Secretaries. The Deputy Commissioner recommends.',
            'Built-up residential building or part of one: up to 500 square metres. Any Indian citizen, an OCI or a legal entity registered in India may buy, and the seller must be registered with the Town and Country Planning Department where it has not already issued an NOC or approval.',
            'Shop: 150 to 300 square metres, for the same categories of worker as the residential house, on the Deputy Commissioner’s recommendation.',
            'Industrial, religious, tourism, apartment, hydel, BT or IT projects: area as certified by the department concerned, with an Essentiality Certificate.',
            'Socially useful activities such as old-age homes, gaushalas, health facilities, orphanages, and education or sports facilities: area as certified by the department, with an Essentiality Certificate.',
            'Public-use facilities normally run for profit, such as shopping malls, office complexes, garages, cold stores, service stations and petrol pumps: area as certified by the department, with an Essentiality Certificate.',
          ],
          hi: [
            'कृषि या बागवानी: अधिकतम 4 एकड़, केवल ग्रामीण क्षेत्र में। हस्तांतरणकर्ता भूमिहीन या बेघर न हो और संबंधित विभाग का आवश्यकता प्रमाणपत्र चाहिए।',
            'आवासीय मकान: 150 से 500 वर्ग मीटर। पात्र श्रेणियों में अधिनियम के प्रारंभ से प्रदेश में लाभ के लिए कार्यरत व्यक्ति, स्थानीय निकाय की सिफारिश पर 30 वर्ष से अधिक समय से प्रदेश में कार्यरत व्यक्ति, बोनाफाइड हिमाचली प्रमाणपत्र वाले कर्मचारी, पद्म या वीरता पुरस्कार विजेता, और प्रधान सचिवों की समिति द्वारा अनुशंसित अन्य प्रतिष्ठित व्यक्ति शामिल हैं। उपायुक्त अनुशंसा करता है।',
            'बना-बनाया आवासीय भवन या उसका भाग: अधिकतम 500 वर्ग मीटर। कोई भी भारतीय नागरिक, ओसीआई या भारत में पंजीकृत विधिक इकाई खरीद सकती है, और जहाँ नगर एवं ग्राम योजना विभाग ने एनओसी/स्वीकृति न दी हो वहाँ विक्रेता का उस विभाग में पंजीकृत होना आवश्यक है।',
            'दुकान: 150 से 300 वर्ग मीटर, आवासीय मकान जैसी ही कार्यरत श्रेणियों के लिए, उपायुक्त की अनुशंसा पर।',
            'औद्योगिक, धार्मिक, पर्यटन, अपार्टमेंट, जल-विद्युत, बीटी या आईटी परियोजनाएँ: संबंधित विभाग द्वारा प्रमाणित क्षेत्रफल, आवश्यकता प्रमाणपत्र सहित।',
            'सामाजिक रूप से उपयोगी गतिविधियाँ, जैसे वृद्धाश्रम, गौसदन, स्वास्थ्य सुविधाएँ, अनाथालय, शिक्षा या खेल सुविधाएँ: विभाग द्वारा प्रमाणित क्षेत्रफल, आवश्यकता प्रमाणपत्र सहित।',
            'सामान्यतः लाभ के लिए चलने वाली सार्वजनिक उपयोग की सुविधाएँ, जैसे शॉपिंग मॉल, कार्यालय परिसर, गैराज, कोल्ड स्टोर, सर्विस स्टेशन और पेट्रोल पंप: विभाग द्वारा प्रमाणित क्षेत्रफल, आवश्यकता प्रमाणपत्र सहित।',
          ],
        },
      },
      {
        title: {
          en: 'Permission conditions and utilisation deadlines',
          hi: 'अनुमति की शर्तें और उपयोग की समय-सीमा',
        },
        citation: {
          en: 'Section 118(2), proviso; Rule 38-A(3), provisos; Revenue Department instructions of 22 September 2011 and 15 March 2012',
          hi: 'धारा 118(2), परंतुक; नियम 38-A(3), परंतुक; राजस्व विभाग के निर्देश दिनांक 22 सितंबर 2011 और 15 मार्च 2012',
        },
        body: {
          en: 'Permission comes with clocks. Under Rule 38-A the permission itself is valid for one year from the date of the State Government’s order, which the Government may extend for reasons recorded in writing, so the sale deed must be registered inside that window or an extension sought. Once the deed is registered, the buyer must put the land to the permitted use within three years, extendable by up to two more years by the State Government for reasons recorded in writing. If the buyer fails to do so, diverts the land to another use without permission, or sells or gifts it without permission, the land vests in the State Government free of all encumbrances in the prescribed manner. The March 2012 instructions soften the practical edges. Permission to sell or change the purpose is ordinarily granted if sought within the period, if the land has been used as intended, or if it has been partly used, for example when a structure is partly or fully built. Where nothing was done despite bona fide efforts, the time spent obtaining essential statutory approvals can be excluded, but only after the department concerned records the facts in a speaking order and forwards the case through the Deputy Commissioner.',
          hi: 'अनुमति के साथ समय-सीमाएँ जुड़ी होती हैं। नियम 38-A के अनुसार अनुमति स्वयं राज्य सरकार के आदेश की तिथि से एक वर्ष के लिए वैध है, जिसे सरकार लिखित कारण दर्ज कर बढ़ा सकती है; इसलिए बिक्री विलेख उसी अवधि में पंजीकृत होना चाहिए या विस्तार माँगना चाहिए। विलेख पंजीकृत होने के बाद खरीदार को तीन वर्ष के भीतर भूमि को अनुमत प्रयोजन में लगाना होता है, जिसे राज्य सरकार लिखित कारण दर्ज कर अधिकतम दो वर्ष और बढ़ा सकती है। ऐसा न करने, बिना अनुमति किसी अन्य उपयोग में बदलने, या बिना अनुमति बेचने/दान करने पर भूमि निर्धारित तरीके से सभी भारों से मुक्त होकर राज्य सरकार में निहित हो जाती है। मार्च 2012 के निर्देश व्यावहारिक कठोरता घटाते हैं। अवधि के भीतर माँगने पर, भूमि का इच्छित उपयोग हो चुका हो तो, या आंशिक उपयोग हुआ हो (जैसे संरचना आंशिक या पूर्ण बनी हो) तो बेचने या प्रयोजन बदलने की अनुमति सामान्यतः दी जाती है। सद्भावनापूर्ण प्रयास के बावजूद कुछ न हो सका हो तो आवश्यक सांविधिक स्वीकृतियाँ लेने में लगा समय अवधि से बाहर रखा जा सकता है, पर तभी जब संबंधित विभाग तथ्य दर्ज कर तर्कसंगत आदेश पारित करे और मामला उपायुक्त के माध्यम से भेजे।',
        },
        list: {
          en: [
            'The date of the permission order and its one-year validity for registering the deed.',
            'The date of registration, from which the three-year utilisation period runs, plus any extension of up to two years.',
            'The exact permitted purpose and area. Any change of purpose needs the State Government’s permission first.',
            'Resale needs permission. The application carries the original permission and any extension letter or, after the period has run, a utilisation certificate from the department, local body or revenue officer.',
            'A later non-agriculturist buyer needs his own permission on Form LR-XIV. Where the purpose is unchanged, the department’s recommendation can replace a fresh Essentiality Certificate.',
          ],
          hi: [
            'अनुमति आदेश की तिथि और विलेख के पंजीकरण के लिए उसकी एक वर्ष की वैधता।',
            'पंजीकरण की तिथि, जिससे तीन वर्ष की उपयोग अवधि और अधिकतम दो वर्ष का विस्तार गिना जाता है।',
            'अनुमत प्रयोजन और क्षेत्रफल की ठीक-ठीक जानकारी। प्रयोजन बदलने से पहले राज्य सरकार की अनुमति चाहिए।',
            'पुनर्विक्रय के लिए अनुमति चाहिए। आवेदन के साथ मूल अनुमति और विस्तार पत्र (यदि हो), या अवधि बीत जाने पर विभाग, स्थानीय निकाय या राजस्व अधिकारी का उपयोग प्रमाणपत्र लगता है।',
            'बाद के गैर-कृषक खरीदार को फॉर्म LR-XIV पर अपनी अनुमति लेनी होती है। प्रयोजन वही हो तो नए आवश्यकता प्रमाणपत्र के स्थान पर विभाग की अनुशंसा पर्याप्त हो सकती है।',
          ],
        },
        note: {
          en: 'Status checked 15 December 2026: the latest official Assembly record located still shows Bill No. 25 of 2025 referred to a Select Committee on 5 December 2025; I could not locate a later committee report or an enacted amending Act in the official records reviewed. The Bill’s proposals are not law unless enacted and brought into force. The Revenue Department compendium reproduces the Section 118 text and instructions up to 2012; this guide separately incorporates the Himachal Pradesh Tenancy and Land Reforms (Amendment) Act, 2022 (Act No. 3 of 2023), which changed the utilisation period in Section 118(2)(h) from two years plus a possible one-year extension to three years plus a possible two-year extension. Confirm any transaction-specific condition in the permission order and current Gazette before relying on it.',
          hi: 'स्थिति 15 दिसंबर 2026 को जाँची गई: उपलब्ध नवीनतम आधिकारिक विधानसभा रिकॉर्ड में विधेयक संख्या 25/2025 अब भी 5 दिसंबर 2025 को प्रवर समिति को भेजा हुआ दिखता है; जाँचे गए आधिकारिक रिकॉर्ड में बाद की समिति रिपोर्ट या लागू संशोधन अधिनियम नहीं मिला। विधेयक के प्रस्ताव तब तक कानून नहीं हैं जब तक वे अधिनियमित होकर लागू न हों। राजस्व विभाग का संकलन धारा 118 का पाठ और निर्देश 2012 तक देता है; इस मार्गदर्शिका में धारा 118(2)(h) की उपयोग अवधि पर हिमाचल प्रदेश काश्तकारी एवं भूमि सुधार (संशोधन) अधिनियम, 2022 (अधिनियम संख्या 3/2023) का बदलाव अलग से शामिल है। इसने दो वर्ष और संभावित एक वर्ष के विस्तार को तीन वर्ष और संभावित दो वर्ष के विस्तार में बदला। भरोसा करने से पहले अनुमति आदेश की लेन-देन-विशिष्ट शर्तें और वर्तमान राजपत्र जाँचें।',
        },
      },
      {
        title: {
          en: 'Sequence the agreement, permission and payment',
          hi: 'समझौता, अनुमति और भुगतान का क्रम तय करें',
        },
        body: {
          en: 'The commercial documents should anticipate that permission may take time, be conditional or be refused. A carefully drafted agreement can make the transaction subject to permission, define who prepares the application, require the seller’s cooperation and establish a clear refund mechanism if approval is not obtained. Avoid large non-refundable token payments based on a promise that permission is routine. Do not take informal possession or begin construction while eligibility and approval remain unresolved. Also diarise the one-year validity of the permission for registering the deed and the utilisation clock that starts on registration. Payment milestones should follow verified legal milestones, not the pressure of a broker’s closing date.',
          hi: 'अनुमति में समय लग सकता है, शर्त लग सकती है या आवेदन अस्वीकृत हो सकता है। समझौते में अनुमति को पूर्व शर्त, आवेदन की जिम्मेदारी, विक्रेता का सहयोग और अस्वीकृति पर स्पष्ट धनवापसी लिखें। “अनुमति सामान्य प्रक्रिया है” कहकर बड़ी गैर-वापसी योग्य टोकन राशि न दें। पात्रता और अनुमति तय होने तक अनौपचारिक कब्जा या निर्माण शुरू न करें। विलेख के पंजीकरण के लिए अनुमति की एक वर्ष की वैधता और पंजीकरण से शुरू होने वाली उपयोग-अवधि की तिथियाँ डायरी में दर्ज करें। भुगतान के चरण सत्यापित कानूनी चरणों के अनुसार हों, दलाल की समय-सीमा के दबाव के अनुसार नहीं।',
        },
      },
      {
        title: {
          en: 'Verify the permission, and the current law, independently',
          hi: 'अनुमति और वर्तमान कानून को स्वतंत्र रूप से सत्यापित करें',
        },
        body: {
          en: 'A photocopy, WhatsApp image or application receipt is not the final verification. Obtain the signed order and annexures, check the file and dispatch references, and confirm authenticity and current status with the issuing Revenue authority. Read the conditions on registration, construction, commencement, utilisation, transfer and reporting. Compare the permission’s land schedule word for word with the latest Jamabandi, Tatima and draft deed. If the seller previously acquired the property under Section 118, inspect that earlier permission and the proof of utilisation as well. Keep certified copies in the closing file and make sure the registered deed recites the correct permission particulars.',
          hi: 'फोटो कॉपी, व्हाट्सऐप चित्र या आवेदन रसीद अंतिम सत्यापन नहीं। हस्ताक्षरित आदेश और संलग्नक लें, फाइल/डिस्पैच संदर्भ मिलाएँ और जारी करने वाले राजस्व प्राधिकरण से प्रामाणिकता और वर्तमान स्थिति की पुष्टि करें। पंजीकरण, निर्माण, प्रारंभ, उपयोग, हस्तांतरण और रिपोर्टिंग की शर्तें पढ़ें। अनुमति की भूमि अनुसूची को नवीनतम जमाबंदी, ततीमा और ड्राफ्ट डीड से शब्दशः मिलाएँ। विक्रेता ने पहले धारा 118 के तहत संपत्ति ली हो तो वह पुरानी अनुमति और उपयोग का प्रमाण भी देखें। प्रमाणित प्रतियाँ सौदे की फाइल में रखें और सुनिश्चित करें कि पंजीकृत विलेख में अनुमति का सही विवरण दर्ज हो।',
        },
        note: {
          en: 'Check the law as it stands today. The statutory text above follows the compendium current to 2012. In December 2025 the Assembly referred the Tenancy and Land Reforms (Amendment) Bill, 2025 to a Select Committee. As introduced, it proposed building leases of up to 10 years in rural areas without permission, extending the HIMUDA exemption to later purchasers, exempting agriculturist-only co-operative societies, and extra utilisation time against a penalty. We could not confirm its final outcome, so verify with the Revenue Department or a Himachal property lawyer whether any of it has become law.',
          hi: 'आज की स्थिति में कानून जाँचें। ऊपर का सांविधिक पाठ 2012 तक के संकलन पर आधारित है। दिसंबर 2025 में विधानसभा ने काश्तकारी एवं भूमि सुधार (संशोधन) विधेयक, 2025 को प्रवर समिति को भेजा। प्रस्तुत रूप में उसमें ग्रामीण क्षेत्र में 10 वर्ष तक के भवन पट्टे बिना अनुमति के, हिमुडा अपवाद को बाद के खरीदारों तक, केवल कृषकों की सहकारी समितियों को छूट, और जुर्माने के साथ उपयोग के लिए अतिरिक्त समय देने के प्रस्ताव थे। हम इसका अंतिम परिणाम पुष्ट नहीं कर सके, इसलिए राजस्व विभाग या हिमाचली संपत्ति वकील से पता करें कि इनमें से कुछ कानून बना है या नहीं।',
        },
      },
      {
        title: {
          en: 'What happens if the transfer breaks Section 118',
          hi: 'धारा 118 का उल्लंघन होने पर क्या होता है',
        },
        citation: {
          en: 'Section 118(3), (3-A) to (3-D) and (4); Rule 38-B',
          hi: 'धारा 118(3), (3-A) से (3-D) और (4); नियम 38-B',
        },
        body: {
          en: 'The Registrar or Sub-Registrar may not register a document that contravenes sub-section (1). If one is presented, or if a Revenue Officer learns of a transfer made or proposed in contravention, the matter goes to the District Collector. The Collector must hear the parties, hold an inquiry and decide, ordinarily within six months. An aggrieved person can appeal to the Divisional Commissioner within 30 days, whose order is final, and the Financial Commissioner has revisional powers. A transfer finally held to be in contravention is void from the start, and the land together with structures, buildings and other attachments vests in the State Government free of all encumbrances. A buyer can therefore lose both the land and the money paid, which is why eligibility and permission must be settled before payment, not “corrected later” after registration.',
          hi: 'रजिस्ट्रार या उप-रजिस्ट्रार उप-धारा (1) के विरुद्ध किसी दस्तावेज़ का पंजीकरण नहीं कर सकता। ऐसा दस्तावेज़ प्रस्तुत हो, या राजस्व अधिकारी को उल्लंघन में हुए या प्रस्तावित हस्तांतरण की जानकारी मिले, तो मामला जिला कलेक्टर को जाता है। कलेक्टर को पक्षों को सुनकर जाँच करनी और सामान्यतः छह माह में निर्णय देना होता है। पीड़ित व्यक्ति 30 दिन के भीतर संभागीय आयुक्त के पास अपील कर सकता है, जिसका आदेश अंतिम है, और वित्तायुक्त के पास पुनरीक्षण की शक्ति है। जिस हस्तांतरण को अंततः उल्लंघन माना जाए वह प्रारंभ से ही शून्य होता है और भूमि, संरचनाओं, भवनों तथा अन्य जुड़ी वस्तुओं सहित सभी भारों से मुक्त होकर राज्य सरकार में निहित हो जाती है। इसलिए खरीदार भूमि और दिया हुआ धन दोनों खो सकता है; पात्रता और अनुमति भुगतान से पहले तय हों, पंजीकरण के बाद “बाद में ठीक करने” के भरोसे नहीं।',
        },
      },
      {
        title: {
          en: 'Section 118 is only one layer',
          hi: 'धारा 118 केवल एक परत है',
        },
        body: {
          en: 'Permission does not certify good title, erase a mortgage, settle a boundary or approve construction. Complete the ordinary title chain, mutation, encumbrance, litigation, map, access, land-use and planning checks in parallel. Confirm that the seller owns the stated share and that the permission describes the same parcel. If a bank, court, co-owner, tenant or government department has a competing interest, Section 118 approval does not remove it. Likewise, registration does not prove that every utilisation condition was later fulfilled. Create a post-registration compliance calendar and retain evidence of use, construction approvals and any reports required by the order.',
          hi: 'अनुमति अच्छा टाइटल प्रमाणित नहीं करती, बंधक समाप्त नहीं करती, सीमा तय नहीं करती और निर्माण स्वीकृति नहीं देती। टाइटल कड़ी, इंतकाल, भार, मुकदमा, नक्शा, रास्ता, भूमि उपयोग और नियोजन जाँच साथ-साथ करें। पुष्टि करें कि विक्रेता का बताया हिस्सा उसी का है और अनुमति उसी भूखंड का वर्णन करती है। बैंक, न्यायालय, सह-मालिक, काश्तकार या सरकारी विभाग का प्रतिस्पर्धी हित हो तो धारा 118 की अनुमति उसे नहीं हटाती। इसी तरह पंजीकरण यह सिद्ध नहीं करता कि बाद में हर उपयोग-शर्त पूरी हुई। पंजीकरण के बाद का अनुपालन कैलेंडर बनाएँ और उपयोग, निर्माण स्वीकृतियों तथा आदेश में माँगी गई रिपोर्टों के प्रमाण रखें।',
        },
      },
    ],
    takeaway: {
      en: 'Treat Section 118 as a transaction-specific legal gateway, not a checkbox. Establish whether the buyer is an agriculturist, classify the transfer, test it against the statutory exceptions, apply on Form LR-XIV where none applies, match the order to the land and purpose, and diarise the one-year registration window and the three-year utilisation deadline. The 2025 amendment Bill was referred to a Select Committee; as of 15 December 2026, no later committee report or enacted amendment was located in the official records reviewed. Recheck the Gazette and obtain transaction-specific advice before relying on any proposed change.',
      hi: 'धारा 118 को सामान्य चेकबॉक्स नहीं, बल्कि विशेष लेन-देन की कानूनी शर्त मानें। तय करें कि खरीदार कृषक है या नहीं, हस्तांतरण का वर्गीकरण करें, उसे वैधानिक अपवादों पर परखें, कोई अपवाद लागू न हो तो फॉर्म LR-XIV पर आवेदन करें, आदेश को भूमि और उद्देश्य से मिलाएँ, और एक वर्ष की पंजीकरण अवधि तथा तीन वर्ष की उपयोग-समय सीमा डायरी में दर्ज करें। 2025 का संशोधन विधेयक प्रवर समिति को भेजा गया था; 15 दिसंबर 2026 तक जाँचे गए आधिकारिक रिकॉर्ड में बाद की समिति रिपोर्ट या लागू संशोधन अधिनियम नहीं मिला। किसी प्रस्तावित बदलाव पर भरोसा करने से पहले राजपत्र और लेन-देन से जुड़ी कानूनी स्थिति की पुष्टि करें।',
    },
    sources: [
        { label: 'Himachal Pradesh Tenancy and Land Reforms Act, 1972 — India Code text', url: 'https://www.indiacode.nic.in/bitstream/123456789/5723/1/the_himachal_pradesh_tenancy_and_land_reforms_act%2C_1972.pdf' },
        { label: 'Himachal Pradesh Tenancy and Land Reforms (Amendment) Act, 2022 (Act No. 3 of 2023): Section 118 utilisation-period amendment, official Gazette', url: 'https://rajpatra.hp.gov.in/openFile.aspx?etype=Notice&id=40621' },
        { label: 'Government guidelines for Section 118 permission cases, dated 2 November 2023', url: 'https://dms.hp.gov.in/ViewPDF.aspx?fn=ubJmqS1dbV0hHH8eeIo%2FckLS8oVDu%2BotbRHB%2BTniNDISxMEgoMctWzzeF%2BWWRhRy&ot=2LiD6ggCMIp9mzvYCQJmrg%3D%3D' }
      ],
  },
  {
    slug: 'tatima-plot-map-boundary-access-check',
    image: '/images/himachal-concept-hero.webp',
    publishedAt: '2026-11-17T11:00:00+05:30',
    updatedAt: '2026-12-16T14:00:00+05:30',
    readTime: { en: '8 minute guide', hi: '8 मिनट की मार्गदर्शिका' },
    title: { en: 'Tatima and plot maps: how to verify boundary, area and legal access', hi: 'ततीमा और प्लॉट नक्शा: सीमा, क्षेत्रफल और कानूनी रास्ता कैसे जाँचें' },
    summary: { en: 'A map-to-ground workflow for checking whether the land shown by a seller is the same parcel described in the revenue record.', hi: 'विक्रेता द्वारा दिखाई भूमि और राजस्व रिकॉर्ड के भूखंड को मिलाने की नक्शा-से-मौका जाँच प्रक्रिया।' },
    intro: { en: 'A buyer can verify the owner and still be shown the wrong piece of land. A Tatima helps locate a Khasra or subdivision among neighbouring parcels, but it is not automatically a demarcation order or proof of possession. Match the district, tehsil, revenue village, full Khasra number, area and map date with the deed and latest Jamabandi. Then check the route to the site separately: physical access does not by itself prove a legal right of way. BhuNaksha is a digital reference where village mapping is available; coverage varies. Use it to prepare questions for the revenue office, not as a substitute for certified records, formal Nishandehi or legal-access review.', hi: 'मालिक की जाँच सही होने पर भी खरीदार को मौके पर गलत जमीन दिखाई जा सकती है। ततीमा किसी खसरे या उप-विभाजन को पड़ोसी भूखंडों के बीच पहचानने में मदद करता है, लेकिन यह अपने-आप निशानदेही आदेश या कब्जे का प्रमाण नहीं है। डीड और नवीनतम जमाबंदी से जिला, तहसील, राजस्व गाँव, पूरा खसरा नंबर, क्षेत्रफल और नक्शे की तारीख मिलाएँ। रास्ते की अलग जाँच करें—मौके पर पहुँच होना कानूनी रास्ते का अधिकार सिद्ध नहीं करता। जहाँ गाँव की मैपिंग उपलब्ध है, भू-नक्शा डिजिटल संदर्भ देता है; कवरेज हर जगह समान नहीं। इसे राजस्व कार्यालय से सवाल तैयार करने के लिए उपयोग करें, प्रमाणित रिकॉर्ड, औपचारिक निशानदेही या कानूनी रास्ते की जाँच के विकल्प के रूप में नहीं।'  },
    sections: [
      { title: { en: 'Match the administrative identity', hi: 'प्रशासनिक पहचान मिलाएँ' }, body: { en: 'Begin with district, tehsil, revenue village, Hadbast number, Jamabandi year and Khasra number. Do not search by plot number alone. The map and record must refer to the same estate and numbering system, particularly where settlement or consolidation created old and new numbers. Copy the identifiers from the proposed deed and retrieve them independently. If the deed uses several Khasras, create a schedule showing each number, recorded area and map location. Where the seller offers only part of a Khasra, ask for the sanctioned subdivision and mutation that created a separately transferable parcel. A hand-drawn line on a printout is not that record.', hi: 'जिला, तहसील, राजस्व गाँव, हदबस्त, जमाबंदी वर्ष और खसरा नंबर से शुरुआत करें। केवल प्लॉट नंबर से खोज न करें। पुराने और नए नंबर होने पर दोनों की कड़ी लें। कई खसरों की सूची बनाएँ और आंशिक खसरे के लिए स्वीकृत उप-विभाजन व इंतकाल माँगें।' } },
      { title: { en: 'Read neighbours, shape and orientation', hi: 'पड़ोसी, आकार और दिशा पढ़ें' }, body: { en: 'A cadastral map is most useful as a relationship map. Identify every adjoining Khasra, public feature, water channel and path shown around the target. Compare the parcel’s shape and orientation with the site, but remember that a north arrow, scale and scanned image quality may limit direct measurement. Satellite imagery can help orientation, yet visible fences and roofs do not establish legal boundaries. Ask why a neighbour appears to occupy a corner or why a wall cuts across the mapped shape. Photograph stable site features and mark them on a working copy for the revenue official or survey professional. The objective is to generate precise questions before demarcation, not to conduct a do-it-yourself survey.', hi: 'ततीमा में लक्ष्य खसरे के सभी पड़ोसी खसरे, रास्ते, जलधारा और सार्वजनिक चिन्ह देखें। आकार व दिशा को मौके से मिलाएँ, पर सैटेलाइट चित्र, बाड़ या छत कानूनी सीमा नहीं सिद्ध करते। स्थायी चिन्हों की फोटो लेकर कार्य प्रति पर चिह्न लगाएँ ताकि राजस्व अधिकारी से सही प्रश्न पूछे जा सकें।' } },
      { title: { en: 'Reconcile area without guessing units', hi: 'इकाई का अनुमान लगाए बिना क्षेत्रफल मिलाएँ' }, body: { en: 'The map shape, Jamabandi area and deed schedule should tell one consistent story. Confirm the local area unit and obtain a professional conversion before comparing it with square metres or square feet used in marketing. Do not derive legal area by measuring pixels on a downloaded image. Sloping surface area, horizontal cadastral area and a broker’s tape measurement may differ conceptually. List the area of each Khasra and calculate the offered total using the official unit. If the deed proposes an undivided share rather than an identified subdivision, make that distinction explicit: a percentage in a holding is not automatically the fenced rectangle shown during inspection.', hi: 'नक्शा, जमाबंदी और डीड का क्षेत्रफल एक-दूसरे से मेल खाए। स्थानीय इकाई की पेशेवर गणना लें; डाउनलोड चित्र के पिक्सेल से कानूनी क्षेत्रफल न निकालें। ढलान की सतह, राजस्व क्षेत्रफल और दलाल की टेप माप अलग हो सकती है। अविभाजित हिस्से को मौके पर घिरे आयत के बराबर न मानें।' } },
      { title: { en: 'Separate physical approach from legal access', hi: 'भौतिक पहुँच और कानूनी रास्ता अलग हैं' }, body: { en: 'A vehicle reaching the plot today does not prove a transferable right of way. Determine whether the approach lies on a public road, a recorded path, the seller’s own land or a neighbour’s private Khasra. Review the map, deed recitals, easement documents, mutation remarks and any road acquisition or dedication record. Ask who maintains the road, whether gates are locked seasonally and whether its width supports the intended use and approvals. If access depends on oral neighbour consent, treat it as unresolved. A lawyer should examine the legal right while a survey professional traces the route on the map and ground. Construction feasibility may require more width than simple pedestrian access.', hi: 'आज वाहन पहुँच जाना कानूनी रास्ते का अधिकार सिद्ध नहीं करता। देखें कि रास्ता सार्वजनिक सड़क, दर्ज पथ, विक्रेता की भूमि या पड़ोसी के निजी खसरे पर है। नक्शा, डीड, ईज़मेंट, इंतकाल और सड़क अभिलेख जाँचें। मौखिक अनुमति पर निर्भर रास्ता अनसुलझा जोखिम है।' } },
      { title: { en: 'Request official demarcation when stakes are high', hi: 'महत्वपूर्ण लेन-देन में आधिकारिक निशानदेही लें' }, body: { en: 'Where boundaries are unclear, neighbouring occupation exists or the price depends on a particular frontage, seek demarcation through the competent revenue process before closing. Ensure affected neighbours receive whatever notice the process requires and retain the application, field report, measurements, attendance and final order or plan. Demarcation should use the relevant official record, not merely coordinates supplied by a private phone application. A private survey can be valuable preparation, especially for design, but confirm how it relates to the revenue process. If the seller refuses a reasonable boundary exercise, that refusal is itself important due-diligence information.', hi: 'सीमा अस्पष्ट हो, पड़ोसी कब्जा हो या कीमत खास फ्रंटेज पर निर्भर हो तो सौदा पूरा करने से पहले सक्षम राजस्व प्रक्रिया से निशानदेही लें। आवेदन, फील्ड रिपोर्ट, माप, उपस्थिति और अंतिम योजना सुरक्षित रखें। निजी सर्वे उपयोगी हो सकता है, पर उसे राजस्व प्रक्रिया से मिलाएँ।' } },
      { title: { en: 'Overlay planning and site constraints', hi: 'नियोजन और स्थल प्रतिबंध भी जोड़ें' }, body: { en: 'A correct boundary does not make the plot buildable. Once the parcel is identified, check revenue classification, planning area rules, setbacks, road width, forest or protected-land issues, utilities, drainage, slope stability and local body permissions. Confirm whether existing structures sit inside the target Khasra and whether they were approved. In mountain terrain, natural drainage and retaining works can affect neighbours even when the title boundary is clear. Give the same map pack to the property lawyer, architect or planner and survey professional so each adviser evaluates the identical parcel. Conflicting assumptions between advisers are a common source of expensive surprises.', hi: 'सही सीमा से भूखंड अपने-आप निर्माण योग्य नहीं बनता। भूमि वर्ग, नियोजन नियम, सेटबैक, सड़क चौड़ाई, वन/संरक्षित क्षेत्र, उपयोगिताएँ, जल निकासी और ढलान स्थिरता जाँचें। वकील, वास्तुकार और सर्वे पेशेवर को एक ही नक्शा पैक दें ताकि सभी उसी भूखंड का मूल्यांकन करें।' } },
    ],
   takeaway: { en: 'The safest map review uses three layers: the Jamabandi identifies recorded rights and parcel numbers, the official Musavi/Tatima or <a href="/en/map" class="takeaway-link">BhuNaksha view</a> helps interpret the parcel’s mapped relationship to neighbours, and formal Nishandehi resolves the field-boundary question through the competent revenue process. A Tatima is not, by itself, the final demarcation order. Add a separate legal-access investigation and planning review. Do not release substantial payment merely because the seller\'s pins, fence or phone map appear convincing.', hi: 'सुरक्षित जाँच की तीन परतें हैं: जमाबंदी दर्ज अधिकार और खसरा पहचानती है, आधिकारिक मुसावी/ततीमा या <a href="/hi/map" class="takeaway-link">भू-नक्शा दृश्य</a> पड़ोसी भूखंडों के साथ नक्शे का संबंध समझाता है, और सक्षम राजस्व प्रक्रिया से औपचारिक निशानदेही मौके की सीमा पर निर्णय देती है। ततीमा अपने-आप अंतिम निशानदेही आदेश नहीं है। रास्ते और नियोजन की अलग जाँच जोड़ें। केवल खूंटी, बाड़ या फोन नक्शे पर बड़ा भुगतान न करें।' },
    sources: [
        { label: 'BhuNaksha Himachal Pradesh', url: 'https://bhunakshahp.nic.in/home/' },
        { label: 'Himachal Pradesh Revenue Department: map availability and digitisation status', url: 'https://himachal.nic.in/revenue' },
        { label: 'H.P. Land Records Manual, Chapter 10: demarcation, field report and Tatima in disputed cases (2012 notification)', url: 'https://rajpatrahimachal.nic.in/openFile.aspx?etype=Notice&id=13687' }
      ],
  },
{
          slug: 'himachal-land-mutation-intkal-guide',
          image: '/images/himachal-concept-hero.webp',
          publishedAt: '2026-11-20T12:00:00+05:30',
          updatedAt: '2026-12-16T14:00:00+05:30',
          readTime: { en: '18 minute guide', hi: '18 मिनट की मार्गदर्शिका' },
          title: { en: 'Land Mutation Documents in Himachal Pradesh: Intkal Process and Rules', hi: 'हिमाचल प्रदेश भूमि इंतकाल: प्रक्रिया, नियम और दस्तावेज़' },
          summary: { en: 'Understand the Intkal route after a sale, inheritance, will, gift or partition. See when NGDRS reporting or Form VII applies, which documents are relevant, how objections are handled and how the rules govern the process.', hi: 'बिक्री, विरासत, वसीयत, दान या बँटवारे के बाद इंतकाल की प्रक्रिया समझें। NGDRS रिपोर्टिंग या Form VII कब लागू होता है, कौन-से दस्तावेज़ उपयोगी हैं, आपत्तियों पर कैसे कार्रवाई होती है और नियम प्रक्रिया को कैसे नियंत्रित करते हैं।'  },
          intro: { en: 'Intkal (mutation) records a change in land rights in the revenue record; it does not create title or cure a defect in the underlying transfer. Under the 2025 Revenue Officers’ Procedure and Village Officers Rules, published in the Gazette on 27 April 2026, registered instruments other than registered wills are reported to the Patwari through NGDRS or a similar platform. Inheritance, wills and other modes use Form VII and the prescribed route. MEGH also provides an online mutation-request service. This guide focuses on the documents, reporting route, objections and legal procedure; use the separate mutation-status page to track an existing request.', hi: 'इंतकाल (Mutation) भूमि अधिकारों में बदलाव को राजस्व रिकॉर्ड में दर्ज करता है; यह स्वामित्व सृजित नहीं करता और मूल हस्तांतरण की कमी दूर नहीं करता। 27 अप्रैल 2026 को राजपत्र में प्रकाशित 2025 के राजस्व अधिकारी प्रक्रिया एवं ग्राम अधिकारी नियमों के अनुसार, पंजीकृत वसीयत को छोड़कर पंजीकृत दस्तावेज़ NGDRS या समान मंच से पटवारी को भेजे जाते हैं। विरासत, वसीयत और अन्य तरीकों के लिए Form VII तथा निर्धारित प्रक्रिया लागू होती है। MEGH पर ऑनलाइन इंतकाल अनुरोध सेवा भी उपलब्ध है। यह मार्गदर्शिका दस्तावेज़, रिपोर्टिंग मार्ग, आपत्ति और कानूनी प्रक्रिया पर केंद्रित है; पहले से जमा अनुरोध को ट्रैक करने के लिए अलग इंतकाल स्टेटस पेज देखें।'  },
          sections: [
            { title: { en: 'What Is Intkal (Land Mutation) in Himachal Pradesh?', hi: 'हिमाचल प्रदेश में इंतकाल (भूमि म्यूटेशन) क्या है?' }, body: { en: 'Intkal is the revenue administration\'s process of updating the record of rights (Jamabandi) when ownership or other interests in land change. The Patwari or Revenue Officer records the mutation order, which then reflects in the next Jamabandi. Mutation serves three main purposes: it updates the revenue record for land revenue collection, it provides a public record of the change, and it enables the new owner to obtain a certified copy showing their name. However, mutation is not a title-creating document. A valid underlying transaction and the required registered instrument provide the legal basis for a transfer; registration cannot cure a defect in the transferor’s title or bypass statutory restrictions. Mutation records the change in the revenue system. The Himachal Pradesh Land Revenue Act, 1954 and the Himachal Pradesh Tenancy and Land Reforms Act, 1972 govern the revenue framework. The mutation entry references the underlying document (sale deed, gift deed, succession certificate, partition decree) but does not validate its legality.', hi: 'इंतकाल राजस्व प्रशासन की वह प्रक्रिया है जिससे अधिकार अभिलेख (जमाबंदी) अद्यतन होता है जब भूमि में स्वामित्व या अन्य हित बदलते हैं। पटवारी या राजस्व अधिकारी इंतकाल आदेश दर्ज करते हैं, जो अगली जमाबंदी में प्रतिबिंबित होता है। इंतकाल तीन मुख्य उद्देश्य पूरे करता है: यह भू-राजस्व संग्रह के लिए राजस्व रिकॉर्ड अद्यतन करता है, परिवर्तन का सार्वजनिक रिकॉर्ड प्रदान करता है, और नए मालिक को उनका नाम दर्शाने वाली प्रमाणित प्रति प्राप्त करने में सक्षम बनाता है। हालांकि, इंतकाल स्वामित्व सृजित करने वाला दस्तावेज़ नहीं है। वैध मूल लेन-देन और जहाँ आवश्यक हो वहाँ पंजीकृत दस्तावेज़ हस्तांतरण का कानूनी आधार होते हैं; पंजीकरण विक्रेता के हक़ की कमी या वैधानिक प्रतिबंधों को दूर नहीं करता। इंतकाल बदलाव को राजस्व प्रणाली में दर्ज करता है। हिमाचल प्रदेश भूमि राजस्व अधिनियम, 1954 और हिमाचल प्रदेश काश्तकारी एवं भूमि सुधार अधिनियम, 1972 राजस्व ढांचे को नियंत्रित करते हैं। इंतकाल प्रविष्टि मूल दस्तावेज़ (विक्रय विलेख, दान विलेख, उत्तराधिकार प्रमाणपत्र, बँटवारा डिक्री) का संदर्भ देती है लेकिन उसकी वैधता प्रमाणित नहीं करती।' }, citation: { en: 'H.P. Land Revenue Act, 1954; H.P. Tenancy and Land Reforms Act, 1972; Revenue Department mutation instructions', hi: 'हि.प्र. भूमि राजस्व अधिनियम, 1954; हि.प्र. काश्तकारी एवं भूमि सुधार अधिनियम, 1972; राजस्व विभाग के इंतकाल निर्देश' } },
            { title: { en: 'When Is Land Mutation Required?', hi: 'भूमि इंतकाल कब आवश्यक है?' }, body: { en: 'Mutation is required whenever there is a change in the recorded rights or interests in land. The major situations are:', hi: 'जब भी भूमि में दर्ज अधिकारों या हितों में परिवर्तन होता है, इंतकाल आवश्यक होता है। प्रमुख स्थितियाँ हैं:' }, list: { en: ['Sale of land – after registration of the sale deed', 'Inheritance – after the death of a recorded owner', 'Gift – after registration of a gift deed', 'Family partition – after a partition deed, court decree or revenue partition', 'Court decree – when a civil court orders a change in land rights', 'Exchange of land – mutual transfer of parcels', 'Other recognized changes – such as government acquisition, surrender, or relinquishment'], hi: ['भूमि की बिक्री – विक्रय विलेख के पंजीकरण के बाद', 'विरासत – दर्ज मालिक की मृत्यु के बाद', 'दान – दान विलेख के पंजीकरण के बाद', 'पारिवारिक बँटवारा – बँटवारा विलेख, न्यायालय डिक्री या राजस्व बँटवारे के बाद', 'न्यायालय डिक्री – जब दीवानी न्यायालय भूमि अधिकारों में परिवर्तन का आदेश दे', 'भूमि विनिमय – भूखंडों का पारस्परिक हस्तांतरण', 'अन्य मान्य परिवर्तन – जैसे सरकारी अधिग्रहण, समर्पण या त्याग'] } },
            { title: { en: 'Mutation After Sale of Land', hi: 'भूमि बिक्री के बाद इंतकाल' }, body: { en: 'Under rule 45(2) of the Himachal Pradesh Revenue Officers’ Procedure and Village Officers Rules, 2025, a report generated and transmitted to the Patwari through NGDRS (or a similar platform) for a right acquired through a registered instrument—other than a registered will—is deemed to be the report of acquisition. The registered deed should therefore flow into the mutation process; do not assume the Jamabandi has already changed merely because registration is complete. Obtain the deed/registration reference and follow the mutation entry through MEGH and the revenue office. If the NGDRS-generated report is not visible or the parcel details are wrong, contact the concerned Patwari/Tehsil office with the registration particulars. The Revenue Officer may issue public notice and consider objections before attesting the mutation.', hi: 'हिमाचल प्रदेश भू-राजस्व अधिकारियों की प्रक्रिया और ग्राम अधिकारी नियम, 2025 के नियम 45(2) के अनुसार पंजीकृत दस्तावेज़ (पंजीकृत वसीयत को छोड़कर) से प्राप्त अधिकार की रिपोर्ट NGDRS या समान प्लेटफॉर्म से पटवारी को भेजी जाती है और इसे अधिकार प्राप्ति की रिपोर्ट माना जाता है। इसलिए पंजीकृत विलेख को इंतकाल प्रक्रिया में जाना चाहिए; केवल रजिस्ट्री पूरी होने से यह न मानें कि जमाबंदी भी बदल गई है। विलेख/पंजीकरण संदर्भ सुरक्षित रखें और MEGH तथा राजस्व कार्यालय से इंतकाल प्रविष्टि की स्थिति देखें। यदि NGDRS रिपोर्ट दिखाई न दे या भूखंड विवरण गलत हो, तो पंजीकरण विवरण सहित संबंधित पटवारी/तहसील कार्यालय से संपर्क करें। इंतकाल प्रमाणित करने से पहले राजस्व अधिकारी सार्वजनिक नोटिस जारी कर आपत्तियों पर विचार कर सकता है।' }, citation: { en: 'Registration Act, 1908; H.P. Land Revenue Act, 1954; local mutation practice', hi: 'पंजीकरण अधिनियम, 1908; हि.प्र. भूमि राजस्व अधिनियम, 1954; स्थानीय इंतकाल प्रथा' } },
            { title: { en: 'Mutation After Inheritance or Death of an Owner', hi: 'मालिक की मृत्यु या विरासत के बाद इंतकाल' }, body: { en: 'When a recorded landowner dies, their legal heirs must apply for mutation based on inheritance. The process requires a death certificate, proof of heirship (such as a succession certificate, legal heir certificate, or family settlement), and the existing Jamabandi. If there are multiple heirs, the mutation records their respective shares. Disputed inheritance claims may require a civil court decree before mutation can proceed. A will, if any, must be probated or otherwise proved as applicable. The applicable succession law (Hindu Succession Act, 1956, or other personal law) determines the heirs and shares. Mutation does not resolve title disputes; it records the revenue entry based on the documents produced.', hi: 'जब किसी दर्ज भूमि मालिक की मृत्यु होती है, तो उनके कानूनी वारिसों को विरासत के आधार पर इंतकाल के लिए आवेदन करना होता है। प्रक्रिया में मृत्यु प्रमाणपत्र, वारिस होने का प्रमाण (जैसे उत्तराधिकार प्रमाणपत्र, कानूनी वारिस प्रमाणपत्र, या पारिवारिक समझौता), और मौजूदा जमाबंदी आवश्यक होती है। यदि कई वारिस हैं, तो इंतकाल उनके संबंधित हिस्से दर्ज करता है। विवादित विरासत दावों के लिए इंतकाल से पहले दीवानी न्यायालय की डिक्री आवश्यक हो सकती है। यदि वसीयत है, तो उसे प्रोबेट कराया जाना चाहिए या लागू अनुसार सिद्ध किया जाना चाहिए। लागू उत्तराधिकार कानून (हिंदू उत्तराधिकार अधिनियम, 1956, या अन्य व्यक्तिगत कानून) वारिसों और हिस्सों का निर्धारण करता है। इंतकाल शीर्षक विवाद हल नहीं करता; यह प्रस्तुत दस्तावेजों के आधार पर राजस्व प्रविष्टि दर्ज करता है।' }, citation: { en: 'Hindu Succession Act, 1956; Indian Succession Act, 1925; local revenue practice', hi: 'हिंदू उत्तराधिकार अधिनियम, 1956; भारतीय उत्तराधिकार अधिनियम, 1925; स्थानीय राजस्व प्रथा' } },
            { title: { en: 'Mutation After Gift of Property', hi: 'संपत्ति दान के बाद इंतकाल' }, body: { en: 'A registered gift deed (where registration is mandatory under the Registration Act, 1908) is the basis for gift mutation. The donor and donee are identified, the land parcel is verified against the Jamabandi, and mutation proceedings follow. The donee should verify that the mutation order records the gift correctly and that the Jamabandi is updated. A gift deed does not automatically update the Jamabandi; the mutation process must be completed separately.', hi: 'पंजीकृत दान विलेख (जहां पंजीकरण अधिनियम, 1908 के तहत पंजीकरण अनिवार्य है) दान इंतकाल का आधार है। दाता और दानग्राही की पहचान की जाती है, भूमि भूखंड का जमाबंदी से मिलान किया जाता है, और इंतकाल कार्यवाही होती है। दानग्राही को सत्यापित करना चाहिए कि इंतकाल आदेश दान को सही ढंग से दर्ज करता है और जमाबंदी अद्यतन हो गई है। दान विलेख अपने-आप जमाबंदी अद्यतन नहीं करता; इंतकाल प्रक्रिया अलग से पूरी करनी होती है।' }, citation: { en: 'Registration Act, 1908; Transfer of Property Act, 1882; local mutation practice', hi: 'पंजीकरण अधिनियम, 1908; संपत्ति हस्तांतरण अधिनियम, 1882; स्थानीय इंतकाल प्रथा' } },
            { title: { en: 'Mutation After Family Partition', hi: 'पारिवारिक बँटवारे के बाद इंतकाल' }, body: { en: 'Partition divides joint ownership into separate shares. It may be effected by a family arrangement, a registered partition deed, a court decree, or revenue partition proceedings. The mutation records the new Khewat, Khatauni and Khasra structure reflecting the divided shares. Each co-owner\'s separate holding gets a new Khewat number. The partition document must clearly identify the parcels allotted to each share. Verification of the final mutation entry against the partition terms is essential.', hi: 'बँटवारा संयुक्त स्वामित्व को अलग-अलग हिस्सों में विभाजित करता है। यह पारिवारिक व्यवस्था, पंजीकृत बँटवारा विलेख, न्यायालय डिक्री, या राजस्व बँटवारा कार्यवाही द्वारा किया जा सकता है। इंतकाल नई खेवट, खतौनी और खसरा संरचना दर्ज करता है जो विभाजित हिस्सों को दर्शाती है। प्रत्येक सह-मालिक की अलग होल्डिंग को नया खेवट नंबर मिलता है। बँटवारा दस्तावेज़ में प्रत्येक हिस्से को आवंटित भूखंड स्पष्ट रूप से पहचाने जाने चाहिए। अंतिम इंतकाल प्रविष्टि का बँटवारा शर्तों से सत्यापन आवश्यक है।' }, citation: { en: 'Partition Act, 1893; H.P. Land Revenue Act, 1954; local revenue partition practice', hi: 'बँटवारा अधिनियम, 1893; हि.प्र. भूमि राजस्व अधिनियम, 1954; स्थानीय राजस्व बँटवारा प्रथा' } },
            { title: { en: 'Step-by-Step Land Mutation Process', hi: 'भूमि इंतकाल की चरण-दर-चरण प्रक्रिया' }, body: { en: 'The general process varies by transaction type and local practice. A typical sequence is:', hi: 'सामान्य प्रक्रिया लेन-देन के प्रकार और स्थानीय प्रथा के अनुसार भिन्न होती है। एक सामान्य क्रम है:' }, list: { en: ['Identify the land parcel: district, tehsil, revenue village, Hadbast, Khasra, Khata/older Khewat and Khatauni.', 'For a registered deed (other than a registered will), retain the NGDRS registration details. Rule 45(2) treats the report transmitted from NGDRS or a similar platform to the Patwari as the report of acquisition.', 'For inheritance, a will or another mode not covered by rule 45(2), report the acquisition using Form VII with the prescribed supporting documents. The rules permit submission in person, through a pleader, electronic messaging, the specified online mutation portal or the Revenue Court Case Management System.', 'The Patwari makes the physical or online mutation-register entry within two days of receiving the report. If information is incomplete or incorrect, the application may be returned for correction.', 'The Patwari records remarks on the entry and sends it to the Kanungo for verification. The rules provide two days for the Kanungo to verify it and forward it to the Assistant Collector for orders.', 'A public notice is issued to invite objections. Form VIII provides a seven-day objection window; check the notice itself for the operative deadline and the method/link for filing an objection.', 'For registered-deed cases with no objection within the notified period, rule 48 provides for attestation after that period. In inheritance, will and other cases, rule 49 provides for a hearing after the public-notice period.', 'Save the mutation number, notice, any objection, hearing details and final order. Then verify the updated Jamabandi and obtain a certified copy if required.'], hi: ['भूखंड की पहचान करें: जिला, तहसील, राजस्व गाँव, हदबस्त, खसरा, खाता/पुरानी खेवट और खतौनी।', 'पंजीकृत विलेख (पंजीकृत वसीयत को छोड़कर) के लिए NGDRS पंजीकरण विवरण सुरक्षित रखें। नियम 45(2) के अनुसार NGDRS या समान प्लेटफॉर्म से पटवारी को भेजी गई रिपोर्ट अधिकार प्राप्ति की रिपोर्ट मानी जाती है।', 'विरासत, वसीयत या नियम 45(2) में शामिल न होने वाले अन्य तरीके के लिए निर्धारित दस्तावेजों सहित Form VII से अधिकार की सूचना दें। नियम व्यक्तिगत रूप से, वकील के माध्यम से, इलेक्ट्रॉनिक संदेश, निर्दिष्ट ऑनलाइन पोर्टल या Revenue Court Case Management System से प्रस्तुति की अनुमति देते हैं।', 'रिपोर्ट मिलने के दो दिनों के भीतर पटवारी भौतिक या ऑनलाइन इंतकाल रजिस्टर में प्रविष्टि करता है। जानकारी अधूरी या गलत हो तो सुधार के लिए आवेदन लौटाया जा सकता है।', 'पटवारी प्रविष्टि पर टिप्पणी दर्ज कर कानूनगो को सत्यापन के लिए भेजता है। नियम कानूनगो को सत्यापन और सहायक कलेक्टर को भेजने के लिए दो दिन देते हैं।', 'आपत्तियाँ आमंत्रित करने के लिए सार्वजनिक नोटिस जारी होता है। Form VIII में सात दिन की आपत्ति अवधि दी गई है; लागू अंतिम तिथि और आपत्ति दर्ज करने का तरीका नोटिस में स्वयं देखें।', 'पंजीकृत विलेख वाले मामलों में निर्धारित अवधि में आपत्ति न आए तो नियम 48 के तहत अवधि समाप्त होने पर इंतकाल प्रमाणित किया जा सकता है। विरासत, वसीयत और अन्य मामलों में नियम 49 सार्वजनिक नोटिस के बाद सुनवाई का प्रावधान करता है।', 'इंतकाल नंबर, नोटिस, आपत्ति, सुनवाई का विवरण और अंतिम आदेश सुरक्षित रखें। फिर अद्यतन जमाबंदी जाँचें और आवश्यकता हो तो प्रमाणित प्रति लें।'] }, note: { en: 'Procedural steps differ between sale, inheritance, gift and partition. Not every mutation requires a hearing. Confirm the exact process with the concerned revenue office.', hi: 'प्रक्रियात्मक चरण बिक्री, विरासत, दान और बँटवारे में भिन्न होते हैं। हर इंतकाल में सुनवाई आवश्यक नहीं। संबंधित राजस्व कार्यालय से सटीक प्रक्रिया की पुष्टि करें।' } },
            { title: { en: 'Documents Required for Land Mutation', hi: 'भूमि इंतकाल के लिए आवश्यक दस्तावेज़' }, body: { en: 'The following are commonly relevant documents. Requirements vary by mutation type and local practice. This is not a universally mandatory checklist.', hi: 'निम्नलिखित आमतौर पर प्रासंगिक दस्तावेज़ हैं। आवश्यकताएं इंतकाल प्रकार और स्थानीय प्रथा के अनुसार भिन्न होती हैं। यह सार्वभौमिक अनिवार्य चेकलिस्ट नहीं है।' }, list: { en: [
              'Sale or registered gift: Under rule 45(2), the report for a right acquired through a registered instrument (other than a registered will) is transmitted to the Patwari through NGDRS or a similar platform. Keep the registration/deed reference, a copy of the deed, current Jamabandi, exact Khasra/parcel particulars and identity details ready if the office asks for supporting records. The 2012 Land Records Manual also refers to an original deed and an affidavit confirming transfer of possession, unless the parties appear and admit possession before the Revenue Officer; confirm whether this is required for your case and route.',
              'Inheritance without a will: Submit Form VII under rule 45(3). The Form VII checklist includes a family-register copy, death certificate, legal-heir certificate if applicable, the applicants’ self-declaration and any other document supporting the acquired right. Keep the current Jamabandi, details of all heirs and identity particulars ready; the Revenue Officer may seek clarification where heirship or shares are disputed.',
              'Inheritance through a will: Submit Form VII with a family-register copy, copy of the will, death certificate, legal-heir certificate if applicable, self-declaration and other supporting documents. The 2012 Manual also refers to the original or certified will, an affidavit that it is the testator’s last will and Jamabandi copies; witnesses may be asked to testify if the Revenue Officer considers it necessary. Follow the current Form VII and the office’s directions for the case.',
              'Partition or court decree: For a civil-court decree, attach a copy of the court order as specified in Form VII and keep a certified copy, current Jamabandi and parcel schedule ready. For a registered partition instrument, rule 45(2) NGDRS reporting applies; for other forms of partition, use the route directed by the Revenue Officer. The 2012 Manual also describes a signed mutual-partition agreement witnessed by two persons and possession affidavits in relevant cases.',
              'For every route, identify the district, tehsil, revenue village, Hadbast (if known), Khasra, Khewat/Khatauni and applicant details accurately. These are a practical preparation list, not a claim that every item is mandatory in every mutation. The current Form VII, the underlying transaction and the concerned Revenue Officer determine what must be filed.'
            ], hi: [
              'बिक्री या पंजीकृत दान: नियम 45(2) के तहत पंजीकृत दस्तावेज़ (पंजीकृत वसीयत को छोड़कर) से प्राप्त अधिकार की रिपोर्ट NGDRS या समान प्लेटफॉर्म से पटवारी को भेजी जाती है। पंजीकरण/विलेख संदर्भ, विलेख की प्रति, वर्तमान जमाबंदी, सही खसरा/भूखंड विवरण और पहचान विवरण तैयार रखें; कार्यालय सहायक रिकॉर्ड माँग सकता है। 2012 का भूमि अभिलेख मैनुअल मूल विलेख और कब्जा हस्तांतरण के शपथ-पत्र का भी उल्लेख करता है, जब तक पक्षकार राजस्व अधिकारी के सामने उपस्थित होकर कब्जा स्वीकार न करें। अपने मामले और आवेदन मार्ग में इसकी आवश्यकता की पुष्टि करें।',
              'बिना वसीयत विरासत: नियम 45(3) के तहत Form VII दें। Form VII की सूची में परिवार रजिस्टर की प्रति, मृत्यु प्रमाणपत्र, लागू होने पर कानूनी वारिस प्रमाणपत्र, आवेदकों की स्व-घोषणा और अधिकार के समर्थन में अन्य दस्तावेज़ शामिल हैं। वर्तमान जमाबंदी, सभी वारिसों का विवरण और पहचान प्रमाण भी तैयार रखें; वारिस या हिस्से विवादित हों तो राजस्व अधिकारी स्पष्टीकरण माँग सकता है।',
              'वसीयत से विरासत: Form VII के साथ परिवार रजिस्टर की प्रति, वसीयत की प्रति, मृत्यु प्रमाणपत्र, लागू होने पर कानूनी वारिस प्रमाणपत्र, स्व-घोषणा और अन्य सहायक दस्तावेज़ दें। 2012 का मैनुअल वसीयत की मूल या प्रमाणित प्रति, इसे वसीयतकर्ता की अंतिम वसीयत बताने वाला शपथ-पत्र और जमाबंदी की प्रतियों का भी उल्लेख करता है; राजस्व अधिकारी आवश्यक समझे तो गवाहों को बुला सकता है। वर्तमान Form VII और संबंधित कार्यालय के निर्देशों का पालन करें।',
              'बँटवारा या न्यायालय डिक्री: दीवानी न्यायालय की डिक्री के मामले में Form VII के अनुसार न्यायालय आदेश की प्रति संलग्न करें और प्रमाणित प्रति, वर्तमान जमाबंदी तथा भूखंडों की सूची तैयार रखें। पंजीकृत बँटवारा दस्तावेज़ के लिए नियम 45(2) का NGDRS मार्ग लागू होता है; अन्य प्रकार के बँटवारे के लिए राजस्व अधिकारी द्वारा बताए गए मार्ग का पालन करें। 2012 का मैनुअल कुछ मामलों में दो गवाहों के सामने हस्ताक्षरित पारस्परिक बँटवारा समझौते और कब्जे के शपथ-पत्र का भी उल्लेख करता है।',
              'हर आवेदन में जिला, तहसील, राजस्व गाँव, हदबस्त (यदि ज्ञात हो), खसरा, खेवट/खतौनी और आवेदक का विवरण सही रखें। यह तैयारी की व्यावहारिक सूची है, हर मामले में हर दस्तावेज़ की सार्वभौमिक अनिवार्यता नहीं। क्या जमा करना है, यह वर्तमान Form VII, मूल लेन-देन और संबंधित राजस्व अधिकारी तय करते हैं।'
            ] } },
            { title: { en: 'How to Check Land Mutation Status', hi: 'भूमि इंतकाल स्थिति कैसे जांचें' }, body: { en: 'For an existing online request, use the dedicated Himachal mutation-status page. It explains the MEGH lookup fields, what to keep ready and how to follow up when the result is unclear. This guide focuses on the mutation process and documents, not application tracking.', hi: 'पहले से जमा ऑनलाइन अनुरोध की स्थिति देखने के लिए समर्पित हिमाचल इंतकाल स्टेटस पेज देखें। वहाँ MEGH lookup के विवरण, पहले से तैयार रखने वाली जानकारी और परिणाम स्पष्ट न होने पर अनुवर्ती कार्रवाई बताई गई है। यह मार्गदर्शिका इंतकाल की प्रक्रिया और दस्तावेज़ों पर केंद्रित है, आवेदन ट्रैकिंग पर नहीं।' }, list: { en: ['Open the dedicated status page and follow its official MEGH lookup instructions.', 'For the underlying process, transaction-specific documents and rules, continue with this guide.'], hi: ['समर्पित स्टेटस पेज खोलें और वहाँ दिए आधिकारिक MEGH lookup निर्देश अपनाएँ।', 'मूल प्रक्रिया, लेन-देन के अनुसार दस्तावेज़ और नियमों के लिए इस मार्गदर्शिका को पढ़ें।'] }, link: { href: '/en/land-records/himachal-mutation-intkal-status', label: { en: 'Check Himachal mutation / Intkal status', hi: 'हिमाचल इंतकाल की स्थिति जाँचें' } } },
            { title: { en: 'How to Check Whether Mutation Has Been Updated in Jamabandi', hi: 'जांचें कि इंतकाल जमाबंदी में अद्यतन हुआ है या नहीं' }, body: { en: 'After the Revenue Officer attests the mutation, confirm the resulting entry in the latest available Jamabandi. For the record lookup, remarks column and certified-copy process, use the dedicated Jamabandi guide rather than repeating those instructions here.', hi: 'राजस्व अधिकारी द्वारा इंतकाल प्रमाणित किए जाने के बाद नवीनतम उपलब्ध जमाबंदी में प्रविष्टि की पुष्टि करें। रिकॉर्ड खोज, कैफियत कॉलम और प्रमाणित प्रति की प्रक्रिया के लिए यहाँ वही निर्देश दोहराने के बजाय समर्पित जमाबंदी गाइड देखें।' }, list: { en: ['Compare the owner names, shares and Khasra details with the mutation order.', 'Use the latest Jamabandi guide to locate the record and understand its fields.'], hi: ['मालिकों के नाम, हिस्से और खसरा विवरण का इंतकाल आदेश से मिलान करें।', 'रिकॉर्ड खोजने और उसके कॉलम समझने के लिए नवीनतम जमाबंदी गाइड देखें।'] }, link: { href: '/en/land-records/himachal-jamabandi-checker-online', label: { en: 'Check Jamabandi online', hi: 'जमाबंदी ऑनलाइन जाँचें' } } },
            { title: { en: 'How Long Does Land Mutation Take?', hi: 'भूमि इंतकाल में कितना समय लगता है?' }, body: { en: 'The final rules published in the Gazette on 27 April 2026 prescribe specific internal stages: the Patwari must enter a reported right in the mutation register within two days of receiving the report, and the Kanungo must verify the entry within two days of receiving it. Form VIII sets out a seven-day objection period; read the actual notice for the applicable deadline and filing method. Where an objection is received or the claim is otherwise disputed, rule 50 requires the Revenue Officer to pass the final order only after hearing the interested parties. These are stage-specific procedural requirements, not a promise that every mutation will be finally attested or reflected in Jamabandi within a fixed number of days. Incomplete records, disputed heirship, hearings, jurisdiction or field verification can affect completion. Track each stage and ask the revenue office what remains outstanding.', hi: '27 अप्रैल 2026 के राजपत्र में प्रकाशित अंतिम नियमों में अलग-अलग आंतरिक चरणों की समय-सीमा दी गई है: पटवारी को रिपोर्ट मिलने के दो दिनों के भीतर इंतकाल रजिस्टर में प्रविष्टि करनी है और कानूनगो को प्रविष्टि मिलने के दो दिनों में उसका सत्यापन करना है। Form VIII में सात दिन की आपत्ति अवधि दी गई है; लागू अंतिम तिथि और आपत्ति दर्ज करने का तरीका वास्तविक नोटिस में देखें। यदि आपत्ति आती है या दावा अन्यथा विवादित है, तो नियम 50 के अनुसार राजस्व अधिकारी इच्छुक पक्षों को सुनने के बाद ही अंतिम आदेश देगा। ये चरण-विशिष्ट प्रक्रियात्मक आवश्यकताएँ हैं, हर मामले में अंतिम इंतकाल प्रमाणित होने या जमाबंदी में दर्ज होने की गारंटी नहीं। अधूरे रिकॉर्ड, वारिसों का विवाद, सुनवाई, अधिकारिता या मौके की जाँच से पूरा होने में समय लग सकता है। हर चरण की स्थिति पूछें।' } },
            { title: { en: 'What Happens If Land Mutation Is Not Completed?', hi: 'यदि भूमि इंतकाल पूरा न हो तो क्या होता है?' }, body: { en: 'If mutation is not completed, the old owner\'s name may continue appearing in the revenue records. Subsequent Jamabandi entries may not reflect the transaction. This can cause difficulty in verifying updated revenue particulars, complications during later transactions (sale, loan, gift), issues during inheritance or family partition, and problems obtaining certified copies showing the current owner. However, absence of mutation does not automatically invalidate an otherwise legally valid registered transaction. The deed remains legally effective between the parties; the revenue record simply has not been updated.', hi: 'यदि इंतकाल पूरा नहीं होता, तो पुराने मालिक का नाम राजस्व रिकॉर्ड में बना रह सकता है। बाद की जमाबंदी प्रविष्टियाँ लेन-देन को प्रतिबिंबित नहीं कर सकतीं। इससे अद्यतन राजस्व विवरण सत्यापित करने में कठिनाई, बाद के लेन-देन (बिक्री, ऋण, दान) में जटिलताएं, विरासत या पारिवारिक बँटवारे में समस्याएं, और वर्तमान मालिक दर्शाने वाली प्रमाणित प्रति प्राप्त करने में समस्या हो सकती है। हालांकि, इंतकाल की अनुपस्थिति अपने-आप किसी अन्यथा कानूनी रूप से वैध पंजीकृत लेन-देन को अमान्य नहीं करती। विलेख पक्षकारों के बीच कानूनी रूप से प्रभावी रहता है; केवल राजस्व रिकॉर्ड अद्यतन नहीं हुआ है।' } },
            { title: { en: 'Mutation Fees in Himachal Pradesh (2023 Notification)', hi: 'हिमाचल प्रदेश में इंतकाल शुल्क (2023 अधिसूचना)' }, body: { en: 'The Revenue Department notification dated 12 June 2023 revised mutation fees under Section 39(1) of the H.P. Land Revenue Act. The notified schedule states: (1) rights acquired through a registered deed (excluding a deed executed after Section 118 permission), court decree/order or specified partition order: ₹100 per proprietary holding, capped at ₹500; (2) inheritance: ₹50 per holding, capped at ₹200; (3) other rights not covered above: ₹50 per holding, capped at ₹200; and (4) a registered deed executed after Government permission under Section 118(2)(h): ₹5,000 per holding, capped at ₹10,000. The notification says the fee is charged on mutations whether accepted or rejected. These are mutation fees, not stamp duty, registration charges, lawyer fees or the cost of obtaining certified copies. The notification is the official published schedule available for this guide; confirm with the Tehsil whether any later amendment or case-specific charge applies before payment, and obtain a government receipt.', hi: 'हिमाचल प्रदेश राजस्व विभाग की 12 जून 2023 की अधिसूचना ने हि.प्र. भूमि राजस्व अधिनियम की धारा 39(1) के तहत इंतकाल शुल्क संशोधित किए। अधिसूचित दरें हैं: (1) पंजीकृत विलेख (धारा 118 अनुमति के बाद निष्पादित विलेख को छोड़कर), न्यायालय डिक्री/आदेश या निर्दिष्ट बँटवारा आदेश से प्राप्त अधिकार: प्रति मालिकाना होल्डिंग ₹100, अधिकतम ₹500; (2) विरासत: प्रति होल्डिंग ₹50, अधिकतम ₹200; (3) ऊपर शामिल न होने वाले अन्य अधिकार: प्रति होल्डिंग ₹50, अधिकतम ₹200; और (4) धारा 118(2)(h) के तहत सरकारी अनुमति के बाद निष्पादित पंजीकृत विलेख: प्रति होल्डिंग ₹5,000, अधिकतम ₹10,000। अधिसूचना कहती है कि शुल्क स्वीकृत और अस्वीकृत—दोनों प्रकार के इंतकाल पर लिया जाएगा। ये केवल इंतकाल शुल्क हैं; स्टाम्प ड्यूटी, पंजीकरण शुल्क, वकील की फीस या प्रमाणित प्रति लेने का खर्च नहीं। इस मार्गदर्शिका में उपलब्ध आधिकारिक प्रकाशित दर-सूची यही है; भुगतान से पहले तहसील से पुष्टि करें कि बाद में कोई संशोधन या मामले-विशेष शुल्क लागू तो नहीं है, और सरकारी रसीद अवश्य लें।' }, citation: { en: 'Government of Himachal Pradesh, Department of Revenue, Notification No. Rev.B.A(3)-2/2018 dated 12 June 2023, issued under Section 39(1) of the H.P. Land Revenue Act, 1954.', hi: 'हिमाचल प्रदेश सरकार, राजस्व विभाग, अधिसूचना संख्या Rev.B.A(3)-2/2018 दिनांक 12 जून 2023, हि.प्र. भूमि राजस्व अधिनियम, 1954 की धारा 39(1) के तहत।' } },
            { title: { en: 'Can Land Mutation Be Rejected or Disputed?', hi: 'क्या भूमि इंतकाल अस्वीकार या विवादित हो सकता है?' }, body: { en: 'Yes. Mutation may be rejected or disputed in cases of conflicting claims, missing or defective documents, disputes among legal heirs, incorrect land identification, disputed partition, pending court proceedings, or objections by interested parties. The competent revenue authority must follow the applicable legal procedure. If a mutation is rejected or disputed, the parties should obtain the relevant order and seek appropriate legal remedy. A revenue entry alone does not resolve a title dispute.', hi: 'हाँ। इंतकाल विरोधी दावों, लापता या दोषपूर्ण दस्तावेज़ों, कानूनी वारिसों में विवाद, गलत भूमि पहचान, विवादित बँटवारे, लंबित न्यायालय कार्यवाही, या इच्छुक पक्षों की आपत्तियों के मामलों में अस्वीकार या विवादित हो सकता है। सक्षम राजस्व प्राधिकारी को लागू कानूनी प्रक्रिया का पालन करना चाहिए। यदि इंतकाल अस्वीकार या विवादित होता है, तो पक्षकारों को संबंधित आदेश प्राप्त करना चाहिए और उचित कानूनी उपाय अपनाना चाहिए। केवल राजस्व प्रविष्टि शीर्षक विवाद हल नहीं करती।' } },
            { title: { en: 'Difference Between Mutation (Intkal), Jamabandi and Registration', hi: 'इंतकाल (म्यूटेशन), जमाबंदी और पंजीकरण में अंतर' }, body: { en: 'The table below summarizes the key differences:', hi: 'नीचे दी गई तालिका मुख्य अंतरों का सारांश देती है:' }, list: { en: ['Mutation (Intkal): Revenue record update | Records change in rights/interests | After transaction/event | Patwari/Revenue Officer | Revenue record entry; not title proof', 'Jamabandi: Record of rights (periodic) | Ownership, cultivation, plot details | Periodic settlement/update | Revenue Department | Prima facie evidence of revenue entries', 'Registration: Deed registration | Records the transfer instrument and its parties | At transaction time | Sub-Registrar | Legal effect depends on valid title and applicable law'], hi: ['इंतकाल (म्यूटेशन): राजस्व रिकॉर्ड अद्यतन | अधिकारों/हितों में परिवर्तन दर्ज | लेन-देन/घटना के बाद | पटवारी/राजस्व अधिकारी | राजस्व रिकॉर्ड प्रविष्टि; शीर्षक प्रमाण नहीं', 'जमाबंदी: अधिकारों का अभिलेख (आवधिक) | स्वामित्व, काश्त, भूखंड विवरण | आवधिक बंदोबस्त/अद्यतन | राजस्व विभाग | राजस्व प्रविष्टियों का प्रथम दृष्टया प्रमाण', 'पंजीकरण: विलेख पंजीकरण | हस्तांतरण दस्तावेज़ और उसके पक्षकार दर्ज करता है | लेन-देन के समय | उप-पंजीयक | कानूनी प्रभाव वैध हक़ और लागू कानून पर निर्भर'] } },
            { title: { en: 'Important Checks Before Buying Land in Himachal Pradesh', hi: 'हिमाचल प्रदेश में भूमि खरीदने से पहले महत्वपूर्ण जांच' }, body: { en: 'Buyers should verify all of the following. Mutation alone is not a complete title verification.', hi: 'खरीदारों को निम्नलिखित सभी की पुष्टि करनी चाहिए। अकेला इंतकाल पूर्ण शीर्षक सत्यापन नहीं है।' }, list: { en: ['Registered title documents (sale deed chain)', 'Current Jamabandi and mutation history', 'Khasra, Khatauni and Khewat details', 'Shajra/Tatima and boundary verification', 'Encumbrances, mortgages, litigation', 'Section 118 applicability for non-agriculturists', 'Land classification (private vs forest/government)', 'Approved layout/plan if applicable'], hi: ['पंजीकृत शीर्षक दस्तावेज़ (विक्रय विलेख श्रृंखला)', 'वर्तमान जमाबंदी और इंतकाल इतिहास', 'खसरा, खतौनी और खेवट विवरण', 'शजरा/ततीमा और सीमा सत्यापन', 'भार, बंधक, मुकदमेबाज़ी', 'गैर-कृषकों के लिए धारा 118 प्रयोज्यता', 'भूमि वर्गीकरण (निजी बनाम वन/सरकारी)', 'स्वीकृत लेआउट/योजना यदि लागू हो'] }, link: { href: '/en/blog/7-documents-before-buying-land', label: { en: 'Read: 7 documents before buying land', hi: 'पढ़ें: खरीदने से पहले 7 दस्तावेज़' } } },
            { title: { en: 'Frequently Asked Questions', hi: 'अक्सर पूछे जाने वाले प्रश्न' }, body: { en: 'Answers to common questions about land mutation in Himachal Pradesh:', hi: 'हिमाचल प्रदेश में भूमि इंतकाल के बारे में सामान्य प्रश्नों के उत्तर:' }, list: { en: ['What is Intkal in Himachal Pradesh? Intkal is the revenue process of recording a change in land rights in the Jamabandi after a transaction or event.', 'How can I apply for land mutation? For a registered deed (other than a registered will), NGDRS transmits the report to the Patwari under rule 45(2). For inheritance, wills and other modes, use Form VII and the channels specified in rule 45(3), including the specified online portal or Revenue Court Case Management System.',  'How do I transfer land records after the death of an owner? Apply for inheritance mutation with death certificate, heirship proof, and existing Jamabandi.', 'Is mutation automatic after registering a sale deed? Not necessarily. Para 8.1C of the H.P. Land Records Manual allows the parties to opt for a simultaneous mutation entry at registration. If that option is not used, the acquired right should be reported through the applicable Patwari/Revenue Officer route.', 'Is a registered sale deed enough to update Jamabandi? No. The deed proves transfer; mutation records it in revenue records.', 'What documents are required for inheritance mutation in Himachal Pradesh? Form VII lists a family-register copy, death certificate for succession, copy of the will where rights are claimed through a will, legal-heir certificate if applicable, the applicants’ self-declaration and any other supporting document. Keep the Jamabandi and all-heir details ready; the Revenue Officer may ask for case-specific evidence.', 'How is mutation done after a gift deed? Register the gift deed, then apply for mutation with the deed, identity proofs, and Jamabandi.', 'How does family partition affect Jamabandi? Partition creates new Khewat/Khatauni/Khasra structure reflecting divided shares.', 'Can mutation be disputed by another legal heir? Yes. Conflicting heir claims can lead to disputed mutation proceedings.', 'What should I do if the old owner\'s name still appears in Jamabandi? Check mutation status, follow up with revenue office, and verify whether mutation was completed.', 'How can I obtain a copy of a mutation order? Request it from the Tehsil Revenue Office or the Patwari who processed the mutation.', 'Does mutation prove legal ownership? No. Mutation is a revenue entry; it does not create or conclusively prove title.', 'Can I sell land if mutation is pending? Do not assume that you can proceed safely. Whether a later transfer can be registered depends on the seller’s rights, the document chain and applicable restrictions. An outdated Jamabandi can complicate verification. Obtain the mutation status and order, and ask the competent revenue office and a property lawyer before proceeding.', 'What is the difference between Intkal and Jamabandi? Intkal is the process of updating; Jamabandi is the periodic record of rights that reflects the updates.'], hi: ['हिमाचल प्रदेश में इंतकाल क्या है? इंतकाल लेन-देन या घटना के बाद जमाबंदी में भूमि अधिकारों में परिवर्तन दर्ज करने की राजस्व प्रक्रिया है।', 'भूमि इंतकाल के लिए आवेदन कैसे करें? पंजीकृत विलेख (पंजीकृत वसीयत को छोड़कर) के लिए नियम 45(2) के तहत NGDRS पटवारी को रिपोर्ट भेजता है। विरासत, वसीयत और अन्य तरीकों के लिए नियम 45(3) के अनुसार Form VII और निर्दिष्ट ऑनलाइन पोर्टल या Revenue Court Case Management System सहित निर्धारित माध्यम अपनाएँ।',  'मालिक की मृत्यु के बाद भूमि रिकॉर्ड कैसे हस्तांतरित करें? मृत्यु प्रमाणपत्र, वारिस प्रमाण, और मौजूदा जमाबंदी के साथ विरासत इंतकाल के लिए आवेदन करें।', 'क्या विक्रय विलेख पंजीकरण के बाद इंतकाल अपने-आप हो जाता है? जरूरी नहीं। हि.प्र. भूमि अभिलेख मैनुअल का पैरा 8.1C पक्षकारों को पंजीकरण के समय ही इंतकाल प्रविष्टि का विकल्प देता है। यदि यह विकल्प न लिया जाए तो लागू पटवारी/राजस्व अधिकारी प्रक्रिया से प्राप्त अधिकार की सूचना दें।', 'क्या पंजीकृत विक्रय विलेख जमाबंदी अद्यतन के लिए पर्याप्त है? नहीं। विलेख हस्तांतरण सिद्ध करता है; इंतकाल उसे राजस्व रिकॉर्ड में दर्ज करता है।', 'हिमाचल प्रदेश में विरासत इंतकाल के लिए कौन से दस्तावेज़ चाहिए? Form VII में परिवार रजिस्टर की प्रति, विरासत के लिए मृत्यु प्रमाणपत्र, वसीयत के आधार पर दावा हो तो वसीयत की प्रति, लागू होने पर कानूनी वारिस प्रमाणपत्र, आवेदकों की स्व-घोषणा और अन्य सहायक दस्तावेज़ सूचीबद्ध हैं। जमाबंदी और सभी वारिसों का विवरण भी तैयार रखें; राजस्व अधिकारी मामले के अनुसार अतिरिक्त प्रमाण माँग सकता है।', 'दान विलेख के बाद इंतकाल कैसे होता है? दान विलेख पंजीकृत करें, फिर विलेख, पहचान प्रमाण और जमाबंदी के साथ इंतकाल आवेदन करें।', 'पारिवारिक बँटवारा जमाबंदी को कैसे प्रभावित करता है? बँटवारा विभाजित हिस्सों को दर्शाने वाली नई खेवट/खतौनी/खसरा संरचना सृजित करता है।', 'क्या इंतकाल किसी अन्य कानूनी वारिस द्वारा विवादित हो सकता है? हाँ। विरोधी वारिस दावे विवादित इंतकाल कार्यवाही का कारण बन सकते हैं।',  'इंतकाल आदेश की प्रति कैसे प्राप्त करें? उस तहसील राजस्व कार्यालय या पटवारी से अनुरोध करें जिसने इंतकाल संसाधित किया।', 'क्या इंतकाल कानूनी स्वामित्व सिद्ध करता है? नहीं। इंतकाल राजस्व प्रविष्टि है; यह शीर्षक सृजित या निर्णायक रूप से सिद्ध नहीं करता।', 'क्या इंतकाल लंबित होने पर भूमि बेच सकते हैं? यह मानकर न चलें कि आगे बढ़ना सुरक्षित है। बाद का हस्तांतरण पंजीकृत हो पाएगा या नहीं, यह विक्रेता के अधिकार, दस्तावेज़ों की कड़ी और लागू प्रतिबंधों पर निर्भर करता है। पुरानी जमाबंदी जाँच को कठिन बना सकती है। आगे बढ़ने से पहले इंतकाल की स्थिति/आदेश लें और सक्षम राजस्व कार्यालय तथा संपत्ति वकील से सलाह करें।', 'इंतकाल और जमाबंदी में क्या अंतर है? इंतकाल अद्यतन करने की प्रक्रिया है; जमाबंदी आवधिक अधिकार अभिलेख है जो अद्यतनों को प्रतिबिंबित करती है।'] } },
          ],
          takeaway: { en: 'Mutation (Intkal) is the revenue process that updates Jamabandi after a change in land rights. It is separate from registration and does not create title. Always verify the mutation has been completed and reflected in the current Jamabandi. Check the updated Jamabandi on HimBhoomi or obtain a certified nakal. For due diligence, also review the mutation history, Section 118 applicability, and boundary records.', hi: 'इंतकाल (म्यूटेशन) वह राजस्व प्रक्रिया है जो भूमि अधिकारों में परिवर्तन के बाद जमाबंदी अद्यतन करती है। यह पंजीकरण से अलग है और शीर्षक सृजित नहीं करती। हमेशा सत्यापित करें कि इंतकाल पूरा हो चुका है और वर्तमान जमाबंदी में प्रतिबिंबित हो रहा है। हिमभूमि पर अद्यतन जमाबंदी जांचें या प्रमाणित नकल प्राप्त करें। उचित जांच के लिए इंतकाल इतिहास, धारा 118 प्रयोज्यता, और सीमा रिकॉर्ड की भी समीक्षा करें।' },
          sources: [
        { label: 'HimBhoomi Land Records Portal', url: 'https://himbhoomilmk.nic.in/viewlandrecords.aspx' },
        { label: 'Revenue Department notification dated 12 June 2023: revised mutation fee schedule under Section 39(1) (official PDF)', url: 'https://rms.hp.gov.in/FeeChart.pdf' },
        { label: 'Himachal Pradesh Revenue Officers’ Procedure and Village Officers Rules, 2025 (final Gazette, 27 April 2026), rules 45–49 and Forms VII–VIII', url: 'https://rajpatra.hp.gov.in/OPENFILE1.aspx?ID=19%2FGAZETTE%2F2026-27%2F04%2F2026+&etype=SPECIAL' }
      ],
        },
  {
    slug: 'land-registry-vs-mutation-himachal-pradesh',
    image: '/images/blog-land-research.webp',
    publishedAt: '2026-11-22T12:00:00+05:30',
    updatedAt: '2026-12-23T12:00:00+05:30',
    readTime: { en: '7 minute guide', hi: '7 मिनट की मार्गदर्शिका' },
    title: {
      en: 'Land Registry vs Mutation in Himachal Pradesh: Complete Guide for Property Buyers',
      hi: 'हिमाचल प्रदेश में भूमि रजिस्ट्री बनाम इंतकाल: संपत्ति खरीदारों के लिए संपूर्ण मार्गदर्शिका',
    },
    summary: {
      en: 'Registering a sale deed and getting a mutation (Intkal) are two different processes. Learn what each does, how to check your Jamabandi online and what to do if the mutation is pending.',
      hi: 'बिक्री विलेख का पंजीकरण और इंतकाल दो अलग प्रक्रियाएँ हैं। जानें कि हर एक क्या करती है, जमाबंदी ऑनलाइन कैसे जाँचें और इंतकाल लंबित हो तो क्या करें।',
    },
    intro: { en: 'Registration records the transfer instrument; mutation (Intkal) updates the revenue record. They are related but not interchangeable. A registered sale deed does not guarantee that the buyer’s name has already appeared in the latest Jamabandi. The H.P. Land Records Manual provides for an optional simultaneous mutation entry at registration; if that route is not used, follow the revenue process separately. After purchase, check the registered deed, mutation order and updated Jamabandi rather than assuming one step completes the other.', hi: 'पंजीकरण हस्तांतरण दस्तावेज़ दर्ज करता है; इंतकाल राजस्व रिकॉर्ड अद्यतन करता है। दोनों जुड़े हैं, लेकिन एक-दूसरे के विकल्प नहीं। बिक्री विलेख पंजीकृत होने से खरीदार का नाम नवीनतम जमाबंदी में अपने-आप आना सुनिश्चित नहीं होता। हि.प्र. भूमि अभिलेख मैनुअल पंजीकरण के समय वैकल्पिक संयुक्त इंतकाल प्रविष्टि का प्रावधान देता है; यह विकल्प न लिया जाए तो राजस्व प्रक्रिया अलग से पूरी करें। खरीद के बाद पंजीकृत डीड, इंतकाल आदेश और अद्यतन जमाबंदी तीनों जाँचें।' },
    sections: [
      {
        title: { en: 'What is land registry?', hi: 'भूमि रजिस्ट्री क्या है?' },
        body: {
          en: 'Land registry generally means the official registration of a property transfer document, such as a sale deed, with the competent Sub-Registrar. A registered deed records the names of the buyer and seller, the description and location of the property, the agreed consideration, the details of the land transferred and the date and registration particulars. A properly executed and registered sale deed is an important legal document supporting the transfer of property rights. Registration alone, however, does not settle every question about ownership, disputes or restrictions affecting the land.',
          hi: 'भूमि रजिस्ट्री का सामान्य अर्थ है बिक्री विलेख जैसे हस्तांतरण दस्तावेज़ का सक्षम उप-पंजीयक के पास आधिकारिक पंजीकरण। पंजीकृत डीड में क्रेता और विक्रेता के नाम, संपत्ति का विवरण व स्थान, तय प्रतिफल, हस्तांतरित भूमि का ब्योरा तथा तिथि और पंजीकरण विवरण दर्ज होते हैं। विधिवत निष्पादित और पंजीकृत बिक्री विलेख संपत्ति अधिकारों के हस्तांतरण का महत्वपूर्ण कानूनी दस्तावेज़ है। फिर भी केवल पंजीकरण से स्वामित्व, विवाद या भूमि पर प्रतिबंधों से जुड़े सभी प्रश्न हल नहीं होते।',
        },
      },
      {
        title: { en: 'What is mutation (Intkal)?', hi: 'इंतकाल (म्यूटेशन) क्या है?' },
        body: {
          en: 'Mutation, commonly called Intkal, is the process of updating revenue records when land rights change. If an owner sells a plot, the mutation process records the change so that the new owner’s details can be reflected in the revenue records. It may be required after a sale or purchase, inheritance after an owner’s death, a gift or other qualifying transfer, or a court order affecting recorded rights.',
          hi: 'इंतकाल भूमि अधिकार बदलने पर राजस्व अभिलेख अद्यतन करने की प्रक्रिया है। मालिक भूखंड बेचे तो इंतकाल उस परिवर्तन को दर्ज करता है ताकि नए मालिक का विवरण राजस्व अभिलेख में दिखे। यह बिक्री/खरीद, मालिक की मृत्यु पर विरासत, दान या अन्य योग्य हस्तांतरण, या दर्ज अधिकारों को प्रभावित करने वाले न्यायालय आदेश के बाद आवश्यक हो सकता है।',
        },
        note: {
          en: 'Important: mutation is primarily a revenue-record process. A mutation entry by itself does not create or conclusively establish ownership title.',
          hi: 'महत्वपूर्ण: इंतकाल मुख्यतः राजस्व अभिलेख की प्रक्रिया है। केवल इंतकाल प्रविष्टि से स्वामित्व हक़ न बनता है और न निर्णायक रूप से सिद्ध होता है।',
        },
        link: {
          href: '/en/blog/himachal-land-mutation-intkal-guide',
          label: { en: 'Read the complete Intkal guide', hi: 'पूरी इंतकाल मार्गदर्शिका पढ़ें' },
        },
      },
      {
        title: { en: 'Land registry vs mutation: key differences', hi: 'भूमि रजिस्ट्री बनाम इंतकाल: मुख्य अंतर' },
        body: {
          en: 'The two processes serve different purposes, and both should be checked when completing a land transaction.',
          hi: 'दोनों प्रक्रियाओं के उद्देश्य अलग हैं और भूमि लेन-देन पूरा करते समय दोनों की जाँच होनी चाहिए।',
        },
        list: {
          en: [
            'Land registry: Registers a legal transfer document | Records the transaction and its parties | At the time of the transfer | Sub-Registrar | Does not by itself guarantee clear title',
            'Mutation (Intkal): Updates revenue records | Reflects changes in recorded land rights | At registration if parties opt for simultaneous entry, otherwise through the later revenue process | Revenue authorities (Patwari / Tehsil) | Does not independently confer title',
          ],
          hi: [
            'भूमि रजिस्ट्री: हस्तांतरण का कानूनी दस्तावेज़ पंजीकृत करती है | लेन-देन और उसके पक्षकारों को दर्ज करती है | हस्तांतरण के समय | उप-पंजीयक | अपने-आप साफ़ हक़ की गारंटी नहीं देती',
            'इंतकाल: राजस्व अभिलेख अद्यतन करता है | दर्ज भूमि अधिकारों में बदलाव दर्शाता है | पक्षकार चाहें तो पंजीकरण के समय, अन्यथा बाद की राजस्व प्रक्रिया से | राजस्व अधिकारी (पटवारी / तहसील) | स्वतंत्र रूप से हक़ प्रदान नहीं करता',
          ],
        },
      },
      {
        title: { en: 'Why mutation matters after buying land', hi: 'जमीन खरीदने के बाद इंतकाल क्यों ज़रूरी है' },
        body: {
          en: 'Imagine registering a sale deed and, months later, finding the previous owner’s name still in the ownership column of the Jamabandi. This may mean the mutation has not been completed, incorporated or reflected in the record you are viewing. An outdated entry can cause practical difficulties with revenue offices, future buyers, banks and other institutions that rely on updated records. After any transaction, confirm that the mutation has been processed and reflected correctly.',
          hi: 'कल्पना करें कि आपने बिक्री विलेख रजिस्टर कराया और महीनों बाद जमाबंदी के मालिक कॉलम में पिछले मालिक का नाम ही दिख रहा है। इसका अर्थ हो सकता है कि इंतकाल पूरा नहीं हुआ या आपके देखे अभिलेख में दर्ज नहीं हुआ। पुरानी प्रविष्टि से राजस्व कार्यालयों, भावी खरीदारों, बैंकों और अद्यतन अभिलेख माँगने वाली संस्थाओं के साथ व्यावहारिक कठिनाइयाँ आ सकती हैं। हर लेन-देन के बाद पुष्टि करें कि इंतकाल हो चुका है और सही दर्ज हुआ है।',
        },
      },
      {
        title: { en: 'How to check land records online in Himachal Pradesh', hi: 'हिमाचल प्रदेश में भूमि अभिलेख ऑनलाइन कैसे जाँचें' },
        body: {
          en: 'The Revenue Department provides online services for viewing land records. Open the HimBhoomi land records service, select the district, tehsil and revenue village as the portal requires, search with identifiers such as Khasra, Khata or Khatauni details, and review the Jamabandi. Compare the ownership names, land area, Khasra numbers and remarks with your property documents. For official or legal purposes, obtain the appropriate certified or digitally authenticated record rather than relying only on an online preview.',
          hi: 'राजस्व विभाग भूमि अभिलेख देखने की ऑनलाइन सेवाएँ देता है। हिमभूमि भू-अभिलेख सेवा खोलें, पोर्टल के अनुसार जिला, तहसील और राजस्व गाँव चुनें, खसरा, खाता या खतौनी विवरण से खोजें और जमाबंदी देखें। मालिकों के नाम, क्षेत्रफल, खसरा नंबर और टिप्पणी को अपने दस्तावेज़ों से मिलाएँ। आधिकारिक या कानूनी प्रयोजन के लिए केवल ऑनलाइन प्रति पर निर्भर न रहकर उपयुक्त प्रमाणित या डिजिटल रूप से सत्यापित नकल लें।',
        },
        link: {
          href: '/en/search',
          label: { en: 'Search land records', hi: 'भूमि अभिलेख खोजें' },
        },
      },
      {
        title: { en: 'What to do if mutation is pending', hi: 'इंतकाल लंबित हो तो क्या करें' },
        body: {
          en: 'If you have bought land but the ownership details are not updated, work through these steps. The procedure can vary with the type of transaction and the circumstances of the property.',
          hi: 'यदि आपने जमीन खरीदी है पर स्वामित्व विवरण अद्यतन नहीं हुआ, तो ये कदम उठाएँ। प्रक्रिया लेन-देन के प्रकार और संपत्ति की परिस्थितियों के अनुसार बदल सकती है।',
        },
        list: {
          en: [
            'Check the registration details and the mutation status.',
            'Keep the registered sale deed and supporting documents ready.',
            'Contact the concerned Patwari or Tehsil office to find out why the update is pending.',
            'Ask whether additional documents, verification or proceedings are required.',
            'Obtain the mutation order or the updated revenue record once the process is complete.',
          ],
          hi: [
            'पंजीकरण विवरण और इंतकाल की स्थिति जाँचें।',
            'पंजीकृत बिक्री विलेख और सहायक दस्तावेज़ तैयार रखें।',
            'संबंधित पटवारी या तहसील कार्यालय से अद्यतन लंबित रहने का कारण पूछें।',
            'पूछें कि अतिरिक्त दस्तावेज़, सत्यापन या कार्यवाही आवश्यक है या नहीं।',
            'प्रक्रिया पूरी होने पर इंतकाल आदेश या अद्यतन राजस्व अभिलेख प्राप्त करें।',
          ],
        },
      },
      {
        title: { en: 'Does mutation prove ownership?', hi: 'क्या इंतकाल स्वामित्व सिद्ध करता है?' },
        body: {
          en: 'Not by itself. A mutation entry is important evidence of how rights are recorded for revenue purposes, but it is not a substitute for valid title documents. A buyer should examine the sale deeds, ownership history, revenue records, restrictions, and any disputes or encumbrances. Where title is unclear, get professional legal verification before making payment.',
          hi: 'अपने-आप में नहीं। इंतकाल प्रविष्टि राजस्व प्रयोजन से अधिकार दर्ज होने का महत्वपूर्ण साक्ष्य है, पर वैध हक़ दस्तावेज़ों का विकल्प नहीं। खरीदार को बिक्री विलेख, स्वामित्व इतिहास, राजस्व अभिलेख, प्रतिबंध तथा किसी विवाद या भार की जाँच करनी चाहिए। हक़ अस्पष्ट हो तो भुगतान से पहले पेशेवर कानूनी सत्यापन कराएँ।',
        },
      },
      {
        title: { en: 'Common mistakes property buyers should avoid', hi: 'संपत्ति खरीदारों की आम गलतियाँ' },
        body: {
          en: 'Most post-purchase problems come from a few repeated assumptions.',
          hi: 'खरीद के बाद की ज़्यादातर समस्याएँ कुछ दोहराई जाने वाली धारणाओं से आती हैं।',
        },
        list: {
          en: [
            'Assuming registration means every record is updated. Always verify the mutation and later revenue entries.',
            'Checking only the seller’s name. Confirm land identification, share, area and ownership history.',
            'Ignoring joint ownership. A seller may own only a share of a larger holding, so verify exactly which rights are being transferred.',
            'Overlooking purchase restrictions. Section 118 of the H.P. Tenancy and Land Reforms Act, 1972 may require permission, so confirm whether the transaction is legally permissible.',
            'Paying before verifying. Avoid large payments based only on verbal assurances or unverified documents.',
          ],
          hi: [
            'यह मान लेना कि रजिस्ट्री होते ही सब अभिलेख अद्यतन हो गए। इंतकाल और बाद की राजस्व प्रविष्टियाँ ज़रूर जाँचें।',
            'केवल विक्रेता का नाम देखना। भूमि की पहचान, हिस्सा, क्षेत्रफल और स्वामित्व इतिहास की पुष्टि करें।',
            'संयुक्त स्वामित्व की अनदेखी। विक्रेता बड़ी होल्डिंग के केवल एक हिस्से का मालिक हो सकता है, इसलिए ठीक-ठीक देखें कि कौन-से अधिकार हस्तांतरित हो रहे हैं।',
            'खरीद प्रतिबंधों की अनदेखी। हि.प्र. काश्तकारी एवं भूमि सुधार अधिनियम, 1972 की धारा 118 में अनुमति आवश्यक हो सकती है, इसलिए लेन-देन की वैधता जाँचें।',
            'जाँच से पहले भुगतान। केवल मौखिक आश्वासन या असत्यापित दस्तावेज़ों पर बड़ी रकम न दें।',
          ],
        },
        link: {
          href: '/en/blog/section-118-permission-himachal-land-buyers',
          label: { en: 'Read the Section 118 guide', hi: 'धारा 118 मार्गदर्शिका पढ़ें' },
        },
      },
      {
        title: { en: 'Simultaneous mutation at registration vs. separate filing', hi: 'पंजीकरण के समय संयुक्त इंतकाल बनाम अलग आवेदन' },
        body: {
          en: 'Many buyers assume the Sub-Registrar automatically finishes the Jamabandi update on the day the deed is signed. Under the H.P. Land Records Manual, simultaneous mutation entry at registration is optional when parties choose that route. If it is not entered or completed at registration, the buyer must follow up through the revenue office so the mutation is entered, verified, noticed where required, and attested by the competent officer. Always ask at the time of registration whether a mutation reference has been generated, and record the acknowledgement number and date for later follow-up.',
          hi: 'कई खरीदार मान लेते हैं कि रजिस्ट्री वाले दिन ही उप-पंजीयक जमाबंदी अपने-आप अद्यतन कर देता है। हि.प्र. भूमि अभिलेख मैनुअल के अनुसार पंजीकरण के समय संयुक्त इंतकाल प्रविष्टि पक्षकारों की इच्छा पर वैकल्पिक है। यदि पंजीकरण के समय यह प्रविष्टि नहीं होती या पूरी नहीं होती, तो खरीदार को राजस्व कार्यालय से फॉलो-अप कर इंतकाल दर्ज, सत्यापित और सक्षम अधिकारी द्वारा प्रमाणित कराना चाहिए। पंजीकरण के समय ही पूछें कि क्या कोई इंतकाल संदर्भ संख्या बनी है और रसीद संख्या व तिथि सुरक्षित रखें।',
        },
        list: {
          en: [
            'Joint holdings and fractional shares: If a seller transfers only a share of a joint Khata/Khewat, both the deed and the mutation record the transferred fraction rather than magically creating an exclusive fenced plot. Verify whether formal partition has happened separately.',
            'Comparing deed, mutation order and Jamabandi before resale or a bank loan: Lenders and subsequent buyers routinely check that the seller’s registered sale deed, the attested mutation order and the latest Jamabandi all match on name, share, area, land classification and Khasra identifiers.',
            'Discrepancies to catch early: Watch for spelling differences in owner names, missing sub-division numbers (such as /1 or /2) on a Khasra, mismatched areas between the deed schedule and the Jamabandi header unit, or pending remarks mentioning an earlier mortgage or stay.',
          ],
          hi: [
            'संयुक्त खाते और आंशिक हिस्से: यदि विक्रेता संयुक्त खाता/खेवट का केवल एक हिस्सा बेचता है, तो डीड और इंतकाल में वही अंश दर्ज होता है—इससे अलग सीमांकित भूखंड अपने-आप नहीं बनता। औपचारिक बँटवारे की पुष्टि अलग से करें।',
            'दोबारा बिक्री या बैंक ऋण से पहले मिलान: बैंक और अगले खरीदार सामान्यतः जाँचते हैं कि पंजीकृत बिक्री विलेख, प्रमाणित इंतकाल आदेश और नवीनतम जमाबंदी तीनों में नाम, हिस्सा, क्षेत्रफल, भूमि किस्म और खसरा संख्या मेल खाते हों।',
            'जल्दी पकड़ी जाने वाली विसंगतियाँ: मालिक के नाम की वर्तनी में अंतर, खसरा के उप-विभाजन (जैसे /1 या /2) का छूटना, डीड और जमाबंदी की इकाई के अनुसार क्षेत्रफल में फर्क, या कैफियत में दर्ज किसी पुराने बंधक/स्थगन आदेश पर तुरंत ध्यान दें।',
          ],
        },
      },
      {
        title: { en: 'Three-document reconciliation checklist after registration', hi: 'रजिस्ट्री के बाद तीन दस्तावेज़ों की मिलान जाँच-सूची' },
        body: {
          en: 'Before treating a land purchase as administratively closed, place three documents side by side and verify each line item. Keep certified copies in a single folder along with payment receipts and your Tatima or map copy.',
          hi: 'खरीद को प्रशासनिक रूप से पूरा मानने से पहले तीन दस्तावेज़ साथ रखकर प्रत्येक विवरण मिलाएँ। प्रमाणित प्रतियाँ, भुगतान रसीदें और ततीमा/नक्शा प्रति एक ही फ़ोल्डर में सुरक्षित रखें।',
        },
        list: {
          en: [
            'Registered sale deed: Confirm registration number, date, Sub-Registrar office, buyer/seller details, consideration, complete Khasra identifiers and area.',
            'Mutation (Intkal) order: Confirm mutation number, attestation date, parties, nature of transfer and exact share or parcel transferred—plus confirm it is not merely marked pending or accepted on a dashboard.',
            'Latest Jamabandi Nakal: Confirm the revenue village, Jamabandi year, buyer name, share denominator, Khata/Khatauni references, land classification and remarks column show no unexpected entries or unrecorded orders.',
          ],
          hi: [
            'पंजीकृत बिक्री विलेख: पंजीकरण संख्या, तिथि, उप-पंजीयक कार्यालय, क्रेता/विक्रेता विवरण, प्रतिफल, पूर्ण खसरा संख्या और क्षेत्रफल मिलाएँ।',
            'इंतकाल आदेश: इंतकाल संख्या, तसदीक तिथि, पक्षकार, हस्तांतरण का प्रकार और हस्तांतरित हिस्सा या भूखंड मिलाएँ—केवल डैशबोर्ड पर “लंबित” या “स्वीकृत” लेबल पर निर्भर न रहें।',
            'नवीनतम जमाबंदी नकल: राजस्व गाँव, जमाबंदी वर्ष, खरीदार का नाम, कुल भाग/हिस्सा, खाता/खतौनी संदर्भ, भूमि किस्म और कैफियत कॉलम जाँचें कि कोई अप्रत्याशित प्रविष्टि या अदृश्य आदेश तो नहीं है।',
          ],
        },
      },
      {
        title: { en: 'Frequently Asked Questions', hi: 'अक्सर पूछे जाने वाले प्रश्न' },
        body: {
          en: 'Short answers to common questions about registration and mutation.',
          hi: 'रजिस्ट्री और इंतकाल से जुड़े आम प्रश्नों के संक्षिप्त उत्तर।',
        },
        list: {
          en: [
            'Is mutation compulsory after land registration? Where a transaction changes rights recorded in revenue records, the corresponding mutation should be processed under applicable law and procedure. The precise requirements depend on the transaction.',
            'Can land registration be completed without mutation? Yes. Registration and mutation are distinct, and the Land Records Manual makes simultaneous mutation entry optional at the parties’ request. If it is not entered at registration, follow the revenue mutation process and check the resulting Jamabandi.',
            'Can I check Himachal Pradesh land records online? Yes. The Revenue Department provides online access to computerised land records for available areas.',
            'Is Jamabandi the same as a sale deed? No. Jamabandi is a revenue record, whereas a sale deed is a document relating to the transfer of property rights.',
            'Does mutation guarantee ownership? No. Mutation records changes for revenue purposes but does not independently create or conclusively establish legal title.',
          ],
          hi: [
            'क्या रजिस्ट्री के बाद इंतकाल अनिवार्य है? जहाँ लेन-देन से राजस्व अभिलेख में दर्ज अधिकार बदलते हैं, वहाँ संबंधित इंतकाल लागू कानून और प्रक्रिया के अनुसार होना चाहिए। सटीक आवश्यकताएँ लेन-देन पर निर्भर हैं।',
            'क्या इंतकाल के बिना भूमि रजिस्ट्री पूरी हो सकती है? हाँ। पंजीकरण और इंतकाल अलग प्रक्रियाएँ हैं, और भूमि अभिलेख मैनुअल पक्षकारों के अनुरोध पर उसी समय इंतकाल प्रविष्टि को वैकल्पिक रखता है। यदि पंजीकरण के समय प्रविष्टि न हो, तो राजस्व इंतकाल प्रक्रिया पूरी करें और अद्यतन जमाबंदी जाँचें।',
            'क्या मैं हिमाचल प्रदेश के भूमि अभिलेख ऑनलाइन देख सकता हूँ? हाँ। राजस्व विभाग उपलब्ध क्षेत्रों के कंप्यूटरीकृत भूमि अभिलेखों तक ऑनलाइन पहुँच देता है।',
            'क्या जमाबंदी और बिक्री विलेख एक ही हैं? नहीं। जमाबंदी राजस्व अभिलेख है, जबकि बिक्री विलेख संपत्ति अधिकारों के हस्तांतरण का दस्तावेज़ है।',
            'क्या इंतकाल स्वामित्व की गारंटी देता है? नहीं। इंतकाल राजस्व प्रयोजन से बदलाव दर्ज करता है, पर स्वतंत्र रूप से कानूनी हक़ न बनाता है और न निर्णायक रूप से सिद्ध करता है।',
          ],
        },
      },
    ],
    takeaway: {
      en: 'A registered sale deed and an updated revenue record serve different functions, so check both. Before completing any transaction, verify the seller’s rights, the land identification, applicable restrictions and the latest revenue records. For the revenue side, see our <a href="/en/blog/himachal-land-mutation-intkal-guide" class="takeaway-link">complete Intkal guide</a>.',
      hi: 'पंजीकृत बिक्री विलेख और अद्यतन राजस्व अभिलेख के काम अलग हैं, इसलिए दोनों जाँचें। किसी भी लेन-देन से पहले विक्रेता के अधिकार, भूमि की पहचान, लागू प्रतिबंध और नवीनतम राजस्व अभिलेख की पुष्टि करें। राजस्व पक्ष के लिए हमारी <a href="/hi/blog/himachal-land-mutation-intkal-guide" class="takeaway-link">संपूर्ण इंतकाल मार्गदर्शिका</a> देखें।',
    },
    sources: [
        { label: 'Himachal Pradesh Revenue Department', url: 'https://himachal.nic.in/revenue' },
        { label: 'Revenue Department notification amending the H.P. Land Records Manual, 9 January 2012 (mutation entry and documents)', url: 'https://himachal.nic.in/WriteReadData/l892s/13_l892s/1661490343.pdf' },
        { label: 'HimBhoomi public land records', url: 'https://himbhoomilmk.nic.in/viewlandrecords.aspx' }
      ],
  },
  {
    slug: 'land-demarcation-nishandehi-himachal-pradesh',
    image: '/images/himachal-valley.jpg',
    publishedAt: '2026-11-22T14:00:00+05:30',
    updatedAt: '2026-12-17T15:30:00+05:30',
    readTime: { en: '9 minute guide', hi: '9 मिनट की मार्गदर्शिका' },
    title: {
      en: 'Land Demarcation (Nishandehi) in Himachal Pradesh 2026: How to Apply Online, Fees, Documents and Status',
      hi: 'हिमाचल प्रदेश में भूमि निशानदेही 2026: ऑनलाइन आवेदन, शुल्क, दस्तावेज़ और स्थिति कैसे जाँचें',
    },
    summary: {
      en: 'Apply for official land demarcation through Himachal Pradesh’s MEGH demarcation service, linked from eHimBhoomi. A co-sharer or a person with legally established ownership or possession may apply. Prepare the latest Jamabandi, relevant mutation sheet and current Musavi. The published checklist cites a ₹6 court-fee component plus a prescribed process fee; the statutory decision period is two months, extendable by one month with written reasons.',
      hi: 'हिमाचल प्रदेश में आधिकारिक निशानदेही के लिए ई-हिमभूमि की मेघ सेवा से आवेदन शुरू करें। सह-हिस्सेदार या विधिवत स्वामित्व/कब्जे का हक़ रखने वाला व्यक्ति आवेदन कर सकता है। नवीनतम जमाबंदी, संबंधित इंतकाल शीट और वर्तमान मुसावी तैयार रखें। चेकलिस्ट में ₹6 कोर्ट फीस के साथ निर्धारित प्रोसेस फीस है; निर्णय की वैधानिक अवधि दो महीने है, जिसे लिखित कारण से एक माह बढ़ाया जा सकता है।',
    },
    intro: {
      en: 'Nishandehi is an official Revenue Department field proceeding to identify and mark a parcel boundary using recognised revenue records and maps. Eligible applicants can start through the state’s MEGH demarcation service linked from eHimBhoomi and should confirm supporting-document submission with the concerned Tehsil or Sub-Tehsil. HimLand Check explains the published process; it does not accept applications or issue demarcation orders.',
      hi: 'निशानदेही राजस्व विभाग की आधिकारिक मौका कार्यवाही है, जिसमें मान्य राजस्व अभिलेखों और नक्शों से भूखंड की सीमा पहचानी और चिह्नित की जाती है। पात्र आवेदक ई-हिमभूमि की मेघ-निशानदेही सेवा से प्रक्रिया शुरू करें और सहायक दस्तावेज़ जमा करने की व्यवस्था संबंधित तहसील/उप-तहसील से पुष्ट करें। HimLand Check प्रक्रिया समझाता है; यह आवेदन स्वीकार या निशानदेही आदेश जारी नहीं करता।',
    },
    sections: [
      {
        title: { en: 'What is land demarcation or Nishandehi?', hi: 'भूमि निशानदेही क्या है?' },
        body: {
          en: 'Nishandehi is the formal process of locating and marking a parcel’s boundary on the ground by reference to recognised revenue maps and records. The competent revenue authority considers the measurements, field report and objections before issuing an order. It can help when land is jointly held, an old boundary mark has disappeared or neighbouring owners disagree about the boundary. For example, you may own a Khasra parcel shown in the Jamabandi while the fence on the ground does not match the revenue map. A private mobile map or satellite image can help you understand the approximate location, but it is not a substitute for official demarcation.',
          hi: 'निशानदेही मान्यता प्राप्त राजस्व नक्शों और अभिलेखों के आधार पर भूखंड की सीमा को मौके पर खोजने और चिह्नित करने की औपचारिक प्रक्रिया है। सक्षम राजस्व अधिकारी माप, मौका रिपोर्ट और आपत्तियों पर विचार करके आदेश देता है। यह तब उपयोगी है जब भूमि संयुक्त हो, पुराना सीमा-चिह्न मिट गया हो या पड़ोसी मालिक सीमा पर असहमत हों। उदाहरण के लिए, जमाबंदी में आपका खसरा दर्ज है पर मौके की बाड़ राजस्व नक्शे से मेल नहीं खाती। निजी मोबाइल मैप या सैटेलाइट चित्र अनुमानित स्थान समझने में मदद करते हैं, पर आधिकारिक निशानदेही का विकल्प नहीं हैं।',
        },
      },
      {
        title: { en: 'Who can apply for Nishandehi?', hi: 'निशानदेही के लिए आवेदन कौन कर सकता है?' },
        citation: {
          en: 'Chapter 10, Himachal Pradesh Land Records Manual, as amended in the state’s published notification',
          hi: 'हिमाचल प्रदेश भूमि अभिलेख नियमावली का अध्याय 10, राज्य की प्रकाशित अधिसूचना के अनुसार संशोधित',
        },
        body: {
          en: 'The manual provides for an application by a co-sharer or a person with legally established title of ownership or possession. Applicants should identify the other co-sharers and relevant adjoining owners or occupants, as required for the proceedings. If you are only a prospective purchaser, ask the current landowner to arrange an appropriate demarcation, or take advice on your legal standing before applying yourself.',
          hi: 'नियमावली के अनुसार आवेदन सह-हिस्सेदार या ऐसा व्यक्ति कर सकता है जिसका स्वामित्व या कब्जे का हक़ विधिवत स्थापित हो। कार्यवाही के लिए आवश्यक अन्य सह-हिस्सेदारों और संबंधित पड़ोसी मालिकों या कब्जाधारियों की पहचान करें। केवल संभावित खरीदार हों तो वर्तमान भू-स्वामी से उपयुक्त निशानदेही कराने को कहें, या स्वयं आवेदन से पहले अपनी कानूनी स्थिति पर सलाह लें।',
        },
      },
      {
        title: { en: 'Documents required for land demarcation', hi: 'निशानदेही के लिए आवश्यक दस्तावेज़' },
        citation: {
          en: 'Revenue Department MEGH-Demarcation checklist',
          hi: 'राजस्व विभाग की मेघ-निशानदेही चेकलिस्ट',
        },
        body: {
          en: 'Prepare the documents listed in the Revenue Department’s official checklist. The applicant’s contact details, identification and relevant title documents should also be at hand, because the office may ask for more depending on the case. Do not assume that an online entry replaces the documentary submission required by the published procedure.',
          hi: 'राजस्व विभाग की आधिकारिक चेकलिस्ट में बताए दस्तावेज़ तैयार रखें। आवेदक का संपर्क विवरण, पहचान और संबंधित हक़ दस्तावेज़ भी साथ रखें, क्योंकि कार्यालय मामले के अनुसार और कागज़ माँग सकता है। यह न मानें कि ऑनलाइन प्रविष्टि प्रकाशित प्रक्रिया में माँगी गई दस्तावेज़ी प्रस्तुति का स्थान ले लेती है।',
        },
        list: {
          en: [
            'Latest Jamabandi (Record of Rights), to identify the holding, ownership and Khasra numbers.',
            'Mutation sheet, where the Khasra number has been subdivided and the mutation is relevant to the application.',
            'Current settlement map (Musavi) showing the land and adjoining Khasra numbers or subdivisions.',
            'Prescribed process fee, as instructed by the concerned Tehsil or Sub-Tehsil.',
          ],
          hi: [
            'नवीनतम जमाबंदी (अधिकार अभिलेख), ताकि होल्डिंग, स्वामित्व और खसरा नंबर पहचाने जा सकें।',
            'इंतकाल शीट, जहाँ खसरा नंबर का उप-विभाजन हुआ हो और इंतकाल आवेदन से संबंधित हो।',
            'वर्तमान बंदोबस्त नक्शा (मुसावी), जिसमें भूमि और आसपास के खसरा नंबर या उप-विभाजन दिखें।',
            'निर्धारित प्रोसेस फीस, जैसा संबंधित तहसील या उप-तहसील निर्देश दे।',
          ],
        },
      },
      {
        title: { en: 'How to apply for Nishandehi online', hi: 'निशानदेही के लिए ऑनलाइन आवेदन कैसे करें' },
        body: {
          en: 'Step 1: open the official eHimBhoomi portal and choose Demarcation under citizen services. The portal’s current Demarcation link routes users to the Revenue Management System (RMS); open its official site and check Citizen Services for the MEGH demarcation request. Some government district pages still publish the older direct request link below, but its current availability is not confirmed. If it does not open, return to the official eHimBhoomi/RMS route rather than using a third-party form. Step 2: enter the land details the portal asks for. The departmental circular explains that the module uses land details from the revenue database, so check the district, Tehsil or Sub-Tehsil, village and parcel identifiers against your current Jamabandi, because portal labels may change. Step 3: after submitting, save the acknowledgement number and any confirmation or printout. Step 4: the Department’s published MEGH procedure asks applicants to mention the acknowledgement number on the application and submit the required annexures to the concerned Tehsil or Sub-Tehsil. The 5 November 2020 departmental instructions also say that hard copies of the required documents were to be submitted with the acknowledgement number. Confirm with your Tehsil whether any later electronic-submission change applies to your case. Step 5: watch for scrutiny and the field date. If the application is in order it can be forwarded to the Field Kanungo, who fixes a demarcation date and updates the online system. If there are objections or deficiencies, the application may need clarification or may be rejected with reasons.',
          hi: 'चरण 1: ई-हिमभूमि का आधिकारिक पोर्टल खोलें और नागरिक सेवाओं में “Demarcation” चुनें। वर्तमान लिंक राजस्व प्रबंधन प्रणाली (RMS) पर जाता है; वहाँ आधिकारिक वेबसाइट के Citizen Services विकल्प में MEGH निशानदेही अनुरोध देखें। कुछ सरकारी जिला पृष्ठों पर पुराना सीधा आवेदन लिंक अभी भी दिया गया है, लेकिन उसकी वर्तमान उपलब्धता की पुष्टि नहीं है। लिंक न खुले तो किसी तीसरे पक्ष के फ़ॉर्म के बजाय ई-हिमभूमि/RMS के आधिकारिक रास्ते पर लौटें। चरण 2: पोर्टल जो भूमि विवरण माँगे वह भरें। विभागीय परिपत्र के अनुसार मॉड्यूल राजस्व डेटाबेस के भूमि विवरण का उपयोग करता है, इसलिए जिला, तहसील/उप-तहसील, गाँव और भूखंड पहचान अपनी वर्तमान जमाबंदी से मिलाएँ; पोर्टल के लेबल बदल सकते हैं। चरण 3: जमा करने के बाद पावती संख्या और उपलब्ध पुष्टि या प्रिंटआउट सुरक्षित रखें। चरण 4: विभाग के प्रकाशित निर्देशों के अनुसार आवेदन पर पावती संख्या लिखें और निर्धारित संलग्नक संबंधित तहसील/उप-तहसील में जमा करें; पूछ लें कि आपके मामले में कोई नई इलेक्ट्रॉनिक प्रस्तुति व्यवस्था लागू है या नहीं। चरण 5: जाँच और मौका तिथि पर नज़र रखें। आवेदन सही हो तो वह फील्ड कानूनगो को भेजा जा सकता है, जो निशानदेही की तिथि तय करके ऑनलाइन प्रणाली अद्यतन करता है। आपत्ति या कमी होने पर स्पष्टीकरण माँगा जा सकता है या कारण सहित आवेदन अस्वीकार हो सकता है।',
        },
        link: {
          href: 'https://rms.hp.gov.in/',
          label: { en: 'Open the official RMS site for MEGH demarcation services', hi: 'MEGH निशानदेही सेवाओं के लिए आधिकारिक RMS वेबसाइट खोलें' },
        },
      },
      {
        title: { en: 'Common reasons a MEGH request may be returned or rejected', hi: 'मेघ आवेदन लौटने या अस्वीकार होने के सामान्य कारण' },
        body: {
          en: 'The published MEGH workflow says the Tehsil/Sub-Tehsil scrutinises the request and may turn it down with reasons if there is an objection; it does not publish a universal list of rejection codes. The following are practical examples of issues to check before submission, not an official exhaustive list:',
          hi: 'प्रकाशित मेघ कार्यप्रवाह के अनुसार तहसील/उप-तहसील आवेदन की जाँच करती है और आपत्ति होने पर कारण सहित लौटा या अस्वीकार कर सकती है। विभाग ने अस्वीकृति कोड की कोई सार्वभौमिक सूची प्रकाशित नहीं की है। नीचे दिए बिंदु आवेदन से पहले जाँचने योग्य व्यावहारिक उदाहरण हैं, आधिकारिक संपूर्ण सूची नहीं:',
        },
        list: {
          en: [
            'Wrong district, tehsil, revenue village, Hadbast or Khasra selected in the portal.',
            'Khasra subdivision is not explained or the relevant mutation sheet is missing.',
            'Latest Jamabandi or current settlement Musavi is missing, illegible or relates to a different parcel/year.',
            'The acknowledgement number is missing from the paper application or the required annexures have not reached the concerned Tehsil/Sub-Tehsil.',
            'Applicant’s interest in the land is unclear, or ownership/possession details do not match the revenue record.',
            'The request does not identify the disputed parcel or adjoining Khasra details sufficiently for scrutiny.',
            'A pending court/revenue order or an existing demarcation proceeding affects the request; disclose it and ask the Revenue Officer how it should be handled.',
          ],
          hi: [
            'पोर्टल में गलत जिला, तहसील, राजस्व गाँव, हदबस्त या खसरा चुनना।',
            'खसरे का उप-विभाजन स्पष्ट न होना या संबंधित इंतकाल शीट न लगाना।',
            'नवीनतम जमाबंदी या वर्तमान बंदोबस्त मुसावी न होना, अस्पष्ट होना या दूसरे भूखंड/वर्ष का होना।',
            'कागज़ी आवेदन पर पावती संख्या न लिखना या आवश्यक संलग्नक संबंधित तहसील/उप-तहसील तक न पहुँचाना।',
            'भूमि में आवेदक का हित स्पष्ट न होना या स्वामित्व/कब्जे का विवरण राजस्व रिकॉर्ड से मेल न खाना।',
            'विवादित भूखंड या सटे खसरे की जानकारी जाँच के लिए पर्याप्त न देना।',
            'लंबित न्यायालय/राजस्व आदेश या पहले से चल रही निशानदेही कार्यवाही का प्रभाव होना; इसे छिपाएँ नहीं, राजस्व अधिकारी से उचित प्रक्रिया पूछें।',
          ],
        },
        note: {
          en: 'If the request is returned, obtain the written reason, correct the specific deficiency and resubmit or seek clarification from the Tehsil. Do not create a duplicate application until the office confirms what to do with the existing acknowledgement number.',
          hi: 'आवेदन लौटे तो लिखित कारण लें, बताई गई कमी ठीक करें और तहसील से स्पष्टीकरण लेकर पुनः जमा करें। मौजूदा पावती संख्या के बारे में कार्यालय की सलाह लिए बिना दूसरा आवेदन न बनाएँ।',
        },
      },
      {
        title: { en: 'What happens during the field inspection?', hi: 'मौका निरीक्षण के दौरान क्या होता है?' },
        body: {
          en: 'On the scheduled date the authorised officer or Field Kanungo measures the land by reference to the relevant settlement Musavi and recognised fixed points. Chapter 10 of the 2012 amended Land Records Manual permits conventional tape measurement or electronic survey equipment and requires a detailed report explaining the method, starting points, measured fields, parties present or absent and objections. A Tatima is to be prepared for the land or part found under dispute, showing existing possession. The Revenue Officer considers the report and objections; the process is not complete merely because a field visit occurred. Retain the final reasoned order.',
          hi: 'निर्धारित तिथि पर अधिकृत अधिकारी या फील्ड कानूनगो संबंधित राजस्व नक्शे और मान्य संदर्भ बिंदुओं से माप करता है। संशोधित नियमावली में स्थिर संदर्भ बिंदुओं, मौका माप और उपयुक्त होने पर इलेक्ट्रॉनिक सर्वे उपकरणों की प्रक्रिया बताई गई है। मौका रिपोर्ट में प्रयुक्त विधि और बिंदु, उपस्थित या अनुपस्थित पक्ष, माप और आपत्तियाँ दर्ज होनी चाहिए। इसके बाद तहसीलदार, नायब तहसीलदार या सक्षम राजस्व अधिकारी रिपोर्ट पर विचार करके उचित आदेश देता है।',
        },
        list: {
          en: [
            'Keep the parcel and the access routes to it identifiable.',
            'Make sure concerned co-sharers and adjoining parties receive the required notices through the official process.',
            'Observe the measurement and raise any genuine objection through the appropriate record.',
            'Do not treat an informal fence line or a private GPS pin as the final legal boundary.',
          ],
          hi: [
            'भूखंड और उस तक पहुँच के रास्ते पहचाने जा सकें, यह सुनिश्चित करें।',
            'संबंधित सह-हिस्सेदारों और पड़ोसी पक्षों को आधिकारिक प्रक्रिया से आवश्यक नोटिस मिलें, यह देखें।',
            'माप के समय उपस्थित रहें और वास्तविक आपत्ति उचित अभिलेख में दर्ज कराएँ।',
            'अनौपचारिक बाड़ या निजी जीपीएस पिन को अंतिम कानूनी सीमा न मानें।',
          ],
        },
      },
      {
        title: { en: 'Nishandehi fees in Himachal Pradesh', hi: 'हिमाचल प्रदेश में निशानदेही शुल्क' },
        body: {
          en: 'The Revenue Department’s MEGH checklist cites a ₹6 court fee under the notification dated 21 December 2004 for the specified class of revenue applications. It separately requires a process fee “as prescribed in the rules” but does not state a current rupee amount. Treat ₹6 as the cited court-fee component only—not as the total cost or a confirmation that the amount has not since changed. Ask the concerned Tehsil/Sub-Tehsil for the current court fee, process fee, payment method and receipt before submitting.',
          hi: 'राजस्व विभाग की मेघ चेकलिस्ट 21 दिसंबर 2004 की अधिसूचना के तहत निर्धारित श्रेणी के राजस्व आवेदनों के लिए ₹6 कोर्ट फीस का उल्लेख करती है। इसके अलावा नियमों के अनुसार “निर्धारित प्रोसेस फीस” भी देय है, लेकिन चेकलिस्ट उसकी वर्तमान रुपये में राशि नहीं बताती। ₹6 को केवल उल्लिखित कोर्ट फीस का घटक समझें—कुल खर्च या आज भी वही राशि लागू होने की पुष्टि नहीं। आवेदन से पहले संबंधित तहसील/उप-तहसील से वर्तमान कोर्ट फीस, प्रोसेस फीस, भुगतान का तरीका और रसीद की पुष्टि करें।',
        },
        note: {
          en: 'The ₹6 figure comes from the older notification cited in the Department checklist. The checklist does not publish the current process-fee amount. Confirm both components with the Tehsil/Sub-Tehsil and obtain an official receipt; do not pay an unofficial intermediary.',
          hi: '₹6 की राशि विभागीय चेकलिस्ट में उद्धृत पुरानी अधिसूचना से आती है। चेकलिस्ट वर्तमान प्रोसेस फीस की राशि प्रकाशित नहीं करती। तहसील/उप-तहसील से दोनों शुल्कों की पुष्टि करें और सरकारी रसीद लें; किसी अनधिकृत बिचौलिए को भुगतान न करें।',
        },
      },
      {
        title: { en: 'How to check the application status', hi: 'आवेदन की स्थिति कैसे जाँचें' },
        body: {
          en: 'Use your acknowledgement number through the Demarcation service listed on the official MEGH citizen-services homepage. The Department’s instructions describe acknowledgement-based tracking and online updates for the Field Kanungo’s date and the final order. If the status is not visible or the service link has changed, contact the concerned Tehsil or Sub-Tehsil with the acknowledgement number. Under the published workflow the record may move through submission, office scrutiny, referral to the Field Kanungo, date fixing, field report and final order. Save copies of the acknowledgement, submissions, notices and final order for your property file. If the application is delayed, contact the dealing revenue office with the acknowledgement number and application date.',
          hi: 'पावती संख्या से निशानदेही मॉड्यूल में स्थिति देखें, या ऑनलाइन ट्रैकिंग उपलब्ध न हो तो संबंधित तहसील/उप-तहसील से रिकॉर्ड जँचवाएँ। प्रकाशित कार्यप्रवाह में रिकॉर्ड प्रस्तुति, कार्यालय जाँच, फील्ड कानूनगो को प्रेषण, तिथि निर्धारण, मौका रिपोर्ट और अंतिम आदेश के चरणों से गुज़र सकता है। पावती, जमा किए कागज़, नोटिस और अंतिम आदेश की प्रतियाँ अपनी संपत्ति फ़ाइल में रखें। देरी हो तो पावती संख्या और आवेदन तिथि के साथ संबंधित राजस्व कार्यालय से संपर्क करें।',
        },
      },
      {
        title: { en: 'How long does land demarcation take?', hi: 'निशानदेही में कितना समय लगता है?' },
        body: {
          en: 'The current statutory rule is in Section 107(4) of the Himachal Pradesh Land Revenue Act, 1954, inserted by the Himachal Pradesh Land Revenue (Amendment) Act, 2023: the Revenue Officer must decide the boundary-demarcation proceedings within two months from the date the application is filed. The period may be extended by one month only for reasons recorded in writing. This is the statutory decision period; it is not a promise that every field visit will happen on a fixed date. The older MEGH checklist reproduces the earlier Land Records Manual workflow and mentions three-month stages for the Field Kanungo and Revenue Officer. Read that older checklist alongside—not instead of—the later statutory amendment. If your case exceeds the statutory period, ask the Tehsil for the written extension/reason and the status of the file; Section 107(5) also provides for a delay report to the controlling officer. Keep the acknowledgement number and dated submission receipt.',
          hi: 'वर्तमान वैधानिक नियम हिमाचल प्रदेश भू-राजस्व अधिनियम, 1954 की धारा 107(4) में है, जिसे हिमाचल प्रदेश भू-राजस्व (संशोधन) अधिनियम, 2023 ने जोड़ा: राजस्व अधिकारी को सीमा-निशानदेही की कार्यवाही आवेदन दाखिल होने की तारीख से दो महीने के भीतर तय करनी है। कारण लिखित रूप में दर्ज करके अवधि एक महीने बढ़ाई जा सकती है। यह वैधानिक निर्णय अवधि है; इसका अर्थ यह गारंटी नहीं कि हर मामले में मौका निरीक्षण किसी निश्चित दिन होगा। पुरानी मेघ चेकलिस्ट पूर्व भूमि अभिलेख नियमावली की प्रक्रिया के तीन-महीने वाले चरण बताती है। उसे बाद के वैधानिक संशोधन के साथ पढ़ें, उसके स्थान पर नहीं। अवधि से अधिक देरी हो तो तहसील से लिखित विस्तार/कारण और फाइल की स्थिति पूछें; धारा 107(5) में विलंब रिपोर्ट नियंत्रक अधिकारी को देने का प्रावधान भी है। पावती संख्या और तारीख वाली जमा रसीद सुरक्षित रखें।',
        },
      },
      {
        title: { en: 'What if your neighbour disagrees?', hi: 'पड़ोसी असहमत हो तो क्या होगा?' },
        body: {
          en: 'Demarcation is a formal revenue proceeding, not simply a private measurement. The competent Revenue Officer considers the field report and objections before passing the final order. If an objection is sustainable, the Land Records Manual provides for re-demarcation and a reasoned decision. Section 107(7) of the Himachal Pradesh Land Revenue Act, 1954, as amended in 2023, says no appeal lies against an order under section 107(1) where all interested parties agree to the marked boundaries and no party raises an objection during the proceedings. This is a specific condition, not a blanket bar on appeals in contested cases. Where title, possession or wider legal rights are contested, obtain advice on the appropriate legal remedy.',
          hi: 'निशानदेही औपचारिक राजस्व कार्यवाही है, केवल निजी माप नहीं। सक्षम राजस्व अधिकारी अंतिम आदेश देने से पहले मौका रिपोर्ट और आपत्तियों पर विचार करता है। आपत्ति उचित हो तो भूमि अभिलेख नियमावली में पुनः निशानदेही और कारणयुक्त निर्णय का प्रावधान है। 2023 में संशोधित हिमाचल प्रदेश भू-राजस्व अधिनियम, 1954 की धारा 107(7) के अनुसार, यदि सभी हितबद्ध पक्ष मौके पर चिह्नित सीमाओं से सहमत हों और कार्यवाही के दौरान कोई आपत्ति न उठाए, तो धारा 107(1) के तहत अधिकारी के आदेश के विरुद्ध अपील नहीं होगी। यह एक विशिष्ट शर्त है, विवादित मामलों में अपील पर सामान्य रोक नहीं। स्वामित्व, कब्जे या व्यापक कानूनी अधिकारों पर विवाद हो तो उचित कानूनी उपाय के लिए सलाह लें।',
        },
      },
      {
        title: { en: 'Nishandehi vs Tatima vs BhuNaksha vs Jamabandi', hi: 'निशानदेही बनाम ततीमा बनाम भू-नक्शा बनाम जमाबंदी' },
        body: {
          en: 'These four terms are often mixed up. A digital map does not, by itself, settle a disputed physical boundary.',
          hi: 'ये चारों शब्द अक्सर आपस में उलझ जाते हैं। डिजिटल नक्शा अपने-आप किसी विवादित भौतिक सीमा का समाधान नहीं करता।',
        },
        list: {
          en: [
            'Nishandehi: Official field demarcation of a land boundary | When the boundary on the ground is unclear or disputed | Revenue authorities (Field Kanungo, Tehsildar) | An order follows the field report',
            'Tatima: A map extract or plan for a plot or subdivision | When you need the plot or subdivision plan | Revenue Department | A reference document, not a boundary order',
            'BhuNaksha: A digital viewer of available cadastral parcel maps | For a quick look at a parcel and its neighbours | Government portal | A helpful reference only',
            'Jamabandi: Revenue record of rights and land holding | To check ownership, shares and Khasra numbers | Revenue Department | A revenue record, not a boundary determination',
          ],
          hi: [
            'निशानदेही: भूमि सीमा की आधिकारिक मौका माप | जब मौके की सीमा अस्पष्ट या विवादित हो | राजस्व अधिकारी (फील्ड कानूनगो, तहसीलदार) | मौका रिपोर्ट के बाद आदेश होता है',
            'ततीमा: भूखंड या उप-विभाजन का नक्शा अंश या योजना | जब भूखंड या उप-विभाजन की योजना चाहिए | राजस्व विभाग | संदर्भ दस्तावेज़, सीमा आदेश नहीं',
            'भू-नक्शा: उपलब्ध कैडस्ट्रल भूखंड नक्शों का डिजिटल दर्शक | भूखंड और पड़ोसियों की त्वरित झलक के लिए | सरकारी पोर्टल | केवल सहायक संदर्भ',
            'जमाबंदी: अधिकार और भूमि होल्डिंग का राजस्व अभिलेख | स्वामित्व, हिस्से और खसरा नंबर जाँचने के लिए | राजस्व विभाग | राजस्व अभिलेख, सीमा निर्धारण नहीं',
          ],
        },
        link: {
          href: '/en/blog/tatima-plot-map-boundary-access-check',
          label: { en: 'Read the Tatima, plot boundary and road access guide', hi: 'ततीमा, भूखंड सीमा और सड़क पहुँच मार्गदर्शिका पढ़ें' },
        },
      },
      {
        title: { en: 'Checklist before requesting a boundary survey', hi: 'सीमा माप का अनुरोध करने से पहले चेकलिस्ट' },
        body: {
          en: 'Run through these points before you apply.',
          hi: 'आवेदन से पहले इन बिंदुओं को देख लें।',
        },
        list: {
          en: [
            'Match the Khasra number against the latest Jamabandi.',
            'Obtain the relevant current Musavi or settlement map.',
            'Check for subdivisions and obtain the applicable mutation sheet.',
            'Identify co-sharers and adjacent landholders.',
            'Keep the online acknowledgement number and the office receipt.',
            'Confirm the field visit date and the prescribed fee.',
            'Obtain the final report and order, and retain them safely.',
          ],
          hi: [
            'खसरा नंबर को नवीनतम जमाबंदी से मिलाएँ।',
            'संबंधित वर्तमान मुसावी या बंदोबस्त नक्शा प्राप्त करें।',
            'उप-विभाजन की जाँच करें और लागू इंतकाल शीट लें।',
            'सह-हिस्सेदारों और सटे भू-धारकों की पहचान करें।',
            'ऑनलाइन पावती संख्या और कार्यालय की रसीद रखें।',
            'मौका तिथि और निर्धारित शुल्क की पुष्टि करें।',
            'अंतिम रिपोर्ट और आदेश प्राप्त करके सुरक्षित रखें।',
          ],
        },
      },
      {
        title: { en: 'Frequently Asked Questions', hi: 'अक्सर पूछे जाने वाले प्रश्न' },
        body: {
          en: 'Short answers to common questions about Nishandehi.',
          hi: 'निशानदेही से जुड़े आम प्रश्नों के संक्षिप्त उत्तर।',
        },
        list: {
          en: [
            'Can I apply for MEGH demarcation or Nishandehi online in Himachal Pradesh? The state publishes a MEGH-Demarcation service linked from eHimBhoomi. Follow the current Demarcation link to RMS and check Citizen Services; confirm the required supporting-document submission with the concerned Tehsil or Sub-Tehsil.',
            'Do I need a Jamabandi for Nishandehi? Yes. The official checklist specifies a copy of the latest Jamabandi, along with other documents depending on the parcel.',
            'Is a BhuNaksha screenshot enough to prove my boundary? No. Online map views are helpful references but do not replace a formal field demarcation and the competent revenue officer’s order.',
            'Can joint land be demarcated? The published rules allow qualifying co-sharers to apply. Other co-sharers and neighbouring parties may need to be included in the proceedings.',
            'Does demarcation decide who legally owns the land? Demarcation addresses the identification of boundaries. It should not be treated as a substitute for a complete title examination or as automatic resolution of every ownership dispute.',
            'Where can I complain if my application is delayed? Start with the concerned Tehsil or Sub-Tehsil, quoting your acknowledgement number. Ask what stage the application has reached and which current statutory or service timeline applies.',
          ],
          hi: [
            'क्या मैं हिमाचल प्रदेश में MEGH निशानदेही (Nishandehi) के लिए ऑनलाइन आवेदन कर सकता हूँ? राज्य ई-हिमभूमि से जुड़ी MEGH-Demarcation सेवा प्रकाशित करता है। वर्तमान Demarcation लिंक से RMS पर जाएँ और Citizen Services देखें; आवश्यक सहायक दस्तावेज़ संबंधित तहसील/उप-तहसील में जमा करने की पुष्टि करें।',
            'क्या निशानदेही के लिए जमाबंदी चाहिए? हाँ। आधिकारिक चेकलिस्ट में नवीनतम जमाबंदी की प्रति और भूखंड के अनुसार अन्य दस्तावेज़ बताए गए हैं।',
            'क्या भू-नक्शा का स्क्रीनशॉट मेरी सीमा सिद्ध करने के लिए काफ़ी है? नहीं। ऑनलाइन नक्शे उपयोगी संदर्भ हैं पर औपचारिक मौका निशानदेही और सक्षम राजस्व अधिकारी के आदेश का स्थान नहीं लेते।',
            'क्या संयुक्त भूमि की निशानदेही हो सकती है? प्रकाशित नियम योग्य सह-हिस्सेदारों को आवेदन की अनुमति देते हैं। अन्य सह-हिस्सेदारों और पड़ोसी पक्षों को कार्यवाही में शामिल करना पड़ सकता है।',
            'क्या निशानदेही तय करती है कि ज़मीन का कानूनी मालिक कौन है? निशानदेही सीमाओं की पहचान से संबंधित है। इसे पूर्ण हक़ जाँच का विकल्प या हर स्वामित्व विवाद का अपने-आप समाधान न मानें।',
            'आवेदन में देरी हो तो शिकायत कहाँ करें? पावती संख्या बताकर संबंधित तहसील/उप-तहसील से शुरू करें। पूछें कि आवेदन किस चरण में है और कौन-सी वर्तमान वैधानिक या सेवा समय-सीमा लागू है।',
          ],
        },
      },
    ],
    takeaway: {
      en: 'Before building a fence, paying for a disputed plot or assuming a map screenshot settles a boundary, compare the latest Jamabandi and settlement map and consider formal Nishandehi where needed. The online service lets you start and track the process, but field verification and the revenue authority’s order are what count. For the map side, see our <a href="/en/blog/tatima-plot-map-boundary-access-check" class="takeaway-link">Tatima and plot boundary guide</a>.',
      hi: 'बाड़ लगाने, विवादित भूखंड का भुगतान करने या नक्शे के स्क्रीनशॉट को सीमा का प्रमाण मानने से पहले नवीनतम जमाबंदी और बंदोबस्त नक्शा मिलाएँ और ज़रूरत हो तो औपचारिक निशानदेही पर विचार करें। ऑनलाइन सेवा प्रक्रिया शुरू करने और ट्रैक करने देती है, पर मौका सत्यापन और राजस्व अधिकारी का आदेश ही निर्णायक हैं। नक्शे के पक्ष के लिए हमारी <a href="/hi/blog/tatima-plot-map-boundary-access-check" class="takeaway-link">ततीमा और भूखंड सीमा मार्गदर्शिका</a> देखें।',
    },
    relatedTools: [
      { href: '/en/search', label: { en: 'Find the latest Jamabandi for your Khasra', hi: 'अपने खसरे की नवीनतम जमाबंदी खोजें' } },
      { href: '/en/map', label: { en: 'View the available BhuNaksha parcel map', hi: 'उपलब्ध भू-नक्शा भूखंड मानचित्र देखें' } },
      { href: '/en/check', label: { en: 'Review a downloaded Jamabandi PDF', hi: 'डाउनलोड की गई जमाबंदी PDF की जाँच करें' } },
    ],
    sources: [
        { label: 'eHimBhoomi portal and MEGH citizen services', url: 'https://ehimbhoomi.nic.in/' },
        { label: 'Revenue Management System (RMS), official Demarcation destination linked by eHimBhoomi', url: 'https://rms.hp.gov.in/' },
        { label: 'Legacy eHimBhoomi online demarcation request page (still listed by some district pages; current availability unconfirmed)', url: 'https://ehimbhoomi.nic.in/Demarcation/frmOnlineDemReq.aspx' },
        { label: 'Revenue Department MEGH-Demarcation procedure and checklist (PDF)', url: 'https://emerginghimachal.hp.gov.in/themes/backend/uploads/notification/Notification/new/dem.pdf' },
        { label: 'Himachal Pradesh Land Revenue (Amendment) Act, 2023: Section 107 boundary-demarcation timeline (official Gazette)', url: 'https://rajpatrahimachal.nic.in/OPENFILE1.aspx?ID=191%2FGAZETTE%2F2023-15%2F12%2F2023+&etype=SPECIAL' }
      ],
  },
  {
    slug: 'stamp-duty-registration-charges-himachal-pradesh-2026',
    image: '/images/seven-land-documents.webp',
    publishedAt: '2026-11-22T16:00:00+05:30',
    updatedAt: '2026-12-16T14:00:00+05:30',
    readTime: { en: '10 minute guide', hi: '10 मिनट की मार्गदर्शिका' },
    title: {
      en: 'Stamp Duty and Registration Charges for Buying Land in Himachal Pradesh 2026: Rates, Examples and Calculator',
      hi: 'हिमाचल प्रदेश में जमीन खरीदने पर स्टाम्प शुल्क और पंजीकरण खर्च 2026: दरें, उदाहरण और कैलकुलेटर',
    },
    summary: {
      en: 'The 2026 stamp duty slabs for sale deeds, the one-year linked-deed rule, the 12% rate with Section 118 permission, family gifts and leases, with worked examples you can reproduce in our calculator.',
      hi: 'बिक्री विलेख की 2026 स्टाम्प शुल्क दरें, एक वर्ष के जुड़े विलेखों का नियम, धारा 118 अनुमति पर 12% दर, पारिवारिक उपहार और पट्टे, साथ में हल किए उदाहरण जिन्हें आप हमारे कैलकुलेटर में दोहरा सकते हैं।',
    },
    intro: { en: 'Himachal Pradesh’s Stamp Amendment Act, 2026 substituted a new Schedule I-A for stamp duty. This guide explains the sale-deed slabs, the rule for linked deeds within one year, when the 12% rate associated with Section 118 permission applies, and the treatment of gifts and leases. Examples follow the rules used by the HimLand Check calculator, which provides an estimate—not an official assessment. Confirm the applicable value, instrument and final amount with the Sub-Registrar before payment.', hi: 'हिमाचल प्रदेश के स्टाम्प संशोधन अधिनियम, 2026 ने स्टाम्प शुल्क के लिए नई अनुसूची I-A लागू की। यह मार्गदर्शिका बिक्री विलेख की दरें, एक वर्ष के भीतर जुड़े विलेखों का नियम, धारा 118 अनुमति से संबंधित 12% दर और उपहार/पट्टे पर शुल्क समझाती है। उदाहरण HimLand Check कैलकुलेटर के नियमों पर आधारित हैं; कैलकुलेटर अनुमान देता है, आधिकारिक निर्धारण नहीं। भुगतान से पहले लागू मूल्य, दस्तावेज़ का प्रकार और अंतिम राशि उप-पंजीयक से पुष्ट करें।' },
    sections: [
      {
        title: { en: 'Stamp duty and registration fee are two different charges', hi: 'स्टाम्प शुल्क और पंजीकरण शुल्क दो अलग खर्च हैं' },
        body: {
          en: 'Stamp duty is the tax charged on an instrument; the registration fee is a separate charge. Under the Revenue Department notification dated 12 January 2012, registration of a conveyance/sale deed, gift deed and lease of immovable property is charged at 2% of the market value or consideration, whichever is higher, subject to a ₹100 minimum and rounding to the nearest ₹10. The notification sets no maximum for this 2% category. Listed miscellaneous documents—including partition, release, settlement, exchange, mortgage without possession and transfer of lease—are charged at 0.05%, subject to a ₹100 minimum and ₹1,000 maximum. The calculator estimates the 2% fee for sale, gift and ordinary lease deeds; for a qualifying cultivation lease exempt from stamp duty, confirm the registration fee with the Sub-Registrar. You can enter the fee quoted by the office to replace the estimate. Confirm the final valuation, fee and any applicable surcharge before payment.',
          hi: 'स्टाम्प शुल्क किसी लिखत पर लगने वाला कर है; पंजीकरण शुल्क अलग है। राजस्व विभाग की 12 जनवरी 2012 की अधिसूचना के अनुसार अचल संपत्ति के विक्रय/हस्तांतरण विलेख, उपहार विलेख और पट्टा विलेख के पंजीकरण पर बाजार मूल्य या प्रतिफल—जो अधिक हो—का 2% शुल्क लगता है; न्यूनतम ₹100 और निकटतम ₹10 तक पूर्णांकित। इस 2% श्रेणी के लिए अधिसूचना में अधिकतम सीमा नहीं दी गई है। सूचीबद्ध विविध दस्तावेज़—जैसे बँटवारा, रिलीज़, सेटलमेंट, विनिमय, कब्जे के बिना बंधक और पट्टे का अंतरण—पर 0.05% शुल्क है, न्यूनतम ₹100 और अधिकतम ₹1,000। कैलकुलेटर बिक्री, उपहार और सामान्य पट्टा विलेख पर 2% शुल्क का अनुमान लगाता है; स्टाम्प शुल्क से छूट वाले पात्र कृषि पट्टे के पंजीकरण शुल्क की पुष्टि उप-पंजीयक से करें। कार्यालय द्वारा बताई राशि दर्ज करके अनुमान बदला जा सकता है। भुगतान से पहले अंतिम मूल्यांकन, शुल्क और लागू अधिभार की पुष्टि करें।',
        },
      },
      {
        title: { en: 'Stamp duty rates on a sale deed in 2026', hi: '2026 में बिक्री विलेख पर स्टाम्प शुल्क दरें' },
        citation: {
          en: 'Indian Stamp (Himachal Pradesh Second Amendment) Act, 2026 (Act No. 17 of 2026), Schedule I-A',
          hi: 'भारतीय स्टाम्प (हिमाचल प्रदेश द्वितीय संशोधन) अधिनियम, 2026 (अधिनियम संख्या 17/2026), अनुसूची I-A',
        },
        body: {
          en: 'For an ordinary sale deed the rate depends on who is buying and on the value of the property. Once the value crosses the threshold, the higher rate applies to the whole value, not only to the amount above the threshold.',
          hi: 'साधारण बिक्री विलेख पर दर इस पर निर्भर करती है कि खरीदार कौन है और संपत्ति का मूल्य कितना है। मूल्य सीमा पार करते ही ऊँची दर पूरे मूल्य पर लगती है, केवल सीमा से ऊपर की राशि पर नहीं।',
        },
        list: {
          en: [
            'Woman buyer: 4% where the value is up to ₹1 crore, and 8% above ₹1 crore.',
            'Other buyers: 6% where the value is up to ₹40 lakh, and 8% above ₹40 lakh.',
            'Linked deeds between the same parties within one year are added together before the threshold is tested (see the section on linked deeds).',
            'A flat 12% applies where the State has granted permission under Section 118(2)(h) (see the section on Section 118).',
          ],
          hi: [
            'महिला खरीदार: ₹1 करोड़ तक मूल्य पर 4% और ₹1 करोड़ से ऊपर 8%।',
            'अन्य खरीदार: ₹40 लाख तक मूल्य पर 6% और ₹40 लाख से ऊपर 8%।',
            'एक वर्ष के भीतर उन्हीं पक्षों के जुड़े विलेख सीमा जाँचने से पहले जोड़े जाते हैं (जुड़े विलेख वाला अनुभाग देखें)।',
            'जहाँ राज्य ने धारा 118(2)(h) के तहत अनुमति दी हो वहाँ एकसमान 12% लगता है (धारा 118 वाला अनुभाग देखें)।',
          ],
        },
        note: {
          en: 'These are enacted rates in Act No. 17 of 2026, not merely proposed Bill rates. The new Schedule I-A sets the women’s 4% threshold at ₹1 crore and the threshold for other buyers at ₹40 lakh. Check the actual Gazette schedule rather than relying on older summaries.',
          hi: 'ये अधिनियम संख्या 17/2026 में लागू दरें हैं, केवल विधेयक के प्रस्ताव नहीं। नई अनुसूची I-A महिलाओं के लिए 4% की सीमा ₹1 करोड़ और अन्य खरीदारों के लिए ₹40 लाख रखती है। पुराने सारांशों के बजाय वास्तविक राजपत्र अनुसूची देखें।',
        },
      },
      {
        title: { en: 'Which value is used: market value or agreed price?', hi: 'कौन-सा मूल्य लगता है: बाज़ार मूल्य या तय कीमत?' },
        body: {
          en: 'On an ordinary sale the calculator applies the rate to the higher of the assessed market value and the agreed purchase price. Market value depends on the location, the land classification and the valuation that applies to the property, so it can be well above the price in your agreement. Enter the assessed value for the whole property. For a first look at official rates in your area, use the circle rate lookup, then confirm the final valuation with the Sub-Registrar.',
          hi: 'साधारण बिक्री में कैलकुलेटर आँके गए बाज़ार मूल्य और तय खरीद कीमत में से जो अधिक हो उस पर दर लगाता है। बाज़ार मूल्य स्थान, भूमि वर्गीकरण और लागू मूल्यांकन पर निर्भर है, इसलिए वह आपके समझौते की कीमत से काफ़ी ऊपर हो सकता है। पूरी संपत्ति का आँका गया मूल्य भरें। अपने क्षेत्र की आधिकारिक दरें पहली बार देखने के लिए सर्कल रेट खोज का उपयोग करें, फिर अंतिम मूल्यांकन उप-पंजीयक से पुष्ट करें।',
        },
        link: {
          href: '/en/circle-rate',
          label: { en: 'Open the circle rate lookup', hi: 'सर्कल रेट खोज खोलें' },
        },
      },
      {
        title: { en: 'Worked examples you can reproduce in the calculator', hi: 'हल किए उदाहरण जो आप कैलकुलेटर में दोहरा सकते हैं' },
        body: {
          en: 'These examples assume the assessed market value is the higher figure and that no earlier deeds between the same parties fall within the last year. The figures below are stamp duty only. The calculator adds the registration fee at 2% of the same value on top, for example ₹60,000 on a ₹30 lakh property.',
          hi: 'इन उदाहरणों में माना गया है कि आँका गया बाज़ार मूल्य अधिक है और पिछले एक वर्ष में उन्हीं पक्षों के बीच कोई पूर्व विलेख नहीं है। नीचे के आँकड़े केवल स्टाम्प शुल्क के हैं। कैलकुलेटर उसी मूल्य के 2% पर पंजीकरण शुल्क ऊपर से जोड़ता है, जैसे ₹30 लाख की संपत्ति पर ₹60,000।',
        },
        list: {
          en: [
            'Woman buyer, ₹30 lakh: 4% gives ₹1,20,000.',
            'Other buyer, ₹30 lakh: 6% gives ₹1,80,000.',
            'Other buyer, exactly ₹40 lakh: 6% gives ₹2,40,000.',
            'Other buyer, ₹41 lakh: 8% on the whole value gives ₹3,28,000. One extra lakh of value adds ₹88,000 of duty.',
            'Other buyer, ₹50 lakh: 8% gives ₹4,00,000.',
            'Woman buyer, exactly ₹1 crore: 4% gives ₹4,00,000.',
            'Woman buyer, ₹1.2 crore: 8% gives ₹9,60,000.',
            'Section 118 permission, ₹50 lakh: 12% gives ₹6,00,000.',
          ],
          hi: [
            'महिला खरीदार, ₹30 लाख: 4% से ₹1,20,000।',
            'अन्य खरीदार, ₹30 लाख: 6% से ₹1,80,000।',
            'अन्य खरीदार, ठीक ₹40 लाख: 6% से ₹2,40,000।',
            'अन्य खरीदार, ₹41 लाख: पूरे मूल्य पर 8% से ₹3,28,000। मूल्य में एक लाख अधिक होने पर शुल्क ₹88,000 बढ़ जाता है।',
            'अन्य खरीदार, ₹50 लाख: 8% से ₹4,00,000।',
            'महिला खरीदार, ठीक ₹1 करोड़: 4% से ₹4,00,000।',
            'महिला खरीदार, ₹1.2 करोड़: 8% से ₹9,60,000।',
            'धारा 118 अनुमति, ₹50 लाख: 12% से ₹6,00,000।',
          ],
        },
        note: {
          en: 'The jump at the threshold is why the assessed value matters so much. A small difference in valuation near ₹40 lakh or ₹1 crore can change the duty by lakhs of rupees, so confirm the valuation early.',
          hi: 'सीमा पर यह उछाल ही कारण है कि आँका गया मूल्य इतना मायने रखता है। ₹40 लाख या ₹1 करोड़ के पास मूल्यांकन में थोड़ा अंतर भी शुल्क को लाखों रुपये से बदल सकता है, इसलिए मूल्यांकन जल्दी पुष्ट करें।',
        },
        link: {
          href: '/en/stamp-duty-calculator',
          label: { en: 'Try these in the stamp duty calculator', hi: 'ये उदाहरण स्टाम्प शुल्क कैलकुलेटर में आज़माएँ' },
        },
      },
      {
        title: { en: 'The one-year rule for linked deeds', hi: 'जुड़े विलेखों पर एक वर्ष का नियम' },
        body: {
          en: 'The enacted Schedule I-A contains a one-year aggregation proviso. For conveyances, where the same purchaser and seller apply to register another sale deed within one year and the combined value crosses the applicable threshold, 8% is charged on all the linked deeds, including the earlier deed(s). The gift entry has a parallel rule for the same donor and donee. Enter the earlier same-party value in the calculator to flag the higher rate; the calculator estimates duty on the current deed only. Ask the Sub-Registrar to calculate any adjustment due on earlier deeds. Do not split a transaction on the assumption that separate deeds avoid the threshold.',
          hi: 'लागू अनुसूची I-A में एक वर्ष के भीतर विलेखों को जोड़ने का प्रावधान है। बिक्री विलेखों में, यदि वही खरीदार और विक्रेता एक वर्ष के भीतर दूसरा विलेख पंजीकृत कराते हैं और संयुक्त मूल्य लागू सीमा पार करता है, तो पहले के विलेख सहित सभी जुड़े विलेखों पर 8% लगता है। उपहार प्रविष्टि में उसी दाता और दानग्राही के लिए समान नियम है। कैलकुलेटर में पिछले उसी पक्षों के विलेखों का मूल्य भरें; यह वर्तमान विलेख का अनुमान दिखाता है। पहले के विलेखों पर देय समायोजन उप-पंजीयक से निकलवाएँ। यह मानकर अलग-अलग विलेख न बनाएँ कि इससे सीमा लागू नहीं होगी।',
        },
      },
      {
        title: { en: 'The 12% rate with Section 118 permission', hi: 'धारा 118 अनुमति पर 12% दर' },
        body: {
          en: 'Where the State Government has granted permission under Section 118(2)(h) of the H.P. Tenancy and Land Reforms Act, 1972, a sale or lease is charged at 12%. The calculator applies this whichever gender the buyer is, and for fixed-term leases it still uses the lease duration in the formula. Tick the Section 118 option only if you actually hold the permission order. Permission itself is a separate legal step, covered in our Section 118 guide.',
          hi: 'जहाँ राज्य सरकार ने हि.प्र. काश्तकारी एवं भूमि सुधार अधिनियम, 1972 की धारा 118(2)(h) के तहत अनुमति दी हो, वहाँ बिक्री या पट्टे पर 12% लगता है। कैलकुलेटर यह खरीदार के लिंग से स्वतंत्र लागू करता है, और निश्चित अवधि के पट्टे में सूत्र में पट्टे की अवधि ही प्रयोग करता है। धारा 118 का विकल्प तभी चुनें जब आपके पास अनुमति आदेश हो। अनुमति स्वयं एक अलग कानूनी चरण है, जो हमारी धारा 118 मार्गदर्शिका में समझाया गया है।',
        },
        link: {
          href: '/en/blog/section-118-permission-himachal-land-buyers',
          label: { en: 'Read the Section 118 guide', hi: 'धारा 118 मार्गदर्शिका पढ़ें' },
        },
      },
      {
        title: { en: 'Gifts between family members', hi: 'परिवार के सदस्यों के बीच उपहार' },
        body: {
          en: 'Qualifying gifts between spouses or between blood relatives with a common ancestor are charged at 0.1% of the market value, with a minimum of ₹5,000 and a maximum of ₹10,000. For example, a family gift of land worth ₹50 lakh would be 0.1% of the value, which is ₹5,000, so the minimum applies. Gifts that do not qualify as family gifts follow the standard thresholds above. After a gift deed is registered, the revenue record still has to be updated through mutation. The registration fee on a gift deed is 2% of the market value, with a minimum of ₹100.',
          hi: 'पति-पत्नी या साझा पूर्वज वाले रक्त-संबंधियों के बीच योग्य उपहार पर बाज़ार मूल्य का 0.1% शुल्क लगता है, न्यूनतम ₹5,000 और अधिकतम ₹10,000। उदाहरण के लिए, ₹50 लाख की भूमि के पारिवारिक उपहार में शुल्क ₹5,000 बनता है, इसलिए न्यूनतम सीमा लागू होती है। जो उपहार पारिवारिक उपहार की श्रेणी में नहीं आते उन पर ऊपर की सामान्य सीमाएँ लगती हैं। उपहार विलेख पंजीकृत होने के बाद भी राजस्व अभिलेख इंतकाल से अद्यतन कराना पड़ता है। उपहार विलेख पर पंजीकरण शुल्क बाज़ार मूल्य का 2% है, न्यूनतम ₹100।',
        },
        link: {
          href: '/en/blog/himachal-land-mutation-intkal-guide',
          label: { en: 'Read the mutation (Intkal) guide', hi: 'इंतकाल मार्गदर्शिका पढ़ें' },
        },
      },
      {
        title: { en: 'Lease deeds', hi: 'पट्टा विलेख' },
        body: {
          en: 'For a fixed-term lease, stamp duty is calculated using the market value, the applicable rate (8%, or 12% where the State has granted Section 118(2)(h) permission) and the lease term divided by 100. For a perpetual or indefinite lease, the schedule uses the higher of the market value and the total amount payable, without a term factor. The Revenue Department’s 2012 registration-fee notification also covers leases of immovable property at 2% of the amount on which stamp duty is assessed, subject to the ₹100 minimum and nearest-₹10 rounding. The calculator estimates that fee for an ordinary lease. Article 35 exempts certain cultivation leases; if you select that exemption, the calculator leaves the registration fee for the Sub-Registrar to confirm.',
          hi: 'निश्चित अवधि के पट्टे में स्टाम्प शुल्क बाजार मूल्य, लागू दर (8%, या राज्य की धारा 118(2)(h) अनुमति होने पर 12%) और पट्टे की अवधि को 100 से भाग देकर निकाला जाता है। स्थायी या अनिश्चित पट्टे में अनुसूची बाजार मूल्य और कुल देय राशि में से अधिक को लेती है, बिना अवधि गुणक के। राजस्व विभाग की 2012 की पंजीकरण शुल्क अधिसूचना अचल संपत्ति के पट्टों को भी कवर करती है: स्टाम्प शुल्क जिस राशि पर आँका गया है उसके 2%, न्यूनतम ₹100 और निकटतम ₹10 तक पूर्णांकित। कैलकुलेटर सामान्य पट्टे पर यह शुल्क अनुमानित करता है। अनुच्छेद 35 कुछ कृषि पट्टों को छूट देता है; यह छूट चुनने पर कैलकुलेटर पंजीकरण शुल्क उप-पंजीयक से पुष्ट करने के लिए छोड़ता है।',
        },
      },
      {
        title: { en: 'How to estimate your costs step by step', hi: 'अपने खर्च का अनुमान चरण-दर-चरण कैसे लगाएँ' },
        body: {
          en: 'Work through these steps in the calculator and keep a note of each input.',
          hi: 'कैलकुलेटर में ये चरण अपनाएँ और हर इनपुट का नोट रखें।',
        },
        list: {
          en: [
            'Choose the deed type: sale, gift or lease.',
            'Enter the assessed market value for the whole property, and the agreed price if it is a sale.',
            'Select the buyer category (woman or other), or the family gift or Section 118 option where it genuinely applies.',
            'Add the value of any earlier deeds between the same parties in the last year.',
            'Check the registration fee (2% of the higher value for a sale or gift, minimum ₹100) and replace it if the Sub-Registrar quotes a different amount.',
            'Ask the Sub-Registrar to confirm the valuation, the registration fee and any local surcharge before you pay.',
          ],
          hi: [
            'विलेख का प्रकार चुनें: बिक्री, उपहार या पट्टा।',
            'पूरी संपत्ति का आँका गया बाज़ार मूल्य भरें, और बिक्री हो तो तय कीमत भी।',
            'खरीदार श्रेणी (महिला या अन्य) चुनें, या जहाँ वास्तव में लागू हो वहाँ पारिवारिक उपहार या धारा 118 का विकल्प चुनें।',
            'पिछले एक वर्ष में उन्हीं पक्षों के पूर्व विलेखों का मूल्य जोड़ें।',
            'पंजीकरण शुल्क देखें (बिक्री या उपहार में अधिक मूल्य का 2%, न्यूनतम ₹100) और उप-पंजीयक अलग राशि बताएं तो उसे बदल दें।',
            'भुगतान से पहले उप-पंजीयक से मूल्यांकन, पंजीकरण शुल्क और किसी स्थानीय अधिभार की पुष्टि कराएँ।',
          ],
        },
      },
      {
        title: { en: 'After you pay: registration, then mutation', hi: 'भुगतान के बाद: पंजीकरण, फिर इंतकाल' },
        body: {
          en: 'Paying stamp duty and registering the deed does not update the revenue record. Mutation is a separate process, so check the Jamabandi afterwards to see that your name has been entered. Our guide on registry versus mutation explains the difference and what to do if the entry is pending.',
          hi: 'स्टाम्प शुल्क देने और विलेख पंजीकृत कराने से राजस्व अभिलेख अपने-आप अद्यतन नहीं होता। इंतकाल अलग प्रक्रिया है, इसलिए बाद में जमाबंदी देखकर पुष्टि करें कि आपका नाम दर्ज हो गया है। रजिस्ट्री बनाम इंतकाल वाली हमारी मार्गदर्शिका अंतर और लंबित प्रविष्टि होने पर क्या करना है, यह समझाती है।',
        },
        link: {
          href: '/en/blog/land-registry-vs-mutation-himachal-pradesh',
          label: { en: 'Read the registry vs mutation guide', hi: 'रजिस्ट्री बनाम इंतकाल मार्गदर्शिका पढ़ें' },
        },
      },
      {
        title: { en: 'Common mistakes when budgeting stamp duty', hi: 'स्टाम्प शुल्क का बजट बनाते समय आम गलतियाँ' },
        body: {
          en: 'Most surprises at the Sub-Registrar’s office come from a few avoidable assumptions.',
          hi: 'उप-पंजीयक कार्यालय में ज़्यादातर चौंकाने वाली बातें कुछ टाली जा सकने वाली धारणाओं से आती हैं।',
        },
        list: {
          en: [
            'Using the agreed price instead of the higher assessed market value.',
            'Assuming the higher rate applies only to the amount above the threshold. It applies to the whole value.',
            'Splitting one purchase into several deeds with the same seller within a year to stay under a threshold.',
            'Quoting old articles with pre-2026 slabs, or old registration fee figures.',
            'Forgetting that registration fee is separate from stamp duty.',
            'Ignoring mutation after registration.',
          ],
          hi: [
            'ऊँचे आँके गए बाज़ार मूल्य के बजाय तय कीमत का उपयोग करना।',
            'यह मानना कि ऊँची दर केवल सीमा से ऊपर की राशि पर लगती है। वह पूरे मूल्य पर लगती है।',
            'सीमा के नीचे रहने के लिए एक वर्ष में उसी विक्रेता के साथ एक खरीद को कई विलेखों में बाँटना।',
            '2026 से पहले की सीमाओं या पुराने पंजीकरण शुल्क वाले पुराने लेखों का हवाला देना।',
            'यह भूल जाना कि पंजीकरण शुल्क स्टाम्प शुल्क से अलग है।',
            'पंजीकरण के बाद इंतकाल की अनदेखी।',
          ],
        },
      },
      {
        title: { en: 'Frequently Asked Questions', hi: 'अक्सर पूछे जाने वाले प्रश्न' },
        body: {
          en: 'Short answers to common questions about stamp duty on land in Himachal Pradesh.',
          hi: 'हिमाचल प्रदेश में जमीन पर स्टाम्प शुल्क से जुड़े आम प्रश्नों के संक्षिप्त उत्तर।',
        },
        list: {
          en: [
            'What is the stamp duty for women buying land in Himachal Pradesh? It is 4% where the value is up to ₹1 crore and 8% above ₹1 crore, under the 2026 schedule as applied in our calculator.',
            'What is the stamp duty for other buyers? It is 6% up to ₹40 lakh and 8% above ₹40 lakh. Above the threshold the higher rate applies to the full value.',
            'Is stamp duty charged on the sale price or the market value? On an ordinary sale the calculator uses the higher of the assessed market value and the agreed price.',
            'Does buying with Section 118 permission cost more? Yes. Where the State has granted permission under Section 118(2)(h), a flat 12% applies to the sale or lease.',
            'Can I split a purchase into two deeds to save duty? The 2026 Act provides that where the same purchaser and seller register another sale deed within one year and the combined value crosses the applicable threshold, the 8% rate applies to all linked deeds, including earlier deeds. Splitting a transaction does not avoid the rule.',
            'How much is stamp duty on a family gift deed? Qualifying family gifts are charged at 0.1% of market value with a ₹5,000 minimum and a ₹10,000 maximum.',
            'How much is the registration fee? For a sale or gift deed it is 2% of the higher of market value and consideration, with a minimum of ₹100, rounded to the nearest ₹10. Partition, release, settlement and exchange deeds, mortgages without possession and transfer of lease are charged 0.05%. It is separate from stamp duty.',
          ],
          hi: [
            'हिमाचल प्रदेश में जमीन खरीदने वाली महिलाओं के लिए स्टाम्प शुल्क कितना है? हमारे कैलकुलेटर में लागू 2026 अनुसूची के अनुसार ₹1 करोड़ तक मूल्य पर 4% और ₹1 करोड़ से ऊपर 8%।',
            'अन्य खरीदारों के लिए स्टाम्प शुल्क कितना है? ₹40 लाख तक 6% और ₹40 लाख से ऊपर 8%। सीमा के ऊपर ऊँची दर पूरे मूल्य पर लगती है।',
            'स्टाम्प शुल्क बिक्री कीमत पर लगता है या बाज़ार मूल्य पर? साधारण बिक्री में कैलकुलेटर आँके गए बाज़ार मूल्य और तय कीमत में से अधिक को लेता है।',
            'क्या धारा 118 अनुमति से खरीदना महँगा पड़ता है? हाँ। जहाँ राज्य ने धारा 118(2)(h) के तहत अनुमति दी हो, बिक्री या पट्टे पर एकसमान 12% लगता है।',
            'क्या शुल्क बचाने के लिए खरीद को दो विलेखों में बाँट सकता हूँ? 2026 अधिनियम के अनुसार यदि वही खरीदार और विक्रेता एक वर्ष के भीतर दूसरा बिक्री विलेख पंजीकृत कराते हैं और संयुक्त मूल्य लागू सीमा पार करता है, तो पहले के विलेख सहित सभी जुड़े विलेखों पर 8% दर लगती है। लेन-देन बाँटने से यह नियम नहीं टलता।',
            'पारिवारिक उपहार विलेख पर स्टाम्प शुल्क कितना है? योग्य पारिवारिक उपहार पर बाज़ार मूल्य का 0.1% लगता है, न्यूनतम ₹5,000 और अधिकतम ₹10,000।',
            'पंजीकरण शुल्क कितना है? बिक्री या उपहार विलेख पर यह बाज़ार मूल्य और प्रतिफल में से अधिक का 2% है, न्यूनतम ₹100, निकटतम ₹10 तक पूर्णांकित। बँटवारा, त्याग-पत्र, समझौता और विनिमय विलेख, कब्जे के बिना बंधक तथा पट्टे के अंतरण पर 0.05% लगता है। यह स्टाम्प शुल्क से अलग है।',
          ],
        },
      },
    ],
    takeaway: {
      en: 'The 2026 schedule makes the assessed value, the buyer category and the one-year linked-deed rule the three things that decide your stamp duty, and a small change near a threshold can move the bill by lakhs. Work out an estimate in the <a href="/en/stamp-duty-calculator" class="takeaway-link">stamp duty calculator</a>, confirm the valuation, registration fee and any surcharge with the Sub-Registrar, and then check that mutation follows registration.',
      hi: '2026 की अनुसूची में आँका गया मूल्य, खरीदार श्रेणी और एक वर्ष का जुड़े विलेखों का नियम, ये तीन बातें आपका स्टाम्प शुल्क तय करती हैं, और सीमा के पास थोड़ा बदलाव भी बिल को लाखों रुपये से बदल सकता है। <a href="/hi/stamp-duty-calculator" class="takeaway-link">स्टाम्प शुल्क कैलकुलेटर</a> में अनुमान निकालें, मूल्यांकन, पंजीकरण शुल्क और किसी अधिभार की पुष्टि उप-पंजीयक से कराएँ, और फिर देखें कि पंजीकरण के बाद इंतकाल हुआ या नहीं।',
    },
    sources: [
        { label: 'Himachal Pradesh e-Gazette: Act No. 17 of 2026, Schedule I-A', url: 'https://rajpatra.hp.gov.in/OPENFILE1.aspx?ID=52317+&etype=NSPECIAL' },
        { label: 'Himachal Pradesh Gazette: Revenue Department registration-fee notification dated 12 January 2012', url: 'https://rajpatrahimachal.nic.in/OPENFILE1.aspx?ID=219%2FGAZETTE%2F2012-27%2F01%2F2012&etype=SPECIAL' }
      ],
  },

  {
    slug: 'ehimbhoomi-himachal-land-records-guide',
    image: '/images/ehimbhoomi-land-records-guide.webp',
    secondaryImage: '/images/ehimbhoomi-khasra-map-guide.webp',
    secondaryImageAlt: {
      en: 'Illustrated cadastral map and highlighted Khasra parcel in Himachal Pradesh',
      hi: 'हिमाचल प्रदेश के खसरा भूखंड और ततीमा शैली का चित्रित नक्शा',
    },
    publishedAt: '2026-11-27T16:00:00+05:30',
    updatedAt: '2026-12-16T12:00:00+05:30',
    readTime: { en: '7 minute guide', hi: '7 मिनट की मार्गदर्शिका' },
    title: {
      en: 'eHimBhoomi Himachal Pradesh: Official Jamabandi Search Guide',
      hi: 'eHimBhoomi हिमाचल प्रदेश: आधिकारिक जमाबंदी खोज गाइड',
    },
    summary: {
      en: 'Learn how to reach the official Himachal Pradesh eHimBhoomi service and search for an available Jamabandi online. Follow the district, tehsil, revenue-village and year steps; understand Khasra and mutation entries; and know when to obtain a certified copy.',
      hi: 'हिमाचल प्रदेश की आधिकारिक eHimBhoomi सेवा तक कैसे पहुँचें और उपलब्ध जमाबंदी ऑनलाइन कैसे खोजें—यह जानें। जिला, तहसील, राजस्व गाँव और वर्ष चुनने के चरण, खसरा व इंतकाल प्रविष्टियाँ तथा प्रमाणित नकल लेने की स्थिति समझें।',
    },
    intro: {
      en: 'Looking for the official eHimBhoomi Himachal Pradesh service or trying to check a Jamabandi online? This guide explains how to reach the Revenue Department service, choose the district, tehsil or sub-tehsil, revenue village and available record year, and open the relevant Jamabandi view. It explains Khewat, Khatauni, Khasra and mutation references, how BhuNaksha fits into the record check, and when to obtain a certified copy. Availability depends on the village and digitisation status. HimLand Check is an independent guide and assistance platform—not the government portal, a login service or an issuer of certified records.',
      hi: 'हिमाचल प्रदेश में ऑनलाइन जमाबंदी देखने के लिए आधिकारिक eHimBhoomi सेवा तक पहुँचने, जिला, तहसील/उप-तहसील, राजस्व गाँव और उपलब्ध रिकॉर्ड वर्ष चुनने के चरण इस गाइड में समझाए गए हैं। इसमें RoR, खेवट, खतौनी, खसरा, इंतकाल और BhuNaksha की भूमिका तथा प्रमाणित नकल कब लेनी चाहिए, यह भी बताया गया है। रिकॉर्ड की उपलब्धता गाँव और डिजिटलीकरण की स्थिति पर निर्भर करती है। HimLand Check स्वतंत्र सूचना मंच है—सरकारी पोर्टल, लॉगिन सेवा या प्रमाणित नकल जारी करने वाला विभाग नहीं।'
    },
    sections: [
      {
        title: { en: 'What eHimBhoomi and HimBhoomi are for', hi: 'eHimBhoomi और HimBhoomi किस काम आते हैं' },
        body: {
          en: 'eHimBhoomi is part of Himachal Pradesh’s land-record digitisation and revenue-service ecosystem. The Revenue Department links citizens to services for viewing the Record of Rights (RoR), including Jamabandi and Shajra Nasb, while related modules provide access to digitised cadastral maps, mutation and demarcation services, map-digitisation status and other revenue functions. HimBhoomi software also supports the maintenance of revenue records by incorporating mutation and transaction changes when the next Jamabandi is prepared. For citizens, the important distinction is between the department’s official record service and independent websites that help explain or organise the information. Start from the HP Revenue Department website or its citizen-services links so that you reach the current official service rather than an advertisement or an unrelated login page. Public viewing availability depends on the village, the record year and the status of digitisation or data transfer from the tehsil server.',
          hi: 'हिमाचल प्रदेश राजस्व विभाग नागरिकों को eHimBhoomi सेवाओं से जोड़ता है, जहाँ उपलब्धता के अनुसार अधिकार अभिलेख, जमाबंदी और शजरा नस्ब की प्रतियाँ देखी जा सकती हैं। HimBhoomi इंटरफेस में जिला, तहसील, गाँव/हदबस्त नंबर और जमाबंदी वर्ष चुनकर खोज की जाती है। पहले किए गए अनुरोध को रसीद नंबर से फिर देखा जा सकता है। उपलब्धता और प्रदर्शित डेटा संबंधित राजस्व अभिलेख व डिजिटलीकरण स्थिति पर निर्भर करते हैं।',
        },
        link: { href: 'https://rms.hp.gov.in/citizenservices.aspx', label: { en: 'Browse HP Revenue citizen services', hi: 'हिमाचल राजस्व विभाग की नागरिक सेवाएँ देखें' } },
      },
      {
        title: { en: 'How to search a Himachal Jamabandi', hi: 'हिमाचल जमाबंदी कैसे खोजें' },
        body: {
          en: 'Before opening the search, collect the district, tehsil or sub-tehsil, revenue village name and—if available—the Hadbast number. Also ask the seller for the latest Jamabandi year and the Khewat, Khatauni and Khasra references. On the official public search, select the location and year shown by the service, choose the available record-search option, complete any CAPTCHA and submit. If the service offers a receipt or reference number, save it so you can retrieve the same request later. Search options may differ between villages; do not assume every location supports every lookup method. Where owner-name search is available, check spelling variations and confirm the result against the village and parcel details. Do not identify a property from a name match alone. Record the Khewat, Khatauni, Khasra, area, recorded shares, land classification, cultivator and remarks, and note the data or import date displayed by the portal. Compare those details with the seller’s registered deed and earlier title documents before relying on the entry.',
          hi: 'सिर्फ विक्रेता के नाम से शुरुआत न करें। जिला, तहसील/उप-तहसील, राजस्व गाँव, जहाँ दिखे वहाँ हदबस्त नंबर और संबंधित जमाबंदी वर्ष चुनें। प्रस्ताव से जुड़े सभी खेवट, खतौनी और खसरा नंबर लिखें। रसीद/संदर्भ नंबर और प्रदर्शित डेटा तिथि सुरक्षित रखें। नाम का मिलान केवल एक संकेत है—हिस्सा, क्षेत्रफल, भूमि वर्ग, टिप्पणियाँ, इंतकाल संदर्भ और पंजीकृत दस्तावेज़ों की कड़ी भी मिलाएँ।',
        },
        link: { href: 'https://himbhoomilmk.nic.in/viewlandrecords.aspx', label: { en: 'Open the official HimBhoomi record search', hi: 'आधिकारिक HimBhoomi रिकॉर्ड खोज खोलें' } },
      },
      {
        title: { en: 'Online viewing versus a legally valid copy', hi: 'ऑनलाइन दृश्य और कानूनी रूप से मान्य नकल में अंतर' },
        body: {
          en: 'A record displayed for a quick online lookup is useful for research, but do not assume every screen view or downloaded image is the same as a formally issued copy. Himachal Pradesh notified in the Gazette on 5 September 2025 that copies of updated Jamabandi obtained through the e-District Portal are legally valid for all intents and purposes. The notified service charge is ₹50 per application, with one Khata per application. Copies obtained directly through a Lok Mitra Kendra carry a notified service charge of ₹20 per page. Check the current portal or centre instructions before applying, keep the receipt and issued copy, and confirm that the copy covers the correct Khata, village and latest available record year.',
          hi: 'त्वरित ऑनलाइन खोज में दिखाई देने वाला रिकॉर्ड प्रारंभिक जाँच के लिए उपयोगी है, लेकिन हर स्क्रीन दृश्य या डाउनलोड की गई छवि को विधिवत जारी नकल न मानें। हिमाचल प्रदेश की 5 सितंबर 2025 की राजपत्र अधिसूचना के अनुसार e-District Portal से प्राप्त अद्यतन जमाबंदी की प्रतियाँ सभी प्रयोजनों के लिए कानूनी रूप से मान्य हैं। अधिसूचित सेवा शुल्क ₹50 प्रति आवेदन है और एक आवेदन एक खाता (Khata) तक सीमित है। लोकमित्र केंद्र से सीधे प्राप्त प्रति का अधिसूचित सेवा शुल्क ₹20 प्रति पृष्ठ है। आवेदन से पहले वर्तमान पोर्टल/केंद्र निर्देश देखें, रसीद और जारी प्रति सुरक्षित रखें तथा सही खाता, गाँव और उपलब्ध नवीनतम जमाबंदी वर्ष की पुष्टि करें।'
        },
        note: {
          en: 'For a transaction or proceeding, use the prescribed issue channel. A browser screenshot is not a substitute for an issued copy.',
          hi: 'लेन-देन या कार्यवाही के लिए निर्धारित माध्यम से जारी प्रति लें। ब्राउज़र स्क्रीनशॉट जारी नकल का विकल्प नहीं है।',
        },
        link: { href: 'https://rajpatrahimachal.nic.in/OPENFILE1.aspx?ID=124%2FGAZETTE%2F2025-09%2F09%2F2025+&etype=SPECIAL', label: { en: 'Read the 5 September 2025 Revenue Department Gazette notification', hi: '5 सितंबर 2025 की राजस्व विभाग राजपत्र अधिसूचना पढ़ें' } },
      },
      {
        title: { en: 'What BhuNaksha adds—and what it cannot prove', hi: 'BhuNaksha क्या जोड़ता है और क्या सिद्ध नहीं करता' },
        body: {
          en: 'BhuNaksha is the cadastral-map component associated with Himachal Pradesh land records. Where a village map has been digitised and made available, it can help locate a Khasra number, inspect neighbouring parcels and compare the mapped layout with the relevant Tatima or a site visit. The Revenue Department cautions that map copies are available only for areas where digitisation work has been completed. If the map is missing, incomplete, old or inconsistent with the ground situation, ask the revenue office about the applicable settlement/consolidation map, latest map, Tatima or formal demarcation (Nishandehi).',
          hi: 'BhuNaksha या डिजिटाइज़ प्लॉट नक्शा खसरा का स्थान, पड़ोसी भूखंड और ततीमा/मौके से मोटा मिलान समझने में मदद कर सकता है। राजस्व विभाग के अनुसार नक्शा वहीं उपलब्ध होता है जहाँ डिजिटलीकरण पूरा है। नक्शा न मिले या असंगत हो तो आधिकारिक ततीमा, निशानदेही या राजस्व कार्यालय से स्पष्टीकरण लें।',
        },
        note: {
          en: 'Treat the map as a location and boundary reference only. It does not independently establish ownership, possession, access rights or buildability.',
          hi: 'नक्शे को केवल स्थान और सीमा के संदर्भ के रूप में देखें। यह अपने आप स्वामित्व, कब्जा, रास्ते का अधिकार या निर्माण-योग्यता स्थापित नहीं करता।',
        },
        link: { href: '/en/map', label: { en: 'Explore the HimLand Check Khasra map view', hi: 'HimLand Check खसरा नक्शा देखें' } },
      },
      {
        title: { en: 'If a village, year or updated entry is missing', hi: 'गाँव, वर्ष या नई प्रविष्टि न मिले तो क्या करें' },
        body: {
          en: 'Do not treat an empty dropdown or an old online entry as proof that a parcel has no revenue record. Compare the location with an earlier Jamabandi, registered deed or revenue receipt: use the revenue-village name, tehsil/sub-tehsil and Hadbast number where shown, rather than relying only on a nearby town or postal address. Confirm the year actually offered by the portal. Public availability varies: some villages may be under settlement operations, digitisation may be incomplete, and the central service can display the last date and time data was imported from a tehsil computer centre. Save the receipt/reference number for an earlier request and note the displayed data/import date. If a later mutation or Jamabandi is missing, contact the concerned Patwari or Tehsil Revenue Office and ask which current record or order has been entered. If online viewing is unavailable, ask how to obtain the current issued copy through the prescribed e-District or Lok Mitra Kendra service. Keep the receipt and written response.',
          hi: 'ड्रॉपडाउन में गाँव न दिखना या ऑनलाइन पुरानी प्रविष्टि मिलना इस बात का प्रमाण नहीं है कि भूखंड का राजस्व रिकॉर्ड मौजूद नहीं है। पहले पुरानी जमाबंदी, पंजीकृत विलेख या राजस्व रसीद से स्थान मिलाएँ: केवल पास के कस्बे या डाक पते के बजाय राजस्व गाँव, तहसील/उप-तहसील और जहाँ दर्ज हो वहाँ हदबस्त नंबर देखें। सही गाँव और पोर्टल पर उपलब्ध वर्ष चुनें। सार्वजनिक उपलब्धता अलग-अलग हो सकती है: कुछ गाँव बंदोबस्त कार्य के अधीन हो सकते हैं, डिजिटलीकरण अधूरा हो सकता है और केंद्रीय सेवा तहसील कंप्यूटर केंद्र से डेटा आयात की अंतिम तिथि/समय दिखा सकती है। पुराने अनुरोध की रसीद/संदर्भ संख्या और प्रदर्शित डेटा/इम्पोर्ट तिथि सुरक्षित रखें। नई प्रविष्टि या इंतकाल न दिखे तो संबंधित पटवारी या तहसील राजस्व कार्यालय से पूछें कि नवीनतम जमाबंदी या आदेश दर्ज हुआ है या नहीं। ऑनलाइन दृश्य उपलब्ध न हो तो निर्धारित e-District या लोकमित्र केंद्र सेवा से वर्तमान जारी प्रति लेने की प्रक्रिया पूछें। आवेदन की रसीद और लिखित जवाब रखें।',
        },
        note: {
          en: 'A portal error or missing village option does not establish that ownership, mutation or title is absent. Confirm the current record with the revenue office.',
          hi: 'पोर्टल त्रुटि या गाँव का विकल्प न दिखना स्वामित्व, इंतकाल या टाइटल के अभाव का प्रमाण नहीं है। राजस्व कार्यालय से वर्तमान रिकॉर्ड की पुष्टि करें।',
        },
        link: { href: 'https://himachal.nic.in/revenue', label: { en: 'Check the Revenue Department land-record and digitisation information', hi: 'राजस्व विभाग की भूमि रिकॉर्ड और डिजिटलीकरण जानकारी देखें' } },
      },
      {
        title: { en: 'What HimLand Check adds', hi: 'HimLand Check क्या अतिरिक्त सहायता देता है' },
        body: {
          en: 'HimLand Check is an independent platform designed to make public land-record information easier to explore and understand. Use HimLand Check’s Jamabandi search to begin a record lookup workflow, its BhuNaksha map view to explore available Khasra map information on an OpenStreetMap base, and its Jamabandi checker to review an uploaded Jamabandi PDF and organise fields or possible issues for further verification. The tools serve different purposes: a search helps locate information, a map helps understand parcel geography, and an assessment helps prepare questions. None of them certifies a record, issues a government map, confirms title, guarantees that every entry is current or represents the Government of Himachal Pradesh. Always compare the result with current official documents.',
          hi: 'HimLand Check एक स्वतंत्र वेबसाइट है जो सार्वजनिक भूमि रिकॉर्ड जानकारी को एक ही वर्कफ़्लो में खोजने, पढ़ने और मिलाने में सहायता करती है। जमाबंदी चेकर PDF के फ़ील्ड और चेतावनी संकेत दिखा सकता है, नक्शा दृश्य OpenStreetMap आधार पर खसरा का स्थान समझने में मदद कर सकता है और रिपोर्ट खरीद-पूर्व प्रश्न व्यवस्थित करती है। ये प्रारंभिक और व्याख्यात्मक उपकरण हैं। ये रिकॉर्ड प्रमाणित, नक्शा जारी, स्वामित्व स्थापित या हिमाचल सरकार का प्रतिनिधित्व नहीं करते।',
        },
        link: { href: '/en/search', label: { en: 'Start with the HimLand Check land-record search', hi: 'HimLand Check भूमि रिकॉर्ड खोज शुरू करें' } },
      },
      {
        title: { en: 'A safer pre-purchase sequence', hi: 'खरीद से पहले सुरक्षित क्रम' },
        body: {
          en: 'Use the official portals for the source records, then use a guide or checker to organise your review. Compare the Jamabandi with the seller’s registered deed and chain deeds; compare Khasra, area and shares with the map or Tatima; inspect mutation, mortgage and land-use remarks; confirm Section 118 or other eligibility questions with the competent authority; and obtain current certified copies or professional advice before paying a token or signing. If any identity, area, access or ownership detail conflicts, pause the transaction until it is resolved in writing.',
          hi: 'मूल अभिलेख के लिए आधिकारिक पोर्टल उपयोग करें और फिर गाइड/चेकर से जाँच व्यवस्थित करें। जमाबंदी को विक्रेता के पंजीकृत विलेख और पिछली डीड से मिलाएँ; खसरा, क्षेत्रफल और हिस्से को नक्शे/ततीमा से मिलाएँ; इंतकाल, बंधक और भूमि-उपयोग टिप्पणियाँ पढ़ें; धारा 118 या अन्य पात्रता सक्षम प्राधिकरण से पक्की करें; और टोकन देने या हस्ताक्षर से पहले वर्तमान प्रमाणित प्रतियाँ/पेशेवर सलाह लें। कोई विरोध हो तो लिखित समाधान तक सौदा रोकें।',
        },
        list: {
          en: [
            'Official record: use eHimBhoomi or HimBhoomi for the available Jamabandi/RoR copy.',
            'Map check: use BhuNaksha where digitisation is available, then compare with Tatima or demarcation.',
            'Interpretation: use HimLand Check to organise fields, red flags and follow-up questions.',
            'Final verification: confirm certified documents and legal eligibility with the competent office or a qualified Himachal property lawyer.',
          ],
          hi: [
            'आधिकारिक रिकॉर्ड: उपलब्ध जमाबंदी/RoR प्रति के लिए eHimBhoomi या HimBhoomi उपयोग करें।',
            'नक्शा जाँच: डिजिटलीकरण उपलब्ध होने पर BhuNaksha देखें और ततीमा/निशानदेही से मिलाएँ।',
            'समझ: फ़ील्ड, चेतावनी और आगे के प्रश्न व्यवस्थित करने के लिए HimLand Check उपयोग करें।',
            'अंतिम सत्यापन: सक्षम कार्यालय या योग्य हिमाचली संपत्ति वकील से प्रमाणित दस्तावेज़ और कानूनी पात्रता जाँचें।',
          ],
        },
        link: { href: '/en/check', label: { en: 'Review a Jamabandi PDF with the HimLand Check assessment tool', hi: 'HimLand Check से जमाबंदी PDF का आकलन करें' } },
      },
      {
        title: { en: 'Frequently asked questions', hi: 'अक्सर पूछे जाने वाले प्रश्न' },
        body: { en: 'These answers describe a practical workflow, not a legal opinion.', hi: 'ये उत्तर व्यावहारिक वर्कफ़्लो बताते हैं, कानूनी राय नहीं।' },
        list: {
          en: [
            'Is HimLand Check the official eHimBhoomi portal? No. HimLand Check is independent; use the Government of Himachal Pradesh Revenue Department and its linked services for official records.',
            'Does BhuNaksha prove ownership? No. It is a map reference and must be read with the Jamabandi, title documents and, when needed, Tatima or demarcation.',
            'Can I rely on a downloaded Jamabandi PDF for a purchase? Use it for preliminary checking, then obtain the current certified copy and verify the document chain before committing money.',
            'Why is a Khasra map unavailable? The village or tehsil may not yet have completed map digitisation, or the service may not have that map stage available. Ask the revenue office about the official map or demarcation.',
            'Is an online Jamabandi the same as a legally valid issued copy? Not necessarily. The 5 September 2025 Gazette says updated Jamabandi copies obtained through the e-District Portal are legally valid for all purposes; the notified charge is ₹50 per application for one Khata. A copy obtained directly through a Lok Mitra Kendra carries a notified charge of ₹20 per page. Check current instructions and retain the issued copy and receipt.',
            'What should I do if the portal shows old data? Note the displayed import or data date and contact the concerned Patwari or Tehsil Revenue Office to confirm the latest entry and whether a mutation or other update has been incorporated.',
            'Can I search Jamabandi using an owner name? Search options vary by service and location. The mHimBhoomi mobile app describes lookup by Khewat, Khatauni, Khasra and, where these are not known, owner name. Confirm the returned village and parcel details before treating a result as the correct property.',
          ],
          hi: [
            'क्या HimLand Check आधिकारिक eHimBhoomi पोर्टल है? नहीं। HimLand Check स्वतंत्र वेबसाइट है; आधिकारिक रिकॉर्ड के लिए हिमाचल सरकार के राजस्व विभाग और उसके लिंक किए पोर्टल उपयोग करें।',
            'क्या BhuNaksha स्वामित्व सिद्ध करता है? नहीं। यह नक्शा संदर्भ है; इसे जमाबंदी, टाइटल दस्तावेज़ और जरूरत पर ततीमा/निशानदेही से मिलाएँ।',
            'क्या डाउनलोड की गई जमाबंदी PDF पर खरीद के लिए भरोसा कर सकते हैं? प्रारंभिक जाँच के लिए उपयोग करें, फिर वर्तमान प्रमाणित प्रति और दस्तावेज़ों की कड़ी सत्यापित करें।',
            'खसरा नक्शा उपलब्ध क्यों नहीं है? गाँव/तहसील का नक्शा डिजिटलीकरण पूरा न हुआ हो सकता है या उस चरण का नक्शा उपलब्ध न हो। राजस्व कार्यालय से आधिकारिक नक्शा/निशानदेही पूछें।',
            'क्या ऑनलाइन जमाबंदी कानूनी रूप से मान्य जारी प्रति के समान है? हर स्क्रीन दृश्य नहीं। 5 सितंबर 2025 के राजपत्र के अनुसार e-District Portal से प्राप्त अद्यतन जमाबंदी की प्रतियाँ सभी प्रयोजनों के लिए कानूनी रूप से मान्य हैं; शुल्क ₹50 प्रति आवेदन (एक खाता) है। लोकमित्र केंद्र से सीधे प्रति का अधिसूचित शुल्क ₹20 प्रति पृष्ठ है। वर्तमान निर्देश देखें और जारी प्रति व रसीद सुरक्षित रखें।',
            'यदि पोर्टल पर पुराना डेटा दिखे तो क्या करें? प्रदर्शित डेटा/इम्पोर्ट तिथि नोट करें और संबंधित पटवारी या तहसील राजस्व कार्यालय से नवीनतम प्रविष्टि तथा इंतकाल अपडेट की पुष्टि करें।',
            'क्या मालिक के नाम से जमाबंदी खोज सकते हैं? खोज विकल्प सेवा और स्थान के अनुसार बदलते हैं। mHimBhoomi ऐप Khewat, Khatauni, Khasra और इनके ज्ञात न होने पर मालिक के नाम से खोज की सुविधा बताता है। परिणाम को सही मानने से पहले गाँव और भूखंड विवरण मिलाएँ।',
          ],
        },
      },
    ],
    takeaway: {
      en: 'Use eHimBhoomi, HimBhoomi and BhuNaksha as the official starting points. Use HimLand Check to understand and organise the evidence, then finish with current certified records, document-chain review and competent professional or revenue-office verification.',
      hi: 'eHimBhoomi, HimBhoomi और BhuNaksha को आधिकारिक शुरुआत मानें। प्रमाण समझने और व्यवस्थित करने के लिए HimLand Check उपयोग करें, फिर वर्तमान प्रमाणित रिकॉर्ड, दस्तावेज़ों की कड़ी और सक्षम पेशेवर/राजस्व कार्यालय से अंतिम सत्यापन करें।',
    },
    relatedTools: [
      { href: '/search', label: { en: 'Search available Himachal Jamabandi records', hi: 'उपलब्ध हिमाचल जमाबंदी रिकॉर्ड खोजें' } },
      { href: '/map', label: { en: 'Explore the available BhuNaksha Khasra map', hi: 'उपलब्ध BhuNaksha खसरा नक्शा देखें' } },
      { href: '/check', label: { en: 'Review a Jamabandi PDF', hi: 'जमाबंदी PDF की समीक्षा करें' } },
    ],
    sources: [
        { label: 'Himachal Pradesh Revenue Department: land records, receipt lookup and digitisation status', url: 'https://himachal.nic.in/revenue' },
        { label: 'Himachal Pradesh Gazette, 5 September 2025: legal validity and service charges for Jamabandi copies', url: 'https://rajpatrahimachal.nic.in/OPENFILE1.aspx?ID=124%2FGAZETTE%2F2025-09%2F09%2F2025+&etype=SPECIAL' },
        { label: 'HimBhoomi public land records', url: 'https://himbhoomilmk.nic.in/viewlandrecords.aspx' }
      ],
  },
];

export function getBlogGuide(slug: string) {
  return BLOG_GUIDES.find((guide) => guide.slug === slug);
}