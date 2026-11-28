import { Link } from 'react-router-dom';
import { site } from '../../data/site.js';

export default function Logo() {
  return (
    <Link
      to="/"
      aria-label={`${site.name} - home`}
      className="font-display text-3xl font-medium italic leading-none text-cream"
    >
      {site.initials}
      <span className="text-coral">.</span>
    </Link>
  );
}
