// The video watch pages: one page per clip, at /videos/<slug>.
//
// Why these exist: Search Console's Video indexing report will not index a
// clip that only ever appears as a decorative background or as one element
// inside a page about something else — it reports "Video isn't on a watch
// page". A watch page is a page whose main subject is the video: the player
// first and largest, a title, a description and a transcript, and a
// VideoObject that describes exactly the file the player loads.
//
// The clips themselves are src/config/videos.ts, which already carries every
// field the VideoObject needs. This file only says which clip is the subject
// of which page, and which offer that page sends a visitor to.
//
// Language: a page exists in a language only when the clip exists in that
// language. Three of the five are English-only recordings, so they have no
// /es/ page at all rather than a Spanish page playing English narration --
// the same rule /es/pest-control already follows by showing no tour. The
// Spanish hub still lists all five and labels those three.
//
// The DM Rescue reel is English-only for a harder reason than the two tours:
// its words are burnt into the picture, so there is no track to swap. See
// DM_RESCUE_AD in src/config/videos.ts.
//
// `cta` says what the page asks for at the end. 'book' opens the calendar,
// which is right for the three done-for-you builds. 'notify' sends the visitor
// to the launch form on the offer page instead, which is the only honest ask
// for the two Rescue apps: neither is for sale, so there is nothing to book a
// call about.

import type { Lang } from '../i18n/lang.ts';
import { DEMO_VIDEO, DM_RESCUE_AD, RESCUE_VIDEO, TOUR_VIDEO, type VideoFile } from './videos.ts';
import { DM_RESCUE_PATH, MISSED_CALL_RESCUE_PATH } from './offers.ts';

export const VIDEOS_HUB_PATH = '/videos';

/** The watch page path for a slug: "lawn-care-site-tour" -> "/videos/lawn-care-site-tour". */
export function watchPath(slug: string): string {
  return `${VIDEOS_HUB_PATH}/${slug}`;
}

export interface WatchPage {
  slug: string;
  /**
   * The clip this page is about, per language. A slug with no `es` row has no
   * Spanish page: it is not routed, not pre-rendered, not in the sitemap, and
   * carries no Spanish hreflang.
   */
  video: { en: VideoFile; es?: VideoFile };
  /** The page this clip is about; the page's main call to action. */
  offer: string;
  /** utm_campaign on this page's booking link. Unused where `cta` is 'notify'. */
  campaign: string;
  /**
   * What the page asks for after the player. Defaults to 'book'. 'notify'
   * drops the calendar link and points at the offer page's launch form, for a
   * clip about something nobody can buy yet.
   */
  cta?: 'book' | 'notify';
}

export const WATCH_PAGES: WatchPage[] = [
  // Both Rescue clips were re-cut on 2026-12-01, when the done-for-you offers
  // were retired: the old ones stated prices -- "$497 to set up, $149 a month"
  // in the missed-call narration, "$97/mo after 7-day free trial" on the DM
  // Rescue end card -- and a transcript is verbatim from the clip by rule, so
  // both had to be remade rather than relabelled. Neither page books a call:
  // there is nothing to sell yet.
  {
    slug: 'missed-call-rescue-demo',
    video: { en: RESCUE_VIDEO.en, es: RESCUE_VIDEO.es },
    offer: MISSED_CALL_RESCUE_PATH,
    campaign: 'video-missed-call-rescue',
    cta: 'notify',
  },
  {
    // English only: the words are burnt into the frames, so there is no
    // Spanish cut and no track to swap. /es/dm-rescue shows the Spanish end
    // card as a still instead.
    slug: 'dm-rescue-demo',
    video: { en: DM_RESCUE_AD },
    offer: DM_RESCUE_PATH,
    campaign: 'video-dm-rescue',
    cta: 'notify',
  },
  {
    slug: 'meal-prep-ordering-tour',
    video: { en: DEMO_VIDEO.en, es: DEMO_VIDEO.es },
    offer: '/meal-prep-ordering',
    campaign: 'video-meal-prep',
  },
  {
    slug: 'lawn-care-site-tour',
    video: { en: TOUR_VIDEO.lawn },
    offer: '/lawn-care',
    campaign: 'video-lawn-care',
  },
  {
    slug: 'pest-control-site-tour',
    video: { en: TOUR_VIDEO.pest },
    offer: '/pest-control',
    campaign: 'video-pest-control',
  },
];

/** The watch page for a slug, if there is one. */
export function watchPageFor(slug: string): WatchPage | undefined {
  return WATCH_PAGES.find(p => p.slug === slug);
}

/** The languages a watch page exists in. English always; Spanish only with a Spanish recording. */
export function watchPageLangs(page: WatchPage): Lang[] {
  return page.video.es ? ['en', 'es'] : ['en'];
}

/**
 * The clip a given language's page plays. Undefined when that language has no
 * page — callers treat that as "not found" rather than falling back to the
 * English file, which is the whole point of the split.
 */
export function watchVideo(page: WatchPage, lang: Lang): VideoFile | undefined {
  return lang === 'es' ? page.video.es : page.video.en;
}
