// Every narrated clip on the site: the files, the facts about them, and the
// VideoObject that describes them to crawlers. One module, so a page's player
// and its structured data can never disagree about which file plays, how long
// it runs, or what it shows.
//
// Five clips, seven rows. The meal-prep demo and the Missed-Call Rescue intro
// each exist in both languages: each is narrated in its own language, so they
// are separate recordings of different lengths -- the Spanish ones run longer,
// because Spanish says the same thing in more syllables. Keyed by language
// below, which is what keeps a page's player, its captions track and its
// VideoObject's duration all reading the same row.
//
// The DM Rescue reel is the odd one out: 9:16, no narration at all, and its
// words burnt into the picture. It has no captions track and no Spanish cut.
//
// The two service-page tours are English only. There is no Spanish recording of
// either, and a page does not get a clip it cannot narrate, so /es/pest-control
// and /es/lawn-care show no video at all (src/components/TourVideo.tsx).

import type { Lang } from '../i18n/lang.ts';

import { BUSINESS_NAME, ORGANIZATION_ID, SITE_URL } from './site.ts';

export type VideoFile = {
  mp4: string;
  poster: string;
  /**
   * The captions track, where the clip is narrated. A clip whose words are
   * burnt into the picture has neither this nor a label: the players check for
   * it and render no <track>, and the watch page says so under the player
   * instead (videoPages.noCaptionsNote).
   */
  captions?: string;
  /** The captions track's own name, in its own language, as the player lists it. */
  captionsLabel?: string;
  /**
   * The language the clip is NARRATED in, which is also the captions track's
   * srclang and the schema's inLanguage. It is a property of the recording, not
   * of the page: the tours are English rows that only an English page renders.
   */
  lang: Lang;
  width: number;
  height: number;
  seconds: number;
  uploadDate: string;
  /** The VideoObject's name and description, in the clip's own language. */
  name: string;
  description: string;
};

/**
 * The meal-prep demo, served straight from public/videos. The width and height
 * are each mp4's own, given to the element so the 16:9 box has its shape before
 * the poster arrives rather than collapsing and pushing the hero copy around.
 *
 * `seconds` is rounded up from the file's real length, and it is the number in
 * the line under the video as well as in the duration below: "81-second tour"
 * is honest about a clip that runs 80.67s while "80-second" would not be.
 */
export const DEMO_VIDEO: Record<Lang, VideoFile> = {
  en: {
    mp4: '/videos/mealprep-demo-hero.mp4',
    poster: '/videos/mealprep-demo-hero-poster.webp',
    captions: '/videos/mealprep-demo-hero.en.vtt',
    captionsLabel: 'English',
    lang: 'en',
    width: 1280,
    height: 720,
    seconds: 81, // 80.67s in the file
    uploadDate: '2026-11-19T06:11:25-05:00',
    name: `Meal-prep online ordering demo — ${BUSINESS_NAME}`,
    description: "An 81-second walkthrough of online ordering for a meal prep business. The customer side: this week's menu with a live countdown to the order cutoff, macros and portion sizes on every meal, a cart with a free-delivery bar, weekly plans customers can skip or pause themselves, and delivery, pickup, coupons and gift cards at checkout. The kitchen side: every order in one list, prep and shopping lists built when the cutoff hits, nutrition labels for the week in one click, delivery routes in stop order, and revenue, repeat customers and best sellers.",
  },
  es: {
    mp4: '/videos/mealprep-demo-hero-es.mp4',
    poster: '/videos/mealprep-demo-hero-es-poster.webp',
    captions: '/videos/mealprep-demo-hero-es.es.vtt',
    captionsLabel: 'Español',
    lang: 'es',
    width: 1280,
    height: 720,
    seconds: 95, // 94.83s in the file
    uploadDate: '2026-11-19T10:46:13-05:00',
    name: `Demostración de pedidos en línea para comidas preparadas — ${BUSINESS_NAME}`,
    description: 'Un recorrido de 95 segundos por el sistema de pedidos en línea para un negocio de comidas preparadas, con narración en español. Del lado del cliente: el menú de la semana con una cuenta regresiva hasta la hora límite de pedidos, los macros y los tamaños de porción de cada platillo, un carrito con una barra de envío gratis, planes semanales que el cliente mismo salta o pausa, y entrega a domicilio, recogida, cupones y tarjetas de regalo al pagar. Del lado de la cocina: todos los pedidos en una sola lista, las listas de preparación y de compras listas al llegar la hora límite, las etiquetas nutricionales de la semana con un solo clic, las rutas de entrega en orden de parada, y los ingresos, los clientes que repiten y los platillos más vendidos.',
  },
};

/**
 * The two service-page tours: /pest-control and /lawn-care.
 *
 * Both walk a site we actually built and the admin area behind it -- One Source
 * Total Pest Control and By The C of Jax, the same two clients those pages
 * already name. The descriptions below list what the narration lists, in the
 * order it says it, so the structured data claims nothing the clip does not
 * show.
 */
