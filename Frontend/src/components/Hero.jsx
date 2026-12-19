import { Link } from 'react-router-dom';
import SplitText from './SplitText.jsx';
import { BtnArrow } from './Icons.jsx';
import { company } from '../data/content.js';

export default function Hero() {
  return (
    <section className="hero">
      <div className="aurora" aria-hidden="true"><span className="a1"></span><span className="a2"></span><span className="a3"></span><span className="a4"></span></div>
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid"></div>
        <svg className="hero-rings" viewBox="0 0 1200 620" fill="none">
          <circle cx="600" cy="310" r="240" stroke="currentColor" strokeOpacity=".06" strokeDasharray="4 8" />
          <circle cx="600" cy="310" r="390" stroke="currentColor" strokeOpacity=".05" />
          <circle cx="600" cy="310" r="540" stroke="currentColor" strokeOpacity=".04" strokeDasharray="2 10" />
          <circle cx="215" cy="240" r="5" fill="#C40F12" fillOpacity=".45" />
          <circle cx="985" cy="360" r="5" fill="#FCA604" fillOpacity=".55" />
          <circle cx="340" cy="495" r="4" fill="#6F5CE6" fillOpacity=".45" />
          <circle cx="870" cy="145" r="4" fill="#2BA6B5" fillOpacity=".45" />
        </svg>
      </div>
      <div className="wrap">
        <div className="hero-top">
          <div className="tags rv"><span>Media</span><span>Marketing</span><span>Strategy</span><span>Demand</span><span>Brand</span><span>Talent</span><span>India Operations</span></div>
          <SplitText as="h1" spark text={"Your Strategic Business &\nOperations Partner in India"} />
          <p className="hero-sub rv rv-d2">Raiseup Digital Solutions supports organisations looking to strengthen their market presence, generate demand, access specialist talent and coordinate business activities in India. Our capabilities span media, digital marketing, business strategy, brand consulting, recruitment and operational support.</p>
          <div className="hero-cta rv rv-d3">
            <Link to="/contact" className="btn btn-dark">Discuss Your Requirements <BtnArrow /></Link>
            <Link to="/services" className="btn btn-ghost">Explore Our Services <BtnArrow /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
