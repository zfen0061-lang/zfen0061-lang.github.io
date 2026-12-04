import type { Metadata } from 'next';
import { Intro, ProjectGrid } from '../../components/projects';

export const metadata: Metadata = { title: 'Projects', description: 'Four projects in AI career intelligence, trading execution, quantitative research, and game development.', alternates: { canonical: '/projects/' }, openGraph: { url: '/projects/' } };

export default function ProjectsPage() {
  return <><Intro title="Projects"><p>Case studies in AI, trading infrastructure, quantitative research, and game development.</p></Intro><ProjectGrid /></>;
}
