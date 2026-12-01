import { Link } from 'react-router-dom';
import ContactForm from '../components/ContactForm';
import NarratedVideo from '../components/NarratedVideo';
import WatchDemoLink from '../components/WatchDemoLink';
import {
  PriceTiles, ServiceClosing, ServiceFaq, ServiceHero, ServicePage, ServiceSection, StepList,
  primaryButtonClass, secondaryButtonClass,
} from '../components/ServicePage';
import { DM_RESCUE_AD, DM_RESCUE_AD_ES_POSTER, videoJsonLdText } from '../config/videos';
import { DM_RESCUE as OFFER } from '../config/offers';
import { INSTAGRAM_DM_URL } from '../config/social';
import { ORGANIZATION_ID, SITE_URL } from '../config/site';
import { breadcrumbJsonLdText } from '../i18n/breadcrumbs';
import { localizePath, type Lang } from '../i18n/lang';
import { useLang, useLocalePath, useT } from '../i18n/useLang';
import dmRescue, { DM_RESCUE_PATH, DM_RESCUE_WAITLIST_SOURCE } from '../i18n/dmRescue';

// /dm-rescue and /es/dm-rescue: the DM Rescue offer.
//
// Same split as /missed-call-rescue: the offer is data (src/config/offers.ts:
// the free-trial length and the ordered list of inclusions), the words are
// src/i18n/dmRescue.ts, and this file is the layout and the structured data.
// The page reuses the service-page building blocks rather than styling its
// own — ServiceHero, StepList, ServiceFaq and ServiceClosing all come from
// src/components/ServicePage.tsx.
//
// INTERIM, 2026-11-30: the done-for-you install is retired and the self-serve
// app is in Meta App Review, so this page sells neither. Two things follow
// here, and both are deliberate:
//
//   * No Offer nodes in the JSON-LD. There is no price to put in them, and an
//     Offer with no price is worse than no Offer at all.
//   * One way to reach us: the launch form below, tagged with
//     DM_RESCUE_WAITLIST_SOURCE. No calendar link and no signup link — the app
//     cannot take a signup until Meta approves it.
//   * The reel plays in English only. Its words are burnt into the frames, so
//     there is no Spanish cut and no track to swap: /es/dm-rescue shows the
//     Spanish end card as a still. See ReelOrStill below.

/** The id on the launch-notification section, so the buttons can reach it. */
const NOTIFY_ANCHOR = 'get-notified';

/** The id on the reel, so #dm-rescue-reel reaches the player. */
const REEL_ANCHOR = 'dm-rescue-reel';

/**
 * The reel on an English page, and its Spanish end card as a still on a
 * Spanish one.
 *
 * This is Chuck's rule, and it is not about effort: every word in this clip is
 * burnt into the picture in English, so a Spanish page cannot be handed the
 * file with different words under it the way a narrated clip can be handed a
 * different captions track. Showing it on /es would be showing Spanish readers
 * a clip they cannot read. The still says the same thing in Spanish, and the
 * copy beside it carries the rest.
 *
 * It is 9:16, so both are capped at the width of the chat mock further down
 * rather than filling the hero column.
 */
function ReelOrStill({ lang, t }: { lang: Lang; t: typeof dmRescue.en.reel }) {
  if (lang === 'en') {
    return (
      <div className="mx-auto w-full max-w-[20rem]">
        <NarratedVideo video={DM_RESCUE_AD} anchor={REEL_ANCHOR} label={t.label} caption={t.caption} />
      </div>
    );
  }
  return (
    <figure id={REEL_ANCHOR} className="m-0 mx-auto w-full max-w-[20rem] scroll-mt-28">
      <img
        src={DM_RESCUE_AD_ES_POSTER}
        alt={t.stillAlt}
        width={DM_RESCUE_AD.width}
        height={DM_RESCUE_AD.height}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full rounded-3xl border border-slate-800 bg-brand-ink"
      />
      <figcaption className="mt-3 text-sm leading-relaxed text-slate-400">{t.stillCaption}</figcaption>
    </figure>
  );
}

