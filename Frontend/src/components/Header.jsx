import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Logo } from './Icons.jsx';
import { navLinks, services } from '../data/content.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    let lastY = 0;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > lastY && y > 300);
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { document.body.classList.toggle('menu-open', open); }, [open]);

  return (
    <>
      <header className={`hdr ${hidden && !open ? 'hide' : ''}`}>
        <div className="wrap">
          <Logo />
          <nav className="nav" aria-label="Primary">
            {navLinks.map((l) => l.dropdown ? (
              <div className="nav-dd" key={l.label}>
                <NavLink to={l.href} aria-haspopup="true">{l.label} <span className="caret" aria-hidden="true">▾</span></NavLink>
                <div className="dd-panel">
                  {services.map((s) => (
                    <Link key={s.n} to={s.href}><i>{s.n}</i>{s.title}</Link>
                  ))}
                  <Link to="/services" className="dd-all">View all services →</Link>
                </div>
              </div>
            ) : (
              <NavLink key={l.label} to={l.href}>{l.label}</NavLink>
            ))}
          </nav>
          <Link to="/contact" className="btn btn-dark">Speak to Our Team</Link>
          <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <div><span></span><span></span></div>
          </button>
        </div>
      </header>
      <nav className="mnav" aria-label="Mobile">
        <Link to="/">Home</Link>
        {navLinks.map((l) => <Link key={l.label} to={l.href}>{l.label}</Link>)}
        <div className="mnav-sub">
          {services.map((s) => <Link key={s.n} to={s.href}>{s.title}</Link>)}
        </div>
      </nav>
    </>
  );
}
