import Link from 'next/link';
import type { EventRow } from '@/lib/analytics/types';
import { groupVisits, rangeStart, RANGES, summarize, type Range } from '@/lib/analytics/visits';
import { signOut } from './actions';
import Lists from './Lists';
import Sources from './Sources';
import Trend from './Trend';
import VisitList from './VisitList';
import WorldMap from './WorldMap';

export type Show = 'interested' | 'all';
const rangeLabel: Record<Range, string> = { '7': '7 days', '30': '30 days', '90': '90 days', '365': '12 months' };

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`;

function change(now: number, before: number | null) {
  if (before === null) return null;
  if (now === before) return 'same as before';
  return `${now > before ? 'up' : 'down'} from ${before}`;
}

export default function Dashboard({ rows, range, show, limit, now, capped }: {
  rows: EventRow[]; range: Range; show: Show; limit: number; now: Date; capped: boolean;
}) {
  const summary = summarize(rows, range, now);
  const start = rangeStart(range, now);
  const visits = groupVisits(rows.filter(row => row.createdAt >= start));
  const interested = visits.filter(visit => visit.status !== 'browsed');
  const noInterest = interested.length === 0;
  const showing: Show = noInterest ? 'all' : show;
  const href = (next: { range?: Range; show?: Show; limit?: number }) => {
    const query = new URLSearchParams({ range: next.range ?? range, show: next.show ?? show });
    if (next.limit) query.set('limit', String(next.limit));
    return `/analytics?${query}`;
  };

  return (
    <main className="an-page">
      <header className="an-top">
        <p className="an-brand">Visitors</p>
        <nav aria-label="Date range">
          {RANGES.map(item => <Link key={item} href={href({ range: item })} prefetch={false} aria-current={item === range ? 'true' : undefined}>{rangeLabel[item]}</Link>)}
        </nav>
        <form action={signOut}><button type="submit">Sign out</button></form>
      </header>

      <h1>{plural(summary.interested, 'interested visit')} in the last {rangeLabel[range]}</h1>
      <p className="an-sub">
        {[plural(summary.resume, 'résumé download'), plural(summary.project, 'project click'), plural(summary.contact, 'contact click'), change(summary.interested, summary.previousInterested)].filter(Boolean).join(' · ')}
      </p>
      <p className="an-sub">{plural(summary.pageViews, 'page view')} · {plural(summary.dailyUniques, 'daily unique visitor')}</p>
      {capped && <p className="an-sub">Only the newest 50,000 events are counted.</p>}

      {visits.length === 0 ? <p className="an-empty">No visits in this range.</p> : (
        <>
          <div className="an-split">
            <section aria-labelledby="visits-title">
              <div className="an-head">
                <h2 id="visits-title">{showing === 'all' ? 'All visits' : 'Interested visits'}</h2>
                {!noInterest && (
                  <nav aria-label="Which visits">
                    <Link href={href({ show: 'interested' })} prefetch={false} aria-current={showing === 'interested' ? 'true' : undefined}>Interested</Link>
                    <Link href={href({ show: 'all' })} prefetch={false} aria-current={showing === 'all' ? 'true' : undefined}>All</Link>
                  </nav>
                )}
              </div>
              {noInterest && <p className="an-empty">No interested visits in this range. Showing all visits.</p>}
              <VisitList visits={showing === 'all' ? visits : interested} limit={limit} now={now} moreHref={href({ show: showing, limit: limit + 20 })} />
            </section>
            <Sources sources={summary.sources} />
          </div>
          <Trend perDay={summary.perDay} />
          <WorldMap cities={summary.cities} countries={summary.countries} />
          <Lists summary={summary} />
        </>
      )}
    </main>
  );
}
