import { useEffect, useState } from 'react';
import { DM_RESCUE_APP_URL } from '../config/offers';
import dmRescue from '../i18n/dmRescue';
import { useT } from '../i18n/useLang';

/**
 * "4 founding spots left at $97/mo, locked for life."
 *
 * The number comes from the app's database on every page view, through
 * `GET /api/founding-spots`. It is deliberately not baked into the build and
 * deliberately not a number anybody types here: a scarcity counter that is
 * wrong is worse than no counter, and this site redeploys on its own schedule
 * while people sign up on theirs.
 *
 * Renders nothing at all when the offer is closed, when the fetch fails, or
 * before it resolves. Every one of those is a case where we do not know the
 * number, and the only honest thing to show is no claim. That also means this
 * never appears in the pre-rendered HTML, which is correct -- a cached page
 * claiming "4 left" is the exact failure being avoided.
 */

type Spots = { left: number; open: boolean };

export function FoundingSpots({ className = '' }: { className?: string }) {
  const t = useT(dmRescue);
  const [spots, setSpots] = useState<Spots | null>(null);

  useEffect(() => {
    const abort = new AbortController();
    // A counter is not worth making anyone wait for. If the app is slow or
    // down, the page is simply a page without a banner.
    const timer = window.setTimeout(() => abort.abort(), 4000);

    fetch(`${DM_RESCUE_APP_URL}/api/founding-spots`, { signal: abort.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: Spots | null) => {
        if (data && typeof data.left === 'number' && typeof data.open === 'boolean') {
          setSpots(data);
        }
      })
      .catch(() => {
        /* No banner. See the note above. */
      })
      .finally(() => window.clearTimeout(timer));

    return () => {
      window.clearTimeout(timer);
      abort.abort();
    };
  }, []);

  if (!spots?.open || spots.left < 1) return null;

  const line =
    spots.left === 1 ? t.founding.one : t.founding.many.replace('{n}', String(spots.left));

  return (
    <p
      className={`rounded-xl border border-brand-orange/40 bg-brand-orange/10 px-4 py-3 text-[15px] leading-6 text-slate-100 ${className}`}
    >
      <strong className="font-semibold">{line}.</strong>{' '}
      <span className="text-slate-300">{t.founding.note}</span>
    </p>
  );
}
