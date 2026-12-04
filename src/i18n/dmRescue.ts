// /dm-rescue and /es/dm-rescue: the DM Rescue offer. Plain TypeScript with no
// React, so the FAQ and its JSON-LD can also be written into the pre-rendered
// HTML (src/i18n/prerender.ts) — the same split src/i18n/missedCallRescue.ts
// uses.
//
// INTERIM, 2026-11-30. DM Rescue is between two offers: the done-for-you
// install is retired and the self-serve app is in Meta App Review, so this
// page sells neither. It says what the app will be, keeps the live demo on the
// Instagram account as its proof, and collects an email for launch day.
//
// Two rules this file is held to until the app opens:
//
//   1. No price. Not in the copy, not in the JSON-LD, not in a meta
//      description. The plan price is not decided.
//   2. No signup link. app.cgstrategic.dev is not linked from here until Meta
//      approves App Review.
//
// Instagram only. Every Facebook and Messenger claim came off this page on
// 2026-11-30: the app connects an Instagram professional account and nothing
// else, so those claims were false.
//
// `included.items` is a Record over the inclusion keys in
// src/config/offers.ts, so an inclusion added there fails the build until both
// languages describe it.
//
// Honesty rules, the same ones /missed-call-rescue is held to: no results, no
// testimonials, no invented statistics. The proof here is better than a number
// anyway — the demo on the account is real, so the page sends people to try it
// rather than claiming anything about it.
//
// Spanish: NEEDS NATIVE REVIEW (docs/SPANISH_REVIEW.md). The product name
// "DM Rescue" is translated here ("Rescate de Mensajes") because that is the
// name the offer was given in Spanish; "Missed-Call Rescue" stays in English
// because that is the name that offer was given.

import { DM_RESCUE as OFFER } from '../config/offers.ts';
import type { DmInclusionKey } from '../config/offers.ts';
import { DEMO_KEYWORD, INSTAGRAM_HANDLE } from '../config/social.ts';
import type { ContactFormCopy } from '../components/ContactForm';
import type { FaqItem } from './faq.ts';
import { RESCUE_MODEL } from './rescueModel.ts';

export { DM_RESCUE_PATH } from '../config/offers.ts';

/**
 * What the launch-notification form tags its submissions with, so the leads
 * sheet shows a waitlist signup for what it is rather than another page
 * enquiry.
 */
export const DM_RESCUE_WAITLIST_SOURCE = 'dm-rescue-waitlist';

/**
 * The booking-link tags for this offer (src/config/booking.ts).
 *
 * Nothing on the page uses them while it is in the interim state: the calendar
 * is a second way to reach us and the page shows one, the launch form. They
 * stay here because they are this offer's identity in the analytics and the
 * page will link a call again once the app opens.
 */
export const DM_RESCUE_CAMPAIGN = 'dm-rescue';

/**
 * utm_medium on those links. "offer" rather than the page's own path, so a
 * booking made from this offer reports the same medium wherever the link was
 * clicked; the placement still rides along as utm_content.
 */
export const DM_RESCUE_MEDIUM = 'offer';

/** utm_source on them. "site" rather than the site-wide default "website". */
export const DM_RESCUE_SOURCE = 'site';

interface Included {
  title: string;
  body: string;
}

