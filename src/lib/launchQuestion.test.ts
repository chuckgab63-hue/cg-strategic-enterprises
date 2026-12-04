import { describe, it, expect } from 'vitest';
import { appendMustHave, MUST_HAVE_MAX, MUST_HAVE_PREFIX } from './launchQuestion';

const MESSAGE = 'Tell me when Missed-Call Rescue opens.';

describe('the optional must-have question', () => {
  it('leaves the message exactly as it was when nothing is typed', () => {
    expect(appendMustHave(MESSAGE, '')).toBe(MESSAGE);
    expect(appendMustHave(MESSAGE, '   ')).toBe(MESSAGE);
    expect(appendMustHave(MESSAGE, '\n\n')).toBe(MESSAGE);
  });

  it('appends one prefixed line under the existing message', () => {
    expect(appendMustHave(MESSAGE, 'Spanish texts'))
      .toBe(`${MESSAGE}\n${MUST_HAVE_PREFIX} Spanish texts`);
  });

  it('keeps the original message intact, so no existing field changes', () => {
    const out = appendMustHave(MESSAGE, 'Spanish texts');
    expect(out.startsWith(MESSAGE)).toBe(true);
    expect(out.split('\n')[0]).toBe(MESSAGE);
  });

  it('puts the answer on its own line even if the message ends in whitespace', () => {
    expect(appendMustHave('Ask me.  \n\n', 'Call forwarding help'))
      .toBe(`Ask me.\n${MUST_HAVE_PREFIX} Call forwarding help`);
  });

  it('collapses newlines inside the answer, so the line stays one line', () => {
    const out = appendMustHave(MESSAGE, 'Spanish texts\n\nand a weekly report');
    expect(out.split('\n')).toHaveLength(2);
    expect(out).toContain(`${MUST_HAVE_PREFIX} Spanish texts and a weekly report`);
  });

  it('clamps an over-long answer rather than trusting the textarea', () => {
    const long = 'x'.repeat(MUST_HAVE_MAX + 250);
    const out = appendMustHave(MESSAGE, long);
    const answer = out.slice(out.indexOf(MUST_HAVE_PREFIX) + MUST_HAVE_PREFIX.length + 1);
    expect(answer).toHaveLength(MUST_HAVE_MAX);
    expect(MUST_HAVE_MAX).toBe(500);
  });

  it('trims the answer without eating the text', () => {
    expect(appendMustHave(MESSAGE, '  Spanish texts  '))
      .toBe(`${MESSAGE}\n${MUST_HAVE_PREFIX} Spanish texts`);
  });
});
