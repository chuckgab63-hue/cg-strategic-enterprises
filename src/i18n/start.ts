// /start and /es/start: the link hub the QR code on the business cards opens.
// Spanish: NEEDS NATIVE REVIEW (docs/SPANISH_REVIEW.md).
//
// Written for someone standing in front of Chuck holding the card, not for a
// search result: short lines, no pitch, nothing to read twice.
//
// Product rules this copy keeps, the same ones the Rescue pages keep:
//   - Missed-Call Rescue is text-back only, in development, and is never
//     called an AI receptionist (src/config/offers.ts says why).
//   - DM Rescue is Instagram, and only Instagram.
//   - No plan prices anywhere on this page. The only figure allowed on the
//     site is the optional $19 refundable deposit, and that lives on the
//     Rescue pages where it already is — not here.
//   - No competitor is named.

import { PHONE_DISPLAY } from '../config/site';
import type { StartLinkKey } from '../config/start';

/** One tap target: what it says, and the line under it. */
interface LinkCopy {
  label: string;
  detail: string;
}

const en = {
  /** The line under the name, from the card itself. */
  role: 'Founder, CG Strategic Enterprises',
  tagline: 'Rise above the busywork.',
  intro: 'Websites & automation for local businesses in Florida and Georgia.',
  cardAlt: 'The front of Chuck Gabbard’s business card: a phoenix rising from the surf at sunrise, with a figure in a beach chair on the sand, and the line "Rise above the busywork."',

  linksHeading: 'Start here',
  freeLabel: 'Free',
  newTab: 'Opens in a new tab',

  links: {
    missed_call_check: {
      label: 'Free Missed-Call Check',
      detail: 'Six questions. See what missed calls are costing you, with no sign-up.',
    },
    website_check: {
      label: 'Free Website Check',
      detail: 'Your site’s speed, mobile and search basics, scored in about a minute.',
    },
    lets_talk: {
      label: 'Talk to Alex',
      detail: 'My AI assistant, right in your browser. Uses your microphone.',
    },
    call: {
      label: `Call me: ${PHONE_DISPLAY}`,
      detail: 'Straight to my phone. Text works too.',
    },
    missed_call_rescue: {
      label: 'Missed-Call Rescue: join the launch list',
      detail: 'A missed call texts the caller back from your own number. In development — the list is free to join.',
    },
    dm_rescue: {
      label: 'DM Rescue: join the launch list',
      detail: 'Answers your Instagram DMs and comments in seconds. Coming soon — the list is free to join.',
    },
    meal_prep_demo: {
      label: 'See the meal-prep demo',
      detail: 'A real storefront and admin area you can click through. No sign-up.',
    },
    pest_control: {
      label: 'Pest control websites',
      detail: 'What a pest control build includes.',
    },
    lawn_care: {
      label: 'Lawn care & landscaping websites',
      detail: 'What a lawn and landscaping build includes.',
    },
  } as Record<StartLinkKey, LinkCopy>,

  workHeading: 'See my work',

  vcard: {
    heading: 'Save my contact',
    detail: 'Downloads a contact card your phone can add in one tap.',
    button: 'Save my contact',
  },

  footer: {
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    privacy: 'Privacy',
  },
};

const es: typeof en = {
  role: 'Fundador, CG Strategic Enterprises',
  tagline: 'Elévese por encima del trabajo repetitivo.',
  intro: 'Sitios web y automatización para negocios locales en Florida y Georgia.',
  cardAlt: 'El frente de la tarjeta de presentación de Chuck Gabbard: un fénix que se levanta de las olas al amanecer, con una figura en una silla de playa en la arena, y la frase en inglés "Rise above the busywork."',

  linksHeading: 'Empiece aquí',
  freeLabel: 'Gratis',
  newTab: 'Se abre en una pestaña nueva',

  links: {
    missed_call_check: {
      label: 'Revisión gratuita de llamadas perdidas',
      detail: 'Seis preguntas. Vea cuánto le cuestan las llamadas perdidas, sin registrarse.',
    },
    website_check: {
      label: 'Revisión gratuita de su sitio web',
      detail: 'La velocidad, el celular y lo básico de búsqueda de su sitio, con puntaje en un minuto.',
    },
    lets_talk: {
      label: 'Hable con Alex',
      detail: 'Mi asistente de IA, en su navegador. Usa su micrófono.',
    },
    call: {
      label: `Llámeme: ${PHONE_DISPLAY}`,
      detail: 'Directo a mi teléfono. También puede mandar un mensaje de texto.',
    },
    missed_call_rescue: {
      label: 'Rescate de Llamadas Perdidas: anótese en la lista de lanzamiento',
      detail: 'Una llamada perdida le contesta por mensaje de texto desde su propio número. En desarrollo; anotarse es gratis.',
    },
    dm_rescue: {
      label: 'Rescate de Mensajes: anótese en la lista de lanzamiento',
      detail: 'Contesta sus mensajes y comentarios de Instagram en segundos. Muy pronto; anotarse es gratis.',
    },
    meal_prep_demo: {
      label: 'Vea la demo de comidas preparadas',
      detail: 'Una tienda y un área de administración de verdad, para recorrer. Sin registrarse.',
    },
    pest_control: {
      label: 'Sitios web para control de plagas',
      detail: 'Lo que incluye un sitio para control de plagas.',
    },
    lawn_care: {
      label: 'Sitios web para jardinería y paisajismo',
      detail: 'Lo que incluye un sitio para jardinería y paisajismo.',
    },
  } as Record<StartLinkKey, LinkCopy>,

  workHeading: 'Vea mi trabajo',

  vcard: {
    heading: 'Guarde mi contacto',
    detail: 'Descarga una tarjeta de contacto que su teléfono agrega con un toque.',
    button: 'Guardar mi contacto',
  },

  footer: {
    emailLabel: 'Correo',
    phoneLabel: 'Teléfono',
    privacy: 'Privacidad',
  },
};

export default { en, es };
