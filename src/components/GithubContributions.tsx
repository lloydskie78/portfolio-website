'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '@/data/portfolio';

type Day = { contributionCount: number; date: string };
type Calendar = { totalContributions: number; weeks: { contributionDays: Day[] }[] };

function dotStyle(count: number) {
  if (count === 0) return { opacity: 0.12, transform: 'scale(0.45)' };
  if (count < 3) return { opacity: 0.4, transform: 'scale(0.62)' };
  if (count < 7) return { opacity: 0.65, transform: 'scale(0.78)' };
  return { opacity: 1, transform: 'scale(1)' };
}

export default function GithubContributions() {
  const [calendar, setCalendar] = useState<Calendar | null>();

  useEffect(() => {
    fetch('/api/github-contributions')
      .then((response) => response.ok ? response.json() : null)
      .then((data) => setCalendar(data))
      .catch(() => setCalendar(null));
  }, []);

  return (
    <div className="mt-6">
      <div className="section-num flex flex-wrap items-center justify-between gap-2">
        <span>{calendar ? `${calendar.totalContributions.toLocaleString()} contributions in the last year` : 'More on GitHub'}</span>
        <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-ink">
          @lloydskie78 <ArrowUpRight size={13} />
        </a>
      </div>
      {calendar === undefined && <div className="github-skeleton mt-3" aria-label="Loading GitHub contributions" />}
      {calendar && (
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="View GitHub contributions" className="block overflow-x-auto py-3">
          <div className="flex min-w-max gap-[3px]" aria-label={`${calendar.totalContributions.toLocaleString()} GitHub contributions in the last year`}>
            {calendar.weeks.map((week, index) => (
              <div className="flex flex-col gap-[3px]" key={index}>
                {week.contributionDays.map((day) => (
                  <span
                    className="github-dot"
                    key={day.date}
                    title={`${day.contributionCount} contributions on ${day.date}`}
                    style={dotStyle(day.contributionCount)}
                  />
                ))}
              </div>
            ))}
          </div>
        </a>
      )}
    </div>
  );
}
