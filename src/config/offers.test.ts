import { describe, it, expect } from 'vitest';
import {
  MISSED_CALL_RESCUE as OFFER, MISSED_CALL_RESCUE_PATH, type InclusionKey,
} from './offers';
import missedCallRescue, { MISSED_CALL_RESCUE_WAITLIST_SOURCE } from '../i18n/missedCallRescue';
import home from '../i18n/home';
import { RESCUE_MODEL } from '../i18n/rescueModel';
import { findRoute } from '../i18n/meta';
import { pageFileFor } from '../pageFiles';
import { watchPageFor } from './watchPages';
import { TRANSCRIPTS } from '../i18n/videoTranscripts';

// REWRITTEN 2026-12-01, when Missed-Call Rescue stopped being a done-for-you
// offer. These tests used to assert the price was $497 and $149 and that both
// languages printed it. They now assert the opposite: that no figure for this
// product exists anywhere in the config, the copy, the head or the homepage
// card, and that nothing calls it an AI receptionist.
//
// That inversion is the point. The old tests would have caught a price
// changing by accident; these catch one coming back. They have to be relaxed
// deliberately, by whoever lands the real plan, rather than quietly passing
// the day a figure reappears.
//
// The optional $19 launch deposit (2026-12-01) did NOT relax any of it.
// `pageText` below is the page as it stands with no Payment Link configured,
// which is how the site ships, and it still has to contain no "$" at all. The
// deposit copy is a second set of strings under `deposit`, tested at the
// bottom of this file against every rule here except the dollar sign, and in
// src/config/launchDeposit.test.ts for the figure itself.

const LANGS = ['en', 'es'] as const;

/** Every retired figure, as a bare string, from both Rescue products and the bundle. */
const RETIRED_FIGURES = ['497', '149', '397', '129', '697', '199', '197'];

/**
 * Claims that would make this product sound like a voice product.
 *
 * "voicemail" is deliberately NOT in here: the whole pitch is that a missed
 * call does not end at voicemail, so the page has to be able to say the word.
 * What it may not say is that anything answers, picks up or asks — and the
 * negated forms ("it never picks up") are allowed, which is why each pattern
 * needs a subject-ish verb phrase rather than a bare keyword.
 *
 * "receptionist" is handled separately, sentence by sentence: the page is
 * allowed to say that the AI receptionist is a DIFFERENT product of ours, and
 * should, because that is the confusion this rewrite exists to clear up.
 */
const VOICE_WORDS = new RegExp([
  'answers (?:the|your) (?:call|calls|phone)',
  'answer (?:the|your) (?:call|calls|phone) for you',
  'picks up (?:the|your) (?:call|calls|phone) for you',
  'asks the caller',
  'contesta (?:la llamada|las llamadas|el tel[eé]fono)',
  'le pregunta a quien llama',
].join('|'), 'i');

const RECEPTIONIST = /receptionist|recepcionista/i;
/** What a sentence naming the receptionist has to also say: that it is not this. */
const DISCLAIMS = /different product|otro producto|is the text-only one|solo manda mensajes/i;

/** Every sentence in `text` that names a receptionist without disowning it. */
function receptionistClaims(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+/)
    .filter(sentence => RECEPTIONIST.test(sentence) && !DISCLAIMS.test(sentence));
}

/**
 * The page's statements, with its questions taken out.
 *
 * The FAQ asks "Does it answer the phone?" on purpose, because that is what
 * someone arriving from the old page wants to know, and the answer is "No." A
 * question is not a claim, so the claim checks below read this rather than the
 * whole page. Everything else — the intro, the items, the answers — stays in.
 */
function claimsOnly(text: string): string {
  return text
    .split(/(?<=[.!?])\s+|\n/)
    .filter(sentence => !sentence.trim().endsWith('?'))
    .join(' ');
}

