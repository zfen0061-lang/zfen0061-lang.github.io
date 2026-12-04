import type { Metadata } from 'next';
import Link from 'next/link';
import { Braces, GitFork } from 'lucide-react';
import { focus, github, languages } from '../projects';
import { ProjectGrid, Tags } from '../components/projects';

export const metadata: Metadata = { alternates: { canonical: '/' }, openGraph: { url: '/' } };

export default function Home() {
  return <>
    <section className="hero">
      <p className="eyebrow"><span className="signal-dot" /> HELLO, WORLD. I’M POLO.</p>
      <h1>Ideas into systems.<br /><span>Systems into products.</span></h1>
      <p className="hero-role">AI Engineer · Product Builder · Independent Developer</p>
      <div className="actions"><Link prefetch={false} href="/projects/" className="button primary">Explore projects</Link><a href={github} className="button"><GitFork aria-hidden="true" /> GitHub</a></div>
    </section>
    <section className="featured" aria-labelledby="featured">
      <div className="section-header"><h2 id="featured">Featured projects</h2><Link prefetch={false} href="/projects/">All projects</Link></div>
      <ProjectGrid heading="h3" />
    </section>
    <section className="bento" aria-label="About Polo and current work">
      <article className="surface bento-card personal"><h2>About me</h2><p>I’m Polo, an independent developer working across AI applications, research tooling, and product engineering.</p><Link prefetch={false} href="/about/">Developer profile</Link></article>
      <article className="surface bento-card stack"><Braces aria-hidden="true" /><h2>Engineering &amp; tech stack</h2><Tags items={languages} /><Link prefetch={false} href="/engineering/">Engineering notes</Link></article>
      <article className="surface bento-card"><h2>Currently exploring</h2><Tags items={focus} /></article>
      <article className="surface bento-card"><h2>GitHub activity</h2><p>Explore public repositories and contributions.</p><a href={github + '#contributions'}>View contributions</a></article>
      <article className="surface bento-card connect"><h2>Get in touch</h2><Link prefetch={false} href="/contact/">Contact</Link></article>
    </section>
  </>;
}
