// Site-wide contact settings. Change the number or email here and every
// click-to-call and mailto link on the site picks it up.

export const PHONE_DISPLAY = '(904) 822-8929';
export const PHONE_HREF = 'tel:+19048228929';
export const PHONE_INTL = '+1-904-822-8929';
export const CALL_ARIA_LABEL = `Call CG Strategic Enterprises at ${PHONE_DISPLAY}`;

export const EMAIL = 'info@cgstrategic.dev';
export const EMAIL_HREF = `mailto:${EMAIL}`;
export const EMAIL_ARIA_LABEL = `Email CG Strategic Enterprises at ${EMAIL}`;

export const BUSINESS_NAME = 'CG Strategic Enterprises';
export const LEGAL_BUSINESS_NAME = 'CG Strategic Enterprises, LLC';
// Named in the structured data as the company's founder (src/config/social.ts).
export const FOUNDER_NAME = 'Chuck Gabbard';
export const BUSINESS_LOCATION = 'Jacksonville, FL';
export const SITE_URL = 'https://www.cgstrategic.dev';

/**
 * The Organization node's own name in the structured data. vite.config.ts puts
 * that node in the head of every page; anything else that needs to say "this
 * company" points here by @id rather than describing it a second time, the way
 * src/config/videos.ts names it as every clip's publisher. The same
 * trick as FOUNDER_PERSON's @id in src/config/social.ts: a crawler that meets
 * one @id twice merges the two mentions into one entity.
 */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

// Mailing address, used in the footer, /contact, the legal pages, and the
// Organization JSON-LD that vite.config.ts injects into index.html.
export const ADDRESS = {
  street: '12220 Atlantic Blvd, Ste 130 1506',
  city: 'Jacksonville',
  region: 'FL',
  postalCode: '32225',
  country: 'US',
};
export const MAILING_ADDRESS_LINES = [
  LEGAL_BUSINESS_NAME,
  ADDRESS.street,
  `${ADDRESS.city}, ${ADDRESS.region} ${ADDRESS.postalCode}`,
];

// "Last updated" dates for the legal pages, in both languages. Bump a page's
// date whenever its wording changes, and only that page's: carrier (A2P)
// reviewers read the Terms and SMS Terms, so their date shouldn't move when
// only the Privacy Policy does.
export const PRIVACY_LAST_UPDATED = 'October 23, 2026';
// Bumped 2026-12-01 for the Launch Deposit section (the optional $19 hold on a
// place in the first Missed-Call Rescue launch group).
export const TERMS_LAST_UPDATED = 'December 1, 2026';
/**
 * The SMS Terms' own date, inside the Terms page.
 *
 * Separate from the date above for the reason the note there gives: carrier
 * (A2P) reviewers read the SMS programs, and that wording has not changed
 * since they last read it. Moving its date because a different section of the
 * same page changed would say it had. Bump this one only when the SMS
 * programs, the opt-in wording or the consent text change.
 */
export const SMS_TERMS_LAST_UPDATED = 'October 2, 2026';

// A2P 10DLC opt-in language. Carrier reviewers check this against the live
// site word for word, and the exact text is sent with every contact-form
// submission as proof of what the visitor agreed to — don't reword casually.
export const SMS_CONSENT_TEXT =
  'I agree to receive text messages from CG Strategic Enterprises about my inquiry, appointments, and project updates. Message frequency varies. Msg & data rates may apply. Reply STOP to opt out, HELP for help. Consent is not a condition of purchase. See our Privacy Policy and SMS Terms.';

// Separate, optional marketing opt-ins (A2P 10DLC promotional program and
// CAN-SPAM email). Same rule as above: exact wording, sent with submissions.
export const SMS_MARKETING_CONSENT_TEXT =
  'Yes, send me occasional news, tips, and offers from CG Strategic Enterprises by text. Up to 4 msgs/month. Msg & data rates may apply. Reply STOP to opt out, HELP for help. Consent is not a condition of purchase. See our Privacy Policy and SMS Terms.';
export const EMAIL_MARKETING_CONSENT_TEXT =
  'Yes, send me occasional news, tips, and offers from CG Strategic Enterprises by email. Unsubscribe anytime.';

// Optional follow-up opt-in on the meal-prep calculator's "email me my numbers"
// form. The summary email itself is sent either way; this box only covers
// follow-up. Same rule as above: exact wording, sent with submissions.
export const MEAL_PREP_FOLLOW_UP_CONSENT_TEXT =
  'Yes, CG Strategic Enterprises can email me to follow up about these numbers and send occasional tips and offers. Unsubscribe anytime.';
