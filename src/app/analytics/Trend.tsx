import type { Summary } from '@/lib/analytics/visits';

export default function Trend({ perDay }: { perDay: Summary['perDay'] }) {
  const max = Math.max(1, ...perDay.map(day => day.all));
  const active = perDay.filter(day => day.all > 0);
  return (
    <section aria-labelledby="trend-title">
      <h2 id="trend-title">Visits over time</h2>
      <p className="an-sub">All visits, interested part filled. Busiest day: {max}.</p>
      <svg className="an-trend" viewBox={`0 0 ${perDay.length * 10} 100`} preserveAspectRatio="none" aria-hidden="true">
        {perDay.map((day, i) => (
          <g key={day.day}>
            <rect x={i * 10 + 1} width="8" y={100 - (day.all / max) * 100} height={(day.all / max) * 100} className="all"><title>{`${day.day}: ${day.all} visits, ${day.interested} interested`}</title></rect>
            <rect x={i * 10 + 1} width="8" y={100 - (day.interested / max) * 100} height={(day.interested / max) * 100} className="interested" />
          </g>
        ))}
      </svg>
      <p className="an-axis"><span>{perDay[0]?.day}</span><span>{perDay.at(-1)?.day}</span></p>
      <div className="an-hidden"><table>
        <caption>Visits per day</caption>
        <thead><tr><th>Day</th><th>Visits</th><th>Interested</th></tr></thead>
        <tbody>{active.map(day => <tr key={day.day}><td>{day.day}</td><td>{day.all}</td><td>{day.interested}</td></tr>)}</tbody>
      </table></div>
    </section>
  );
}
