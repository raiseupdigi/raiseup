import { Link } from 'react-router-dom';
import SplitText from './SplitText.jsx';
import { BtnArrow } from './Icons.jsx';

export default function Cta({ title, sub, label = 'Discuss Your Requirements', to = '/contact', ghost = 'RAISEUP' }) {
  return (
    <section className="cta" id="contact">
      <div className="wrap">
        <div className="cta-box rv">
          <div className="aurora" aria-hidden="true"><span className="a1"></span><span className="a2"></span><span className="a3"></span><span className="a4"></span></div>
          <div className="ghost-word" aria-hidden="true">{ghost}</div>
          <SplitText text={title} />
          <p className="rv rv-d2">{sub}</p>
          <Link to={to} className="btn btn-dark rv rv-d3">{label} <BtnArrow /></Link>
        </div>
      </div>
    </section>
  );
}
