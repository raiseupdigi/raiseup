import { Link } from 'react-router-dom';

export function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <symbol id="spark" viewBox="0 0 28 28"><path d="M14 10 L12 2" /><path d="M9 13 L2 9" /><path d="M18 11 L24 5" /></symbol>
      <symbol id="arrow" viewBox="0 0 16 16"><path d="M3 13 L13 3 M5 3 H13 V11" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></symbol>
    </svg>
  );
}

export const Spark = () => <svg className="spark" aria-hidden="true"><use href="#spark" /></svg>;

export const Arrow = ({ size = 12 }) => <svg width={size} height={size} aria-hidden="true"><use href="#arrow" /></svg>;

export const BtnArrow = () => <span className="arr"><Arrow /></span>;

export function Logo({ className = '' }) {
  return (
    <Link to="/" className={`logo ${className}`} aria-label="Raise Up Digital home">
      <img src="/logo-640.png" alt="Raise Up Digital" width="640" height="244" />
    </Link>
  );
}

/* stroke icons used on cards */
const paths = {
  tv: <><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M8 21h8M12 18v3" /></>,
  trend: <><path d="M3 17l6-6 4 4 8-8" /><path d="M15 7h6v6" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 3v9l6 3" /></>,
  funnel: <path d="M3 4h18l-7 8v6l-4 2v-8z" />,
  star: <path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.5 5.7 21l1.5-7L2 9.3l7-.8z" />,
  person: <><circle cx="9" cy="8" r="4" /><path d="M2 21c0-4 3-6 7-6s7 2 7 6" /><path d="M17 11l2 2 4-4" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
  check: <path d="M5 12l5 5 9-10" />,
  radio: <><circle cx="12" cy="12" r="3" /><path d="M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14" /></>,
  billboard: <><rect x="3" y="4" width="18" height="11" rx="1" /><path d="M12 15v6M8 21h8" /></>,
  print: <><path d="M4 5h16v14H4z" /><path d="M8 9h8M8 13h5" /></>,
  cinema: <><rect x="2" y="7" width="20" height="10" rx="2" /><path d="M10 10l4 2-4 2z" /></>,
  phone: <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></>,
};

export const Icon = ({ name }) => <svg viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>;
