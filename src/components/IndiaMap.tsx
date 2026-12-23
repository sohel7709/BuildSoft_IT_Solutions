import React from 'react';

const NAGPUR = [21.1458, 79.0882];
const CITIES: Array<[string, number, number, 'start' | 'end']> = [
  ['Delhi', 28.6139, 77.209, 'start'],
  ['Mumbai', 19.076, 72.8777, 'end'],
  ['Ahmedabad', 23.0225, 72.5714, 'end'],
  ['Kolkata', 22.5726, 88.3639, 'start'],
  ['Hyderabad', 17.385, 78.4867, 'start'],
  ['Bengaluru', 12.9716, 77.5946, 'end'],
  ['Chennai', 13.0827, 80.2707, 'start'],
  ['Bhopal', 23.2599, 77.4126, 'end']
];

const rad = (d: number) => (d * Math.PI) / 180;

/** Straight-line distance in km, rounded to the nearest 10 */
const distance = (lat: number, lon: number) => {
  const [a, o] = NAGPUR;
  const h = Math.sin(rad(lat - a) / 2) ** 2 + Math.cos(rad(a)) * Math.cos(rad(lat)) * Math.sin(rad(lon - o) / 2) ** 2;
  return Math.round((2 * 6371 * Math.asin(Math.sqrt(h))) / 10) * 10;
};

const KM = 0.27; // svg units per km
const X = 330;
const Y = 285;
const xy = (lat: number, lon: number) => [X + (lon - NAGPUR[1]) * 111.3 * Math.cos(rad(21)) * KM, Y - (lat - NAGPUR[0]) * 111.3 * KM];

/** Cities placed at their true direction and distance from the office. */
export default function IndiaMap() {
  return (
    <svg
      className="map"
      data-r
      viewBox="8 -10 684 590"
      role="img"
      aria-label={`Straight-line distance from Nagpur: ${CITIES.map(([n, a, o]) => `${n} ${distance(a, o)} km`).join(', ')}`}
    >
      {[500, 1000].map((r) => (
        <circle key={r} className="ring" cx={X} cy={Y} r={r * KM} fill="none" stroke="var(--deep-line)" strokeWidth="1.5" />
      ))}
      <text className="km" x={X} y={Y - 1000 * KM - 8} textAnchor="middle">
        1,000 km
      </text>
      <text className="km" x={X + 500 * KM * 0.71 + 8} y={Y - 500 * KM * 0.71 - 4}>
        500 km
      </text>
      {CITIES.map(([n, lat, lon, side], i) => {
        const [x, y] = xy(lat, lon);
        const dx = side === 'start' ? 12 : -12;
        return (
          <g key={n} style={{ '--i': i } as React.CSSProperties}>
            <line className="route" pathLength={1} x1={X} y1={Y} x2={x} y2={y} stroke="var(--warm)" strokeWidth="1.5" opacity="0.55" />
            <g className="city">
              <circle cx={x} cy={y} r="5" fill="var(--deep-text)" />
              <text x={x + dx} y={y + 2} textAnchor={side}>
                {n}
              </text>
              <text className="km" x={x + dx} y={y + 20} textAnchor={side}>
                {distance(lat, lon).toLocaleString('en-IN')} km
              </text>
            </g>
          </g>
        );
      })}
      <circle className="pulse" cx={X} cy={Y} r="11" fill="none" stroke="var(--warm)" strokeWidth="2" />
      <circle cx={X} cy={Y} r="11" fill="var(--warm)" />
      <text x={X + 16} y={Y + 30} className="here">
        Nagpur
      </text>
    </svg>
  );
}
