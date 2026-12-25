import Link from 'next/link';
import { isSignedIn } from '@/lib/analytics/auth';
import { dbProblem, EVENT_LIMIT, getSql, hasEvents, loadEvents, prune } from '@/lib/analytics/db';
import { parseRange, rangeStart } from '@/lib/analytics/visits';
import Dashboard from './Dashboard';
import LoginForm from './LoginForm';

export const dynamic = 'force-dynamic';

type Params = { [key: string]: string | string[] | undefined };

const DAY = 24 * 60 * 60 * 1000;

function Message({ title, children }: { title: string; children?: React.ReactNode }) {
  return <main className="an-page"><h1>{title}</h1>{children}</main>;
}

export default async function AnalyticsPage({ searchParams }: { searchParams: Promise<Params> }) {
  if (!(await isSignedIn())) return <LoginForm />;
  if (!getSql()) return <Message title="Analytics is not set up."><p>Add DATABASE_URL to the environment settings.</p></Message>;

  const params = await searchParams;
  const range = parseRange(params.range);
  const show = params.show === 'all' ? 'all' : 'interested';
  const limit = Math.min(Math.max(Math.floor(Number(params.limit)) || 20, 20), 1000);
  const now = new Date();
  // Twice the range, for "up from N". Twelve months has nothing earlier to compare.
  const since = new Date(rangeStart(range, now).getTime() - (range === '365' ? 0 : Number(range) * DAY));

  let rows;
  let everRecorded;
  try {
    await prune();
    rows = await loadEvents(since);
    everRecorded = rows.length > 0 || (await hasEvents());
  } catch (error) {
    console.error('analytics load failed:', error instanceof Error ? error.message : error);
    return <Message title={dbProblem(error)}><p><Link href={`/analytics?range=${range}`} prefetch={false}>Try again</Link></p></Message>;
  }

  if (!everRecorded) {
    return (
      <Message title="No visits recorded yet">
        <p>Open the portfolio in a browser where you have not signed in, then reload. If nothing shows, check DATABASE_URL and ANALYTICS_SECRET, and that db/schema.sql has been run.</p>
      </Message>
    );
  }
  return <Dashboard rows={rows} range={range} show={show} limit={limit} now={now} capped={rows.length === EVENT_LIMIT} />;
}
