import { clients } from '../data/content.js';

export default function Clients({ eyebrow = 'Our clients', title = 'Trusted by ambitious brands' }) {
  const loop = [...clients, ...clients];
  return (
    <section className="clients">
      <div className="wrap">
        <span className="eyebrow rv" style={{ justifyContent: 'center' }}><i></i>{eyebrow}</span>
        <h2 className="serif rv rv-d1">{title}</h2>
      </div>
      <div className="marquee rv rv-d2">
        <div className="mq-track">
          {loop.map(([file, name], i) => (
            <div className="logo-cell" key={i} aria-hidden={i >= clients.length || undefined}>
              <img src={`/clients-images/${file}`} alt={i >= clients.length ? '' : `${name} logo`} decoding="async" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
