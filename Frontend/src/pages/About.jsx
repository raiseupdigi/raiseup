import { Link } from 'react-router-dom';
import SplitText from '../components/SplitText.jsx';
import Stats from '../components/Stats.jsx';
import Cta from '../components/Cta.jsx';
import { Aurora, Photo } from '../components/PageBits.jsx';
import { BtnArrow } from '../components/Icons.jsx';
import { about } from '../data/pages.js';
import useTitle from '../hooks/useTitle.js';

export default function About() {
  useTitle('About');
  const h = about.hero;
  return (
    <div className="tone-lilac">
      <section className="phero">
        <Aurora />
        <div className="wrap phero-grid">
          <div>
            <nav className="crumbs rv" aria-label="Breadcrumb">
              <Link to="/">Home</Link> / <b>About</b>
            </nav>
            <span className="eyebrow rv rv-d1"><i></i>{h.eyebrow}</span>
            <SplitText as="h1" spark text={h.title} />
            <p className="phero-sub rv rv-d2">{h.sub}</p>
            <div className="hero-cta rv rv-d3">
              <Link to="/contact" className="btn btn-dark">Start the conversation <BtnArrow /></Link>
              <Link to="/work" className="btn btn-ghost">See our work <BtnArrow /></Link>
            </div>
          </div>

          <div className="ph-visual rv rv-d2">
            <div className="ph-main">
              <div className="layer b1"></div>
              <div className="layer b2"></div>
              <div className="ph-frame"><Photo id={h.imgs[1]} w={1100} alt="The Raise Up Digital team at work" eager /></div>
            </div>
            <div className="glance">
              <h4>Four values we work by</h4>
              <ul>{about.values.map((v) => <li key={v.title}><i>✓</i>{v.title}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <Stats items={about.stats} />

      <section className="mv">
        <div className="wrap mv-grid">
          <div className="mv-card m rv">
            <span className="eyebrow"><i></i>Our mission</span>
            <p>{about.mission}</p>
          </div>
          <div className="mv-img zoom rv rv-d1"><Photo id={about.missionImg} w={800} alt="Team planning a campaign" /></div>
          <div className="mv-card v rv rv-d2">
            <span className="eyebrow"><i></i>Our vision</span>
            <p>{about.vision}</p>
          </div>
        </div>
      </section>

      <section className="values">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow rv"><i></i>What we stand for</span>
            <SplitText spark text="Four values we work by" />
          </div>
          <div className="val-grid">
            {about.values.map((v, i) => (
              <article key={v.title} className={`val rv rv-d${i}`}>
                <span className="v-ico">{String(i + 1).padStart(2, '0')}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="leaders">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow rv"><i></i>Leadership</span>
            <SplitText spark text="The people behind the work" />
            <p className="rv rv-d2">Decades of experience across media, digital, strategy and technology.</p>
          </div>
          <div className="lead-grid">
            {about.leaders.map((l, i) => (
              <article key={l.name} className={`lead rv rv-d${i}`}>
                <div className="lead-ph zoom">
                  <span className="chip"><span className="dot"></span>Raise Up</span>
                  <Photo id={l.img} w={600} alt={`Portrait of ${l.name}`} />
                  <h3>{l.name}</h3>
                </div>
                <div className="lead-body">
                  <b>{l.role}</b>
                  <p>{l.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="careers" id="careers">
        <div className="wrap">
          <div className="car-box rv">
            <div className="car-text">
              <span className="eyebrow"><i></i>Careers</span>
              <h2 className="serif">Do the best work of your career</h2>
              <p>We are always looking for planners, buyers, strategists, marketers and recruiters who care about results.</p>
              <div className="car-roles"><span>Planners</span><span>Buyers</span><span>Strategists</span><span>Marketers</span><span>Recruiters</span></div>
              <Link to="/contact" className="btn">See open roles <BtnArrow /></Link>
            </div>
            <div className="car-img zoom"><Photo id={about.careersImg} w={1000} alt="Colleagues working together" /></div>
          </div>
        </div>
      </section>

      <Cta title="Let's build something big together" sub="Tell us about your brand and goals." />
    </div>
  );
}
