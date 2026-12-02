# The free missed-call check

`/missed-call-check` and `/es/missed-call-check`. The lead magnet in front of
Missed-Call Rescue: six questions, under a minute, no sign-up to see a result.

Hook: **"You know your customers. Do you know your missed calls?"**

## What it is made of

| Piece | File |
| --- | --- |
| The page | `src/pages/MissedCallCheck.tsx` |
| Copy, EN + ES | `src/i18n/missedCallCheck.ts` |
| The arithmetic | `src/lib/missedCall/check.ts` |
| The webhook payload | `src/lib/missedCall/checkSubmission.ts` |
| Trades and starting job values | `src/config/trades.ts` |
| The email form (shared with the calculator) | `src/components/EstimateEmailForm.tsx` |
| Print rules for the 7-day tracker | `@media print` block in `src/index.css` |

## One formula on the site

The check does **not** do its own revenue maths. `checkToModelInputs` turns its
six answers into the inputs `calculateMissedCalls` already takes
(`src/lib/missedCall/model.ts`) and calls it. Two pages quoting a visitor
different money from the same facts is what that mapping prevents, and
`check.test.ts` asserts the two agree.

The check sets `noCallbackPct` to 100, because it never asks what share of
missed callers try again — guessing one would be inventing a statistic. So it
counts every unanswered caller as **at risk**, and the page says "revenue at
risk", never "lost". That wording is load-bearing: do not relabel it in copy
without changing that input.

## The relationship to `/missed-call-calculator`

The calculator is **kept, not merged, and not redirected.** Its URL, its
inputs and its email form are untouched; it gained one line above its inputs
pointing at the check. The two are not duplicates:

- the **check** is six questions and reports money at risk;
- the **calculator** additionally asks what share of callers never try again
  and what a repeat customer is worth over time, which the check deliberately
  leaves out to stay under a minute.

Merging would have meant dropping the calculator's lifetime-value model or
making the check longer than its promise. Both pages link to each other.

## Honesty rules

- **No statistics.** `voicemailLine` is an unquantified sentence and carries no
  citation, because there is no source to cite. If one is ever found it gets a
  visible link.
- **Per-trade job values are a starting point, not data** (`trades.ts`), and the
  field says so next to itself.
- **No price for Missed-Call Rescue.** The $19 refundable deposit is the only
  figure allowed, it comes from `src/config/launchDeposit.ts`, and it is only
  ever offered inside the launch form's success panel — the same component and
  the same copy the Rescue page uses, imported rather than restated.
- **Text-back only**, in development. Never "call back", never "answers your
  calls", never "AI receptionist".

## Leads

"Email me this report" posts to `CONTACT_WEBHOOK_URL` — the same Make webhook
the launch-list form uses — with that form's field names plus
`form_type: "missed_call_check"`, `lang`, and the inputs and results as flat
fields. See `checkSubmission.ts`; `checkSubmission.test.ts` pins every key.

The Make scenario is **not** edited by this branch. Until the report email is
wired there, the success panel says the report is *on its way* — a 200 from a
webhook is not a delivered email, and the copy must not claim it is.

## Storage

A convenience draft of the six answers in `localStorage` under
`cg-missed-call-check`, so an owner who prints the tracker and comes back a
week later does not retype them. Every access is wrapped in `try/catch`
(private windows, blocked site data) and nothing from it is ever sent.

A sample of the exact body, with every optional field present, is in
[`missed-call-check-payload.json`](./missed-call-check-payload.json).
