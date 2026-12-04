// /missed-call-rescue and /es/missed-call-rescue: the Missed-Call Rescue app.
// Plain TypeScript with no React, so the FAQ and its JSON-LD can also be
// written into the pre-rendered HTML (src/i18n/prerender.ts).
//
// REWRITTEN 2026-12-01. This page used to sell a done-for-you AI receptionist
// at $497 setup plus $149 a month, live in 14 days. All of that is retired.
// Missed-Call Rescue is now a self-serve app in development, and the two
// changes that matter most are not about the price:
//
//   1. IT IS TEXT, NOT VOICE. It never places a call and never answers one
//      out loud. A call the owner misses triggers a text back to the caller
//      from the business's own number, an alert to the owner, and a thread in
//      the dashboard. Nothing in here may say "receptionist", "answers the
//      call", "asks the caller" or anything else that implies a voice.
//   2. THE AI RECEPTIONIST IS A DIFFERENT PRODUCT. That is Alex, on its own
//      page and its own number. This page does not mention Alex, does not
//      show the (904) number as a thing to try, and does not borrow its demo.
//      The old page did all three, which is how a text-back app ended up
//      described as a receptionist in the first place.
//
// Two rules it shares with /dm-rescue until the apps open:
//
//   * No price. Not in the copy, not in the JSON-LD, not in a meta
//      description. The model is one sentence, in src/i18n/rescueModel.ts.
//   * One way to reach us: the launch form below, tagged with
//      MISSED_CALL_RESCUE_WAITLIST_SOURCE. No calendar link, no phone number.
//
// ADDED 2026-12-01, same day: the optional launch deposit (`deposit` below,
// and src/config/launchDeposit.ts). It is the one figure either Rescue page
// may print, and it is not a plan price — it is a refundable hold on a place
// in the first launch group, $19, credited to the first bill. Everything in
// that block is a SECOND version of copy that already exists free of it:
// `deposit.notifyBody` for `notify.body`, `deposit.closingBody` for
// `closing.body`, `deposit.faq` appended to `faq`. The page picks between them
// on whether a Payment Link is configured, so a build with no link set says
// nothing about a deposit nobody can pay. Both versions are tested.
//
// Honesty rules for this page: no results, no testimonials, no call volumes
// and no "studies show" figures. Carrier texting registration (A2P 10DLC) is
// the one promise with a date nobody here controls, and on a text-only app it
// gates the whole product rather than one feature — so it says so on the item,
// again in the FAQ, and never as a single number or a date.
//
// `included.items` is a Record over the inclusion keys in
// src/config/offers.ts, so an inclusion added there fails the build until both
// languages describe it.
//
// Spanish: NEEDS NATIVE REVIEW (docs/SPANISH_REVIEW.md). The product name
// "Missed-Call Rescue" stays in English, as it already does on /es/contact and
// the Spanish missed-call calculator.

import { MISSED_CALL_RESCUE as OFFER } from '../config/offers.ts';
import type { InclusionKey } from '../config/offers.ts';
import { LAUNCH_DEPOSIT } from '../config/launchDeposit.ts';
import type { ContactFormCopy } from '../components/ContactForm';
import type { FaqItem } from './faq.ts';
import { RESCUE_MODEL } from './rescueModel.ts';

export { MISSED_CALL_RESCUE_PATH } from '../config/offers.ts';

/**
 * What the launch-notification form tags its submissions with, so the leads
 * sheet shows a waitlist signup for what it is rather than another page
 * enquiry. The DM Rescue page has the matching one.
 */
export const MISSED_CALL_RESCUE_WAITLIST_SOURCE = 'missed-call-rescue-waitlist';

/**
 * The booking-link tags for this product (src/config/booking.ts).
 *
 * Nothing on the page uses them: the calendar was the done-for-you offer's
 * call to action and there is no done-for-you offer. They stay because they
 * are this product's identity in the analytics, and because the leads sheet
 * still has rows carrying them.
 */
export const MISSED_CALL_RESCUE_CAMPAIGN = 'missedcallrescue';

