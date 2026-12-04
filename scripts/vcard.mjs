// Writes public/start/chuck-gabbard.vcf, the "Save my contact" card the /start
// page links to (the QR code on the business cards opens that page).
//
//   node scripts/vcard.mjs
//
// Run it by hand when the contact details change, then commit the .vcf: it is
// a static file Vercel serves straight from public/, not something the build
// generates, so nothing in the deploy depends on this script.
//
// vCard 3.0, not 4.0, and CRLF line endings: 3.0 is what iOS Contacts and
// every Android contacts app read without argument, and RFC 2426 requires
// CRLF. The embedded photo is the small square in design/vcard — 96x96 JPEG,
// about 6 KB, so the whole card stays under 10 KB. Anything larger than that
// and some Android importers quietly drop the photo.

import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const PHOTO = join(ROOT, 'design/vcard/chuck-gabbard-photo.jpg');
const OUT = join(ROOT, 'public/start/chuck-gabbard.vcf');

// The same details as src/config/site.ts. src/config/vcard.test.ts checks the
// committed .vcf against those constants, so the two cannot drift apart.
const FIELDS = {
  last: 'Gabbard',
  first: 'Chuck',
  title: 'Founder',
  org: 'CG Strategic Enterprises, LLC',
  tel: '+1-904-822-8929',
  email: 'info@cgstrategic.dev',
  url: 'https://www.cgstrategic.dev',
};

/** Escapes a vCard text value: backslash, comma and semicolon are separators. */
const esc = (v) => v.replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;');

/**
 * Folds a content line to 75 octets, continuation lines starting with one
 * space (RFC 2426 §2.6). Without this the base64 photo is one 8 KB line and
 * strict parsers reject the card.
 */
function fold(line) {
  const out = [line.slice(0, 75)];
  for (let i = 75; i < line.length; i += 74) out.push(' ' + line.slice(i, i + 74));
  return out.join('\r\n');
}

const photo = readFileSync(PHOTO).toString('base64');

const lines = [
  'BEGIN:VCARD',
  'VERSION:3.0',
  `N:${esc(FIELDS.last)};${esc(FIELDS.first)};;;`,
  `FN:${esc(`${FIELDS.first} ${FIELDS.last}`)}`,
  `TITLE:${esc(FIELDS.title)}`,
  `ORG:${esc(FIELDS.org)}`,
  `TEL;TYPE=WORK,VOICE:${FIELDS.tel}`,
  `EMAIL;TYPE=INTERNET,WORK:${FIELDS.email}`,
  `URL:${FIELDS.url}`,
  `PHOTO;ENCODING=b;TYPE=JPEG:${photo}`,
  'END:VCARD',
].map(fold);

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, lines.join('\r\n') + '\r\n');
console.log(`Wrote ${OUT} (${Buffer.byteLength(lines.join('\r\n'))} bytes)`);
