import { Link } from 'react-router-dom';
import SplitText from './SplitText.jsx';
import CountUp from './CountUp.jsx';
import { Arrow, BtnArrow } from './Icons.jsx';
import { img } from '../data/services.js';

const Go = () => <Link to="/work" className="case-go" aria-label="Read the case study"><Arrow size={14} /></Link>;

const ripples = [[18, 62], [38, 38], [56, 58], [74, 30], [86, 66], [28, 22]];

function SmallCase({ tone, tag, end, cap, title, bars, delay, photo }) {
  return (
    <article className={`case ${tone} rv rv-d${delay}`}>
      <div className="case-meta"><span className="case-tag">{tag}</span><Go /></div>
      <div className="case-strip"><img src={img(photo, 800)} alt="" loading="lazy" /></div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
        <div>
          <div className="case-metric"><CountUp end={end} decimals={1} suffix="x" /></div>
          <div className="case-cap">{cap}</div>
        </div>
        <div className="mini-bars">{bars.map((h, k) => <i key={k} style={{ height: `${h}%` }}></i>)}</div>
      </div>
      <h3>{title}</h3>
    </article>
  );
}

export default function Work() {
  return (
    <section className="work" id="work">
      <div className="wrap">
        <div className="work-head">
          <div className="sec-head">
            <span className="eyebrow rv"><i></i>Selected work</span>
            <SplitText text="Proof, not promises" />
          </div>
          <Link to="/work" className="btn btn-dark rv">View all work <BtnArrow /></Link>
        </div>

        <div className="work-grid">
          <div className="stack rv">
            <div className="layer l1"></div>
            <div className="layer l2"></div>
            <article className="case">
              <div className="case-meta"><span className="case-tag">FMCG · Media buying</span><span className="chip"><span className="dot"></span>Festive launch</span></div>
              <div>
                <div className="case-metric"><CountUp end={42} suffix="%" /></div>
                <div className="case-cap">Lift in reach across 6 southern states</div>
              </div>
              <div className="reach-map" aria-hidden="true">
                <img className="rm-photo" src={img('1593359677879-a4bb92f829d1', 900)} alt="" loading="lazy" />
                <svg viewBox="0 0 400 200" preserveAspectRatio="none">
                  <path d="M0 150 C80 140 120 90 200 100 S320 40 400 30" stroke="rgba(15,15,15,.15)" strokeWidth="2" fill="none" strokeDasharray="6 8" />
                </svg>
                {ripples.map(([l, t], k) => <span key={k} className="ripple" style={{ left: `${l}%`, top: `${t}%` }}></span>)}
              </div>
              <div className="case-meta"><h3 style={{ margin: 0 }}>Northwind Foods: a festive launch on TV, radio and OTT</h3><Go /></div>
            </article>
          </div>

          <SmallCase tone="t-charlotte" tag="SaaS · Demand generation" end={3.2} cap="Growth in sales-qualified leads"
            title="Zentrix Labs: an ABM engine for enterprise IT buyers" bars={[30, 42, 55, 70, 100]} delay={1} photo="1488590528505-98d2b5aba04b" />
          <SmallCase tone="t-ink" tag="Telecom · Digital marketing" end={3.4} cap="Growth in organic and AI search traffic"
            title="Orbitel Telecom: winning search for every plan and city" bars={[22, 36, 50, 76, 100]} delay={2} photo="1516321318423-f06f85e504b3" />
        </div>
      </div>
    </section>
  );
}
