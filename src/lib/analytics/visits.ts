import { manilaDay } from './crypto';
import type { EventRow } from './types';

export type Status = 'resume' | 'contact' | 'project' | 'browsed';
export interface Step { kind: 'arrived' | 'page' | 'resume' | 'contact' | 'project'; text: string; at: Date }
export interface Visit {
  id: string; startedAt: Date; city: string | null; country: string | null; source: string;
  status: Status; steps: Step[]; device: string; browser: string | null; os: string | null; campaign: string | null; campaignName: string | null;
}
export type Range = '7' | '30' | '90' | '365';
export type Count = { name: string; count: number };
export interface Summary {
  interested: number; previousInterested: number | null;
  resume: number; project: number; contact: number; pageViews: number; dailyUniques: number;
  perDay: { day: string; all: number; interested: number }[];
  sources: { name: string; interested: number; total: number }[];
  cities: { city: string; country: string | null; latitude: number; longitude: number; visits: number }[];
  countries: Count[]; pages: Count[]; campaigns: Count[]; devices: Count[]; browsers: Count[]; systems: Count[];
}

export const RANGES: Range[] = ['7', '30', '90', '365'];
const DAY = 24 * 60 * 60 * 1000;

export const parseRange = (value: string | string[] | undefined): Range =>
  RANGES.includes(value as Range) ? (value as Range) : '30';

// Manila has no daylight saving, so its midnight is always +08:00.
export const rangeStart = (range: Range, now: Date) =>
  new Date(Date.parse(`${manilaDay(now)}T00:00:00+08:00`) - (Number(range) - 1) * DAY);

export function sourceName(referrerHost: string | null, utmSource: string | null) {
  if (!referrerHost) return utmSource ?? 'Direct';
  const host = referrerHost.replace(/^www\./, '');
  if (host === 'lnkd.in' || /(^|\.)linkedin\.com$/.test(host)) return 'LinkedIn';
  if (host === 'github.com') return 'GitHub';
  if (/(^|\.)google\.[a-z.]+$/.test(host)) return 'Google';
  return host;
}

const pageName = (path: string) => (path === '/' ? 'Home' : path.charAt(1).toUpperCase() + path.slice(2));

const ACTIONS = { resume_download: 'resume', contact_click: 'contact', project_click: 'project' } as const;

function toStep(event: EventRow, isArrival: boolean): Step {
  const at = event.createdAt;
  if (event.type === 'pageview') {
    if (!isArrival) return { kind: 'page', text: pageName(event.path), at };
    return { kind: 'arrived', text: event.path === '/' ? 'Arrived' : `Arrived on ${pageName(event.path)}`, at };
  }
  const kind = ACTIONS[event.type];
  const text = kind === 'contact' ? 'Clicked contact' : event.label ?? (kind === 'resume' ? 'Résumé' : 'Project');
  return { kind, text, at };
}

function toVisit(events: EventRow[]): Visit {
  const ordered = [...events].sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  const entry = ordered.find(e => e.type === 'pageview') ?? ordered[0];
  // Two beacons can be stored out of order, so a click seconds before the first page view belongs after it.
  if (entry.type === 'pageview' && entry.createdAt.getTime() - ordered[0].createdAt.getTime() <= 10_000) {
    ordered.splice(ordered.indexOf(entry), 1);
    ordered.unshift(entry);
  }
  const steps = ordered.map(e => toStep(e, e === entry && e.type === 'pageview'));
  const has = (kind: Step['kind']) => steps.some(step => step.kind === kind);
  return {
    id: entry.visitorHash,
    startedAt: new Date(Math.min(...ordered.map(e => e.createdAt.getTime()))),
    city: entry.city,
    country: entry.country,
    source: sourceName(entry.referrerHost, entry.utmSource),
    status: has('resume') ? 'resume' : has('contact') ? 'contact' : has('project') ? 'project' : 'browsed',
    steps,
    device: entry.device,
    browser: entry.browser,
    os: entry.os,
    campaignName: entry.utmCampaign ?? entry.utmSource,
    campaign: [entry.utmSource, entry.utmMedium, entry.utmCampaign].filter(Boolean).join(' / ') || null,
  };
}

