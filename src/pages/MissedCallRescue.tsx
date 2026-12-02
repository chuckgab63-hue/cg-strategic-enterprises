import { Link, useSearchParams } from 'react-router-dom';
import ContactForm from '../components/ContactForm';
import LaunchDepositOffer from '../components/LaunchDepositOffer';
import NarratedVideo from '../components/NarratedVideo';
import WatchDemoLink from '../components/WatchDemoLink';
import {
  PriceTiles, ServiceClosing, ServiceFaq, ServiceHero, ServicePage, ServiceSection, StepList,
  primaryButtonClass, secondaryButtonClass,
} from '../components/ServicePage';
import { RESCUE_VIDEO, RESCUE_VIDEO_ANCHOR, videoJsonLdText } from '../config/videos';
import { depositLink, SPOT_HELD, SPOT_PARAM } from '../config/launchDeposit';
import { DM_RESCUE_PATH, MISSED_CALL_CHECK_PATH, MISSED_CALL_RESCUE as OFFER } from '../config/offers';
import { ORGANIZATION_ID, SITE_URL } from '../config/site';
import { breadcrumbJsonLdText } from '../i18n/breadcrumbs';
import { localizePath, type Lang } from '../i18n/lang';
import { useLang, useLocalePath, useT } from '../i18n/useLang';
import missedCallRescue, {
  MISSED_CALL_RESCUE_PATH, MISSED_CALL_RESCUE_WAITLIST_SOURCE,
} from '../i18n/missedCallRescue';

// /missed-call-rescue and /es/missed-call-rescue: the Missed-Call Rescue app.
//
// The product is data (src/config/offers.ts: the trial length, the carrier
// wait, the ordered list of what it does), the words are
// src/i18n/missedCallRescue.ts, and this file is the layout and the structured
// data — the same split as /dm-rescue, which this page now mirrors closely
// because the two products are the same kind of thing again.
//
// REWRITTEN 2026-12-01, when the done-for-you offer was retired. Four things
// follow here, and all four are deliberate:
//
//   * No Offer nodes in the JSON-LD. There is no price to put in them, and an
//     Offer with no price is worse than no Offer at all.
//   * One way to reach us: the launch form below, tagged with
//     MISSED_CALL_RESCUE_WAITLIST_SOURCE. No calendar link, and no phone
//     button — the (904) number reaches Alex, our AI receptionist, which is
//     not this app. The site header still shows it as the company line.
//   * The hero clip is the re-cut one (2026-12-01). The clip that ran here
//     before narrated the retired offer in its own words and called the
//     product an AI receptionist; between those two dates the page showed the
//     clip's poster frame as a still instead. See RESCUE_VIDEO.
//
// THE LAUNCH DEPOSIT (added 2026-12-01, src/config/launchDeposit.ts). The one
// figure this page may print, and the only thing on it that takes money. It is
// a $19 refundable hold on a place in the first launch group, never a plan
// price, and it is offered only inside the form's success panel — after the
// free signup has gone through. Three states, and all three are reachable:
//
//   * NO LINK CONFIGURED. `depositLink(lang)` is null, and the page is exactly
//     what it was: the free-signup copy, six FAQ items, no button and no
//     sentence offering a deposit nobody can pay. This is what ships until
//     Chuck pastes the Stripe Payment Link into the environment variable.
//   * LINK CONFIGURED. The deposit copy replaces the "nothing to buy" lines,
//     a seventh FAQ item answers "do I have to pay anything to join?", and the
//     success panel offers the hold with a way to decline it.
//   * BACK FROM STRIPE on ?spot=held. A thank-you banner, which does NOT
//     depend on the link still being set — somebody who has paid gets thanked
//     even if the offer has since been taken down. It is a display flag and
//     never proof of payment: anyone can type it, so it unlocks nothing.

/** The id on the launch-notification section, so the buttons can reach it. */
const NOTIFY_ANCHOR = 'get-notified';

/**
 * Service, in the page's own language, and with no Offer: this page states no
 * price. The provider is the Organization node vite.config.ts puts in every
 * page's head, by @id rather than described again.
 */
function serviceJsonLd(lang: Lang, t: typeof missedCallRescue.en): string {
  const url = SITE_URL + localizePath(MISSED_CALL_RESCUE_PATH, lang);
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: t.schema.name,
    description: t.intro,
    serviceType: t.schema.serviceType,
    url,
    provider: { '@id': ORGANIZATION_ID },
    areaServed: [
      { '@type': 'State', name: 'Florida' },
      { '@type': 'State', name: 'Georgia' },
    ],
    audience: { '@type': 'BusinessAudience', name: t.schema.audience },
  }).replace(/</g, '\\u003c');
}

