import { describe, expect, it } from 'vitest';
import { loginError } from './login';

describe('loginError', () => {
  it('accepts the right password', () => expect(loginError('long-secret', 'long-secret', 0)).toBeNull());
  it('rejects a wrong password', () => expect(loginError('nope', 'long-secret', 0)).toBe('Wrong password.'));
  it('refuses after five failures, even with the right password', () =>
    expect(loginError('long-secret', 'long-secret', 5)).toBe('Too many attempts. Try again in 15 minutes.'));
});
