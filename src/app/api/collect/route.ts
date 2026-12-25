import { handleCollect } from '@/lib/analytics/collect';
import { getSql, insertEvent, recentCount } from '@/lib/analytics/db';

export async function POST(req: Request) {
  const secret = process.env.ANALYTICS_SECRET;
  if (!secret || !getSql()) return new Response(null, { status: 204 });
  return handleCollect(req, { secret, now: new Date(), recentCount, insert: insertEvent });
}
