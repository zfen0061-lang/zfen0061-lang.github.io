import type { Metadata } from 'next';
import { GitFork } from 'lucide-react';
import { Intro } from '../../components/projects';
import { github } from '../../projects';

export const metadata: Metadata = { title: 'Contact', description: 'Find Polo on GitHub.', alternates: { canonical: '/contact/' } };

export default function Contact() {
  return <><Intro title="Contact"><p>Find me and my public projects on GitHub.</p></Intro><a className="button primary" href={github}><GitFork aria-hidden="true" /> @zfen0061-lang</a></>;
}
