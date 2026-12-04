import { useEffect, useId, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { EMAIL, EMAIL_HREF } from '../config/site';
import LetsTalkChooser from './LetsTalkChooser';
import LangToggle from './LangToggle';
import { useLocalePath, useT } from '../i18n/useLang';
import common from '../i18n/common';

// Services goes to the homepage's services grid (ScrollToTop scrolls to #services);
// the Engine page (/automations) is one of its cards, and is in the footer. The
// logo goes home, so there's no separate Home link.
//
// WIDTHS. The header is one row — logo, six links, then the language toggle,
// the mail icon and "Let's talk" — and every part of it is whitespace-nowrap.
// When the row is wider than `site-container` nothing can shrink, so the grid
// columns collapse and the nav is painted over the wordmark. That overlap is
// what the breakpoints below are measured to avoid:
//
//   site-container is min(1520px, 100vw) less 2 x clamp(24px, 4vw, 64px), so
//   the room inside stops growing at 1520px (1398px) however wide the window.
//
// There are two thresholds, and each is the width that pays for one thing:
//
//   1440px — the wordmark. Emblem, wordmark, a tracking-wide nav and the
//            buttons come to 1149px; 1440 leaves 1310px.
//   1520px — the wider letter-spacing and nav gap, which add 110px to the row.
//            That is the width where site-container reaches its cap, so it is
//            also the last width at which anything is gained by waiting.
//
// Tailwind's xl (1280px) used to carry both, and was 165px short of affording
// either: that is the overlap. Below 1440 the row is the compact one every
// narrower width already used — emblem only, tracking-wide, tighter gaps —
// which needs 995px and so fits from lg up.
//
// Spanish used to need its own breakpoints here: "Control de plagas" and
// "Comidas preparadas" made that row about 190px wider than English, enough to
// overlap at every width including 1920. The header now asks for the short
// labels (pestControlNav, mealPrepNav), which leave the Spanish row narrower
// than the English one at every setting, so one set of breakpoints serves both
// languages and English stays the width to beat.
const NAV_LINKS = [
  { to: '/#services', key: 'services' },
  { to: '/pest-control', key: 'pestControlNav' },
  { to: '/lawn-care', key: 'lawnCare' },
  { to: '/meal-prep-ordering', key: 'mealPrepNav' },
  { to: '/skunkworks', key: 'skunkworks' },
  { to: '/contact', key: 'contact' },
] as const;

export default function GlobalHeader() {
  const t = useT(common);
  const lp = useLocalePath();
  const { key: locationKey } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();

  // The phone menu closes on every navigation (including "Services" on the
  // homepage, which only changes the #hash) and with Escape.
  useEffect(() => setMenuOpen(false), [locationKey]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[50] bg-slate-950/80 backdrop-blur-md border-b border-slate-900">
        <div className="site-container h-20 flex items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-6">

          {/* The emblem is decorative (empty alt); the wordmark names the link.
              Below 1440px the wordmark is only visually hidden, so the link keeps
              its name for a screen reader. See WIDTHS above for the 1440. */}
          <Link to={lp('/')} className="flex items-center gap-3 shrink-0 lg:justify-self-start">
            <picture className="shrink-0">
              <source srcSet="/cg-strategic-mark.webp" type="image/webp" />
              <img src="/cg-strategic-mark.png" alt="" width={48} height={48} className="w-9 h-9 sm:w-10 sm:h-10 lg:w-12 lg:h-12" />
            </picture>
            <span className="sr-only min-[1440px]:not-sr-only min-[1440px]:flex min-[1440px]:items-center min-[1440px]:gap-2">
              <span className="text-2xl font-black text-white tracking-tighter">CG</span>{' '}
              <span className="text-2xl font-black text-brand-orange tracking-tighter">STRATEGIC</span>
            </span>
          </Link>

          {/* Six links: held tight from lg up, opening out only at 1520px. */}
          <nav aria-label={t.mainNavLabel} className="hidden items-center gap-3 min-[1520px]:gap-5 lg:flex lg:justify-self-center">
            {NAV_LINKS.map(link => (
              <Link
                key={link.to}
                to={lp(link.to)}
                className="text-sm font-bold uppercase text-slate-300 hover:text-brand-orange transition-colors whitespace-nowrap tracking-wide min-[1520px]:tracking-widest"
              >
                {t.nav[link.key]}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 lg:justify-self-end">
            <LangToggle />
            <a
              href={EMAIL_HREF}
              aria-label={t.emailAriaLabel}
              title={EMAIL}
              className="flex items-center p-2 text-slate-300 hover:text-brand-orange transition-colors"
            >
              <svg className="w-5 h-5 text-brand-orange shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
              </svg>
            </a>
            <div className="flex flex-col items-center gap-1">
              <LetsTalkChooser />
              <Link
                to={lp('/contact')}
                className="text-[10px] font-semibold tracking-wide text-slate-400 hover:text-brand-orange transition-colors whitespace-nowrap"
              >
                {t.orSendMessage}
              </Link>
            </div>
            {/* Below lg, where the main nav is hidden, its links sit behind this. */}
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls={menuId}
              aria-label={t.menu}
              onClick={() => setMenuOpen(open => !open)}
              className="lg:hidden flex items-center justify-center w-10 h-10 shrink-0 rounded-lg border border-slate-700 text-slate-300 hover:text-brand-orange hover:border-brand-orange transition-colors cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={menuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
              </svg>
            </button>
          </div>

        </div>

        {menuOpen && (
          <nav id={menuId} aria-label={t.mainNavLabel} className="lg:hidden border-t border-slate-900 bg-slate-950">
            <ul className="site-container py-2 text-left">
              {NAV_LINKS.map(link => (
                <li key={link.to}>
                  <Link
                    to={lp(link.to)}
                    onClick={() => setMenuOpen(false)}
                    className="block py-3 text-sm font-bold tracking-widest uppercase text-slate-300 hover:text-brand-orange transition-colors"
                  >
                    {t.nav[link.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
