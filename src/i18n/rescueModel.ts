// The one sentence the site says about how the Rescue apps will be sold.
//
// It lives on its own, in one file, because three places say it — the two app
// pages and the Rescue suite note on /skunkworks — and the whole point of
// Chuck's 2026-12-01 decision is that they say the SAME thing. Two pages
// paraphrasing the commercial model slightly differently is how a promise
// nobody agreed to gets onto the site.
//
// The rule it encodes: no price for any Rescue app, anywhere, until launch.
// Not a figure, not a "from", not a range, and not an Offer price in JSON-LD.
// What may be said is the shape of the thing — on its own or bundled, monthly
// or annual — and that the price comes at launch. So this string must never
// gain a number: src/config/rescueModel.test.ts fails if it does, in either
// language.
//
// Spanish: NEEDS NATIVE REVIEW (docs/SPANISH_REVIEW.md). Deliberately not
// word for word — "Pricing at launch" has no good literal Spanish — and it
// uses "usted" like the rest of /es.

import type { Lang } from './lang.ts';

export const RESCUE_MODEL: Record<Lang, string> = {
  en: 'Each Rescue app will be available on its own or bundled, with monthly or annual plans. Pricing at launch.',
  es: 'Cada aplicación Rescue se podrá contratar por separado o en conjunto, con planes mensuales o anuales. El precio se anuncia cuando salga.',
};
