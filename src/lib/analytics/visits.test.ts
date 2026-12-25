import { describe, expect, it } from 'vitest';
import type { EventRow } from './types';
import { collapseSteps, groupVisits, parseRange, rangeStart, sourceName, summarize, type Step } from './visits';

const now = new Date('2026-12-25T04:00:00Z');

function event(over: Partial<EventRow> = {}): EventRow {
  return {
    createdAt: now, type: 'pageview', label: null, path: '/', referrerHost: null,
    utmSource: null, utmMedium: null, utmCampaign: null, country: 'PH', region: null, city: 'Davao City',
    latitude: 7.1, longitude: 125.6, device: 'desktop', browser: 'Chrome', os: 'Windows', visitorHash: 'a',
    ...over,
  };
}
const at = (iso: string, over: Partial<EventRow> = {}) => event({ createdAt: new Date(iso), ...over });

describe('groupVisits', () => {
  it('groups by visitor and orders out-of-order events', () => {
    const visits = groupVisits([
      at('2026-12-25T03:02:00Z', { type: 'resume_download', label: 'Résumé' }),
      at('2026-12-25T03:00:00Z', { referrerHost: 'www.linkedin.com' }),
      at('2026-12-25T03:01:00Z', { path: '/projects' }),
      at('2026-12-25T03:30:00Z', { visitorHash: 'b' }),
    ]);
    expect(visits.map(v => v.id)).toEqual(['b', 'a']);
    expect(visits[1].steps.map(s => s.text)).toEqual(['Arrived', 'Projects', 'Résumé']);
    expect(visits[1].source).toBe('LinkedIn');
  });

  it('keeps a visit that has only a click', () => {
    const [visit] = groupVisits([event({ type: 'resume_download' })]);
    expect(visit.status).toBe('resume');
    expect(visit.steps.map(s => s.kind)).toEqual(['resume']);
  });

  it('puts the arrival first when its click was stored just before it', () => {
    const rows = [
      at('2026-12-25T03:00:00Z', { type: 'resume_download' }),
      at('2026-12-25T03:00:01Z', { utmSource: 'mail', utmCampaign: 'cv' }),
    ];
    expect(groupVisits(rows)[0].steps.map(s => s.kind)).toEqual(['arrived', 'resume']);
    expect(summarize(rows, '7', now).campaigns).toEqual([{ name: 'cv', count: 1 }]);
  });

  it('picks the strongest status', () => {
    const status = (...types: EventRow['type'][]) => groupVisits(types.map(type => event({ type })))[0].status;
    expect(status('pageview', 'project_click', 'contact_click', 'resume_download')).toBe('resume');
    expect(status('project_click', 'contact_click')).toBe('contact');
    expect(status('pageview', 'project_click')).toBe('project');
    expect(status('pageview')).toBe('browsed');
  });
});

describe('sources and ranges', () => {
  it('names sources', () => {
    expect(sourceName('lnkd.in', null)).toBe('LinkedIn');
    expect(sourceName('www.google.com.ph', null)).toBe('Google');
    expect(sourceName('github.com', null)).toBe('GitHub');
    expect(sourceName('www.example.org', null)).toBe('example.org');
    expect(sourceName(null, 'newsletter')).toBe('newsletter');
    expect(sourceName(null, null)).toBe('Direct');
  });
  it('falls back to 30 days for junk', () => {
    expect(parseRange('999')).toBe('30');
    expect(parseRange(['7', '90'])).toBe('30');
    expect(parseRange(undefined)).toBe('30');
    expect(parseRange('90')).toBe('90');
  });
  it('starts a range at Manila midnight', () => {
    expect(rangeStart('7', new Date('2026-12-25T16:30:00Z')).toISOString()).toBe('2026-12-19T16:00:00.000Z');
  });
});

describe('summarize', () => {
  const rows = [
    at('2026-12-25T03:00:00Z'),
    at('2026-12-25T03:01:00Z', { type: 'resume_download' }),
    at('2026-12-24T03:00:00Z', { visitorHash: 'b', city: null, latitude: null, longitude: null }),
    at('2026-12-12T03:00:00Z', { visitorHash: 'old', type: 'contact_click' }),
  ];
  const summary = summarize(rows, '7', now);

  it('splits the current and previous period', () => {
    expect(summary.interested).toBe(1);
    expect(summary.previousInterested).toBe(1);
    expect(summary.contact).toBe(0);
    expect(summary.resume).toBe(1);
    expect(summary.pageViews).toBe(2);
    expect(summary.dailyUniques).toBe(2);
    expect(summary.sources).toEqual([{ name: 'Direct', interested: 1, total: 2 }]);
  });
  it('fills empty days and keeps unknown cities off the map', () => {
    expect(summary.perDay).toHaveLength(7);
    expect(summary.perDay[0]).toEqual({ day: '2026-12-19', all: 0, interested: 0 });
    expect(summary.perDay[6]).toEqual({ day: '2026-12-25', all: 1, interested: 1 });
    expect(summary.cities).toEqual([{ city: 'Davao City', country: 'PH', latitude: 7.1, longitude: 125.6, visits: 1 }]);
  });
  it('has no previous period for 12 months', () => expect(summarize(rows, '365', now).previousInterested).toBeNull());
});

describe('collapseSteps', () => {
  const steps = (kinds: Step['kind'][]) => kinds.map((kind, i) => ({ kind, text: `${i}`, at: now }));
  it('hides extra pages but never an action', () => {
    const { shown, hidden } = collapseSteps(steps(['arrived', 'page', 'page', 'page', 'page', 'page', 'page', 'page', 'resume']));
    expect(hidden).toBe(3);
    expect(shown).toHaveLength(6);
    expect(shown.at(-1)?.kind).toBe('resume');
  });
  it('leaves short visits alone', () => expect(collapseSteps(steps(['arrived', 'page'])).hidden).toBe(0));
});
