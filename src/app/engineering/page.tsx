import type { Metadata } from 'next';
import { Intro } from '../../components/projects';
import { articleTopics } from '../../projects';

export const metadata: Metadata = { title: 'Engineering', description: 'Upcoming engineering notes on agent workflows, evidence, and quantitative systems.', alternates: { canonical: '/engineering/' } };

export default function Engineering() {
  return <><Intro title="Engineering"><p>Notes in progress on agent workflows, evidence handling, and quantitative research.</p></Intro>
    <ul className="surface article-list">{articleTopics.map((title) => <li key={title}><h2>{title}</h2><span className="status">Coming Soon</span></li>)}</ul>
  </>;
}
