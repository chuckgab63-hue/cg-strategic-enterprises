import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

const track = vi.fn();
vi.mock('@vercel/analytics/react', () => ({ track: (...args: unknown[]) => track(...args) }));

const { stripQueryAndHash, trackEvent, analyticsBeforeSend, isAnalyticsIgnored, setAnalyticsIgnored, IGNORE_ANALYTICS_KEY, LEGACY_IGNORE_ANALYTICS_KEY } = await import('./analytics');
const { START_LINK_KEYS } = await import('../config/start');

describe('analytics privacy', () => {
  beforeEach(() => track.mockClear());

  it('drops query strings and fragments from page views and events', () => {
    expect(stripQueryAndHash({ type: 'pageview', url: 'https://www.cgstrategic.dev/es/meal-prep-calculator?price=12&ref=abc#chart' }))
      .toEqual({ type: 'pageview', url: 'https://www.cgstrategic.dev/es/meal-prep-calculator' });
    expect(stripQueryAndHash({ type: 'event', url: 'https://www.cgstrategic.dev/contact?source=website-check' }))
      .toEqual({ type: 'event', url: 'https://www.cgstrategic.dev/contact' });
    expect(stripQueryAndHash({ type: 'pageview', url: 'not a url?email=a@b.com' }).url).toBe('');
  });

  it('keeps the campaign tags, and only those, so campaign visits are attributed', () => {
    expect(
      stripQueryAndHash({
        type: 'pageview',
        url: 'https://www.cgstrategic.dev/demo-guide?ref=abc&utm_content=guide&utm_source=email&email=a@b.com&utm_campaign=follow-up&utm_medium=email&utm_term=x#top',
      })
    ).toEqual({
      type: 'pageview',
      // Always in the same order; the five utm_ tags are kept and anything else is dropped.
      url: 'https://www.cgstrategic.dev/demo-guide?utm_source=email&utm_medium=email&utm_campaign=follow-up&utm_content=guide&utm_term=x',
    });
    expect(stripQueryAndHash({ type: 'event', url: 'https://www.cgstrategic.dev/es/demo-guide?utm_campaign=otoño 2026' }).url)
      .toBe('https://www.cgstrategic.dev/es/demo-guide?utm_campaign=oto%C3%B1o+2026');
  });

  it('sends only the event name and language', () => {
    trackEvent('contact_form_submitted', 'es');
    expect(track).toHaveBeenCalledWith('contact_form_submitted', { language: 'es' });
  });

  it('sends the calculator events with no values', () => {
    trackEvent('calculator_used', 'en');
    trackEvent('calculator_emailed', 'es');
    expect(track.mock.calls).toEqual([
      ['calculator_used', { language: 'en' }],
      ['calculator_emailed', { language: 'es' }],
    ]);
  });

  it('sends the website check events with only the card name', () => {
    trackEvent('check_learn_more', 'en', { card: 'missed_call' });
    trackEvent('check_estimator_used', 'es');
    expect(track.mock.calls).toEqual([
      ['check_learn_more', { language: 'en', card: 'missed_call' }],
      ['check_estimator_used', { language: 'es' }],
    ]);
  });

  it('sends the homepage website check clicks with only where they came from', () => {
    trackEvent('home_website_check_click', 'es', { placement: 'section' });
    expect(track).toHaveBeenCalledWith('home_website_check_click', { language: 'es', placement: 'section' });
    trackEvent('home_case_study_click', 'en');
    expect(track).toHaveBeenLastCalledWith('home_case_study_click', { language: 'en' });
  });

  // The QR landing page on the business cards. Every row on it sends the same
  // event, and the only thing that tells them apart is a key out of
  // src/config/start.ts — never the label, the URL or anything a visitor did.
  it('sends the /start taps with only the language and a fixed link key', () => {
    trackEvent('start_link_click', 'en', { link: 'missed_call_check' });
    trackEvent('start_link_click', 'es', { link: 'website_check' });
    trackEvent('start_vcard_download', 'en');
    expect(track.mock.calls).toEqual([
      ['start_link_click', { language: 'en', link: 'missed_call_check' }],
      ['start_link_click', { language: 'es', link: 'website_check' }],
      ['start_vcard_download', { language: 'en' }],
    ]);
  });

  it('sends no key but language and link from /start, for every button on it', () => {
    for (const link of START_LINK_KEYS) trackEvent('start_link_click', 'en', { link });
    expect(track.mock.calls.length).toBe(START_LINK_KEYS.length);
    for (const [name, payload] of track.mock.calls) {
      expect(name).toBe('start_link_click');
      // The whole payload, so a value typed by a visitor cannot be added
      // later without this failing.
      expect(Object.keys(payload as object).sort()).toEqual(['language', 'link']);
      expect(START_LINK_KEYS).toContain((payload as { link: string }).link);
    }
  });

  describe('opt-out flag', () => {
    const store = new Map<string, string>();
    const memoryStorage = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => { store.set(k, v); },
      removeItem: (k: string) => { store.delete(k); },
    };
    const event = { type: 'pageview' as const, url: 'https://www.cgstrategic.dev/contact?source=x' };

    beforeEach(() => { store.clear(); vi.stubGlobal('window', { localStorage: memoryStorage }); });
    afterEach(() => vi.unstubAllGlobals());

    it('sends events (without the query string) when the flag is not set', () => {
      expect(isAnalyticsIgnored()).toBe(false);
      expect(analyticsBeforeSend(event)).toEqual({ type: 'pageview', url: 'https://www.cgstrategic.dev/contact' });
    });

    it('drops every event while the flag is "1", and sends again once cleared', () => {
      expect(setAnalyticsIgnored(true)).toBe(true);
      expect(store.get(IGNORE_ANALYTICS_KEY)).toBe('1');
      expect(analyticsBeforeSend(event)).toBeNull();
      expect(analyticsBeforeSend({ type: 'event', url: event.url })).toBeNull();
      expect(setAnalyticsIgnored(false)).toBe(true);
      expect(store.has(IGNORE_ANALYTICS_KEY)).toBe(false);
      expect(analyticsBeforeSend(event)).not.toBeNull();
    });

    it('uses the cg-ignore-analytics key', () => {
      expect(IGNORE_ANALYTICS_KEY).toBe('cg-ignore-analytics');
    });

    it('still honours the older /ignore-me key, and clearing removes it too', () => {
      store.set(LEGACY_IGNORE_ANALYTICS_KEY, '1');
      expect(isAnalyticsIgnored()).toBe(true);
      expect(analyticsBeforeSend(event)).toBeNull();
      expect(setAnalyticsIgnored(false)).toBe(true);
      expect(store.has(LEGACY_IGNORE_ANALYTICS_KEY)).toBe(false);
      expect(analyticsBeforeSend(event)).not.toBeNull();
    });

    it('keeps campaign tags on events from a browser that is counted', () => {
      const tagged = { type: 'pageview' as const, url: 'https://www.cgstrategic.dev/demo-guide?utm_source=outreach&utm_medium=email&utm_campaign=mealprep&utm_content=followup1-guide&ref=abc#top' };
      expect(analyticsBeforeSend(tagged)?.url).toBe('https://www.cgstrategic.dev/demo-guide?utm_source=outreach&utm_medium=email&utm_campaign=mealprep&utm_content=followup1-guide');
    });

    it('only honours exactly "1"', () => {
      store.set(IGNORE_ANALYTICS_KEY, 'true');
      expect(analyticsBeforeSend(event)).not.toBeNull();
    });

    it('keeps sending, and reports failure, when storage throws', () => {
      const throwing = () => { throw new DOMException('blocked', 'SecurityError'); };
      vi.stubGlobal('window', { get localStorage() { return throwing(); } });
      expect(isAnalyticsIgnored()).toBe(false);
      expect(setAnalyticsIgnored(true)).toBe(false);
      expect(analyticsBeforeSend(event)).not.toBeNull();
    });
  });
});
