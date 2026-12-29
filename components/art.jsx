import { useId } from 'react';

// Deterministic generative artwork: same seed, same picture.
function rng(seed) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h ^= h >>> 13; return ((h >>> 0) % 1000) / 1000; };
}
const n = (v) => Math.round(v * 10) / 10;

export default function Art({ seed, color = '#d63f0a', variant = 'orbit', className = '', dark = true }) {
  const id = useId().replace(/[^a-z0-9]/gi, '');
  const r = rng(seed + variant);
  const line = dark ? '#ffffff' : '#0c1022';
  let body;
  if (variant === 'orbit') {
    body = (
      <g>
        <circle cx="200" cy="150" r="62" fill={`url(#s${id})`} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`rotate(${n(r() * 180)} 200 150)`}>
            <ellipse cx="200" cy="150" rx={96 + i * 24} ry={n(30 + r() * 30)} fill="none" stroke={line} strokeOpacity={0.3 - i * 0.05} />
            <circle cx={200 + 96 + i * 24} cy="150" r={n(3 + r() * 5)} fill={i % 2 ? '#d63f0a' : color} />
          </g>
        ))}
      </g>
    );
  } else if (variant === 'waves') {
    const phase = r() * 6;
    body = Array.from({ length: 15 }, (_, i) => {
      const pts = Array.from({ length: 21 }, (_, x) => `${x * 20},${n(62 + i * 12.5 + Math.sin(x / 2.4 + phase + i / 3) * (8 + 26 * Math.sin((x / 20) * Math.PI)))}`);
      return <polyline key={i} points={pts.join(' ')} fill="none" stroke={i % 5 === 2 ? color : line} strokeOpacity={i % 5 === 2 ? 1 : 0.16} strokeWidth={i % 5 === 2 ? 2 : 1} />;
    });
  } else if (variant === 'nodes') {
    const pts = Array.from({ length: 16 }, () => [n(40 + r() * 320), n(30 + r() * 240)]);
    body = (
      <g>
        {pts.map((p, i) => [1, 3].map((o) => { const q = pts[(i + o) % pts.length]; return <line key={`${i}-${o}`} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={line} strokeOpacity=".12" />; }))}
        {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={i % 5 === 0 ? 13 : n(2 + r() * 4)} fill={i % 5 === 0 ? `url(#s${id})` : i % 3 ? line : color} fillOpacity={i % 3 ? 0.6 : 1} />)}
      </g>
    );
  } else if (variant === 'tiles') {
    body = Array.from({ length: 40 }, (_, i) => {
      const x = (i % 8) * 50, y = Math.floor(i / 8) * 60, v = r();
      const fill = v > 0.82 ? color : v > 0.74 ? '#d63f0a' : line;
      const op = v > 0.74 ? 0.9 : 0.05 + v * 0.07;
      return v > 0.5
        ? <circle key={i} cx={x + 25} cy={y + 30} r="20" fill={fill} fillOpacity={op} />
        : <path key={i} d={`M${x + 5} ${y + 50}V${y + 30}a20 20 0 0 1 40 0v20z`} fill={fill} fillOpacity={op} />;
    });
  } else {
    // prism: stacked isometric slabs
    body = [0, 1, 2, 3].map((i) => {
      const y = 205 - i * 36, w = n(118 - i * 12 + r() * 18);
      return (
        <g key={i}>
          <path d={`M200 ${y - w / 3}L${200 + w} ${y}L200 ${y + w / 3}L${200 - w} ${y}Z`} fill={i === 3 ? `url(#s${id})` : color} fillOpacity={i === 3 ? 1 : 0.14 + i * 0.1} stroke={line} strokeOpacity=".35" />
          <path d={`M${200 - w} ${y}v12L200 ${n(y + w / 3 + 12)}L${200 + w} ${y + 12}v-12`} fill="none" stroke={line} strokeOpacity=".2" />
        </g>
      );
    });
  }
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`g${id}`} cx={n(0.2 + r() * 0.6)} cy={n(0.2 + r() * 0.5)} r=".75">
          <stop offset="0" stopColor={color} stopOpacity={dark ? 0.55 : 0.3} />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`s${id}`} cx=".32" cy=".28" r=".8">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".35" stopColor={color} />
          <stop offset="1" stopColor="#0c1022" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill={dark ? '#171d36' : '#e9e0cd'} />
      <rect width="400" height="300" fill={`url(#g${id})`} />
      {body}
    </svg>
  );
}
