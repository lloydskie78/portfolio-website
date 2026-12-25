import { neon, type NeonQueryFunction } from '@neondatabase/serverless';
import type { EventRow, NewEvent } from './types';

let client: NeonQueryFunction<false, false> | undefined;

/** null when the database is not configured. */
export function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  return (client ??= neon(url));
}

function sql() {
  const query = getSql();
  if (!query) throw new Error('DATABASE_URL is not set');
  return query;
}

export async function recentCount(hash: string) {
  const [row] = await sql()`select count(*)::int as n from events where visitor_hash = ${hash} and created_at > now() - interval '1 minute'`;
  return row.n as number;
}

export async function insertEvent(e: NewEvent) {
  await sql()`insert into events (type, label, path, referrer_host, utm_source, utm_medium, utm_campaign, country, region, city, latitude, longitude, device, browser, os, visitor_hash)
    values (${e.type}, ${e.label}, ${e.path}, ${e.referrerHost}, ${e.utmSource}, ${e.utmMedium}, ${e.utmCampaign}, ${e.country}, ${e.region}, ${e.city}, ${e.latitude}, ${e.longitude}, ${e.device}, ${e.browser}, ${e.os}, ${e.visitorHash})`;
}

export async function failedAttempts(hash: string) {
  const [row] = await sql()`select count(*)::int as n from login_attempts where visitor_hash = ${hash} and created_at > now() - interval '15 minutes'`;
  return row.n as number;
}

export async function addFailedAttempt(hash: string) {
  await sql()`insert into login_attempts (visitor_hash) values (${hash})`;
}

export const EVENT_LIMIT = 50000;

export async function loadEvents(since: Date) {
  const rows = await sql()`select created_at as "createdAt", type, label, path, referrer_host as "referrerHost",
    utm_source as "utmSource", utm_medium as "utmMedium", utm_campaign as "utmCampaign", country, region, city,
    latitude, longitude, device, browser, os, visitor_hash as "visitorHash"
    from events where created_at >= ${since.toISOString()} order by id desc limit ${EVENT_LIMIT}`;
  return rows.map(row => ({ ...row, createdAt: new Date(row.createdAt) }) as EventRow);
}

export async function hasEvents() {
  const [row] = await sql()`select exists(select 1 from events) as found`;
  return row.found as boolean;
}

export async function prune() {
  await sql()`delete from events where created_at < now() - interval '12 months'`;
  await sql()`delete from login_attempts where created_at < now() - interval '1 day'`;
}

// 42P01 is Postgres for "no such table".
export const dbProblem = (error: unknown) =>
  (error as { code?: string } | null)?.code === '42P01' ? 'The database tables are missing. Run db/schema.sql.' : "Can't reach the database. Try again.";
