// Fixed-price starter offers. One file for the numbers and the promises, so a
// price, a timeline or an inclusion changes in exactly one place and the page,
// the homepage card and the structured data all follow.
//
// Only facts here: prices, the timeline, the term, and the ordered list of what
// is included. The words a visitor reads live in src/i18n/missedCallRescue.ts,
// keyed by the inclusion keys below, and `es: typeof en` plus
// Record<InclusionKey, ...> mean a key added here fails the build until both
// languages describe it.
//
// Plain TypeScript with no React, so src/i18n/meta.ts (and through it
// vite.config.ts) can take the path from here.

import { LOCALE, type Lang } from '../i18n/lang.ts';

export const MISSED_CALL_RESCUE_PATH = '/missed-call-rescue';

/**
 * What a visitor is told they get, in the order the page lists it.
 *
 * `note: 'a2p'` marks the one inclusion that does not switch on with the rest:
 * automatic text-back waits for the business's own carrier texting
 * registration (A2P 10DLC). The page shows that note beside the item rather
 * than in fine print at the bottom, because it is the one promise with a date
 * we do not control.
 */
export type InclusionKey =
  | 'answers'
  | 'captures'
  | 'alerts'
  | 'weeklyReport'
  | 'forwarding'
  | 'textBack';

export interface Inclusion {
  key: InclusionKey;
  note?: 'a2p';
}

export const MISSED_CALL_RESCUE = {
  /** One-time setup fee, in OFFER_CURRENCY. */
  setupPrice: 497,
  /** Then this much a month, month to month, cancel anytime. */
  monthlyPrice: 149,
  /** Working days are not promised: this is calendar days from the kickoff call. */
  liveInDays: 14,
  /**
   * The setup fee is credited against a full Pest Control / Lawn Care / Meal
   * Prep package if they upgrade within this many days.
   */
  upgradeCreditDays: 90,
  /**
   * How long carrier texting registration (A2P 10DLC) usually takes, in weeks.
   * A range because it is the carriers' queue, not ours — never state it as a
   * single number, and never promise a date.
   */
  textBackApprovalWeeks: [1, 3] as const,
  inclusions: [
    { key: 'answers' },
    { key: 'captures' },
    { key: 'alerts' },
    { key: 'weeklyReport' },
    { key: 'forwarding' },
    { key: 'textBack', note: 'a2p' },
  ] as Inclusion[],
} as const;

export const OFFER_CURRENCY = 'USD';

/**
 * A price for display, in the page's language: "$497". Whole dollars, narrow
 * symbol, so both languages read the same figure the Offer JSON-LD carries.
 */
export function offerMoney(amount: number, lang: Lang): string {
  return new Intl.NumberFormat(LOCALE[lang], {
    style: 'currency',
    currency: OFFER_CURRENCY,
    currencyDisplay: 'narrowSymbol',
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(amount);
}

export const DM_RESCUE_PATH = '/dm-rescue';

/**
 * The self-serve app: where "Start free trial" goes.
 *
 * One constant for the whole site. Moved to the custom domain on 2026-11-28,
 * when the app got it — Vercel, Supabase redirects, the Stripe webhook and the
 * four Meta URLs all moved in the same sitting.
 *
 * The old Vercel domain still answers and 308s here, so links already out in
 * the world keep working. New ones should not use it.
 */
export const DM_RESCUE_APP_URL = 'https://app.cgstrategic.dev';

/**
 * What DM Rescue includes, in the order the page lists it. Same shape as the
 * missed-call offer above: the keys are the contract, and src/i18n/dmRescue.ts
 * is a Record over them, so an item added here fails the build until both
 * languages describe it.
 *
 * These are the features, not the plan. There is one way to buy DM Rescue —
 * the self-serve app — and it delivers all six.
 */
export type DmInclusionKey =
  | 'autoReply'
  | 'keywords'
  | 'commentToDm'
  | 'textAlert'
  | 'oncePerConversation'
  | 'existingAccounts';

/**
 * DM Rescue: self-serve, and nothing else.
 *
 * The customer signs up at DM_RESCUE_APP_URL, connects their own Instagram
 * and writes their own replies. Anyone who wants a hand books a free call.
 *
 * The done-for-you install was retired on 2026-11-29, and the Rescue Bundle —
 * the last thing that still derived a figure from it — later the same day. So
 * its $397 and $129 are gone from this file rather than kept as the inputs to
 * a comparison nothing makes any more.
 *
 * `fromMonthlyPrice` is the only figure on this site that is also a figure in
 * Stripe. The app itself never prints a price — it reads STRIPE_PRICE_ID — so
 * nothing downstream catches a mismatch. If the live plan price changes, this
 * is the line to change, and "Plans from $97/mo" follows everywhere.
 */
export const DM_RESCUE = {
  /** Free trial length, in days. Matches TRIAL_DAYS in the app. */
  trialDays: 7,
  /** The headline figure: "Plans from $97/mo". Must match the live Stripe price. */
  fromMonthlyPrice: 97,
  inclusions: [
    'autoReply',
    'keywords',
    'commentToDm',
    'textAlert',
    'oncePerConversation',
    'existingAccounts',
  ] as DmInclusionKey[],
} as const;

/**
 * The signup link, tagged like every other outbound link on the site so a
 * trial can be attributed to the page and placement that sent it.
 *
 * The app ignores unknown query parameters, so these ride along harmlessly
 * and show up in its logs and in Vercel analytics.
 */
export function dmRescueSignupUrl(placement: string, medium = 'offer', source = 'site'): string {
  const params = new URLSearchParams({
    utm_source: source,
    utm_medium: medium,
    utm_content: placement,
    utm_campaign: 'dm-rescue-self-serve',
  });
  return `${DM_RESCUE_APP_URL}/signup?${params.toString()}`;
}

/**
 * The id on the done-for-you card, so #done-for-you reaches it.
 *
 * getcgstrategic.com links straight to it: its DM Rescue card offers the
 * self-serve trial and the install side by side, and the install's price and
 * its booking button both live here rather than being restated over there.
 * The page is pre-rendered in full, so the element exists before any
 * JavaScript runs and the browser scrolls to it on arrival.
 */
/**
 * The "want a hand?" card on /dm-rescue.
 *
 * The string stays `done-for-you` although the card no longer is: getcgstrategic.com
 * links to `/dm-rescue#done-for-you`, and changing it would turn an inbound
 * link into a page that loads at the top with no explanation. The card at
 * that anchor now offers a free call, which is a reasonable place for someone
 * following that link to land.
 */
export const DM_RESCUE_HELP_ANCHOR = 'done-for-you';
