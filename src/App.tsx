import { useEffect, useRef, useState } from 'react';
import Phone from './components/Phone';
import Finishes from './components/Finishes';
import Specs from './components/Specs';
import { Camera, Display, Assist } from './components/Features';
import Reserve from './components/Reserve';
import { finishes, Finish } from './data';

export default function App() {
  const [finish, setFinish] = useState<Finish>(finishes[1]);
  const dialog = useRef<HTMLDialogElement>(null);
  const reserve = () => dialog.current?.showModal();

  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div style={{ ['--tone' as string]: finish.color }}>
      <a className="skip" href="#main">Skip to content</a>
      <header className="glass">
        <a href="#main" className="logo">halide</a>
        <nav aria-label="Main">
          {[['design', 'Design'], ['camera', 'Camera'], ['display', 'Display'], ['ai', 'Assist']].map(([id, n]) => <a key={id} href={`#${id}`}>{n}</a>)}
        </nav>
        <button className="cta" onClick={reserve}>Reserve</button>
      </header>
      <main id="main">
        <div className="hero">
          <div>
            <h1>Halide One sees in the dark.</h1>
            <p>A 1-inch sensor and a variable aperture, in a 7.9 mm titanium body. From $899, shipping spring 2027.</p>
            <button className="cta" onClick={reserve}>Reserve Halide One</button>
            <Finishes value={finish} onChange={setFinish} />
          </div>
          <div className="stage float"><Phone color={finish.color} /></div>
        </div>
        <Specs color={finish.color} />
        <Camera />
        <Display />
        <Assist />
      </main>
      <footer>
        <p>Halide is a fictional brand. Specs and prices are placeholders.</p>
        <a href="#main">Back to top</a>
      </footer>
      <Reserve ref={dialog} finish={finish} />
    </div>
  );
}
