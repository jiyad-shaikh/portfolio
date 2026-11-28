import SectionHeading from '../ui/SectionHeading.jsx';
import ProjectCard from '../projects/ProjectCard.jsx';
import { projects } from '../../data/projects.js';
import useGsap from '../../hooks/useGsap.js';
import { gsap } from '../../animations/gsap.js';
import { setupReveals } from '../../animations/scrollReveal.js';

export default function FeaturedProjects() {
  const [first, ...rest] = projects.slice(0, 3);

  const ref = useGsap(({ scope, desktop, hover }) => {
    setupReveals(scope, { distance: desktop ? 40 : 22 });
    if (!hover) return undefined;

    // Subtle card hover: image eases in, arrow turns. Also fires on keyboard focus.
    const cleanups = gsap.utils.toArray('[data-project-card]', scope).map((card) => {
      const img = card.querySelector('[data-card-img]');
      const arrow = card.querySelector('[data-card-arrow]');
      const over = () => {
        gsap.to(img, { scale: 1.05, duration: 0.7, ease: 'power3.out' });
        gsap.to(arrow, { rotate: 45, duration: 0.4, ease: 'power2.out' });
      };
      const out = () => {
        gsap.to(img, { scale: 1, duration: 0.7, ease: 'power3.out' });
        gsap.to(arrow, { rotate: 0, duration: 0.4, ease: 'power2.out' });
      };
      ['pointerenter', 'focusin'].forEach((e) => card.addEventListener(e, over));
      ['pointerleave', 'focusout'].forEach((e) => card.addEventListener(e, out));
      return () => {
        ['pointerenter', 'focusin'].forEach((e) => card.removeEventListener(e, over));
        ['pointerleave', 'focusout'].forEach((e) => card.removeEventListener(e, out));
        gsap.killTweensOf([img, arrow]);
        gsap.set([img, arrow], { clearProps: 'all' });
      };
    });
    return () => cleanups.forEach((fn) => fn());
  });

  return (
    <section id="projects" ref={ref} aria-labelledby="projects-title" className="py-20 lg:py-28">
      <div className="page-container">
        <div data-reveal>
          <SectionHeading
            id="projects-title"
            title="Selected work"
            intro="Three placeholder projects for now. Each one opens a full case study."
            className="mb-12"
          />
        </div>
        <div data-reveal-stagger className="grid gap-6 lg:grid-cols-12">
          <ProjectCard project={first} tall className="lg:col-span-7 lg:row-span-2" />
          {rest.map((p) => (
            <ProjectCard key={p.slug} project={p} className="lg:col-span-5" />
          ))}
        </div>
      </div>
    </section>
  );
}