/** All the copy a visitor reads on the page, in one string. */
function pageText(lang: (typeof LANGS)[number]): string {
  const t = missedCallRescue[lang];
  return [
    t.eyebrow, t.title, t.intro, t.ctaNotify,
    ...t.problem.cards,
    t.who.title, t.who.body,
    t.how.title, ...t.how.steps.flatMap(s => [s.title, s.body]),
    t.included.title, t.included.intro, t.included.a2pNote, t.included.finePrint,
    ...Object.values(t.included.items).flatMap(i => [i.title, i.body]),
    t.pricing.title, t.pricing.trial, t.pricing.selfServe, t.pricing.textBack, t.pricing.note,
    t.notify.title, t.notify.body, t.notify.initialMessage,
    ...Object.values(t.notify.form),
    t.dmCrossLink.text,
    t.calculator.title, t.calculator.body, t.calculator.link,
    t.proof.title, t.proof.body, t.proof.link.label,
    t.faqTitle, ...t.faq.flatMap(f => [f.question, f.answer]),
    t.closing.title, t.closing.body,
    t.breadcrumbs.here,
    t.schema.name, t.schema.serviceType, t.schema.audience,
  ].join(' \n ');
}

/** The route's title and description, both languages' worth for one language. */
function headText(lang: (typeof LANGS)[number]): string {
  const route = findRoute(MISSED_CALL_RESCUE_PATH);
  return `${route?.meta[lang].title} ${route?.meta[lang].description}`;
}

describe('Missed-Call Rescue states no price', () => {
  it('has no price field left in the config', () => {
    const offer = OFFER as Record<string, unknown>;
    for (const field of ['setupPrice', 'monthlyPrice', 'fromMonthlyPrice', 'price', 'liveInDays', 'upgradeCreditDays']) {
      expect(offer[field], field).toBeUndefined();
    }
    expect(OFFER.trialDays).toBe(7);
  });

  it('exports no money formatter and no currency any more', async () => {
    // Removed with the prices. A money formatter sitting in the file the
    // Rescue pages import is how a figure finds its way back in.
    const mod = await import('./offers') as Record<string, unknown>;
    expect(mod.offerMoney).toBeUndefined();
    expect(mod.OFFER_CURRENCY).toBeUndefined();
  });

  it('prints no dollar sign and none of the retired figures, in either language', () => {
    for (const lang of LANGS) {
      const all = `${pageText(lang)} ${headText(lang)}`;
      expect(all, `${lang} dollar sign`).not.toContain('$');
      for (const figure of RETIRED_FIGURES) {
        expect(all, `${lang} ${figure}`).not.toContain(figure);
      }
    }
  });

  it('describes the model with the one shared sentence, which carries no number', () => {
    for (const lang of LANGS) {
      expect(missedCallRescue[lang].pricing.note, lang).toBe(RESCUE_MODEL[lang]);
      // The trial length is the one number the page may state, and it is not
      // in this sentence: "7-day free trial" is a tile of its own.
      expect(RESCUE_MODEL[lang], lang).not.toMatch(/\d/);
    }
  });

  it('carries no Offer in the page schema', () => {
    const schema = missedCallRescue.en.schema as Record<string, unknown>;
    for (const field of ['setupOffer', 'monthlyOffer', 'offers', 'price']) {
      expect(schema[field], field).toBeUndefined();
    }
  });
});

describe('Missed-Call Rescue is a text-back app, not a receptionist', () => {
  it('never claims it answers a call or picks up the phone', () => {
    for (const lang of LANGS) {
      expect(claimsOnly(pageText(lang)), lang).not.toMatch(VOICE_WORDS);
      expect(claimsOnly(headText(lang)), `${lang} head`).not.toMatch(VOICE_WORDS);
    }
  });

  it('names a receptionist only to say it is a different product', () => {
    // The AI receptionist is Alex, on /answering-service. Conflating the two
    // is the mistake this page spent a fortnight making, so the page may use
    // the word exactly once per sentence that disowns it — and nowhere else.
    for (const lang of LANGS) {
      expect(receptionistClaims(pageText(lang)), lang).toEqual([]);
      expect(receptionistClaims(headText(lang)), `${lang} head`).toEqual([]);
    }
  });

  it('says plainly that it is text only and never rings anyone', () => {
    for (const lang of LANGS) {
      const item = missedCallRescue[lang].included.items.textOnly;
      const all = `${item.title} ${item.body}`;
      expect(all, lang).toMatch(lang === 'en' ? /text only/i : /solo mensajes de texto/i);
      expect(all, lang).toMatch(lang === 'en' ? /does not place calls/i : /no hace llamadas/i);
    }
    // And it is a question in the FAQ, where someone looking for a voice bot
    // will actually look.
    for (const lang of LANGS) {
      const faq = missedCallRescue[lang].faq.find(f => f.id === 'does-it-answer-calls');
      expect(faq, lang).toBeTruthy();
      expect(faq!.answer, lang).toMatch(lang === 'en' ? /^No\./ : /^No\./);
    }
  });

  it('keeps the title short enough for a search result and names what it does', () => {
    const route = findRoute(MISSED_CALL_RESCUE_PATH);
    for (const lang of LANGS) {
      const title = route!.meta[lang].title;
      expect(title.length, `${lang} ${title.length} chars`).toBeLessThanOrEqual(65);
      expect(title, lang).toContain('Missed-Call Rescue');
    }
  });
});

