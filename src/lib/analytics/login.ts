import { safeEqual } from './crypto';

export const MAX_FAILURES = 5;

/** The message to show, or null when the password is accepted. */
export function loginError(given: string, expected: string, failures: number) {
  if (failures >= MAX_FAILURES) return 'Too many attempts. Try again in 15 minutes.';
  return safeEqual(given, expected) ? null : 'Wrong password.';
}
