import { useState } from 'react';
import Phone from './Phone';
import { hotspots, models, prices, specs } from '../data';

export default function Specs({ color }: { color: string }) {
  const [active, setActive] = useState(0);
  return (
    <section id="design" className="reveal">
      <h2>Built around the glass</h2>
      <div className="split">
        <div className="stage">
          <Phone color={color} />
          {hotspots.map((h, i) => (
            <button key={h.name} className="spot" style={{ left: `${h.x}%`, top: `${h.y}%` }}
              aria-label={h.name} aria-pressed={active === i} onClick={() => setActive(i)}>+</button>
          ))}
        </div>
        <div className="glass panel" aria-live="polite">
          <h3>{hotspots[active].name}</h3><p>{hotspots[active].text}</p>
        </div>
      </div>
      <div className="glass scroll" tabIndex={0} role="region" aria-label="Model comparison">
        <table>
          <thead><tr><td />{models.map((m, i) => <th key={m} scope="col">{m}<small>From {prices[i]}</small></th>)}</tr></thead>
          <tbody>{specs.map(([k, a, b]) => <tr key={k}><th scope="row">{k}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
        </table>
      </div>
    </section>
  );
}
