import { Spark } from './Icons.jsx';

/** Serif heading that reveals word by word. A "\n" in `text` forces a line break. */
export default function SplitText({ as: Tag = 'h2', text, spark = false, className = '' }) {
  const lines = text.split('\n');
  let k = 0;
  return (
    <Tag className={`serif split ${className}`} data-split>
      {spark && <Spark />}
      {lines.map((line, li) => {
        const words = line.trim().split(' ');
        return (
          <span key={li} className={lines.length > 1 ? 'line' : undefined}>
            {words.map((w, i) => {
              const d = k++;
              return (
                <span key={i}>
                  <span className="w"><span style={{ transitionDelay: `${d * 0.07}s` }}>{w}</span></span>
                  {i < words.length - 1 && ' '}
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}
