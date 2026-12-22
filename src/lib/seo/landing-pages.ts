export type LandingPage = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  lastUpdated?: string;
  statusNote?: string;
  statusRows?: { label: string; meaning: string }[];
  timeline?: string;
  troubleshooting?: { title: string; body: string }[];
  escalation?: string[];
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
  verificationDocuments?: { title: string; purpose: string }[];
  permissionChecks?: string[];
  redFlags?: { title: string; detail: string }[];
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
      { label: 'Check mutation application status', href: '/land-records/himachal-mutation-intkal-status' },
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
    title: 'Himachal Mutation Status: Check Intkal Online (2026)',
    description: 'Track a submitted Himachal mutation or intkal application through MEGH. Check request status, understand pending, in-progress or rejected cases, follow up on delays and verify the final order.',
    h1: 'Himachal Mutation Status: Check Intkal Online',
    lastUpdated: 'Last updated: 21 December 2026',
    answer: 'Use the official MEGH mutation service to track an already-submitted online request. In “Check Online Mutation Request”, enter the Request Number or Mobile Number and applicant name, complete the displayed verification and submit. Note the result and date checked. If the lookup fails, the status does not change, or the label does not explain the next step, contact the concerned Patwari / Kanungo or Tehsil Revenue Office with your acknowledgement. Ask specifically whether the request is awaiting entry, document scrutiny, field verification, notice, objection disposal, hearing or an order. A portal status is not itself the mutation order; after a decision, obtain the order and separately verify the resulting entry in the latest available Jamabandi.',
    audience: 'For applicants, heirs and parties to a land transaction who already have a mutation request and need to track it or resolve a delay.',
    localGuide: {
      title: 'Keep these details ready before checking',
      body: 'The MEGH lookup asks for a Request Number or Mobile Number and the applicant name. Keep the acknowledgement / receipt and registered mobile number ready for the lookup. For an office follow-up, also note the district, tehsil, revenue village, khasra and khata / khewat details, date of submission, mutation number if allotted, and the deed or inheritance reference. Carry copies of any notice, objection, hearing intimation or earlier order you have received; do not send original documents unless the office specifically requires them.',
      checks: ['Application or receipt / request number', 'Applicant name and registered mobile number', 'District, tehsil and revenue village', 'Khasra plus Khewat / Khatauni details', 'Mutation number, if already allotted', 'Registered deed, inheritance, gift or partition reference'],
    },
    steps: ['Open the official MEGH Online Mutation Request service using the status-lookup link on this page.', 'Find the “Check Online Mutation Request” section; do not start a new mutation application merely to track an existing one.', 'Enter the Request Number or Mobile Number and the applicant name exactly as used in the application.', 'Complete the displayed verification and submit the lookup. Save or note the result, request number and date checked for later follow-up.', 'If the lookup returns no result, recheck the number, name and mobile details against the acknowledgement. If it still fails, ask the Tehsil office to trace the request from the receipt.', 'If a hearing or field visit is awaited, check the published Tehsildar field-visit schedule for your Patwar Circle and confirm the date with the local office.', 'If the status remains unclear, ask the Patwari / Kanungo or Tehsil Revenue Office to identify the exact pending action, responsible office and next expected step.'],
    checks: ['Request number, applicant name and mobile details match the acknowledgement', 'Date of submission and latest date on which the status was checked', 'District, tehsil and revenue village identify the correct estate', 'Mutation number, notice number, hearing date or order date, where allotted', 'Any document deficiency, objection, field visit or hearing still outstanding', 'Written decision / order obtained and its directions understood', 'Final order and latest Jamabandi entry agree'],
    statusNote: 'MEGH’s public district-wise dashboard groups requests as Pending, Pending (>30 days), InProgress, Rejected, Accepted and Decided. These are dashboard categories; the individual request lookup may use different wording. The explanations below are practical reading guidance, not official definitions. Objections and hearings are procedural events and may not appear as separate dashboard categories.',
    statusRows: [
      { label: 'Pending', meaning: 'The request has not reached a recorded completed outcome in the dashboard. Ask the Patwari / Tehsil office which action is awaited and whether a notice, verification or hearing is due.' },
      { label: 'Pending (>30 days)', meaning: 'The dashboard separately counts requests pending for more than 30 days. This is an escalation signal, not proof of rejection or a statutory deadline. Follow up with the concerned Patwari / Kanungo and Tehsil office using your request number.' },
      { label: 'InProgress', meaning: 'The request is recorded as being processed. Confirm which officer or procedural step currently has the file and whether you need to provide anything further.' },
      { label: 'Rejected', meaning: 'The request is recorded as rejected. Obtain the written order and reason; ask the competent Revenue Officer about correction, review or appeal options and applicable time limits.' },
      { label: 'Accepted', meaning: 'The dashboard counts this as an accepted request. Do not treat this label alone as proof that the mutation order is attested or the Jamabandi has been updated; confirm the order and record entry.' },
      { label: 'Decided', meaning: 'The dashboard records the request as decided. Obtain or inspect the actual order to understand the decision and any conditions, then verify the resulting revenue entry separately.' },
    ],
    timeline: 'Use the Pending (>30 days) dashboard category as a prompt to follow up, not as a statutory end-to-end disposal deadline or proof of rejection. First check whether a Tehsildar field visit is scheduled for your Patwar Circle. Then contact the Patwari / Kanungo or Tehsil Revenue Office with the request number and ask: (1) has the application been entered in the mutation register, (2) is any notice or service pending, (3) has an objection been received, (4) is a field visit or hearing scheduled, and (5) which officer must pass the next order? Note the officer / office contacted, date and response. If a date is given, follow up against that date. For the legal process and rules governing mutation stages, use the separate mutation guide.',
    troubleshooting: [
      { title: 'Application has been pending for a long time', body: 'Check the dashboard category and the Tehsildar field-visit schedule for your Patwar Circle. Give the Patwari / Kanungo your request number and submission date; ask whether the request is entered in the mutation register and whether verification, notice, service, hearing or an order is outstanding. Record the office contacted and the response. Pending for more than 30 days is a follow-up signal, not automatic rejection.' },
      { title: 'An objection has been filed or a hearing is pending', body: 'Ask for the objection or notice details, the issue raised, the hearing date and the documents the office expects. Submit a clear written response with supporting records and retain an acknowledged copy. Attend on the notified date; if you cannot attend, contact the issuing office promptly to ask about the permitted procedure. Do not assume an objection has been resolved until the order records the decision.' },
      { title: 'Mutation is attested but Jamabandi is unchanged', body: 'Keep the attestation / order number and date. Ask the Tehsil office whether the order has been carried into the computerised record, whether any data-entry or approval step remains, and which Jamabandi period will show the change. Recheck the latest available record after the office confirms the update. If the order and entry differ, request correction through the competent office rather than relying on the dashboard label.' },
      { title: 'Application was rejected', body: 'Obtain the complete written order, not only a verbal explanation or dashboard label. Identify the stated reason, date of order and authority that passed it. Ask that authority about any correction, review or appeal remedy and the applicable limitation period; these depend on the order and governing law. Keep proof of the date on which the order was received.' },
      { title: 'The old owner’s name still appears', body: 'Check the Jamabandi year and whether it predates the mutation order. Ask the Tehsil office whether the order has been posted to the relevant record and obtain the mutation number / order reference. A name in an older Jamabandi does not by itself prove that the application is pending or rejected.' },
    ],
    escalation: ['Patwari or Kanungo — ask about the mutation-register entry, local verification, notice / service and field-visit status.', 'Tehsildar / Tehsil Revenue Office — ask about the hearing, objection record, order, attestation and record-update stage.', 'Sub-Divisional Magistrate — approach only through the supervisory or appellate route applicable to the specific order.', 'Deputy Commissioner / District Revenue Officer — use the appropriate district-level administrative channel if the matter remains unresolved; keep copies of earlier applications and replies.'],
    cta: { label: 'Check Jamabandi after mutation', href: '/land-records/himachal-jamabandi-checker-online' },
    related: [
      { label: 'Complete Himachal land mutation guide', href: '/blog/himachal-land-mutation-intkal-guide' },
      { label: 'Check Jamabandi online', href: '/land-records/himachal-jamabandi-checker-online' },
      { label: 'Open BhuNaksha khasra map', href: '/land-records/himachal-bhunaksha-khasra-map' },
      { label: 'Review a Jamabandi PDF', href: '/check' },
    ],
    faq: [
      { question: 'How can I check my intkal status in Himachal?', answer: 'Open the official MEGH Online Mutation Request service. Under “Check Online Mutation Request”, enter the Request Number or Mobile Number, applicant name and the displayed verification. If the result is unclear, confirm the stage with the concerned revenue office.' },
      { question: 'Can I check mutation status by mobile number?', answer: 'Yes. The official lookup accepts a Request Number or Mobile Number, along with the applicant name and the displayed verification. Use the mobile number associated with the submitted request; if the lookup does not find it, compare the acknowledgement details and ask the Tehsil office to trace the application.' },
      { question: 'What does pending mutation status mean?', answer: 'Pending means the dashboard has not recorded a completed outcome for the request. It does not identify the exact reason. Ask whether register entry, document scrutiny, field verification, notice / service, objection disposal, hearing or the officer’s order is outstanding.' },
      { question: 'How long does mutation take in Himachal?', answer: 'There is no safe universal completion promise to infer from the dashboard. Time can depend on the type of mutation, notice and service, field verification, objections, hearing and the order. Use Pending (>30 days) as a reason to ask for the present stage, not as a statutory deadline or automatic rejection.' },
      { question: 'What happens if mutation is rejected?', answer: 'Obtain the written order, its date and the reason. Ask the issuing Revenue Officer which correction, review or appeal route applies and what limitation period governs it. If the decision affects disputed rights, seek advice from a qualified property lawyer promptly.' },
      { question: 'Is mutation mandatory after registration?', answer: 'Registration and mutation are separate. A registered instrument may be reported through the prescribed revenue process, but do not assume the Jamabandi has updated until the mutation is completed and the record is checked.' },
      { question: 'Can I sell land if mutation is pending?', answer: 'Do not decide from the status label alone. The seller’s legal rights, underlying deed, restrictions, disputes and current revenue record all matter. Obtain the order and professional advice before proceeding.' },
      { question: 'Where can I get a copy of the mutation order?', answer: 'Ask the concerned Tehsil Revenue Office or the office that processed the mutation for a copy / authenticated copy of the order. Give the request number, mutation number (if allotted), applicant name and village, and note the date you made the request.' },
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
    title: 'Section 118 Land Purchase Check in Himachal Pradesh | HimLand Check',
    description: 'Check whether a proposed Himachal land purchase needs Section 118 permission, and verify whether an existing order matches the buyer, parcel and proposed transaction.',
    h1: 'Section 118 Check Before Buying Land in Himachal Pradesh',
    answer: 'This is a transaction check for a buyer who has identified a particular parcel. Start with the buyer’s legal position, then establish whether permission or a specific statutory exception is relied on. If an order already exists, compare it with the exact buyer, seller, land and proposed use. The aim is to identify unanswered questions before an advance or binding agreement—not to decide eligibility or certify a purchase.',
    audience: 'For a prospective purchaser, seller or adviser checking the Section 118 position of one identified land transaction before money or binding documents change hands.',
    localGuide: {
      title: 'The transaction must match the permission—not just the village name',
      body: 'An existing order should be checked as a complete instrument against the proposed transfer. A matching village alone is not enough: the named parties, Khasra particulars, area, approved purpose, conditions and time-related requirements may all matter. Obtain confirmation from the issuing or competent authority where the order’s present effect is unclear. If an exception is claimed, identify the exact statutory basis and confirm that it covers this buyer and transaction.',
      checks: ['Purchaser and transferor are correctly identified', 'Khasra particulars and approved area correspond to the parcel offered', 'The proposed transfer and intended use fit the order’s stated purpose', 'Conditions, validity and any later modification or extension are checked'],
    },
    steps: [
      'Classify the buyer’s position: establish whether the purchaser is relying on agriculturist status, a particular statutory exception or a permission route. Do not decide this from a broker’s description alone.',
      'Write down the transaction identity: purchaser, transferor, revenue village, complete Khasra numbers and area, proposed consideration and intended use. Keep the proposed agreement or draft deed available for comparison.',
      'Ask what legal route is being relied on. If permission is required, obtain the complete order; if an exception is claimed, obtain the precise statutory provision and supporting documents.',
      'Match the order or exception evidence to this exact transaction. Resolve differences in parties, parcel, area, purpose, conditions or time limits with the competent authority before treating the route as available.',
      'Have a Himachal property advocate review the record and written authority response before paying a non-refundable advance, taking possession or signing binding papers.',
    ],
    checks: [
      'The buyer’s stated legal route is identified and supported by documents',
      'Any permission order is complete and independently verifiable',
      'Purchaser, transferor, revenue village, Khasra numbers and area match',
      'Approved purpose and proposed transaction are consistent',
      'Conditions, utilisation requirements, extensions and current status are addressed',
      'Any unresolved point has a written response from the competent authority',
    ],
    verificationDocuments: [
      { title: 'Buyer-status evidence', purpose: 'Collect the documents being relied on to establish agriculturist status or a claimed statutory exception. The relevant evidence depends on the legal route; do not treat a general declaration or broker’s statement as proof.' },
      { title: 'Complete Section 118 permission order', purpose: 'Where permission is the route relied on, obtain every page, annexure and schedule. Record the order number, date, issuing authority, named parties, approved land, purpose and conditions.' },
      { title: 'Land schedule and current parcel identifiers', purpose: 'Keep the order’s land schedule alongside the latest relevant Jamabandi and Tatima / cadastral particulars. Note old and current Khasra references and obtain official clarification where they do not correspond.' },
      { title: 'Conditions, utilisation and extension record', purpose: 'Collect documents relevant to compliance with the order, including any utilisation evidence, extension or modification. Ask the competent authority what remains outstanding; do not infer compliance from possession or registration.' },
      { title: 'Proposed agreement or draft sale deed', purpose: 'Compare the proposed purchaser, transferor, land, area and stated purpose with the permission or exception relied upon. A draft helps expose a mismatch before execution; it does not itself establish legality.' },
    ],
    permissionChecks: [
      'Parties: does the order identify the purchaser and transferor relevant to the proposed transfer, and has the authority confirmed whether it can be relied on now?',
      'Parcel: do the revenue village, Khasra numbers, sub-divisions and approved area correspond to the land in the current record and draft deed?',
      'Purpose: does the proposed transaction and intended use remain within the purpose stated in the order?',
      'Conditions: are all conditions, utilisation obligations, time limits and required follow-up documents understood and evidenced?',
      'Current effect: are later amendments, extensions, cancellation, compliance or other authority directions checked directly with the competent office?',
    ],
    redFlags: [
      { title: 'Only an application receipt or verbal promise is shown', detail: 'A pending application, broker message or seller assurance is not the issued permission order. Ask for the complete written decision and verify it with the competent authority.' },
      { title: 'The named purchaser or transferor is different', detail: 'Do not assume an order issued in another person’s name can support this transfer. Obtain a written authority view on the exact proposed parties.' },
      { title: 'The land schedule does not match the parcel offered', detail: 'Differences in village, Khasra, subdivision or area need formal reconciliation. Do not bridge a material mismatch using an informal map or verbal explanation.' },
      { title: 'The proposed purpose has changed', detail: 'An order for a stated purpose should not be treated as blanket approval for a different use or transaction. Check the order and seek written clarification.' },
      { title: 'Conditions or time requirements are unexplained', detail: 'Ask for evidence of compliance and any applicable extension or modification. Registration or possession alone does not establish that every permission condition was met.' },
      { title: 'An exception is asserted without identifying its legal basis', detail: 'Ask for the exact provision and documents supporting its application to this purchaser and transaction. Have the position independently reviewed before committing funds.' },
    ],
    cta: { label: 'Check the plot record', href: '/verify' },
    related: [
      { label: 'Section 118 law, exceptions and application process', href: '/blog/section-118-permission-himachal-land-buyers' },
      { label: 'Review the Jamabandi PDF', href: '/check' },
      { label: 'Locate the parcel on BhuNaksha', href: '/map' },
      { label: 'General land-purchase document checklist', href: '/blog/7-documents-before-buying-land' },
    ],
    faq: [
      { question: 'What should I establish first before a Section 118 land purchase?', answer: 'Identify the purchaser’s legal route: the status or exception being relied on, or the need for permission. Then match the supporting evidence or complete order to the proposed parties, parcel and transaction. The detailed legal definitions and procedure are covered in the separate Section 118 guide.' },
      { question: 'Can I use an old Section 118 permission order for a new buyer?', answer: 'Do not assume that an earlier order automatically covers a different purchaser or transfer. Obtain the complete order and ask the issuing or competent authority whether it can be relied on for the exact proposed transaction.' },
      { question: 'How do I check whether the permission covers the Khasra being sold?', answer: 'Compare the order’s land schedule with the current revenue-village and Khasra particulars, including subdivisions and area. If identifiers have changed or differ, obtain written reconciliation from the competent authority.' },
      { question: 'What if the proposed sale deed has a different area or purpose?', answer: 'Pause execution and list the differences between the order and draft deed. Ask the competent authority whether a correction, clarification or further approval is required; do not assume the difference is immaterial.' },
      { question: 'Does registration or possession prove Section 118 compliance?', answer: 'No. Registration or possession does not by itself establish that the applicable statutory requirements and permission conditions were satisfied. Verify the legal route and order status independently.' },
      { question: 'Should I pay an advance while the permission position is unclear?', answer: 'Avoid a non-refundable payment or binding commitment while a material eligibility, permission or condition question remains unresolved. Have the documents reviewed and obtain authority-level clarification where required; ask a lawyer about appropriate contractual safeguards.' },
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
      { label: 'इंतकाल आवेदन की स्थिति देखें', href: '/land-records/himachal-mutation-intkal-status' },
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
    title: 'हिमाचल इंतकाल स्टेटस: ऑनलाइन स्थिति जाँचें (2026) | HimLand Check',
    description: 'MEGH पर हिमाचल इंतकाल आवेदन ट्रैक करें। आवेदन की स्थिति, लंबित या अस्वीकृत मामलों, देरी के कारण और अगली कार्रवाई समझें।',
    h1: 'हिमाचल इंतकाल स्टेटस: ऑनलाइन स्थिति जाँचें',
    lastUpdated: 'अंतिम अपडेट: 21 दिसंबर 2026',
    answer: 'पहले से जमा ऑनलाइन आवेदन ट्रैक करने के लिए आधिकारिक MEGH इंतकाल सेवा खोलें। “Check Online Mutation Request” में Request Number या Mobile Number और आवेदक का नाम भरें, स्क्रीन पर दिया verification पूरा करें और खोजें। परिणाम तथा जाँच की तारीख नोट करें। lookup न चले, स्थिति न बदले या अगला चरण स्पष्ट न हो तो पावती के साथ संबंधित पटवारी / कानूनगो या तहसील राजस्व कार्यालय से संपर्क करें। विशेष रूप से पूछें कि आवेदन इंतकाल रजिस्टर में दर्ज होने, दस्तावेज़ जाँच, मौके की तस्दीक, नोटिस, आपत्ति के निपटारे, सुनवाई या आदेश में से किस चरण पर है। पोर्टल की स्थिति स्वयं अंतिम इंतकाल आदेश नहीं है; निर्णय के बाद आदेश लें और नवीनतम उपलब्ध जमाबंदी में प्रविष्टि अलग से जाँचें।',
    audience: 'उन आवेदकों, वारिसों और लेन-देन के पक्षकारों के लिए जिनका इंतकाल आवेदन पहले से जमा है और जिन्हें उसकी स्थिति या देरी का कारण जानना है।',
    localGuide: {
      title: 'स्थिति देखने से पहले ये विवरण तैयार रखें',
      body: 'MEGH lookup में Request Number या Mobile Number और आवेदक का नाम माँगा जाता है। lookup के लिए पावती / रसीद और पंजीकृत मोबाइल नंबर तैयार रखें। कार्यालय में follow-up के लिए जिला, तहसील, राजस्व गाँव, खसरा और खाता / खेवट विवरण, आवेदन की तारीख, आवंटित इंतकाल नंबर तथा deed या विरासत का संदर्भ भी लिख लें। मिले हुए नोटिस, आपत्ति, सुनवाई सूचना या पुराने आदेश की प्रतियाँ साथ रखें; मूल दस्तावेज़ तभी दें जब कार्यालय विशेष रूप से माँगे।',
      checks: ['आवेदन या रसीद / अनुरोध नंबर', 'आवेदक का नाम और पंजीकृत मोबाइल नंबर', 'जिला, तहसील और राजस्व गाँव', 'खसरा तथा खेवट / खतौनी विवरण', 'आवंटित इंतकाल नंबर, यदि उपलब्ध हो', 'पंजीकृत विलेख, विरासत, दान या बँटवारे का संदर्भ'],
    },
    steps: ['आधिकारिक MEGH Online Mutation Request सेवा खोलें।', '“Check Online Mutation Request” अनुभाग चुनें; केवल पुराने आवेदन की स्थिति देखने के लिए नया mutation application शुरू न करें।', 'आवेदन में दर्ज Request Number या Mobile Number और आवेदक का नाम भरें।', 'स्क्रीन पर दिया verification पूरा करके खोजें। बाद में follow-up के लिए परिणाम, अनुरोध नंबर और जाँच की तारीख नोट करें।', 'परिणाम न मिले तो पावती से नंबर, नाम और मोबाइल विवरण दोबारा मिलाएँ। फिर भी lookup न चले तो तहसील कार्यालय से रसीद के आधार पर आवेदन खोजने को कहें।', 'सुनवाई या मौके की जाँच बाकी हो तो अपने पटवार सर्कल के लिए प्रकाशित तहसीलदार फील्ड-विजिट कार्यक्रम देखें और स्थानीय कार्यालय से तारीख की पुष्टि करें।', 'स्थिति स्पष्ट न हो तो पटवारी / कानूनगो या तहसील राजस्व कार्यालय से पूछें कि कौन-सी कार्रवाई बाकी है, अगला कदम किस कार्यालय को करना है और कब तक अपेक्षित है।'],
    checks: ['अनुरोध नंबर, आवेदक का नाम और मोबाइल विवरण पावती से मेल खाते हैं', 'आवेदन जमा करने की तारीख और स्थिति जाँचने की नवीनतम तारीख', 'जिला, तहसील और राजस्व गाँव सही हैं', 'आवंटित इंतकाल नंबर, नोटिस नंबर, सुनवाई या आदेश की तारीख', 'दस्तावेज़ की कमी, आपत्ति, मौके की जाँच या सुनवाई लंबित तो नहीं', 'लिखित निर्णय / आदेश प्राप्त है और उसके निर्देश स्पष्ट हैं', 'अंतिम आदेश और नवीनतम जमाबंदी की प्रविष्टि आपस में मेल खाते हैं'],
    statusNote: 'MEGH के सार्वजनिक जिला-वार डैशबोर्ड में अनुरोध Pending, Pending (>30 days), InProgress, Rejected, Accepted और Decided श्रेणियों में गिने जाते हैं। ये डैशबोर्ड की श्रेणियाँ हैं; व्यक्तिगत आवेदन की lookup में अलग शब्द हो सकते हैं। नीचे दिए अर्थ व्यावहारिक मार्गदर्शन हैं, आधिकारिक परिभाषाएँ नहीं। आपत्ति और सुनवाई प्रक्रिया के चरण हैं; वे डैशबोर्ड में अलग श्रेणी के रूप में न दिखें।',
    statusRows: [
      { label: 'Pending', meaning: 'डैशबोर्ड में अनुरोध का पूरा हुआ परिणाम दर्ज नहीं है। पटवारी / तहसील कार्यालय से पूछें कि कौन-सी कार्रवाई बाकी है और नोटिस, सत्यापन या सुनवाई की प्रतीक्षा तो नहीं।' },
      { label: 'Pending (>30 days)', meaning: 'डैशबोर्ड 30 दिन से अधिक लंबित अनुरोधों को अलग गिनता है। यह अनुवर्ती कार्रवाई का संकेत है, अस्वीकृति या वैधानिक समय-सीमा का प्रमाण नहीं। अनुरोध नंबर के साथ संबंधित पटवारी / कानूनगो और तहसील कार्यालय से संपर्क करें।' },
      { label: 'InProgress', meaning: 'अनुरोध प्रक्रिया में दर्ज है। पता करें कि फाइल किस अधिकारी या चरण में है और आपकी ओर से कोई दस्तावेज़ या कार्रवाई बाकी है या नहीं।' },
      { label: 'Rejected', meaning: 'अनुरोध अस्वीकृत दर्ज है। लिखित आदेश और कारण लें; सुधार, पुनर्विचार या अपील के विकल्प और लागू समय-सीमा सक्षम राजस्व अधिकारी से पूछें।' },
      { label: 'Accepted', meaning: 'डैशबोर्ड अनुरोध को स्वीकृत श्रेणी में गिनता है। केवल इस शब्द को इंतकाल आदेश के प्रमाणित होने या जमाबंदी अपडेट होने का प्रमाण न मानें; आदेश और रिकॉर्ड प्रविष्टि की पुष्टि करें।' },
      { label: 'Decided', meaning: 'डैशबोर्ड में अनुरोध पर निर्णय दर्ज है। वास्तविक आदेश प्राप्त करें या देखें ताकि निर्णय और शर्तें स्पष्ट हों; इसके बाद राजस्व रिकॉर्ड की प्रविष्टि अलग से जाँचें।' },
    ],
    timeline: 'Pending (>30 days) dashboard श्रेणी को follow-up का संकेत मानें, पूरी प्रक्रिया की वैधानिक समय-सीमा या अस्वीकृति का प्रमाण नहीं। पहले अपने पटवार सर्कल के लिए तहसीलदार का फील्ड-विजिट कार्यक्रम देखें। फिर अनुरोध नंबर के साथ पटवारी / कानूनगो या तहसील राजस्व कार्यालय से पूछें: (1) क्या आवेदन इंतकाल रजिस्टर में दर्ज है, (2) क्या नोटिस या उसकी तामील बाकी है, (3) क्या आपत्ति आई है, (4) क्या मौके की जाँच या सुनवाई तय है, और (5) अगला आदेश किस अधिकारी को देना है? संपर्क किए गए कार्यालय, तारीख और जवाब नोट करें। यदि कोई तारीख दी जाए तो उसी के अनुसार follow-up करें। इंतकाल के मूल नियमों और चरणों की प्रक्रिया के लिए अलग पूरी मार्गदर्शिका देखें।',
    troubleshooting: [
      { title: 'आवेदन लंबे समय से लंबित है', body: 'अपने पटवार सर्कल का तहसीलदार field-visit schedule देखें। पटवारी / कानूनगो को अनुरोध नंबर और आवेदन की तारीख देकर पूछें कि आवेदन इंतकाल रजिस्टर में दर्ज है या नहीं और सत्यापन, नोटिस, तामील, सुनवाई या आदेश में से क्या बाकी है। संपर्क और जवाब की तारीख नोट करें। 30 दिन से अधिक लंबित होना follow-up का संकेत है, अपने आप अस्वीकृति नहीं।' },
      { title: 'आपत्ति दर्ज हुई है या सुनवाई लंबित है', body: 'आपत्ति / नोटिस का विवरण, उठाया गया मुद्दा, सुनवाई की तारीख और कार्यालय द्वारा अपेक्षित दस्तावेज़ पूछें। सहायक रिकॉर्ड के साथ स्पष्ट लिखित जवाब दें और प्राप्ति वाली प्रति रखें। निर्धारित तारीख पर उपस्थित हों; उपस्थित न हो पाने की स्थिति में समय रहते जारी करने वाले कार्यालय से अनुमत प्रक्रिया पूछें। आदेश में निर्णय दर्ज होने तक आपत्ति का निपटारा मानकर न चलें।' },
      { title: 'इंतकाल प्रमाणित है, जमाबंदी नहीं बदली', body: 'आदेश नंबर और तारीख रखें। तहसील से पूछें कि आदेश कंप्यूटरीकृत रिकॉर्ड में दर्ज करने के लिए भेजा गया है या नहीं, कोई data-entry या approval बाकी है या नहीं और बदलाव किस जमाबंदी अवधि में दिखेगा। कार्यालय की पुष्टि के बाद नवीनतम रिकॉर्ड दोबारा जाँचें। आदेश और प्रविष्टि में अंतर हो तो dashboard label पर निर्भर रहने के बजाय सक्षम कार्यालय से सुधार की प्रक्रिया पूछें।' },
      { title: 'आवेदन अस्वीकृत हुआ', body: 'केवल मौखिक जवाब या dashboard label पर निर्भर न रहें; पूरा लिखित आदेश, तारीख और आदेश देने वाले अधिकारी का विवरण लें। कारण पहचानें और उसी अधिकारी से पूछें कि सुधार, पुनर्विचार या अपील में से कौन-सा उपाय लागू है तथा उसकी समय-सीमा क्या है। आदेश मिलने की तारीख का प्रमाण रखें।' },
      { title: 'पुराने मालिक का नाम अभी भी दिखता है', body: 'जमाबंदी का वर्ष देखें; संभव है कि वह इंतकाल आदेश से पहले का हो। तहसील से पूछें कि आदेश संबंधित रिकॉर्ड में दर्ज हुआ है या नहीं और इंतकाल नंबर / आदेश संदर्भ लें। पुरानी जमाबंदी में नाम दिखना अकेले यह साबित नहीं करता कि आवेदन लंबित या अस्वीकृत है।' },
    ],
    escalation: ['पटवारी या कानूनगो — इंतकाल रजिस्टर प्रविष्टि, स्थानीय सत्यापन, नोटिस / तामील और field-visit की स्थिति पूछें।', 'तहसीलदार / तहसील राजस्व कार्यालय — सुनवाई, आपत्ति रिकॉर्ड, आदेश, प्रमाणन और रिकॉर्ड अपडेट की स्थिति पूछें।', 'उप-मंडलाधिकारी (नागरिक) — केवल संबंधित आदेश पर लागू पर्यवेक्षण या अपील प्रक्रिया के अनुसार संपर्क करें।', 'उपायुक्त / जिला राजस्व अधिकारी — मामला अनसुलझा रहने पर उचित जिला-स्तरीय प्रशासनिक माध्यम अपनाएँ; पहले के आवेदन और जवाब की प्रतियाँ रखें।'],
    cta: { label: 'इंतकाल के बाद जमाबंदी जाँचें', href: '/land-records/himachal-jamabandi-checker-online' },
    related: [
      { label: 'हिमाचल भूमि इंतकाल की पूरी मार्गदर्शिका', href: '/blog/himachal-land-mutation-intkal-guide' },
      { label: 'जमाबंदी ऑनलाइन जाँचें', href: '/land-records/himachal-jamabandi-checker-online' },
      { label: 'भू-नक्शा खसरा मैप खोलें', href: '/land-records/himachal-bhunaksha-khasra-map' },
      { label: 'जमाबंदी PDF की समीक्षा करें', href: '/check' },
    ],
    faq: [
      { question: 'हिमाचल में इंतकाल स्टेटस कैसे देखें?', answer: 'आधिकारिक MEGH Online Mutation Request सेवा खोलें। “Check Online Mutation Request” में Request Number या Mobile Number, आवेदक का नाम और स्क्रीन पर दिया verification भरें। परिणाम स्पष्ट न हो तो संबंधित राजस्व कार्यालय से चरण की पुष्टि करें।' },
      { question: 'क्या मोबाइल नंबर से इंतकाल की स्थिति देख सकते हैं?', answer: 'हाँ। आधिकारिक lookup में Request Number या Mobile Number के साथ आवेदक का नाम और स्क्रीन पर दिया verification भरना होता है। उसी आवेदन से जुड़ा मोबाइल नंबर इस्तेमाल करें; परिणाम न मिले तो पावती से विवरण मिलाकर तहसील कार्यालय से आवेदन trace करने को कहें।' },
      { question: 'लंबित इंतकाल स्थिति का क्या अर्थ है?', answer: 'डैशबोर्ड में आवेदन का पूरा हुआ परिणाम दर्ज नहीं है; इससे लंबित रहने का सटीक कारण पता नहीं चलता। पूछें कि रजिस्टर प्रविष्टि, दस्तावेज़ जाँच, मौके की तस्दीक, नोटिस / तामील, आपत्ति निपटारा, सुनवाई या अधिकारी का आदेश किस चरण पर है।' },
      { question: 'हिमाचल में इंतकाल पूरा होने में कितना समय लगता है?', answer: 'डैशबोर्ड से पूरी प्रक्रिया के लिए कोई एक निश्चित completion date मानना सुरक्षित नहीं है। समय इंतकाल के प्रकार, नोटिस और तामील, मौके की जाँच, आपत्ति, सुनवाई और आदेश पर निर्भर कर सकता है। Pending (>30 days) को वर्तमान चरण पूछने का कारण मानें, वैधानिक समय-सीमा या अपने आप अस्वीकृति नहीं।' },
      { question: 'इंतकाल अस्वीकार हो जाए तो क्या करें?', answer: 'लिखित आदेश, तारीख और कारण प्राप्त करें। आदेश जारी करने वाले राजस्व अधिकारी से पूछें कि सुधार, पुनर्विचार या अपील में से कौन-सा उपाय लागू है और उसकी limitation period क्या है। निर्णय से अधिकारों का विवाद हो तो तुरंत योग्य संपत्ति अधिवक्ता से सलाह लें।' },
      { question: 'क्या रजिस्ट्री के बाद इंतकाल जरूरी है?', answer: 'रजिस्ट्री और इंतकाल अलग प्रक्रियाएँ हैं। पंजीकृत दस्तावेज़ निर्धारित राजस्व प्रक्रिया में भेजा जा सकता है, लेकिन इंतकाल पूरा होने और जमाबंदी जाँचने से पहले रिकॉर्ड अद्यतन मानकर न चलें।' },
      { question: 'क्या इंतकाल लंबित होने पर जमीन बेच सकते हैं?', answer: 'केवल स्थिति के शब्दों से निर्णय न लें। विक्रेता के कानूनी अधिकार, मूल विलेख, प्रतिबंध, विवाद और वर्तमान राजस्व रिकॉर्ड सभी महत्वपूर्ण हैं। आगे बढ़ने से पहले आदेश और कानूनी सलाह लें।' },
      { question: 'इंतकाल आदेश की प्रति कहाँ मिलेगी?', answer: 'संबंधित तहसील राजस्व कार्यालय या जिस कार्यालय ने इंतकाल संसाधित किया, वहाँ से आदेश / प्रमाणित प्रति माँगें। अनुरोध नंबर, आवंटित इंतकाल नंबर, आवेदक का नाम और गाँव दें तथा अनुरोध करने की तारीख नोट करें।' },
    ],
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
    title: 'हिमाचल में धारा 118 भूमि खरीद जाँच | HimLand Check',
    description: 'हिमाचल में प्रस्तावित जमीन खरीद के लिए जाँचें कि धारा 118 अनुमति चाहिए या नहीं और मौजूदा आदेश खरीदार, प्लॉट तथा प्रस्तावित सौदे से मेल खाता है या नहीं।',
    h1: 'हिमाचल में जमीन खरीदने से पहले धारा 118 जाँच',
    answer: 'यह उस खरीदार के लिए सौदा-विशेष जाँच है जिसने कोई खास प्लॉट पहचान लिया है। पहले खरीदार की कानूनी स्थिति समझें, फिर तय करें कि अनुमति या किसी विशिष्ट वैधानिक अपवाद पर भरोसा किया जा रहा है। यदि आदेश पहले से है, तो उसे उसी खरीदार, विक्रेता, जमीन और प्रस्तावित उपयोग से मिलाएँ। इसका उद्देश्य अग्रिम राशि या बाध्यकारी समझौते से पहले अनसुलझे प्रश्न पहचानना है; यह पात्रता तय या खरीद प्रमाणित नहीं करता।',
    audience: 'उस संभावित खरीदार, विक्रेता या सलाहकार के लिए जो पैसा देने या बाध्यकारी दस्तावेज़ बनाने से पहले किसी एक पहचाने गए सौदे की धारा 118 स्थिति जाँचना चाहता है।',
    localGuide: {
      title: 'अनुमति का मिलान केवल गाँव से नहीं, पूरे सौदे से करें',
      body: 'मौजूदा आदेश को प्रस्तावित हस्तांतरण के पूरे विवरण से मिलाएँ। केवल गाँव का नाम मिलना पर्याप्त नहीं है: पक्षकार, खसरा विवरण, क्षेत्रफल, स्वीकृत उद्देश्य, शर्तें और समय-सीमा भी महत्वपूर्ण हो सकते हैं। आदेश की वर्तमान प्रभावशीलता स्पष्ट न हो तो जारी करने वाले या सक्षम प्राधिकारी से पुष्टि लें। अपवाद का दावा हो तो सटीक वैधानिक आधार पहचानें और पुष्टि करें कि वह इसी खरीदार तथा सौदे पर लागू है।',
      checks: ['खरीदार और हस्तांतरणकर्ता की पहचान सही है', 'खसरा विवरण और स्वीकृत क्षेत्रफल प्रस्तावित प्लॉट से मेल खाते हैं', 'प्रस्तावित हस्तांतरण और उपयोग आदेश के उद्देश्य के अनुरूप हैं', 'शर्तें, वैधता और बाद के संशोधन या विस्तार जाँचे गए हैं'],
    },
    steps: [
      'खरीदार की स्थिति स्पष्ट करें: क्या खरीदार कृषक स्थिति, किसी विशिष्ट वैधानिक अपवाद या अनुमति प्रक्रिया पर भरोसा कर रहा है? केवल ब्रोकर के बताए आधार से निर्णय न लें।',
      'सौदे का पूरा विवरण लिखें: खरीदार, विक्रेता, राजस्व गाँव, पूरे खसरा नंबर और क्षेत्रफल, प्रस्तावित कीमत तथा उपयोग। प्रस्तावित समझौता या बिक्री विलेख का मसौदा साथ रखें।',
      'पूछें कि किस कानूनी आधार पर सौदा किया जा रहा है। अनुमति आवश्यक हो तो पूरा आदेश लें; अपवाद का दावा हो तो सटीक वैधानिक प्रावधान और सहायक दस्तावेज़ लें।',
      'आदेश या अपवाद के प्रमाण को इसी सौदे से मिलाएँ। पक्षकार, प्लॉट, क्षेत्रफल, उद्देश्य, शर्त या समय-सीमा में अंतर हो तो सक्षम प्राधिकारी से समाधान लें।',
      'गैर-वापसी योग्य अग्रिम, कब्जा या बाध्यकारी हस्ताक्षर से पहले हिमाचल के संपत्ति अधिवक्ता से रिकॉर्ड की समीक्षा कराएँ और जहाँ आवश्यक हो सक्षम प्राधिकारी का लिखित जवाब लें।',
    ],
    checks: ['खरीदार का बताया कानूनी आधार दस्तावेज़ों से समर्थित है', 'अनुमति आदेश पूरा है और स्वतंत्र रूप से सत्यापित किया जा सकता है', 'खरीदार, विक्रेता, राजस्व गाँव, खसरा और क्षेत्रफल मेल खाते हैं', 'स्वीकृत उद्देश्य और प्रस्तावित सौदा एक-दूसरे के अनुरूप हैं', 'शर्तें, उपयोग संबंधी दायित्व, विस्तार और वर्तमान स्थिति स्पष्ट हैं', 'अनसुलझे प्रश्न पर सक्षम प्राधिकारी का लिखित जवाब उपलब्ध है'],
    verificationDocuments: [
      { title: 'खरीदार की स्थिति के प्रमाण', purpose: 'कृषक स्थिति या बताए गए वैधानिक अपवाद के समर्थन में उपयोग किए जा रहे दस्तावेज़ लें। आवश्यक प्रमाण कानूनी आधार पर निर्भर करते हैं; सामान्य घोषणा या ब्रोकर की बात को प्रमाण न मानें।' },
      { title: 'पूरा धारा 118 अनुमति आदेश', purpose: 'जहाँ अनुमति का आधार लिया जा रहा है, हर पृष्ठ, संलग्नक और अनुसूची लें। आदेश संख्या, तारीख, प्राधिकारी, पक्षकार, स्वीकृत जमीन, उद्देश्य और शर्तें नोट करें।' },
      { title: 'भूमि अनुसूची और वर्तमान प्लॉट पहचान', purpose: 'आदेश की भूमि अनुसूची को नवीनतम जमाबंदी और ततीमा / भू-कैडस्ट्रल विवरण के साथ रखें। पुराने और वर्तमान खसरा संदर्भों में अंतर हो तो आधिकारिक स्पष्टीकरण लें।' },
      { title: 'शर्त, उपयोग और विस्तार के दस्तावेज़', purpose: 'आदेश के पालन से जुड़े प्रमाण, उपयोग दस्तावेज़ तथा कोई विस्तार या संशोधन एकत्र करें। सक्षम प्राधिकारी से पूछें कि क्या बाकी है; कब्जे या रजिस्ट्री से पालन मानकर न चलें।' },
      { title: 'प्रस्तावित समझौता या बिक्री विलेख', purpose: 'प्रस्तावित खरीदार, विक्रेता, जमीन, क्षेत्रफल और उद्देश्य को अनुमति या अपवाद के आधार से मिलाएँ। मसौदा अंतर दिखा सकता है, लेकिन अपने आप वैधता साबित नहीं करता।' },
    ],
    permissionChecks: [
      'पक्षकार: क्या आदेश में प्रस्तावित खरीदार और विक्रेता / हस्तांतरणकर्ता की सही पहचान है, और क्या प्राधिकारी ने इसकी वर्तमान लागू स्थिति बताई है?',
      'प्लॉट: क्या राजस्व गाँव, खसरा नंबर, उप-विभाजन और स्वीकृत क्षेत्रफल वर्तमान रिकॉर्ड तथा बिक्री मसौदे से मेल खाते हैं?',
      'उद्देश्य: क्या प्रस्तावित सौदा और इच्छित उपयोग आदेश में लिखे उद्देश्य के भीतर हैं?',
      'शर्तें: क्या सभी शर्तें, उपयोग संबंधी दायित्व, समय-सीमा और आवश्यक बाद के दस्तावेज़ समझे और प्रमाणित किए गए हैं?',
      'वर्तमान स्थिति: क्या बाद के संशोधन, विस्तार, निरस्तीकरण, अनुपालन या प्राधिकारी के निर्देश सीधे सक्षम कार्यालय से जाँचे गए हैं?',
    ],
    redFlags: [
      { title: 'केवल आवेदन की रसीद या मौखिक वादा दिखाया गया है', detail: 'लंबित आवेदन, ब्रोकर का संदेश या विक्रेता का आश्वासन जारी अनुमति आदेश नहीं है। पूरा लिखित निर्णय लें और सक्षम प्राधिकारी से पुष्टि करें।' },
      { title: 'आदेश में खरीदार या विक्रेता अलग है', detail: 'यह न मानें कि किसी अन्य व्यक्ति के नाम का आदेश इस हस्तांतरण में उपयोग हो सकता है। प्रस्तावित पक्षकारों के लिए प्राधिकारी का लिखित मत लें।' },
      { title: 'भूमि अनुसूची प्रस्तावित प्लॉट से मेल नहीं खाती', detail: 'गाँव, खसरा, उप-विभाजन या क्षेत्रफल का अंतर औपचारिक रूप से स्पष्ट कराएँ। महत्वपूर्ण अंतर को अनौपचारिक नक्शे या मौखिक जवाब से न भरें।' },
      { title: 'प्रस्तावित उद्देश्य बदल गया है', detail: 'किसी एक उद्देश्य का आदेश दूसरे उपयोग या सौदे की सामान्य मंजूरी नहीं है। आदेश जाँचें और लिखित स्पष्टीकरण लें।' },
      { title: 'शर्तों या समय-सीमा का जवाब नहीं है', detail: 'पालन का प्रमाण और लागू विस्तार या संशोधन माँगें। रजिस्ट्री या कब्जा अकेले यह साबित नहीं करता कि हर अनुमति शर्त पूरी हुई।' },
      { title: 'अपवाद का दावा है, लेकिन कानूनी आधार नहीं बताया गया', detail: 'सटीक प्रावधान और इसी खरीदार तथा सौदे पर उसके लागू होने के दस्तावेज़ माँगें। पैसा लगाने से पहले स्वतंत्र समीक्षा कराएँ।' },
    ],
    cta: { label: 'प्लॉट रिकॉर्ड जाँचें', href: '/verify' },
    related: [
      { label: 'धारा 118 कानून, अपवाद और आवेदन प्रक्रिया', href: '/blog/section-118-permission-himachal-land-buyers' },
      { label: 'जमाबंदी PDF की समीक्षा करें', href: '/check' },
      { label: 'भू-नक्शा पर प्लॉट देखें', href: '/map' },
      { label: 'जमीन खरीद दस्तावेज़ों की सामान्य सूची', href: '/blog/7-documents-before-buying-land' },
    ],
    faq: [
      { question: 'धारा 118 के तहत जमीन खरीदने से पहले सबसे पहले क्या जाँचें?', answer: 'खरीदार का कानूनी आधार पहचानें: किस स्थिति या अपवाद पर भरोसा है, या अनुमति चाहिए। फिर प्रमाण या पूरा आदेश प्रस्तावित पक्षकारों, प्लॉट और सौदे से मिलाएँ। विस्तृत कानूनी परिभाषाएँ और प्रक्रिया अलग धारा 118 गाइड में हैं।' },
      { question: 'क्या पुराने धारा 118 आदेश को नए खरीदार के लिए उपयोग कर सकते हैं?', answer: 'यह न मानें कि पुराना आदेश अलग खरीदार या हस्तांतरण को स्वतः कवर करता है। पूरा आदेश लें और जारी करने वाले या सक्षम प्राधिकारी से इसी प्रस्तावित सौदे पर उसकी लागू स्थिति पूछें।' },
      { question: 'कैसे जाँचें कि अनुमति बिक्री वाले खसरे को कवर करती है?', answer: 'आदेश की भूमि अनुसूची को वर्तमान राजस्व गाँव और खसरा विवरण, उप-विभाजन तथा क्षेत्रफल से मिलाएँ। पहचान में बदलाव या अंतर हो तो सक्षम प्राधिकारी से लिखित मिलान लें।' },
      { question: 'बिक्री विलेख में क्षेत्रफल या उद्देश्य अलग हो तो क्या करें?', answer: 'हस्ताक्षर रोकें और आदेश तथा मसौदे के सभी अंतर लिखें। सक्षम प्राधिकारी से पूछें कि सुधार, स्पष्टीकरण या अतिरिक्त मंजूरी चाहिए या नहीं; अंतर को अपने आप मामूली न मानें।' },
      { question: 'क्या रजिस्ट्री या कब्जा धारा 118 पालन साबित करता है?', answer: 'नहीं। रजिस्ट्री या कब्जा अकेले यह साबित नहीं करता कि लागू वैधानिक शर्तें और अनुमति की शर्तें पूरी थीं। कानूनी आधार और आदेश की स्थिति स्वतंत्र रूप से जाँचें।' },
      { question: 'अनुमति की स्थिति स्पष्ट न हो तो अग्रिम राशि दें?', answer: 'पात्रता, अनुमति या शर्त से जुड़ा महत्वपूर्ण प्रश्न अनसुलझा हो तो गैर-वापसी योग्य भुगतान या बाध्यकारी प्रतिबद्धता से बचें। दस्तावेज़ों की समीक्षा और आवश्यक होने पर प्राधिकारी का लिखित स्पष्टीकरण लें; संविदात्मक सुरक्षा के लिए वकील से सलाह करें।' },
    ],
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
      question: 'What should I do if the MEGH lookup does not find my request?',
      answer: 'Check the request number, applicant name and registered mobile number against the acknowledgement, then retry the lookup. If it still does not appear, contact the concerned Tehsil Revenue Office with the receipt, submission date and village details and ask the office to trace the application.',
    },
    {
      question: 'How do I find out which officer is holding up a pending intkal?',
      answer: 'Give the request number to the Patwari / Kanungo or Tehsil office and ask which action is outstanding, which office or officer is responsible for the next step, and whether a notice, field visit or hearing has been scheduled. Note the date and response so your next follow-up is specific.',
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
      answer: 'Use the latest Jamabandi for recorded ownership and land particulars, mutation entries for changes in recorded rights, and BhuNaksha or a Tatima to identify the parcel. Compare those details with the transaction papers and permission order, then confirm unresolved differences with the competent authority.',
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
      question: 'MEGH lookup में मेरा आवेदन न मिले तो क्या करें?',
      answer: 'पावती से अनुरोध नंबर, आवेदक का नाम और पंजीकृत मोबाइल नंबर मिलाकर दोबारा खोजें। फिर भी परिणाम न मिले तो रसीद, आवेदन की तारीख और गाँव के विवरण के साथ संबंधित तहसील राजस्व कार्यालय से आवेदन trace करने को कहें।',
    },
    {
      question: 'लंबित इंतकाल किस अधिकारी या कार्यालय के पास है, यह कैसे पता करें?',
      answer: 'अनुरोध नंबर देकर पटवारी / कानूनगो या तहसील कार्यालय से पूछें कि कौन-सी कार्रवाई बाकी है, अगला कदम किस अधिकारी या कार्यालय को करना है और नोटिस, मौके की जाँच या सुनवाई तय हुई है या नहीं। अगली बार स्पष्ट follow-up के लिए तारीख और जवाब नोट करें।',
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
