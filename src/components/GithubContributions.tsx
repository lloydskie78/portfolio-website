'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

type Day = { contributionCount: number; date: string };
type Calendar = { totalContributions: number; weeks: { contributionDays: Day[] }[] };

function dotStyle(count: number) {
  if (count === 0) return { opacity: 0.12, transform: 'scale(0.45)' };
  if (count < 3) return { opacity: 0.4, transform: 'scale(0.62)' };
  if (count < 7) return { opacity: 0.65, transform: 'scale(0.78)' };
  return { opacity: 1, transform: 'scale(1)' };
}

export default function GithubContributions() {
  const [calendar, setCalendar] = useState<Calendar | null>(null);

  useEffect(() => {
    fetch('/api/github-contributions')
      .then((response) => response.ok ? response.json() : null)
      .then((data) => setCalendar(data))
      .catch(() => setCalendar(null));
  }, []);

  return (
    <section className="page-section">
      <div className="mb-6 flex items-baseline justify-between border-b border-border pb-3">
        <h2 className="font-pixel text-lg">05 — github</h2>
        <a href="https://github.com/lloydskie78" target="_blank" rel="noreferrer" className="section-num inline-flex items-center gap-1 hover:text-ink">
          @lloydskie78 <ArrowUpRight size={13} />
        </a>
      </div>

      <a href="https://github.com/lloydskie78" target="_blank" rel="noreferrer" aria-label="View Lloyd Alcantara's GitHub profile" className="block overflow-x-auto py-3">
        {calendar ? (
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
        ) : (
          <div className="github-skeleton" aria-label="GitHub contribution graph loading" />
        )}
      </a>
      <p className="section-num mt-2">{calendar ? `${calendar.totalContributions.toLocaleString()} contributions in the last year` : 'GitHub activity graph'}</p>
    </section>
  );
}
