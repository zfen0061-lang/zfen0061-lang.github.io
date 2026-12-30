import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, GitMerge, GitPullRequest, GitPullRequestDraft, LockKeyhole, FolderGit2, Star } from 'lucide-react';
import { fields, type Project } from '../projects';
import { observedOn, pull, states, type Contribution } from '../contributions';
import { local, say, type Lang } from '../site';

export function Intro({label, title, children}: {label: string; title: string; children: ReactNode}) {
  return <div className="page-intro">
    <p className="eyebrow">{label}</p><h1>{title}<span className="blue">.</span></h1>
    <div className="lead">{children}</div>
  </div>;
}

export function SectionTitle({label, title, href, link}: {label?: string; title: string; href?: string; link?: string}) {
  return <div className="section-head">
    <div>{label && <p className="eyebrow">{label}</p>}<h2>{title}</h2></div>
    {href && <Link prefetch={false} href={href} className="text-link">{link}<ArrowRight/></Link>}
  </div>;
}

export function Access({project, lang}: {project: Project; lang: Lang}) {
  const locked = project.access === 'private';
  return <span className={'access ' + project.access}>
    {locked ? <LockKeyhole/> : <FolderGit2/>}
    {locked ? (lang === 'zh' ? '源码私有' : 'Private code') : (lang === 'zh' ? '公开仓库' : 'Public repo')}
  </span>;
}

export function Disclosure({lang}: {lang: Lang}) {
  return <aside className="disclosure">
    <LockKeyhole aria-hidden="true"/>
    <p>{lang === 'zh' ? <><strong>所有项目介绍均可公开浏览。</strong> 部分项目暂未开源，后续可能开放。标有锁的仓库仅限获授权的账号访问，其他访客打开时可能会看到 GitHub 的 404 页面。</> :
      <><strong>Every case study is public.</strong> Some projects are closed source for now and may be open-sourced later. Locked repositories require access. GitHub may show a 404 to other visitors.</>}</p>
  </aside>;
}

export function TechList({items}: {items: string[]}) {
  return <ul className="tech">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

export function ProjectCard({project: p, lang, featured = false}: {project: Project; lang: Lang; featured?: boolean}) {
  const Heading = featured ? 'h3' : 'h2';
  return <article className="project-card" data-slug={p.slug}>
    <div className="art"><Image src={'/illustrations/' + p.slug + '.svg'} alt="" width={560} height={310}/>
      <Access project={p} lang={lang}/>
    </div>
    <div className="project-body">
      <div className="card-meta">{say(lang, fields[p.field])}<span>·</span>{say(lang, p.stage)}</div>
      <Heading><Link className="card-link" prefetch={false} href={local(lang, '/projects/' + p.slug + '/')}>{say(lang, p.title)}<ArrowUpRight aria-hidden="true"/></Link></Heading>
      <p>{say(lang, p.summary)}</p>
      <div className="card-metric"><strong>{p.metric[0]}</strong> <span>{say(lang,p.metric[1])}</span></div>
      <TechList items={p.stack.slice(0, 3)}/>
    </div>
  </article>;
}

export function PRList({items, lang}: {items: Contribution[]; lang: Lang}) {
  const zh = lang === 'zh';
  return <>
    <ul className="pr-list">{items.map(p => <li key={p.repo + p.number} className="pr">
      <a className="pr-main" href={pull(p)}>
        <span className="pr-name"><b>{p.project}</b><span className="mono">#{p.number}</span>
          <span className="star-count mono"><Star aria-hidden="true"/>{p.stars.toLocaleString('en-US')} {zh?'星':'stars'}</span>
        </span>
        <span className="pr-desc">{say(lang,p.change)}</span>
        <span className={'pr-status ' + p.state}>
          {p.state === 'merged' ? <GitMerge aria-hidden="true"/> : p.state === 'draft'
            ? <GitPullRequestDraft aria-hidden="true"/> : <GitPullRequest aria-hidden="true"/>}
          {say(lang, states[p.state])}
        </span>
        <ArrowUpRight aria-hidden="true" className="pr-arrow"/>
      </a>
      <div className="pr-evidence">
        {p.issue && <a href={'https://github.com/'+p.repo+'/issues/'+p.issue}>{zh?'原始问题':'Issue'} #{p.issue}<ArrowUpRight aria-hidden="true"/></a>}
        {p.repo === 'matraic/m3e' && p.number === 222 ? <a href="https://github.com/matraic/m3e/commit/57753340d6376dea0452f96e9f01eb8eba4c79c9">{zh?'主分支提交':'Commit on main'}<ArrowUpRight aria-hidden="true"/></a> :
          <a href={pull(p)+'/files'}>{zh?'代码改动':'Changes'}<ArrowUpRight aria-hidden="true"/></a>}
        {['stablyai/orca', 'spotify/luigi', 'sat-06/PaperMindAI'].includes(p.repo) && <a href={pull(p)+'/checks'}>{zh?'自动检查':'Checks'}<ArrowUpRight aria-hidden="true"/></a>}
        {p.repo === 'openng-org/optimus-ui' && <a href={pull(p)+'#issuecomment-8198686397'}>{zh?'评审意见':'Review feedback'}<ArrowUpRight aria-hidden="true"/></a>}
        {p.repo === 'sat-06/PaperMindAI' && <a href="https://github.com/sat-06/PaperMindAI/issues/21#issuecomment-8196835778">{zh?'维护者建议':'Maintainer feedback'}<ArrowUpRight aria-hidden="true"/></a>}
        {p.repo === 'morluto/rea' && <a href="https://github.com/morluto/rea/blob/main/CONTRIBUTING.md#pull-request-ownership-and-readiness">{zh?'作者确认要求':'Author requirements'}<ArrowUpRight aria-hidden="true"/></a>}
      </div>
    </li>)}</ul>
    <p className="star-context">{zh?'星数属于对应的上游仓库。星数和 PR 状态记录于 ':'Stars belong to the upstream repositories. Star counts and PR status recorded on '}
      <time dateTime={observedOn}>{observedOn}</time>{zh?'，点开各行查看最新进展。':'. Follow each link for live activity.'}</p>
  </>;
}