const en = {
  eyebrow: 'Launching soon',
  name: 'DM Rescue',
  tagline: "Every new Instagram DM gets an answer in seconds, even when you're on a job.",
  title: 'Stop losing customers in your DMs.',
  intro: `People ask for prices, menus and quotes in your Instagram DMs and under your posts. If nobody answers fast, they message the next business. DM Rescue is becoming a self-serve app: you connect your own Instagram professional account, write your replies in a few minutes, and the first ${OFFER.trialDays} days are free. Launching soon.`,

  // The reel in the hero (DM_RESCUE_AD in src/config/videos.ts). English only:
  // its words are burnt into the frames, so /es gets the Spanish end card as a
  // still and the two `still` lines below instead of the two above them.
  reel: {
    label: 'DM Rescue reel: a missed Instagram DM answered in seconds, with prices and a booking link',
    caption: '26 seconds, on-screen text. The words are on the watch page.',
    stillAlt: 'The end of the DM Rescue reel: the CG Strategic lion, "DM Rescue by CG Strategic", and "Muy pronto. Avísenme cuando esté disponible"',
    stillCaption: 'The reel is narrated on screen in English. The words are on its page, in English.',
  },

  ctaDemo: `Try it now: DM us ${DEMO_KEYWORD}`,
  /** The page's one call to action until the app opens. */
  ctaNotify: 'Get notified at launch',
  newTab: '(opens in a new tab)',

  // The live demo block, directly under the hero. Everything it claims is
  // something the visitor is about to check for themselves.
  demo: {
    title: "Don't take our word for it. Try it.",
    body: `Open Instagram, send the word ${DEMO_KEYWORD} to ${INSTAGRAM_HANDLE}, and watch the reply land in seconds. That reply is this system.`,
    button: 'Open Instagram DM',
    // The phone-style mock beside it. These are the two bubbles, drawn in
    // HTML rather than shipped as a picture, so they stay sharp, translate,
    // and read out to a screen reader in order.
    mock: {
      /** Named for assistive technology: the mock is a picture of a conversation. */
      label: `A phone showing the demo conversation: we send ${DEMO_KEYWORD} and the automatic reply comes straight back`,
      header: INSTAGRAM_HANDLE,
      customer: DEMO_KEYWORD,
      business: '👋 This is the demo! This reply went out automatically, a few seconds after you messaged…',
      links: ['▶ See the full ordering system', '📅 Grab a quick call'],
      /** Said under the bubbles, where a chat app puts its timestamp. */
      timestamp: 'Delivered just now',
    },
  },

  problem: {
    title: 'What this fixes',
    cards: [
      'Messages at 9pm sit unanswered until morning',
      '"How much?" comments get buried',
      "You find out about the lead after they've booked someone else.",
    ],
  },

  included: {
    title: 'What the app does',
    intro: 'Everything below runs on your own Instagram account, from the moment you switch it on.',
    items: {
      autoReply: {
        title: 'An instant auto-reply to every new message',
        body: 'Every new Instagram DM gets an answer in seconds, written in your voice rather than a stock greeting.',
      },
      keywords: {
        title: 'Keyword replies that send the right link',
        body: 'MENU, PRICE, QUOTE and BOOK each send back the link that answers them, automatically, without you reaching for your phone.',
      },
      commentToDm: {
        title: 'Comment-to-DM on your posts and Reels',
        body: 'Someone comments a keyword on your post or Reel and gets your link in their DMs, plus a public "Just sent it to your DMs!" reply under the comment.',
      },
      textAlert: {
        title: 'A text alert to your phone',
        body: 'Every new conversation sends you a text, so a lead is on your phone whether or not you have Instagram open.',
      },
      oncePerConversation: {
        title: 'Welcome replies go out once per new conversation',
        body: 'Regulars who message you every week never get a robot greeting: the welcome fires on a new conversation, not on every message.',
      },
      existingAccounts: {
        title: 'Runs on your existing Instagram account',
        body: 'Your own Instagram professional account, the one your customers already follow. No new app for them to download, and no second inbox for you.',
      },
    } as Record<DmInclusionKey, Included>,
  },

  how: {
    title: 'How it works',
    steps: [
      { title: 'You connect your Instagram professional account', body: 'You approve the connection yourself, from your own account. Nothing changes for the people who already follow you.' },
      { title: 'You write your replies in a few minutes', body: 'Your words and your links: the welcome, the menu, the quote form, the booking page, and which keyword sends which.' },
      { title: 'You get a text the moment someone reaches out', body: 'The reply has already gone out by then. You pick the conversation up whenever you are free.' },
    ],
  },

  who: {
    title: "Who it's for",
    body: 'Meal-prep and home kitchens taking orders by DM, lawn care, pest control, cleaning, salons and barbers, and contractors.',
  },

  // Where the two prices used to be. No figure goes here until the plan price
  // is decided — the tiles say what is true today and the note says what is
  // not announced yet.
  pricing: {
    title: 'Launching soon',
    trial: `${OFFER.trialDays}-day free trial`,
    selfServe: 'You set it up yourself',
    instagram: 'Instagram, to start',
    // The shared sentence first, word for word, then this page's own line.
    // Missed-Call Rescue says the same sentence, and
    // src/config/rescueModel.test.ts fails if the two ever drift apart.
    note: `${RESCUE_MODEL.en} Leave your email below and you will hear it first.`,
  },

  // The launch-notification form, which is the only way to reach us from this
  // page while the app is in review.
  notify: {
    title: 'Get notified at launch',
    body: 'Leave your name and email and we will send one message the day DM Rescue opens. Nothing to buy today.',
    /**
     * The message box is required on this form as it is everywhere else, so
     * it arrives pre-filled: a launch signup should be name, email, send.
     */
    initialMessage: 'Tell me when DM Rescue opens.',
    form: {
      firstNamePlaceholder: 'First name',
      lastNamePlaceholder: 'Last name',
      emailPlaceholder: 'Email address',
      messagePlaceholder: 'What do people ask you most in your DMs?',
      submitLabel: 'Get notified at launch',
      submittingLabel: 'Adding you…',
      successTitle: "You're on the list",
      successMessage: 'We will email you the day DM Rescue opens.',
      mustHave: {
        label: 'What would make it a must-have for you?',
        placeholder: 'Optional — the one thing that would make you say yes.',
      },
    } as ContactFormCopy,
  },

  faqTitle: 'Frequently asked questions',
  faq: [
    {
      id: 'cold-messages',
      question: 'Will it message people cold?',
      answer: 'No. Instagram only allows replies to people who message or comment first. That is exactly what this handles.',
    },
    {
      id: 'reply-myself',
      question: 'Can I still reply myself?',
      answer: 'Yes. The auto-reply covers the first few seconds; the conversation is yours.',
    },
    {
      id: 'what-i-need',
      question: 'What do I need?',
      answer: 'An Instagram professional account — Business or Creator. You connect it yourself, from your own account.',
    },
    {
      id: 'setup-time',
      question: 'How long does setup take?',
      answer: 'A few minutes, and you do it yourself: connect your Instagram, write your replies, and it starts answering.',
    },
    {
      id: 'contract',
      question: 'Is there a contract?',
      answer: `No. The first ${OFFER.trialDays} days are free, and you will be able to cancel whenever you like. ${RESCUE_MODEL.en}`,
    },
  ] as FaqItem[],

  closing: {
    title: 'The fastest way to judge this is to try it',
    body: `Send ${DEMO_KEYWORD} to ${INSTAGRAM_HANDLE} and see what your own customers would get. Then leave your email and we will tell you the day the app opens.`,
  },

  breadcrumbs: {
    label: 'Breadcrumb',
    home: 'Home',
    here: 'DM Rescue',
  },

  // Structured data only; never shown on the page. No Offer node while there
  // is no price: a Service with an Offer that has no price is worse than a
  // Service with no Offer at all.
  schema: {
    name: 'DM Rescue',
    serviceType: 'Automated Instagram DM and comment replies',
    audience: 'Local service businesses',
  },
};

