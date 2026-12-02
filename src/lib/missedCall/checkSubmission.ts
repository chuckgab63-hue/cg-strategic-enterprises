// Builds the POST body for the "Email me this report" form on
// /missed-call-check.
//
// It goes to the SAME webhook as the launch-list form (CONTACT_WEBHOOK_URL,
// the "Website Contact" scenario), so it uses that form's field names —
// Make.com maps by name, and checkSubmission.test.ts pins every key. On top of
// those it sends the check's own answers and results as flat fields, because
// the report email in Make has to be able to read them one at a time rather
// than parse them back out of a sentence.
//
// WHAT THIS DOES NOT DO: it does not send the report. Make does, once Chuck
// wires it. Nothing here may tell the visitor their report was sent — the
// success copy says it is on its way (src/i18n/missedCallCheck.ts), which is
// the only honest thing to say about a webhook that returned 200.

import { SITE_URL } from '../../config/site';
import { tradeById } from '../../config/trades';
import checkDict from '../../i18n/missedCallCheck';
import { localizePath, type Lang } from '../../i18n/lang';
import { MISSED_CALL_CHECK_PATH } from '../../config/offers';
import { runCheck, type CheckInputs } from './check';
import { formatCount, formatMoney, formatPct } from './format';
import type { ConsentWording, EstimateContact } from './submission';

/** Tags the lead in the sheet, alongside the launch list's own source. */
export const MISSED_CALL_CHECK_SOURCE = 'missed-call-check';

/** Tells Make which form this is, so the report email can key off it. */
export const MISSED_CALL_CHECK_FORM_TYPE = 'missed_call_check';

/**
 * Hidden field people never see. Bots that fill every field get a
 * normal-looking success and nothing is sent. A neutral name so browsers do
 * not autofill it, as on the calculator and /website-check.
 */
export const MISSED_CALL_CHECK_HONEYPOT = 'cg_hp_mcc7';

/** Where the visitor took the check, for the sheet and the report email. */
export function checkPageUrl(lang: Lang): string {
  return SITE_URL + localizePath(MISSED_CALL_CHECK_PATH, lang);
}

/** The readable report that goes in `message`, in the page language. */
export function checkMessage(inputs: CheckInputs, lang: Lang): string {
  const r = runCheck(inputs);
  const count = (n: number) => formatCount(n, lang);
  const money = (n: number) => formatMoney(n, lang);
  return checkDict[lang].summary({
    trade: tradeById(inputs.trade)?.label[lang] ?? inputs.trade,
    calls: count(inputs.callsPerWeek),
    missed: count(r.missedPerWeek),
    afterHours: count(r.afterHoursPerWeek),
    afterHoursShare: formatPct(r.afterHoursShareOfMissed * 100, lang),
    value: money(inputs.avgJobValue),
    closeRate: formatPct(inputs.closeRatePct, lang),
    missedPerMonth: count(r.missedPerMonth),
    missedPerYear: count(r.missedPerYear),
    jobsPerMonth: count(r.jobsLostPerMonth),
    perMonth: money(r.revenueAtRiskPerMonth),
    perYear: money(r.revenueAtRiskPerYear),
    link: checkPageUrl(lang),
  });
}

/**
 * The numbers as numbers.
 *
 * Rounded the way the page rounds them, so the figure in the report email is
 * the figure the visitor saw — money to whole dollars, counts to one decimal.
 * Make should not have to re-derive anything, and must not reach a different
 * total than the screen did.
 */
function resultFields(inputs: CheckInputs) {
  const r = runCheck(inputs);
  const one = (n: number) => Math.round(n * 10) / 10;
  return {
    trade: inputs.trade,
    weekly_calls: one(inputs.callsPerWeek),
    missed_per_week: one(r.missedPerWeek),
    after_hours: one(r.afterHoursPerWeek),
    avg_job_value: Math.round(inputs.avgJobValue),
    close_rate: one(inputs.closeRatePct),
    est_monthly_loss: Math.round(r.revenueAtRiskPerMonth),
    est_yearly_loss: Math.round(r.revenueAtRiskPerYear),
    // Sent as well because the page shows them and the report should match.
    missed_per_month: one(r.missedPerMonth),
    missed_per_year: one(r.missedPerYear),
    jobs_lost_per_month: one(r.jobsLostPerMonth),
    after_hours_share: one(r.afterHoursShareOfMissed * 100),
  };
}

export function buildCheckSubmission(
  contact: EstimateContact,
  inputs: CheckInputs,
  lang: Lang,
  consent: ConsentWording,
  /** When the form was sent, as an ISO string. */
  now: string,
) {
  const firstName = contact.firstName.trim();
  return {
    first_name: firstName,
    // The check only asks for a first name; kept so the sheet's columns line up.
    last_name: '',
    name: firstName,
    email: contact.email.trim(),
    phone: contact.phone.trim(),
    business_name: contact.businessName.trim(),
    message: checkMessage(inputs, lang),
    source: MISSED_CALL_CHECK_SOURCE,
    form_type: MISSED_CALL_CHECK_FORM_TYPE,
    // `language` is the launch-list form's field name and existing Make
    // mappings read it; `lang` is sent alongside because the report email was
    // specified in terms of it. Same value, always.
    language: lang,
    lang,
    page_url: checkPageUrl(lang),
    ...resultFields(inputs),
    sms_consent: contact.smsConsent,
    sms_consent_text: consent.sms,
    ...(contact.smsConsent && { sms_consent_timestamp: now }),
    sms_marketing_consent: contact.smsMarketingConsent,
    ...(contact.smsMarketingConsent && { sms_marketing_consent_text: consent.smsMarketing }),
    email_marketing_consent: contact.emailMarketingConsent,
    ...((contact.smsMarketingConsent || contact.emailMarketingConsent) && { marketing_consent_timestamp: now }),
  };
}
