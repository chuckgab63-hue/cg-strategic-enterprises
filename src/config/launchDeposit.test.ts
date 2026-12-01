import { describe, it, expect } from 'vitest';
import {
  DEPOSIT_URL_ES_VARS, DEPOSIT_URL_VARS, LAUNCH_DEPOSIT, PREFILLED_EMAIL_PARAM,
  SPOT_HELD, SPOT_PARAM, depositCheckoutUrl, depositLinkIn,
} from './launchDeposit';
import missedCallRescue from '../i18n/missedCallRescue';
import { KEPT_QUERY_PARAMS } from '../lib/analytics';

// The optional $19 launch deposit (Chuck, 2026-12-01).
//
// Two things are being guarded here, and they pull in opposite directions.
//
// The deposit is the ONE figure allowed anywhere near a Rescue app, so the
// tests that keep every other figure off the page (src/config/offers.test.ts)
// must not be loosened into "some dollar amounts are fine". These tests pin
// the one that is: every "$" in the deposit copy is this amount, in both
// languages, and the amount comes from the config rather than from a sentence
// somebody typed.
//
// And the deposit must be able to NOT EXIST. Until Chuck pastes his Stripe
// Payment Link into the environment there is no link to send anyone to, so
// there is no button and no copy offering one. That is the state the site
// ships in, so it is the state most of these cases describe.

const LANGS = ['en', 'es'] as const;
const LINK = 'https://buy.stripe.com/test_abc123';
const LINK_ES = 'https://buy.stripe.com/test_es456';

describe('the deposit amount', () => {
  it('states one figure, and the copy prints that one', () => {
    expect(LAUNCH_DEPOSIT.amount).toBe(19);
    expect(LAUNCH_DEPOSIT.display).toBe(`$${LAUNCH_DEPOSIT.amount}`);
    expect(LAUNCH_DEPOSIT.currency).toBe('USD');
  });

  it('is the only money in the deposit copy, in either language', () => {
    for (const lang of LANGS) {
      const d = missedCallRescue[lang].deposit;
      const copy = [
        d.optional, d.offer, d.button, d.decline,
        d.held.title, d.held.body,
        d.faq.question, d.faq.answer,
        d.notifyBody, d.closingBody,
      ].join(' \n ');
      // Each amount ends on a digit, so the comma after "$19," in the Spanish
      // sentence is punctuation rather than part of the figure.
      const AMOUNT = /\$\s?\d+(?:[.,]\d+)*/g;
      const amounts = copy.match(AMOUNT) ?? [];
      expect(amounts.length, `${lang} has no amount at all`).toBeGreaterThan(0);
      for (const amount of amounts) {
        expect(amount, `${lang} printed ${amount}`).toBe(LAUNCH_DEPOSIT.display);
      }
      // And no bare dollar sign left over once the amounts are taken out.
      expect(copy.replace(AMOUNT, ''), `${lang} stray $`).not.toContain('$');
      // No second figure smuggled in as words, either: this is a hold on a
      // place in the queue, not a plan, and no plan price is decided.
      expect(copy, `${lang} monthly`).not.toMatch(/\/mo\b|per month|al mes|mensuales? \$/i);
    }
  });

  it('says the three things it has to say, in both languages', () => {
    // Optional, refunded, credited. If any of these ever stops being true in
    // the copy it is also no longer true on /terms, which says the same three.
    const promises = {
      en: [/optional/i, /refundable|refunded/i, /first bill/i],
      es: [/opcional/i, /reembolsable|devuelve/i, /primera factura/i],
    };
    for (const lang of LANGS) {
      const d = missedCallRescue[lang].deposit;
      const copy = `${d.optional} ${d.offer} ${d.faq.answer} ${d.notifyBody} ${d.closingBody}`;
      for (const promise of promises[lang]) {
        expect(copy, `${lang} ${promise}`).toMatch(promise);
      }
    }
  });

  it('keeps the free copy free of it, so a build with no link says nothing about a deposit', () => {
    for (const lang of LANGS) {
      const t = missedCallRescue[lang];
      for (const [name, line] of [['notify.body', t.notify.body], ['closing.body', t.closing.body]] as const) {
        expect(line, `${lang} ${name}`).not.toContain('$');
        expect(line, `${lang} ${name}`).not.toMatch(/deposit|dep[óo]sito/i);
      }
    }
  });

  it('asks the deposit question under one id in both languages', () => {
    // Appended to the page's FAQ, and so to its FAQPage structured data, only
    // where there is a deposit. The id is the anchor, so it is shared.
    expect(missedCallRescue.en.deposit.faq.id).toBe('pay-to-join');
    expect(missedCallRescue.es.deposit.faq.id).toBe(missedCallRescue.en.deposit.faq.id);
    // It is not one of the six questions the page already asks.
    for (const lang of LANGS) {
      const ids = missedCallRescue[lang].faq.map(f => f.id);
      expect(ids, lang).not.toContain('pay-to-join');
    }
    // And the answer starts by saying no, because the question is "do I have
    // to pay" and the answer is that the list is free.
    expect(missedCallRescue.en.deposit.faq.answer).toMatch(/^No\./);
    expect(missedCallRescue.es.deposit.faq.answer).toMatch(/^No\./);
  });

  it('writes the Spanish copy differently, not word for word', () => {
    const en = missedCallRescue.en.deposit;
    const es = missedCallRescue.es.deposit;
    for (const key of ['optional', 'offer', 'button', 'decline', 'notifyBody', 'closingBody'] as const) {
      expect(es[key], key).not.toBe(en[key]);
      expect(es[key].length, key).toBeGreaterThan(10);
    }
  });
});