const es: typeof en = {
  eyebrow: 'Muy pronto',
  name: 'Rescate de Mensajes',
  tagline: 'Cada mensaje directo nuevo de Instagram recibe respuesta en segundos, incluso cuando usted está en un trabajo.',
  title: 'Deje de perder clientes en sus mensajes.',
  intro: `La gente le pregunta precios, menús y cotizaciones por mensaje directo de Instagram y en los comentarios de sus publicaciones. Si nadie contesta rápido, le escriben al siguiente negocio. Rescate de Mensajes se está convirtiendo en una aplicación de autoservicio: usted conecta su propia cuenta profesional de Instagram, escribe sus respuestas en unos minutos y los primeros ${OFFER.trialDays} días son gratis. Muy pronto.`,

  reel: {
    label: 'Reel de Rescate de Mensajes: un mensaje directo de Instagram contestado en segundos, con precios y un enlace para agendar',
    caption: '26 segundos, con texto en pantalla.',
    stillAlt: 'El final del reel de DM Rescue: el león de CG Strategic, "DM Rescue by CG Strategic" y "Muy pronto. Avísenme cuando esté disponible"',
    stillCaption: 'El reel lleva el texto en pantalla en inglés, así que aquí mostramos su última imagen. Las palabras están en su página, en inglés.',
  },

  ctaDemo: `Pruébelo ahora: escríbanos ${DEMO_KEYWORD}`,
  ctaNotify: 'Avíseme cuando salga',
  newTab: '(se abre en una pestaña nueva)',

  demo: {
    title: 'No nos crea a nosotros. Pruébelo.',
    body: `Abra Instagram, envíe la palabra ${DEMO_KEYWORD} a ${INSTAGRAM_HANDLE} y vea llegar la respuesta en segundos. Esa respuesta es este sistema.`,
    button: 'Abrir el mensaje de Instagram',
    mock: {
      label: `Un celular que muestra la conversación de prueba: enviamos ${DEMO_KEYWORD} y la respuesta automática llega de inmediato`,
      header: INSTAGRAM_HANDLE,
      customer: DEMO_KEYWORD,
      business: '👋 ¡Esta es la demostración! Esta respuesta salió automáticamente, unos segundos después de que usted escribió…',
      links: ['▶ Vea el sistema de pedidos completo', '📅 Agende una llamada rápida'],
      timestamp: 'Entregado ahora mismo',
    },
  },

  problem: {
    title: 'Qué resuelve',
    cards: [
      'Los mensajes de las 9 de la noche se quedan sin contestar hasta la mañana',
      'Los comentarios de "¿cuánto cuesta?" quedan enterrados',
      'Usted se entera del cliente potencial cuando ya contrató a otro.',
    ],
  },

  included: {
    title: 'Qué hace la aplicación',
    intro: 'Todo lo de abajo funciona en su propia cuenta de Instagram, desde el momento en que usted lo activa.',
    items: {
      autoReply: {
        title: 'Una respuesta automática inmediata a cada mensaje nuevo',
        body: 'Cada mensaje directo nuevo de Instagram recibe respuesta en segundos, escrita con sus palabras y no con un saludo genérico.',
      },
      keywords: {
        title: 'Respuestas por palabra clave que envían el enlace correcto',
        body: 'MENU, PRICE, QUOTE y BOOK devuelven cada una el enlace que responde la pregunta, de forma automática, sin que usted tenga que tomar el celular.',
      },
      commentToDm: {
        title: 'Del comentario al mensaje privado, en sus publicaciones y Reels',
        body: 'Alguien comenta una palabra clave en su publicación o Reel y recibe su enlace por mensaje privado, además de una respuesta pública debajo del comentario: "¡Ya se lo envié por mensaje!".',
      },
      textAlert: {
        title: 'Una alerta por mensaje de texto a su celular',
        body: 'Cada conversación nueva le manda un mensaje de texto, así el cliente potencial está en su celular tenga o no abierto Instagram.',
      },
      oncePerConversation: {
        title: 'El saludo automático sale una sola vez por conversación nueva',
        body: 'Los clientes de siempre que le escriben cada semana nunca reciben un mensaje de robot: el saludo sale con una conversación nueva, no con cada mensaje.',
      },
      existingAccounts: {
        title: 'Funciona con la cuenta de Instagram que ya tiene',
        body: 'Su propia cuenta profesional de Instagram, la que sus clientes ya siguen. Ellos no descargan ninguna aplicación nueva y usted no tiene una segunda bandeja de entrada.',
      },
    },
  },

  how: {
    title: 'Cómo funciona',
    steps: [
      { title: 'Usted conecta su cuenta profesional de Instagram', body: 'Usted mismo aprueba la conexión, desde su propia cuenta. Nada cambia para las personas que ya lo siguen.' },
      { title: 'Usted escribe sus respuestas en unos minutos', body: 'Sus palabras y sus enlaces: el saludo, el menú, el formulario de cotización, la página para agendar, y cuál palabra clave envía cuál.' },
      { title: 'Usted recibe un mensaje de texto apenas alguien escribe', body: 'Para entonces la respuesta ya salió. Usted retoma la conversación cuando pueda.' },
    ],
  },

  who: {
    title: 'Para quién es',
    body: 'Cocinas de comidas preparadas y cocinas caseras que toman pedidos por mensaje, jardinería, control de plagas, limpieza, salones y barberías, y contratistas.',
  },

  pricing: {
    title: 'Muy pronto',
    trial: `${OFFER.trialDays} días de prueba gratis`,
    selfServe: 'Usted lo activa por su cuenta',
    instagram: 'Instagram, para empezar',
    note: `${RESCUE_MODEL.es} Deje su correo aquí abajo y usted se entera primero.`,
  },

  notify: {
    title: 'Avíseme cuando salga',
    body: 'Deje su nombre y su correo y le enviaremos un solo mensaje el día que abra Rescate de Mensajes. Hoy no hay nada que comprar.',
    initialMessage: 'Avísenme cuando salga Rescate de Mensajes.',
    form: {
      firstNamePlaceholder: 'Nombre',
      lastNamePlaceholder: 'Apellido',
      emailPlaceholder: 'Correo electrónico',
      messagePlaceholder: '¿Qué es lo que más le preguntan por mensaje?',
      submitLabel: 'Avíseme cuando salga',
      submittingLabel: 'Agregándolo…',
      successTitle: 'Ya está en la lista',
      successMessage: 'Le escribiremos el día que abra Rescate de Mensajes.',
      mustHave: {
        label: '¿Qué lo haría indispensable para usted?',
        placeholder: 'Opcional: lo único que lo haría decir que sí.',
      },
    },
  },

  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      id: 'cold-messages',
      question: '¿Les va a escribir a personas que no lo contactaron?',
      answer: 'No. Instagram solo permite responderle a quien escribe o comenta primero. Eso es exactamente lo que esto atiende.',
    },
    {
      id: 'reply-myself',
      question: '¿Puedo contestar yo igual?',
      answer: 'Sí. La respuesta automática cubre los primeros segundos; la conversación es suya.',
    },
    {
      id: 'what-i-need',
      question: '¿Qué necesito?',
      answer: 'Una cuenta profesional de Instagram, de empresa o de creador. Usted mismo la conecta, desde su propia cuenta.',
    },
    {
      id: 'setup-time',
      question: '¿Cuánto tarda en quedar listo?',
      answer: 'Unos minutos, y usted lo hace por su cuenta: conecta su Instagram, escribe sus respuestas y empieza a contestar.',
    },
    {
      id: 'contract',
      question: '¿Hay contrato?',
      answer: `No. Los primeros ${OFFER.trialDays} días son gratis y usted podrá cancelar cuando quiera. ${RESCUE_MODEL.es}`,
    },
  ],

  closing: {
    title: 'La forma más rápida de juzgarlo es probarlo',
    body: `Envíe ${DEMO_KEYWORD} a ${INSTAGRAM_HANDLE} y vea lo que recibirían sus propios clientes. Después deje su correo y le avisamos el día que abra la aplicación.`,
  },

  breadcrumbs: {
    label: 'Ruta de navegación',
    home: 'Inicio',
    here: 'Rescate de Mensajes',
  },

  schema: {
    name: 'Rescate de Mensajes (DM Rescue)',
    serviceType: 'Respuestas automáticas a mensajes directos y comentarios de Instagram',
    audience: 'Negocios locales de servicios',
  },
};

export default { en, es };
