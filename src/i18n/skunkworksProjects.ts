// "What we're building next" on /skunkworks: section copy, status labels and
// each project's text, keyed by the slug in src/config/skunkworksProjects.ts.
// Spanish: NEEDS NATIVE REVIEW (docs/SPANISH_REVIEW.md).
// Honesty rules apply in both languages: no upgraded statuses, metrics,
// results, client names or dates.

import type { ProjectStatus } from '../config/skunkworksProjects';

/**
 * The two statuses this page owns. 'ready' and 'in-use' are shared with
 * /pest-control and come from src/config/featureStatus.ts, so their words are
 * written once and never restated here.
 */
type OwnStatus = Extract<ProjectStatus, 'concept' | 'prototype'>;

/**
 * The "Rescue suite" note that sits above the cards: the group the five
 * self-serve 'Rescue' concepts belong to. Paragraphs, so the component does
 * not have to know how many there are.
 */
interface SuiteCopy {
  heading: string;
  body: string[];
}

interface ProjectCopy {
  title: string;
  hook: string;
  description: string;
  builtOn: string[];
  note?: string;
  linkLabel?: string;
}

const en = {
  heading: "What we're building next",
  intro: "Automation ideas for local service businesses, at different stages. Each card says honestly where it stands. If one fits your business, we're looking for pilot partners.",
  statuses: {
    concept: { label: 'Concept', meaning: "An idea we're designing." },
    prototype: { label: 'Prototype', meaning: 'Working internally or in a pilot.' },
  } as Record<OwnStatus, { label: string; meaning: string }>,
  filters: { all: 'All', concept: 'Concept', prototype: 'Prototype' } as Record<OwnStatus | 'all', string>,
  filterGroupLabel: 'Filter projects by status',
  showing: (shown: number, total: number) => `Showing ${shown} of ${total} projects`,
  builtOnLabel: (title: string) => `${title} is built on`,
  pilotCta: 'Want to pilot this?',
  pilotAria: (title: string) => `Want to pilot ${title}?`,
  // Sits above the cards and names the family the five self-serve 'Rescue'
  // concepts belong to. DM Rescue is deliberately not linked here and is not
  // called available: the app's own pages are on a held branch until Meta
  // approves App Review.
  // The sentence says "a self-serve DM Rescue" on purpose, and since
  // 2026-11-30 /dm-rescue agrees with it: the done-for-you offer is retired
  // and that page now says the self-serve app is launching soon. These two
  // pages have to keep saying the same thing.
  // WHEN DM RESCUE LAUNCHES: this is the spot. Add `linkLabel` to this object
  // in both languages and render a <Link to={lp(DM_RESCUE_PATH)}> after the
  // body in src/components/SkunkworksProjects.tsx, where the same marker is.
  // Nothing else on this page needs to change.
  rescueSuite: {
    heading: 'The Rescue suite',
    body: [
      'Small self-serve tools for service businesses. Each one catches a kind of lead that slips through: the call nobody answered, the message nobody saw, the form that got buried in an inbox, the review a customer meant to leave.',
      'They share one login, one dashboard and one bill. Switch on the one you need now, and add another when you need it. The first of them, a self-serve DM Rescue for Instagram, is launching soon.',
    ],
  } as SuiteCopy,
  projects: {
    'missed-call-rescue': {
      title: 'Missed-Call Rescue',
      hook: 'Every missed call gets a callback within seconds.',
      description:
        'When a business misses a call, an AI assistant calls or texts the caller back within seconds. It finds out what they need and books them in, before they move on to the next company on the list.',
      builtOn: ['Retell AI', 'Twilio', 'Make.com'],
      note: 'Texting depends on carrier (A2P) approval.',
      linkLabel: 'See the Missed-Call Rescue offer',
    },
    // The Rescue suite. Each one is a concept: no card here may say it is
    // available, and the two with a done-for-you sibling have to say which is
    // which in so many words.
    'review-rescue': {
      title: 'Review Rescue',
      hook: 'Ask for the review while the job is still fresh.',
      description:
        'When a job is marked done, the customer gets a text with a direct link to your Google review page. You can see who has been asked and who has not, so nobody gets asked twice.',
      builtOn: ['Twilio', 'Supabase', 'Stripe'],
      note: 'Every customer gets the same ask. Google does not allow sending only the happy ones to the review page.',
    },
    'lead-rescue': {
      title: 'Lead Rescue',
      hook: 'The form on your site answers before the lead cools off.',
      description:
        'Someone fills in a form on your website and a text goes straight back to them, while you get an alert with their details. Setting it up is one address pasted into the form tool you already use, so the form itself does not change.',
      builtOn: ['Webhooks', 'Twilio', 'Supabase'],
      note: 'Pairs with the websites we build, and works on a site someone else built.',
    },
    'missed-call-rescue-self-serve': {
      title: 'Missed-Call Rescue, self-serve',
      hook: 'The same callback, set up by you in an afternoon.',
      description:
        'Sign up, pick a number, forward your missed calls to it, and every caller you miss gets a text back. Missed-Call Rescue is the version we build and switch on for you; this is the one you set up yourself.',
      builtOn: ['Twilio', 'Supabase', 'Stripe'],
      note: 'Signing up includes registering your business to send texts. The phone carriers check that before your first message goes out.',
    },
    'ai-receptionist-self-serve': {
      title: 'AI receptionist, self-serve',
      hook: 'Answer a questionnaire; it answers your phone.',
      description:
        'You fill in a questionnaire about your hours, your services and what to say, and an AI receptionist answers calls from it. Leads land in the same dashboard as the rest of the suite. The Bilingual Voice Agent is the version we build with you; this is the one you set up yourself.',
      builtOn: ['Retell AI', 'Twilio', 'Supabase'],
    },
    'gbp-autopilot': {
      title: 'Google Business Profile Autopilot',
      hook: 'Your Google listing, kept busy, with your approval.',
      description:
        'Drafts the posts, the replies to reviews and the answers to questions people ask on your Google Business Profile. Nothing goes out until you approve it, from your phone or from the dashboard.',
      builtOn: ['Google Business Profile API', 'LLMs', 'Supabase'],
    },
    'field-tech-voice-notes': {
      title: 'Field Tech Voice Notes',
      hook: 'Talk through the job. The paperwork writes itself.',
      description:
        'After a job, technicians speak into their phone. AI turns the recording into structured job notes, a chemical-use log and a customer summary for the CRM. It is hands-free, so it works for people wearing gloves.',
      builtOn: ['Speech-to-text', 'LLMs', 'CRM integrations'],
    },
    'ai-for-software-without-an-api': {
      title: 'AI for Software Without an API',
      hook: "Automation for the tools that won't connect to anything.",
      description:
        'Some business software has no API or webhooks, so nothing can plug into it. A browser agent logs in and handles routine tasks the way a person would: exporting reports, updating records and pulling invoices.',
      builtOn: ['Browser automation agents'],
    },
    'ask-your-business-anything': {
      title: 'Ask Your Business Anything',
      hook: 'Plain-English questions, answered from your own data.',
      description:
        'Owners ask questions like “How many termite jobs did we do in September?” or “Whose licenses expire this quarter?” and get answers drawn from their own records, without building a report.',
      builtOn: ['Supabase / Postgres', 'LLMs'],
    },
    'training-in-a-box': {
      title: 'Training in a Box',
      hook: 'A short script becomes a complete lesson.',
      description:
        'Write a short script and get back an AI-presented video lesson, a quiz and progress tracking, for onboarding new hires or exam prep. For example, a five-minute lesson on ladder safety with a ten-question quiz.',
      builtOn: ['AI video (HeyGen)', 'Google Forms', 'Supabase'],
    },
    'ai-search-visibility-monitor': {
      title: 'AI Search Visibility Monitor',
      hook: 'Find out whether AI assistants recommend you.',
      description:
        'Tracks whether ChatGPT, Claude, Gemini and Google’s AI answers mention a local business when people ask them for recommendations. Where they don’t, it suggests fixes.',
      builtOn: ['LLM APIs', 'Scheduled checks'],
    },
    'photo-diagnosis-quote': {
      title: 'Photo → Diagnosis → Quote',
      hook: 'A customer’s photo becomes a ready-to-quote lead.',
      description:
        'A customer uploads a photo of a pest or problem, AI makes a first-guess identification, and the lead arrives with the photo and a suggested service. We first built it as a pest analyzer; the same pattern works for plumbing, roofing and more.',
      builtOn: ['Google Gemini', 'Make.com'],
      linkLabel: 'Read the One Source case study',
    },
    'feature-switches': {
      title: 'Feature Switches',
      hook: 'Buy what you use. Switch the rest on later.',
      description:
        'One registry owns every switchable part of a system, along with the pages, menus and endpoints it controls, so an owner can turn a module off without leaving a page reachable that nobody remembered to guard. Switching off hides and blocks; it never deletes.',
      builtOn: ['Astro', 'Supabase', 'Row Level Security'],
      linkLabel: 'See it as an interactive demo',
    },
    'digital-termite-contracts': {
      title: 'Digital Termite Contracts',
      hook: 'The termite file, out of the drawer.',
      description:
        'Every agreement in one searchable list, filed A–Z, with the cancel, renewal and retention dates worked out by the database rather than typed three times. Originals cannot be replaced or deleted, years of paper contracts import in batches with a person checking every field, and an inspector gets one PDF instead of four links.',
      builtOn: ['Astro', 'Supabase', 'Google Gemini', 'Make.com', 'BoldSign'],
      note: 'Sending for signature switches on once the client connects their own e-signature account.',
      linkLabel: 'See what it covers',
    },
    'bilingual-voice-agent': {
      title: 'Bilingual Voice Agent',
      hook: 'English or Spanish, without “press 2.”',
      description:
        'An AI assistant for phone and web that switches between English and Spanish automatically, so callers can use whichever language they’re comfortable in.',
      builtOn: ['Retell AI'],
    },
    'proposal-autopilot': {
      title: 'Proposal Autopilot',
      hook: 'From discovery call to draft proposal.',
      description:
        'A recorded discovery call becomes a requirements summary, a scope and a draft proposal, so clients get a clear plan faster.',
      builtOn: ['Transcription', 'LLMs', 'Document generation'],
    },
  } as Record<string, ProjectCopy>,
};

