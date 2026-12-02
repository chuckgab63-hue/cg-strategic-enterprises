import { useLang, useT } from '../i18n/useLang';
import calculatorDict from '../i18n/missedCallCalculator';
import EstimateEmailForm from './EstimateEmailForm';
import type { MissedCallInputs } from '../lib/missedCall/model';
import { buildEstimateSubmission, MISSED_CALL_HONEYPOT } from '../lib/missedCall/submission';

/**
 * Optional "Email me this estimate" form on /missed-call-calculator. Posts to
 * the contact webhook (src/lib/missedCall/submission.ts) with whatever inputs
 * are on screen when it's sent. The estimate stays visible whether or not it's
 * used.
 *
 * The form itself is EstimateEmailForm, shared with /missed-call-check since
 * 2026-12-02. This file is now just the calculator's copy, honeypot and
 * payload — the markup, the consent boxes and the behaviour did not change
 * when it moved.
 */
export default function MissedCallEmailForm({ inputs }: { inputs: MissedCallInputs }) {
  const t = useT(calculatorDict).form;
  const lang = useLang();
  return (
    <EstimateEmailForm
      copy={t}
      honeypotName={MISSED_CALL_HONEYPOT}
      eventName="calculator_emailed"
      buildBody={(contact, consent, now) => buildEstimateSubmission(contact, inputs, lang, consent, now)}
    />
  );
}
