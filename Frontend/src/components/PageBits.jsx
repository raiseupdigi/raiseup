import { img } from '../data/services.js';

export const Aurora = () => (
  <div className="aurora" aria-hidden="true"><span className="a1"></span><span className="a2"></span><span className="a3"></span><span className="a4"></span></div>
);

/** Unsplash photo with lazy loading. */
export const Photo = ({ id, w = 1200, alt = '', className = 'img-cover', eager = false }) => (
  <img className={className} src={img(id, w)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
);
