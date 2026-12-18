import { Link } from 'react-router-dom';
import { Logo } from './Icons.jsx';
import { services, contact, company } from '../data/content.js';

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-grid">
          <div>
            <Logo />
            <p>{company.tagline}. Media, marketing, strategy, demand generation, brand, recruitment and India operations support.</p>
            <p className="motto">{company.motto.join('. ')}.</p>
          </div>
          <div>
            <h4>Our Services</h4>
            <ul>{services.map((s) => <li key={s.n}><Link to={s.href}>{s.title}</Link></li>)}</ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About Raiseup</Link></li>
              <li><Link to="/india-operations">India Operations</Link></li>
              <li><Link to="/leadership">Leadership</Link></li>
              <li><Link to="/experience">Our Experience</Link></li>
              <li><Link to="/insights">Insights</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Headquarters</h4>
            <ul>
              <li>{company.legalName}</li>
              <li>{contact.address}</li>
              <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><a href={contact.phoneHref}>{contact.phone}</a></li>
            </ul>
          </div>
        </div>
        <div className="ftr-bottom">
          <span>© {new Date().getFullYear()} {company.legalName}. All rights reserved.</span>
          <span><Link to="/privacy-policy">Privacy policy</Link> · <Link to="/terms">Website terms</Link></span>
        </div>
      </div>
    </footer>
  );
}
