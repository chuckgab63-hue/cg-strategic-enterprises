// /missed-call-check: page copy, the 7-day log, the "Email me this report"
// form and the plain-text report sent to the contact webhook.
//
// Spanish: NEEDS NATIVE REVIEW (docs/SPANISH_REVIEW.md).
//
// HONESTY RULES FOR THIS FILE, which is the lead magnet in front of a product
// that is not for sale yet:
//
//  * No statistics. Not one. `voicemailLine` is a plain sentence about what
//    people do, with no figure and no "studies show" — if a real, citable
//    source for it ever exists it gets a visible link, and until then the
//    sentence stays unquantified. It said "Most callers" until 2026-12-02;
//    "most" is a quantified claim with nothing behind it, so it is "Many" now.
//    Do not put "most" back without a source to link.
//  * The per-trade job values are a starting point, not data, and
//    `valueHint` says so where the visitor can see it.
//  * "At risk", never "lost", for the money. The check counts every
//    unanswered caller as at risk because it does not ask how many call back
//    (src/lib/missedCall/check.ts) — "lost" would be a stronger claim than
//    the arithmetic supports.
//  * No price for Missed-Call Rescue. The $19 deposit is the only figure
//    allowed, it comes from src/config/launchDeposit.ts, and it is only ever
//    offered after the free signup (src/components/LaunchDepositOffer.tsx).
//    The page must NOT say "nothing to buy" while a deposit is configured:
//    that sentence shipped next to a form that then offered one, for the few
//    hours between this page going live and 2026-12-02. `rescueFree` is the
//    no-deposit sentence and the page swaps it for the Rescue page's own
//    `deposit.optional` whenever a Payment Link is set. Describing the
//    deposit in that line is not the same as offering it: the BUTTON still
//    only ever appears in the success panel, after the free signup, which is
//    what the rule above is about and what /missed-call-rescue has always
//    done in its own body copy.
//  * Text-back only. Never "call back", never "answers your calls", never
//    "AI receptionist" — that is a different product on a different page.
//  * The positioning line rules out a bot CONVERSATION, not a bot voice. A
//    forwarded call does hear a short synthesised greeting (Polly.Joanna)
//    before the text goes out, so "no robot on your phone line" would not
//    survive a customer ringing the number. Chuck settled this wording on
//    2026-12-02 and getcgstrategic.com carries it word for word — keep the
//    two identical.
//  * The Spanish says "escrito por usted", not "con sus palabras": Spanish
//    "sus" does not say whose words, and whose words go out is the entire
//    claim. The English needs no equivalent change.

/** The numbers a report line needs, already formatted in the page language. */
export interface CheckSummaryValues {
  trade: string;
  calls: string;
  missed: string;
  afterHours: string;
  afterHoursShare: string;
  value: string;
  closeRate: string;
  missedPerMonth: string;
  missedPerYear: string;
  jobsPerMonth: string;
  perMonth: string;
  perYear: string;
  link: string;
}

