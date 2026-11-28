import SectionHeading from '../ui/SectionHeading.jsx';
import { processSteps } from '../../data/process.js';
import useGsap from '../../hooks/useGsap.js';
import { gsap } from '../../animations/gsap.js';
import { setupReveals } from '../../animations/scrollReveal.js';

export default function Process() {
  const ref = useGsap(({ scope, desktop }) => {
    setupReveals(scope, { distance: desktop ? 40 : 22 });

    // The coral line "draws" as the timeline scrolls through the viewport.
    const line = scope.querySelector(desktop ? '[data-line-h]' : '[data-line-v]');
    gsap.fromTo(
      line,
      desktop ? { scaleX: 0 } : { scaleY: 0 },
      {
        ...(desktop ? { scaleX: 1 } : { scaleY: 1 }),
        ease: 'none',
        scrollTrigger: { trigger: scope.querySelector('ol'), start: 'top 70%', end: 'bottom 55%', scrub: true },
      }
    );
  });

  return (
    <section id="process" ref={ref} aria-labelledby="process-title" className="py-20 lg:py-28">
      <div className="page-container">
        <div data-reveal>
          <SectionHeading id="process-title" title="How I work" className="mb-14" />
        </div>

        <div className="relative">
          {/* Horizontal (desktop) and vertical (mobile) tracks + progress lines */}
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-cream/10 lg:block" aria-hidden="true" />
          <div data-line-h className="absolute left-0 right-0 top-6 hidden h-px origin-left bg-coral lg:block" aria-hidden="true" />
          <div className="absolute bottom-0 left-6 top-0 w-px bg-cream/10 lg:hidden" aria-hidden="true" />
          <div data-line-v className="absolute bottom-0 left-6 top-0 w-px origin-top bg-coral lg:hidden" aria-hidden="true" />

          <ol data-reveal-stagger className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
            {processSteps.map(({ title, icon: Icon, text }, i) => (
              <li key={title} className="flex gap-5 lg:block">
                <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-cream/25 bg-midnight text-coral">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div className="lg:mt-6">
                  <span className="font-mono text-xs text-coral">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-1 text-3xl font-medium">{title}</h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
