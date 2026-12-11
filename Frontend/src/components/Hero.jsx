import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import SplitText from './SplitText.jsx';
import { BtnArrow } from './Icons.jsx';
import { img } from '../data/services.js';
import { prefersReducedMotion } from '../hooks/useReveal.js';

const Card = ({ cls, i, chip, name, small, photo, children }) => (
  <div className={`card ${cls}`} data-i={i}>
    <div className="card-in">
      <img className="card-ph" src={img(photo, 520)} alt="" loading="eager" decoding="async" />
      <span className="chip"><span className="dot"></span>{chip}</span>
      {children}
      <div className="card-name">{name} <small>{small}</small></div>
    </div>
  </div>
);
export default function Hero() {
  const fanRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const state = useRef({ spread: 0, mx: 0, my: 0 });

  const layout = () => {
    const fan = fanRef.current;
    if (!fan) return;
    const { spread, mx, my } = state.current;
    const w = window.innerWidth;
    const gap = w < 760 ? 92 : w < 1080 ? 150 : 190;
    fan.querySelectorAll('.card').forEach((c) => {
      const i = +c.dataset.i;
      const x = i * (gap + spread * 18) + mx * (8 + Math.abs(i) * 4);
      const y = Math.abs(i) * 26 - (i === 0 ? 18 : 0) + my * 6;
      const r = i * (7 + spread * 2) + mx * 2;
      c.style.transform = `translate(${x}px,${y}px) rotate(${r}deg)`;
      c.style.zIndex = 10 - Math.abs(i);
    });
  };

  useEffect(() => {
    const fan = fanRef.current;
    const reduce = prefersReducedMotion();
    fan.querySelectorAll('.card').forEach((c) => { c.style.transform = 'translateY(240px) rotate(0deg) scale(.85)'; });
    const t = setTimeout(() => { setLoaded(true); layout(); }, reduce ? 0 : 450);
    window.addEventListener('resize', layout);
    return () => { clearTimeout(t); window.removeEventListener('resize', layout); };
  }, []);

  const interactive = !prefersReducedMotion();
  const onEnter = () => { if (!interactive) return; state.current.spread = 1; layout(); };
  const onLeave = () => { if (!interactive) return; state.current = { spread: 0, mx: 0, my: 0 }; layout(); };
  const onMove = (e) => {
    if (!interactive) return;
    const b = fanRef.current.getBoundingClientRect();
    state.current.mx = (e.clientX - b.left) / b.width - 0.5;
    state.current.my = (e.clientY - b.top) / b.height - 0.5;
    layout();
  };

  return (
    <section className="hero">
      <div className="aurora" aria-hidden="true"><span className="a1"></span><span className="a2"></span><span className="a3"></span><span className="a4"></span></div>
      <div className="ghost-word" aria-hidden="true">RAISE UP</div>
      <div className="wrap">
        <div className="hero-top">
          <div className="float-pill fp-rating"><span>★★★★★</span><small>150+ brands</small></div>
          <div className="float-pill fp-react">
            <span className="chip">
              <em style={{ background: 'var(--lilac)' }}>TV</em><em style={{ background: 'var(--splash)' }}>OTT</em>
              <em style={{ background: 'var(--pink)' }}>OOH</em><em style={{ background: 'var(--charlotte)' }}>SEO</em>
            </span>
          </div>
          <div className="tags rv"><span>Media buying</span><span>Digital</span><span>Demand</span><span>Brand</span><span>Talent</span></div>
          <SplitText as="h1" spark text="Big-brand media. Business-first growth." />
          <p className="hero-sub rv rv-d2">Raise Up Digital plans and buys media, runs digital, builds pipeline and shapes brands for companies that want to lead their category. We also hire the senior technologists who help them scale.</p>
          <div className="hero-cta rv rv-d3">
            <Link to="/contact" className="btn btn-dark">Plan my campaign <BtnArrow /></Link>
            <Link to="/work" className="btn btn-ghost">See our work <BtnArrow /></Link>
          </div>
        </div>

        <div className={`fan ${loaded ? 'loaded' : ''}`} ref={fanRef} aria-hidden="true" onMouseEnter={onEnter} onMouseLeave={onLeave} onMouseMove={onMove}>
          <Card cls="c1" i={-2} chip="On air" name="Media Buying" small="01" photo="1593784991095-a205069470b6" />
          <Card cls="c2" i={-1} chip="Ranking" name="Digital" small="02" photo="1551288049-bebda4e38f71" />
          <Card cls="c3" i={0} chip="Pipeline live" name="Demand Gen" small="04" photo="1517245386807-bb43f82c33c4">
            <div className="stat-glass">
              <div className="big-num">3.2x</div>
              <div className="big-cap">Sales-qualified leads</div>
              <div className="bars">{[30, 45, 38, 62, 74, 100].map((h, k) => <i key={k} style={{ height: `${h}%` }}></i>)}</div>
            </div>
          </Card>
          <Card cls="c4" i={1} chip="Positioning" name="Brand" small="05" photo="1561070791-2526d30994b5" />
          <Card cls="c5" i={2} chip="Shortlist ready" name="Tech Talent" small="06" photo="1573164713988-8665fc963095" />
          <div className="follow">
            <svg viewBox="0 0 28 44"><path d="M14 40 C4 30 22 20 12 4" /><path d="M7 9 L12 3 L17 8" /></svg>
            Follow the plan
          </div>
        </div>
      </div>
    </section>
  );
}
