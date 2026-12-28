import { useState } from 'react';

const lenses = [['0.6×', 14, 1], ['1×', 23, 1.5], ['3×', 70, 2.8], ['5×', 115, 4.2]] as const;
const assists = [
  ['Remove the crowd', 'Seven passers-by removed. The original is kept beside your edit.'],
  ['Summarise my call', 'Dinner moved to 8 pm Friday. You agreed to book the table.'],
  ['Translate this menu', 'Grilled seabass, lime butter. Contains fish and dairy.'],
];

export function Camera() {
  const [i, setI] = useState(1);
  return (
    <section id="camera" className="reveal">
      <h2>Four lengths, one look</h2>
      <p>Colour and grain stay matched as you move from wide to long.</p>
      <div className="viewfinder">
        <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" style={{ transform: `scale(${lenses[i][2]})` }} role="img" aria-label="Illustrated mountain scene">
          <rect width="800" height="450" fill="#27365f" /><circle cx="430" cy="190" r="45" fill="#ffd9a0" />
          <path d="M0 340 210 150 330 270 450 210 800 370V450H0Z" fill="#182340" />
          <path d="M0 390 260 280 430 360 640 290 800 340V450H0Z" fill="#0a0f1f" />
        </svg>
        <output className="glass">{lenses[i][1]} mm equivalent</output>
      </div>
      <div className="chips">{lenses.map(([n], k) => <button key={n} aria-pressed={i === k} onClick={() => setI(k)}>{n}</button>)}</div>
    </section>
  );
}

export function Display() {
  const [nits, setNits] = useState(1600);
  return (
    <section id="display" className="reveal">
      <h2>Readable at noon</h2>
      <p>Up to 3,200 nits outdoors, down to 1 nit in bed.</p>
      <div className="screen" style={{ filter: `brightness(${0.35 + nits / 3600})` }}><span>{nits.toLocaleString()} nits</span></div>
      <label className="slider">Simulated brightness
        <input type="range" min="1" max="3200" value={nits} onChange={(e) => setNits(+e.target.value)} />
      </label>
    </section>
  );
}

export function Assist() {
  const [i, setI] = useState(0);
  return (
    <section id="ai" className="reveal">
      <h2>Help that stays on your phone</h2>
      <p>Halide Assist runs these on the H2 chip, so nothing is uploaded.</p>
      <div className="chips">{assists.map(([q], k) => <button key={q} aria-pressed={i === k} onClick={() => setI(k)}>{q}</button>)}</div>
      <p className="glass panel answer" aria-live="polite">{assists[i][1]}</p>
    </section>
  );
}
