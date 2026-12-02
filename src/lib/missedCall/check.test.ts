import { describe, it, expect } from 'vitest';
import {
  AFTER_HOURS_NOTABLE_SHARE, checkToModelInputs, DEFAULT_CLOSE_RATE_PCT, resolveCount, runCheck,
  type CheckInputs,
} from './check';
import { calculateMissedCalls, WEEKS_PER_MONTH } from './model';

/** 40 calls a week, 10 missed, 6 of them after hours, $250 a job, closes 30%. */
const BASE: CheckInputs = {
  trade: 'hvac',
  callsPerWeek: 40,
  missed: 10,
  missedUnit: 'calls',
  afterHours: 6,
  afterHoursUnit: 'calls',
  avgJobValue: 250,
  closeRatePct: DEFAULT_CLOSE_RATE_PCT,
};

describe('resolveCount', () => {
  it('reads a count as itself and a percentage as a share of the whole', () => {
    expect(resolveCount(10, 'calls', 40)).toBe(10);
    expect(resolveCount(25, 'pct', 40)).toBe(10);
  });

  it('never returns more than the whole it is part of', () => {
    expect(resolveCount(50, 'calls', 40)).toBe(40);
    expect(resolveCount(150, 'pct', 40)).toBe(40);
  });

  it('treats blank, negative and non-numeric answers as zero', () => {
    expect(resolveCount(-5, 'calls', 40)).toBe(0);
    expect(resolveCount(Number.NaN, 'calls', 40)).toBe(0);
    expect(resolveCount(10, 'calls', -40)).toBe(0);
  });
});

describe('the quick check', () => {
  it('works the base example through to the money', () => {
    const r = runCheck(BASE);
    expect(r.missedPerWeek).toBe(10);
    expect(r.missedPerMonth).toBeCloseTo(43.3, 5);
    expect(r.missedPerYear).toBeCloseTo(519.6, 5);
    // 10 missed x 30% close = 3 jobs a week, x 4.33 weeks
    expect(r.jobsLostPerMonth).toBeCloseTo(12.99, 5);
    expect(r.revenueAtRiskPerMonth).toBeCloseTo(3247.5, 5);
    expect(r.revenueAtRiskPerYear).toBeCloseTo(38970, 5);
  });

  it('gives the same answer whether "how many" is typed as a count or a percentage', () => {
    const asCount = runCheck(BASE);
    const asPct = runCheck({ ...BASE, missed: 25, missedUnit: 'pct' });
    expect(asPct.missedPerWeek).toBeCloseTo(asCount.missedPerWeek, 10);
    expect(asPct.revenueAtRiskPerMonth).toBeCloseTo(asCount.revenueAtRiskPerMonth, 10);
  });

  it('runs the same formula as the calculator, so the two pages cannot disagree', () => {
    const r = runCheck(BASE);
    const model = calculateMissedCalls(checkToModelInputs(BASE));
    expect(r.revenueAtRiskPerMonth).toBe(model.lostRevenuePerMonth);
    expect(r.revenueAtRiskPerYear).toBe(model.lostRevenuePerYear);
    expect(r.jobsLostPerMonth).toBe(model.lostCustomersPerMonth);
    expect(r.missedPerMonth).toBe(model.missedPerWeek * WEEKS_PER_MONTH);
  });

  it('counts every unanswered caller as at risk, which is why the page says "at risk"', () => {
    expect(checkToModelInputs(BASE).noCallbackPct).toBe(100);
  });

  describe('zeros', () => {
    it('returns zero everything when there are no calls', () => {
      const r = runCheck({ ...BASE, callsPerWeek: 0 });
      expect(r.missedPerWeek).toBe(0);
      expect(r.missedPerYear).toBe(0);
      expect(r.jobsLostPerMonth).toBe(0);
      expect(r.revenueAtRiskPerMonth).toBe(0);
      expect(r.afterHoursShareOfMissed).toBe(0);
      expect(r.afterHoursNotable).toBe(false);
    });

    it('does not divide by zero when no calls are missed', () => {
      const r = runCheck({ ...BASE, missed: 0 });
      expect(r.afterHoursShareOfMissed).toBe(0);
      expect(Number.isFinite(r.afterHoursShareOfMissed)).toBe(true);
      expect(r.revenueAtRiskPerMonth).toBe(0);
    });

    it('risks no money when a job is worth nothing or nothing closes', () => {
      expect(runCheck({ ...BASE, avgJobValue: 0 }).revenueAtRiskPerMonth).toBe(0);
      expect(runCheck({ ...BASE, closeRatePct: 0 }).revenueAtRiskPerMonth).toBe(0);
      // The missed calls are still real, and still shown.
      expect(runCheck({ ...BASE, avgJobValue: 0 }).missedPerWeek).toBe(10);
    });
  });

  describe('after hours', () => {
    it('cannot exceed the missed calls it is a share of', () => {
      const r = runCheck({ ...BASE, afterHours: 99 });
      expect(r.afterHoursPerWeek).toBe(10);
      expect(r.afterHoursShareOfMissed).toBe(1);
    });

    it('flags the share only once it is worth a line on the page', () => {
      const under = runCheck({ ...BASE, afterHours: 4 });
      expect(under.afterHoursShareOfMissed).toBeCloseTo(0.4, 10);
      expect(under.afterHoursNotable).toBe(false);

      const at = runCheck({ ...BASE, afterHours: 5 });
      expect(at.afterHoursShareOfMissed).toBe(AFTER_HOURS_NOTABLE_SHARE);
      expect(at.afterHoursNotable).toBe(true);
    });

    it('does not change the money', () => {
      expect(runCheck({ ...BASE, afterHours: 0 }).revenueAtRiskPerMonth)
        .toBe(runCheck({ ...BASE, afterHours: 10 }).revenueAtRiskPerMonth);
    });
  });

  describe('huge values', () => {
    it('stays finite and ordered on absurd input', () => {
      const r = runCheck({
        ...BASE, callsPerWeek: 1e9, missed: 100, missedUnit: 'pct', avgJobValue: 1e9, closeRatePct: 100,
      });
      expect(Number.isFinite(r.revenueAtRiskPerYear)).toBe(true);
      expect(r.revenueAtRiskPerYear).toBeGreaterThan(r.revenueAtRiskPerMonth);
      expect(r.missedPerYear).toBeGreaterThan(r.missedPerMonth);
      expect(r.missedPerWeek).toBe(1e9);
    });

    it('holds a percentage to 100 however high it is typed', () => {
      const r = runCheck({ ...BASE, missed: 5000, missedUnit: 'pct', closeRatePct: 5000 });
      expect(r.missedPerWeek).toBe(40);
      // 40 missed x 100% close x 4.33 weeks x $250
      expect(r.jobsLostPerMonth).toBeCloseTo(173.2, 5);
      expect(r.revenueAtRiskPerMonth).toBeCloseTo(43300, 5);
    });
  });
});
