import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from '../ui/Logo.jsx';
import Button from '../ui/Button.jsx';
import MobileMenu from './MobileMenu.jsx';
import useActiveSection from '../../hooks/useActiveSection.js';
import { navLinks } from '../../data/site.js';
import { gsap, prefersReducedMotion } from '../../animations/gsap.js';

const sectionIds = navLinks.map((l) => l.id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const barRef = useRef(null);

  // Staggered entrance
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('[data-nav]', {
        autoAlpha: 0,
        y: -14,
        duration: 0.7,
        stagger: 0.07,
        ease: 'power3.out',
        delay: 0.1,
      });
    }, barRef);
    return () => ctx.revert();
  }, []);

  return (
    <header ref={barRef} className="fixed inset-x-0 top-0 z-50">
      <div className="page-container">
        <nav
          aria-label="Primary"
          className="mt-3 flex h-14 items-center justify-between rounded-full border border-cream/10 bg-midnight/60 px-5 backdrop-blur-md sm:px-6"
        >
          <div data-nav>
            <Logo />
          </div>

          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map(({ label, id }) => (
              <li key={id} data-nav>
                <Link
                  to={`/#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  className={`text-sm transition-colors hover:text-cream ${
                    active === id ? 'text-coral' : 'text-beige'
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <div data-nav className="hidden md:block">
              <Button to="/#contact" className="min-h-10 px-5">
                Let's talk
              </Button>
            </div>
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full text-cream md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </div>

      <MobileMenu open={open} onClose={() => setOpen(false)} active={active} />
    </header>
  );
}
