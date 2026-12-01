// The words on the video watch pages and the /videos hub, in both languages.
//
// Plain TypeScript with no React, so the transcripts and the page copy can be
// written into the pre-rendered HTML (src/i18n/prerender.ts). That matters
// more here than anywhere else on the site: a crawler deciding whether this
// is a real watch page reads the transcript, and it will not run JavaScript
// to find it.
//
// `pages` is keyed by the slugs in src/config/watchPages.ts. Every slug needs
// English; only the one with a Spanish recording needs Spanish, and the type
// below says so.
//
// Both Rescue clips were re-cut on 2026-12-01, when the done-for-you offers
// were retired. The copy here was rewritten with them: the old missed-call
// page called the product an AI receptionist answering a call, which it never
// was and certainly is not now.
//
// Spanish: NEEDS NATIVE REVIEW (docs/SPANISH_REVIEW.md).

import { TRANSCRIPTS } from './videoTranscripts.ts';

interface WatchCopy {
  /** The h1. The <title> is src/i18n/meta.ts, kept short for a search result. */
  heading: string;
  /** Two or three sentences under the player, before the transcript. */
  intro: string;
  /** The label on the link to the offer this clip sells. */
  cta: string;
  /** The spoken or on-screen words, one paragraph per line. */
  transcript: readonly string[];
}

/** Slugs with a Spanish recording, and so a Spanish page. */
type BilingualSlug = 'missed-call-rescue-demo' | 'meal-prep-ordering-tour';
/** Slugs that are English recordings only. */
type EnglishOnlySlug =
  | 'dm-rescue-demo'
  | 'lawn-care-site-tour'
  | 'pest-control-site-tour';

const en = {
  hub: {
    eyebrow: 'Demo videos',
    heading: 'Watch what we build',
    intro: 'Every demo and tour in one place: the two Rescue apps in under a minute each, online ordering for meal prep from both sides, and full walkthroughs of the websites and admin areas behind two live local businesses.',
    /** Shown under each card. `%s` is the length in seconds. */
    length: (seconds: number) => `${seconds} seconds`,
    watch: 'Watch',
    /** On the Spanish hub only; never shown in English. */
    englishOnly: '',
  },
  /** The line under the player, before the transcript section. */
  transcriptHeading: 'Transcript',
  captionsNote: 'Captions are available in the player.',
  /** The reels have no captions track, so the transcript is the only text. */
  noCaptionsNote: 'This video has on-screen text rather than narration; the words are below.',
  bookCta: 'Book a 30-minute intro call',
  bookNote: 'Free, and we rarely need the whole half hour.',
  // Shown instead of the booking button on a watch page whose clip is about a
  // Rescue app (WatchPage.cta === 'notify'). Neither app is for sale, so there
  // is no call to book: the button goes to the launch form on the app's page.
  notifyCta: 'Get notified at launch',
  notifyNote: 'One email the day it opens. Nothing to buy today.',
  backToHub: 'All demo videos',
  /** The one link added to each service page. The length comes from the file. */
  watchDemo: (seconds: number) => `Watch the ${seconds}-second demo`,
  watchVideo: (seconds: number) => `Watch the ${seconds}-second video`,

  pages: {
    'missed-call-rescue-demo': {
      heading: 'Missed-Call Rescue: an instant text back on a missed call',
      intro: 'Watch one missed call from the ring to the text in the caller\u2019s hand. Nobody picks up and nobody gets a robot on the line: the caller gets a text back from the business, in the owner\u2019s own words, and the owner gets the lead texted to them while they are still on the job.',
      cta: 'See what Missed-Call Rescue does',
      transcript: TRANSCRIPTS.missedCallRescueEn,
    },
    'dm-rescue-demo': {
      heading: 'DM Rescue: every new Instagram DM answered in seconds',
      intro: 'A roofer, a cook, a barber and a landscaper, all missing messages while they work. The reel follows one \u201chow much for a quote?\u201d from the DM nobody saw to the job booked: the instant reply with prices and a booking link, then the text to the owner. On-screen text, no narration \u2014 the words are below.',
      cta: 'See what DM Rescue does',
      transcript: [
        'Missed a DM? You just missed a customer.',
        'You\u2019re on a roof, under a sink, behind the chair\u2026 and your phone won\u2019t stop.',
        'DM Rescue replies instantly, with a warm welcome, your prices, and a booking link.',
        'On screen, a phone shows the conversation: \u201cHi! How much for a quote?\u201d, then an instant reply \u2014 \u201cHey, thanks for reaching out! Here\u2019s our pricing and a link to book.\u201d \u2014 with buttons for PRICE, BOOK and MENU.',
        'Then it texts you every new lead, so you just book the job. A notification reads \u201cNew DM lead: someone asked for a quote, just now\u201d, and the job is marked Booked.',
        'Set it up yourself in 10 minutes. Try free for 7 days.',
        'DM Rescue, by CG Strategic. Coming soon. Get notified at launch.',
      ],
    },
    'meal-prep-ordering-tour': {
      heading: 'Online ordering for meal prep: the full customer and kitchen tour',
      intro: 'A walkthrough of a meal prep ordering system from both sides. The customer side: the weekly menu, macros, the cart, weekly plans and checkout. The kitchen side: every order in one list, prep and shopping lists, printable labels, delivery routes and the numbers for the week.',
      cta: 'See what meal prep ordering includes',
      transcript: TRANSCRIPTS.mealPrepEn,
    },
    'lawn-care-site-tour': {
      heading: 'A lawn care and landscaping website and admin area, toured end to end',
      intro: 'A narrated tour of a lawn care site we built and the office system behind it. Separate paths for homeowners and commercial properties, quote forms that ask the right questions, an AI assistant, a one-tap switch to Spanish, and role-based logins for hiring and onboarding.',
      cta: 'See the lawn care packages',
      transcript: TRANSCRIPTS.lawnEn,
    },
    'pest-control-site-tour': {
      heading: 'A pest control website and admin area, toured end to end',
      intro: 'A narrated tour of a pest control site we built and the office system behind it. A page per service, a photo pest analyzer, an AI voice assistant answering after hours, a ZIP code checker, and licensing and training tracked for every technician.',
      cta: 'See the pest control packages',
      transcript: TRANSCRIPTS.pestEn,
    },
  } as Record<BilingualSlug | EnglishOnlySlug, WatchCopy>,
};

