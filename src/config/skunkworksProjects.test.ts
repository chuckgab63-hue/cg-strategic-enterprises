import { describe, it, expect } from 'vitest';
import { SKUNKWORKS_PROJECTS, pilotLeadSource, type ProjectStatus } from './skunkworksProjects';
import { MISSED_CALL_RESCUE_PATH } from './offers';
import copy from '../i18n/skunkworksProjects';

describe('SKUNKWORKS_PROJECTS', () => {
  it('keeps each project at its agreed status', () => {
    const statuses = Object.fromEntries(SKUNKWORKS_PROJECTS.map(p => [p.slug, p.status]));
    expect(statuses).toEqual({
      'missed-call-rescue': 'ready',
      'review-rescue': 'concept',
      'lead-rescue': 'concept',
      'missed-call-rescue-self-serve': 'concept',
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

  it('sends the Missed-Call Rescue card to the offer page', () => {
    // The one project here a visitor can buy, so the card links to the offer
    // rather than to the calculator — and its label has to name that page, not
    // the calculator it used to open (src/i18n/skunkworksProjects.ts).
    const project = SKUNKWORKS_PROJECTS.find(p => p.slug === 'missed-call-rescue');
    expect(project?.link?.to).toBe(MISSED_CALL_RESCUE_PATH);
    for (const lang of ['en', 'es'] as const) {
      expect(copy[lang].projects['missed-call-rescue'].linkLabel, lang).toContain('Missed-Call Rescue');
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

// The Rescue suite: the five self-serve tools. These tests are what stops the
// page quietly claiming one of them is further along than it is, and what
// stops the two self-serve cards from being mistaken for the done-for-you
// versions they sit next to.
describe('the Rescue suite', () => {
  const RESCUE_SUITE = [
    'review-rescue',
    'lead-rescue',
    'missed-call-rescue-self-serve',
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

  it('keeps the five together, straight after Missed-Call Rescue', () => {
    const slugs = SKUNKWORKS_PROJECTS.map(p => p.slug);
    const start = slugs.indexOf('missed-call-rescue') + 1;
    expect(slugs.slice(start, start + RESCUE_SUITE.length)).toEqual(RESCUE_SUITE);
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

  it('keeps the done-for-you siblings as they were', () => {
    // The self-serve cards are additions, not replacements: the versions we
    // build and switch on stay 'ready' and keep their own copy.
    const statuses = Object.fromEntries(SKUNKWORKS_PROJECTS.map(p => [p.slug, p.status]));
    expect(statuses['missed-call-rescue']).toBe('ready');
    expect(statuses['bilingual-voice-agent']).toBe('ready');
  });

  it('says in both languages which sibling is self-serve and which is not', () => {
    for (const lang of ['en', 'es'] as const) {
      const selfServe = copy[lang].projects['missed-call-rescue-self-serve'];
      const receptionist = copy[lang].projects['ai-receptionist-self-serve'];
      const doneForYou = copy[lang].projects['missed-call-rescue'].title;
      const voiceAgent = copy[lang].projects['bilingual-voice-agent'].title;
      // Each self-serve card names the done-for-you one it is not, so the two
      // cards cannot be read as the same thing at two statuses.
      expect(selfServe.description, lang).toContain(doneForYou);
      expect(receptionist.description, lang).toContain(voiceAgent);
      expect(selfServe.title, lang).not.toBe(doneForYou);
      expect(receptionist.title, lang).not.toBe(voiceAgent);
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

  it('mentions texting registration on the self-serve missed-call card', () => {
    for (const lang of ['en', 'es'] as const) {
      const note = copy[lang].projects['missed-call-rescue-self-serve'].note;
      expect(note, `${lang} note`).toBeTruthy();
      expect(note, lang).toMatch(lang === 'en' ? /carriers/i : /operadores/i);
      // Plain language, not legal shorthand: 'A2P' belongs on the
      // done-for-you card's note, not on the one an owner reads while
      // signing themselves up.
      expect(note, lang).not.toMatch(/A2P|10DLC/);
    }
  });

  it('names no price, date or metric on a Rescue-suite card', () => {
    // The honesty rules from both file headers, as a test. Figures and dates
    // live on the offer pages; nothing on this page may carry them.
    for (const lang of ['en', 'es'] as const) {
      for (const slug of RESCUE_SUITE) {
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

  it('does not sell DM Rescue from this page', () => {
    // Its public pages are on a held branch until launch. The intro may say it
    // is coming; it may not link it or call it available, and it carries no
    // price. When it launches, add the link where both markers say to.
    for (const lang of ['en', 'es'] as const) {
      const suite = copy[lang].rescueSuite as { heading: string; body: string[]; linkLabel?: string };
      const all = [suite.heading, ...suite.body].join(' ');
      expect(all, lang).not.toMatch(/\$\d|\d+\s*%/);
      expect(suite.linkLabel, `${lang} link label`).toBeUndefined();
      expect(SKUNKWORKS_PROJECTS.some(p => p.link?.to === '/dm-rescue'), lang).toBe(false);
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
