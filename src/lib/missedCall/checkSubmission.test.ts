import { describe, it, expect } from 'vitest';
import {
  buildCheckSubmission, checkMessage, checkPageUrl,
  MISSED_CALL_CHECK_FORM_TYPE, MISSED_CALL_CHECK_SOURCE,
} from './checkSubmission';
import { DEFAULT_CLOSE_RATE_PCT, type CheckInputs } from './check';
import type { EstimateContact } from './submission';
import consentDict from '../../i18n/consent';

const INPUTS: CheckInputs = {
  trade: 'hvac',
  callsPerWeek: 40,
  missed: 10,
  missedUnit: 'calls',
  afterHours: 6,
  afterHoursUnit: 'calls',
  avgJobValue: 250,
  closeRatePct: DEFAULT_CLOSE_RATE_PCT,
};

const CONTACT: EstimateContact = {
  firstName: ' Chuck ',
  email: ' chuck@example.com ',
  businessName: ' Example HVAC ',
  phone: ' (555) 555-5555 ',
  smsConsent: false,
  smsMarketingConsent: false,
  emailMarketingConsent: false,
};

const NOW = '2026-12-02T15:04:05.000Z';
const build = (contact: Partial<EstimateContact> = {}, inputs: Partial<CheckInputs> = {}) =>
  buildCheckSubmission({ ...CONTACT, ...contact }, { ...INPUTS, ...inputs }, 'en', consentDict.en, NOW);

describe('the "email me this report" payload', () => {
  it('sends the launch-list form\'s own field names, so Make keeps mapping them', () => {
    const body = build();
    for (const key of [
      'first_name', 'last_name', 'name', 'email', 'phone', 'business_name', 'message',
      'source', 'language', 'sms_consent', 'sms_consent_text',
      'sms_marketing_consent', 'email_marketing_consent',
    ]) {
      expect(body, key).toHaveProperty(key);
    }
  });

  it('tags itself so the report email can tell this form from the others', () => {
    const body = build();
    expect(body.source).toBe(MISSED_CALL_CHECK_SOURCE);
    expect(body.form_type).toBe(MISSED_CALL_CHECK_FORM_TYPE);
    expect(body.form_type).toBe('missed_call_check');
  });

  it('sends lang and language with the same value', () => {
    expect(build().lang).toBe('en');
    expect(build().language).toBe('en');
    const es = buildCheckSubmission(CONTACT, INPUTS, 'es', consentDict.es, NOW);
    expect(es.lang).toBe('es');
    expect(es.language).toBe('es');
  });

  it('sends every input and result the report needs, as numbers', () => {
    const body = build();
    expect(body.trade).toBe('hvac');
    expect(body.weekly_calls).toBe(40);
    expect(body.missed_per_week).toBe(10);
    expect(body.after_hours).toBe(6);
    expect(body.avg_job_value).toBe(250);
    expect(body.close_rate).toBe(30);
    expect(body.est_monthly_loss).toBe(3248); // $3,247.50 to the whole dollar
    expect(body.est_yearly_loss).toBe(38970);
    expect(body.missed_per_month).toBe(43.3);
    expect(body.jobs_lost_per_month).toBe(13);
    expect(body.after_hours_share).toBe(60);
  });

  it('trims what the visitor typed', () => {
    const body = build();
    expect(body.first_name).toBe('Chuck');
    expect(body.name).toBe('Chuck');
    expect(body.last_name).toBe('');
    expect(body.email).toBe('chuck@example.com');
    expect(body.business_name).toBe('Example HVAC');
    expect(body.phone).toBe('(555) 555-5555');
  });

  it('stamps a consent timestamp only for the consents that were given', () => {
    expect(build()).not.toHaveProperty('sms_consent_timestamp');
    expect(build()).not.toHaveProperty('marketing_consent_timestamp');
    expect(build({ smsConsent: true }).sms_consent_timestamp).toBe(NOW);
    expect(build({ emailMarketingConsent: true }).marketing_consent_timestamp).toBe(NOW);
    expect(build({ smsMarketingConsent: true }).sms_marketing_consent_text).toBe(consentDict.en.smsMarketing);
  });

  it('carries the consent wording the visitor actually saw', () => {
    const es = buildCheckSubmission({ ...CONTACT, smsConsent: true }, INPUTS, 'es', consentDict.es, NOW);
    expect(es.sms_consent_text).toBe(consentDict.es.sms);
  });

  it('links back to the canonical page in the right language, never a preview', () => {
    expect(checkPageUrl('en')).toBe('https://www.cgstrategic.dev/missed-call-check');
    expect(checkPageUrl('es')).toBe('https://www.cgstrategic.dev/es/missed-call-check');
    expect(build().page_url).toBe('https://www.cgstrategic.dev/missed-call-check');
  });

  it('puts a readable report in `message`, with the trade spelled out', () => {
    const message = checkMessage(INPUTS, 'en');
    expect(message).toContain('HVAC (heating & cooling)');
    expect(message).toContain('$3,248');
    expect(message).toContain('$38,970');
    expect(message).toContain('https://www.cgstrategic.dev/missed-call-check');
    // The honest framing travels with the numbers.
    expect(message).toContain('at risk');
    expect(message).not.toMatch(/revenue lost/i);
  });

  it('writes the Spanish report in Spanish', () => {
    const message = checkMessage(INPUTS, 'es');
    expect(message).toContain('Aire acondicionado y calefacción');
    expect(message).toContain('en riesgo');
    expect(message).toContain('https://www.cgstrategic.dev/es/missed-call-check');
  });
});