const en = {
  badge: 'Free check',
  title: 'You know your customers. Do you know your missed calls?',
  intro: 'Answer six quick questions and see how many calls you are missing and what they could be worth. It takes under a minute, there is nothing to sign up for, and your answers stay in your browser unless you ask us to email the report.',

  inputsHeading: 'Your numbers',
  fields: {
    trade: { label: 'What do you do?' },
    callsPerWeek: { label: 'Calls you get in a typical week', unit: 'calls' },
    missed: { label: 'Roughly how many go unanswered', hint: 'After hours, on a job, or already on another line.' },
    afterHours: { label: 'Of those, how many come after hours or at the weekend' },
    avgJobValue: { label: 'Average job value', unit: '$', hint: 'A starting point for your trade — type your own number over it.' },
    closeRate: { label: 'Of new callers, the share that usually turn into a job', unit: '%' },
  },
  unitCalls: 'calls',
  unitPct: '%',
  unitLabel: 'Answer in',
  // "%" on its own computes to no accessible name, so the two radios carry
  // spoken labels of their own rather than being announced as "pct".
  unitCallsAria: 'a number of calls',
  unitPctAria: 'a percentage',

  resultsHeading: 'What that adds up to',
  missedHeading: 'Calls you are missing',
  perWeek: 'a week',
  perMonth: 'a month',
  perYear: 'a year',
  jobsLabel: 'Jobs you could be losing each month',
  headlineLabel: 'Revenue at risk each month',
  yearlyLabel: 'Which is about {amount} a year',
  formulaHeading: 'How that is worked out',
  formula: [
    'Your missed calls a week, times 4.33 weeks, gives the calls you miss in a month.',
    'Those, times the share of callers who usually turn into a job, gives the jobs at risk.',
    'Those jobs, times your average job value, gives the revenue at risk.',
  ],
  formulaNote: 'Every number here comes from your own answers. We count each unanswered call as at risk, which is why this says "at risk" and not "lost" — some of those callers do try again.',
  voicemailLine: 'Many callers who reach voicemail just call the next business.',
  afterHoursLine: 'Most of your missed calls land when you are shut. Those callers are not waiting until Monday.',
  zeroState: 'Enter your calls per week to see what this adds up to.',

  logHeading: 'Check your real numbers',
  logIntro: 'The figures above are as good as your guess. If you want to know, count for a week: one line per call, seven days. Most owners find more than they expected.',
  logHowHeading: 'Where to find your missed calls',
  logHow: [
    'Your phone keeps a call log. Missed and declined calls are usually on their own tab or marked in red.',
    'Most carriers also show your calls when you sign in to their app or website, which is useful if calls ring on more than one phone.',
    'If your calls go through a VoIP or answering system, its dashboard will have the record.',
  ],
  logHowNote: 'Where exactly this sits differs by phone and carrier, so we have kept this general rather than guess at menus we cannot see.',
  logColumns: { day: 'Day', time: 'Time', answered: 'Answered or missed?', calledBack: 'Called back?', becameJob: 'Became a job?' },
  logPrint: 'Print this tracker',
  logRerunHeading: 'Got a week of real numbers?',
  logRerunIntro: 'Put your totals in above and the estimate runs again on what actually happened.',

  ctaHeading: 'What to do with this',
  emailHeading: 'Email me this report',
  emailIntro: 'We will send this estimate to you, so you have it to hand.',
  form: {
    firstName: 'First name',
    email: 'Email',
    businessName: 'Business name (optional)',
    phone: 'Mobile phone (optional)',
    honeypot: 'Leave this field empty',
    submit: 'Email me this report',
    sending: 'Sending...',
    successTitle: 'Your report is on its way',
    successBefore: "We'll email it to ",
    successAfter: ' shortly.',
    sendAnother: 'Send to another address',
    firstNameRequired: 'Please enter your first name.',
    errorBefore: "That didn't go through. Email us at",
    errorOr: 'or call',
  },

  rescueHeading: 'Missed-Call Rescue',
  rescueIntro: 'A missed call does not have to be a lost one. Missed-Call Rescue texts the caller back from your own number, in your words, the moment a call goes unanswered — and texts you so you know it happened.',
  rescuePositioning: 'No bot conversation. Callers hear a quick greeting, then get a real text in your words, and you keep your number.',
  rescueInDev: "It's in development.",
  /**
   * Only true while no deposit is configured. With a Payment Link set, the
   * page says the deposit sentence instead — taken from the Rescue page's own
   * copy, never restated here, so there is one description of the deposit on
   * the site (src/i18n/missedCallRescue.ts, `deposit.optional`).
   */
  rescueFree: 'Joining the launch list is free, and there is nothing to buy.',
  rescueCta: 'Join the launch list',
  rescueLearnMore: 'How Missed-Call Rescue works',

  calculatorHeading: 'Want to go deeper?',
  calculatorIntro: 'The full calculator adds the callers who never try again and what a repeat customer is worth over time.',
  calculatorCta: 'Open the missed-call cost calculator',

  breadcrumbs: { label: 'Breadcrumb', home: 'Home', here: 'Free missed-call check' },
  schema: { name: 'Free Missed-Call Check', description: 'A free estimate of how many calls a business misses and what that revenue is worth.' },

  summary: (v: CheckSummaryValues) => [
    'Your free missed-call check',
    '',
    'What you told us:',
    `- Trade: ${v.trade}`,
    `- Calls in a typical week: ${v.calls}`,
    `- Calls that go unanswered: ${v.missed} a week`,
    `- Of those, after hours or at the weekend: ${v.afterHours} (${v.afterHoursShare})`,
    `- Average job value: ${v.value}`,
    `- New callers who turn into a job: ${v.closeRate}`,
    '',
    'What that adds up to (estimates from your own numbers):',
    `- Missed calls a month: ${v.missedPerMonth}`,
    `- Missed calls a year: ${v.missedPerYear}`,
    `- Jobs at risk each month: ${v.jobsPerMonth}`,
    `- Revenue at risk each month: ${v.perMonth}`,
    `- Revenue at risk each year: ${v.perYear}`,
    '',
    'Each unanswered call is counted as at risk, so this is "at risk" rather than "lost": some of those callers do try again.',
    '',
    `Run it again: ${v.link}`,
  ].join('\n'),
};

