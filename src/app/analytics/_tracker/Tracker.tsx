'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { classifyClick } from '@/lib/analytics/classify-click';

const isDashboard = (path: string) => path === '/analytics' || path.startsWith('/analytics/');

function send(event: Record<string, string | undefined>) {
  try {
    navigator.sendBeacon('/api/collect', JSON.stringify(event));
  } catch {
    // Tracking must never break the page.
  }
}

export default function Tracker() {
  const path = usePathname();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (path === lastPath.current) return; // React strict mode runs effects twice.
    const firstView = lastPath.current === null;
    lastPath.current = path;
    if (isDashboard(path)) return;
    const query = new URLSearchParams(window.location.search);
    send({
      type: 'pageview',
      path,
      ...(firstView && {
        referrer: document.referrer || undefined,
        utmSource: query.get('utm_source') ?? undefined,
        utmMedium: query.get('utm_medium') ?? undefined,
        utmCampaign: query.get('utm_campaign') ?? undefined,
      }),
    });
  }, [path]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a');
      const current = window.location.pathname;
      if (!link || isDashboard(current)) return;
      const click = classifyClick(link.href, window.location.origin);
      if (click) send({ ...click, path: current });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return null;
}
