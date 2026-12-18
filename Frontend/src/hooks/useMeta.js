import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { company } from '../data/content.js';

const setMeta = (attr, key, value) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute('content', value);
};

/** Unique page title, meta description, canonical URL and Open Graph tags per page. */
export default function useMeta(title, description) {
  const { pathname } = useLocation();
  useEffect(() => {
    const full = title ? `${title} | Raiseup Digital Solutions` : `Raiseup Digital Solutions | ${company.tagline}`;
    document.title = full;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', full);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', company.site + pathname);
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
    link.href = company.site + (pathname === '/' ? '/' : pathname);
  }, [title, description, pathname]);
}
