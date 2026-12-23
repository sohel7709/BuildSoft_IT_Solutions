import React from 'react';

const pt = (cx: number, cy: number, r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
};

/** One segment of an orange: a wedge with an even gap to its neighbours. */
const segment = (cx: number, cy: number, r: number, from: number, to: number, gap: number) => {
  const mid = (from + to) / 2;
  const half = ((to - from) / 2) * (Math.PI / 180);
  const inset = gap / Math.sin(half);
  const trim = (Math.asin(gap / r) * 180) / Math.PI;
  return `M${pt(cx, cy, inset, mid)}L${pt(cx, cy, r, from + trim)}A${r} ${r} 0 0 1 ${pt(cx, cy, r, to - trim)}Z`;
};

const halfSlice = (cy: number, r: number) =>
  [-90, -30, 30].map((a) => segment(0, cy, r, a, a + 60, 0.9)).join('');

export const MARK_PATH = halfSlice(14, 14) + halfSlice(43, 15);

/** The logo: a letter B made of two orange slices. */
export default function Mark() {
  return (
    <svg viewBox="0 0 32 59" aria-hidden="true" focusable="false">
      <path d={MARK_PATH} fill="var(--slice)" transform="scale(2 1)" />
    </svg>
  );
}

/** A whole slice with some segments filled in. Used for progress and loading. */
export function Slice({ filled, of = 8 }: { filled: number; of?: number }) {
  const step = 360 / of;
  return (
    <svg className="slice" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <circle cx="50" cy="50" r="47.5" fill="none" stroke="var(--warm)" strokeWidth="3" />
      {Array.from({ length: of }, (_, i) => {
        const d = segment(50, 50, 41, -90 + i * step, -90 + (i + 1) * step, 1.5);
        return (
          <g key={i}>
            <path d={d} fill="var(--deep-line)" />
            {i < filled && <path className="on" d={d} fill="var(--warm)" style={{ '--s': i } as React.CSSProperties} />}
          </g>
        );
      })}
    </svg>
  );
}
