/**
 * Site-wide constants used by the legal pages and metadata.
 *
 * Have the legal pages (About, Disclaimer, Privacy, Terms) reviewed by a
 * qualified advocate before relying on them in production.
 */
export const SITE = {
  name: 'HimLand Check',
  companyName: 'HimLand Check',
  operatorName: 'Renjith Kumar',
  operatorAddress: 'Ghugghar, District Kangra, Himachal Pradesh 176061, India',
  contactEmail: 'contact@himlandcheck.com',
  /** Set only after the linked publication is verified as an official HimLand Check channel. */
  bloggerUrl: '',
  /** Update when the shared legal policies (About, Disclaimer, Privacy) change. */
  legalLastUpdated: '2026-12-23',
  /** Update whenever the Terms of Use are revised. */
  termsLastUpdated: '2026-12-23',
  /** Update when the About page's editorial process is materially reviewed. */
  editorialReviewedDate: '2026-12-23',
} as const;

/** Formats the "last updated" date for the visitor's language, e.g. "11 October 2026". */
export function formatLegalDate(locale: string) {
  return new Intl.DateTimeFormat(locale === 'hi' ? 'hi-IN' : 'en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  }).format(new Date(`${SITE.legalLastUpdated}T00:00:00+05:30`));
}

/** Formats the Terms of Use revision date independently from shared legal-policy dates. */
export function formatTermsDate(locale: string) {
  return new Intl.DateTimeFormat(locale === 'hi' ? 'hi-IN' : 'en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  }).format(new Date(`${SITE.termsLastUpdated}T00:00:00+05:30`));
}

/** Formats the editorial review date independently from legal-policy dates. */
export function formatEditorialDate(locale: string) {
  return new Intl.DateTimeFormat(locale === 'hi' ? 'hi-IN' : 'en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  }).format(new Date(`${SITE.editorialReviewedDate}T00:00:00+05:30`));
}

/** Values substituted into {company} and {email} placeholders in legal copy. */
export const LEGAL_VARS = {
  company: SITE.companyName,
  operator: SITE.operatorName,
  email: SITE.contactEmail,
  address: SITE.operatorAddress,
} as const;

/** Replaces {company} and {email} in raw legal copy (t.raw skips ICU formatting). */
export function fillLegalVars(text: string) {
  return text.replace(/\{(company|operator|email|address)\}/g, (_, key: keyof typeof LEGAL_VARS) => LEGAL_VARS[key]);
}
