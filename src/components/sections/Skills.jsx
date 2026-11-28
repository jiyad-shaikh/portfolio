import SectionHeading from '../ui/SectionHeading.jsx';
import { skillGroups } from '../../data/skills.js';
import { useReveal } from '../../hooks/useGsap.js';

export default function Skills() {
  const ref = useReveal();
  return (
    <section id="skills" ref={ref} aria-labelledby="skills-title" className="py-20 lg:py-28">
      <div className="page-container">
        <div data-reveal>
          <SectionHeading
            id="skills-title"
            title="What I work with"
            intro="The tools I use most, grouped by what they help me build."
            className="mb-12"
          />
        </div>
        <ul data-reveal-stagger className="grid gap-5 lg:grid-cols-12">
          {skillGroups.map(({ title, icon: Icon, text, items, span }) => (
            <li
              key={title}
              className={`glass group rounded-3xl p-7 transition-colors duration-300 hover:border-coral/50 ${span}`}
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/20 text-coral transition-colors group-hover:border-coral">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="text-3xl font-medium">{title}</h3>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed">{text}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${title} skills`}>
                {items.map((item) => (
                  <li key={item} className="rounded-full border border-cream/15 px-4 py-1.5 text-sm text-cream">
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
