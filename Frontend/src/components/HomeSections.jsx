import { Link } from 'react-router-dom';
import SplitText from './SplitText.jsx';
import { BtnArrow, Icon } from './Icons.jsx';
import { Photo } from './PageBits.jsx';
import { company } from '../data/content.js';
import { getService } from '../data/services.js';

export function WhoWeAre() {
  return (
    <section className="wwa">
      <div className="wrap wwa-grid wwa-split">
        <div>
          <span className="eyebrow rv"><i></i>Who we are</span>
          <SplitText spark text="One integrated partner, headquartered in Hyderabad" className="wwa-h" />
          <p className="rv rv-d2">{company.legalName} is a Hyderabad-headquartered business services company. We support organisations across media, marketing, strategy, demand generation, talent and India operations, as one integrated partner with complementary capabilities.</p>
          <p className="rv rv-d3">Depending on the assignment, work is delivered by Raiseup personnel and approved specialist associates or service providers, coordinated by one team and reported transparently.</p>
          <Link to="/about" className="btn btn-ghost rv rv-d4">About Raiseup <BtnArrow /></Link>
        </div>
        <div className="wwa-visual rv rv-d2">
          <div className="layer b1"></div>
          <div className="layer b2"></div>
          <div className="wwa-frame zoom"><Photo id="/raiseup-images/about us page hero.webp" w={900} alt="Raiseup team working together" /></div>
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
