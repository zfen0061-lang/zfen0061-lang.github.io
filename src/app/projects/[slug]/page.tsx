import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { GitFork } from 'lucide-react';
import { copytrade, projects } from '../../../projects';
import { Intro, ProjectFlow, ProjectNavigation, Tags } from '../../../components/projects';

type PageProps = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const url = '/projects/' + slug + '/';
  return { title: project.title, description: project.summary, alternates: { canonical: url }, openGraph: { title: project.title, description: project.summary, url } };
}

const modes = [
  ['Paper Lab', 'Simulated fills from synthetic or public observations. The ledger runs locally.'],
  ['Testnet / Futures Demo', 'Separate virtual-fund account, credentials, and ledger. Exchange-backed Demo behavior has been checked in limited scenarios.'],
  ['Production', 'Uses the live account and real orders. Starts disarmed. Automatic execution requires an explicit user-reviewed local start.'],
];

function CopyTradeDetails() {
  return <>
    <ProjectFlow title="Order lifecycle" steps={['Persist order intent', 'Submit to exchange', 'Resolve fills or query uncertain outcome', 'Update ledger and protective order']} />
    <section className="detail-section"><h2>Execution workspaces</h2>
      <dl className="detail-grid">{modes.map(([mode, description]) => <div key={mode} className="surface detail-card"><dt>{mode}</dt><dd>{description}</dd></div>)}</dl>
    </section>
    <section className="detail-section"><h2>Validation status</h2>
      <div className="detail-grid verification-grid">
        <article className="surface detail-card"><h3>Implemented in source</h3><p>Observation and deduplication, user-authorized futures execution, price and sizing controls, protective stops, persistent intents, and recovery queries.</p></article>
        <article className="surface detail-card"><h3>Tested locally</h3><p>The repository records automated tests for duplicate signals, process restarts, network failures, and cancellation handling. It also records a browser fixture and local startup checks for the older Windows preview.</p></article>
        <article className="surface detail-card"><h3>Limited Demo exchange checks</h3><p>The project records virtual-fund long and short round trips, protective stop placement, and an opening-signal deduplication check.</p></article>
        <article className="surface detail-card"><h3>Awaiting online validation</h3><p>End-to-end exchange execution, including actual stop-trigger fill reconciliation, requires further validation. Development completed zero real-money trading cycles.</p></article>
      </div>
      <p className="source-links"><a href={copytrade + '/blob/main/README.md'}>Source README v0.3.0</a><a href={copytrade + '/blob/main/docs/DEMO_VERIFICATION.md'}>Demo verification record</a></p>
    </section>
  </>;
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const { screenshot } = project;
  return <>
    <Intro label={project.positioning} title={project.title}>
      <p>{project.intro}</p>
      <div className="actions">
        <span className="status">{project.status}</span>
        {project.repository && <a className="button" href={project.repository}><GitFork aria-hidden="true" /> View repository</a>}
        {project.demo && <a className="button primary" href={project.demo}>Play browser demo</a>}
      </div>
      <Tags items={project.stack} />
    </Intro>
    {screenshot && <figure className="surface screenshot">
      <Image src={screenshot.src} alt={screenshot.alt} width={screenshot.width} height={screenshot.height}
        sizes="(max-width: 860px) 100vw, 840px" />
      <figcaption>{screenshot.alt}</figcaption>
    </figure>}
    <ProjectFlow title={slug === 'polo-copytrade' ? 'Signal-to-order architecture' : 'Core workflow'} steps={project.flow} />
    <div className="detail-grid details">{project.sections.map(({ title, text }) => <section className="surface detail-card" key={title}><h2>{title}</h2><p>{text}</p></section>)}</div>
    {slug === 'polo-copytrade' && <CopyTradeDetails />}
    {slug === 'job-gap-agent' && <p className="source-links">
      <a href="https://github.com/zfen0061-lang/job-gap-agent/blob/main/docs/architecture-v1.0.md">Architecture and LangGraph workflow</a>
      <a href="https://github.com/zfen0061-lang/job-gap-agent/actions/runs/46494495182">GitHub Actions result</a>
      <a href="https://github.com/zfen0061-lang/job-gap-agent/releases/tag/V3.4.1">V3.4.1 release</a>
    </p>}
    <ProjectNavigation current={project} />
  </>;
}
