import { describe, it, expect } from 'vitest';
import { SKUNKWORKS_PROJECTS, pilotLeadSource, type ProjectStatus } from './skunkworksProjects';
import copy from '../i18n/skunkworksProjects';
import { RESCUE_MODEL } from '../i18n/rescueModel';

describe('SKUNKWORKS_PROJECTS', () => {
  it('keeps each project at its agreed status', () => {
    const statuses = Object.fromEntries(SKUNKWORKS_PROJECTS.map(p => [p.slug, p.status]));
    expect(statuses).toEqual({
      // 'prototype' since 2026-12-01: the two Missed-Call Rescue cards (a
      // 'ready' done-for-you one and a 'concept' self-serve one) became one
      // card for the one product that is left, which is an app in
      // development. 'ready' would claim it can be switched on today.
      'missed-call-rescue': 'prototype',
      'review-rescue': 'concept',
      'lead-rescue': 'concept',
      'ai-receptionist-self-serve': 'concept',
      'gbp-autopilot': 'concept',
      'field-tech-voice-notes': 'concept',
      'ai-for-software-without-an-api': 'concept',
      'ask-your-business-anything': 'concept',
      'training-in-a-box': 'prototype',
      'ai-search-visibility-monitor': 'concept',
      'photo-diagnosis-quote': 'in-use',
      'feature-switches': 'ready',
      'digital-termite-contracts': 'ready',
      'bilingual-voice-agent': 'ready',
      'proposal-autopilot': 'concept',
    });
  });

  it('only links to pages on this site', () => {
    for (const p of SKUNKWORKS_PROJECTS) {
      if (p.link) expect(p.link.to).toMatch(/^\/[a-z0-9/-]+$/);
    }
  });

  it('offers no link from the Missed-Call Rescue card, and no label either', () => {
    // It used to link to /missed-call-rescue, which was an offer page. That
    // page sells nothing now, so the card is a card: no link, and no label in
    // either language that a reader could take for one.
    const project = SKUNKWORKS_PROJECTS.find(p => p.slug === 'missed-call-rescue');
    expect(project?.link).toBeUndefined();
    for (const lang of ['en', 'es'] as const) {
      expect(copy[lang].projects['missed-call-rescue'].linkLabel, lang).toBeUndefined();
    }
  });

  it('has text for every project in both languages, and no extras', () => {
    const slugs = SKUNKWORKS_PROJECTS.map(p => p.slug).sort();
    for (const lang of ['en', 'es'] as const) {
      expect(Object.keys(copy[lang].projects).sort(), lang).toEqual(slugs);
      for (const p of SKUNKWORKS_PROJECTS) {
        const text = copy[lang].projects[p.slug];
        expect(text.title && text.hook && text.description, `${lang} ${p.slug}`).toBeTruthy();
        expect(Boolean(text.linkLabel), `${lang} ${p.slug} link label`).toBe(Boolean(p.link));
      }
    }
  });
});

