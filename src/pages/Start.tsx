import { Link } from 'react-router-dom';
import LangToggle from '../components/LangToggle';
import { OPEN_LETS_TALK_EVENT } from '../components/LetsTalkChooser';
import { EMAIL, EMAIL_ARIA_LABEL, EMAIL_HREF, FOUNDER_NAME, PHONE_DISPLAY, PHONE_HREF } from '../config/site';
import { DM_RESCUE_PATH, MISSED_CALL_CHECK_PATH, MISSED_CALL_RESCUE_PATH } from '../config/offers';
import { START_CARD_IMAGE, VCARD_FILENAME, VCARD_PATH, type StartLinkKey } from '../config/start';
import { DEMO_BASE } from '../i18n/mealPrepFeaturesMeta';
import startDict from '../i18n/start';
import { useLang, useLocalePath, useT } from '../i18n/useLang';
import { trackEvent } from '../lib/analytics';

// /start and /es/start: the link hub behind the QR code on the business cards.
//
// Phone first, and built for the ten seconds after a handshake: the card's own
// art at the top so the page matches the thing in their hand, the name and the
// line off the card, then one column of big tap targets in the order someone
// who just met Chuck is most likely to want them — the two free tools, a way
// to talk to him, the two launch lists, then the work — and the contact card
// at the bottom.
//
// Nothing here is a form. The only thing the page sends anywhere is an
// analytics event naming which button was tapped (fixed keys from
// src/config/start.ts), and nothing a visitor types, because there is nothing
// to type.
//
// No layout shift: the hero <img> carries its intrinsic width and height, and
// every row is the same fixed shape whatever its text does.
//
// Product rules, the same as everywhere else: Missed-Call Rescue is text-back
// only and in development, DM Rescue is Instagram, there is no price on this
// page at all, and no competitor is named. The copy lives in
// src/i18n/start.ts.

/** The one place a /start tap is recorded. Never carries anything typed. */
function useTrackLink() {
  const lang = useLang();
  return (link: StartLinkKey) => trackEvent('start_link_click', lang, { link });
}

const ROW =
  'group flex items-start gap-4 w-full text-left bg-slate-900/60 border border-slate-800 rounded-2xl p-4 ' +
  'hover:border-brand-orange/60 hover:bg-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 ' +
  'focus-visible:outline-brand-orange transition-colors';

