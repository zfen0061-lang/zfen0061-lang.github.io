import Image from 'next/image';
import Link from 'next/link';
import { CirclePlay, ArrowRight, ArrowUpRight, FileSearch, Save, MousePointerClick } from 'lucide-react';
import { demoUrl, projects } from '../projects';
import { contributions } from '../contributions';
import { github, local, say } from '../site';
import { Access, PRList, ProjectCard, SectionTitle } from '../components/projects';
import type { Localized } from './info';

export function Home({lang}: Localized) {
  const zh = lang === 'zh';
  const collection = local(lang,'/projects/');
  const oss = local(lang,'/open-source/');
  const notes = local(lang,'/engineering/');
  const featured = ['quantlab', 'knowledgeops-ai', 'framecue-studio', 'job-gap-agent', 'frameflow-studio', 'queueweave-llm'];
  const highlights = featured.map(slug => projects.find(p => p.slug === slug)!);
  const demos = projects.filter(p => p.sample && p.demo);
  const others = projects.filter(p => !featured.includes(p.slug));
  const read = projects.filter(p => p.access === 'private').length;
  return <>
    <section className="hero">
      <div className="hero-text">
        <p className="availability"><span/>{zh ? '正在寻找软件工程与 AI 方向实习' : 'Open to software & AI internships'}</p>
        <h1>{zh ? '你好，我是 ' : 'Hi, I’m '}<span>Polo.</span></h1>
        <p className="role">{zh ? 'AI 应用与后端工程' : 'AI applications & backend engineering'}</p>
        <p className="hero-description">{zh ? '我在莫纳什大学读计算机科学。我的项目覆盖量化研究、财报问答和求职助手，也包括从几张照片自动剪出短片的创作工具。' : 'I study computer science at Monash University. I build tools for financial research, evidence-based job matching and automatic video editing.'}</p>
        <div className="actions">
          <Link prefetch={false} href={collection} className="btn filled">{zh ? '浏览项目' : 'Explore projects'}<ArrowRight/></Link>
          <Link prefetch={false} href={oss} className="btn">{zh ? '开源贡献' : 'Open source'}<ArrowUpRight/></Link>
        </div>
        <div className="quick-demos">
          <span>{zh ? '直接试用' : 'Try in browser'}</span>
          {demos.map(p => p.demo && <a key={p.slug} href={demoUrl(lang,p.demo)} target="_blank" rel="noopener noreferrer">
            <CirclePlay aria-hidden="true"/>{p.title[0]}
          </a>)}
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <Image src="/illustrations/desk.svg" alt="" width={625} height={432} loading="eager" fetchPriority="high"/>
      </div>
    </section>
    <section id="work" className="index-section">
      <SectionTitle label={zh ? '01 / 作品集' : '01 / Portfolio'} title={zh ? '精选项目' : 'Selected work'} href={collection}
        link={zh ? '全部 ' + projects.length + ' 个项目' : 'All ' + projects.length + ' projects'}/>
      <div className="project-grid">{highlights.map(p => <ProjectCard key={p.slug} project={p} lang={lang} featured/>)}</div>
      <h3 className="more-work-title">{zh?'更多作品':'More projects'}</h3>
      <ul className="more-work">{others.map(p => <li key={p.slug}>
        <Link prefetch={false} href={collection+p.slug+'/'}>
          <Image src={'/illustrations/'+p.slug+'.svg'} width={80} height={44} alt=""/>
          <b>{say(lang,p.title)}</b>
          <span className="more-summary">{say(lang,p.summary)}</span>
          <Access project={p} lang={lang}/><ArrowUpRight aria-hidden="true"/>
        </Link>
      </li>)}</ul>
      <div className="under-grid">
        <p>{zh ? '全部案例可公开浏览。' + read + ' 个项目暂未开源，后续可能开放。' : 'All case studies are public. ' + read + ' projects have private code that may be opened later.'}</p>
        <Link prefetch={false} className="text-link" href={collection + '?access=private'}>{zh ? '阅读私有项目介绍' : 'Read private project stories'}<ArrowRight/></Link>
      </div>
    </section>
    <section className="index-section" id="contributions">
      <SectionTitle label={zh ? '02 / 开源社区' : '02 / Contributions'} title={zh ? '上游贡献' : 'Open source'} href={oss} link={zh ? '查看全部 ' + contributions.length + ' 个 PR' : 'All ' + contributions.length + ' pull requests'}/>
      <PRList items={contributions.slice(0,5)} lang={lang}/>
    </section>
    <section className="index-section">
      <SectionTitle label={zh ? '03 / 工程实践' : '03 / Field notes'} title={zh ? '技术笔记' : 'Engineering notes'} href={notes} link={zh ? '全部笔记' : 'Read the notes'}/>
      <div className="note-cards">{[
        {slug: 'retrieval', icon: FileSearch, title: zh ? '第一条结果正确，为什么证据还不够？' : 'What can a perfect first hit miss?', label: 'PaperMindAI'},
        {slug: 'editor', icon: MousePointerClick, title: zh ? '图表刷新时，如何保留未保存的输入？' : 'What happens to an edit when a chart refreshes?', label: 'Apache ECharts'},
        {slug: 'retries', icon: Save, title: zh ? '四个请求同时到达，应该写几次？' : 'Four requests arrive together. How many writes?', label: 'FastAPI × SQLAlchemy'},
      ].map(({slug, icon: Icon, title, label}) => <Link prefetch={false} className="note-link" key={slug} href={notes+'#'+slug}>
        <Icon className="note-icon"/><div><p className="mono">{label}</p><h3>{title}</h3></div><ArrowUpRight/>
      </Link>)}</div>
    </section>
    <section className="end-note">
      <h2>{say(lang,['Let’s talk.','欢迎交流。'])}</h2>
      <p>{zh ? '欢迎交流实习机会、代码审阅或项目合作。' : 'I’m interested in internships, code reviews and projects that make data easier to check.'}</p>
      <a className="btn" href={github}>@zfen0061-lang<ArrowUpRight/></a>
    </section>
  </>;
}