/** One visit is one visitor on one Manila day. Newest first. */
export function groupVisits(rows: EventRow[]) {
  const groups = new Map<string, EventRow[]>();
  for (const row of rows) {
    const key = `${row.visitorHash} ${manilaDay(row.createdAt)}`;
    const group = groups.get(key);
    if (group) group.push(row);
    else groups.set(key, [row]);
  }
  return [...groups.values()].map(toVisit).sort((a, b) => b.startedAt.getTime() - a.startedAt.getTime());
}

export function collapseSteps(steps: Step[], max = 6) {
  if (steps.length <= max) return { shown: steps, hidden: 0 };
  let room = max - steps.filter(step => step.kind !== 'page').length;
  const shown = steps.filter(step => step.kind !== 'page' || room-- > 0);
  return { shown, hidden: steps.length - shown.length };
}

function count(values: (string | null)[]): Count[] {
  const totals = new Map<string, number>();
  for (const value of values) if (value) totals.set(value, (totals.get(value) ?? 0) + 1);
  return [...totals].map(([name, n]) => ({ name, count: n })).sort((a, b) => b.count - a.count);
}

const isInterested = (visit: Visit) => visit.status !== 'browsed';

export function summarize(rows: EventRow[], range: Range, now: Date): Summary {
  const start = rangeStart(range, now).getTime();
  const previousStart = start - Number(range) * DAY;
  const current = rows.filter(row => row.createdAt.getTime() >= start);
  const previous = rows.filter(row => row.createdAt.getTime() >= previousStart && row.createdAt.getTime() < start);
  const visits = groupVisits(current);

  const perDay = Array.from({ length: Number(range) }, (_, i) => ({ day: manilaDay(new Date(start + i * DAY)), all: 0, interested: 0 }));
  const days = new Map(perDay.map(day => [day.day, day]));
  const sources = new Map<string, Summary['sources'][number]>();
  const cities = new Map<string, Summary['cities'][number]>();

  for (const visit of visits) {
    const day = days.get(manilaDay(visit.startedAt));
    const source = sources.get(visit.source) ?? { name: visit.source, interested: 0, total: 0 };
    sources.set(visit.source, source);
    source.total++;
    if (day) day.all++;
    if (isInterested(visit)) {
      source.interested++;
      if (day) day.interested++;
    }
  }

  const byVisit = new Map(current.map(row => [`${row.visitorHash} ${manilaDay(row.createdAt)}`, row]));
  for (const row of byVisit.values()) {
    if (!row.city || row.latitude === null || row.longitude === null) continue;
    const key = `${row.city}|${row.country}`;
    const city = cities.get(key) ?? { city: row.city, country: row.country, latitude: row.latitude, longitude: row.longitude, visits: 0 };
    cities.set(key, city);
    city.visits++;
  }

  const clicks = (type: EventRow['type']) => current.filter(row => row.type === type).length;

  return {
    interested: visits.filter(isInterested).length,
    previousInterested: range === '365' ? null : groupVisits(previous).filter(isInterested).length,
    resume: clicks('resume_download'),
    project: clicks('project_click'),
    contact: clicks('contact_click'),
    pageViews: clicks('pageview'),
    dailyUniques: visits.length,
    perDay,
    sources: [...sources.values()].sort((a, b) => b.interested - a.interested || b.total - a.total),
    cities: [...cities.values()].sort((a, b) => b.visits - a.visits),
    countries: count(visits.map(v => v.country)),
    pages: count(current.filter(row => row.type === 'pageview').map(row => pageName(row.path))),
    campaigns: count(visits.map(v => v.campaignName)),
    devices: count(visits.map(v => v.device)),
    browsers: count(visits.map(v => v.browser)),
    systems: count(visits.map(v => v.os)),
  };
}
