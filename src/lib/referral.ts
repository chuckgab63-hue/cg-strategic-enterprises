import { useEffect, useState } from 'react';

/**
 * Carrying `?ref=` and the campaign tags through to the app.
 *
 * A visitor who arrives at cgstrategic.dev/dm-rescue?ref=sam and then clicks
 * "Start free trial" lands on app.cgstrategic.dev/signup. The app records
 * where a signup came from, but only from what it can see — so unless the
 * parameters travel with the click, that signup is recorded as "direct" and
 * the partner who introduced the business is never credited.
 *
 * Two things make it travel. The app sets its own cookie on
 * `.cgstrategic.dev`, which this site is under, so a visitor who reaches the
 * app at all is remembered. But the app only sees the parameters if they are
 * on the URL it is given — so the link itself has to carry them, built that
 * way in React rather than rewritten in the DOM (see `captureReferral`).
 *
 * Nothing third-party. Nothing is loaded, no identifier is created, and
 * nothing is reported to anyone: it is the same data the inbound link already
 * carried, put back on the outbound one.
 *
 * Deliberately *not* done here: changing what the pre-rendered HTML says. The
 * structured data on /dm-rescue contains a signup URL, and baking one
 * visitor's referral code into a pre-rendered page would hand their code to
 * everybody. So the hook returns nothing on the first render and fills in
 * after hydration.
 */

/** The parameters worth carrying. `ref` is the partner or customer code. */
const KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'ref'] as const;

const COOKIE = 'cg_ref';
const DAYS = 90;
/** Long enough for any real campaign name, short enough to be harmless. */
const MAX_VALUE = 120;

type Carried = Partial<Record<(typeof KEYS)[number], string>>;

function readCookie(): Carried {
  if (typeof document === 'undefined') return {};
  const match = document.cookie.match(/(?:^|;\s*)cg_ref=([^;]*)/);
  if (!match) return {};
  try {
    const parsed: unknown = JSON.parse(decodeURIComponent(match[1]));
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const out: Carried = {};
    for (const key of KEYS) {
      const value = (parsed as Record<string, unknown>)[key];
      if (typeof value === 'string' && value) out[key] = value.slice(0, MAX_VALUE);
    }
    return out;
  } catch {
    // A cookie is user input, and the only sane failure is to forget it.
    return {};
  }
}

function writeCookie(values: Carried): void {
  if (typeof document === 'undefined') return;
  /*
    Scoped to `.cgstrategic.dev` so the app can read it too if it ever wants
    to. www and app are both under it, which is exactly the boundary a cookie
    can cross and getcgstrategic.com cannot — that site has to put the
    parameters on the link instead.
  */
  const domain =
    typeof location !== 'undefined' && location.hostname.endsWith('cgstrategic.dev')
      ? ';domain=.cgstrategic.dev'
      : '';
  const secure = typeof location !== 'undefined' && location.protocol === 'https:' ? ';secure' : '';
  document.cookie =
    `${COOKIE}=${encodeURIComponent(JSON.stringify(values))}` +
    `;path=/;max-age=${DAYS * 86400};samesite=lax${domain}${secure}`;
}

/**
 * What this visit introduced, or nothing.
 *
 * Returns null when the URL carries none of the parameters — which is the
 * important case. A visitor who clicks a partner's link on Monday, bookmarks
 * the page and comes back on Friday must still be that partner's referral, so
 * Friday's bare visit has to leave the stored set alone rather than replace it
 * with an empty one.
 */
export function freshFromUrl(search: string): Carried | null {
  const params = new URLSearchParams(search);
  const out: Carried = {};
  let found = false;
  for (const key of KEYS) {
    const value = (params.get(key) ?? '').trim().slice(0, MAX_VALUE);
    if (value) {
      out[key] = value;
      found = true;
    }
  }
  return found ? out : null;
}

/** Is this a host whose links should be decorated? */
export function isAppHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  // The app only. Internal links on this site need nothing, and decorating
  // them would put a partner code in the address bar on every page.
  return host === 'app.cgstrategic.dev' || host === 'dm-rescue-app.vercel.app';
}

/**
 * Add the carried parameters to a URL.
 *
 * A parameter the link already sets wins: `dmRescueSignupUrl` tags every
 * signup link with its own placement and campaign, and those were written on
 * purpose. In practice that means a decorated signup link keeps its own
 * `utm_campaign` and gains the `ref`, which is exactly right — the campaign
 * says which button was clicked and the ref says who sent them.
 */
export function withCarried(href: string, base: string, carried: Carried): string {
  let url: URL;
  try {
    url = new URL(href, base);
  } catch {
    return href;
  }
  if (!isAppHost(url.hostname)) return href;

  let changed = false;
  for (const key of KEYS) {
    const value = carried[key];
    if (value && !url.searchParams.has(key)) {
      url.searchParams.set(key, value);
      changed = true;
    }
  }
  return changed ? url.toString() : href;
}

/**
 * Capture this visit's `?ref=` and campaign tags into the cookie.
 *
 * Only the capture. Decorating links is `useCarriedParams` below, and the
 * difference is the whole lesson of this file: the first version walked the
 * document after each navigation and rewrote every app link's `href`, and it
 * did not work. **React owns that attribute.** Any later re-render — on this
 * site, the founding-spots fetch resolving — reconciles the anchor back to the
 * href in its virtual DOM and silently undoes the rewrite. A MutationObserver
 * does not save it either, because the reset is an attribute mutation, and
 * observing attributes while writing one is an infinite loop.
 *
 * So the referral has to be part of what React renders, not something done to
 * the DOM afterwards. Call this once in App for the cookie, and use the hook
 * wherever a link to the app is built.
 */
export function captureReferral(): void {
  if (typeof document === 'undefined' || typeof location === 'undefined') return;
  const fresh = freshFromUrl(location.search);
  if (fresh) writeCookie(fresh);
}

/**
 * The parameters to put on links to the app, or an empty object.
 *
 * Empty on the first render, filled on the second. That is deliberate: every
 * page here is pre-rendered, so a first client render that already carried
 * somebody's referral code would not match the server's HTML and React would
 * report a hydration mismatch. The effect runs after hydration and the href
 * updates in the render that follows, which nobody can click between.
 *
 * It also means the pre-rendered HTML never contains a referral code, which is
 * the behaviour you want from a file served to everybody.
 */
export function useCarriedParams(search: string): Carried {
  const [carried, setCarried] = useState<Carried>({});

  useEffect(() => {
    const fresh = freshFromUrl(search);
    if (fresh) writeCookie(fresh);
    setCarried(fresh ?? readCookie());
  }, [search]);

  return carried;
}

/**
 * A link to the app with this visit's referral on it, ready for an `href`.
 *
 * `base` defaults to the current page so a relative href resolves, and falls
 * back to the production origin during pre-rendering, where there is no
 * `location` — in that case `carried` is empty anyway and the URL comes back
 * untouched.
 */
export function useAppLink(href: string, search: string): string {
  const carried = useCarriedParams(search);
  const base =
    typeof location === 'undefined' ? 'https://www.cgstrategic.dev/' : location.href;
  return withCarried(href, base, carried);
}
