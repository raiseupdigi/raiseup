import { Link, useParams } from 'react-router-dom';
import SplitText from '../components/SplitText.jsx';
import Process from '../components/Process.jsx';
import Faq from '../components/Faq.jsx';
import Cta from '../components/Cta.jsx';
import { Aurora, Photo } from '../components/PageBits.jsx';
import { BtnArrow, Icon } from '../components/Icons.jsx';
import { getService } from '../data/services.js';
import useMeta from '../hooks/useMeta.js';
import NotFound from './NotFound.jsx';

function ServiceHero({ s }) {
  return (
    <section className="phero">
      <Aurora />
      <div className="wrap phero-grid">
        <div>
          <nav className="crumbs rv" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / {s.path ? <b>{s.navName}</b> : <><Link to="/services">Our Services</Link> / <b>{s.name}</b></>}
          </nav>
          <span className="eyebrow rv rv-d1"><i></i>{s.eyebrow}</span>
          <SplitText as="h1" spark text={s.title} />
          <p className="phero-sub rv rv-d2">{s.sub}</p>
          <div className="hero-cta rv rv-d3">
            <Link to="/contact" className="btn btn-dark">Discuss Your Requirements <BtnArrow /></Link>
            <Link to="/services" className="btn btn-ghost">All Services <BtnArrow /></Link>
          </div>
        </div>
        <div className="ph-visual rv rv-d2">
          <div className="ph-main">
            <div className="layer b1"></div>
            <div className="layer b2"></div>
            <div className="ph-frame"><Photo id={s.heroImg} w={1100} alt="" eager /></div>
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
  const n = s.included.items.length;
  return (
    <section className="inc">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow rv"><i></i>What's included</span>
          <SplitText spark text={s.included.title} />
          <p className="rv rv-d2">{s.included.sub}</p>
        </div>
        <div className={`inc-grid n${n}`}>
          {s.included.items.map((it, i) => (
            <article key={it.title} className={`inc-card rv rv-d${i % 3} ${it.img ? '' : styles[i]}`}>
              <span className="blob"></span>
              {it.img ? (
                <div className="inc-img zoom">
                  <span className="chip">{String(i + 1).padStart(2, '0')}</span>
                  <Photo id={it.img} w={700} alt="" />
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

/** Bengaluru support, with the wording safeguard from the change plan. */
function Bengaluru({ s }) {
  const b = s.bengaluru;
  return (
    <section className="metrics">
      <div className="wrap">
        <div className="metrics-box blr">
          <div className="ghost-word" aria-hidden="true">BENGALURU</div>
          <div className="sec-head" style={{ marginBottom: 34 }}>
            <span className="eyebrow rv"><i></i>Capability under India market entry</span>
            <SplitText spark text={b.title} />
            <p className="rv rv-d2">{b.sub}</p>
          </div>
          <div className="cloud">
            {b.items.map((m, i) => (
              <span key={m} className="cpill rv" style={{ '--rot': '0deg', transitionDelay: `${i * 0.07}s` }}>
                <i>{String(i + 1).padStart(2, '0')}</i>{m}
              </span>
            ))}
          </div>
          <p className="blr-note rv">{b.note}</p>
        </div>
      </div>
    </section>
  );
}

/** How engagements are delivered: personnel, authorisation, no guarantees. */
function DeliveryModel({ s }) {
  const items = [
    { icon: 'person', title: 'Who delivers', text: 'Raiseup personnel and approved specialist associates or service providers, depending on the assignment.' },
    { icon: 'check', title: 'Written authorisation', text: "We do not sign contracts, approve spend or incur expenses on a client's behalf without written authorisation." },
    { icon: 'trend', title: 'Honest reporting', text: 'We agree measures at the start and report transparently. We do not guarantee specific outcomes.' },
  ];
  return (
    <section className="dmodel">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow rv"><i></i>Delivery model</span>
          <SplitText spark text="How we work with you" />
        </div>
        <div className="dm-grid">
          {items.map((it, i) => (
            <div key={it.title} className={`dm rv rv-d${i}`}>
              <span className="dm-ico"><Icon name={it.icon} /></span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </div>
          ))}
        </div>
        {s.advice && <p className="advice rv">{s.advice}</p>}
      </div>
    </section>
  );
}

export default function ServicePage({ slug: fixedSlug }) {
  const params = useParams();
  const s = getService(fixedSlug || params.slug);
  useMeta(s ? (s.navName || s.name) : 'Page not found', s ? s.meta : 'This page does not exist.');
  if (!s) return <NotFound />;

  return (
    <div className={`tone-${s.tone}`}>
      <ServiceHero s={s} />
      <Included s={s} />
      {s.metrics && <Metrics s={s} />}
      {s.bengaluru && <Bengaluru s={s} />}
      <Process title={s.stepsTitle} steps={s.steps} />
      <DeliveryModel s={s} />
      <Faq title={s.faqTitle} faqs={s.faqs} />
      <Cta title={s.final.title} sub={s.final.sub} ghost={s.ghost} />
    </div>
  );
}
