import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ContactForm from '../components/ContactForm';
import EstimateEmailForm from '../components/EstimateEmailForm';
import LaunchDepositOffer from '../components/LaunchDepositOffer';
import { MISSED_CALL_CHECK_PATH, MISSED_CALL_RESCUE_PATH } from '../config/offers';
import { depositLink } from '../config/launchDeposit';
import { DEFAULT_TRADE_ID, TRADES, defaultJobValueFor } from '../config/trades';
import { breadcrumbJsonLdText } from '../i18n/breadcrumbs';
import { LOCALE } from '../i18n/lang';
import missedCallRescue, { MISSED_CALL_RESCUE_WAITLIST_SOURCE } from '../i18n/missedCallRescue';
import checkDict from '../i18n/missedCallCheck';
import { useLang, useLocalePath, useT } from '../i18n/useLang';
import { trackEvent } from '../lib/analytics';
import { DEFAULT_CLOSE_RATE_PCT, runCheck, type CheckInputs, type Unit } from '../lib/missedCall/check';
import { formatCount, formatMoney, formatPct } from '../lib/missedCall/format';
import {
  buildCheckSubmission, MISSED_CALL_CHECK_HONEYPOT,
} from '../lib/missedCall/checkSubmission';

// /missed-call-check and /es/missed-call-check: the free missed-call check, the
// lead magnet in front of Missed-Call Rescue.
//
// Four steps down one column on a phone, two columns from `lg` up:
//
//   1. Six questions. Nothing is required to see an answer and there is no
//      sign-up gate — the results are on the page as soon as there is a number
//      of calls to work with, which is the whole promise of the page.
//   2. The results, from the SAME formula as /missed-call-calculator
//      (src/lib/missedCall/check.ts hands the answers to the calculator's
//      model). Two pages quoting different money from the same facts is the
//      thing that mapping exists to prevent.
//   3. The 7-day log, for an owner who would rather count than guess. It
//      prints (see the @media print block in src/index.css, keyed on
//      .mcc-print) and the totals go straight back into step 1.
//   4. The report by email, then the free launch list with the optional
//      deposit inside the form's success panel — the launch form and the
//      deposit offer are the SAME components and the SAME copy the Rescue page
//      uses (src/pages/MissedCallRescue.tsx), imported rather than restated,
//      so the offer can never differ between the two pages.
//
// HONESTY. No statistic appears on this page: `voicemailLine` is an
// unquantified sentence and there is no citation because there is no source to
// cite. The money says "at risk", not "lost". The per-trade job values are a
// starting point and say so. Missed-Call Rescue is text-back only, in
// development, and carries no price but the $19 deposit.

/** Everything that goes in the convenience draft, as strings off the inputs. */
interface Draft {
  trade: string;
  callsPerWeek: string;
  missed: string;
  missedUnit: Unit;
  afterHours: string;
  afterHoursUnit: Unit;
  avgJobValue: string;
  closeRate: string;
  /** Whether the visitor has typed their own job value over the trade default. */
  valueTouched: boolean;
}

const EMPTY: Draft = {
  trade: DEFAULT_TRADE_ID,
  callsPerWeek: '',
  missed: '',
  missedUnit: 'calls',
  afterHours: '',
  afterHoursUnit: 'calls',
  avgJobValue: String(defaultJobValueFor(DEFAULT_TRADE_ID)),
  closeRate: String(DEFAULT_CLOSE_RATE_PCT),
  valueTouched: false,
};

/**
 * The draft, so a visitor who prints the tracker, closes the tab and comes
 * back a week later does not retype their six answers. Nothing else is stored
 * and nothing is ever sent from it; storage throws in private windows and with
 * site data blocked, so every access is guarded.
 */
const DRAFT_KEY = 'cg-missed-call-check';