/** The chevron on every row, so each one reads as something to tap. */
function Chevron() {
  return (
    <svg
      aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
      strokeLinecap="round" strokeLinejoin="round"
      className="w-5 h-5 shrink-0 mt-0.5 text-slate-500 group-hover:text-brand-orange transition-colors"
    >
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

/** The inside of a row: the label, an optional "Free" pill, and the line under it. */
function RowBody({ label, detail, free, note }: { label: string; detail: string; free?: string; note?: string }) {
  return (
    <>
      <span className="flex-1 min-w-0 flex flex-col gap-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className="text-white font-bold text-[15px] leading-snug">{label}</span>
          {free && (
            <span className="shrink-0 px-2 py-0.5 rounded-full bg-brand-orange/15 border border-brand-orange/40 text-brand-orange text-[10px] font-bold uppercase tracking-widest">
              {free}
            </span>
          )}
        </span>
        <span className="text-slate-400 text-[13px] leading-relaxed">{detail}</span>
        {note && <span className="text-slate-500 text-[11px] leading-relaxed">{note}</span>}
      </span>
      <Chevron />
    </>
  );
}

export default function Start() {
  const t = useT(startDict);
  const lp = useLocalePath();
  const lang = useLang();
  const trackLink = useTrackLink();

  /** The live meal-prep demo, tagged so visits from the card are attributed to it. */
  const demoUrl = `${DEMO_BASE}/?utm_source=website&utm_medium=start-page&utm_content=meal-prep-demo&lang=${lang}`;

  /** Internal rows: a react-router Link, so no full page load between them. */
  const internal: [key: StartLinkKey, path: string, free?: boolean][] = [
    ['missed_call_check', MISSED_CALL_CHECK_PATH, true],
    ['website_check', '/website-check', true],
  ];
  const lists: [key: StartLinkKey, path: string][] = [
    ['missed_call_rescue', MISSED_CALL_RESCUE_PATH],
    ['dm_rescue', DM_RESCUE_PATH],
  ];
  const work: [key: StartLinkKey, path: string][] = [
    ['pest_control', '/pest-control'],
    ['lawn_care', '/lawn-care'],
  ];

  return (
    // text-left counters the global `#root { text-align: center }` in index.css.
    <section className="start-page w-full max-w-md mx-auto px-4 pt-24 sm:pt-28 pb-16 text-left flex flex-col gap-8">
      {/* The bare `h1`, `h2` and `p` rules in index.css (fixed sizes, weight
          500, their own colour and margins; `p { margin: 0 }`) are unlayered,
          so they beat the Tailwind classes here — a 24px navy "START HERE"
          instead of the small orange eyebrow it is meant to be. revert-layer
          hands those properties back to Tailwind, scoped to this page's own
          class, exactly as .service-page and .home-page do. Not redundant. */}
      <style>{`
        .start-page p { margin: revert-layer; }
        .start-page h1,
        .start-page h2 {
          font-family: revert-layer;
          font-size: revert-layer;
          font-weight: revert-layer;
          line-height: revert-layer;
          letter-spacing: revert-layer;
          color: revert-layer;
          margin: revert-layer;
        }
      `}</style>

      {/* --- Who this is. The card's own front, so the page matches the thing
          they just scanned, then the name and the line off the card. --- */}
      <header className="flex flex-col gap-5">
        <picture>
          <source type="image/webp" srcSet={START_CARD_IMAGE.webp} sizes={START_CARD_IMAGE.sizes} />
          <img
            src={START_CARD_IMAGE.src}
            srcSet={START_CARD_IMAGE.jpeg}
            sizes={START_CARD_IMAGE.sizes}
            width={START_CARD_IMAGE.width}
            height={START_CARD_IMAGE.height}
            alt={t.cardAlt}
            fetchPriority="high"
            decoding="async"
            className="w-full h-auto rounded-2xl border border-slate-800"
          />
        </picture>

        <div className="flex flex-col gap-2">
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
            {FOUNDER_NAME}
            <span className="block text-base sm:text-lg font-bold text-slate-300 mt-1">{t.role}</span>
          </h1>
          <p className="text-brand-orange font-bold text-lg leading-snug">{t.tagline}</p>
          <p className="text-slate-300 text-sm leading-relaxed">{t.intro}</p>
        </div>
      </header>

      {/* --- The tap targets, in order. --- */}
      <nav aria-labelledby="start-links" className="flex flex-col gap-3">
        <h2 id="start-links" className="text-[11px] font-bold tracking-widest uppercase text-slate-400">
          {t.linksHeading}
        </h2>

        {internal.map(([key, path, free]) => (
          <Link key={key} to={lp(path)} onClick={() => trackLink(key)} className={ROW}>
            <RowBody label={t.links[key].label} detail={t.links[key].detail} free={free ? t.freeLabel : undefined} />
          </Link>
        ))}

        {/* The header's own "Let's talk" chooser, opened from here rather than
            rebuilt: one chooser on the site, one set of options, one place
            that knows how to start an Alex call. */}
        <button
          type="button"
          onClick={() => {
            trackLink('lets_talk');
            window.dispatchEvent(new Event(OPEN_LETS_TALK_EVENT));
          }}
          className={`${ROW} cursor-pointer`}
        >
          <RowBody label={t.links.lets_talk.label} detail={t.links.lets_talk.detail} />
        </button>

        <a
          href={PHONE_HREF}
          aria-label={`${t.links.call.label}`}
          onClick={() => trackLink('call')}
          className={ROW}
        >
          <RowBody label={t.links.call.label} detail={t.links.call.detail} />
        </a>

        {lists.map(([key, path]) => (
          <Link key={key} to={lp(path)} onClick={() => trackLink(key)} className={ROW}>
            <RowBody label={t.links[key].label} detail={t.links[key].detail} />
          </Link>
        ))}
      </nav>

      {/* --- The work. The demo is a live site of its own, so it opens in a
          new tab; the two industry pages stay on this site. --- */}
      <nav aria-labelledby="start-work" className="flex flex-col gap-3">
        <h2 id="start-work" className="text-[11px] font-bold tracking-widest uppercase text-slate-400">
          {t.workHeading}
        </h2>

        <a
          href={demoUrl}
          target="_blank"
          rel="noopener"
          onClick={() => trackLink('meal_prep_demo')}
          className={ROW}
        >
          <RowBody label={t.links.meal_prep_demo.label} detail={t.links.meal_prep_demo.detail} note={t.newTab} />
        </a>

        {work.map(([key, path]) => (
          <Link key={key} to={lp(path)} onClick={() => trackLink(key)} className={ROW}>
            <RowBody label={t.links[key].label} detail={t.links[key].detail} />
          </Link>
        ))}
      </nav>

      {/* --- Save my contact. A plain link to a static .vcf; `download` names
          the file, and both iOS and Android hand a .vcf to the contacts app
          from there. No JavaScript builds it, so it works with the bundle
          still loading. --- */}
      <div className="flex flex-col gap-3 bg-slate-900/60 border border-brand-orange/40 rounded-2xl p-5">
        <h2 className="text-white font-bold text-base">{t.vcard.heading}</h2>
        <p className="text-slate-400 text-[13px] leading-relaxed">{t.vcard.detail}</p>
        <a
          href={VCARD_PATH}
          download={VCARD_FILENAME}
          onClick={() => trackEvent('start_vcard_download', lang)}
          className="inline-flex items-center justify-center gap-2 bg-brand-orange text-brand-ink px-6 py-3.5 rounded-full font-bold tracking-widest uppercase text-xs hover:bg-white hover:text-brand-orange-deep transition-colors"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
            <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
          </svg>
          {t.vcard.button}
        </a>
      </div>

      {/* --- The page's own footer row: the two ways to reach Chuck, the
          language toggle and the privacy link, without scrolling past the
          site-wide footer below. --- */}
      <div className="flex flex-col gap-2 border-t border-slate-800 pt-5 text-[13px]">
        <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span className="text-slate-500">{t.footer.emailLabel}</span>
          <a href={EMAIL_HREF} aria-label={EMAIL_ARIA_LABEL} className="text-slate-200 underline underline-offset-4 hover:text-brand-orange transition-colors break-all">
            {EMAIL}
          </a>
        </p>
        <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span className="text-slate-500">{t.footer.phoneLabel}</span>
          <a href={PHONE_HREF} className="text-slate-200 underline underline-offset-4 hover:text-brand-orange transition-colors">
            {PHONE_DISPLAY}
          </a>
        </p>
        {/* A div, not a p: LangToggle renders a <div role="group">, and a div
            inside a p is invalid HTML. The parser would close the p before it,
            giving the browser a different tree from the pre-rendered one and
            failing hydration (React #418). */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1">
          {/* The header's own toggle: each half is a real link to this page
              in the other language, and it carries the query string with it,
              so ?utm_source=card survives the switch. */}
          <LangToggle />
          <Link to={lp('/privacy')} className="text-slate-400 underline underline-offset-4 hover:text-brand-orange transition-colors">
            {t.footer.privacy}
          </Link>
        </div>
      </div>
    </section>
  );
}
