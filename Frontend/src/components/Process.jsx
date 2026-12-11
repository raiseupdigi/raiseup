import { useEffect, useRef, useState } from 'react';
import SplitText from './SplitText.jsx';

export default function Process({ eyebrow = 'How it works', title, steps }) {
  const ref = useRef(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return;
      const b = ref.current.getBoundingClientRect();
      const h = window.innerHeight;
      setP(Math.min(Math.max((h * 0.8 - b.top) / (b.height + h * 0.3), 0), 1));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="process">
      <div className="wrap">
        <div className="process-box">
          <div className="sec-head">
            <span className="eyebrow rv"><i></i>{eyebrow}</span>
            <SplitText spark text={title} />
          </div>
          <div className="steps" ref={ref} style={{ '--cols': steps.length }}>
            <div className="track"><i style={{ '--p': p }}></i></div>
            {steps.map((s, i) => (
              <div key={s.title} className={`step rv rv-d${i} ${p >= i / steps.length + 0.02 ? 'on' : ''}`}>
                <div className="step-n">{String(i + 1).padStart(2, '0')}</div>
                <div className="step-card"><h3>{s.title}</h3><p>{s.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