const [weeksFrom, weeksTo] = OFFER.textBackApprovalWeeks;

interface Included {
  title: string;
  body: string;
}

const en = {
  eyebrow: 'In development',
  title: 'Every missed call texts them back.',
  intro: `A call you cannot pick up does not end at voicemail. The caller gets a text straight back from your number, you get an alert, and the whole conversation waits for you in one place. Missed-Call Rescue is becoming a self-serve app: you sign up, forward your line to it, write your own messages, and the first ${OFFER.trialDays} days are free. In development.`,

  /** The page's one call to action until the app opens. */
  ctaNotify: 'Get notified at launch',

  // The hero clip (RESCUE_VIDEO in src/config/videos.ts). The length in the
  // caption is the row's own `seconds`, so it cannot drift from the file.
  video: {
    label: 'Missed-Call Rescue intro: how a missed call gets an instant text back',
    caption: '46-second intro: one missed call, from the ring to the text in their hand.',
  },

  problem: {
    title: 'What this fixes',
    cards: [
      'The call that came in while you were under a sink',
      'The 7pm caller who rang the next company on Google instead',
      'The voicemail you heard three hours later, from a number that had already booked someone else.',
    ],
  },

  who: {
    title: "Who it's for",
    body: 'Pest control, lawn care and landscaping, cleaning, meal prep, and other local service businesses that miss calls while on a job or after hours — where the caller simply rings the next company on Google.',
  },

  how: {
    title: 'How it works',
    steps: [
      { title: 'You sign up and forward your line', body: 'You keep your own number. You point its missed and after-hours calls at the app yourself, with the forwarding codes your carrier already gives you.' },
      { title: 'You write your messages in a few minutes', body: 'Your words: what the caller gets back, where it sends them, and what the alert to you says. No questionnaire, and no call with us before you start.' },
      { title: 'You get a text the moment a call is missed', body: 'The text to the caller has already gone out by then. You pick the conversation up whenever you are out of the truck.' },
    ],
  },

  included: {
    title: 'What the app does',
    intro: 'Everything below runs on your own business number, from the moment you switch it on.',
    items: {
      textBack: {
        title: 'An instant text back to the caller',
        body: "The moment a call goes unanswered, the caller gets a text from your number — your words, with your name on it, so they have you in their phone instead of a voicemail they will not leave.",
      },
      alerts: {
        title: 'An alert to you, right away',
        body: 'Every missed call sends you an alert with the number and the time, so the lead is on your phone before you are back in the truck.',
      },
      inbox: {
        title: 'Every thread in one dashboard',
        body: 'The text that went out, anything the caller sent back, and what you replied — one conversation per caller, all of them in one list rather than scattered across phones.',
      },
      yourWords: {
        title: 'Your messages, written by you',
        body: 'You write what goes out and you change it whenever you want. Different messages for business hours and after hours, and a link if you want to send one.',
      },
      forwarding: {
        title: 'Works on the number you already have',
        body: 'You keep your number. Forwarding sends on only the calls you do not answer, so your trucks, your cards, your website and your Google profile never change.',
      },
      textOnly: {
        title: 'Text only, and it never calls anyone',
        body: 'This app does not place calls and does not answer them out loud. Nobody gets a robot on the line — they get a text from your business. The AI receptionist that does answer calls is a different product of ours.',
      },
    } as Record<InclusionKey, Included>,
    // Shown beside the text-back item, not in fine print. On a text-only app
    // this gates the whole product, not one feature of it, so it has to be
    // impossible to miss and it has to stay a range.
    a2pNote: `Texting from a business number needs that business's own carrier texting registration (A2P 10DLC) before the first message can go out. That usually takes ${weeksFrom}–${weeksTo} weeks and it is the carriers' queue, not ours. Signing up will include filing it.`,
    finePrint: 'Message volume will be included up to a fair-use limit. Heavy volume will be billed at cost, and the limit will be on the plan page before you sign up.',
  },

  // How it will be sold: one sentence, shared with /dm-rescue and the Rescue
  // suite note on /skunkworks, and carrying no figure.
  pricing: {
    title: 'In development',
    trial: `${OFFER.trialDays}-day free trial`,
    selfServe: 'You set it up yourself',
    textBack: 'Text back, not a voice bot',
    note: RESCUE_MODEL.en,
  },

  // The launch-notification form: the page's one way to reach us. No phone
  // number here — the (904) line reaches Alex, which is not this app.
  notify: {
    title: 'Get notified at launch',
    body: 'Leave your name and email and we will send one message the day Missed-Call Rescue opens. Nothing to buy today.',
    /**
     * The message box is required on this form as it is everywhere else, so
     * it arrives pre-filled: a launch signup should be name, email, send.
     */
    initialMessage: 'Tell me when Missed-Call Rescue opens.',
    form: {
      firstNamePlaceholder: 'First name',
      lastNamePlaceholder: 'Last name',
      emailPlaceholder: 'Email address',
      messagePlaceholder: 'How many calls do you reckon you miss in a week?',
      submitLabel: 'Get notified at launch',
      submittingLabel: 'Adding you…',
      successTitle: "You're on the list.",
      successMessage: 'We will email you the day Missed-Call Rescue opens.',
      mustHave: {
        label: 'What would make it a must-have for you?',
        placeholder: 'Optional — the one thing that would make you say yes.',
      },
    } as ContactFormCopy,
  },

  /**
   * The optional launch deposit. Shown only where a Payment Link is
   * configured; src/config/launchDeposit.ts says why, and holds the figure
   * that every sentence here takes from it.
   *
   * The offer appears after the free signup has gone through, never before:
   * nothing on this page asks for money until the visitor is already on the
   * list and has been told so.
   */
  deposit: {
    /** The one sentence that replaces "Nothing to buy today." wherever it appeared. */
    optional: `Joining the list is free. If you want a guaranteed spot in the first group, there's an optional ${LAUNCH_DEPOSIT.display} deposit, fully refundable and credited to your first bill.`,
    /** Shown in the form's success panel, under "You're on the list." */
    offer: `Want a guaranteed spot in the first group? Hold it with a ${LAUNCH_DEPOSIT.display} deposit. It comes off your first bill at launch, and it's fully refundable any time before then.`,
    button: `Hold my spot for ${LAUNCH_DEPOSIT.display}`,
    /** Turning the deposit down goes back to the plain confirmation, not to the form. */
    decline: 'No thanks, just tell me when it launches',
    /**
     * The banner on ?spot=held, where Stripe's after-payment redirect lands.
     * A display flag only — see SPOT_PARAM. "Reply to your receipt" is the
     * refund route because Stripe emails the receipt from our address.
     */
    held: {
      title: 'Your spot is held.',
      body: "We'll email you the day Missed-Call Rescue opens. Need a refund? Just reply to your receipt.",
    },
    /** Appended to the FAQ, and so to the page's FAQPage structured data. */
    faq: {
      id: 'pay-to-join',
      question: 'Do I have to pay anything to join?',
      answer: `No. The list is free. The ${LAUNCH_DEPOSIT.display} deposit is optional. It holds a spot in the first launch group, comes off your first bill, and is refunded in full if you ask before launch or if we don't launch.`,
    } as FaqItem,
    /** `notify.body` with the deposit named instead of "Nothing to buy today." */
    notifyBody: `Leave your name and email and we will send one message the day Missed-Call Rescue opens. Joining the list is free. If you want a guaranteed spot in the first group, there's an optional ${LAUNCH_DEPOSIT.display} deposit, fully refundable and credited to your first bill.`,
    /** `closing.body`, the same way. */
    closingBody: `Joining the list is free. If you want a guaranteed spot in the first group, there's an optional ${LAUNCH_DEPOSIT.display} deposit, fully refundable and credited to your first bill. Leave your email and we will tell you the day it opens, with the first ${OFFER.trialDays} days free.`,
  },

  // One line pointing at the other app in the suite. Not a section: the
  // visitor came here for the phone, and this is a note, not a pitch.
  dmCrossLink: {
    text: 'Get leads from Instagram too? DM Rescue is the same idea for your DMs',
  },

  /**
   * The free check, near the top of the page: the way into this product that
   * asks nothing of the visitor while the app itself is still in development.
   * Every Missed-Call call to action on this site points at it.
   */
  check: {
    title: 'Not sure how many calls you are missing?',
    body: 'Take the free missed-call check. Six questions, under a minute, no sign-up, and the numbers are on the page as soon as you answer them.',
    positioning: 'No bot conversation. Callers hear a quick greeting, then get a real text in your words, and you keep your number.',
    link: 'Free missed-call check',
  },

  calculator: {
    title: 'See what missed calls cost you',
    body: 'Put in your own calls per week, how many you miss and what a customer is worth. The estimate is yours, from your numbers, and the calculator works today whether or not the app is open.',
    link: 'Open the missed-call cost calculator',
  },

  proof: {
    title: 'We are not new at this',
    body: 'The app is in development; the company behind it is not. We built the website and the office system behind One Source Total Pest Control, a Jacksonville pest control company, and the narrated tour walks through the site a customer lands on and the admin area the office works in. We build those end to end, and nothing about the Rescue apps changes that.',
    // English links to the tour section; /es/pest-control has no tour (the
    // narration is English only), so the Spanish half points at the page
    // itself instead of an anchor that is not there.
    link: { label: 'Watch the pest control tour', path: '/pest-control#tour' },
  },

  faqTitle: 'Frequently asked questions',
  faq: [
    {
      id: 'keep-my-number',
      question: 'Do I keep my number?',
      answer: 'Yes. Your number stays yours and stays where it is. You set up forwarding on it, so your trucks, cards, website and Google profile keep the number they already show.',
    },
    {
      id: 'i-answer-myself',
      question: 'What if I answer the call myself?',
      answer: 'Then nothing goes out. Forwarding only sends a call on when you do not answer it, or when you are closed, so your own answered calls work exactly as they do today.',
    },
    {
      id: 'does-it-answer-calls',
      question: 'Does it answer the phone?',
      answer: 'No. It is text only — it never places a call and never picks one up, so nobody gets a robot on the line. The missed call triggers a text from your number instead. We do build an AI receptionist that answers calls out loud; that is a different product.',
    },
    {
      id: 'text-back-start',
      question: 'When can it start sending texts?',
      answer: `As soon as your carrier texting registration (A2P 10DLC) is approved. That is a carrier queue, not something we control, and it usually takes ${weeksFrom}–${weeksTo} weeks. Signing up will include filing it, and we will say where yours stands while you wait.`,
    },
    {
      id: 'spanish',
      question: 'Does it work in Spanish?',
      answer: 'Yes. You write the messages, so you can write them in English, in Spanish, or both — and the dashboard reads in either language.',
    },
    {
      id: 'when-can-i-get-it',
      question: 'When can I get it?',
      answer: `It is in development, so there is no date to give you and no price yet. ${RESCUE_MODEL.en} Leave your email below and you will hear the day it opens, before anyone else does.`,
    },
  ] as FaqItem[],

  closing: {
    title: 'Be first in line',
    body: `There is nothing to buy today. Leave your email and we will tell you the day it opens, with the first ${OFFER.trialDays} days free.`,
  },

  breadcrumbs: {
    label: 'Breadcrumb',
    home: 'Home',
    here: 'Missed-Call Rescue',
  },

  // Structured data only; never shown on the page. No `offers` key, in either
  // language: there is no price, and an Offer with no price is worse than no
  // Offer at all.
  schema: {
    name: 'Missed-Call Rescue',
    serviceType: 'Automatic text-back for missed and after-hours calls',
    audience: 'Local service businesses',
  },
};