function readDraft(): Draft {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return EMPTY;
    const saved = JSON.parse(raw) as Partial<Draft>;
    // Field by field, so a stored value of the wrong shape cannot reach the inputs.
    return {
      trade: typeof saved.trade === 'string' ? saved.trade : EMPTY.trade,
      callsPerWeek: typeof saved.callsPerWeek === 'string' ? saved.callsPerWeek : EMPTY.callsPerWeek,
      missed: typeof saved.missed === 'string' ? saved.missed : EMPTY.missed,
      missedUnit: saved.missedUnit === 'pct' ? 'pct' : 'calls',
      afterHours: typeof saved.afterHours === 'string' ? saved.afterHours : EMPTY.afterHours,
      afterHoursUnit: saved.afterHoursUnit === 'pct' ? 'pct' : 'calls',
      avgJobValue: typeof saved.avgJobValue === 'string' ? saved.avgJobValue : EMPTY.avgJobValue,
      closeRate: typeof saved.closeRate === 'string' ? saved.closeRate : EMPTY.closeRate,
      valueTouched: saved.valueTouched === true,
    };
  } catch {
    return EMPTY;
  }
}

function storeDraft(draft: Draft) {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // Not remembered; the check still works.
  }
}

const num = (v: string) => (v === '' ? 0 : Number(v));

const cardClass = 'bg-slate-900/50 border border-slate-800 rounded-3xl p-5 sm:p-8 flex flex-col gap-6';
const numberBoxClass = 'flex items-center shrink-0 w-32 bg-slate-950 border border-slate-700 focus-within:border-brand-orange rounded-xl transition-colors';
const numberInputClass = 'w-full min-w-0 bg-transparent focus:outline-none py-2.5 text-white text-base sm:text-sm tabular-nums text-right';
const secondaryLinkClass = 'text-center border border-slate-600 text-slate-200 px-6 py-3 rounded-full font-bold tracking-widest uppercase text-xs hover:border-brand-orange hover:text-brand-orange transition-colors';

/** A labelled number field with a slider beside it, as on the calculator. */
function NumberField({
  label, hint, value, onChange, max, sliderMax, step, prefix, suffix, unit,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  max: number;
  sliderMax: number;
  step: number;
  prefix?: string;
  suffix?: string;
  /** Spoken after the number for screen readers, e.g. "calls". */
  unit?: string;
}) {
  const lang = useLang();
  const id = useId();
  const labelId = useId();
  const hintId = useId();
  const n = num(value);
  const spoken = prefix === '$' ? formatMoney(n, lang)
    : suffix === '%' ? formatPct(n, lang)
    : `${formatCount(n, lang)}${unit ? ` ${unit}` : ''}`;
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-3">
        <label id={labelId} htmlFor={id} className="text-sm font-bold text-slate-200">{label}</label>
        <div className={numberBoxClass}>
          {prefix && <span className="pl-3 text-slate-400 text-base sm:text-sm" aria-hidden="true">{prefix}</span>}
          <input
            id={id}
            type="number" inputMode="decimal" min={0} max={max} step={step}
            aria-describedby={hint ? hintId : undefined}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={`${numberInputClass} ${prefix ? 'pl-1' : 'pl-3'} ${suffix ? 'pr-1' : 'pr-3'}`}
          />
          {suffix && <span className="pr-3 text-slate-400 text-sm" aria-hidden="true">{suffix}</span>}
        </div>
      </div>
      <input
        type="range" min={0} max={sliderMax} step={step}
        aria-labelledby={labelId}
        aria-valuetext={spoken}
        value={Math.min(n, sliderMax)}
        onChange={(e) => onChange(e.target.value)}
        className="w-full accent-brand-orange cursor-pointer"
      />
      {hint && <p id={hintId} className="text-[11px] text-slate-400 leading-relaxed">{hint}</p>}
    </div>
  );
}

/**
 * A "how many" answer with a calls/% switch beside it.
 *
 * A real radio group in a fieldset rather than two buttons, so the unit is
 * announced as a choice and reachable with the arrow keys.
 */
