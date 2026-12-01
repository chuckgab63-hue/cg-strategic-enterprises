import { useState } from 'react';
import { depositCheckoutUrl } from '../config/launchDeposit';
import { primaryButtonClass } from './ServicePage';

/**
 * The optional launch deposit, offered inside the launch-list form's success
 * panel — after the free signup has gone through, and only there.
 *
 * Three things about it are deliberate:
 *
 *  - **It is offered, not asked for.** Turning it down is a plain link next to
 *    the button, and taking that link leaves the visitor with the same
 *    confirmation they would have had if the deposit did not exist. Nobody who
 *    came to join a free list should have to argue with a payment prompt.
 *  - **It leaves in the same tab.** Chuck sets the Payment Link's
 *    after-payment redirect back to this page with ?spot=held, which is what
 *    shows the thank-you banner. Opening a new tab would strand that redirect
 *    in a window the visitor never looks at again.
 *  - **The email is carried over, not re-asked.** They typed it into the form
 *    a second ago; the checkout URL pre-fills it.
 *
 * It renders nothing at all unless a Payment Link is configured — the page
 * decides that (src/config/launchDeposit.ts) and does not render this
 * component otherwise.
 */
export interface LaunchDepositCopy {
  /** The offer sentence. */
  offer: string;
  /** The button that goes to Stripe. */
  button: string;
  /** The link that turns it down. */
  decline: string;
  /** What is left on screen after turning it down: the plain confirmation. */
  declined: string;
}

export default function LaunchDepositOffer({
  email, link, copy,
}: {
  email: string;
  link: string;
  copy: LaunchDepositCopy;
}) {
  const [declined, setDeclined] = useState(false);

  if (declined) {
    return <p className="text-slate-400 text-sm">{copy.declined}</p>;
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-slate-300 text-sm leading-relaxed max-w-sm">{copy.offer}</p>
      <a href={depositCheckoutUrl(link, email)} className={primaryButtonClass}>
        {copy.button}
      </a>
      <button
        type="button"
        onClick={() => setDeclined(true)}
        className="text-xs text-slate-400 underline underline-offset-4 hover:text-brand-orange transition-colors cursor-pointer"
      >
        {copy.decline}
      </button>
    </div>
  );
}
