import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button.jsx';
import { navLinks } from '../../data/site.js';

export default function MobileMenu({ open, onClose, active }) {
  // Lock scroll and close on Escape while open.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <div
      id="mobile-menu"
      className={`${open ? 'flex' : 'hidden'} fixed inset-0 -z-10 flex-col justify-center bg-midnight/95 px-8 pb-10 pt-24 backdrop-blur-xl md:!hidden`}
    >
      <ul className="space-y-1">
        {navLinks.map(({ label, id }) => (
          <li key={id}>
            <Link
              to={`/#${id}`}
              onClick={onClose}
              className={`block py-2 font-display text-5xl ${
                active === id ? 'text-coral' : 'text-cream'
              }`}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <Button to="/#contact" onClick={onClose} className="mt-10 w-full">
        Let's talk
      </Button>
    </div>
  );
}
