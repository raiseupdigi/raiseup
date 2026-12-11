import { Link } from 'react-router-dom';
import { Logo } from './Icons.jsx';
import { services, contact } from '../data/content.js';

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-grid">
          <div>
            <Logo />
            <p>Media, growth and talent for brands that want to lead their category.</p>
          </div>
          <div>
            <h4>Services</h4>
            <ul>{services.map((s) => <li key={s.n}><Link to={s.href}>{s.title}</Link></li>)}</ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About us</Link></li>
              <li><Link to="/work">Our work</Link></li>
              <li><Link to="/about#careers">Careers</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Get in touch</h4>
            <ul>
              <li>{contact.address}</li>
              <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><a href={contact.phoneHref}>{contact.phone}</a></li>
            </ul>
          </div>
        </div>
        <div className="ftr-bottom">
          <span>© 2026 Raise Up Digital. All rights reserved.</span>
          <span><a href="#">Privacy policy</a> · <a href="#">Terms of use</a></span>
        </div>
      </div>
    </footer>
  );
}
