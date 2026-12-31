import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, LockKeyhole, FolderGit2, CirclePlay } from 'lucide-react';
import { Access, TechList } from '../components/projects';
import { EvidenceExample, FilingExample, LedgerExample } from '../components/walkthroughs';
import { CopyUrl } from '../components/copy';
import { demoUrl, fields, junitDemo, projects, repoUrl, sixMatchDemo, type Project } from '../projects';
import { local, metadataFor, say, type Lang } from '../site';

export type PageProps = {params: Promise<{slug: string}>};
export const projectParams = () => projects.map(({slug}) => ({slug}));

function findProject(slug: string) {
  const p = projects.find(p => p.slug === slug);
  if (!p) notFound();
  return p;
}
export function projectMetadata(lang: Lang, slug: string) {
  const p = findProject(slug);
  return metadataFor(lang, '/projects/' + p.slug + '/', p.title, p.summary);
}

function SampleTable({lang,sample}: {lang: Lang; sample: NonNullable<Project['sample']>}) {
  const peak = Math.max(1, ...sample.rows.map(([,count]) => count));
  return <table className="sample-table">
    <caption>{say(lang,sample.caption)}</caption>
    <thead><tr>{sample.columns.map(label => <th key={label[0]} scope="col">{say(lang,label)}</th>)}</tr></thead>
    <tbody>{sample.rows.map(([label,count,delta]) => <tr key={label[0]}>
      <th scope="row">{say(lang,label)}</th>
      <td><div className="sample-bar">
        <span aria-hidden="true"><i style={{width: (count/peak*100)+'%'}}/></span>{count}
      </div></td>
      <td>{delta}</td>
    </tr>)}</tbody>
  </table>;
}

export function ProjectArticle({lang,slug}:{lang: Lang; slug: string}) {
  const zh = lang === 'zh';
  const p = findProject(slug);
  const [name, subtitle] = say(lang, p.title).split(' · ');
  const position = projects.indexOf(p);
  const next = projects[(position+1) % projects.length];
  const base = local(lang,'/projects/');
  const url = repoUrl(p);
  const demoHref = p.demo && demoUrl(lang,p.demo);
  const locked = p.access === 'private';
  const image = p.screenshot;
  const example = slug === 'quantlab' ? <LedgerExample lang={lang}/> :
    slug === 'job-gap-agent' ? <EvidenceExample lang={lang}/> :
    slug === 'knowledgeops-ai' ? <FilingExample lang={lang}/> : null;
  return <article className="article">
    <nav aria-label={zh?'项目路径':'Breadcrumb'} className="crumbs">
      <Link prefetch={false} href={base}><ArrowLeft/>{zh?'全部项目':'All projects'}</Link>
      <span>/</span><Link prefetch={false} href={base+'?field='+p.field}>{say(lang,fields[p.field])}</Link>
    </nav>
    <header className="article-head">
      <div>
        <div className="status-line"><Access project={p} lang={lang}/><span>{say(lang,p.stage)}</span></div>
        <h1>{name}{subtitle && <span className="project-subtitle"> {subtitle}</span>}</h1>
        <p className="lead">{say(lang,p.lead)}</p>
        <TechList items={p.stack}/>
        <div className="actions">
          {p.demo && <a className="btn filled" href={demoHref} target="_blank" rel="noopener noreferrer"><CirclePlay/>{say(lang,p.demo[0])}<ArrowUpRight/></a>}
          {slug === 'pytest-rollcall' && <a className="btn" href={junitDemo(lang)} target="_blank" rel="noopener noreferrer">{zh?'对比 JUnit XML':'Compare JUnit XML'}<ArrowUpRight/></a>}
          {locked ? <a className="btn filled" href={example?'#example':'#case'}>{example ? (zh?'体验交互示例':'Try an example') : (zh?'阅读技术介绍':'Read case study')}<ArrowRight/></a> :
            <a className={p.demo ? 'btn' : 'btn filled'} href={url}>{zh?'查看源码':'View source'}<ArrowUpRight/></a>}
          {locked && <a href="#repository" className="text-link"><LockKeyhole/>{zh?'仓库地址':'Repository details'}</a>}
        </div>
      </div>
      <div className="article-art">
        <Image src={'/illustrations/'+slug+'.svg'} alt="" width={560} height={310} loading="eager"/>
      </div>
    </header>
    <section id="case" className="workflow">
      <h2>{slug==='polo-copytrade' ? (zh?'订单生命周期':'Order lifecycle') : (zh?'工作流程':'How it works')}</h2>
      <ol>{p.flow.map((step,i)=><li key={step[0]}><span className="mono">0{i+1}</span>{say(lang,step)}{i+1<p.flow.length && <ArrowRight/>}</li>)}</ol>
    </section>
    {example}
    <div className="reading-grid">
      <aside className="finding">
        <p className="eyebrow">{zh?'项目观察':'Field note'}</p>
        <p>{say(lang,p.finding)}</p>
      </aside>
      <div className="chapters">
        {p.sample && <SampleTable lang={lang} sample={p.sample}/>}
        {p.sections.map(([title,body])=><section key={title[0]}><h2>{say(lang,title)}</h2><p>{say(lang,body)}</p></section>)}
        {p.slug === 'csv-keycheck' && <a href={sixMatchDemo(lang)} className="btn filled">{zh?'挑战六对匹配':'Try the six-match challenge'}<ArrowUpRight/></a>}
      </div>
    </div>
    {image && <figure className="screenshot">
      <a href={image.src} aria-label={zh?'查看原图':'View full-size image'}><Image src={image.src} width={image.width} height={image.height} alt={say(lang,image.alt)}/></a>
      <figcaption>{say(lang,image.alt)}</figcaption>
    </figure>}
    <section className="repo-panel" data-access={p.access} id="repository">
      <div>
        <h2>{locked ? <LockKeyhole/> : <FolderGit2/>}
          {locked ? (zh?'私有仓库 · 仅授权访问':'Private repository · access required') : (zh?'公开仓库':'Public repository')}</h2>
        {locked && <p>{zh?'项目介绍可直接浏览。源码暂未开放，后续可能开源。只有获得授权的账号能访问下方仓库，其他访客可能会看到 GitHub 的 404 页面。' :
          'This case study is public. The source is private for now and may be released later. Only authorized accounts can open this repository. GitHub may show a 404 to other visitors.'}</p>}
        <a className="repo-address" href={url} rel="noreferrer">{url}<ArrowUpRight/></a>
        {p.resources && <div className="links">{p.resources.map(([name,path])=><a href={url+path} key={path}>{say(lang,name)}<ArrowUpRight/></a>)}</div>}
      </div>
      <CopyUrl url={url} lang={lang}/>
    </section>
    <nav aria-label={zh?'项目导航':'Project navigation'} className="article-nav">
      <Link prefetch={false} href={base}><ArrowLeft/>{zh?'全部项目':'All projects'}</Link>
      <Link prefetch={false} href={base+next.slug+'/'}><span>{zh?'下一个':'Next'} · {say(lang,next.title)}</span><ArrowRight/></Link>
    </nav>
  </article>;
}
