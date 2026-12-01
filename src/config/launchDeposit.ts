// The optional $19 launch deposit for Missed-Call Rescue.
//
// Chuck's decision, 2026-12-01: joining the launch list stays free, and after
// someone has joined they may hold a place in the first launch group with a
// $19 deposit. It comes off their first bill at launch, it is refundable on
// request before launch, and it is refunded automatically if the app never
// launches. That is the whole of the commitment, and it is written out on
// /terms (and /es/terms) as well as on the page.
//
// WHY THIS FILE EXISTS, AND WHY IT IS THE ONLY PLACE WITH A FIGURE IN IT:
// no price for any Rescue app may appear on this site until launch — not a
// plan price, not a "from", not an Offer price in JSON-LD (see
// src/i18n/rescueModel.ts and src/config/offers.ts, which deliberately hold no
// money at all). The deposit is the single exception Chuck has signed off, so
// it is stated once, here, and src/config/launchDeposit.test.ts asserts that
// every "$" the page prints is this one figure. A second figure cannot be
// added by editing copy.
//
// The payment itself is a Stripe Payment Link that Chuck creates in his own
// Stripe account. Nothing in this repo talks to Stripe, holds a Stripe key or
// knows a product id: the link arrives as an environment variable and the site
// links out to it. Until that variable is set there is no deposit — no button,
// and no copy offering one (see depositCopy in src/pages/MissedCallRescue.tsx).

import type { Lang } from '../i18n/lang.ts';

/**
 * The deposit, as money and as the string the page prints.
 *
 * `display` is what appears in copy, so the copy and the amount can never
 * drift: the tests read this, not a literal typed into a sentence.
 */
export const LAUNCH_DEPOSIT = {
  amount: 19,
  currency: 'USD',
  display: '$19',
} as const;

/**
 * The query parameter Stripe Payment Links read to pre-fill the email field,
 * so somebody who just typed their address into our form does not type it
 * again into Stripe's.
 */
export const PREFILLED_EMAIL_PARAM = 'prefilled_email';

/**
 * The query parameter Stripe's after-payment redirect comes back with, and the
 * value that means "paid". Chuck sets the redirect on the Payment Link itself:
 *
 *   EN  https://www.cgstrategic.dev/missed-call-rescue?spot=held
 *   ES  https://www.cgstrategic.dev/es/missed-call-rescue?spot=held
 *
 * It is a display flag and nothing more — it shows a thank-you banner. It is
 * not a receipt and it is never treated as proof of payment: anyone can type
 * it, so it must never unlock anything. Vercel Web Analytics drops it before a
 * page view is sent (src/lib/analytics.ts keeps the utm_* tags and nothing
 * else), so it does not reach analytics either.
 */
export const SPOT_PARAM = 'spot';
export const SPOT_HELD = 'held';

/**
 * The names of the environment variables holding the Payment Link, in the
 * order they are tried.
 *
 * Vercel only exposes a variable to the browser bundle if its name carries a
 * prefix the build allows, so vite.config.ts allows both VITE_ and
 * NEXT_PUBLIC_ (in the main build and in the SSR build that pre-renders the
 * HTML — if only one of the two knew the variable, the pre-rendered page and
 * the hydrated page would disagree). NEXT_PUBLIC_ is first because that is the
 * name Chuck is pasting the link into.
 */
export const DEPOSIT_URL_VARS = ['NEXT_PUBLIC_MCR_DEPOSIT_URL', 'VITE_MCR_DEPOSIT_URL'] as const;
export const DEPOSIT_URL_ES_VARS = ['NEXT_PUBLIC_MCR_DEPOSIT_URL_ES', 'VITE_MCR_DEPOSIT_URL_ES'] as const;

type Env = Record<string, string | boolean | undefined>;

/** An https:// URL, trimmed, or null for anything else — including an empty or placeholder value. */
function httpsUrl(value: string | boolean | undefined): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  try {
    // http:// is refused as well as nonsense: this link takes a card number.
    return new URL(trimmed).protocol === 'https:' ? trimmed : null;
  } catch {
    return null;
  }
}

/**
 * The Payment Link for a language, or null when none is configured.
 *
 * Spanish falls back to the English link on purpose: one link that works is
 * better than a Spanish page with no deposit on it. When Chuck does make a
 * Spanish link, its own variable takes over with no code change.
 */
export function depositLinkIn(env: Env, lang: Lang): string | null {
  const names = lang === 'es' ? [...DEPOSIT_URL_ES_VARS, ...DEPOSIT_URL_VARS] : DEPOSIT_URL_VARS;
  for (const name of names) {
    const url = httpsUrl(env[name]);
    if (url) return url;
  }
  return null;
}

/** The Payment Link for a language as this build was configured, or null. */
export function depositLink(lang: Lang): string | null {
  return depositLinkIn(import.meta.env as unknown as Env, lang);
}

/**
 * The Payment Link with the visitor's email pre-filled.
 *
 * Built with the URL parser rather than string concatenation so a link that
 * already carries a parameter (Stripe links sometimes do) keeps it, and so the
 * address is encoded exactly once.
 */
export function depositCheckoutUrl(link: string, email: string): string {
  const url = new URL(link);
  const address = email.trim();
  if (address) url.searchParams.set(PREFILLED_EMAIL_PARAM, address);
  return url.toString();
}
