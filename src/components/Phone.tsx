export default function Phone({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 300 610" className="phone" role="img" aria-label="Back of the Halide One">
      <defs>
        <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".45" />
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".45" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="292" height="602" rx="48" style={{ fill: color, transition: 'fill .5s' }} />
      <rect x="4" y="4" width="292" height="602" rx="48" fill="url(#sheen)" stroke="#fff" strokeOpacity=".4" />
      <rect x="24" y="24" width="252" height="160" rx="36" fill="#000" fillOpacity=".3" stroke="#fff" strokeOpacity=".25" />
      {[[98, 104, 50], [198, 104, 38]].map(([x, y, r]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <circle r={r} fill="#0b0d12" stroke="#cfd5df" strokeWidth="3" />
          <circle r={r * 0.62} fill="#111b33" />
          <circle r={r * 0.28} fill="#03040a" />
          <circle cx={-r * 0.25} cy={-r * 0.25} r={r * 0.1} fill="#fff" opacity=".7" />
        </g>
      ))}
      <text x="150" y="540" textAnchor="middle" fill="#fff" fillOpacity=".75" fontSize="22" letterSpacing="2">halide</text>
    </svg>
  );
}