describe('the done-for-you offer is gone from the page', () => {
  it('promises no timeline and no setup, in either language', () => {
    for (const lang of LANGS) {
      const all = `${pageText(lang)} ${headText(lang)}`;
      expect(all, `${lang} 14 days`).not.toMatch(/14 d(?:ays|ías)/i);
      expect(all, `${lang} we set it up`).not.toMatch(/we set (?:it|you) up|nosotros lo (?:configuramos|instalamos)/i);
      expect(all, `${lang} kickoff`).not.toMatch(/kickoff|llamada inicial/i);
      expect(all, `${lang} setup fee`).not.toMatch(/setup fee|cuota de instalaci[oó]n|de instalaci[oó]n/i);
    }
  });

  it('shows no phone number and no booking link', () => {
    // The (904) line reaches Alex, not this app. The site header still shows
    // it as the company number, which is a different claim.
    for (const lang of LANGS) {
      const all = pageText(lang);
      expect(all, `${lang} phone`).not.toMatch(/904|\(\d{3}\)/);
      expect(all, `${lang} booking`).not.toMatch(/cal\.com|book a|agende una llamada/i);
    }
  });

  it('describes a setup the customer does themselves', () => {
    for (const lang of LANGS) {
      const steps = missedCallRescue[lang].how.steps.map(s => s.title).join(' ');
      expect(steps, lang).toMatch(lang === 'en' ? /^You /i : /^Usted /i);
    }
  });

  it('names no price on the home services grid, and carries no badge at all', () => {
    for (const lang of LANGS) {
      const cards = home[lang].services.cards;
      const [first, second] = cards;
      expect(first.path, lang).toBe(MISSED_CALL_RESCUE_PATH);
      expect(second.path, lang).toBe('/dm-rescue');
      // No badge anywhere in the grid: the badge existed to carry the setup
      // fee, and there is no fee on any card now.
      expect(cards.some(card => card.badge), lang).toBe(false);
      for (const card of cards) {
        expect(card.body, `${lang} ${card.path}`).not.toContain('$');
      }
      expect(first.body, lang).not.toMatch(VOICE_WORDS);
      expect(receptionistClaims(first.body), lang).toEqual([]);
    }
    expect(home.es.services.cards[0].body).not.toBe(home.en.services.cards[0].body);
  });
});

