import { describe, expect, it, vi } from 'vitest';
import { handleCollect, type CollectDeps } from './collect';
import { signToken } from './crypto';
import type { NewEvent } from './types';

const IP = '203.0.113.9';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36';
const view = { type: 'pageview', path: '/' };

function setup(overrides: Partial<CollectDeps> = {}) {
  const stored: NewEvent[] = [];
  const deps: CollectDeps = {
    secret: 's',
    now: new Date('2026-12-25T02:00:00Z'),
    recentCount: async () => 0,
    insert: async event => { stored.push(event); },
    ...overrides,
  };
  return { stored, deps };
}

function post(body: unknown, headers: Record<string, string> = {}) {
  return new Request('https://x.test/api/collect', {
    method: 'POST',
    body: typeof body === 'string' ? body : JSON.stringify(body),
    headers: { host: 'x.test', origin: 'https://x.test', 'user-agent': UA, 'x-forwarded-for': `${IP}, 10.0.0.1`, ...headers },
  });
}

async function run(body: unknown, headers?: Record<string, string>, overrides?: Partial<CollectDeps>) {
  const { stored, deps } = setup(overrides);
  const response = await handleCollect(post(body, headers), deps);
  return { stored, status: response.status };
}

describe('handleCollect', () => {
  it('stores a valid page view', async () => {
    const { stored, status } = await run(
      { ...view, referrer: 'https://www.linkedin.com/feed/?x=1', utmSource: 'cv' },
      { 'x-vercel-ip-country': 'PH', 'x-vercel-ip-city': 'S%C3%A3o%20Paulo', 'x-vercel-ip-latitude': '7.0731', 'x-vercel-ip-longitude': '125.6128' },
    );
    expect(status).toBe(204);
    expect(stored).toHaveLength(1);
    expect(stored[0]).toMatchObject({ type: 'pageview', path: '/', label: null, referrerHost: 'www.linkedin.com', utmSource: 'cv', country: 'PH', city: 'São Paulo', latitude: 7.1, longitude: 125.6, device: 'desktop', browser: 'Chrome', os: 'Windows' });
  });

  it('survives a malformed city', async () => {
    const { stored } = await run(view, { 'x-vercel-ip-city': '%E0%A4%A' });
    expect(stored[0].city).toBeNull();
    expect(stored[0].latitude).toBeNull();
  });

  it.each([
    ['unknown type', { type: 'boom', path: '/' }],
    ['unknown path', { type: 'pageview', path: '/admin' }],
    ['oversized body', { ...view, label: 'a'.repeat(3000) }],
    ['bad JSON', '{'],
    ['null body', 'null'],
  ])('drops %s', async (_name, body) => {
    const { stored, status } = await run(body);
    expect(stored).toHaveLength(0);
    expect(status).toBe(204);
  });

  it.each([
    ['a foreign origin', { origin: 'https://evil.test' }],
    ['a bot', { 'user-agent': 'Googlebot/2.1 (+http://www.google.com/bot.html)' }],
    ['the owner', { cookie: `a=1; an_owner=${signToken('s', 'owner', Date.parse('2027-01-01'))}` }],
  ])('drops %s', async (_name, headers) => {
    expect((await run(view, headers)).stored).toHaveLength(0);
  });

  it('drops the 61st event in a minute', async () => {
    expect((await run(view, {}, { recentCount: async () => 60 })).stored).toHaveLength(0);
  });

  it('drops an in-site referrer', async () => {
    expect((await run({ ...view, referrer: 'https://x.test/projects' })).stored[0].referrerHost).toBeNull();
  });

  it('never puts the IP in the stored event', async () => {
    expect(JSON.stringify((await run(view)).stored[0])).not.toContain(IP);
  });

  it('replies 204 when insert throws', async () => {
    vi.spyOn(console, 'error').mockImplementationOnce(() => {});
    const { status } = await run(view, {}, { insert: async () => { throw new Error('down'); } });
    expect(status).toBe(204);
  });
});
