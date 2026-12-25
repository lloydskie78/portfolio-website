import { describe, expect, it } from 'vitest';
import { manilaDay, safeEqual, signToken, verifyToken, visitorHash } from './crypto';

const day1 = new Date('2026-12-25T00:00:00Z');
const day2 = new Date('2026-12-26T00:00:00Z');

describe('manilaDay', () => {
  it('rolls over at Manila midnight', () => {
    expect(manilaDay(new Date('2026-12-25T15:59:59Z'))).toBe('2026-12-25');
    expect(manilaDay(new Date('2026-12-25T16:00:00Z'))).toBe('2026-12-26');
  });
});

describe('visitorHash', () => {
  it('is stable within a day and changes the next', () => {
    expect(visitorHash('s', '1.1.1.1', 'ua', day1)).toBe(visitorHash('s', '1.1.1.1', 'ua', day1));
    expect(visitorHash('s', '1.1.1.1', 'ua', day1)).not.toBe(visitorHash('s', '1.1.1.1', 'ua', day2));
  });
});

describe('tokens', () => {
  const token = signToken('s', 'session', 2000);
  it('accepts its own unexpired token', () => expect(verifyToken('s', 'session', token, 1000)).toBe(true));
  it('rejects expired, wrong purpose, edited and junk tokens', () => {
    expect(verifyToken('s', 'session', token, 3000)).toBe(false);
    expect(verifyToken('s', 'owner', token, 1000)).toBe(false);
    expect(verifyToken('s', 'session', token + 'x', 1000)).toBe(false);
    expect(verifyToken('s', 'session', 'garbage', 1000)).toBe(false);
    expect(verifyToken('s', 'session', undefined, 1000)).toBe(false);
  });
});

describe('safeEqual', () => {
  it('compares strings of any length', () => {
    expect(safeEqual('abc', 'abc')).toBe(true);
    expect(safeEqual('abc', 'abcd')).toBe(false);
  });
});
