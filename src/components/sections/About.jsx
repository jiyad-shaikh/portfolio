import { Blocks, Sparkles, PenTool } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import { useReveal } from '../../hooks/useGsap.js';

const enjoy = [
  { icon: Blocks, title: 'Complete web apps', text: 'From the database to the button you click.' },
  { icon: Sparkles, title: 'AI-powered features', text: 'Connecting APIs so software can do something useful.' },
  { icon: PenTool, title: 'Interfaces with care', text: 'Spacing, type and motion that feel considered.' },
];

export default function About() {
  const ref = useReveal();
  return (
    <section id="about" ref={ref} aria-labelledby="about-title" className="relative py-20 lg:py-28">
      <div className="page-container grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-5">
          <div data-reveal><SectionHeading id="about-title" title="Turning ideas into impact." /></div>
          {/* Decorative: fine outline circle with a coral dot */}
          <svg viewBox="0 0 120 120" className="mt-10 hidden h-28 w-28 lg:block" fill="none" aria-hidden="true">
            <circle cx="60" cy="60" r="58" stroke="#F5E6D0" strokeOpacity="0.2" />
            <circle cx="60" cy="60" r="36" stroke="#F5E6D0" strokeOpacity="0.12" strokeDasharray="2 5" />
            <circle cx="102" cy="34" r="4" fill="#FF7059" />
          </svg>
        </div>

        <div className="space-y-6 text-base leading-[1.8] lg:col-span-7">
          <p data-reveal className="text-lg text-cream/90">
            I'm a Full-Stack Developer who enjoys building modern web applications and 
            exploring how technology can turn ideas into useful digital experiences.
          </p>
          <p data-reveal>
            Most of what I build uses the MERN stack. I enjoy the whole path, from shaping the data to
            polishing the screen someone actually sees. I also like experimenting with AI APIs to see
            what a small app can do with them.
          </p>
          <p data-reveal>
            My approach is simple: make it work, make it clear, then make it feel good. I'd rather ship
            something small and well made than something big and half finished.
          </p>

          <ul data-reveal-stagger className="grid gap-4 pt-6 sm:grid-cols-3">
            {enjoy.map(({ icon: Icon, title, text }) => (
              <li key={title} className="glass rounded-2xl p-5">
                <Icon size={22} className="text-coral" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-medium">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
