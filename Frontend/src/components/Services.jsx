import { Link } from 'react-router-dom';
import SplitText from './SplitText.jsx';
import { Arrow, BtnArrow, Icon, Spark } from './Icons.jsx';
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
    c.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 7}deg) translateY(-4px)`;
  };
  const onLeave = (e) => { e.currentTarget.style.transform = ''; };

  return (
    <article className={`svc ${s.tone} rv rv-d${i % 4}`} onMouseMove={onMove} onMouseLeave={onLeave}>
      <div className="svc-top"><span className="svc-num">{s.n}</span><span className="svc-ico"><Icon name={s.icon} /></span></div>
      <div className="svc-img"><img src={img(s.img, 600)} alt="" loading="lazy" decoding="async" /></div>
      <h3><Spark />{s.title}</h3>
      <p>{s.text}</p>
      <Link to={s.href} className="svc-link">Learn more <i><Arrow /></i></Link>
    </article>
  );
}

export default function Services({ eyebrow = 'What we do', title = 'Seven capabilities, one integrated partner', sub = 'Each service has its own specialists and its own page, and all of them work to the same plan, the same reporting and the same objectives.' }) {
  return (
    <section className="services" id="services">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow rv"><i></i>{eyebrow}</span>
          <SplitText spark text={title} />
          <p className="rv rv-d2">{sub}</p>
        </div>
        <div className="svc-grid four">
          {services.map((s, i) => <ServiceCard key={s.n} s={s} i={i} />)}
          <article className="svc svc-cta rv rv-d3">
            <div className="svc-cta-img"><img src={img('/raiseup-images/41920.webp')} alt="" loading="lazy" decoding="async" /></div>
            <h3>Not sure where to start?</h3>
            <p>Tell us what you are trying to achieve and we will suggest the right combination of services.</p>
            <Link to="/contact" className="btn">Speak to Our Team <BtnArrow /></Link>
          </article>
        </div>
      </div>
    </section>
  );
}
