import Cta from '../components/Cta.jsx';
import { LeaderCard, PageHero } from '../components/PageBits.jsx';
import { leaders } from '../data/content.js';
import { leadershipNote } from '../data/pages.js';
import useMeta from '../hooks/useMeta.js';

export default function Leadership() {
  useMeta('Leadership', 'Meet the leadership of Raiseup Digital Solutions: Shanthi, Anil, Suhasini and Amitabh, responsible for strategy, India operations, HR and talent, and growth.');
  return (
    <>
      <PageHero crumb="Leadership" eyebrow="Leadership" title="The people leading Raiseup." sub="Our leadership team is responsible for strategy, operations, talent and growth across every engagement." />
      <section className="leaders page">
        <div className="wrap">
          <div className="lgrid">{leaders.map((l, i) => <LeaderCard key={l.name} l={l} i={i} />)}</div>
          <div className="spec-note rv">
            <h3 className="serif">Specialist expertise</h3>
            <p>{leadershipNote}</p>
          </div>
        </div>
      </section>
      <Cta title="Speak to our team" sub="Tell us about your requirements and the right person will get in touch." label="Speak to Our Team" />
    </>
  );
}
