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
