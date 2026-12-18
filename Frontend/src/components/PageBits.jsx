import { img } from '../data/services.js';
import SplitText from './SplitText.jsx';
import { Link } from 'react-router-dom';

export const Aurora = () => (
  <div className="aurora" aria-hidden="true"><span className="a1"></span><span className="a2"></span><span className="a3"></span><span className="a4"></span></div>
);

/** Unsplash photo with lazy loading. */
export const Photo = ({ id, w = 1200, alt = '', className = 'img-cover', eager = false }) => (
  <img className={className} src={img(id, w)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
);

/** Centred page banner used by overview pages. */
export const PageHero = ({ eyebrow, title, sub, crumb }) => (
  <section className="whero">
    <Aurora />
    <div className="wrap">
      {crumb && <nav className="crumbs rv" aria-label="Breadcrumb" style={{ marginBottom: 18 }}><Link to="/">Home</Link> / <b>{crumb}</b></nav>}
      <span className="eyebrow rv" style={{ justifyContent: 'center' }}><i></i>{eyebrow}</span>
      <SplitText as="h1" spark text={title} />
      {sub && <p className="hero-sub rv rv-d2">{sub}</p>}
    </div>
  </section>
);

/** Leadership profile card: monogram until approved photographs are supplied. */
export const LeaderCard = ({ l, i }) => (
  <article className={`lcard tone-${l.tone} rv rv-d${i % 4}`}>
    <div className="lc-mono" aria-hidden="true"><span>{l.name[0]}</span></div>
    <h3>{l.name}</h3>
    <b>{l.role}</b>
    <p>{l.focus}</p>
  </article>
);
