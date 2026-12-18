import SplitText from '../components/SplitText.jsx';
import Industries from '../components/Industries.jsx';
import Cta from '../components/Cta.jsx';
import { PageHero } from '../components/PageBits.jsx';
import { Icon } from '../components/Icons.jsx';
import { experience } from '../data/pages.js';
import useMeta from '../hooks/useMeta.js';

export default function Experience() {
  useMeta('Our Experience', 'Selected projects, sectors and case studies from Raiseup Digital Solutions, published with client permission and substantiated outcomes.');
  return (
    <>
      <PageHero crumb="Our Experience" eyebrow="Our experience" title="Selected experience, shared responsibly." sub="Selected projects, sectors and case studies. We publish client work only with written permission and evidence for every result." />
      <Industries eyebrow="Sectors" title="Sectors we support" sub="" link={false} />
      <section className="dmodel">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow rv"><i></i>How we share our work</span>
            <SplitText spark text="Case studies you can trust" />
            <p className="rv rv-d2">Approved case studies will appear here as client permissions are confirmed.</p>
          </div>
          <div className="dm-grid">
            {experience.principles.map((p, i) => (
              <div key={p.title} className={`dm rv rv-d${i}`}>
                <span className="dm-ico"><Icon name="check" /></span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Cta title="Discuss your requirements" sub="Speak to our team about relevant experience for your sector and objectives." />
    </>
  );
}
