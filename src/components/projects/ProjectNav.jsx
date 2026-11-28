import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

function NavCard({ project, direction }) {
  const isNext = direction === 'next';
  const Icon = isNext ? ArrowRight : ArrowLeft;
  return (
    <Link
      to={`/projects/${project.slug}`}
      className={`glass group flex items-center justify-between gap-4 rounded-3xl p-6 transition-colors hover:border-coral/60 ${
        isNext ? 'flex-row-reverse text-right' : ''
      }`}
    >
      <Icon size={22} className="shrink-0 text-coral transition-transform group-hover:scale-110" aria-hidden="true" />
      <span>
        <span className="label-mono block">{isNext ? 'Next project' : 'Previous project'}</span>
        <span className="mt-1 block font-display text-3xl text-cream">{project.title}</span>
      </span>
    </Link>
  );
}

export default function ProjectNav({ prev, next }) {
  if (!prev || !next) return null;
  return (
    <nav aria-label="More projects" className="grid gap-5 md:grid-cols-2">
      <NavCard project={prev} direction="prev" />
      <NavCard project={next} direction="next" />
    </nav>
  );
}
