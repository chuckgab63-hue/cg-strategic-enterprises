/**
 * The partner program, as this website describes it.
 *
 * **These numbers are a proposal, not a decision.** They mirror
 * `lib/partner-terms.ts` in the DM Rescue app, where `TERMS_APPROVED` is still
 * false, and the full argument for them is in that repo's
 * `docs/partner-program.md`.
 *
 * `TERMS_FINAL` is what keeps this honest. While it is false the page shows a
 * plain note saying the rate is being finalised, and `/partners` stays out of
 * the nav, the sitemap and the index. When the terms are signed:
 *
 *   1. set the amounts below to whatever was actually chosen,
 *   2. set `TERMS_FINAL` to true,
 *   3. add `/partners` to `PAGE_FILES` and the nav.
 *
 * Step 1 is the one that matters. A page that promises $75 when the agreement
 * says 20% recurring is worse than a page that says "being finalised".
 */
export const TERMS_FINAL = false;

export const PARTNER_TERMS = {
  /** Monthly plan, paid after the referred business's second cleared invoice. */
  monthlyFeeUsd: 75,
  /** Annual plan, paid 30 days after the first cleared invoice. */
  annualFeeUsd: 150,
  /** Business days from earned to paid. Unchanged from the existing program. */
  payoutBusinessDays: 15,
  /** How long a referral link counts for, from first click to signup. */
  attributionDays: 90,
} as const;

/** Where a partner signs in to see their link, referrals and earnings. */
export const PARTNER_PORTAL_URL = 'https://app.cgstrategic.dev/partners';

/**
 * The apps a partner gets free.
 *
 * Only the first has launched. The rest are listed because the perk is "every
 * app as it launches", and a partner deciding whether to join should see the
 * whole list rather than only today's one — with `live` making clear which is
 * which, because an unlaunched product described as available is a lie that
 * takes months to come due.
 */
export const PARTNER_APPS: ReadonlyArray<{ name: string; live: boolean }> = [
  { name: 'DM Rescue', live: true },
  { name: 'Missed-Call Rescue (self-serve)', live: false },
  { name: 'Review Rescue', live: false },
  { name: 'Lead Rescue', live: false },
  { name: 'AI receptionist (self-serve)', live: false },
  { name: 'Google Business Profile autopilot', live: false },
];
