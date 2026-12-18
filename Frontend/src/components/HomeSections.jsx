import { Link } from 'react-router-dom';
import SplitText from './SplitText.jsx';
import { BtnArrow, Icon } from './Icons.jsx';
import { LeaderCard, Photo } from './PageBits.jsx';
import { company, leaders } from '../data/content.js';
import { getService } from '../data/services.js';

export function WhoWeAre() {
  return (
    <section className="wwa">
      <div className="wrap wwa-grid">
        <div>
          <span className="eyebrow rv"><i></i>Who we are</span>
          <SplitText spark text="One integrated partner, headquartered in Hyderabad" className="wwa-h" />
          <p className="rv rv-d2">{company.legalName} is a Hyderabad-headquartered business services company. We support organisations across media, marketing, strategy, demand generation, talent and India operations, as one integrated partner with complementary capabilities.</p>
          <p className="rv rv-d3">Depending on the assignment, work is delivered by Raiseup personnel and approved specialist associates or service providers, coordinated by one team and reported transparently.</p>
          <Link to="/about" className="btn btn-ghost rv rv-d4">About Raiseup <BtnArrow /></Link>
        </div>
        <div className="facts rv rv-d2">
          <dl>
            <div><dt>Registered name</dt><dd>{company.legalName}</dd></div>
            <div><dt>Headquarters</dt><dd>Hyderabad, Telangana, India</dd></div>
            <div><dt>Capabilities</dt><dd>Seven service pillars, one partner</dd></div>
            <div><dt>Delivery</dt><dd>Raiseup personnel and approved specialist associates</dd></div>
          </dl>
          <div className="motto-row">{company.motto.map((m) => <span key={m}>{m}</span>)}</div>
        </div>
      </div>
    </section>
  );
}

export function IndiaTeaser() {
  const s = getService('india-market-entry');
  return (
    <section className="india">
      <div className="wrap">
        <div className="india-box">
          <div className="india-text">
            <span className="eyebrow rv"><i></i>India market entry & operations</span>
            <SplitText spark text="Coordinated support for doing business in India" />
            <p className="rv rv-d2">{s.sub}</p>
            <ul className="ticks rv rv-d3">
              {s.included.items.map((it) => <li key={it.title}><i><Icon name="check" /></i>{it.text}</li>)}
            </ul>
            <p className="india-note rv rv-d3"><b>Bengaluru:</b> {s.bengaluru.sub}</p>
            <Link to="/india-operations" className="btn btn-light rv rv-d4">Explore India Operations <BtnArrow /></Link>
          </div>
          <div className="india-img zoom rv rv-d2"><Photo id={s.heroImg} w={900} alt="India Gate, New Delhi" /></div>
        </div>
      </div>
    </section>
  );
}

export function LeadershipTeaser() {
  return (
    <section className="leaders">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow rv"><i></i>Leadership</span>
          <SplitText spark text="The people leading Raiseup" />
          <p className="rv rv-d2">Four leaders responsible for strategy, operations, talent and growth.</p>
        </div>
        <div className="lgrid">{leaders.map((l, i) => <LeaderCard key={l.name} l={l} i={i} />)}</div>
        <div style={{ textAlign: 'center', marginTop: 36 }}>
          <Link to="/leadership" className="btn btn-ghost rv">Meet the Leadership <BtnArrow /></Link>
        </div>
      </div>
    </section>
  );
}
