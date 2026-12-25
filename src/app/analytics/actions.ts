'use server';

import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { signToken, visitorHash } from '@/lib/analytics/crypto';
import { addFailedAttempt, dbProblem, failedAttempts, getSql } from '@/lib/analytics/db';
import { loginError, MAX_FAILURES } from '@/lib/analytics/login';
import { OWNER_COOKIE, SESSION_COOKIE } from '@/lib/analytics/types';

const DAY = 24 * 60 * 60 * 1000;
const cookieOptions = { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/' } as const;

export async function signIn(_previous: { error?: string }, form: FormData): Promise<{ error?: string }> {
  const password = process.env.ANALYTICS_PASSWORD;
  const secret = process.env.ANALYTICS_SECRET;
  if (!password || !secret || !getSql()) return { error: 'Analytics is not set up.' };

  try {
    const request = await headers();
    const ip = request.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
    // Keyed on the address alone: the browser name is the caller's to change.
    const hash = visitorHash(secret, ip, 'sign-in', new Date());
    const failures = await failedAttempts(hash);
    const error = loginError(String(form.get('password') ?? ''), password, failures);
    if (error) {
      if (failures < MAX_FAILURES) await addFailedAttempt(hash);
      return { error };
    }
  } catch (error) {
    console.error('analytics sign-in failed:', error instanceof Error ? error.message : error);
    return { error: dbProblem(error) };
  }

  const jar = await cookies();
  for (const [name, purpose, days] of [[SESSION_COOKIE, 'session', 7], [OWNER_COOKIE, 'owner', 365]] as const) {
    jar.set(name, signToken(secret, purpose, Date.now() + days * DAY), { ...cookieOptions, maxAge: (days * DAY) / 1000 });
  }
  redirect('/analytics');
}

export async function signOut() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect('/analytics');
}
