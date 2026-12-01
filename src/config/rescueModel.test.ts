import { describe, it, expect } from 'vitest';
import { RESCUE_MODEL } from '../i18n/rescueModel';
import missedCallRescue from '../i18n/missedCallRescue';
import dmRescue from '../i18n/dmRescue';
import skunkworks from '../i18n/skunkworksProjects';

// The one sentence the site says about how the Rescue apps will be sold, and
// the rule it exists to keep: no price for either app until launch.
//
// This file is small and it is the point. Chuck's 2026-12-01 decision was that
// the two app pages and the Rescue suite note say the SAME thing about the
// commercial model, and that the thing they say carries no figure. A test on
// the sentence itself is the cheapest way to keep a "from $X" out of it later,
// because whoever adds one has to come here and delete this to ship.

const LANGS = ['en', 'es'] as const;

describe('the Rescue commercial model', () => {
  it('exists in both languages and says something', () => {
    for (const lang of LANGS) {
      expect(RESCUE_MODEL[lang].length, lang).toBeGreaterThan(40);
    }
    expect(RESCUE_MODEL.es).not.toBe(RESCUE_MODEL.en);
  });

  it('carries no digit at all, in either language', () => {
    // Not a price, not a "from", not a range, not a trial length, not a date.
    // The trial length is a tile of its own on each page, so it does not need
    // to be in here — which means this can be the strict check.
    for (const lang of LANGS) {
      expect(RESCUE_MODEL[lang], lang).not.toMatch(/\d/);
      expect(RESCUE_MODEL[lang], lang).not.toContain('$');
    }
  });

  it('says both halves of the model: on its own or bundled, and the term', () => {
    expect(RESCUE_MODEL.en).toMatch(/on its own or bundled/i);
    expect(RESCUE_MODEL.en).toMatch(/monthly or annual/i);
    expect(RESCUE_MODEL.en).toMatch(/pricing at launch/i);
    expect(RESCUE_MODEL.es).toMatch(/por separado o en conjunto/i);
    expect(RESCUE_MODEL.es).toMatch(/mensuales o anuales/i);
    expect(RESCUE_MODEL.es).toMatch(/cuando salga/i);
  });

  it('is the exact sentence all three places use', () => {
    for (const lang of LANGS) {
      expect(missedCallRescue[lang].pricing.note, `missed-call ${lang}`).toBe(RESCUE_MODEL[lang]);
      expect(skunkworks[lang].rescueSuite.body, `skunkworks ${lang}`).toContain(RESCUE_MODEL[lang]);
      // /dm-rescue quotes it in its FAQ rather than as the pricing note: that
      // page's note is about Meta's review, which Missed-Call Rescue has no
      // equivalent of. Either placement counts; saying something different
      // does not.
      const dmText = [dmRescue[lang].pricing.note, ...dmRescue[lang].faq.map(f => f.answer)].join(' ');
      expect(dmText, `dm-rescue ${lang}`).toContain(RESCUE_MODEL[lang]);
    }
  });
});