// The Rescue suite: the self-serve tools. These tests are what stops the page
// quietly claiming one of them is further along than it is, and what stops the
// AI receptionist card from being read as either of the two products it is
// not — Missed-Call Rescue, which never answers a call, or the Bilingual Voice
// Agent, which we build.
describe('the Rescue suite', () => {
  // Missed-Call Rescue leads it now and is the one card past 'concept', so it
  // is checked on its own below rather than inside this list.
  const RESCUE_SUITE = [
    'review-rescue',
    'lead-rescue',
    'ai-receptionist-self-serve',
    'gbp-autopilot',
  ];

  it('lists every slug once, with a valid status', () => {
    const slugs = SKUNKWORKS_PROJECTS.map(p => p.slug);
    expect(new Set(slugs).size, 'duplicate slug').toBe(slugs.length);
    const valid: ProjectStatus[] = ['concept', 'prototype', 'ready', 'in-use'];
    for (const p of SKUNKWORKS_PROJECTS) {
      expect(valid, p.slug).toContain(p.status);
    }
  });

  it('keeps the suite together, straight after Missed-Call Rescue', () => {
    const slugs = SKUNKWORKS_PROJECTS.map(p => p.slug);
    expect(slugs[0], 'the suite leads the page').toBe('missed-call-rescue');
    expect(slugs.slice(1, 1 + RESCUE_SUITE.length)).toEqual(RESCUE_SUITE);
  });

  it('holds every one of them at concept, and offers no link', () => {
    // Nothing in the suite is built yet. A card here goes to 'prototype' or
    // beyond on the day that is true, and not to sell it sooner.
    for (const slug of RESCUE_SUITE) {
      const project = SKUNKWORKS_PROJECTS.find(p => p.slug === slug);
      expect(project?.status, slug).toBe('concept');
      expect(project?.link, slug).toBeUndefined();
    }
  });

  it('keeps the one done-for-you sibling as it was', () => {
    // The Bilingual Voice Agent is the version we build and switch on, and it
    // is NOT affected by the Rescue decision: it stays 'ready'. The industry
    // builds it belongs to are still done-for-you.
    const statuses = Object.fromEntries(SKUNKWORKS_PROJECTS.map(p => [p.slug, p.status]));
    expect(statuses['bilingual-voice-agent']).toBe('ready');
  });

  it('says in both languages that the AI receptionist is neither of its neighbours', () => {
    for (const lang of ['en', 'es'] as const) {
      const receptionist = copy[lang].projects['ai-receptionist-self-serve'];
      const voiceAgent = copy[lang].projects['bilingual-voice-agent'].title;
      const textBack = copy[lang].projects['missed-call-rescue'].title;
      // It names the done-for-you version it is not, so the two cards cannot
      // be read as the same thing at two statuses...
      expect(receptionist.description, lang).toContain(voiceAgent);
      expect(receptionist.title, lang).not.toBe(voiceAgent);
      // ...and it names Missed-Call Rescue too, because that is the card most
      // likely to be mistaken for it now that both are self-serve apps in the
      // same suite. One answers the phone out loud; the other never does.
      expect(receptionist.description, lang).toContain(textBack);
    }
  });

  it('says on the Missed-Call Rescue card that it never calls or answers', () => {
    // The single most important sentence on the card, in both languages: this
    // is text-back, not a voice bot, and not the AI receptionist two cards
    // down. Nothing about it may imply a call.
    for (const lang of ['en', 'es'] as const) {
      const text = copy[lang].projects['missed-call-rescue'];
      const all = `${text.hook} ${text.description}`;
      expect(all, lang).toMatch(lang === 'en' ? /text only/i : /solo mensajes de texto/i);
      expect(all, lang).toMatch(lang === 'en' ? /never calls anyone/i : /nunca llama a nadie/i);
      expect(all, `${lang} must not promise a callback`).not.toMatch(
        lang === 'en' ? /\bcallback\b|calls (?:the caller|them) back/i : /devuelve la llamada|devoluci\u00f3n de llamada/i);
      expect(text.description, `${lang} must not claim a receptionist`).not.toMatch(/receptionist|recepcionista/i);
    }
  });

  it('asks every customer for the review, in both languages', () => {
    // No review gating: Google prohibits sending only the happy customers to
    // the review page, so the card has to say the ask goes to everyone.
    for (const lang of ['en', 'es'] as const) {
      const text = copy[lang].projects['review-rescue'];
      expect(text.note, `${lang} review-rescue note`).toBeTruthy();
      expect(text.note, lang).toMatch(/Google/);
      expect(`${text.description} ${text.note}`, lang).toMatch(lang === 'en' ? /every customer/i : /todos los clientes/i);
    }
  });

  it('mentions texting registration on the missed-call card', () => {
    for (const lang of ['en', 'es'] as const) {
      const note = copy[lang].projects['missed-call-rescue'].note;
      expect(note, `${lang} note`).toBeTruthy();
      expect(note, lang).toMatch(lang === 'en' ? /carriers/i : /operadores/i);
      // Plain language, not legal shorthand: 'A2P' and '10DLC' belong in the
      // FAQ on /missed-call-rescue, not on a card an owner skims.
      expect(note, lang).not.toMatch(/A2P|10DLC/);
    }
  });

  it('names no price, date or metric on a Rescue-suite card', () => {
    // The honesty rules from both file headers, as a test. Figures and dates
    // live on the offer pages; nothing on this page may carry them.
    for (const lang of ['en', 'es'] as const) {
      for (const slug of [...RESCUE_SUITE, 'missed-call-rescue']) {
        const text = copy[lang].projects[slug];
        const all = [text.title, text.hook, text.description, text.note ?? ''].join(' ');
        expect(all, `${lang} ${slug}`).not.toMatch(/\$\d|\d+\s*%|\b\d{4}\b/);
      }
    }
  });
});

describe('the Rescue suite intro', () => {
  it('has a heading and paragraphs in both languages', () => {
    for (const lang of ['en', 'es'] as const) {
      const suite = copy[lang].rescueSuite;
      expect(suite.heading, lang).toBeTruthy();
      expect(suite.body.length, lang).toBeGreaterThan(0);
      for (const para of suite.body) expect(para.trim(), lang).toBeTruthy();
    }
  });

  it('does not sell either Rescue app from this page', () => {
    // DM Rescue's own app pages are on a held branch until Meta approves, and
    // Missed-Call Rescue is in development. The intro may say they are coming;
    // it may not link them, call either available, or carry a price. When one
    // launches, add the link where both markers say to.
    for (const lang of ['en', 'es'] as const) {
      const suite = copy[lang].rescueSuite as { heading: string; body: string[]; linkLabel?: string };
      const all = [suite.heading, ...suite.body].join(' ');
      expect(all, lang).not.toMatch(/\$\d|\d+\s*%/);
      expect(suite.linkLabel, `${lang} link label`).toBeUndefined();
      for (const path of ['/dm-rescue', '/missed-call-rescue']) {
        expect(SKUNKWORKS_PROJECTS.some(p => p.link?.to === path), `${lang} ${path}`).toBe(false);
      }
    }
  });

  it('states the commercial model once, from the one shared sentence', () => {
    // On its own or bundled, monthly or annual, priced at launch — the exact
    // sentence /missed-call-rescue and /dm-rescue say, so the three pages
    // cannot drift. src/config/rescueModel.test.ts checks the sentence itself.
    for (const lang of ['en', 'es'] as const) {
      expect(copy[lang].rescueSuite.body, lang).toContain(RESCUE_MODEL[lang]);
    }
  });
});

describe('pilotLeadSource', () => {
  it('tags pilot inquiries by project slug', () => {
    expect(pilotLeadSource('missed-call-rescue')).toBe('skunkworks-missed-call-rescue');
    expect(pilotLeadSource('gbp-autopilot')).toBe('skunkworks-gbp-autopilot');
  });

  it('tags every project on the page, including the new concepts', () => {
    for (const p of SKUNKWORKS_PROJECTS) {
      expect(pilotLeadSource(p.slug), p.slug).toBe(`skunkworks-${p.slug}`);
    }
  });
});
