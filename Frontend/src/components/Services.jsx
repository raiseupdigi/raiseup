import { Link } from 'react-router-dom';
import SplitText from './SplitText.jsx';
import { Arrow, Icon, Spark } from './Icons.jsx';
import { services } from '../data/content.js';
import { img } from '../data/services.js';
import { prefersReducedMotion } from '../hooks/useReveal.js';

function ServiceCard({ s, i }) {
  const canTilt = () => !prefersReducedMotion() && window.matchMedia('(hover:hover)').matches;
  const onMove = (e) => {
    if (!canTilt()) return;
    const c = e.currentTarget;
    const b = c.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width;
    const y = (e.clientY - b.top) / b.height;
    c.style.setProperty('--mx', `${x * 100}%`);
    c.style.setProperty('--my', `${y * 100}%`);
    c.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 8}deg) translateY(-4px)`;
  };
  const onLeave = (e) => { e.currentTarget.style.transform = ''; };

  return (
    <article className={`svc ${s.tone} rv rv-d${i % 3}`} onMouseMove={onMove} onMouseLeave={onLeave}>
      <div className="svc-top"><span className="svc-num">{s.n}</span><span className="svc-ico"><Icon name={s.icon} /></span></div>
      <div className="svc-img"><img src={img(s.img, 700)} alt={s.title} loading="lazy" decoding="async" /></div>
      <h3><Spark />{s.title}</h3>
      <p>{s.text}</p>
      <Link to={s.href} className="svc-link">{s.link} <i><Arrow /></i></Link>
    </article>
  );
}

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow rv"><i></i>What we do</span>
          <SplitText spark text="Six ways we raise your business" />
          <p className="rv rv-d2">One partner from strategy to spend. Every service plugs into the same plan, the same data and the same growth targets.</p>
        </div>
        <div className="svc-grid">
          {services.map((s, i) => <ServiceCard key={s.n} s={s} i={i} />)}
        </div>
      </div>
    </section>
  );
}