function CountOrPctField({
  label, hint, value, unit, onValue, onUnit, unitLabel, unitCalls, unitPct, unitCallsAria, unitPctAria, max,
}: {
  label: string;
  hint?: string;
  value: string;
  unit: Unit;
  onValue: (v: string) => void;
  onUnit: (u: Unit) => void;
  unitLabel: string;
  unitCalls: string;
  unitPct: string;
  unitCallsAria: string;
  unitPctAria: string;
  max: number;
}) {
  const id = useId();
  const hintId = useId();
  const group = useId();
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-bold text-slate-200">{label}</label>
      <div className="flex items-center gap-3 flex-wrap">
        <div className={numberBoxClass}>
          <input
            id={id}
            type="number" inputMode="decimal" min={0} max={unit === 'pct' ? 100 : max} step={1}
            aria-describedby={hint ? hintId : undefined}
            value={value}
            onChange={(e) => onValue(e.target.value)}
            className={`${numberInputClass} pl-3 pr-3`}
          />
        </div>
        <fieldset className="flex items-center gap-1 bg-slate-950 border border-slate-700 rounded-xl p-1">
          <legend className="sr-only">{unitLabel}</legend>
          {([['calls', unitCalls, unitCallsAria], ['pct', unitPct, unitPctAria]] as [Unit, string, string][]).map(([u, text, spoken]) => (
            <label
              key={u}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                unit === u ? 'bg-brand-orange text-brand-ink' : 'text-slate-300 hover:text-white'
              }`}
            >
              <input
                type="radio" name={group} value={u} checked={unit === u}
                aria-label={spoken}
                onChange={() => onUnit(u)}
                className="sr-only"
              />
              {text}
            </label>
          ))}
        </fieldset>
      </div>
      {hint && <p id={hintId} className="text-[11px] text-slate-400 leading-relaxed">{hint}</p>}
    </div>
  );
}

export default function MissedCallCheck() {
  const t = useT(checkDict);
  const rescue = useT(missedCallRescue);
  const lang = useLang();
  const lp = useLocalePath();

  // The draft is read once, in an effect, so the pre-rendered HTML and the
  // first hydrated render agree (localStorage does not exist at build time).
  const [draft, setDraft] = useState<Draft>(EMPTY);
  useEffect(() => { setDraft(readDraft()); }, []);
  useEffect(() => { if (draft !== EMPTY) storeDraft(draft); }, [draft]);

  // missed_call_check_used: once per visit, on the first change. No values are sent.
  const tracked = useRef(false);
  const set = (patch: Partial<Draft>) => {
    if (!tracked.current) {
      tracked.current = true;
      trackEvent('missed_call_check_used', lang);
    }
    setDraft(prev => ({ ...prev, ...patch }));
  };

  /** Changing trade moves the job value with it, until the visitor types their own. */
  const setTrade = (trade: string) => set({
    trade,
    ...(draft.valueTouched ? {} : { avgJobValue: String(defaultJobValueFor(trade)) }),
  });

  const inputs: CheckInputs = useMemo(() => ({
    trade: draft.trade,
    callsPerWeek: num(draft.callsPerWeek),
    missed: num(draft.missed),
    missedUnit: draft.missedUnit,
    afterHours: num(draft.afterHours),
    afterHoursUnit: draft.afterHoursUnit,
    avgJobValue: num(draft.avgJobValue),
    closeRatePct: num(draft.closeRate),
  }), [draft]);
  const r = useMemo(() => runCheck(inputs), [inputs]);

  const money = (n: number) => formatMoney(n, lang);
  const count = (n: number) => formatCount(n, lang);

  /** Results appear as soon as there are calls to work with — no sign-up, no button. */
  const hasNumbers = inputs.callsPerWeek > 0;

  const deposit = depositLink(lang);

  /** Weekday names from the locale, so neither language hand-translates them. */
  const weekdays = useMemo(() => {
    const format = new Intl.DateTimeFormat(LOCALE[lang], { weekday: 'long' });
    // 2024-01-01 was a Monday; seven days from it covers the week in order.
    return Array.from({ length: 7 }, (_, i) => format.format(new Date(Date.UTC(2024, 0, 1 + i))));
  }, [lang]);

  const crumbs = [
    { name: t.breadcrumbs.home, path: '/' },
    { name: t.breadcrumbs.here, path: MISSED_CALL_CHECK_PATH },
  ];

  return (
    // text-left counters the global `#root { text-align: center }` in index.css.
    // mcc-print-page: only the tracker inside it prints (src/index.css).
    <section className="mcc-print-page max-w-[1392px] mx-auto px-4 sm:px-6 pt-28 md:pt-32 pb-24 text-left">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLdText(crumbs, lang) }} />

      <nav aria-label={t.breadcrumbs.label} className="text-sm text-slate-400 mb-6">
        <Link to={lp('/')} className="hover:text-brand-orange transition-colors">{t.breadcrumbs.home}</Link>
        <span aria-hidden="true" className="mx-2">/</span>
        <span className="text-slate-300">{t.breadcrumbs.here}</span>
      </nav>

      <span className="inline-block px-3 py-1 bg-[#020617] border border-slate-700 text-brand-orange text-[10px] font-bold uppercase tracking-widest rounded-full mb-5">
        {t.badge}
      </span>
      <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-[1.05]">{t.title}</h1>
      <p className="text-slate-300 text-base md:text-lg leading-relaxed mt-5 max-w-3xl">{t.intro}</p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12 items-start">
        {/* --- Step 1: the six questions --- */}
        <div className={`lg:col-span-7 ${cardClass}`}>
          <h2 className="text-white font-bold text-xl">{t.inputsHeading}</h2>

          <div className="flex flex-col gap-2">
            <label htmlFor="mcc-trade" className="text-sm font-bold text-slate-200">{t.fields.trade.label}</label>
            <select
              id="mcc-trade"
              value={draft.trade}
              onChange={(e) => setTrade(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 focus:border-brand-orange focus:outline-none rounded-xl px-4 py-3 text-white text-base sm:text-sm transition-colors"
            >
              {TRADES.map(trade => (
                <option key={trade.id} value={trade.id}>{trade.label[lang]}</option>
              ))}
            </select>
          </div>

          <NumberField
            label={t.fields.callsPerWeek.label}
            unit={t.fields.callsPerWeek.unit}
            value={draft.callsPerWeek}
            onChange={(v) => set({ callsPerWeek: v })}
            max={100000} sliderMax={300} step={1}
          />
          <CountOrPctField
            label={t.fields.missed.label}
            hint={t.fields.missed.hint}
            value={draft.missed}
            unit={draft.missedUnit}
            onValue={(v) => set({ missed: v })}
            onUnit={(u) => set({ missedUnit: u })}
            unitLabel={t.unitLabel} unitCalls={t.unitCalls} unitPct={t.unitPct}
            unitCallsAria={t.unitCallsAria} unitPctAria={t.unitPctAria}
            max={100000}
          />
          <CountOrPctField
            label={t.fields.afterHours.label}
            value={draft.afterHours}
            unit={draft.afterHoursUnit}
            onValue={(v) => set({ afterHours: v })}
            onUnit={(u) => set({ afterHoursUnit: u })}
            unitLabel={t.unitLabel} unitCalls={t.unitCalls} unitPct={t.unitPct}
            unitCallsAria={t.unitCallsAria} unitPctAria={t.unitPctAria}
            max={100000}
          />
          <NumberField
            label={t.fields.avgJobValue.label}
            hint={t.fields.avgJobValue.hint}
            value={draft.avgJobValue}
            onChange={(v) => set({ avgJobValue: v, valueTouched: true })}
            max={1000000} sliderMax={5000} step={10}
            prefix="$"
          />
          <NumberField
            label={t.fields.closeRate.label}
            value={draft.closeRate}
            onChange={(v) => set({ closeRate: v })}
            max={100} sliderMax={100} step={1}
            suffix="%"
          />
        </div>

        {/* --- Step 2: the results, on the page, with nothing to sign up for --- */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-6">
          <div className="bg-[#020617]/80 border border-brand-orange/40 rounded-3xl p-5 sm:p-8 flex flex-col gap-5 shadow-[0_0_30px_rgba(255,95,31,0.08)]">
            <h2 className="text-white font-bold text-xl">{t.resultsHeading}</h2>

            {!hasNumbers ? (
              <p className="text-sm text-slate-400 leading-relaxed">{t.zeroState}</p>
            ) : (
              <>
                {/* aria-live so the numbers are announced as they change, and
                    tabular digits with a fixed line height so nothing shifts. */}
                <div aria-live="polite" className="flex flex-col gap-5">
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-bold tracking-widest uppercase text-slate-400">{t.headlineLabel}</span>
                    <span className="text-5xl sm:text-6xl font-black text-brand-orange tabular-nums leading-none break-all">
                      {money(r.revenueAtRiskPerMonth)}
                    </span>
                    <span className="text-sm font-semibold text-slate-300 tabular-nums">
                      {t.yearlyLabel.replace('{amount}', money(r.revenueAtRiskPerYear))}
                    </span>
                  </div>

                  <div className="border-t border-slate-800 pt-5 flex flex-col gap-3">
                    <h3 className="text-sm font-bold text-slate-200">{t.missedHeading}</h3>
                    <dl className="grid grid-cols-3 gap-3">
                      {([
                        [t.perWeek, r.missedPerWeek],
                        [t.perMonth, r.missedPerMonth],
                        [t.perYear, r.missedPerYear],
                      ] as [string, number][]).map(([label, value]) => (
                        <div key={label} className="flex flex-col gap-1">
                          <dd className="text-2xl font-black text-white tabular-nums leading-none">{count(value)}</dd>
                          <dt className="text-[11px] text-slate-400">{label}</dt>
                        </div>
                      ))}
                    </dl>
                    <div className="flex items-baseline justify-between gap-4 border-t border-slate-800 pt-3">
                      <span className="text-sm text-slate-300">{t.jobsLabel}</span>
                      <span className="text-lg font-bold text-white tabular-nums whitespace-nowrap">{count(r.jobsLostPerMonth)}</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-800 pt-5 flex flex-col gap-2">
                  <h3 className="text-sm font-bold text-slate-200">{t.formulaHeading}</h3>
                  <ol className="flex flex-col gap-1.5 list-decimal pl-4">
                    {t.formula.map(line => (
                      <li key={line} className="text-[11px] text-slate-400 leading-relaxed">{line}</li>
                    ))}
                  </ol>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{t.formulaNote}</p>
                </div>

                <div className="text-sm text-slate-300 leading-relaxed border-l-2 border-brand-orange bg-brand-orange/5 p-4 rounded-r-lg flex flex-col gap-2">
                  <span>{t.voicemailLine}</span>
                  {r.afterHoursNotable && <span>{t.afterHoursLine}</span>}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* --- Step 4a: the report by email. The primary thing to do with a result. --- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8 items-start">
        <div className={`lg:col-span-7 ${cardClass}`}>
          <div className="flex flex-col gap-1">
            <h2 className="text-white font-bold text-xl">{t.emailHeading}</h2>
            <p className="text-sm text-slate-400">{t.emailIntro}</p>
          </div>
          <EstimateEmailForm
            copy={t.form}
            honeypotName={MISSED_CALL_CHECK_HONEYPOT}
            eventName="missed_call_check_emailed"
            buildBody={(contact, consent, now) => buildCheckSubmission(contact, inputs, lang, consent, now)}
          />
        </div>

        {/* --- Step 4b: Missed-Call Rescue. Free launch list, deposit inside the
            success panel, and not one price — the same components and the same
            copy as /missed-call-rescue. --- */}
        <div className="lg:col-span-5 bg-slate-900/50 border border-brand-orange/40 rounded-3xl p-5 sm:p-8 flex flex-col gap-4">
          <h2 className="text-white font-bold text-xl">{t.rescueHeading}</h2>
          <p className="text-sm text-slate-300 leading-relaxed">{t.rescueIntro}</p>
          <p className="text-sm text-slate-200 leading-relaxed font-semibold">{t.rescuePositioning}</p>
          {/* "Nothing to buy" is only true with no deposit configured. With a
              Payment Link set, the form below offers a $19 hold in its success
              panel, so this line says so first — in the Rescue page's own
              words, so the deposit is described once on the site. */}
          <p className="text-xs text-slate-400 leading-relaxed">
            {t.rescueInDev} {deposit ? rescue.deposit.optional : t.rescueFree}
          </p>
          <ContactForm
            source={MISSED_CALL_RESCUE_WAITLIST_SOURCE}
            copy={rescue.notify.form}
            initialMessage={rescue.notify.initialMessage}
            successBody={deposit ? (email => (
              <LaunchDepositOffer
                email={email}
                link={deposit}
                copy={{
                  offer: rescue.deposit.offer,
                  button: rescue.deposit.button,
                  decline: rescue.deposit.decline,
                  declined: rescue.notify.form.successMessage,
                }}
              />
            )) : undefined}
          />
          <Link to={lp(MISSED_CALL_RESCUE_PATH)} className="text-xs font-bold tracking-widest uppercase text-slate-300 underline underline-offset-4 hover:text-brand-orange transition-colors self-start">
            {t.rescueLearnMore}
          </Link>
        </div>
      </div>

      {/* --- Step 3: the 7-day log. Last on the page because it is the thing you
          do after seeing the estimate, but it is the honest version of it. --- */}
      <div className="mcc-print mt-8 bg-slate-900/50 border border-slate-800 rounded-3xl p-5 sm:p-8 flex flex-col gap-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="text-white font-bold text-xl">{t.logHeading}</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{t.logIntro}</p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className={`${secondaryLinkClass} mcc-no-print cursor-pointer`}
          >
            {t.logPrint}
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[520px]">
            <caption className="sr-only">{t.logHeading}</caption>
            <thead>
              <tr>
                {[t.logColumns.day, t.logColumns.time, t.logColumns.answered, t.logColumns.calledBack, t.logColumns.becameJob].map(head => (
                  <th key={head} scope="col" className="text-xs font-bold text-slate-200 border-b border-slate-700 pb-2 pr-3">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {weekdays.flatMap(day => [0, 1, 2].map(row => (
                <tr key={`${day}-${row}`}>
                  <th scope="row" className="text-xs text-slate-400 border-b border-slate-800 py-3 pr-3 font-semibold align-top">
                    {row === 0 ? day : ''}
                  </th>
                  {[0, 1, 2, 3].map(cell => (
                    <td key={cell} className="border-b border-slate-800 py-3 pr-3">
                      <span className="block h-5" aria-hidden="true" />
                    </td>
                  ))}
                </tr>
              )))}
            </tbody>
          </table>
        </div>

        <div className="mcc-no-print flex flex-col gap-3 border-t border-slate-800 pt-5">
          <h3 className="text-sm font-bold text-slate-200">{t.logHowHeading}</h3>
          <ul className="flex flex-col gap-2 list-disc pl-5">
            {t.logHow.map(line => (
              <li key={line} className="text-sm text-slate-300 leading-relaxed">{line}</li>
            ))}
          </ul>
          <p className="text-xs text-slate-400 leading-relaxed">{t.logHowNote}</p>
          <div className="flex flex-col gap-1 border-t border-slate-800 pt-4 mt-1">
            <h3 className="text-sm font-bold text-slate-200">{t.logRerunHeading}</h3>
            <p className="text-sm text-slate-300 leading-relaxed">{t.logRerunIntro}</p>
          </div>
        </div>
      </div>

      {/* The full calculator, for anyone who wants the longer version. */}
      <div className="mcc-no-print mt-8 flex flex-col gap-3 max-w-2xl">
        <h2 className="text-white font-bold text-xl">{t.calculatorHeading}</h2>
        <p className="text-sm text-slate-300 leading-relaxed">{t.calculatorIntro}</p>
        <Link to={lp('/missed-call-calculator')} className={`${secondaryLinkClass} self-start`}>
          {t.calculatorCta}
        </Link>
      </div>
    </section>
  );
}
