import { PGlite } from '@electric-sql/pglite';
import { readFileSync } from 'node:fs';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import type { NewEvent } from './types';

const pg = new PGlite();

// The Neon client is a tagged template over HTTP; run the same SQL on in-process Postgres.
vi.mock('@neondatabase/serverless', () => ({
  neon: () => async (strings: TemplateStringsArray, ...values: unknown[]) =>
    (await pg.query(strings.reduce((sql, part, i) => `${sql}$${i}${part}`), values)).rows,
}));

const event: NewEvent = {
  type: 'pageview', label: null, path: '/', referrerHost: 'github.com', utmSource: null, utmMedium: null, utmCampaign: null,
  country: 'PH', region: '11', city: 'Davao City', latitude: 7.1, longitude: 125.6, device: 'desktop', browser: 'Chrome', os: 'Windows', visitorHash: 'h',
};

beforeAll(async () => {
  process.env.DATABASE_URL = 'postgres://test';
  await pg.exec(readFileSync('db/schema.sql', 'utf8'));
});

describe('queries', () => {
  it('round-trips an event, newest first', async () => {
    const { insertEvent, loadEvents, recentCount } = await import('./db');
    await insertEvent(event);
    await insertEvent({ ...event, path: '/projects' });
    const rows = await loadEvents(new Date(Date.now() - 60_000));
    expect(rows.map(r => r.path)).toEqual(['/projects', '/']);
    expect(rows[1]).toMatchObject(event);
    expect(rows[1].createdAt).toBeInstanceOf(Date);
    expect(await recentCount('h')).toBe(2);
  });

  it('counts recent failed sign-ins', async () => {
    const { addFailedAttempt, failedAttempts } = await import('./db');
    await addFailedAttempt('x');
    expect(await failedAttempts('x')).toBe(1);
  });

  it('prunes old events and attempts', async () => {
    const { loadEvents, prune } = await import('./db');
    await pg.exec("update events set created_at = now() - interval '13 months' where path = '/'; update login_attempts set created_at = now() - interval '2 days'");
    await prune();
    expect((await loadEvents(new Date(0))).map(r => r.path)).toEqual(['/projects']);
    expect((await pg.query('select * from login_attempts')).rows).toHaveLength(0);
  });
});