describe('the Payment Link comes from the environment', () => {
  it('is absent until a link is set, which is how the site ships', () => {
    for (const lang of LANGS) {
      expect(depositLinkIn({}, lang), lang).toBeNull();
      expect(depositLinkIn({ NEXT_PUBLIC_MCR_DEPOSIT_URL: '' }, lang), `${lang} empty`).toBeNull();
      expect(depositLinkIn({ NEXT_PUBLIC_MCR_DEPOSIT_URL: '   ' }, lang), `${lang} blank`).toBeNull();
    }
  });

  it('refuses anything that is not an https URL', () => {
    // This link takes a card number. A typo must mean no button, never a
    // button to somewhere else.
    for (const value of ['buy.stripe.com/abc', 'http://buy.stripe.com/abc', 'javascript:alert(1)', 'TODO', '/missed-call-rescue']) {
      expect(depositLinkIn({ NEXT_PUBLIC_MCR_DEPOSIT_URL: value }, 'en'), value).toBeNull();
    }
  });

  it('reads the English link for English, and for Spanish as a fallback', () => {
    const env = { NEXT_PUBLIC_MCR_DEPOSIT_URL: LINK };
    expect(depositLinkIn(env, 'en')).toBe(LINK);
    // One link that works beats a Spanish page with no deposit on it.
    expect(depositLinkIn(env, 'es')).toBe(LINK);
  });

  it('prefers the Spanish link for Spanish once there is one', () => {
    const env = { NEXT_PUBLIC_MCR_DEPOSIT_URL: LINK, NEXT_PUBLIC_MCR_DEPOSIT_URL_ES: LINK_ES };
    expect(depositLinkIn(env, 'es')).toBe(LINK_ES);
    expect(depositLinkIn(env, 'en')).toBe(LINK);
    // A Spanish link on its own still works, and does not leak into English.
    const esOnly = { NEXT_PUBLIC_MCR_DEPOSIT_URL_ES: LINK_ES };
    expect(depositLinkIn(esOnly, 'es')).toBe(LINK_ES);
    expect(depositLinkIn(esOnly, 'en')).toBeNull();
  });

  it('accepts the VITE_ spelling too, since that is Vite\'s own prefix', () => {
    expect(depositLinkIn({ VITE_MCR_DEPOSIT_URL: LINK }, 'en')).toBe(LINK);
    expect(depositLinkIn({ VITE_MCR_DEPOSIT_URL_ES: LINK_ES }, 'es')).toBe(LINK_ES);
    // NEXT_PUBLIC_ wins where both are set: that is the name Chuck pastes into.
    expect(depositLinkIn({ VITE_MCR_DEPOSIT_URL: LINK_ES, NEXT_PUBLIC_MCR_DEPOSIT_URL: LINK }, 'en')).toBe(LINK);
  });

  it('names the variables the way Vercel has to have them', () => {
    // Vite only inlines a variable whose name carries an allowed prefix, and
    // vite.config.ts allows exactly these two prefixes in both the main build
    // and the SSR build that pre-renders the HTML.
    for (const name of [...DEPOSIT_URL_VARS, ...DEPOSIT_URL_ES_VARS]) {
      expect(name, name).toMatch(/^(?:NEXT_PUBLIC_|VITE_)MCR_DEPOSIT_URL(?:_ES)?$/);
    }
  });
});

describe('the checkout link', () => {
  it('carries the address the visitor just typed, encoded once', () => {
    const url = new URL(depositCheckoutUrl(LINK, 'owner+jax@example.com'));
    expect(url.origin + url.pathname).toBe(LINK);
    expect(url.searchParams.get(PREFILLED_EMAIL_PARAM)).toBe('owner+jax@example.com');
    // "+" in an address is a real character, not a space. Decoding it back has
    // to give the address they typed, or Stripe pre-fills the wrong one.
    expect(url.toString()).not.toContain('owner+jax@example.com');
  });

  it('keeps a parameter the link already had', () => {
    const url = new URL(depositCheckoutUrl(`${LINK}?locale=es`, 'a@b.com'));
    expect(url.searchParams.get('locale')).toBe('es');
    expect(url.searchParams.get(PREFILLED_EMAIL_PARAM)).toBe('a@b.com');
  });

  it('sends no empty parameter when there is no address', () => {
    expect(depositCheckoutUrl(LINK, '')).toBe(`${LINK}`);
    expect(depositCheckoutUrl(LINK, '   ')).toBe(`${LINK}`);
  });

  it('trims what it is given', () => {
    const url = new URL(depositCheckoutUrl(LINK, '  a@b.com '));
    expect(url.searchParams.get(PREFILLED_EMAIL_PARAM)).toBe('a@b.com');
  });
});

describe('coming back from Stripe', () => {
  it('reads one flag, and the flag means nothing but "say thank you"', () => {
    expect(SPOT_PARAM).toBe('spot');
    expect(SPOT_HELD).toBe('held');
  });

  it('is not sent to analytics', () => {
    // src/lib/analytics.ts strips every query parameter except the campaign
    // tags, so a page view from the redirect is recorded as the bare path. If
    // someone adds `spot` to that list, this fails: whether a visitor paid is
    // not something to put in an analytics URL.
    expect(KEPT_QUERY_PARAMS).not.toContain(SPOT_PARAM);
  });

  it('thanks people in both languages, and names the refund route', () => {
    for (const lang of LANGS) {
      const held = missedCallRescue[lang].deposit.held;
      expect(held.title.length, lang).toBeGreaterThan(10);
      expect(`${held.title} ${held.body}`, lang).toMatch(lang === 'en' ? /refund/i : /reembolso/i);
      expect(`${held.title} ${held.body}`, lang).toMatch(/Missed-Call Rescue/);
    }
  });
});
