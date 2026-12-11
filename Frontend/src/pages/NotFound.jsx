import { Link } from 'react-router-dom';
import { Aurora } from '../components/PageBits.jsx';
import { BtnArrow } from '../components/Icons.jsx';

export default function NotFound() {
  return (
    <section className="nf">
      <Aurora />
      <div>
        <h1 className="serif">404</h1>
        <p>This page does not exist. Let's get you back on track.</p>
        <Link to="/" className="btn btn-dark">Back to home <BtnArrow /></Link>
      </div>
    </section>
  );
}
