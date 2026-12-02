// The arithmetic behind /missed-call-check.
//
// ONE FORMULA ON THE SITE. This file does not do its own revenue maths: it
// turns the check's six quick answers into the inputs the existing calculator
// model already takes and calls calculateMissedCalls (model.ts). Two pages
// quoting a visitor two different numbers from the same facts is the thing
// this avoids, so if the money ever needs to change it changes in model.ts and
// both pages follow.
//
// WHY `noCallbackPct` IS 100 HERE. The detailed calculator asks what share of
// missed callers never try again. The 60-second check deliberately does not
// ask, and guessing a share would be inventing a statistic — so it counts
// every unanswered caller as at risk and the page says "revenue at risk"
// rather than "revenue lost". That wording is load-bearing: it is the honest
// reading of a number built this way, and it must not be relabelled "lost" in
// copy without this input changing too.
//
// Everything here comes from the visitor's own answers. Nothing in this file
// is an industry figure.

import { calculateMissedCalls, WEEKS_PER_MONTH, type MissedCallInputs } from './model';

/** Whether a "how many" answer was given as a count of calls or as a percentage. */
export type Unit = 'calls' | 'pct';

export interface CheckInputs {
  /** A trade id from src/config/trades.ts. Carried for the lead, not the maths. */
  trade: string;
  callsPerWeek: number;
  /** How many of those go unanswered, read as `missedUnit` says. */
  missed: number;
  missedUnit: Unit;
  /** How many of the MISSED calls come after hours or at the weekend. */
  afterHours: number;
  afterHoursUnit: Unit;
  /** Average value of one job, in dollars. */
  avgJobValue: number;
  /** Share of new callers who usually turn into a job, 0–100. */
  closeRatePct: number;
}

/** The default the page starts on, before the trade sets its own job value. */
export const DEFAULT_CLOSE_RATE_PCT = 30;

/**
 * A share of the missed calls at or above which the page adds a line about
 * after-hours calls. Half: a coin-flip's worth of the problem happening when
 * the business is shut is worth saying out loud, and below that it is noise.
 */
export const AFTER_HOURS_NOTABLE_SHARE = 0.5;

/** A count or amount: anything negative, blank or not a number counts as 0. */
const amount = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);

/**
 * One "how many" answer as a count of calls, never more than the total it is
 * a part of.
 *
 * Both directions of nonsense end up clamped: 80% of 40 calls is 32, and so
 * is "50 of my 40 calls". A visitor who types a bigger part than whole gets
 * the whole, not a negative or an impossible result.
 */
export function resolveCount(value: number, unit: Unit, total: number): number {
  const whole = amount(total);
  const part = unit === 'pct' ? whole * (Math.min(amount(value), 100) / 100) : amount(value);
  return Math.min(part, whole);
}

export interface CheckResults {
  missedPerWeek: number;
  missedPerMonth: number;
  missedPerYear: number;
  afterHoursPerWeek: number;
  /** After-hours calls as a share of the missed ones, 0–1. 0 when nothing is missed. */
  afterHoursShareOfMissed: number;
  /** True when that share is worth a line of its own on the page. */
  afterHoursNotable: boolean;
  jobsLostPerMonth: number;
  revenueAtRiskPerMonth: number;
  revenueAtRiskPerYear: number;
}

/**
 * The check's answers as the calculator model's inputs.
 *
 * Exported because the "email me this report" payload sends the model inputs
 * too, and because a test pins this mapping.
 */
export function checkToModelInputs(c: CheckInputs): MissedCallInputs {
  const calls = amount(c.callsPerWeek);
  const missedPerWeek = resolveCount(c.missed, c.missedUnit, calls);
  return {
    callsPerWeek: calls,
    // Back to a percentage, which is what the model takes. No calls at all
    // means nothing is missed, rather than a division by zero.
    missedPct: calls > 0 ? (missedPerWeek / calls) * 100 : 0,
    noCallbackPct: 100, // see the note at the top of this file
    conversionPct: amount(c.closeRatePct),
    customerValue: amount(c.avgJobValue),
    recurring: false,
    visitsPerYear: 0,
    yearsRetained: 0,
  };
}

export function runCheck(c: CheckInputs): CheckResults {
  const model = checkToModelInputs(c);
  const r = calculateMissedCalls(model);
  const afterHoursPerWeek = resolveCount(c.afterHours, c.afterHoursUnit, r.missedPerWeek);
  const afterHoursShareOfMissed = r.missedPerWeek > 0 ? afterHoursPerWeek / r.missedPerWeek : 0;
  // Per month from weeks, and per year from months, so the call counts and the
  // money on the page are always the same 52/12 convention (model.ts).
  const missedPerMonth = r.missedPerWeek * WEEKS_PER_MONTH;
  return {
    missedPerWeek: r.missedPerWeek,
    missedPerMonth,
    missedPerYear: missedPerMonth * 12,
    afterHoursPerWeek,
    afterHoursShareOfMissed,
    afterHoursNotable: afterHoursShareOfMissed >= AFTER_HOURS_NOTABLE_SHARE,
    jobsLostPerMonth: r.lostCustomersPerMonth,
    revenueAtRiskPerMonth: r.lostRevenuePerMonth,
    revenueAtRiskPerYear: r.lostRevenuePerYear,
  };
}
