import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, GitMerge, GitPullRequest, GitPullRequestClosed, GitPullRequestDraft, LockKeyhole, FolderGit2, Star } from 'lucide-react';
import { fields, type Project } from '../projects';
import { observedOn, pull, states, type Contribution } from '../contributions';
import { github, local, say, type Lang, type Words } from '../site';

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

const orcaNotes: Record<number, { anchor: string; label: Words }> = {
  98997: { anchor: 'windows-terminal-menu', label: ['Screenshots and launch results', '截图和启动结果'] },
  102036: { anchor: 'sorting-a-danish-price-list', label: ['Sorting screenshots', '排序前后截图'] },
  102061: { anchor: 'finding-a-skill-across-languages', label: ['Search screenshots', '搜索前后截图'] },
  102099: { anchor: 'preserving-links-in-linear-descriptions', label: ['Saved link comparison', '保存前后链接对照'] },
  102118: { anchor: 'reading-iteration-dates-in-french', label: ['French date comparison', '法语日期对照'] },
  102187: { anchor: 'sorting-negative-amounts-in-hebrew-exports', label: ['Signed amount comparison', '负数排序对照'] },
  102193: { anchor: 'recovering-from-a-failed-folder-import', label: ['Folder notice comparison', '目录提示对照'] },
};

function OrcaNote({number, lang}: {number: number; lang: Lang}) {
  const note = orcaNotes[number];
  return note ? <a href={github+'/zfen0061-lang/blob/main/ENGINEERING.md#orca--'+note.anchor}>
    {say(lang, note.label)}<ArrowUpRight aria-hidden="true"/>
  </a> : null;
}

export function PRList({items, lang}: {items: Contribution[]; lang: Lang}) {
  const zh = lang === 'zh';
  return <>
    <ul className="pr-list">{items.map(p => <li key={pull(p)} className="pr">
      <a className="pr-main" href={pull(p)}>
        <span className="pr-name"><b>{p.project}</b><span className="mono">#{p.number}</span>
          <span className="star-count mono"><Star aria-hidden="true"/>{p.stars.toLocaleString('en-US')} {zh?'星':'stars'}</span>
        </span>
        <span className="pr-desc">{say(lang,p.change)}</span>
        <span className={'pr-status ' + p.state}>
          {p.state === 'merged' ? <GitMerge aria-hidden="true"/>
            : p.state === 'closed' ? <GitPullRequestClosed aria-hidden="true"/> : p.state === 'draft'
            ? <GitPullRequestDraft aria-hidden="true"/> : <GitPullRequest aria-hidden="true"/>}
          {say(lang, states[p.state])}
        </span>
        <ArrowUpRight aria-hidden="true" className="pr-arrow"/>
      </a>
      <div className="pr-evidence">
        {p.issue && <a href={'https://github.com/'+p.repo+'/issues/'+p.issue}>{zh?'原始问题':'Issue'} #{p.issue}<ArrowUpRight aria-hidden="true"/></a>}
        {p.relatedIssue && <a href={'https://github.com/'+p.repo+'/issues/'+p.relatedIssue}>{zh?'关联需求':'Related issue'} #{p.relatedIssue}<ArrowUpRight aria-hidden="true"/></a>}
        {p.state === 'merged' ? <>
          <a href={p.evidence.commit}>{zh?'主分支提交':'Commit on main'}<ArrowUpRight aria-hidden="true"/></a>
          {p.evidence.release && <a href={p.evidence.release.url}>{p.evidence.release.tag} {zh?'发行说明':'release notes'}<ArrowUpRight aria-hidden="true"/></a>}
            {p.evidence.port && <a href={p.evidence.port.url}>
              {zh ? `${p.evidence.port.author} 移植到 ${p.evidence.port.branch}` : `${p.evidence.port.author}’s port to ${p.evidence.port.branch}`}
              <ArrowUpRight aria-hidden="true"/>
            </a>}
          {'approval' in p.evidence
            ? <a href={p.evidence.approval}>{zh?'批准记录':'Approval'}<ArrowUpRight aria-hidden="true"/></a>
            : 'automatedReview' in p.evidence
              ? <a href={p.evidence.automatedReview}>{zh?'自动评审讨论':'Automated review'}<ArrowUpRight aria-hidden="true"/></a>
              : 'mergeEvent' in p.evidence
                ? <a href={p.evidence.mergeEvent}>{zh?'合并记录':'Merge event'}<ArrowUpRight aria-hidden="true"/></a>
                : <a href={p.evidence.feedback}>{zh?'维护者反馈':'Maintainer feedback'}<ArrowUpRight aria-hidden="true"/></a>}
        </> : <a href={pull(p)+'/files'}>{zh?'代码改动':'Changes'}<ArrowUpRight aria-hidden="true"/></a>}
        {p.repo === 'morluto/rea' && p.number === 26551 && <Link prefetch={false} href={local(lang,'/engineering/')+'#rea'}>{zh?'修复前后截图':'Before and after'}<ArrowRight aria-hidden="true"/></Link>}
        {p.state === 'closed' && <a href={p.evidence.decision}>{zh?'维护者说明':'Maintainer decision'}<ArrowUpRight aria-hidden="true"/></a>}
        {p.repo === 'stablyai/orca' && <OrcaNote number={p.number} lang={lang}/>}
        {p.repo === 'stablyai/orca' && p.number === 93592 && <Link prefetch={false} href={local(lang,'/engineering/')+'#orca'}>{zh?'复用时间对照':'Compare reuse windows'}<ArrowRight aria-hidden="true"/></Link>}
        {['stablyai/orca', 'spotify/luigi', 'morluto/rea'].includes(p.repo) && <a href={pull(p)+'/checks'}>{zh?'自动检查':'Checks'}<ArrowUpRight aria-hidden="true"/></a>}
        {p.repo === 'openng-org/optimus-ui' && <a href={pull(p)+'#issuecomment-8198686397'}>{zh?'初次评审':'First review'}<ArrowUpRight aria-hidden="true"/></a>}
        {p.repo === 'sat-06/PaperMindAI' && <a href="https://github.com/sat-06/PaperMindAI/issues/21#issuecomment-8196835778">{zh?'维护者建议':'Maintainer feedback'}<ArrowUpRight aria-hidden="true"/></a>}
      </div>
    </li>)}</ul>
    <p className="star-context">{zh?'星数属于对应的上游仓库。星数和 PR 状态记录于 ':'Stars belong to the upstream repositories. Star counts and PR status recorded on '}
      <time dateTime={observedOn}>{observedOn}</time>{zh?'，点开各行查看最新进展。':'. Follow each link for live activity.'}</p>
  </>;
}
