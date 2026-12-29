import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, GitMerge, GitPullRequest, LockKeyhole, FolderGit2 } from 'lucide-react';
import { fields, type Project } from '../projects';
import { pull, type Contribution } from '../contributions';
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
      <TechList items={p.stack.slice(0, 3)}/>
    </div>
  </article>;
}

export function PRList({items, lang}: {items: Contribution[]; lang: Lang}) {
  return <ul className="pr-list">{items.map(p => <li key={p.repo + p.number} className="pr">
    <a href={pull(p)} aria-label={p.project + ' #' + p.number + ' · ' + say(lang,p.change)}>
      <span className="pr-name"><b>{p.project}</b><span className="mono">#{p.number}</span></span>
      <span className="pr-desc">{say(lang,p.change)}</span>
      <span className={p.merged ? 'pr-status merged' : 'pr-status'}>
        {p.merged ? <GitMerge/> : <GitPullRequest/>}
        {p.merged ? (lang === 'zh' ? '已合并' : 'Merged') : (lang === 'zh' ? '已提交' : 'Submitted')}
      </span>
      <ArrowUpRight aria-hidden="true" className="pr-arrow"/>
    </a>
  </li>)}</ul>;
}