export default function MissedCallRescue() {
  const t = useT(missedCallRescue);
  const lang = useLang();
  const lp = useLocalePath();

  /** The Stripe Payment Link for this language, or null when none is set. */
  const deposit = depositLink(lang);
  /** Back from Stripe's after-payment redirect. See the note at the top. */
  const spotHeld = useSearchParams()[0].get(SPOT_PARAM) === SPOT_HELD;

  /** The FAQ gains the "do I have to pay anything?" question only when there is a deposit. */
  const faqItems = deposit ? [...t.faq, t.deposit.faq] : t.faq;

  const crumbs = [
    { name: t.breadcrumbs.home, path: '/' },
    { name: t.breadcrumbs.here, path: MISSED_CALL_RESCUE_PATH },
  ];

  /**
   * The launch-notification button: an in-page link down to the form. While
   * the app is in development this is the only way to reach us from this page,
   * so it is the same button in both placements.
   */
  const notifyButton = (className = primaryButtonClass) => (
    <a href={`#${NOTIFY_ANCHOR}`} className={className}>
      {t.ctaNotify}
    </a>
  );

  return (
    <ServicePage>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serviceJsonLd(lang, t) }} />

      <nav aria-label={t.breadcrumbs.label} className="text-sm text-slate-400 mb-6">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLdText(crumbs, lang) }} />
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <li className="flex items-center gap-2">
            <Link to={lp('/')} className="underline underline-offset-4 hover:text-brand-orange transition-colors">{t.breadcrumbs.home}</Link>
            <span aria-hidden="true">/</span>
          </li>
          <li><span aria-current="page" className="text-slate-200">{t.breadcrumbs.here}</span></li>
        </ol>
      </nav>

      {/* Back from the deposit checkout. Above the hero because it answers the
          question the visitor has right now — did that go through? — and it
          names the refund route in the same breath. */}
      {spotHeld && (
        <div role="status" className="mb-8 bg-emerald-500/10 border border-emerald-500/50 rounded-2xl p-5 md:p-6">
          <p className="text-emerald-300 font-bold">{t.deposit.held.title}</p>
          <p className="text-slate-300 leading-relaxed mt-1">{t.deposit.held.body}</p>
        </div>
      )}

      <ServiceHero
        eyebrow={t.eyebrow}
        title={t.title}
        intro={t.intro}
        media={<NarratedVideo video={RESCUE_VIDEO[lang]} anchor={RESCUE_VIDEO_ANCHOR} label={t.video.label} caption={t.video.caption} />}
      >
        {/* What is true today, where the two prices used to be: the trial, who
            does the setup, and the one thing people most often get wrong about
            this product. No figure in any of them. */}
        <PriceTiles
          tiles={[
            { label: t.pricing.trial },
            { label: t.pricing.selfServe },
            { label: t.pricing.textBack },
          ]}
        />
        <div className="mt-6">{notifyButton()}</div>
      </ServiceHero>

      {/* Each page claims the one clip it plays. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: videoJsonLdText(RESCUE_VIDEO[lang]) }} />

      <WatchDemoLink slug="missed-call-rescue-demo" />

      {/* The free check, high on the page on purpose. While the app is in
          development this is the only thing here a visitor can actually use
          today, and it costs them nothing and asks for no address to see a
          result. The positioning line sits with it because that is where
          somebody is deciding what this product is. */}
      <section
        aria-labelledby="free-check-title"
        className="mt-10 bg-slate-900/50 border border-brand-orange/40 rounded-3xl p-6 md:p-8"
      >
        <h2 id="free-check-title" className="text-2xl md:text-3xl font-black text-white tracking-tight">
          {t.check.title}
        </h2>
        <p className="text-slate-300 leading-relaxed mt-3 max-w-2xl">{t.check.body}</p>
        <p className="text-slate-200 font-semibold leading-relaxed mt-3 max-w-2xl">{t.check.positioning}</p>
        <div className="mt-6">
          <Link to={lp(MISSED_CALL_CHECK_PATH)} className={primaryButtonClass}>{t.check.link}</Link>
        </div>
      </section>

      {/* One line to the other app in the suite: this one watches the phone,
          that one watches the DMs, and plenty of these businesses need both. */}
      <p className="mt-10">
        <Link to={lp(DM_RESCUE_PATH)} className="text-brand-orange font-bold underline underline-offset-4 hover:text-white transition-colors">
          {t.dmCrossLink.text} <span aria-hidden="true">&rarr;</span>
        </Link>
      </p>

      <ServiceSection title={t.problem.title}>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {t.problem.cards.map(card => (
            <li key={card} className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 text-slate-200 text-lg leading-relaxed">
              {card}
            </li>
          ))}
        </ul>
      </ServiceSection>

      <ServiceSection title={t.who.title}>
        <p className="text-slate-300 text-lg leading-relaxed max-w-3xl">{t.who.body}</p>
      </ServiceSection>

      <ServiceSection title={t.how.title}>
        <StepList steps={t.how.steps} />
      </ServiceSection>

      <ServiceSection title={t.included.title}>
        <p className="text-slate-300 text-lg leading-relaxed max-w-3xl">{t.included.intro}</p>
        {/* The order is the config's order, and the one item that waits on a
            carrier (text-back) carries its note inside its own card rather
            than in fine print at the bottom of the page. */}
        <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {OFFER.inclusions.map(inclusion => {
            const item = t.included.items[inclusion.key];
            return (
              <li key={inclusion.key} className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 mt-0.5 text-brand-orange shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <div>
                    <p className="text-white font-bold leading-snug">{item.title}</p>
                    <p className="text-slate-400 leading-relaxed mt-1">{item.body}</p>
                  </div>
                </div>
                {inclusion.note === 'a2p' && (
                  <p className="text-amber-200/90 text-sm leading-relaxed mt-4 bg-amber-400/5 border border-amber-400/30 rounded-xl p-3">
                    {t.included.a2pNote}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
        <p className="text-slate-500 text-sm leading-relaxed max-w-3xl mt-6">{t.included.finePrint}</p>
      </ServiceSection>

      <ServiceFaq title={t.faqTitle} items={faqItems} path={MISSED_CALL_RESCUE_PATH} />

      {/* How it will be sold, with no figure in it: the one sentence from
          src/i18n/rescueModel.ts, which /dm-rescue and /skunkworks also say. */}
      <ServiceSection title={t.pricing.title}>
        <PriceTiles
          tiles={[
            { label: t.pricing.trial },
            { label: t.pricing.selfServe },
            { label: t.pricing.textBack },
          ]}
        />
        <p className="text-slate-300 leading-relaxed mt-6 max-w-2xl">{t.pricing.note}</p>
        <div className="mt-6">{notifyButton()}</div>
      </ServiceSection>

      <ServiceSection title={t.calculator.title}>
        <p className="text-slate-300 text-lg leading-relaxed max-w-3xl">{t.calculator.body}</p>
        <div className="mt-5">
          <Link to={lp('/missed-call-calculator')} className={secondaryButtonClass}>{t.calculator.link}</Link>
        </div>
      </ServiceSection>

      <ServiceSection title={t.proof.title}>
        <p className="text-slate-300 text-lg leading-relaxed max-w-3xl">{t.proof.body}</p>
        <div className="mt-5">
          {/* English goes to the tour section; the Spanish copy points at the
              page itself, because the narrated tour is English only and
              /es/pest-control does not render it. */}
          <Link to={lp(t.proof.link.path)} className="text-brand-orange font-bold underline underline-offset-4 hover:text-white transition-colors">
            {t.proof.link.label} <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </ServiceSection>

      {/* The launch form: the page's one way to reach us while the app is in
          development. Tagged missed-call-rescue-waitlist so the leads sheet
          shows a launch signup for what it is. */}
      <section
        id={NOTIFY_ANCHOR}
        aria-labelledby={`${NOTIFY_ANCHOR}-title`}
        className="mt-16 md:mt-20 bg-slate-900/50 border border-brand-orange/40 rounded-3xl p-6 md:p-10"
      >
        <h2 id={`${NOTIFY_ANCHOR}-title`} className="text-2xl md:text-3xl font-black text-white tracking-tight">
          {t.notify.title}
        </h2>
        <p className="text-slate-300 leading-relaxed mt-3 max-w-2xl">
          {deposit ? t.deposit.notifyBody : t.notify.body}
        </p>
        <div className="mt-8 max-w-xl">
          <ContactForm
            source={MISSED_CALL_RESCUE_WAITLIST_SOURCE}
            copy={t.notify.form}
            initialMessage={t.notify.initialMessage}
            // The deposit offer, in the panel that confirms the free signup —
            // and nowhere else on the page. Without a Payment Link this is
            // undefined and the form keeps its plain confirmation.
            successBody={deposit ? (email => (
              <LaunchDepositOffer
                email={email}
                link={deposit}
                copy={{
                  offer: t.deposit.offer,
                  button: t.deposit.button,
                  decline: t.deposit.decline,
                  declined: t.notify.form.successMessage,
                }}
              />
            )) : undefined}
          />
        </div>
      </section>

      <ServiceClosing title={t.closing.title} body={deposit ? t.deposit.closingBody : t.closing.body}>
        <div className="flex flex-wrap items-start gap-3">
          {notifyButton()}
        </div>
      </ServiceClosing>
    </ServicePage>
  );
}