export const TOUR_VIDEO: Record<'pest' | 'lawn', VideoFile> = {
  pest: {
    mp4: '/videos/pest-tour-hero.mp4',
    poster: '/videos/pest-tour-hero-poster.webp',
    captions: '/videos/pest-tour-hero.en.vtt',
    captionsLabel: 'English',
    lang: 'en',
    width: 1280,
    height: 720,
    seconds: 74, // 73.73s in the file
    uploadDate: '2026-11-19T15:12:14-05:00',
    name: `Pest control website and admin area tour — ${BUSINESS_NAME}`,
    description: 'A narrated tour of a pest control website and admin area built by CG Strategic Enterprises. The public site: a page for every service written for local search, a pest library answering what customers ask before they call, a Pest Analyzer that takes a photo and gives an instant first guess, Jess the AI voice assistant answering day or night, a ZIP code checker that tells a visitor straight away whether the area is served, and a careers page with an apply flow. Behind the scenes: staff licensing, training and new applicants tracked with a daily digest, and verified training records showing which technicians are ready for their own route. The site shown is One Source Total Pest Control of Jacksonville, Florida.',
  },
  lawn: {
    mp4: '/videos/lawn-tour-hero.mp4',
    poster: '/videos/lawn-tour-hero-poster.webp',
    captions: '/videos/lawn-tour-hero.en.vtt',
    captionsLabel: 'English',
    lang: 'en',
    width: 1280,
    height: 720,
    seconds: 72, // 71.23s in the file
    uploadDate: '2026-11-19T15:12:14-05:00',
    name: `Lawn care website and admin area tour — ${BUSINESS_NAME}`,
    description: 'A narrated tour of a lawn care and landscaping website and admin area built by CG Strategic Enterprises. The public site: separate paths for homeowners and commercial properties, a page each for lawn maintenance, weed control and landscape design written for local search, a projects gallery, the service area across Duval, St. Johns, Clay and Nassau counties clearly mapped, a free quote form, William the AI voice assistant, and one tap that switches the whole site to Spanish. Behind the scenes: role-based logins for owners, managers and staff covering hiring and onboarding, and every service and feature switchable from admin settings. The site shown is By The C of Jax.',
  },
};

/**
 * The Missed-Call Rescue intro, in the hero of /missed-call-rescue and
 * /es/missed-call-rescue and the subject of /videos/missed-call-rescue-demo --
 * the same placement and the same per-language split as the meal-prep demo.
 *
 * RECUT 2026-12-01. The clip that ran here until then sold the retired
 * done-for-you offer in its own narration: an AI receptionist that "answers
 * for you", "live in 14 days", "$497 to set up, $149 a month", and a closing
 * line sending the viewer to Alex's number. A transcript is verbatim from the
 * captions by rule, so none of that could be fixed in copy -- the clip itself
 * had to change, and it did. Four of the old ten sections are gone along with
 * their cues (the voice call Alex answers, the old landing page, the price
 * card, the Alex number), which is why both lengths dropped. The footage that
 * remains is the original pixels, and both end cards now read "Coming soon.
 * Get notified at launch".
 *
 * What it shows now is what the page says: a missed call, an instant text back
 * to the caller from the business's own number, the lead texted to the owner,
 * every call in one place -- and, in so many words, that it never rings
 * anyone. No price, no timeline, no receptionist.
 *
 * The Spanish recording runs 17 seconds longer, for the same reason the
 * meal-prep one does.
 */
export const RESCUE_VIDEO: Record<Lang, VideoFile> = {
  en: {
    mp4: '/videos/missed-call-rescue-hero.mp4',
    poster: '/videos/missed-call-rescue-hero-poster.webp',
    captions: '/videos/missed-call-rescue-hero.en.vtt',
    captionsLabel: 'English',
    lang: 'en',
    width: 1280,
    height: 720,
    seconds: 46, // 45.73s in the file
    uploadDate: '2026-12-01T05:23:55-05:00',
    name: `Missed-Call Rescue: an instant text back on every missed call — ${BUSINESS_NAME}`,
    description: "A 46-second introduction to Missed-Call Rescue, a self-serve text-back app for local service businesses. When the owner cannot pick up, the caller gets an instant text back from the business, in the owner's own words; the owner is texted the lead — who called, what they need and how urgent — while still on the job; and every call is logged in one place. The owner forwards their line, writes their replies and is live in minutes. It never rings anyone: it is text, start to finish. Ends on \"In development, coming soon\".",
  },
  es: {
    mp4: '/videos/missed-call-rescue-hero-es.mp4',
    poster: '/videos/missed-call-rescue-hero-es-poster.webp',
    captions: '/videos/missed-call-rescue-hero-es.es.vtt',
    captionsLabel: 'Español',
    lang: 'es',
    width: 1280,
    height: 720,
    seconds: 63, // 62.27s in the file
    uploadDate: '2026-12-01T05:23:55-05:00',
    name: `Missed-Call Rescue: un mensaje de texto al instante en cada llamada perdida — ${BUSINESS_NAME}`,
    description: "Una presentación de 63 segundos de Missed-Call Rescue, una aplicación de autoservicio de respuesta por mensaje de texto para negocios locales de servicios, con narración en español. Cuando el dueño no puede contestar, quien llamó recibe al instante un mensaje de texto del negocio, con las palabras del propio dueño; al dueño le llega el cliente potencial por mensaje de texto — quién llamó, qué necesita y qué tan urgente es — mientras sigue trabajando; y cada llamada queda registrada en un solo lugar. El dueño desvía su línea, escribe sus respuestas y queda funcionando en minutos. Nunca llama a nadie: todo es por mensaje de texto. Termina con \"En desarrollo, muy pronto\".",
  },
};

