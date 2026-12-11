import { useState } from 'react';
import { Link } from 'react-router-dom';
import SplitText from '../components/SplitText.jsx';
import CountUp from '../components/CountUp.jsx';
import Clients from '../components/Clients.jsx';
import Cta from '../components/Cta.jsx';
import { Aurora, Photo } from '../components/PageBits.jsx';
import { Arrow } from '../components/Icons.jsx';
import { cases, workFilters, awards } from '../data/pages.js';
import useTitle from '../hooks/useTitle.js';

export default function Work() {
  useTitle('Our work');
  const [filter, setFilter] = useState(workFilters[0]);
  const shown = filter === workFilters[0] ? cases : cases.filter((c) => c.filter === filter);

  return (
    <>
      <section className="whero">
        <Aurora />
        <div className="wrap">
          <span className="eyebrow rv" style={{ justifyContent: 'center' }}><i></i>Our work</span>
          <SplitText as="h1" spark text="Work that moved the numbers." />
          <p className="hero-sub rv rv-d2">A look at how we have helped brands reach more people, win more pipeline and hire the leaders they needed.</p>
        </div>
      </section>

      <section style={{ padding: '30px 0 70px' }}>
        <div className="wrap">
          <div className="filters rv" role="tablist" aria-label="Filter case studies">
            {workFilters.map((f) => (
              <button key={f} role="tab" aria-selected={filter === f} className={filter === f ? 'on' : ''} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
          <div className="wgrid" key={filter}>
            {shown.map((c, i) => (
              <article key={c.title} className={`wcase tone-${c.tone}`} style={{ animationDelay: `${i * 0.08}s` }}>
                <div className="wcase-img zoom">
                  <span className="chip">{c.tag}</span>
                  <Photo id={c.img} w={900} alt={c.title} />
                  <span className="metric-badge"><CountUp end={c.metric.end} decimals={c.metric.decimals || 0} suffix={c.metric.suffix || ''} /></span>
                </div>
                <div className="wcase-body">
                  <span className="cap">{c.cap}</span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                  <Link to={`/services/${c.service}`} className="read">Read the case study <i><Arrow /></i></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Clients eyebrow="Clients" title="Brands we have worked with" />

      <section className="awards">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow rv"><i></i>Recognition</span>
            <SplitText spark text="Awards and recognition" />
          </div>
          <div className="award-list">
            {awards.map((a, i) => (
              <div key={a.title} className={`award rv rv-d${i}`}>
                <span className="yr">{a.year}</span>
                <h3>{a.title}</h3>
                <span>{a.by}</span>
                <span className="aw-ico"><Arrow size={14} /></span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Cta title="Want results like these?" sub="Let's talk about what growth looks like for your brand." />
    </>
  );
}
