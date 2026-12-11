import { Link } from 'react-router-dom';
import SplitText from './SplitText.jsx';
import { BtnArrow } from './Icons.jsx';
import { contact } from '../data/content.js';
import { img } from '../data/services.js';

export default function Cta({ title, sub, label = 'Start the conversation', to = '/contact', ghost = 'GROW', avatars }) {
  return (
    <section className="cta" id="contact">
      <div className="wrap">
        <div className="cta-box rv">
          <div className="aurora" aria-hidden="true"><span className="a1"></span><span className="a2"></span><span className="a3"></span><span className="a4"></span></div>
          <div className="ghost-word" aria-hidden="true">{ghost}</div>
          <div className="float-pill fp-follow">Let's grow</div>
          <div className="float-pill fp-react">
            <span className="chip">
              <em style={{ background: 'var(--lilac)' }}>↑</em><em style={{ background: 'var(--splash)' }}>₹</em>
              <em style={{ background: 'var(--pink)' }}>♥</em>Reach +42%
            </span>
          </div>
          <div className="float-pill fp-mail"><span className="chip"><span className="dot"></span>{contact.email}</span></div>
          <div className="float-pill fp-plan"><span className="chip">Discovery call booked ✓</span></div>
          {avatars && avatars.map((a, i) => (
            <div key={a} className={`float-pill fp-av av${i + 1}`}><img src={img(a, 200)} alt="" loading="lazy" /></div>
          ))}
          <SplitText text={title} />
          <p className="rv rv-d2">{sub}</p>
          <Link to={to} className="btn btn-dark rv rv-d3">{label} <BtnArrow /></Link>
        </div>
      </div>
    </section>
  );
}