const es: typeof en = {
  heading: 'Lo que estamos construyendo',
  intro: 'Ideas de automatización para negocios locales de servicios, en distintas etapas. Cada tarjeta indica con honestidad en qué punto está. Si alguna le sirve a su negocio, buscamos socios para pruebas piloto.',
  statuses: {
    concept: { label: 'Concepto', meaning: 'Una idea que estamos diseñando.' },
    prototype: { label: 'Prototipo', meaning: 'Funciona internamente o en una prueba piloto.' },
  },
  filters: { all: 'Todos', concept: 'Concepto', prototype: 'Prototipo' },
  filterGroupLabel: 'Filtrar proyectos por estado',
  showing: (shown, total) => `Mostrando ${shown} de ${total} proyectos`,
  builtOnLabel: title => `Tecnologías de ${title}`,
  pilotCta: '¿Quiere probarlo como piloto?',
  pilotAria: title => `¿Quiere probar ${title} como piloto?`,
  // El mismo marcador que en inglés: cuando salga DM Rescue, agregue aquí
  // `linkLabel` y el enlace en el componente. Hasta entonces, sin enlace.
  rescueSuite: {
    heading: 'La familia Rescue',
    body: [
      'Herramientas pequeñas de autoservicio para negocios de servicios. Cada una atrapa un tipo de cliente que se escapa: la llamada que nadie contestó, el mensaje que nadie vio, el formulario que quedó enterrado en el correo, la reseña que el cliente pensaba dejar.',
      'Comparten un solo acceso, un solo panel y una sola factura. Active la que necesita ahora y agregue otra cuando le haga falta. La primera, un DM Rescue de autoservicio para Instagram, está por salir.',
    ],
  },
  projects: {
    'missed-call-rescue': {
      title: 'Rescate de llamadas perdidas',
      hook: 'Cada llamada perdida recibe respuesta en segundos.',
      description:
        'Cuando un negocio pierde una llamada, un asistente de IA le devuelve la llamada o le escribe a esa persona en cuestión de segundos. Averigua qué necesita y le agenda la cita, antes de que pase a la siguiente empresa de la lista.',
      builtOn: ['Retell AI', 'Twilio', 'Make.com'],
      note: 'El envío de mensajes de texto depende de la aprobación de los operadores (A2P).',
      linkLabel: 'Vea la oferta de Missed-Call Rescue',
    },
    // La familia Rescue. Todas son concepto, y las dos que tienen una hermana
    // que armamos nosotros tienen que decir con claridad cuál es cuál.
    'review-rescue': {
      title: 'Rescate de reseñas',
      hook: 'Pida la reseña cuando el trabajo todavía está fresco.',
      description:
        'Cuando se marca un trabajo como terminado, el cliente recibe un mensaje de texto con un enlace directo a su página de reseñas de Google. Usted ve a quién ya se le pidió y a quién no, así que a nadie se le pide dos veces.',
      builtOn: ['Twilio', 'Supabase', 'Stripe'],
      note: 'Todos los clientes reciben la misma invitación. Google no permite mandar a dejar una reseña solo a los que quedaron contentos.',
    },
    'lead-rescue': {
      title: 'Rescate de clientes potenciales',
      hook: 'El formulario de su sitio contesta antes de que se enfríe el interés.',
      description:
        'Alguien llena un formulario en su sitio web y de inmediato le sale un mensaje de texto a esa persona, mientras usted recibe un aviso con sus datos. Para instalarlo se pega una sola dirección en la herramienta de formularios que ya usa, así que el formulario no cambia.',
      builtOn: ['Webhooks', 'Twilio', 'Supabase'],
      note: 'Combina con los sitios web que construimos, y también funciona en un sitio que hizo otra persona.',
    },
    'missed-call-rescue-self-serve': {
      title: 'Rescate de llamadas perdidas, autoservicio',
      hook: 'La misma devolución de llamada, instalada por usted en una tarde.',
      description:
        'Se registra, elige un número, desvía sus llamadas perdidas a ese número, y cada persona a la que no le contestó recibe un mensaje de texto. Rescate de llamadas perdidas es la versión que armamos y activamos nosotros; esta la configura usted.',
      builtOn: ['Twilio', 'Supabase', 'Stripe'],
      note: 'Al registrarse se inscribe su negocio para poder enviar mensajes de texto. Los operadores telefónicos lo revisan antes de que salga el primer mensaje.',
    },
    'ai-receptionist-self-serve': {
      title: 'Recepcionista con IA, autoservicio',
      hook: 'Conteste un cuestionario y ella contesta su teléfono.',
      description:
        'Usted llena un cuestionario sobre sus horarios, sus servicios y qué debe decir, y una recepcionista con IA contesta las llamadas con esa información. Los clientes potenciales llegan al mismo panel que el resto de la familia. El Agente de voz bilingüe es la versión que armamos junto con usted; esta la configura usted mismo.',
      builtOn: ['Retell AI', 'Twilio', 'Supabase'],
    },
    'gbp-autopilot': {
      title: 'Perfil de Google en piloto automático',
      hook: 'Su ficha de Google, siempre activa, con su aprobación.',
      description:
        'Prepara las publicaciones, las respuestas a las reseñas y las respuestas a las preguntas que la gente hace en su Perfil de Negocio de Google. Nada se publica hasta que usted lo aprueba, desde su celular o desde el panel.',
      builtOn: ['API de Google Business Profile', 'LLMs', 'Supabase'],
    },
    'field-tech-voice-notes': {
      title: 'Notas de voz para técnicos de campo',
      hook: 'Cuente cómo fue el trabajo. El papeleo se hace solo.',
      description:
        'Después de un trabajo, los técnicos le hablan a su celular. La IA convierte la grabación en notas de trabajo ordenadas, un registro de uso de productos químicos y un resumen para el cliente en el CRM. No hace falta usar las manos, así que funciona aunque tengan los guantes puestos.',
      builtOn: ['Voz a texto', 'LLMs', 'Integraciones con CRM'],
    },
    'ai-for-software-without-an-api': {
      title: 'IA para software sin API',
      hook: 'Automatización para las herramientas que no se conectan con nada.',
      description:
        'Algunos programas para negocios no tienen API ni webhooks, así que nada puede conectarse con ellos. Un agente de navegador inicia sesión y se encarga de las tareas rutinarias como lo haría una persona: exportar informes, actualizar registros y descargar facturas.',
      builtOn: ['Agentes de automatización del navegador'],
    },
    'ask-your-business-anything': {
      title: 'Pregúntele lo que quiera a su negocio',
      hook: 'Preguntas en lenguaje sencillo, respondidas con sus propios datos.',
      description:
        'Los dueños hacen preguntas como “¿Cuántos trabajos de termitas hicimos en septiembre?” o “¿A quién se le vencen las licencias este trimestre?” y obtienen respuestas a partir de sus propios registros, sin tener que armar un informe.',
      builtOn: ['Supabase / Postgres', 'LLMs'],
    },
    'training-in-a-box': {
      title: 'Capacitación lista para usar',
      hook: 'Un guion breve se convierte en una lección completa.',
      description:
        'Escriba un guion breve y reciba una lección en video presentada por IA, un cuestionario y seguimiento del progreso, para la incorporación de personal nuevo o la preparación de exámenes. Por ejemplo, una lección de cinco minutos sobre seguridad con escaleras con un cuestionario de diez preguntas.',
      builtOn: ['Video con IA (HeyGen)', 'Google Forms', 'Supabase'],
    },
    'ai-search-visibility-monitor': {
      title: 'Monitor de visibilidad en búsquedas con IA',
      hook: 'Descubra si los asistentes de IA lo recomiendan.',
      description:
        'Revisa si ChatGPT, Claude, Gemini y las respuestas con IA de Google mencionan a un negocio local cuando las personas les piden recomendaciones. Si no lo mencionan, sugiere mejoras.',
      builtOn: ['APIs de LLM', 'Revisiones programadas'],
    },
    'photo-diagnosis-quote': {
      title: 'Foto → Diagnóstico → Cotización',
      hook: 'La foto de un cliente se convierte en un cliente potencial listo para cotizar.',
      description:
        'Un cliente sube una foto de una plaga o de un problema, la IA hace una primera identificación y el cliente potencial llega con la foto y un servicio sugerido. Primero lo creamos como un analizador de plagas; el mismo modelo funciona para plomería, techos y más.',
      builtOn: ['Google Gemini', 'Make.com'],
      linkLabel: 'Lea el caso de estudio de One Source',
    },
    'feature-switches': {
      title: 'Interruptores de funciones',
      hook: 'Compre lo que usa. Active el resto después.',
      description:
        'Un solo registro es dueño de cada parte activable del sistema, junto con las páginas, los menús y los endpoints que controla, así que el dueño puede desactivar un módulo sin dejar accesible una página que nadie se acordó de proteger. Desactivar oculta y bloquea; nunca borra.',
      builtOn: ['Astro', 'Supabase', 'Row Level Security'],
      linkLabel: 'Véalo como demostración interactiva',
    },
    'digital-termite-contracts': {
      title: 'Contratos digitales de termitas',
      hook: 'El archivo de termitas, fuera del cajón.',
      description:
        'Todos los acuerdos en una sola lista con búsqueda, archivados de A a Z, con las fechas de cancelación, renovación y conservación calculadas por la base de datos en lugar de escribirse tres veces. Los originales no se pueden reemplazar ni borrar, años de contratos en papel se importan por lotes con una persona que revisa cada campo, y un inspector recibe un solo PDF en vez de cuatro enlaces.',
      builtOn: ['Astro', 'Supabase', 'Google Gemini', 'Make.com', 'BoldSign'],
      note: 'El envío para firma se activa cuando el cliente conecta su propia cuenta de firma electrónica.',
      linkLabel: 'Vea qué incluye',
    },
    'bilingual-voice-agent': {
      title: 'Agente de voz bilingüe',
      hook: 'Inglés o español, sin “oprima 2”.',
      description:
        'Un asistente de IA para teléfono y web que cambia entre inglés y español automáticamente, para que cada persona hable en el idioma con el que se sienta más cómoda.',
      builtOn: ['Retell AI'],
    },
    'proposal-autopilot': {
      title: 'Propuestas en piloto automático',
      hook: 'De la llamada inicial al borrador de propuesta.',
      description:
        'Una llamada inicial grabada se convierte en un resumen de requisitos, un alcance y un borrador de propuesta, para que los clientes reciban un plan claro más rápido.',
      builtOn: ['Transcripción', 'LLMs', 'Generación de documentos'],
    },
  },
};

export default { en, es };
