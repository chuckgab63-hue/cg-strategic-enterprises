// Projects listed under "What we're building next" on /skunkworks.
// Statuses are deliberate: don't upgrade one until it's true. No metrics,
// results, client names or launch dates here (the One Source link is the
// existing public case study). Each project's display text, in English and
// Spanish, lives in src/i18n/skunkworksProjects.ts under the same slug.
//
// 'ready' and 'in-use' are the shared statuses from src/config/featureStatus.ts,
// so a project labelled here reads the same as the matching feature on
// /pest-control. 'concept' and 'prototype' belong to this page alone.

import { MISSED_CALL_RESCUE_PATH } from './offers.ts';

export type ProjectStatus = 'concept' | 'prototype' | 'ready' | 'in-use';

export interface SkunkworksProject {
  slug: string;
  status: ProjectStatus;
  /** An internal page; its label is in the dictionary. */
  link?: { to: string };
}

export const SKUNKWORKS_PROJECTS: SkunkworksProject[] = [
  // The card's link goes to the offer page rather than the calculator: this is
  // the one project on this page a visitor can actually buy, and the offer page
  // links on to the calculator.
  //
  // 'ready' and not 'in-use': /missed-call-rescue sells it as built and switched
  // on within 14 days of a kickoff call, which is what 'ready' says. 'in-use'
  // claims a client is running their business on it in production today, and
  // that is a different sentence — move it the day that is true, not before.
  { slug: 'missed-call-rescue', status: 'ready', link: { to: MISSED_CALL_RESCUE_PATH } },
  // The Rescue suite: the self-serve tools, kept together and in this order so
  // they read as one family rather than five unrelated ideas. They all share
  // the same parts (one login, one dashboard, one bill), and every one of them
  // is a 'concept' until it is built -- including the two that have a
  // done-for-you sibling on this page that is further along.
  //
  // 'missed-call-rescue-self-serve' and 'ai-receptionist-self-serve' are NOT
  // the same product as 'missed-call-rescue' (ready) and
  // 'bilingual-voice-agent' (ready) above and below: those are the versions we
  // build and switch on, these are the ones an owner sets up alone. Do not
  // merge a pair or move a status across: the copy in both languages says
  // which is which, and the done-for-you card is the only one with a link.
  { slug: 'review-rescue', status: 'concept' },
  { slug: 'lead-rescue', status: 'concept' },
  { slug: 'missed-call-rescue-self-serve', status: 'concept' },
  { slug: 'ai-receptionist-self-serve', status: 'concept' },
  { slug: 'gbp-autopilot', status: 'concept' },
  { slug: 'field-tech-voice-notes', status: 'concept' },
  { slug: 'ai-for-software-without-an-api', status: 'concept' },
  { slug: 'ask-your-business-anything', status: 'concept' },
  { slug: 'training-in-a-box', status: 'prototype' },
  { slug: 'ai-search-visibility-monitor', status: 'concept' },
  { slug: 'photo-diagnosis-quote', status: 'in-use', link: { to: '/work/one-source-total-pest-control' } },
  // Ready, not in-use: all three are built, deployed and working in the
  // platform, and each is switched on for a client on the day they are ready.
  // They go to 'in-use' the day a client is running their business on one, and
  // not before.
  { slug: 'feature-switches', status: 'ready', link: { to: '/pest-control' } },
  { slug: 'digital-termite-contracts', status: 'ready', link: { to: '/pest-control' } },
  { slug: 'bilingual-voice-agent', status: 'ready' },
  { slug: 'proposal-autopilot', status: 'concept' },
];

/** The contact-form `source` for a pilot inquiry, e.g. "skunkworks-missed-call-rescue". */
export const pilotLeadSource = (slug: string) => `skunkworks-${slug}`;
