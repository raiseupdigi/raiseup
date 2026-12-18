import { Link } from 'react-router-dom';
import SplitText from './SplitText.jsx';
import { BtnArrow } from './Icons.jsx';
import { sectors, sectorImgs } from '../data/content.js';
import { img } from '../data/services.js';

const Row = ({ items, cls }) => {
  const loop = [...items, ...items];
  return (
    <div className={`ind-row ${cls}`}>
      {loop.map((it, k) => (
        <span className="ind" key={k} aria-hidden={k >= items.length || undefined}>
          <i><img src={img(sectorImgs[it], 120)} alt="" loading="lazy" /></i>{it}
        </span>
      ))}
    </div>
  );
};

export default function Industries({ eyebrow = 'Selected experience', title = 'Sectors we support', sub = 'Detailed case studies are published only with client permission and evidence for every result.', link = true }) {
  const shifted = [...sectors.slice(4), ...sectors.slice(0, 4)];
  return (
    <section className="industries">
      <div className="ghost-word" aria-hidden="true">SECTORS</div>
      <div className="wrap">
        <div className="sec-head" style={{ marginBottom: 40 }}>
          <span className="eyebrow rv"><i></i>{eyebrow}</span>
          <SplitText spark text={title} />
          {sub && <p className="rv rv-d2">{sub}</p>}
        </div>
      </div>
      <Row items={sectors} cls="r1" />
      <Row items={shifted} cls="r2" />
      {link && (
        <div className="wrap" style={{ textAlign: 'center', marginTop: 36 }}>
          <Link to="/experience" className="btn btn-ghost rv">View Our Experience <BtnArrow /></Link>
        </div>
      )}
    </section>
  );
}
