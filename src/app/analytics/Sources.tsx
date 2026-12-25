import type { Summary } from '@/lib/analytics/visits';

export default function Sources({ sources }: { sources: Summary['sources'] }) {
  return (
    <aside className="an-sources" aria-labelledby="sources-title">
      <h2 id="sources-title">Where they came from</h2>
      <ul className="an-rows">
        {sources.slice(0, 8).map(source => (
          <li key={source.name}><span>{source.name}</span><span><b data-interest={source.interested > 0}>{source.interested}</b> of {source.total}</span></li>
        ))}
      </ul>
      <p className="an-sub">Interested of all visits</p>
    </aside>
  );
}
