import { userAgent } from 'next/server';
import { verifyToken, visitorHash } from './crypto';
import { OWNER_COOKIE, type EventType, type NewEvent } from './types';

export interface CollectDeps {
  secret: string;
  now: Date;
  recentCount(hash: string): Promise<number>;
  insert(event: NewEvent): Promise<void>;
}

const TYPES: EventType[] = ['pageview', 'resume_download', 'project_click', 'contact_click'];
const PATHS = ['/', '/gear', '/resources', '/consulting', '/projects', '/experience', '/stack'];
const MAX_BYTES = 2048;
const MAX_PER_MINUTE = 60;

const text = (value: unknown) => (typeof value === 'string' && value ? value.slice(0, 120) : null);

function hostOf(url: unknown) {
  try {
    return typeof url === 'string' ? new URL(url).host : null;
  } catch {
    return null;
  }
}

function decode(value: string | null) {
  if (!value) return null;
  try {
    return text(decodeURIComponent(value));
  } catch {
    return null;
  }
}

function coordinate(value: string | null) {
  const number = value ? Number(value) : NaN;
  return Number.isFinite(number) ? Math.round(number * 10) / 10 : null;
}

const cookie = (header: string | null, name: string) =>
  header?.split(';').map(part => part.trim()).find(part => part.startsWith(`${name}=`))?.slice(name.length + 1);

function parseJson(raw: string) {
  try {
    return JSON.parse(raw) as Record<string, unknown> | null;
  } catch {
    return null;
  }
}

async function record(req: Request, { secret, now, recentCount, insert }: CollectDeps) {
  const raw = await req.text();
  if (Buffer.byteLength(raw) > MAX_BYTES) return;
  const body = parseJson(raw);
  if (!body || !TYPES.includes(body.type as EventType) || !PATHS.includes(body.path as string)) return;

  const header = (name: string) => req.headers.get(name);
  const host = header('host');
  if (!host || hostOf(header('origin')) !== host) return;
  if (verifyToken(secret, 'owner', cookie(header('cookie'), OWNER_COOKIE), now.getTime())) return;

  const agent = userAgent(req);
  if (agent.isBot) return;

  const ip = header('x-forwarded-for')?.split(',')[0].trim() || 'local';
  const hash = visitorHash(secret, ip, header('user-agent') ?? '', now);
  if ((await recentCount(hash)) >= MAX_PER_MINUTE) return;

  const type = body.type as EventType;
  const referrer = hostOf(body.referrer);
  await insert({
    type,
    path: body.path as string,
    label: type === 'pageview' ? null : text(body.label),
    referrerHost: referrer === host ? null : text(referrer),
    utmSource: text(body.utmSource),
    utmMedium: text(body.utmMedium),
    utmCampaign: text(body.utmCampaign),
    country: text(header('x-vercel-ip-country')),
    region: text(header('x-vercel-ip-country-region')),
    city: decode(header('x-vercel-ip-city')),
    latitude: coordinate(header('x-vercel-ip-latitude')),
    longitude: coordinate(header('x-vercel-ip-longitude')),
    device: agent.device.type ?? 'desktop',
    browser: agent.browser.name ?? null,
    os: agent.os.name ?? null,
    visitorHash: hash,
  });
}

/** Always 204: tracking must never affect the page. */
export async function handleCollect(req: Request, deps: CollectDeps) {
  try {
    await record(req, deps);
  } catch (error) {
    console.error('analytics collect failed:', error instanceof Error ? error.message : error);
  }
  return new Response(null, { status: 204 });
}
