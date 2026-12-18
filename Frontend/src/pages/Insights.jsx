import Cta from '../components/Cta.jsx';
import { PageHero } from '../components/PageBits.jsx';
import { insightTopics } from '../data/pages.js';
import useMeta from '../hooks/useMeta.js';

export default function Insights() {
  useMeta('Insights', 'Articles and perspectives from Raiseup on business, media, marketing, talent and India operations.');
  return (
    <>
      <PageHero crumb="Insights" eyebrow="Insights" title="Perspectives on business in India." sub="Articles and perspectives on business, media, marketing, talent and India operations." />
      <section className="topics">
        <div className="wrap tp-grid">
          {insightTopics.map((t, i) => (
            <article key={t.title} className={`topic tone-${t.tone} rv rv-d${i % 3}`}>
              <span className="tp-tag">Coming soon</span>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </article>
          ))}
        </div>
      </section>
      <Cta title="Have a topic you would like us to cover?" sub="Tell us what would be useful to you." label="Speak to Our Team" />
    </>
  );
}
