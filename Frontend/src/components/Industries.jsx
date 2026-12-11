import SplitText from './SplitText.jsx';
import { industries, industryImgs } from '../data/content.js';
import { img } from '../data/services.js';

const Row = ({ items, cls }) => {
  const loop = [...items, ...items];
  return (
    <div className={`ind-row ${cls}`}>
      {loop.map((it, k) => (
        <span className="ind" key={k} aria-hidden={k >= items.length || undefined}>
          <i><img src={img(industryImgs[it], 120)} alt="" loading="lazy" /></i>{it}
        </span>
      ))}
    </div>
  );
};

export default function Industries() {
  const shifted = [...industries.slice(4), ...industries.slice(0, 4)];
  return (
    <section className="industries">
      <div className="ghost-word" aria-hidden="true">SECTORS</div>
      <div className="wrap">
        <div className="sec-head" style={{ marginBottom: 40 }}>
          <span className="eyebrow rv"><i></i>Industries we serve</span>
          <SplitText spark text="Built for every category" />
        </div>
      </div>
      <Row items={industries} cls="r1" />
      <Row items={shifted} cls="r2" />
    </section>
  );
}
