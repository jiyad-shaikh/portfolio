import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import ProjectImage from './ProjectImage.jsx';

export default function ProjectCard({ project, className = '', tall = false }) {
  const { slug, title, category, summary, tech, cover } = project;
  return (
    <article data-project-card className={`group glass flex flex-col overflow-hidden rounded-3xl ${className}`}>
      <Link
        to={`/projects/${slug}`}
        aria-label={`View ${title} case study`}
        className="flex h-full flex-col"
      >
        <div className={`overflow-hidden ${tall ? 'min-h-64 flex-1' : 'aspect-[16/10]'}`}>
          <div data-card-img className="h-full w-full will-change-transform">
            <ProjectImage
              src={cover.src}
              alt={cover.alt}
              type={cover.type || 'image'}
            />
          </div>
        </div>

        <div className="flex items-start justify-between gap-4 p-6">
          <div>
            <p className="label-mono">{category}</p>
            <h3 className="mt-2 text-3xl font-medium">{title}</h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed">{summary}</p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
              {tech.slice(0, 4).map((t) => (
                <li key={t} className="rounded-full border border-cream/15 px-3 py-1 text-xs text-beige">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cream/25 text-cream transition-colors group-hover:border-coral group-hover:bg-coral group-hover:text-midnight">
            <ArrowUpRight data-card-arrow size={18} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
