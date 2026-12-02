// The trade list for /missed-call-check, and a starting average job value for
// each trade.
//
// WHY THIS FILE IS NEW. The site had no single trade list before this page.
// The industry builds (pest control, lawn care) each carry their own copy, and
// every other trade was named inside a sentence somewhere. The check needs one
// list it can put in a dropdown, so this is it. Anything else that wants a
// trade list should import this rather than typing its own.
//
// ABOUT `defaultJobValue`. These are starting points to be typed over, not
// research, and nothing may present them as an industry figure. The page says
// so in words next to the field (see src/i18n/missedCallCheck.ts), and the
// visitor's own number replaces it the moment they touch it. If a real,
// citable source for job values ever turns up, it belongs here with the link
// beside it — until then these stay labelled as what they are: a sensible
// number to start from so nobody faces an empty form.
//
// Plain TypeScript with no React, so the config can be read at build time.
//
// Spanish labels: NEEDS NATIVE REVIEW (docs/SPANISH_REVIEW.md).

import type { Lang } from '../i18n/lang.ts';

export interface Trade {
  id: string;
  /** Dropdown label, per language. */
  label: Record<Lang, string>;
  /** Dollars. A starting point for "average job value", never stated as data. */
  defaultJobValue: number;
}

/**
 * The trades, in the order the dropdown shows them: the two the site already
 * builds for first, then the rest alphabetically by English label, then Other
 * last so it never sits in the middle of the list.
 */
export const TRADES: Trade[] = [
  { id: 'pest-control', label: { en: 'Pest control', es: 'Control de plagas' }, defaultJobValue: 150 },
  { id: 'lawn-care', label: { en: 'Lawn care & landscaping', es: 'Jardinería y paisajismo' }, defaultJobValue: 120 },
  { id: 'appliance-repair', label: { en: 'Appliance repair', es: 'Reparación de electrodomésticos' }, defaultJobValue: 200 },
  { id: 'auto-repair', label: { en: 'Auto repair & detailing', es: 'Taller mecánico y detallado' }, defaultJobValue: 450 },
  { id: 'barber-salon', label: { en: 'Barber shop & salon', es: 'Barbería y salón de belleza' }, defaultJobValue: 45 },
  { id: 'cleaning', label: { en: 'Cleaning services', es: 'Servicios de limpieza' }, defaultJobValue: 180 },
  { id: 'electrical', label: { en: 'Electrical', es: 'Electricidad' }, defaultJobValue: 350 },
  { id: 'garage-door', label: { en: 'Garage doors', es: 'Puertas de garaje' }, defaultJobValue: 350 },
  { id: 'general-contractor', label: { en: 'General contracting & remodeling', es: 'Contratista general y remodelación' }, defaultJobValue: 1500 },
  { id: 'handyman', label: { en: 'Handyman', es: 'Servicios de mantenimiento' }, defaultJobValue: 250 },
  { id: 'hvac', label: { en: 'HVAC (heating & cooling)', es: 'Aire acondicionado y calefacción' }, defaultJobValue: 450 },
  { id: 'plumbing', label: { en: 'Plumbing', es: 'Plomería' }, defaultJobValue: 350 },
  { id: 'pool-service', label: { en: 'Pool service', es: 'Mantenimiento de piscinas' }, defaultJobValue: 150 },
  { id: 'roofing', label: { en: 'Roofing', es: 'Techos' }, defaultJobValue: 1200 },
  { id: 'towing', label: { en: 'Towing & roadside', es: 'Grúas y asistencia en carretera' }, defaultJobValue: 150 },
  { id: 'other', label: { en: 'Other', es: 'Otro' }, defaultJobValue: 250 },
];

/** The trade the form starts on: "Other", so no trade is ever presumed. */
export const DEFAULT_TRADE_ID = 'other';

export function tradeById(id: string): Trade | undefined {
  return TRADES.find(t => t.id === id);
}

/** The starting job value for a trade, falling back to Other's. */
export function defaultJobValueFor(id: string): number {
  return (tradeById(id) ?? tradeById(DEFAULT_TRADE_ID)!).defaultJobValue;
}