const es: typeof en = {
  badge: 'Revisión gratis',
  title: 'Usted conoce a sus clientes. ¿Conoce sus llamadas perdidas?',
  intro: 'Responda seis preguntas rápidas y vea cuántas llamadas está perdiendo y cuánto podrían valer. Toma menos de un minuto, no hay que registrarse y sus respuestas se quedan en su navegador a menos que nos pida el informe por correo.',

  inputsHeading: 'Sus números',
  fields: {
    trade: { label: '¿A qué se dedica?' },
    callsPerWeek: { label: 'Llamadas que recibe en una semana normal', unit: 'llamadas' },
    missed: { label: 'Más o menos cuántas quedan sin contestar', hint: 'Fuera de horario, en un trabajo o ya hablando en otra línea.' },
    afterHours: { label: 'De esas, cuántas llegan fuera de horario o el fin de semana' },
    avgJobValue: { label: 'Valor promedio de un trabajo', unit: '$', hint: 'Un punto de partida para su oficio: escriba su propio número encima.' },
    closeRate: { label: 'De las personas que llaman por primera vez, cuántas se convierten en trabajo', unit: '%' },
  },
  unitCalls: 'llamadas',
  unitPct: '%',
  unitLabel: 'Responder en',
  unitCallsAria: 'un número de llamadas',
  unitPctAria: 'un porcentaje',

  resultsHeading: 'A cuánto suma eso',
  missedHeading: 'Llamadas que está perdiendo',
  perWeek: 'por semana',
  perMonth: 'por mes',
  perYear: 'por año',
  jobsLabel: 'Trabajos que podría estar perdiendo cada mes',
  headlineLabel: 'Ingresos en riesgo cada mes',
  yearlyLabel: 'Es decir, unos {amount} al año',
  formulaHeading: 'Cómo se calcula',
  formula: [
    'Sus llamadas perdidas por semana, por 4.33 semanas, dan las llamadas que pierde en un mes.',
    'Esas, por la proporción de personas que normalmente se convierten en trabajo, dan los trabajos en riesgo.',
    'Esos trabajos, por el valor promedio de un trabajo, dan los ingresos en riesgo.',
  ],
  formulaNote: 'Todos los números salen de sus propias respuestas. Contamos cada llamada sin contestar como en riesgo, y por eso dice "en riesgo" y no "perdidos": algunas de esas personas vuelven a llamar.',
  voicemailLine: 'Muchas de las personas que caen en el buzón de voz simplemente llaman al siguiente negocio.',
  afterHoursLine: 'La mayoría de sus llamadas perdidas llegan cuando está cerrado. Esas personas no van a esperar hasta el lunes.',
  zeroState: 'Ingrese sus llamadas por semana para ver a cuánto suma esto.',

  logHeading: 'Compruebe sus números reales',
  logIntro: 'Los números de arriba valen tanto como su estimación. Si quiere saberlo de verdad, cuente durante una semana: una línea por llamada, siete días. A la mayoría le salen más de las que esperaba.',
  logHowHeading: 'Dónde encontrar sus llamadas perdidas',
  logHow: [
    'Su teléfono guarda un registro de llamadas. Las perdidas y rechazadas suelen estar en su propia pestaña o marcadas en rojo.',
    'Casi todas las compañías telefónicas también muestran sus llamadas al entrar a su aplicación o su sitio web, lo cual ayuda si las llamadas suenan en más de un teléfono.',
    'Si sus llamadas pasan por un sistema VoIP o un servicio de contestación, el registro está en su panel.',
  ],
  logHowNote: 'El lugar exacto cambia según el teléfono y la compañía, así que lo dejamos general en vez de adivinar menús que no podemos ver.',
  logColumns: { day: 'Día', time: 'Hora', answered: '¿Contestada o perdida?', calledBack: '¿Devolvió la llamada?', becameJob: '¿Se convirtió en trabajo?' },
  logPrint: 'Imprimir esta hoja',
  logRerunHeading: '¿Ya tiene una semana de números reales?',
  logRerunIntro: 'Ponga sus totales arriba y la estimación se vuelve a calcular con lo que de verdad pasó.',

  ctaHeading: 'Qué hacer con esto',
  emailHeading: 'Envíenme este informe',
  emailIntro: 'Le enviamos esta estimación para que la tenga a mano.',
  form: {
    firstName: 'Nombre',
    email: 'Correo electrónico',
    businessName: 'Nombre del negocio (opcional)',
    phone: 'Teléfono celular (opcional)',
    honeypot: 'Deje este campo vacío',
    submit: 'Envíenme este informe',
    sending: 'Enviando...',
    successTitle: 'Su informe va en camino',
    successBefore: 'Se lo enviaremos a ',
    successAfter: ' en breve.',
    sendAnother: 'Enviar a otro correo',
    firstNameRequired: 'Por favor escriba su nombre.',
    errorBefore: 'No se pudo enviar. Escríbanos a',
    errorOr: 'o llame al',
  },

  rescueHeading: 'Missed-Call Rescue',
  rescueIntro: 'Una llamada perdida no tiene que ser un cliente perdido. Missed-Call Rescue le manda un mensaje de texto a quien llamó, desde su propio número y con sus palabras, en el momento en que una llamada queda sin contestar, y a usted le avisa por texto para que lo sepa.',
  rescuePositioning: 'Sin conversaciones con un robot. Quien le llama escucha un saludo breve y luego recibe un mensaje de texto real, escrito por usted, y usted conserva su número.',
  rescueInDev: 'Está en desarrollo.',
  rescueFree: 'Entrar a la lista de lanzamiento es gratis y no hay nada que comprar.',
  rescueCta: 'Únase a la lista de lanzamiento',
  rescueLearnMore: 'Cómo funciona Missed-Call Rescue',

  calculatorHeading: '¿Quiere ver más a fondo?',
  calculatorIntro: 'La calculadora completa agrega a quienes nunca vuelven a llamar y lo que vale un cliente que regresa con el tiempo.',
  calculatorCta: 'Abrir la calculadora del costo de las llamadas perdidas',

  breadcrumbs: { label: 'Ruta de navegación', home: 'Inicio', here: 'Revisión gratis de llamadas perdidas' },
  schema: { name: 'Revisión gratis de llamadas perdidas', description: 'Una estimación gratuita de cuántas llamadas pierde un negocio y cuánto valen esos ingresos.' },

  summary: (v: CheckSummaryValues) => [
    'Su revisión gratuita de llamadas perdidas',
    '',
    'Lo que nos dijo:',
    `- Oficio: ${v.trade}`,
    `- Llamadas en una semana normal: ${v.calls}`,
    `- Llamadas sin contestar: ${v.missed} por semana`,
    `- De esas, fuera de horario o el fin de semana: ${v.afterHours} (${v.afterHoursShare})`,
    `- Valor promedio de un trabajo: ${v.value}`,
    `- Personas que llaman por primera vez y se convierten en trabajo: ${v.closeRate}`,
    '',
    'A cuánto suma eso (estimaciones hechas con sus propios números):',
    `- Llamadas perdidas por mes: ${v.missedPerMonth}`,
    `- Llamadas perdidas por año: ${v.missedPerYear}`,
    `- Trabajos en riesgo cada mes: ${v.jobsPerMonth}`,
    `- Ingresos en riesgo cada mes: ${v.perMonth}`,
    `- Ingresos en riesgo cada año: ${v.perYear}`,
    '',
    'Cada llamada sin contestar se cuenta como en riesgo, así que esto es "en riesgo" y no "perdido": algunas de esas personas vuelven a llamar.',
    '',
    `Vuelva a calcularlo: ${v.link}`,
  ].join('\n'),
};

export default { en, es };