describe('the Missed-Call Rescue page itself', () => {
  it('has a route, a page file and a title in both languages', () => {
    expect(MISSED_CALL_RESCUE_PATH).toBe('/missed-call-rescue');
    expect(pageFileFor(MISSED_CALL_RESCUE_PATH)).toBe('MissedCallRescue');
    // Moved on 2026-12-01, when the product and the whole page changed.
    expect(findRoute(MISSED_CALL_RESCUE_PATH)?.lastmod).toBe('2026-12-01');
  });

  it('has a social card per language, and neither is the retired one', () => {
    // Between 2026-12-01 and the re-cut this route carried no `og` block at
    // all, because the only card showed "$497 setup", "$149/mo" and "AI
    // receptionist". Both cards are redrawn now, from
    // design/og/missed-call-rescue{,-es}.html.
    const og = findRoute(MISSED_CALL_RESCUE_PATH)?.og;
    expect(og?.image).toEqual({
      en: '/og/missed-call-rescue.jpg',
      es: '/og/missed-call-rescue-es.jpg',
    });
    // Nothing can test what is drawn in a JPEG, but the alt is written from
    // the same card and must describe the same thing the page claims.
    for (const lang of LANGS) {
      const alt = og!.alt[lang];
      expect(alt, lang).not.toMatch(/\$|497|149/);
      expect(receptionistClaims(alt), lang).toEqual([]);
      expect(alt, lang).not.toMatch(/14 d(?:ays|ías)/i);
    }
  });

  it('tags the launch form so a waitlist signup reads as one', () => {
    expect(MISSED_CALL_RESCUE_WAITLIST_SOURCE).toBe('missed-call-rescue-waitlist');
    for (const lang of LANGS) {
      expect(missedCallRescue[lang].notify.form.submitLabel, lang).toBeTruthy();
      expect(missedCallRescue[lang].notify.initialMessage, lang).toContain('Missed-Call Rescue');
    }
  });

  it('has a watch page again, on the re-cut clip', () => {
    const page = watchPageFor('missed-call-rescue-demo');
    expect(page?.video.en.mp4).toBe('/videos/missed-call-rescue-hero.mp4');
    expect(page?.video.es?.mp4).toBe('/videos/missed-call-rescue-hero-es.mp4');
    // It asks for the waitlist rather than a call: there is nothing to book.
    expect(page?.cta).toBe('notify');
    expect(findRoute('/videos/missed-call-rescue-demo')).toBeTruthy();
    expect(pageFileFor('/videos/missed-call-rescue-demo')).toBe('VideoWatch');
  });

  it('plays a clip whose own words carry no price and no receptionist', () => {
    // The clip is the one thing on this page that copy edits cannot reach, so
    // its transcript is checked like copy. These strings are regenerated
    // verbatim from the .vtt files, so this is really a test of the recording.
    for (const [lang, cues] of [['en', TRANSCRIPTS.missedCallRescueEn], ['es', TRANSCRIPTS.missedCallRescueEs]] as const) {
      const all = cues.join(' ');
      expect(all, `${lang} dollar`).not.toContain('$');
      for (const figure of RETIRED_FIGURES) expect(all, `${lang} ${figure}`).not.toContain(figure);
      expect(receptionistClaims(all), lang).toEqual([]);
      expect(all, `${lang} 14 days`).not.toMatch(/14 d(?:ays|ías)/i);
      expect(all, `${lang} phone`).not.toMatch(/904/);
      // And it says the one thing people most often get wrong about it.
      expect(all, lang).toMatch(lang === 'en' ? /never rings anyone/i : /nunca llama a nadie/i);
    }
  });

  it('describes every inclusion in both languages, and differently', () => {
    for (const { key } of OFFER.inclusions) {
      for (const lang of LANGS) {
        const item = missedCallRescue[lang].included.items[key as InclusionKey];
        expect(item.title.length, `${lang} ${key}`).toBeGreaterThan(10);
        expect(item.body.length, `${lang} ${key}`).toBeGreaterThan(30);
      }
      expect(missedCallRescue.es.included.items[key].body).not.toBe(missedCallRescue.en.included.items[key].body);
    }
  });

  it('lists each inclusion once, with the carrier note on text-back alone', () => {
    const keys = OFFER.inclusions.map(i => i.key);
    expect(keys.length).toBe(6);
    expect(new Set(keys).size).toBe(keys.length);
    expect(OFFER.inclusions.filter(i => i.note === 'a2p').map(i => i.key)).toEqual(['textBack']);
  });

  it('gives the carrier texting wait as a range, low end first, never a date', () => {
    const [from, to] = OFFER.textBackApprovalWeeks;
    expect(from).toBeGreaterThan(0);
    expect(to).toBeGreaterThan(from);
    for (const lang of LANGS) {
      expect(missedCallRescue[lang].included.a2pNote, lang).toContain(String(from));
      expect(missedCallRescue[lang].included.a2pNote, lang).toContain(String(to));
    }
  });

  it('keeps the fair-use note free of any number, because there is not one yet', () => {
    for (const lang of LANGS) {
      expect(missedCallRescue[lang].included.finePrint, lang).not.toMatch(/\d/);
    }
  });

  it('asks the six agreed questions, under the same ids in both languages', () => {
    const ids = [
      'keep-my-number', 'i-answer-myself', 'does-it-answer-calls',
      'text-back-start', 'spanish', 'when-can-i-get-it',
    ];
    for (const lang of LANGS) {
      expect(missedCallRescue[lang].faq.map(f => f.id), lang).toEqual(ids);
      for (const item of missedCallRescue[lang].faq) {
        expect(item.question.length, `${lang} ${item.id}`).toBeGreaterThan(10);
        expect(item.answer.length, `${lang} ${item.id}`).toBeGreaterThan(40);
      }
    }
  });

  it('sends the Spanish proof link to a page that has the section it names', () => {
    // The narrated tour is English only (src/components/TourVideo.tsx), so only
    // the English copy may point at #tour.
    expect(missedCallRescue.en.proof.link.path).toBe('/pest-control#tour');
    expect(missedCallRescue.es.proof.link.path).toBe('/pest-control');
  });
});

