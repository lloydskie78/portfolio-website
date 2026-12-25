import type { Count, Summary } from '@/lib/analytics/visits';

export function CountList({ title, items }: { title: string; items: Count[] }) {
  return (
    <div>
      <h2>{title}</h2>
      {items.length === 0 ? <p className="an-sub">Nothing yet.</p> : (
        <ul className="an-rows">{items.slice(0, 8).map(item => <li key={item.name}><span>{item.name}</span><span>{item.count}</span></li>)}</ul>
      )}
    </div>
  );
}

export default function Lists({ summary }: { summary: Summary }) {
  return (
    <section className="an-lists" aria-label="Pages, campaigns and devices">
      <CountList title="Top pages" items={summary.pages} />
      <CountList title="Campaigns" items={summary.campaigns} />
      <div>
        <CountList title="Devices" items={summary.devices} />
        <CountList title="Browsers" items={summary.browsers} />
        <CountList title="Systems" items={summary.systems} />
      </div>
    </section>
  );
}
