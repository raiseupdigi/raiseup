import { Link } from 'react-router-dom';
import SplitText from '../components/SplitText.jsx';
import Industries from '../components/Industries.jsx';
import Cta from '../components/Cta.jsx';
import { Aurora, Photo } from '../components/PageBits.jsx';
import { BtnArrow, Icon } from '../components/Icons.jsx';
import { about } from '../data/pages.js';
import { company, contact } from '../data/content.js';
import useMeta from '../hooks/useMeta.js';

export default function About() {
  useMeta('About Raiseup', 'Raiseup Digital Solutions Private Limited is a Hyderabad-headquartered business services company: our background, approach, operating model, sectors and corporate information.');
  const h = about.hero;
  return (
    <div className="tone-lilac">
      <section className="phero">
        <Aurora />
        <div className="wrap phero-grid">
          <div>
            <nav className="crumbs rv" aria-label="Breadcrumb"><Link to="/">Home</Link> / <b>About Raiseup</b></nav>
            <span className="eyebrow rv rv-d1"><i></i>{h.eyebrow}</span>
            <SplitText as="h1" spark text={h.title} />
            <p className="phero-sub rv rv-d2">{h.sub}</p>
            <div className="hero-cta rv rv-d3">
              <Link to="/contact" className="btn btn-dark">Speak to Our Team <BtnArrow /></Link>
              <Link to="/leadership" className="btn btn-ghost">Our Leadership <BtnArrow /></Link>
            </div>
          </div>
          <div className="ph-visual rv rv-d2">
            <div className="ph-main">
              <div className="layer b1"></div>
              <div className="layer b2"></div>
              <div className="ph-frame"><Photo id={h.img} w={1100} eager /></div>
            </div>
            <div className="glance">
              <h4>Our approach</h4>
              <ul>{company.motto.map((m) => <li key={m}><i>✓</i>{m}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mv">
        <div className="wrap mv-grid">
          <div className="mv-card m rv">
            <span className="eyebrow"><i></i>Our mission</span>
            <p>{about.mission}</p>
          </div>
          <div className="mv-card w rv rv-d1">
            <span className="eyebrow"><i></i>Who we are</span>
            {about.intro.map((p) => <span key={p} className="mv-txt">{p}</span>)}
          </div>
          <div className="mv-card v rv rv-d2">
            <span className="eyebrow"><i></i>Our vision</span>
            <p>{about.vision}</p>
          </div>
        </div>
      </section>

      <section className="approach">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow rv"><i></i>Our approach</span>
            <SplitText spark text="Observe. Understand. Execute. Improve. Repeat." />
          </div>
          <div className="ap-grid">
            {about.approach.map((a, i) => (
              <div key={a.word} className={`ap rv rv-d${i}`}>
                <span className="ap-n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{a.word}</h3>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="values">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow rv"><i></i>What we stand for</span>
            <SplitText spark text="Four principles we work by" />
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

      <section className="dmodel">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow rv"><i></i>Operating model</span>
            <SplitText spark text="How engagements are run" />
          </div>
          <div className="dm-grid four">
            {about.model.map((m, i) => (
              <div key={m.title} className={`dm rv rv-d${i}`}>
                <span className="dm-ico"><Icon name="check" /></span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Industries eyebrow="Sectors" title="Sectors we support" sub="" link={false} />

      <section className="corp">
        <div className="wrap">
          <div className="corp-box rv">
            <div>
              <span className="eyebrow"><i></i>Corporate information</span>
              <h2 className="serif">{company.legalName}</h2>
            </div>
            <dl>
              <div><dt>Headquarters</dt><dd>{contact.address}</dd></div>
              <div><dt>Contact</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
              <div><dt>Leadership</dt><dd><Link to="/leadership">Meet our leadership team →</Link></dd></div>
            </dl>
          </div>
        </div>
      </section>

      <Cta title="Let's discuss what you are planning" sub="Tell us about your organisation and objectives." label="Speak to Our Team" />
    </div>
  );
}
