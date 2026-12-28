import { finishes, Finish } from '../data';
type Props = { value: Finish; onChange: (f: Finish) => void };
export default function Finishes({ value, onChange }: Props) {
  return (
    <fieldset className="finishes glass">
      <legend className="sr">Choose a finish</legend>
      {finishes.map((f) => (
        <label key={f.id} title={f.name}>
          <input type="radio" name="finish" checked={value.id === f.id} onChange={() => onChange(f)} />
          <span style={{ background: f.color }} /><b className="sr">{f.name}</b>
        </label>
      ))}
      <p aria-live="polite"><strong>{value.name}</strong> {value.note}</p>
    </fieldset>
  );
}
