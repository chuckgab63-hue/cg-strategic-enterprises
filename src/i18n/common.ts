// Site-wide strings: header, footer, "Let's Talk" chooser, language toggle,
// Spanish prompt and 404. Spanish: NEEDS NATIVE REVIEW (docs/SPANISH_REVIEW.md).

import { BUSINESS_NAME, EMAIL, PHONE_DISPLAY } from '../config/site';

const en = {
  nav: {
    services: 'Services',
    engine: 'Automation & Workflows',
    // Short enough for the header; the footer's Services column keeps the
    // full "Online Ordering for Meal Prep". /portfolio is gone and redirects
    // here, so this is the nav slot that used to say Work.
    mealPrepNav: 'Meal Prep',
    videos: 'Videos',
    skunkworks: 'Skunkworks',
    contact: 'Contact',
    pestControl: 'Pest Control',
    // Header only, like mealPrepNav above: the footer's Services column keeps
    // the full label. English reads the same either way; Spanish shortens to
    // "Plagas", which is what keeps the Spanish header row from outgrowing the
    // English one and overlapping the wordmark (see GlobalHeader's WIDTHS note).
    pestControlNav: 'Pest Control',
    lawnCare: 'Lawn Care',
    mealPrep: 'Meal Prep Calculator',
    missedCallCheck: 'Free Missed-Call Check',
    websiteCheck: 'Website Check',
    missedCallCalculator: 'Missed-Call Calculator',
    faq: 'FAQ',
    answeringService: 'AI Answering Service',
    // The footer's Services column; the header's six links are full by now.
    missedCallRescue: 'Missed-Call Rescue',
    dmRescue: 'DM Rescue',
    mealPrepOrdering: 'Online Ordering for Meal Prep',
    searchAi: 'Search & AI Visibility',
    websites: 'Websites',
    privacy: 'Privacy Policy',
    terms: 'Terms',
  },
  mainNavLabel: 'Main',
  menu: 'Menu',
  callAriaLabel: `Call ${BUSINESS_NAME} at ${PHONE_DISPLAY}`,
  emailAriaLabel: `Email ${BUSINESS_NAME} at ${EMAIL}`,
  letsTalk: "Let's Talk",
  orSendMessage: 'Or send us a message',
  bookCall: {
    label: 'Book a free intro call',
    note: '',
    detail: 'A free 30-minute Zoom call with Chuck.',
  },
  chooser: {
    title: "Let's talk",
    close: 'Close',
    alexTitle: 'Talk to Alex',
    alexSubtext: 'Our AI assistant, right in your browser. Uses your microphone.',
    fallbackNote: "Can't connect, or no mic? Call us instead.",
    call: 'Call',
    tapToCall: 'Prefer the phone? Tap to call.',
    dialFromPhone: 'Prefer the phone? Dial it from your phone.',
  },
  footer: {
    services: 'Services',
    freeTools: 'Free tools',
    company: 'Company',
    contact: 'Contact',
    serving: 'Serving Florida and Georgia',
    rights: 'All rights reserved.',
  },
  // The icon links in the footer and on /contact. Each icon label names who the
  // profile belongs to, because the icon is the whole of the link. `google` is
  // the visible text of the Google Business Profile link on /contact, not an
  // aria-label, so it reads as a sentence rather than naming an owner.
  social: {
    heading: 'Follow us',
    facebook: 'CG Strategic on Facebook',
    linkedin: 'CG Strategic on LinkedIn',
    instagram: 'CG Strategic on Instagram',
    google: 'Find us on Google',
  },
  langToggle: {
    groupLabel: 'Language',
  },
  spanishPrompt: {
    question: '¿Prefiere español?',
    action: 'Ver esta página en español',
    dismiss: 'Cerrar',
  },
  notFound: {
    eyebrow: 'Error 404',
    title: 'Page not found',
    body: "The page you're looking for doesn't exist or has moved.",
    home: 'Back to home',
    contact: 'Contact us',
  },
};

const es: typeof en = {
  nav: {
    // Services link and the footer's new labels and headings: NEW, not yet reviewed.
    services: 'Servicios',
    engine: 'Automatización y flujos de trabajo',
    // Header only. NEEDS NATIVE REVIEW: shortened from "Comidas preparadas" so
    // the Spanish header fits; the footer and the page titles keep the full
    // name. Check it still reads as the meal-prep service and not as food
    // generally.
    mealPrepNav: 'Comidas',
    videos: 'Videos',
    skunkworks: 'Skunkworks',
    contact: 'Contacto',
    pestControl: 'Control de plagas',
    // Header only. NEEDS NATIVE REVIEW: shortened from "Control de plagas";
    // the footer's Services column still says it in full.
    pestControlNav: 'Plagas',
    lawnCare: 'Jardinería',
    mealPrep: 'Calculadora de comidas preparadas',
    missedCallCheck: 'Revisión gratis de llamadas perdidas',
    websiteCheck: 'Revisión del sitio web',
    missedCallCalculator: 'Calculadora de llamadas perdidas',
    faq: 'Preguntas frecuentes',
    answeringService: 'Atención telefónica con IA',
    // The product name stays in English, as on /es/contact. NEW, not yet reviewed.
    missedCallRescue: 'Missed-Call Rescue',
    dmRescue: 'Rescate de Mensajes',
    mealPrepOrdering: 'Pedidos en línea para comidas preparadas',
    searchAi: 'Visibilidad en buscadores e IA',
    websites: 'Sitios web',
    privacy: 'Política de privacidad',
    terms: 'Términos',
  },
  mainNavLabel: 'Principal',
  menu: 'Menú',
  callAriaLabel: `Llamar a ${BUSINESS_NAME} al ${PHONE_DISPLAY}`,
  emailAriaLabel: `Enviar un correo electrónico a ${BUSINESS_NAME} a ${EMAIL}`,
  letsTalk: 'Hablemos',
  orSendMessage: 'O envíenos un mensaje',
  bookCall: {
    label: 'Agende una llamada introductoria gratuita',
    note: '(página en inglés)',
    detail: 'Una llamada gratuita de 30 minutos por Zoom con Chuck.',
  },
  chooser: {
    title: 'Hablemos',
    close: 'Cerrar',
    alexTitle: 'Alex, nuestro asistente de IA',
    alexSubtext: 'Directamente en su navegador. Usa su micrófono. Alex habla español e inglés.',
    fallbackNote: '¿No logra conectarse o no tiene micrófono? Llámenos.',
    call: 'Llamar al',
    tapToCall: '¿Prefiere hablar por teléfono? Toque para llamar.',
    dialFromPhone: '¿Prefiere hablar por teléfono? Marque este número desde su celular.',
  },
  footer: {
    services: 'Servicios',
    freeTools: 'Herramientas gratuitas',
    company: 'Empresa',
    contact: 'Contacto',
    serving: 'Atendemos Florida y Georgia',
    rights: 'Todos los derechos reservados.',
  },
  social: {
    heading: 'Síganos',
    facebook: 'CG Strategic en Facebook',
    linkedin: 'CG Strategic en LinkedIn',
    instagram: 'CG Strategic en Instagram',
    google: 'Encuéntrenos en Google',
  },
  langToggle: {
    groupLabel: 'Idioma',
  },
  spanishPrompt: en.spanishPrompt,
  notFound: {
    eyebrow: 'Error 404',
    title: 'Página no encontrada',
    body: 'La página que busca no existe o cambió de dirección.',
    home: 'Volver al inicio',
    contact: 'Contáctenos',
  },
};

export default { en, es };
