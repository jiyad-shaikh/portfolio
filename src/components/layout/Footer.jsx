import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import Logo from '../ui/Logo.jsx';
import { navLinks, site } from '../../data/site.js';
import { contactLinks, hrefFor } from '../../data/contact.js';
import { useReveal } from '../../hooks/useGsap.js';
import { prefersReducedMotion } from '../../animations/gsap.js';

const socials = contactLinks.filter((l) => l.id !== 'email');

export default function Footer() {
  const ref = useReveal();
  const toTop = () => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });

  return (
    <footer ref={ref} className="border-t border-cream/10 py-10">
      <div data-reveal className="page-container flex flex-col gap-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <Logo />
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {navLinks.map(({ label, id }) => (
                <li key={id}>
                  <Link to={`/#${id}`} className="text-sm text-beige transition-colors hover:text-coral">{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-sm text-beige/70">&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex items-center gap-3">
            {socials.map((l) => {
              const href = hrefFor(l);
              const Icon = l.icon;
              const cls = 'flex h-11 w-11 items-center justify-center rounded-full border border-cream/20';
              return href ? (
                <a key={l.id} href={href} target="_blank" rel="noopener noreferrer" aria-label={l.label} className={`${cls} text-cream hover:border-coral hover:text-coral`}>
                  <Icon size={18} aria-hidden="true" />
                </a>
              ) : (
                <span key={l.id} aria-label={`${l.label} (coming soon)`} title="Coming soon" className={`${cls} text-beige/40`}>
                  <Icon size={18} aria-hidden="true" />
                </span>
              );
            })}
            <button type="button" onClick={toTop} aria-label="Back to top" className="flex h-11 w-11 items-center justify-center rounded-full bg-coral text-midnight transition-colors hover:bg-cream">
              <ArrowUp size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
