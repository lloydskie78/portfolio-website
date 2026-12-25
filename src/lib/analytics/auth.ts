import { cookies } from 'next/headers';
import { verifyToken } from './crypto';
import { SESSION_COOKIE } from './types';

export async function isSignedIn() {
  const secret = process.env.ANALYTICS_SECRET;
  if (!secret) return false;
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return verifyToken(secret, 'session', token, Date.now());
}