const es: typeof en = {
  eyebrow: 'En desarrollo',
  title: 'Cada llamada perdida recibe un mensaje de texto.',
  intro: `Una llamada que usted no alcanza a contestar ya no termina en el buzón de voz. La persona recibe de inmediato un mensaje de texto desde su número, usted recibe un aviso, y la conversación completa lo espera en un solo lugar. Missed-Call Rescue está convirtiéndose en una aplicación de autoservicio: usted se registra, desvía su línea, escribe sus propios mensajes y los primeros ${OFFER.trialDays} días son gratis. En desarrollo.`,

  ctaNotify: 'Avíseme cuando salga',

  video: {
    label: 'Presentación de Missed-Call Rescue: cómo una llamada perdida recibe un mensaje de texto al instante',
    caption: 'Presentación de 63 segundos: una llamada perdida, desde que suena hasta el mensaje en su celular.',
  },

  problem: {
    title: 'Qué resuelve',
    cards: [
      'La llamada que entró mientras usted estaba debajo de un lavabo',
      'La persona que llamó a las 7 de la tarde y marcó a la siguiente empresa de Google',
      'El mensaje de voz que escuchó tres horas después, de un número que ya había contratado a otro.',
    ],
  },

  who: {
    title: 'Para quién es',
    body: 'Control de plagas, jardinería y paisajismo, limpieza, comidas preparadas y otros negocios locales de servicios que pierden llamadas mientras están en un trabajo o fuera del horario de atención, cuando quien llama simplemente marca a la siguiente empresa que aparece en Google.',
  },

  how: {
    title: 'Cómo funciona',
    steps: [
      { title: 'Usted se registra y desvía su línea', body: 'Usted conserva su número. Usted mismo manda al sistema las llamadas que no contesta y las de fuera de horario, con los códigos de desvío que su operador ya le da.' },
      { title: 'Usted escribe sus mensajes en unos minutos', body: 'Con sus palabras: qué recibe la persona que llamó, a dónde se le manda y qué dice el aviso que le llega a usted. Sin cuestionarios y sin ninguna llamada con nosotros antes de empezar.' },
      { title: 'Usted recibe un aviso en cuanto se pierde una llamada', body: 'A esa altura el mensaje a la persona ya salió. Usted retoma la conversación cuando pueda bajarse de la camioneta.' },
    ],
  },

  included: {
    title: 'Qué hace la aplicación',
    intro: 'Todo lo de abajo funciona con el número de su negocio, desde el momento en que usted lo activa.',
    items: {
      textBack: {
        title: 'Un mensaje de texto inmediato a quien llamó',
        body: 'En el momento en que una llamada se queda sin contestar, la persona recibe un mensaje de texto desde su número, con sus palabras y con su nombre, para que lo tenga en el celular en lugar de un buzón de voz donde no va a dejar nada.',
      },
      alerts: {
        title: 'Un aviso para usted, de inmediato',
        body: 'Cada llamada perdida le manda un aviso con el número y la hora, para que el cliente potencial esté en su celular antes de que usted vuelva a la camioneta.',
      },
      inbox: {
        title: 'Todas las conversaciones en un solo panel',
        body: 'El mensaje que salió, lo que contestó la persona y lo que respondió usted: una conversación por cada quien llamó, todas en una lista en lugar de repartidas entre varios celulares.',
      },
      yourWords: {
        title: 'Sus mensajes, escritos por usted',
        body: 'Usted escribe lo que sale y lo cambia cuando quiera. Mensajes distintos para el horario de atención y para fuera de horario, y un enlace si quiere mandar uno.',
      },
      forwarding: {
        title: 'Funciona con el número que ya tiene',
        body: 'Usted conserva su número. El desvío solo pasa las llamadas que usted no contesta, así que sus camionetas, sus tarjetas, su sitio web y su perfil de Google no cambian nunca.',
      },
      textOnly: {
        title: 'Solo mensajes de texto: nunca llama a nadie',
        body: 'Esta aplicación no hace llamadas ni las contesta en voz. A nadie le va a contestar un robot en la línea: a la persona le llega un mensaje de texto de su negocio. La recepcionista con IA que sí contesta llamadas es otro producto nuestro.',
      },
    },
    a2pNote: `Para enviar mensajes de texto desde el número de un negocio hace falta primero el registro de mensajería con los operadores (A2P 10DLC) de ese negocio. Eso suele tardar de ${weeksFrom} a ${weeksTo} semanas y es una fila de los operadores, no algo que controlemos. El registro va incluido cuando usted se dé de alta.`,
    finePrint: 'El volumen de mensajes irá incluido hasta un límite de uso razonable. Un volumen alto se cobrará al costo, y el límite estará en la página del plan antes de que usted se registre.',
  },

  pricing: {
    title: 'En desarrollo',
    trial: `${OFFER.trialDays} días de prueba gratis`,
    selfServe: 'Usted lo activa por su cuenta',
    textBack: 'Mensajes de texto, no un robot de voz',
    note: RESCUE_MODEL.es,
  },

  notify: {
    title: 'Avíseme cuando salga',
    body: 'Déjenos su nombre y su correo y le mandamos un solo mensaje el día que salga Missed-Call Rescue. Hoy no hay nada que comprar.',
    initialMessage: 'Avísenme cuando salga Missed-Call Rescue.',
    form: {
      firstNamePlaceholder: 'Nombre',
      lastNamePlaceholder: 'Apellido',
      emailPlaceholder: 'Correo electrónico',
      messagePlaceholder: '¿Cuántas llamadas calcula que pierde en una semana?',
      submitLabel: 'Avíseme cuando salga',
      submittingLabel: 'Agregándolo…',
      successTitle: 'Ya está en la lista.',
      successMessage: 'Le escribimos el día que salga Missed-Call Rescue.',
      mustHave: {
        label: '¿Qué lo haría indispensable para usted?',
        placeholder: 'Opcional: lo único que lo haría decir que sí.',
      },
    },
  },

  // NEEDS NATIVE REVIEW (docs/SPANISH_REVIEW.md), and more than the rest of
  // this file: it is the only Spanish copy on the site that asks for money.
  // "depósito" is the word used, "reembolsable" for refundable, and the offer
  // keeps "usted" like everything else on /es.
  deposit: {
    optional: `Unirse a la lista es gratis. Si quiere un lugar asegurado en el primer grupo, hay un depósito opcional de ${LAUNCH_DEPOSIT.display}, totalmente reembolsable y que se le acredita a su primera factura.`,
    offer: `¿Quiere un lugar asegurado en el primer grupo? Resérvelo con un depósito de ${LAUNCH_DEPOSIT.display}. Se le descuenta de su primera factura cuando salga la aplicación y es totalmente reembolsable en cualquier momento antes de eso.`,
    button: `Reservar mi lugar por ${LAUNCH_DEPOSIT.display}`,
    decline: 'No, gracias; solo avísenme cuando salga',
    held: {
      title: 'Su lugar está reservado.',
      body: 'Le escribimos el día que salga Missed-Call Rescue. ¿Necesita un reembolso? Solo responda a su recibo.',
    },
    faq: {
      id: 'pay-to-join',
      question: '¿Tengo que pagar algo para unirme a la lista?',
      answer: `No. La lista es gratis. El depósito de ${LAUNCH_DEPOSIT.display} es opcional: reserva un lugar en el primer grupo, se le descuenta de su primera factura y se le devuelve completo si usted lo pide antes del lanzamiento o si no llegamos a lanzar.`,
    },
    notifyBody: `Déjenos su nombre y su correo y le mandamos un solo mensaje el día que salga Missed-Call Rescue. Unirse a la lista es gratis. Si quiere un lugar asegurado en el primer grupo, hay un depósito opcional de ${LAUNCH_DEPOSIT.display}, totalmente reembolsable y que se le acredita a su primera factura.`,
    closingBody: `Unirse a la lista es gratis. Si quiere un lugar asegurado en el primer grupo, hay un depósito opcional de ${LAUNCH_DEPOSIT.display}, totalmente reembolsable y que se le acredita a su primera factura. Déjenos su correo y le decimos el día que salga, con los primeros ${OFFER.trialDays} días gratis.`,
  },

  dmCrossLink: {
    text: '¿También le llegan clientes por Instagram? Rescate de Mensajes es lo mismo para sus mensajes directos',
  },

  check: {
    title: '¿No sabe cuántas llamadas está perdiendo?',
    body: 'Haga la revisión gratuita de llamadas perdidas. Seis preguntas, menos de un minuto, sin registrarse, y los números aparecen en la página en cuanto las responda.',
    positioning: 'Sin conversaciones con un robot. Quien le llama escucha un saludo breve y luego recibe un mensaje de texto real, escrito por usted, y usted conserva su número.',
    link: 'Revisión gratis de llamadas perdidas',
  },

  calculator: {
    title: 'Vea cuánto le cuestan las llamadas perdidas',
    body: 'Ingrese sus propias llamadas por semana, cuántas no contesta y cuánto vale un cliente. La estimación es suya, hecha con sus números, y la calculadora funciona hoy, haya salido la aplicación o no.',
    link: 'Abrir la calculadora del costo de las llamadas perdidas',
  },

  proof: {
    title: 'No es lo primero que hacemos',
    body: 'La aplicación está en desarrollo; la empresa que la hace, no. Construimos el sitio web y el sistema de oficina de One Source Total Pest Control, una empresa de control de plagas de Jacksonville. Ese trabajo lo hacemos nosotros de principio a fin y nada de esto lo cambia.',
    link: { label: 'Vea la página de control de plagas', path: '/pest-control' },
  },

  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      id: 'keep-my-number',
      question: '¿Conservo mi número?',
      answer: 'Sí. Su número sigue siendo suyo y se queda donde está. Usted configura el desvío en él, así que sus camionetas, tarjetas, sitio web y perfil de Google mantienen el número que ya muestran.',
    },
    {
      id: 'i-answer-myself',
      question: '¿Y si yo contesto la llamada?',
      answer: 'Entonces no sale nada. El desvío solo pasa la llamada cuando usted no la contesta o cuando está cerrado, así que las llamadas que usted sí atiende funcionan igual que hoy.',
    },
    {
      id: 'does-it-answer-calls',
      question: '¿Contesta el teléfono?',
      answer: 'No. Es solo mensajes de texto: nunca hace una llamada ni contesta una, así que a nadie le contesta un robot en la línea. La llamada perdida dispara un mensaje de texto desde su número. Sí construimos una recepcionista con IA que contesta llamadas en voz, pero ese es otro producto.',
    },
    {
      id: 'text-back-start',
      question: '¿Cuándo puede empezar a enviar mensajes?',
      answer: `En cuanto se apruebe su registro de mensajería con los operadores (A2P 10DLC). Esa es una fila de los operadores, no algo que controlemos, y suele tardar de ${weeksFrom} a ${weeksTo} semanas. El registro va incluido cuando usted se dé de alta, y le decimos en qué paso va el suyo mientras espera.`,
    },
    {
      id: 'spanish',
      question: '¿Funciona en español?',
      answer: 'Sí. Usted escribe los mensajes, así que puede escribirlos en inglés, en español o en los dos, y el panel se lee en cualquiera de los dos idiomas.',
    },
    {
      id: 'when-can-i-get-it',
      question: '¿Cuándo lo puedo tener?',
      answer: `Está en desarrollo, así que no hay una fecha que darle ni un precio todavía. ${RESCUE_MODEL.es} Déjenos su correo abajo y será de los primeros en saberlo el día que salga.`,
    },
  ],

  closing: {
    title: 'Sea de los primeros',
    body: `Hoy no hay nada que comprar. Déjenos su correo y le decimos el día que salga, con los primeros ${OFFER.trialDays} días gratis.`,
  },

  breadcrumbs: {
    label: 'Ruta de navegación',
    home: 'Inicio',
    here: 'Missed-Call Rescue',
  },

  schema: {
    name: 'Missed-Call Rescue',
    serviceType: 'Mensaje de texto automático para llamadas perdidas y fuera de horario',
    audience: 'Negocios locales de servicios',
  },
};

export default { en, es };
