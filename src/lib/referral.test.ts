import { describe, it, expect } from 'vitest';
import { freshFromUrl, isAppHost, withCarried } from './referral';

/**
 * Carrying a referral across to the app.
 *
 * The behaviour worth pinning is mostly what this refuses to do: overwrite a
 * stored referral with nothing, decorate links that are not ours, and argue
 * with a parameter somebody wrote on purpose.
 */

const HERE = 'https://www.cgstrategic.dev/dm-rescue';

describe('freshFromUrl', () => {
  it('reads a partner code', () => {
    expect(freshFromUrl('?ref=sam')).toEqual({ ref: 'sam' });
  });

  it('reads the campaign tags alongside it', () => {
    expect(freshFromUrl('?utm_source=smartlead&utm_campaign=dmrescue-events&ref=sam')).toEqual({
      utm_source: 'smartlead',
      utm_campaign: 'dmrescue-events',
      ref: 'sam',
    });
  });

  it('is null when the visit carries nothing', () => {
    /*
      The case the whole module exists for. A visitor who clicks a partner's
      link on Monday, bookmarks the page and comes back on Friday must still be
      that partner's referral — so Friday's bare visit returns null and the
      caller leaves the stored set alone rather than replacing it with an empty
      one.
    */
    expect(freshFromUrl('')).toBeNull();
    expect(freshFromUrl('?utm_nonsense=1')).toBeNull();
    expect(freshFromUrl('?ref=')).toBeNull();
    expect(freshFromUrl('?ref=%20%20')).toBeNull();
  });

  it('truncates a hostile value instead of refusing it', () => {
    const carried = freshFromUrl(`?utm_campaign=${'x'.repeat(5000)}`);
    expect(carried?.utm_campaign).toHaveLength(120);
  });
});

describe('isAppHost', () => {
  it('matches the app and its old Vercel domain', () => {
    expect(isAppHost('app.cgstrategic.dev')).toBe(true);
    expect(isAppHost('APP.CGSTRATEGIC.DEV')).toBe(true);
    expect(isAppHost('dm-rescue-app.vercel.app')).toBe(true);
  });

  it('does not match this site', () => {
    /*
      Internal links need nothing — the app's own cookie covers
      .cgstrategic.dev — and decorating them would put a partner's code in the
      address bar on every page a visitor opens.
    */
    expect(isAppHost('www.cgstrategic.dev')).toBe(false);
    expect(isAppHost('cgstrategic.dev')).toBe(false);
  });

  it('does not match anybody else', () => {
    expect(isAppHost('instagram.com')).toBe(false);
    expect(isAppHost('evil-app.cgstrategic.dev.example.com')).toBe(false);
  });
});

describe('withCarried', () => {
  const carried = { ref: 'sam', utm_campaign: 'dmrescue-events' };

  it('adds the referral to a signup link', () => {
    const next = withCarried('https://app.cgstrategic.dev/signup', HERE, carried);
    const params = new URL(next).searchParams;
    expect(params.get('ref')).toBe('sam');
    expect(params.get('utm_campaign')).toBe('dmrescue-events');
  });

  it('leaves a parameter the link already set alone', () => {
    /*
      `dmRescueSignupUrl` tags every signup link with its own placement and
      campaign, and those were written on purpose: the campaign says which
      button was clicked and the ref says who sent them. Both are true at once.
    */
    const next = withCarried(
      'https://app.cgstrategic.dev/signup?utm_campaign=dm-rescue-self-serve&utm_content=hero',
      HERE,
      carried
    );
    const params = new URL(next).searchParams;
    expect(params.get('utm_campaign')).toBe('dm-rescue-self-serve');
    expect(params.get('utm_content')).toBe('hero');
    expect(params.get('ref')).toBe('sam');
  });

  it('does not touch a link that is not the app', () => {
    for (const href of [
      'https://www.cgstrategic.dev/dm-rescue',
      '/missed-call-rescue',
      '#pricing',
      'mailto:chuck@cgstrategic.dev',
      'tel:+19048228929',
      'https://instagram.com/cgstrategic.dev',
    ]) {
      expect(withCarried(href, HERE, carried)).toBe(href);
    }
  });

  it('returns the href untouched when there is nothing to carry', () => {
    const href = 'https://app.cgstrategic.dev/signup';
    expect(withCarried(href, HERE, {})).toBe(href);
  });

  it('is idempotent, so re-running on a route change cannot duplicate anything', () => {
    const once = withCarried('https://app.cgstrategic.dev/signup', HERE, carried);
    expect(withCarried(once, HERE, carried)).toBe(once);
  });

  it('survives an href it cannot parse', () => {
    expect(withCarried('http://[', HERE, carried)).toBe('http://[');
  });
});
