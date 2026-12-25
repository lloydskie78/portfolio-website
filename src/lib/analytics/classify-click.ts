import { profile, projects, repositories } from '@/data/portfolio';
import type { EventType } from './types';

type Click = { type: Exclude<EventType, 'pageview'>; label: string };

const normalise = (url: URL) => `${url.host}${url.pathname.replace(/\/$/, '')}`;

const known = new Map(
  [...projects.map(p => [p.href, p.title]), ...repositories.map(r => [r.href, r.name])]
    .map(([href, label]) => [normalise(new URL(href)), label]),
);

export function classifyClick(href: string, origin: string): Click | null {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  if (url.protocol === 'mailto:') {
    return url.pathname === profile.email ? { type: 'contact_click', label: 'Email' } : null;
  }
  if (url.origin === origin && url.pathname === profile.resume) return { type: 'resume_download', label: 'Résumé' };
  const label = known.get(normalise(url));
  return label ? { type: 'project_click', label } : null;
}

/** A middle click opens a link too, and browsers report it as auxclick. */
export const opensLink = (type: string, button: number) => type === 'click' || button === 1;
