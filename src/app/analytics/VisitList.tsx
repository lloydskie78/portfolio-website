import Link from 'next/link';
import { manilaDay } from '@/lib/analytics/crypto';
import { collapseSteps, type Status, type Visit } from '@/lib/analytics/visits';
import { countryName } from './countries';

const STATUS: Record<Status, string> = {
  resume: 'Downloaded résumé',
  contact: 'Clicked contact',
  project: 'Opened a project',
  browsed: 'Just browsed',
};

const clock = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Manila', hour: '2-digit', minute: '2-digit' });
const date = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Manila', day: 'numeric', month: 'short' });

function when(at: Date, now: Date) {
  const day = manilaDay(at);
  const label = day === manilaDay(now) ? 'today' : day === manilaDay(new Date(now.getTime() - 86400000)) ? 'yesterday' : date.format(at);
  return `${label} ${clock.format(at)}`;
}

function place(visit: Visit) {
  const parts = [visit.city, countryName(visit.country)].filter(Boolean);
  return parts.length ? [...new Set(parts)].join(', ') : 'Location unknown';
}

export default function VisitList({ visits, limit, now, moreHref }: { visits: Visit[]; limit: number; now: Date; moreHref: string }) {
  return (
    <>
      <ul className="an-visits">
        {visits.slice(0, limit).map(visit => {
          const { shown, hidden } = collapseSteps(visit.steps);
          return (
            <li key={`${visit.id}-${visit.startedAt.getTime()}`}>
              <details>
                <summary>
                  <span className="an-who">
                    <strong>{place(visit)}</strong>
                    <span>{visit.source === 'Direct' ? 'Direct' : `from ${visit.source}`} · {when(visit.startedAt, now)}</span>
                    <span className="an-status" data-interest={visit.status !== 'browsed'}>{STATUS[visit.status]}</span>
                  </span>
                  <span className="an-steps">
                    {shown.map((step, i) => <span key={i} data-kind={step.kind}>{step.text}</span>)}
                    {hidden > 0 && <span data-kind="more">+{hidden} {hidden === 1 ? 'page' : 'pages'}</span>}
                  </span>
                </summary>
                <div className="an-detail">
                  <ol>{visit.steps.map((step, i) => <li key={i}><time dateTime={step.at.toISOString()}>{clock.format(step.at)}</time> {step.text}</li>)}</ol>
                  <p>{[visit.device, visit.browser, visit.os].filter(Boolean).join(' · ')}</p>
                  {visit.campaign && <p>Campaign: {visit.campaign}</p>}
                </div>
              </details>
            </li>
          );
        })}
      </ul>
      {visits.length > limit && <p><Link href={moreHref} prefetch={false} scroll={false}>Show 20 more</Link></p>}
    </>
  );
}
