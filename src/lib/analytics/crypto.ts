import { createHmac, timingSafeEqual } from 'node:crypto';

type Purpose = 'session' | 'owner';

const hmac = (secret: string, text: string) => createHmac('sha256', secret).update(text).digest('hex');
const manila = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Manila', year: 'numeric', month: '2-digit', day: '2-digit' });

export const manilaDay = (date: Date) => manila.format(date);

export const visitorHash = (secret: string, ip: string, userAgent: string, now: Date) =>
  hmac(secret, `visitor\n${manilaDay(now)}\n${ip}\n${userAgent}`);

export function safeEqual(a: string, b: string) {
  // Hash both first so different lengths still compare in constant time.
  return timingSafeEqual(Buffer.from(hmac('eq', a)), Buffer.from(hmac('eq', b)));
}

export const signToken = (secret: string, purpose: Purpose, expiresAt: number) =>
  `${expiresAt}.${hmac(secret, `${purpose}:${expiresAt}`)}`;

export function verifyToken(secret: string, purpose: Purpose, token: string | undefined, now: number) {
  const expiresAt = Number(token?.split('.')[0]);
  return Boolean(token) && expiresAt > now && safeEqual(token!, signToken(secret, purpose, expiresAt));
}
