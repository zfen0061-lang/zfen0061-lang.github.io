import type { ReactNode } from 'react';
import Link from 'next/link';
import { Activity, BrainCircuit, Gamepad2, Workflow } from 'lucide-react';
import { projects, type Project } from '../projects';

const icons = { 'job-gap-agent': Workflow, 'polo-copytrade': Activity, 'polaris-quant-ai': BrainCircuit, 'ocean-conquest': Gamepad2 };

export function ProjectGrid({ heading: Heading = 'h2' }: { heading?: 'h2' | 'h3' }) {
  return (
    <div className="project-grid">
      {projects.map((project) => {
        const Icon = icons[project.slug];
        return <article key={project.slug} className="project-card surface">
          <div className="card-top"><span className="project-icon"><Icon aria-hidden="true" /></span><span className="status">{project.status}</span></div>
          <div className="project-copy">
            <p className="positioning">{project.positioning}</p>
            <Heading className="project-title"><Link prefetch={false} className="card-link" href={'/projects/' + project.slug + '/'}>{project.title}</Link></Heading>
            <p>{project.summary}</p>
          </div>
          <Tags items={project.stack.slice(0, 4)} />
        </article>;
      })}
    </div>
  );
}

export function Tags({ items }: { items: string[] }) {
  return <ul className="tags" aria-label="Technologies">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export function Intro({ label, title, children }: { label?: string; title: string; children: ReactNode }) {
  return <section className="page-intro">{label && <p className="eyebrow">{label}</p>}<h1>{title}</h1><div className="intro-copy">{children}</div></section>;
}

export function ProjectFlow({ title, steps }: { title: string; steps: string[] }) {
  return <section className="surface diagram"><h2>{title}</h2><ol className="flow">{steps.map((step) => <li key={step}>{step}</li>)}</ol></section>;
}

export function ProjectNavigation({ current }: { current: Project }) {
  return <nav aria-label="Project navigation" className="project-navigation">
    <Link prefetch={false} className="button" href="/projects/">All projects</Link>
    <ul>{projects.map((project) => <li key={project.slug}>
      <Link prefetch={false} href={'/projects/' + project.slug + '/'} aria-current={project.slug === current.slug ? 'page' : undefined}>{project.title}</Link>
    </li>)}</ul>
  </nav>;
}
