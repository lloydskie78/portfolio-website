import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import atlas from 'world-atlas/countries-110m.json';
import type { Summary } from '@/lib/analytics/visits';
import { countryName } from './countries';
import { CountList } from './Lists';

const topology = atlas as unknown as Topology<{ countries: GeometryCollection }>;
const projection = geoNaturalEarth1().fitSize([800, 400], { type: 'Sphere' });
const land = geoPath(projection)(feature(topology, topology.objects.countries)) ?? '';

export default function WorldMap({ cities, countries }: { cities: Summary['cities']; countries: Summary['countries'] }) {
  const max = Math.max(1, ...cities.map(city => city.visits));
  return (
    <section className="an-geo" aria-labelledby="map-title">
      <div>
        <h2 id="map-title">Where they are</h2>
        <svg className="an-map" viewBox="0 0 800 400" role="img" aria-label="World map of visitor cities. The same figures are listed beside it.">
          <path d={land} />
          {cities.map(city => {
            const point = projection([city.longitude, city.latitude]);
            // Area, not radius, is proportional to visits.
            return point && <circle key={`${city.city}|${city.country}`} cx={point[0]} cy={point[1]} r={3 + 9 * Math.sqrt(city.visits / max)}><title>{`${city.city}: ${city.visits}`}</title></circle>;
          })}
        </svg>
        <p className="an-sub">Locations are approximate.</p>
      </div>
      <div>
        <CountList title="Top countries" items={countries.map(c => ({ name: countryName(c.name) ?? c.name, count: c.count }))} />
        <CountList title="Top cities" items={cities.map(c => ({ name: [c.city, countryName(c.country)].filter(Boolean).filter((v, i, all) => all.indexOf(v) === i).join(', '), count: c.visits }))} />
      </div>
    </section>
  );
}
