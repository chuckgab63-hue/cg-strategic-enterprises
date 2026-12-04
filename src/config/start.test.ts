import { describe, it, expect } from 'vitest';
// ?raw: the committed file itself, read as text, so this tests what Vercel
// serves rather than a second copy of the same details.
import vcf from '../../public/start/chuck-gabbard.vcf?raw';
import { EMAIL, FOUNDER_NAME, LEGAL_BUSINESS_NAME, PHONE_INTL, SITE_URL } from './site';
import { START_CARD_IMAGE, START_LINK_KEYS, START_PATH, VCARD_FILENAME, VCARD_PATH } from './start';

/**
 * Unfolds a vCard into its logical lines: RFC 2426 wraps at 75 octets and
 * starts each continuation with one space.
 */
const logicalLines = (text: string) =>
  text.replace(/\r\n[ \t]/g, '').split('\r\n').filter(Boolean);

describe('the /start contact card', () => {
  const lines = logicalLines(vcf);
  const value = (name: string) => lines.find(l => l.startsWith(name))?.slice(name.length);

  it('is a vCard 3.0 with CRLF line endings, which is what iOS and Android read', () => {
    expect(vcf.startsWith('BEGIN:VCARD\r\nVERSION:3.0\r\n')).toBe(true);
    expect(vcf.endsWith('END:VCARD\r\n')).toBe(true);
    // No bare LF anywhere: a lone newline makes some importers stop reading.
    expect(vcf.replace(/\r\n/g, '')).not.toContain('\n');
  });

  it('carries the name, title, company, phone, email and site, and nothing else', () => {
    expect(value('FN:')).toBe(FOUNDER_NAME);
    expect(value('N:')).toBe('Gabbard;Chuck;;;');
    expect(value('TITLE:')).toBe('Founder');
    // The comma inside the company name is escaped: unescaped, it would split
    // "CG Strategic Enterprises" and "LLC" into two values.
    expect(value('ORG:')).toBe(LEGAL_BUSINESS_NAME.replace(',', '\\,'));
    expect(value('TEL;TYPE=WORK,VOICE:')).toBe(PHONE_INTL);
    expect(value('EMAIL;TYPE=INTERNET,WORK:')).toBe(EMAIL);
    expect(value('URL:')).toBe(SITE_URL);

    // The whole card, so a field added without a decision fails here.
    expect(lines.map(l => l.split(/[;:]/)[0])).toEqual([
      'BEGIN', 'VERSION', 'N', 'FN', 'TITLE', 'ORG', 'TEL', 'EMAIL', 'URL', 'PHOTO', 'END',
    ]);
  });

  it('embeds the logo as a small photo, and stays small enough to import', () => {
    expect(value('PHOTO;ENCODING=b;TYPE=JPEG:')).toMatch(/^[A-Za-z0-9+/]+=*$/);
    // Well under the size at which Android contacts apps start dropping the
    // photo. The source is design/vcard/chuck-gabbard-photo.jpg, 96x96.
    expect(vcf.length).toBeLessThan(12_000);
  });

  it('folds every line to 75 octets, so a strict parser accepts it', () => {
    const bytes = new TextEncoder();
    for (const line of vcf.split('\r\n')) {
      expect(bytes.encode(line).length, line.slice(0, 40)).toBeLessThanOrEqual(75);
    }
  });

  it('is served from /start under the name the download saves it as', () => {
    expect(VCARD_FILENAME).toBe('chuck-gabbard.vcf');
    expect(VCARD_PATH).toBe(`${START_PATH}/${VCARD_FILENAME}`);
    expect(VCARD_PATH).toBe('/start/chuck-gabbard.vcf');
  });
});

describe('the /start link hub', () => {
  it('keeps the path the business cards are printed with', () => {
    // The QR code on the cards opens https://cgstrategic.dev/start?utm_source=card.
    expect(START_PATH).toBe('/start');
  });

  it('has no duplicate link keys', () => {
    expect(new Set(START_LINK_KEYS).size).toBe(START_LINK_KEYS.length);
  });

  it('declares the card art at a size the browser can reserve before it loads', () => {
    expect(START_CARD_IMAGE.width).toBe(1200);
    expect(START_CARD_IMAGE.height).toBe(720);
    for (const srcset of [START_CARD_IMAGE.webp, START_CARD_IMAGE.jpeg]) {
      expect(srcset).toContain('640w');
      expect(srcset).toContain('1200w');
    }
    expect(START_CARD_IMAGE.src).toMatch(/\.jpg$/);
  });
});
