import { useState } from 'react';
import { Link } from 'react-router-dom';
import SplitText from './SplitText.jsx';
import { BtnArrow } from './Icons.jsx';

export default function Faq({ title, faqs, eyebrow = 'FAQ' }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="faq" id="faq">
      <div className="wrap faq-grid">
        <div className="faq-side">
          <div className="sec-head">
            <span className="eyebrow rv"><i></i>{eyebrow}</span>
            <SplitText text={title} />
          </div>
          <div className="faq-card rv rv-d2">
            <p>Have a question we have not answered?</p>
            <Link to="/contact" className="btn btn-dark">Speak to Our Team <BtnArrow /></Link>
          </div>
        </div>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <div key={f.q} className={`qa rv rv-d${i % 5} ${open === i ? 'open' : ''}`}>
              <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                <h3>{f.q}</h3><span className="pm"></span>
              </button>
              <div className="qa-body"><div><p>{f.a}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
