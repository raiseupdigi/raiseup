import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BtnArrow, Logo } from './Icons.jsx';
import { navLinks, services, contact } from '../data/content.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => { setOpen(false); setSvcOpen(false); }, [pathname]);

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
      <nav className="mnav" aria-label="Mobile" aria-hidden={!open}>
        <div className="mn-body">
          <ul className="mn-list">
            {[{ label: 'Home', href: '/' }, ...navLinks].map((l, i) => (
              <li key={l.label} style={{ '--d': `${0.04 * i + 0.08}s` }}>
                {l.dropdown ? (
                  <>
                    <button type="button" className={`mn-row ${pathname.startsWith('/services') ? 'active' : ''}`} aria-expanded={svcOpen} onClick={() => setSvcOpen((v) => !v)}>
                      <span>{l.label}</span>
                      <span className={`mn-plus ${svcOpen ? 'on' : ''}`} aria-hidden="true"></span>
                    </button>
                    <div className={`mn-svc ${svcOpen ? 'open' : ''}`}>
                      <div>
                        {services.map((s) => (
                          <Link key={s.n} to={s.href} className={`mn-svc-item ${s.tone} ${pathname === s.href ? 'active' : ''}`}>
                            <i>{s.n}</i><span>{s.title}</span>
                          </Link>
                        ))}
                        <Link to="/services" className="mn-all">View all services →</Link>
                      </div>
                    </div>
                  </>
                ) : (
                  <Link to={l.href} className={`mn-row ${pathname === l.href ? 'active' : ''}`}>
                    <span>{l.label}</span>
                    <span className="mn-arrow" aria-hidden="true">→</span>
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="mn-foot">
          <div className="mn-contact">
            <a href={`mailto:${contact.email}`}><small>Email</small>{contact.email}</a>
            <a href={contact.phoneHref}><small>Phone</small>{contact.phone}</a>
          </div>
          <Link to="/contact" className="btn btn-dark mn-cta">Speak to Our Team <BtnArrow /></Link>
        </div>
      </nav>
    </>
  );
}
