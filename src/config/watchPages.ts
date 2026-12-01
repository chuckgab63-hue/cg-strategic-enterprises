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
// language. Two of the three are English-only recordings, so they have no
// /es/ page at all rather than a Spanish page playing English narration —
// the same rule /es/pest-control already follows by showing no tour. The
// Spanish hub still lists all three and labels those two.
//
// Two reels were removed on 2026-11-30 (the DM Rescue reel and the Rescue
// Bundle one): their burnt-in end cards state retired prices. See the note at
// the top of src/config/videos.ts.

import type { Lang } from '../i18n/lang.ts';
import { DEMO_VIDEO, TOUR_VIDEO, type VideoFile } from './videos.ts';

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
  /** The offer page this clip sells; the page's main call to action. */
  offer: string;
  /** utm_campaign on this page's booking link. */
  campaign: string;
}

export const WATCH_PAGES: WatchPage[] = [
  // 'missed-call-rescue-demo' came off on 2026-12-01 with the done-for-you
  // offer: the clip narrates "$497 to set up, $149 a month" and calls the
  // product an AI receptionist answering calls, neither of which is true any
  // more. A watch page is a page whose whole subject is one clip, so there was
  // nothing left to edit around it — the page is gone and /videos/
  // missed-call-rescue-demo 301s to /missed-call-rescue (vercel.json). The mp4,
  // its poster and its captions are all still in public/videos: a replacement
  // clip is coming from the session that owns the media, and when it lands the
  // row goes back here first, then src/i18n/videoPages.ts, src/i18n/meta.ts
  // and src/pageFiles.ts.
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