describe('the optional launch deposit obeys every rule but the dollar sign', () => {
  /** Every sentence the deposit adds to the page, in one string. */
  function depositText(lang: (typeof LANGS)[number]): string {
    const d = missedCallRescue[lang].deposit;
    return [
      d.optional, d.offer, d.button, d.decline,
      d.held.title, d.held.body,
      d.faq.question, d.faq.answer,
      d.notifyBody, d.closingBody,
    ].join(' \n ');
  }

  it('brings back none of the retired figures', () => {
    // $19 is a refundable hold on a place in the queue. $497, $149 and the
    // bundle's numbers were the done-for-you offer, and a deposit is not a
    // doorway for them to come back through.
    for (const lang of LANGS) {
      const all = depositText(lang);
      for (const figure of RETIRED_FIGURES) {
        expect(all, `${lang} ${figure}`).not.toContain(figure);
      }
    }
  });

  it('still never says the app answers a call, or calls itself a receptionist', () => {
    for (const lang of LANGS) {
      expect(claimsOnly(depositText(lang)), lang).not.toMatch(VOICE_WORDS);
      expect(receptionistClaims(depositText(lang)), lang).toEqual([]);
    }
  });

  it('promises no date, no setup and no phone call', () => {
    for (const lang of LANGS) {
      const all = depositText(lang);
      expect(all, `${lang} 14 days`).not.toMatch(/14 d(?:ays|ías)/i);
      expect(all, `${lang} we set it up`).not.toMatch(/we set (?:it|you) up|nosotros lo (?:configuramos|instalamos)/i);
      expect(all, `${lang} phone`).not.toMatch(/904|\(\d{3}\)/);
      expect(all, `${lang} booking`).not.toMatch(/cal\.com|book a|agende una llamada/i);
      // Paying does not buy a launch date, and the copy must not imply one.
      expect(all, `${lang} launch date`).not.toMatch(/launch(?:es|ing)? (?:on|in) |sale el \d|en enero|in January/i);
    }
  });

  it('leaves the head and the social card alone', () => {
    // The deposit is a thing you can do once you are on the page. It is not a
    // search result and it is not a social card: no figure belongs in either,
    // because both outlive the offer.
    for (const lang of LANGS) {
      expect(headText(lang), `${lang} head`).not.toContain('$');
      expect(findRoute(MISSED_CALL_RESCUE_PATH)!.og!.alt[lang], `${lang} alt`).not.toContain('$');
    }
  });

  it('makes a seven-question FAQ with no repeated id', () => {
    // What the page renders once a Payment Link is set.
    for (const lang of LANGS) {
      const items = [...missedCallRescue[lang].faq, missedCallRescue[lang].deposit.faq];
      const ids = items.map(f => f.id);
      expect(ids.length, lang).toBe(7);
      expect(new Set(ids).size, lang).toBe(7);
      expect(ids.at(-1), lang).toBe('pay-to-join');
    }
  });
});
