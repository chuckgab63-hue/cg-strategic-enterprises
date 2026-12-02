// The two Rescue apps: what they do, and the ordered list of what each one
// includes. One file for the facts, so the page, the homepage card and the
// structured data all follow from the same place.
//
// NO PRICES IN THIS FILE, AND NO PRICE FORMATTER EITHER. Both Rescue products
// stopped being done-for-you offers on 2026-12-01: there is no setup fee, no
// monthly figure and no timeline to promise, because neither app is for sale
// yet. The model is one sentence, written once in src/i18n/rescueModel.ts —
// on its own or bundled, monthly or annual, priced at launch — and that
// sentence carries no figure either.
//
// The `offerMoney` helper and `OFFER_CURRENCY` that used to live here are gone
// with the prices. They had no other callers, and leaving a money formatter in
// the file the Rescue pages import is how a figure finds its way back in.
// Anything that genuinely needs one later should state its own, next to the
// price it is allowed to print.
//
// The industry builds (Pest Control, Lawn Care and Landscaping, Meal Prep) are
// untouched by any of this. They are still done-for-you, still quoted after an
// audit, and they live in src/config/pestPackages.ts, lawnPackages.ts and
// mealPrepFeatureCatalog.ts.
//
// Plain TypeScript with no React, so src/i18n/meta.ts (and through it
// vite.config.ts) can take the paths from here.

export const MISSED_CALL_RESCUE_PATH = '/missed-call-rescue';

/**
 * The free missed-call check: the lead magnet in front of Missed-Call Rescue.
 *
 * It lives here with the product paths so src/i18n/meta.ts (and through it
 * vite.config.ts, which pre-renders and lists the page) can take it from the
 * same place every Rescue call to action takes it from.
 */
export const MISSED_CALL_CHECK_PATH = '/missed-call-check';

/**
 * What Missed-Call Rescue does, in the order the page lists it.
 *
 * `note: 'a2p'` marks the one thing that cannot switch on the day an owner
 * signs up: sending texts from a business number needs that business's own
 * carrier texting registration (A2P 10DLC) first. On a text-only app that is
 * not a footnote beside one feature any more — it gates the whole product —
 * so the page shows the note on the item it belongs to and says it again in
 * the FAQ.
 */
export type InclusionKey =
  | 'textBack'
  | 'alerts'
  | 'inbox'
  | 'yourWords'
  | 'forwarding'
  | 'textOnly';

export interface Inclusion {
  key: InclusionKey;
  note?: 'a2p';
}

/**
 * Missed-Call Rescue: a self-serve text-back app, in development.
 *
 * It is NOT an AI receptionist, and the copy must never call it one. It never
 * places a call and never answers one out loud: a call the owner does not pick
 * up triggers a text to the caller from the business's own number, an alert to
 * the owner, and a thread in the dashboard. The AI receptionist is Alex, a
 * different product on a different page — conflating the two was the single
 * biggest thing wrong with this page before 2026-12-01, when it sold a $497
 * done-for-you voice build that is now retired.
 */
export const MISSED_CALL_RESCUE = {
  /** Free trial length, in days. The same trial as DM Rescue: one suite. */
  trialDays: 7,
  /**
   * How long carrier texting registration (A2P 10DLC) usually takes, in weeks.
   * A range because it is the carriers' queue, not ours — never state it as a
   * single number, and never promise a date.
   */
  textBackApprovalWeeks: [1, 3] as const,
  inclusions: [
    { key: 'textBack', note: 'a2p' },
    { key: 'alerts' },
    { key: 'inbox' },
    { key: 'yourWords' },
    { key: 'forwarding' },
    { key: 'textOnly' },
  ] as Inclusion[],
} as const;

export const DM_RESCUE_PATH = '/dm-rescue';

/**
 * What DM Rescue includes, in the order the page lists it. Same shape as the
 * missed-call app above: the keys are the contract, and src/i18n/dmRescue.ts
 * is a Record over them, so an item added here fails the build until both
 * languages describe it.
 *
 * These are the features, not a plan. There will be one way to buy DM Rescue —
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
 * DM Rescue: becoming a self-serve app, and not for sale today.
 *
 * The done-for-you install was retired on 2026-11-29, and the Rescue Bundle —
 * the last thing that still derived a figure from it — the same week. So its
 * $397 and $129 are gone from this file rather than kept as the inputs to a
 * comparison nothing makes any more.
 *
 * There is deliberately no price here. The plan price is not decided, and
 * until it is, no figure for DM Rescue belongs anywhere on this site. The page
 * says "launching soon" and collects an email instead.
 */
export const DM_RESCUE = {
  /** Free trial length, in days. The one promise the page makes about the app. */
  trialDays: 7,
  inclusions: [
    'autoReply',
    'keywords',
    'commentToDm',
    'textAlert',
    'oncePerConversation',
    'existingAccounts',
  ] as DmInclusionKey[],
} as const;