const es: {
  hub: typeof en.hub;
  transcriptHeading: string;
  captionsNote: string;
  noCaptionsNote: string;
  bookCta: string;
  bookNote: string;
  notifyCta: string;
  notifyNote: string;
  backToHub: string;
  watchDemo: (seconds: number) => string;
  watchVideo: (seconds: number) => string;
  /** Spanish copy exists only for the slugs with a Spanish recording. */
  pages: Record<BilingualSlug, WatchCopy>;
} = {
  hub: {
    eyebrow: 'Videos de demostración',
    heading: 'Vea lo que construimos',
    intro: 'Todas las demostraciones y recorridos en un solo lugar: las dos aplicaciones Rescue en menos de un minuto cada una, los pedidos en línea para comidas preparadas desde los dos lados y recorridos completos por los sitios web y las áreas de administración de dos negocios locales reales.',
    length: (seconds: number) => `${seconds} segundos`,
    watch: 'Ver',
    /** The two English-only recordings are labelled on the Spanish hub. */
    englishOnly: '(video en inglés)',
  },
  transcriptHeading: 'Transcripción',
  captionsNote: 'Los subtítulos están disponibles en el reproductor.',
  noCaptionsNote: 'Este video lleva texto en pantalla en lugar de narración; las palabras están abajo.',
  // The "(Página en inglés.)" stays: the cal.com booking page has no Spanish.
  bookCta: 'Agende una llamada de 30 minutos',
  bookNote: 'Gratis, y casi nunca usamos la media hora completa. (Página en inglés.)',
  notifyCta: 'Avíseme cuando salga',
  notifyNote: 'Un solo correo el día que salga. Hoy no hay nada que comprar.',
  backToHub: 'Todos los videos',
  watchDemo: (seconds: number) => `Ver la demo de ${seconds} segundos`,
  watchVideo: (seconds: number) => `Ver el video de ${seconds} segundos`,

  pages: {
    'missed-call-rescue-demo': {
      heading: 'Missed-Call Rescue: un mensaje de texto al instante en una llamada perdida',
      intro: 'Vea una llamada perdida desde que suena hasta que el mensaje llega al celular de quien llamó. Nadie contesta y a nadie le responde un robot en la línea: quien llamó recibe un mensaje de texto del negocio, con las palabras del propio dueño, y al dueño le llega el cliente potencial por mensaje mientras sigue trabajando.',
      cta: 'Vea qué hace Missed-Call Rescue',
      transcript: TRANSCRIPTS.missedCallRescueEs,
    },
    'meal-prep-ordering-tour': {
      heading: 'Pedidos en línea para comidas preparadas: el recorrido completo',
      intro: 'Un recorrido por el sistema de pedidos para comidas preparadas desde los dos lados. Del lado del cliente: el menú de la semana, los macros, el carrito, los planes semanales y el pago. Del lado de la cocina: todos los pedidos en una lista, las listas de preparación y compras, las etiquetas, las rutas de entrega y los números de la semana.',
      cta: 'Ver qué incluye el sistema de pedidos',
      transcript: TRANSCRIPTS.mealPrepEs,
    },
  },
};

export default { en, es };
