// The optional "what would make it a must-have?" question on the launch-list
// forms (/missed-call-rescue, /dm-rescue, and the launch form on
// /missed-call-check).
//
// WHY IT IS APPENDED TO `message` RATHER THAN SENT AS ITS OWN FIELD. The Make
// scenario behind the contact webhook is not edited by this change. A new key
// in the payload would need a new mapping there before it reached the Leads
// sheet or Chuck's alert email, and until someone added it the answer would
// arrive nowhere. Folded into `message` on its own line it travels in a field
// Make already maps, so it shows up in the sheet and the alert with no console
// work at all. The line is prefixed so it can be found again later, by eye or
// by a parser, if the answers are ever pulled out into a column of their own.

/** Starts the appended line, so the answer is findable in the message body. */
export const MUST_HAVE_PREFIX = 'Must-have:';

/** The longest answer accepted. Enforced here as well as on the textarea. */
export const MUST_HAVE_MAX = 500;

/**
 * The message to send, with the answer appended when there is one.
 *
 * Trailing whitespace on the original message is trimmed first so the appended
 * line always sits directly under it, and the answer is clamped rather than
 * trusted: `maxLength` on a textarea does not survive a paste in every browser
 * and does not exist at all for anything posting to this code path.
 */
export function appendMustHave(message: string, answer: string): string {
  const trimmed = answer.trim().slice(0, MUST_HAVE_MAX).trim();
  if (!trimmed) return message;
  // Newlines inside the answer would break the one-line-per-answer shape the
  // prefix promises, so they collapse to spaces.
  const oneLine = trimmed.replace(/\s*\n+\s*/g, ' ');
  return `${message.replace(/\s+$/, '')}\n${MUST_HAVE_PREFIX} ${oneLine}`;
}
