import { FileText } from 'lucide-react';
import ContactForm from '../contact/ContactForm.jsx';
import { contactLinks, hrefFor, displayValue } from '../../data/contact.js';
import { site } from '../../data/site.js';
import useGsap from '../../hooks/useGsap.js';
import { gsap } from '../../animations/gsap.js';
import { setupReveals } from '../../animations/scrollReveal.js';

const items = [
  ...contactLinks.map((l) => ({ ...l, href: hrefFor(l), text: displayValue(l), isPlaceholder: !l.value })),
  {
    id: 'resume',
    label: 'Resume',
    icon: FileText,
    href: site.resumeUrl,
    text: site.resumeUrl ? 'Download resume' : 'Resume coming soon',
    isPlaceholder: !site.resumeUrl,
  },
];

export default function Contact() {
  const ref = useGsap(({ scope, desktop }) => {
    setupReveals(scope, { distance: desktop ? 40 : 22 });
    // Very slow rotation on the decorative rings.
    gsap.to('[data-spin]', { rotation: 360, duration: 120, repeat: -1, ease: 'none' });
  });

  return (
    <section id="contact" ref={ref} aria-labelledby="contact-title" className="relative overflow-hidden py-20 lg:py-28">
      <div className="page-container grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-5">
          <div data-spin className="pointer-events-none absolute -left-24 -top-20 h-72 w-72 opacity-70" aria-hidden="true">
            <svg viewBox="0 0 200 200" fill="none" className="h-full w-full">
              <circle cx="100" cy="100" r="98" stroke="#F5E6D0" strokeOpacity="0.14" />
              <circle cx="100" cy="100" r="70" stroke="#F5E6D0" strokeOpacity="0.1" strokeDasharray="2 6" />
              <circle cx="198" cy="100" r="3" fill="#FF7059" />
            </svg>
          </div>

          <div data-reveal className="relative">
            <h2 id="contact-title" className="text-[clamp(2.6rem,6vw,5rem)] font-medium leading-[0.98] tracking-[-0.02em]">
              Let's create something extraordinary.
            </h2>
            <p className="mt-6 max-w-sm leading-relaxed">
              Have an idea, a project or just a question? I'd like to hear about it. Send a message and I'll
              get back to you.
            </p>
            <ul className="mt-8 space-y-4">
              {items.map(({ id, label, icon: Icon, href, text, isPlaceholder }) => (
                <li key={id} className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-coral">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="label-mono block">{label}</span>
                    {href ? (
                      <a href={href} className="text-cream hover:text-coral" {...(id !== 'email' && { target: '_blank', rel: 'noopener noreferrer' })}>
                        {text}
                      </a>
                    ) : (
                      <span className="italic text-beige/60" title="Placeholder: add the real value in src/data">{text}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div data-reveal className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