/**
 * Service, in the page's own language, and with no Offer: this page states no
 * price. The provider is the Organization node vite.config.ts puts in every
 * page's head, by @id rather than described again.
 */
function serviceJsonLd(lang: Lang, t: typeof dmRescue.en): string {
  const url = SITE_URL + localizePath(DM_RESCUE_PATH, lang);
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

/**
 * The phone-style chat mock beside the live-demo block: the exact exchange a
 * visitor is about to have with the account.
 *
 * Drawn in HTML and CSS rather than shipped as a picture, so it stays sharp at
 * any size, translates with the rest of the page and costs no request. It is
 * decorative in the sense that every word in it is said in the copy beside it,
 * but it is still a conversation, so it is a figure with a label rather than
 * `aria-hidden`: a screen reader reads the two bubbles in order.
 */
function ChatMock({ t }: { t: typeof dmRescue.en.demo.mock }) {
  return (
    <figure
      role="group"
      aria-label={t.label}
      className="mx-auto w-full max-w-[20rem] rounded-[2rem] border border-slate-700 bg-slate-950 p-3 shadow-[0_0_40px_rgba(2,6,23,0.8)]"
    >
      {/* The notch, and the account the conversation is with. */}
      <div className="flex items-center gap-2 border-b border-slate-800 px-2 pb-3">
        <span aria-hidden="true" className="h-7 w-7 shrink-0 rounded-full bg-gradient-to-br from-brand-orange to-brand-orange-deep" />
        <span className="text-sm font-bold text-white">{t.header}</span>
      </div>

      <div className="flex flex-col gap-3 px-2 py-4">
        {/* The customer, on the right. */}
        <p className="self-end max-w-[80%] rounded-2xl rounded-br-md bg-brand-orange px-4 py-2 text-sm font-bold text-brand-ink">
          {t.customer}
        </p>
        {/* The business, on the left: the automatic reply, then the two links
            it sends with it. They are drawn as link text rather than real
            links because they are a picture of someone else's screen — the
            real buttons are in the copy beside this. */}
        <div className="self-start max-w-[90%] rounded-2xl rounded-bl-md bg-slate-800 px-4 py-3">
          <p className="text-sm leading-relaxed text-slate-100">{t.business}</p>
          <ul className="mt-3 flex flex-col gap-2 border-t border-slate-700 pt-3">
            {t.links.map(line => (
              <li key={line} className="text-sm font-bold text-sky-300 underline underline-offset-4">{line}</li>
            ))}
          </ul>
        </div>
      </div>

      <figcaption className="px-2 pb-1 text-right text-[11px] font-semibold uppercase tracking-widest text-slate-500">
        {t.timestamp}
      </figcaption>
    </figure>
  );
}

export default function DmRescue() {
  const t = useT(dmRescue);
  const lang = useLang();
  const lp = useLocalePath();

  const crumbs = [
    { name: t.breadcrumbs.home, path: '/' },
    { name: t.breadcrumbs.here, path: DM_RESCUE_PATH },
  ];

  /**
   * The live demo, which is the whole argument of this page: it opens the
   * Instagram thread with the account that answers. A new tab with
   * rel="noopener", like every off-site link on the site.
   */
  const demoButton = (label: string, className = primaryButtonClass) => (
    <a href={INSTAGRAM_DM_URL} target="_blank" rel="noopener" className={className}>
      {label}<span className="sr-only"> {t.newTab}</span>
    </a>
  );

  /**
   * The launch-notification button: an in-page link down to the form, not an
   * off-site one. While the app is in review this is the only way to reach us
   * from this page, so it is the same button in all three placements.
   */
  const notifyButton = (className = secondaryButtonClass) => (
    <a href={`#${NOTIFY_ANCHOR}`} className={className}>
      {t.ctaNotify}
    </a>
  );

  const ctas = () => (
    <div className="flex flex-wrap items-start gap-3">
      {demoButton(t.ctaDemo)}
      {notifyButton()}
    </div>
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

      <ServiceHero eyebrow={t.eyebrow} title={t.title} intro={t.intro} media={<ReelOrStill lang={lang} t={t.reel} />}>
        {ctas()}
      </ServiceHero>

      {/* The English page claims the clip it plays; the Spanish one plays no
          clip, so it claims none. */}
      {lang === 'en' && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: videoJsonLdText(DM_RESCUE_AD) }} />
      )}

      {/* The watch page is English only, and on /es this link says so. */}
      <WatchDemoLink slug="dm-rescue-demo" kind="video" />

      {/* The live demo, directly under the hero, in its own framed block: it is
          the one thing on this page a visitor can check for themselves, so it
          comes before anything the page claims. Copy first and the mock second
          in the source, so on a phone the text stacks above the picture. */}
      <section className="mt-12 md:mt-16 bg-gradient-to-br from-slate-900 to-[#020617] border border-brand-orange/30 rounded-3xl p-6 md:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] gap-8 lg:gap-12 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">{t.demo.title}</h2>
            <p className="text-slate-300 text-lg leading-relaxed mt-4">{t.demo.body}</p>
            <div className="mt-6">{demoButton(t.demo.button)}</div>
          </div>
          <ChatMock t={t.demo.mock} />
        </div>
      </section>

      <ServiceSection title={t.problem.title}>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {t.problem.cards.map(card => (
            <li key={card} className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 text-slate-200 text-lg leading-relaxed">
              {card}
            </li>
          ))}
        </ul>
      </ServiceSection>

      <ServiceSection title={t.included.title}>
        <p className="text-slate-300 text-lg leading-relaxed max-w-3xl">{t.included.intro}</p>
        {/* The order is the config's order. */}
        <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {OFFER.inclusions.map(key => {
            const item = t.included.items[key];
            return (
              <li key={key} className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 mt-0.5 text-brand-orange shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <div>
                    <p className="text-white font-bold leading-snug">{item.title}</p>
                    <p className="text-slate-400 leading-relaxed mt-1">{item.body}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </ServiceSection>

      <ServiceSection title={t.how.title}>
        <StepList steps={t.how.steps} />
      </ServiceSection>

      <ServiceSection title={t.who.title}>
        <p className="text-slate-300 text-lg leading-relaxed max-w-3xl">{t.who.body}</p>
      </ServiceSection>

      <ServiceFaq title={t.faqTitle} items={t.faq} path={DM_RESCUE_PATH} />

      {/* Where the two prices used to be. The tiles say what is true today:
          the trial, who does the setup, and which platform. No figure, and
          the note says the plan is not announced yet. */}
      <ServiceSection title={t.pricing.title}>
        <PriceTiles
          tiles={[
            { label: t.pricing.trial },
            { label: t.pricing.selfServe },
            { label: t.pricing.instagram },
          ]}
        />
        <p className="text-slate-300 leading-relaxed mt-6 max-w-2xl">{t.pricing.note}</p>
        <div className="mt-6">{ctas()}</div>
      </ServiceSection>

      {/* The launch form: the page's one way to reach us while the app is in
          review. Tagged dm-rescue-waitlist so the leads sheet shows a launch
          signup for what it is. */}
      <section
        id={NOTIFY_ANCHOR}
        aria-labelledby={`${NOTIFY_ANCHOR}-title`}
        className="mt-16 md:mt-20 bg-slate-900/50 border border-brand-orange/40 rounded-3xl p-6 md:p-10"
      >
        <h2 id={`${NOTIFY_ANCHOR}-title`} className="text-2xl md:text-3xl font-black text-white tracking-tight">
          {t.notify.title}
        </h2>
        <p className="text-slate-300 leading-relaxed mt-3 max-w-2xl">{t.notify.body}</p>
        <div className="mt-8 max-w-xl">
          <ContactForm
            source={DM_RESCUE_WAITLIST_SOURCE}
            copy={t.notify.form}
            initialMessage={t.notify.initialMessage}
          />
        </div>
      </section>

      <ServiceClosing title={t.closing.title} body={t.closing.body}>
        <div className="flex flex-wrap items-start gap-3">
          {demoButton(t.ctaDemo)}
          {notifyButton()}
        </div>
      </ServiceClosing>
    </ServicePage>
  );
}
