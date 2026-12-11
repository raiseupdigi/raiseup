import { Spark } from './Icons.jsx';

/** Serif heading that reveals word by word. */
export default function SplitText({ as: Tag = 'h2', text, spark = false, className = '' }) {
  const words = text.split(' ');
  return (
    <Tag className={`serif split ${className}`} data-split>
      {spark && <Spark />}
      {words.map((w, i) => (
        <span key={i}>
          <span className="w"><span style={{ transitionDelay: `${i * 0.07}s` }}>{w}</span></span>
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  );
}
