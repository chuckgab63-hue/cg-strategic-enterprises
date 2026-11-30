import {
  PARTNER_APPS,
  PARTNER_PORTAL_URL,
  PARTNER_TERMS,
  TERMS_FINAL,
} from '../config/partnerProgram';

/*
  Unlisted page at /partners: not in PAGE_FILES or SITE_ROUTES, so no nav
  entry, no sitemap row, no pre-render and noindex (src/i18n/head.ts handles
  the last one for anything outside SITE_ROUTES). English only, like the other
  unlisted pages.

  It stays unlisted until the terms in the app's docs/partner-program.md are
  signed off. The page exists now so there is something to send to the handful
  of people who have already asked, and so the copy can be argued about before
  it is public rather than after.
*/
export default function Partners() {
  const fee = `$${PARTNER_TERMS.monthlyFeeUsd}`;
  const annualFee = `$${PARTNER_TERMS.annualFeeUsd}`;

  return (
    // text-left counters the global `#root { text-align: center }` in index.css.
    <section className="max-w-2xl mx-auto px-4 sm:px-6 pt-32 pb-24 text-left">
      <h1 className="text-3xl md:text-4xl font-black text-white">Partner program</h1>
      <p className="text-slate-400 text-base leading-relaxed mt-5">
        Send us a business that needs one of our apps. When they become a paying
        customer, you get paid — and you get our apps free for as long as you have
        a customer with us.
      </p>

      {!TERMS_FINAL && (
        <p
          role="status"
          className="mt-8 rounded-2xl border border-amber-500/40 bg-amber-500/10 px-5 py-4 text-sm leading-relaxed text-amber-100"
        >
          <strong className="font-bold">Being finalised.</strong> The rate below is
          what we expect to pay for monthly software referrals, and it is not
          signed off yet. If you are already a partner, nothing about your existing
          agreement changes — this is an addition to it, and we will send you the
          wording before it starts.
        </p>
      )}

      <h2 className="text-xl font-bold text-white mt-12">How it works</h2>
      <ol className="mt-4 flex flex-col gap-4 text-slate-300 text-sm leading-relaxed">
        <li>
          <strong className="text-white">1. You get a link.</strong> One link, one
          code, and it works on every page of our site. Add{' '}
          <code className="text-xs text-slate-400">?ref=yourcode</code> to any page
          and it counts the same way.
        </li>
        <li>
          <strong className="text-white">2. They sign up.</strong> Anyone who signs
          up within {PARTNER_TERMS.attributionDays} days of first using your link is
          your referral. First link wins — if someone else sends them a link later,
          the referral stays yours.
        </li>
        <li>
          <strong className="text-white">3. They pay twice.</strong> A referral is
          earned once the business has paid its second invoice. The first invoice is
          the end of their free trial; the second means they have been live for a
          month and kept it.
        </li>
        <li>
          <strong className="text-white">4. We pay you.</strong> {fee} for a monthly
          plan, {annualFee} for an annual one, within{' '}
          {PARTNER_TERMS.payoutBusinessDays} business days. You will need a W-9 on
          file before we can send anything.
        </li>
      </ol>

      <h2 className="text-xl font-bold text-white mt-12">Our apps, free</h2>
      <p className="text-slate-400 text-sm leading-relaxed mt-4">
        Once you have referred your first paying customer, you get our apps free for
        as long as you have at least one active customer with us. Not a trial — a
        real account on the standard plan, with the usual limits.
      </p>
      <ul className="mt-5 flex flex-col gap-2">
        {PARTNER_APPS.map(app => (
          <li key={app.name} className="flex items-center gap-3 text-sm">
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${app.live ? 'bg-emerald-400' : 'bg-slate-600'}`}
              aria-hidden="true"
            />
            <span className="text-slate-200">{app.name}</span>
            {!app.live && <span className="text-slate-500 text-xs">not launched yet</span>}
          </li>
        ))}
      </ul>
      <p className="text-slate-500 text-xs leading-relaxed mt-4">
        Every app on that list as it launches. Free access is a partner benefit
        rather than payment, and we can change it on 30 days&rsquo; notice.
      </p>

      <h2 className="text-xl font-bold text-white mt-12">The small print, said plainly</h2>
      <ul className="mt-4 flex flex-col gap-3 text-slate-400 text-sm leading-relaxed">
        <li>
          <strong className="text-slate-200">You can refer yourself.</strong> If you
          run a business that needs one of these, use your own link.
        </li>
        <li>
          <strong className="text-slate-200">One fee per business, ever.</strong> If
          a business you referred leaves and comes back, that is still the one
          referral.
        </li>
        <li>
          <strong className="text-slate-200">
            Nothing is owed on an account that pays nothing.
          </strong>{' '}
          That includes your own free account and anyone we have given free access
          to.
        </li>
        <li>
          <strong className="text-slate-200">
            If they get a refund before we have paid you, the fee is not earned.
          </strong>{' '}
          If we have already paid you, we will not ask for it back.
        </li>
        <li>
          <strong className="text-slate-200">You are not our employee.</strong> You
          are an independent contractor, you cannot quote prices or make promises on
          our behalf, and you handle your own taxes.
        </li>
      </ul>

      <h2 className="text-xl font-bold text-white mt-12">Already a partner?</h2>
      <p className="text-slate-400 text-sm leading-relaxed mt-4">
        Your page shows your link, the businesses you have referred, what you have
        earned and which apps you have free. No password — put in the email address
        on your agreement and we will send you a link.
      </p>
      <a
        href={PARTNER_PORTAL_URL}
        className="inline-block mt-6 bg-brand-orange text-brand-ink px-6 py-3 rounded-full font-bold tracking-widest uppercase text-xs hover:bg-white hover:text-brand-orange-deep transition-colors"
      >
        Open my partner page
      </a>

      <p className="text-slate-500 text-xs leading-relaxed mt-10">
        Want to become one? Email{' '}
        <a className="underline hover:text-slate-300" href="mailto:chuck@cgstrategic.dev">
          chuck@cgstrategic.dev
        </a>{' '}
        and say which businesses you work with.
      </p>
    </section>
  );
}
