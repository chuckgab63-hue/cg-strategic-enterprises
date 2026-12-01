// Projects listed under "What we're building next" on /skunkworks.
// Statuses are deliberate: don't upgrade one until it's true. No metrics,
// results, client names or launch dates here (the One Source link is the
// existing public case study). Each project's display text, in English and
// Spanish, lives in src/i18n/skunkworksProjects.ts under the same slug.
//
// 'ready' and 'in-use' are the shared statuses from src/config/featureStatus.ts,
// so a project labelled here reads the same as the matching feature on
// /pest-control. 'concept' and 'prototype' belong to this page alone.

export type ProjectStatus = 'concept' | 'prototype' | 'ready' | 'in-use';

export interface SkunkworksProject {
  slug: string;
  status: ProjectStatus;
  /** An internal page; its label is in the dictionary. */
  link?: { to: string };
}

export const SKUNKWORKS_PROJECTS: SkunkworksProject[] = [
  // The Rescue suite: the self-serve tools, kept together and in this order so
  // they read as one family rather than a handful of unrelated ideas. They all
  // share the same parts (one login, one dashboard, one bill).
  //
  // MERGED 2026-12-01. There used to be two Missed-Call Rescue cards here: a
  // 'ready' done-for-you one that linked to /missed-call-rescue, and a
  // 'concept' self-serve one. There is only one Missed-Call Rescue now — the
  // self-serve app — so there is one card, and the old instruction in this
  // comment not to merge the pair no longer applies: Chuck retired the
  // done-for-you product that made them two different things.
  //
  // 'prototype' and not 'ready' or 'concept'. 'ready' said it was built and
  // could be switched on inside 14 days, which was true of the done-for-you
  // build and is not true of an app still in development. 'concept' would be
  // the other way wrong — this is further along than an idea being designed,
  // which is what the status set says a concept is. 'prototype' means working
  // internally or in a pilot, and that is where it is. Neither of the two new
  // statuses Chuck's brief would have allowed ('in development', 'launching
  // soon') was needed, so none was added.
  //
  // No link, deliberately: /missed-call-rescue is no longer an offer page a
  // visitor can buy from, and a card linking to a page that sells nothing
  // reads as a dead end. The page is still in the nav and the services grid.
  { slug: 'missed-call-rescue', status: 'prototype' },
  { slug: 'review-rescue', status: 'concept' },
  { slug: 'lead-rescue', status: 'concept' },
  // NOT the same product as 'missed-call-rescue' above or
  // 'bilingual-voice-agent' below. This one is a voice AI that answers the
  // phone out loud, set up by the owner; 'bilingual-voice-agent' is the
  // version we build with them. Missed-Call Rescue places no calls and
  // answers none — do not merge this card into it.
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
