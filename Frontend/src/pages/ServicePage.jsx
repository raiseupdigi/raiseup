import { Link, useParams } from 'react-router-dom';
import SplitText from '../components/SplitText.jsx';
import CountUp from '../components/CountUp.jsx';
import Process from '../components/Process.jsx';
import Faq from '../components/Faq.jsx';
import Cta from '../components/Cta.jsx';
import { Aurora, Photo } from '../components/PageBits.jsx';
import { Arrow, BtnArrow } from '../components/Icons.jsx';
import { getService } from '../data/services.js';
import useTitle from '../hooks/useTitle.js';
import NotFound from './NotFound.jsx';

function ServiceHero({ s }) {
  return (
    <section className="phero">
      <Aurora />
      <div className="wrap phero-grid">
        <div>
          <nav className="crumbs rv" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / <span>Services</span> / <b>{s.name}</b>
          </nav>
          <span className="eyebrow rv rv-d1"><i></i>{s.eyebrow}</span>
          <SplitText as="h1" spark text={s.title} />
          <p className="phero-sub rv rv-d2">{s.sub}</p>
          <div className="hero-cta rv rv-d3">
            <Link to="/contact" className="btn btn-dark">{s.cta} <BtnArrow /></Link>
            <Link to="/work" className="btn btn-ghost">See related work <BtnArrow /></Link>
          </div>
        </div>

        <div className="ph-visual rv rv-d2">
          <div className="ph-main">
            <div className="layer b1"></div>
            <div className="layer b2"></div>
            <div className="ph-frame"><Photo id={s.heroImg} w={1100} alt={`${s.name} at Raise Up Digital`} eager /></div>
          </div>
          <div className="glance">
            <h4>At a glance</h4>
            <ul>{s.glance.map((g) => <li key={g}><i>✓</i>{g}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Included({ s }) {
  const styles = ['', 'soft', '', 'soft', 'ink', ''];
  return (
    <section className="inc">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow rv"><i></i>What's included</span>
          <SplitText spark text={s.included.title} />
          <p className="rv rv-d2">{s.included.sub}</p>
        </div>
        <div className="inc-grid">
          {s.included.items.map((it, i) => (
            <article key={it.title} className={`inc-card rv rv-d${i % 3} ${it.img ? '' : styles[i]}`}>
              <span className="blob"></span>
              {it.img ? (
                <div className="inc-img zoom">
                  <span className="chip">{String(i + 1).padStart(2, '0')}</span>
                  <Photo id={it.img} w={700} alt={it.title} />
                </div>
              ) : (
                <div className="inc-num">{String(i + 1).padStart(2, '0')}</div>
              )}
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Metrics({ s }) {
  const rots = [-4, 3, -2, 5, -3, 2, -5, 4];
  return (
    <section className="metrics">
      <div className="wrap">
        <div className="metrics-box">
          <div className="ghost-word" aria-hidden="true">{s.ghost}</div>
          <div className="sec-head" style={{ marginBottom: 40 }}>
            <span className="eyebrow rv"><i></i>{s.metrics.eyebrow}</span>
            <SplitText spark text={s.metrics.title} />
            <p className="rv rv-d2">{s.metrics.sub}</p>
          </div>
          <div className="cloud">
            {s.metrics.items.map((m, i) => (
              <span key={m} className="cpill rv" style={{ '--rot': `${rots[i % rots.length]}deg`, transitionDelay: `${i * 0.08}s` }}>
                <i>{String(i + 1).padStart(2, '0')}</i>{m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CaseStudy({ s }) {
  const c = s.caseStudy;
  return (
    <section className="cs">
      <div className="wrap cs-grid">
        <div className="cs-media rv">
          <div className="layer l1"></div>
          <div className="layer l2"></div>
          <div className="ph-frame zoom"><Photo id={c.img} w={1000} alt={c.title} /></div>
          <div className="cs-badge">
            <strong><CountUp end={c.metric.end} decimals={c.metric.decimals || 0} suffix={c.metric.suffix || ''} /></strong>
            <span>{c.cap}</span>
          </div>
        </div>
        <div className="cs-quote">
          <span className="eyebrow rv"><i></i>Case study</span>
          <h3 className="rv rv-d1">{c.title}</h3>
          <div className="q-mark rv rv-d1" aria-hidden="true">“</div>
          <blockquote className="rv rv-d2">{c.quote}</blockquote>
          <div className="person rv rv-d3">
            <span className="av">{c.initials}</span>
            <div><b>{c.person}</b><span>{c.role}</span></div>
          </div>
          <Link to="/work" className="read rv rv-d4">Read the case study <i><Arrow /></i></Link>
        </div>
      </div>
    </section>
  );
}

export default function ServicePage() {
  const { slug } = useParams();
  const s = getService(slug);
  useTitle(s ? s.name : 'Page not found');
  if (!s) return <NotFound />;

  return (
    <div className={`tone-${s.tone}`}>
      <ServiceHero s={s} />
      <Included s={s} />
      <Metrics s={s} />
      <Process title={s.stepsTitle} steps={s.steps} />
      <CaseStudy s={s} />
      <Faq title={s.faqTitle} faqs={s.faqs} />
      <Cta title={s.final.title} sub={s.final.sub} label={s.cta} ghost={s.ghost} />
    </div>
  );
}
