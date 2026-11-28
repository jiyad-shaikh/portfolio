import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Button from '../components/ui/Button.jsx';
import TagList from '../components/ui/TagList.jsx';
import ProjectImage from '../components/projects/ProjectImage.jsx';
import ProjectLink from '../components/projects/ProjectLink.jsx';
import ProjectGallery from '../components/projects/ProjectGallery.jsx';
import ProjectNav from '../components/projects/ProjectNav.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { getProjectBySlug, getAdjacentProjects } from '../data/projects.js';

const sectionTitle = 'text-[clamp(1.9rem,3.6vw,2.8rem)] font-medium leading-tight';

function Section({ title, children, className = '' }) {
  return (
    <section className={`py-10 ${className}`}>
      <h2 className={`${sectionTitle} mb-5`}>{title}</h2>
      {children}
    </section>
  );
}

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const { prev, next } = getAdjacentProjects(slug);

  usePageMeta(
    project ? `${project.title} | Jiyad Shaikh` : 'Project not found | Jiyad Shaikh',
    project ? project.summary : 'This project could not be found.'
  );

  if (!project) {
    return (
      <section className="page-container flex min-h-screen flex-col items-start justify-center">
        <h1 className="text-5xl sm:text-7xl">Project not found</h1>
        <p className="mt-4 max-w-md">There's no project at this address. It may have been renamed or removed.</p>
        <Button to="/#projects" className="mt-8">Back to all projects</Button>
      </section>
    );
  }

  const { title, category, year, summary, overview, problem, features, process, tech, cover, gallery, liveUrl, githubUrl } = project;

  return (
    <article className="page-container pb-24 pt-28 sm:pt-32">
      <Link to="/#projects" className="inline-flex items-center gap-2 text-sm text-beige transition-colors hover:text-coral">
        <ArrowLeft size={16} aria-hidden="true" />
        Back to all projects
      </Link>

      <header className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="label-mono">{category} · {year}</p>
          <h1 className="mt-3 text-[clamp(3rem,9vw,7.5rem)] font-medium leading-[0.92] tracking-[-0.02em]">
            {title}
          </h1>
        </div>
        <p className="text-lg leading-relaxed lg:col-span-4">{summary}</p>
      </header>

      <div className="mt-10 flex flex-wrap gap-3">
        <ProjectLink kind="live" url={liveUrl} />
        <ProjectLink kind="github" url={githubUrl} />
      </div>

      <div className="glass mt-12 aspect-[16/9] overflow-hidden rounded-3xl">
        <ProjectImage
          src={cover.src}
          alt={cover.alt}
          label="Project preview placeholder"
          type={cover.type || 'image'}
          eager
        />
      </div>

      <div className="mt-8 grid gap-x-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Section title="Overview">
            <p className="max-w-prose leading-[1.8]">{overview}</p>
          </Section>
          <Section title="The problem">
            <p className="max-w-prose leading-[1.8]">{problem}</p>
          </Section>
        </div>

        <aside className="lg:col-span-5">
          <Section title="Main features">
            <ul className="space-y-3">
              {features.map((f) => (
                <li key={f} className="flex gap-3 leading-relaxed">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </Section>
          <Section title="Built with">
            <TagList items={tech} />
          </Section>
        </aside>
      </div>

      <Section title="How it was built" className="mt-4">
        <ol className="grid gap-5 md:grid-cols-3">
          {process.map((step, i) => (
            <li key={step.title} className="glass rounded-3xl p-6">
              <span className="font-mono text-xs text-coral">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 text-2xl font-medium">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Screens">
        <ProjectGallery images={gallery} />
      </Section>

      <div className="glass mt-6 flex flex-col items-start justify-between gap-6 rounded-3xl p-8 sm:flex-row sm:items-center">
        <p className="font-display text-3xl text-cream">See it for yourself.</p>
        <div className="flex flex-wrap gap-3">
          <ProjectLink kind="live" url={liveUrl} />
          <ProjectLink kind="github" url={githubUrl} />
        </div>
      </div>

      <div className="mt-16">
        <ProjectNav prev={prev} next={next} />
      </div>
    </article>
  );
}