/** The id on the Missed-Call Rescue figure, so #rescue-video reaches the player. */
export const RESCUE_VIDEO_ANCHOR = 'rescue-video';

/**
 * The DM Rescue reel: 9:16, no narration, every word burnt into the picture.
 *
 * English only, and that is not an oversight. There is no Spanish cut, and the
 * words are part of the frames rather than a track, so a Spanish page cannot
 * be handed this file with different words under it. /es/dm-rescue shows the
 * Spanish end card as a still instead (DM_RESCUE_AD_ES_POSTER below), and
 * /videos/dm-rescue-demo exists in English only — the same rule the two site
 * tours already follow.
 *
 * It replaces the reel that came off the site on 2026-11-30. The body is the
 * same footage; only the end card changed. That card used to read "$97/mo
 * after 7-day free trial", a figure nobody has decided, and now reads "Coming
 * soon. Get notified at launch". No price survives anywhere in the clip.
 *
 * Same filename as the one on the held dm-rescue-self-serve branch, on
 * purpose: that branch ships the priced cut on launch day, so it will conflict
 * on exactly this file and the priced version is meant to win. Do not rename
 * it to dodge the conflict — the conflict IS the handover.
 */
export const DM_RESCUE_AD: VideoFile = {
  mp4: '/videos/dm-rescue-ad.mp4',
  poster: '/videos/dm-rescue-ad-poster.webp',
  // No `captions`: the words are in the picture. Both players check for it.
  lang: 'en',
  width: 1080,
  height: 1920,
  seconds: 26, // 25.10s in the file
  uploadDate: '2026-12-01T05:23:56-05:00',
  name: `DM Rescue: every new Instagram DM answered in seconds — ${BUSINESS_NAME}`,
  description: "A 26-second vertical reel for DM Rescue, a self-serve app that answers Instagram DMs for local service businesses. A roofer, a food-truck cook, a car-wash hand, a barber and a landscaper all miss messages while they work. DM Rescue replies instantly with a warm welcome, the business's prices and a booking link, then texts the owner every new lead so they can book the job. The owner sets it up themselves in about ten minutes, and the first seven days are free. On-screen text throughout, no narration. Ends on \"Coming soon. Get notified at launch\".",
};

/**
 * The Spanish still for the reel: its end card, in Spanish, shown on
 * /es/dm-rescue where the English clip must not play.
 */
export const DM_RESCUE_AD_ES_POSTER = '/videos/dm-rescue-ad-es-poster.webp';

/**
 * The id on the meal-prep figure, so #demo-video reaches the player on either
 * language's page. ScrollToTop.tsx scrolls to it by id after a route change, so
 * it has to be on an element that exists in the pre-rendered markup -- the
 * figure, not the video. The tours anchor their whole section instead
 * (TOUR_ANCHOR in src/components/TourVideo.tsx).
 */
export const DEMO_VIDEO_ANCHOR = 'demo-video';

/**
 * Seconds as a schema.org ISO 8601 duration: 81 -> PT1M21S, 18 -> PT18S.
 *
 * A clip under a minute drops the minutes part rather than claiming PT0M18S,
 * which is legal but reads as a mistake in the Rich Results Test output.
 */
function isoDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  return minutes ? `PT${minutes}M${seconds % 60}S` : `PT${seconds}S`;
}

/**
 * The VideoObject for one clip: each page claims the one clip it plays, and no
 * two pages claim the same file.
 *
 * `publisher` points at the Organization node by @id instead of repeating the
 * company's details. vite.config.ts puts that node in the head of every page,
 * so the reference always resolves.
 *
 * `inLanguage` is the clip's spoken language, taken from the row itself rather
 * than from the page, so a page can never advertise a language it is not
 * playing.
 */
export function videoJsonLd(file: VideoFile) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: file.name,
    description: file.description,
    thumbnailUrl: `${SITE_URL}${file.poster}`,
    contentUrl: `${SITE_URL}${file.mp4}`,
    uploadDate: file.uploadDate,
    duration: isoDuration(file.seconds),
    inLanguage: file.lang,
    publisher: { '@id': ORGANIZATION_ID },
  };
}

/** The JSON-LD as the text of a script tag, escaped as the other nodes are. */
export function videoJsonLdText(file: VideoFile): string {
  return JSON.stringify(videoJsonLd(file)).replace(/</g, '\\u003c');
}
