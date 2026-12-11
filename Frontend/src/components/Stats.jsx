import CountUp from './CountUp.jsx';

export default function Stats({ items }) {
  return (
    <section className="stats">
      <div className="wrap stat-grid">
        {items.map((s, i) => (
          <div key={s.label} className={`stat rv rv-d${i}`}>
            <strong>{s.plain ? <CountUp end={s.end} duration={1400} /> : <CountUp end={s.end} prefix={s.prefix} suffix={s.suffix} />}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
