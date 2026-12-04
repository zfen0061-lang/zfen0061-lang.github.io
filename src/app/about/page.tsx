import type { Metadata } from 'next';
import { Intro, Tags } from '../../components/projects';
import { focus, languages } from '../../projects';

export const metadata: Metadata = { title: 'About', description: 'Polo’s developer profile, engineering interests, and current goals.', alternates: { canonical: '/about/' } };

export default function About() {
  return <><Intro label="Developer profile" title="Hi, I’m Polo."><p>Building intelligent systems. Turning ideas into products.</p></Intro>
    <div className="detail-grid about-grid">
      <section className="surface detail-card"><h2>Technical interests</h2><Tags items={focus} /></section>
      <section className="surface detail-card"><h2>Learning journey</h2><p>My projects span game mechanics, evidence-driven AI workflows, and local systems that manage durable execution state.</p><Tags items={languages} /></section>
      <section className="surface detail-card"><h2>Engineering philosophy</h2><p>Keep state and assumptions visible, make failure paths inspectable, and design for the person who reviews the result.</p></section>
      <section className="surface detail-card"><h2>Current goals</h2><p>Build reliable agent workflows, sharpen quantitative research methods, and document which parts of each system have been validated.</p></section>
    </div>
  </>;
}
