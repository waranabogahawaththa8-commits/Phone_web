import { FormEvent, forwardRef, useState } from 'react';
import { Finish, models, prices } from '../data';

const Reserve = forwardRef<HTMLDialogElement, { finish: Finish }>(({ finish }, ref) => {
  const [done, setDone] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = { ...Object.fromEntries(new FormData(form)), finish: finish.id };
    setBusy(true); setError('');
    try {
      const res = await fetch('/api/reservations', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data), signal: AbortSignal.timeout(10000),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || !body.ok) throw new Error(body.error);
      setDone(String(new FormData(form).get('email')));
      form.reset();
    } catch (err) {
      setError((err instanceof Error && err.name === 'Error' && err.message) || 'Could not reach the server. Try again.');
    } finally { setBusy(false); }
  }
  return (
    <dialog ref={ref} className="glass" aria-labelledby="reserve-title" onClose={() => { setDone(''); setError(''); }}>
      <form method="dialog"><button className="close" aria-label="Close">×</button></form>
      <h2 id="reserve-title">{done ? 'Reservation noted' : 'Reserve your Halide'}</h2>
      {done ? <p role="status">We have your reservation request for {done}.</p> : (
        <form onSubmit={submit} className="fields">
          <p>Finish: {finish.name}. No payment today.</p>
          <label>Model<select name="model">{models.map((m, i) => <option key={m} value={m}>{m}, from {prices[i]}</option>)}</select></label>
          <label>Name<input name="name" required autoComplete="name" pattern=".*\S.*" /></label>
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          {error && <p role="alert">{error}</p>}
          <button className="cta" disabled={busy}>{busy ? 'Reserving…' : 'Reserve phone'}</button>
        </form>
      )}
    </dialog>
  );
});
export default Reserve;
