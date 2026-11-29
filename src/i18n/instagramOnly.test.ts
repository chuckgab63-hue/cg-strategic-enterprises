import { describe, it, expect } from 'vitest';

/**
 * DM Rescue answers Instagram. It does not answer Facebook Page messages.
 *
 * It never did: every send in the app is `POST /{ig-user-id}/messages`, there
 * is no Page webhook subscription, no Page access token and no Messenger send
 * path, and the Meta App Review submission says so in writing -- it explicitly
 * declines `pages_messaging`. The marketing had generalised the one true
 * Facebook fact (an Instagram professional account must be linked to a Page,
 * or Meta sends no message webhooks at all) into "we answer your Facebook
 * messages", which is a different claim and a false one.
 *
 * That was corrected on 2026-11-29, across 24 strings. This test is what stops
 * it coming back, because the phrase is natural to write and nobody reviewing
 * a copy change would think twice about it. Messenger may get built later;
 * when it does, delete this file rather than widening the allow-list.
 */

// Every source file in src/, as text. Tests are excluded below: a test that
// asserts a claim is absent has to be allowed to spell the claim out.
const SOURCES = import.meta.glob('../**/*.{ts,tsx}', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

/** Comments are not shipped copy, and they are where the history gets written. */
function shippedText(source: string): string {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/(^|[^:])\/\/[^\n]*/g, '$1 ');
}

const FILES = Object.entries(SOURCES).filter(([path]) => !path.includes('.test.'));

/** Lines of shipped copy, with their file, ready to be matched against. */
function lines(only?: (path: string) => boolean): Array<[string, string]> {
  const out: Array<[string, string]> = [];
  for (const [path, source] of FILES) {
    if (only && !only(path)) continue;
    for (const line of shippedText(source).split('\n')) out.push([path, line]);
  }
  return out;
}

/**
 * Phrasings that assert the product answers Facebook.
 *
 * Spanish gets its own entries rather than a translated afterthought: the
 * Spanish copy is written as Spanish, and six of the strings that were
 * actually wrong would have slipped past an English-only guard -- "su página
 * de Facebook" never contains the words "and Facebook".
 */
const FALSE_CLAIMS: Array<{ pattern: RegExp; why: string }> = [
  {
    pattern: /Instagram\s*(?:and|&|&amp;|y)\s*Facebook/i,
    why: 'names both platforms as the surface it answers',
  },
  {
    pattern: /Facebook\s*(?:and|&|&amp;|y)\s*Instagram/i,
    why: 'names both platforms as the surface it answers',
  },
  {
    pattern: /Facebook(?:\s+Page)?\s+(?:message|DM)/i,
    why: 'claims Facebook Page messages are answered',
  },
  {
    pattern: /Instagram\s+y\s+(?:de\s+|por\s+)?(?:su\s+)?p[áa]ginas?\s+de\s+Facebook/i,
    why: 'names both platforms as the surface it answers (ES)',
  },
  {
    pattern: /mensajes?\s+(?:nuevos?\s+)?de\s+(?:su\s+)?p[áa]gina\s+de\s+Facebook/i,
    why: 'claims Facebook Page messages are answered (ES)',
  },
  {
    pattern: /(?:respuestas?|conteste|contesta)[^.]{0,40}Instagram\s+y\s+Facebook/i,
    why: 'claims both platforms are answered (ES)',
  },
];

/**
 * The only lines of copy that may name Facebook at all, and why each is true.
 *
 * Scoped to src/i18n, which is where the product is described; elsewhere in
 * src/ Facebook is a social profile URL, an icon key and one website-audit
 * rule, none of which is a claim about DM Rescue. The patterns above still run
 * over every file.
 *
 * Every entry is asserted to still exist. An allow-list whose entries have
 * been edited away stops being a list of exceptions and becomes a list of
 * things nobody checked.
 */
const ALLOWED_IN_COPY = [
  // The requirement, in the DM Rescue FAQ. Meta sends no `messages` webhooks
  // for an Instagram account shared without its linked Page, so this one has
  // to be said out loud -- it is the commonest reason a connection goes quiet.
  'connected to a Facebook Page',
  'conectada a una página de Facebook',
  // The link to our own Facebook profile in the footer.
  'CG Strategic on Facebook',
  'CG Strategic en Facebook',
];

const isCopy = (path: string) => path.includes('/i18n/') || path.startsWith('./');

describe('DM Rescue is sold as Instagram-only', () => {
  it('scans a meaningful number of files, so a broken glob is not a pass', () => {
    expect(FILES.length).toBeGreaterThan(20);
  });

  for (const { pattern, why } of FALSE_CLAIMS) {
    it(`never says /${pattern.source}/ — it ${why}`, () => {
      const found = lines()
        .filter(([, line]) => pattern.test(line))
        .map(([path, line]) => `${path}: ${line.trim().slice(0, 120)}`);
      expect(found, found.join('\n')).toEqual([]);
    });
  }

  it('names Facebook in the copy only where the allow-list says it is true', () => {
    const found = lines(isCopy)
      .filter(([, line]) => /facebook/i.test(line))
      .filter(([, line]) => !ALLOWED_IN_COPY.some((allowed) => line.includes(allowed)))
      .map(([path, line]) => `${path}: ${line.trim().slice(0, 140)}`);
    expect(found, found.join('\n')).toEqual([]);
  });

  it('keeps every allow-listed line, so the list cannot go stale', () => {
    const all = lines(isCopy)
      .map(([, line]) => line)
      .join('\n');
    for (const allowed of ALLOWED_IN_COPY) {
      expect(all, `the allow-list still carries "${allowed}", but nothing says it`).toContain(
        allowed
      );
    }
  });

  it('says what the product does answer instead', () => {
    const all = lines()
      .map(([, line]) => line)
      .join('\n');
    // If this fails, the copy has stopped saying comments are answered at all
    // -- and they are, through the comment-to-DM reply.
    expect(all).toContain('Instagram DM and comment');
    expect(all).toContain('mensaje directo y comentario de Instagram');
  });
});
