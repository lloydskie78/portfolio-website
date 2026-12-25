import { PGlite } from '@electric-sql/pglite';
import { readFileSync } from 'node:fs';
import { beforeAll, describe, expect, it, vi } from 'vitest';

const pg = new PGlite();
let userAgent = 'a';

vi.mock('@neondatabase/serverless', () => ({
  neon: () => async (strings: TemplateStringsArray, ...values: unknown[]) =>
    (await pg.query(strings.reduce((sql, part, i) => `${sql}$${i}${part}`), values)).rows,
}));
vi.mock('next/headers', () => ({
  headers: async () => new Headers({ 'x-forwarded-for': '203.0.113.7', 'user-agent': userAgent }),
  cookies: async () => ({ set: () => {}, delete: () => {} }),
}));
vi.mock('next/navigation', () => ({ redirect: () => {} }));

const attempt = async (password: string) => {
  const { signIn } = await import('./actions');
  const form = new FormData();
  form.set('password', password);
  return signIn({}, form);
};

beforeAll(async () => {
  vi.stubEnv('DATABASE_URL', 'postgres://test');
  vi.stubEnv('ANALYTICS_PASSWORD', 'test-password');
  vi.stubEnv('ANALYTICS_SECRET', 'test-secret');
  await pg.exec(readFileSync('db/schema.sql', 'utf8'));
});

describe('signIn', () => {
  it('locks an address out even when the browser name changes', async () => {
    for (let i = 0; i < 5; i++) {
      userAgent = `script/${i}`;
      expect(await attempt('wrong')).toEqual({ error: 'Wrong password.' });
    }
    userAgent = 'script/new';
    expect((await attempt('test-password'))?.error).toMatch('Too many attempts');
  });

  it('says when the tables are missing', async () => {
    await pg.exec('drop table events, login_attempts');
    vi.spyOn(console, 'error').mockImplementationOnce(() => {});
    expect((await attempt('test-password'))?.error).toBe('The database tables are missing. Run db/schema.sql.');
  });
});
