import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Logo } from './Icons.jsx';
import { navLinks } from '../data/content.js';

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

  const mobileLinks = [{ label: 'Home', href: '/' }, ...navLinks, { label: 'Contact', href: '/contact' }];

  return (
    <>
      <header className={`hdr ${hidden && !open ? 'hide' : ''}`}>
        <div className="wrap">
          <Logo />
          <nav className="nav" aria-label="Primary">
            {navLinks.map((l) => <NavLink key={l.label} to={l.href}>{l.label}</NavLink>)}
          </nav>
          <Link to="/contact" className="btn btn-dark">Talk to us</Link>
          <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <div><span></span><span></span></div>
          </button>
        </div>
      </header>
      <nav className="mnav" aria-label="Mobile">
        {mobileLinks.map((l) => <Link key={l.label} to={l.href}>{l.label}</Link>)}
      </nav>
    </>
  );
}
