import Image from 'next/image';
import Link from 'next/link';
import { CirclePlay, ArrowRight, ArrowUpRight, FileSearch, Save, MousePointerClick } from 'lucide-react';
import { demoUrl, expenseDemo, projects, sixMatchDemo } from '../projects';
import { community, contributions, mergedContributions, pull } from '../contributions';
import { github, local, say } from '../site';
import { Access, PRList, ProjectCard, SectionTitle } from '../components/projects';
import type { Localized } from './info';

export function Home({lang}: Localized) {
  const zh = lang === 'zh';
  const collection = local(lang,'/projects/');
  const oss = local(lang,'/open-source/');
  const notes = local(lang,'/engineering/');
  const featured = ['knowledgeops-ai', 'framecue-studio', 'job-gap-agent', 'queueweave-llm', 'csv-keycheck', 'pytest-rollcall'];
  const highlights = featured.map(slug => projects.find(p => p.slug === slug)!);
  const demos = projects.filter(p => p.sample && p.demo);
  const picks = contributions.filter((entry, index) =>
    contributions.findIndex(other => other.repo === entry.repo) === index
  ).slice(0,5);
  const dialogFix = mergedContributions.find(p => p.repo === 'matraic/m3e' && p.number === 222)!;
  const publicCount = projects.filter(p => p.access === 'public').length;
  const others = projects.filter(p => !featured.includes(p.slug));
  const read = projects.filter(p => p.access === 'private').length;
  return <>
    <section className="hero">
      <div className="hero-text">
        <p className="availability"><span/>{zh ? '正在寻找软件工程与 AI 方向实习' : 'Open to software & AI internships'}</p>
        <h1>{zh ? '你好，我是 ' : 'Hi, I’m '}<span>Polo.</span></h1>
        <p className="role">{zh ? 'AI 应用与后端工程' : 'AI applications & backend engineering'}</p>
        <p className="hero-description">{zh ? '我在莫纳什大学读计算机科学。我做的工具能帮人从财报数字追到原文，把口播稿剪成短片，也能找出两次测试都通过时漏跑的用例。' : 'I study computer science at Monash University. I build tools that trace financial figures to their sources, turn scripts into short films and spot tests that never ran.'}</p>
        <div className="actions">
          <Link prefetch={false} href={collection} className="btn filled">{zh ? '浏览 ' + projects.length + ' 个案例' : 'Explore ' + projects.length + ' case studies'}<ArrowRight/></Link>
          <Link prefetch={false} href={oss} className="btn">{zh ? '开源贡献' : 'Open source'}<ArrowUpRight/></Link>
        </div>
        <div className="quick-demos">
          <span>{zh ? '直接试用' : 'Try in browser'}</span>
          <a href={'/try/?lang='+lang}><MousePointerClick aria-hidden="true"/>{zh?'三道小实验':'Three challenges'}</a>
          {demos.map(p => p.demo && <a key={p.slug} href={demoUrl(lang,p.demo)} target="_blank" rel="noopener noreferrer">
            <CirclePlay aria-hidden="true"/>{p.title[0]}
          </a>)}
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <Image src="/illustrations/desk.svg" alt="" width={625} height={432} loading="eager" fetchPriority="high"/>
      </div>
    </section>
    <section className="demo-strip" aria-label={zh?'三个可以动手试的例子':'Three things to try'}>
      <a href={sixMatchDemo(lang)}>
        <span className="eyebrow">CSV KeyCheck<ArrowUpRight/></span>
        <h2>{zh?'同样是六对，哪两对错了？':'Six matches. Which two are wrong?'}</h2>
        <p>{zh?'比较两种合表规则，逐行核对订单号和地区码。':'Test two joining rules against the original orders and region codes.'}</p>
      </a>
      <a href={expenseDemo}>
        <span className="eyebrow">{zh?'屋檐下 · 合租分账器':'Under One Roof · 中文'}<ArrowUpRight/></span>
        <h2>{zh?'三个人分十元，剩下的一分给谁？':'How do you split ¥10 three ways?'}</h2>
        <p>{zh?'试着分一笔水电费。按整分结算，核对谁该转给谁。':'Split a utility bill to the cent and see who pays whom in this Chinese demo.'}</p>
      </a>
      <a href={pull(dialogFix)}>
        <span className="eyebrow">M3E #222 · {dialogFix.evidence.release?.tag ?? (zh?'已合并':'Merged')}<ArrowUpRight/></span>
        <h2>{zh?'只用键盘，能读完弹窗吗？':'Can you read the dialog with just a keyboard?'}</h2>
        <p>{zh?'查看已合并的修复和两项回归用例，42 个弹窗场景全部通过。':'See the fix and two new regression tests. All 42 dialog scenarios passed.'}</p>
      </a>
    </section>
    <section id="work" className="index-section">
      <SectionTitle label={zh ? '01 / 作品集' : '01 / Portfolio'} title={zh ? '精选项目' : 'Selected work'} href={collection}
        link={zh ? '全部 ' + projects.length + ' 个案例' : 'All ' + projects.length + ' case studies'}/>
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
      <SectionTitle label={zh ? '02 / 开源社区' : '02 / Contributions'} title={zh ? '开源贡献' : 'Open source'} href={oss} link={zh ? '查看全部贡献' : 'All contributions'}/>
      <div className="links work-nav">
        <Link prefetch={false} href={oss + '?category=merged#patches'}>{zh ? mergedContributions.length + ' 个已合并 PR' : mergedContributions.length + ' merged PRs'}<ArrowRight/></Link>
        <Link prefetch={false} href={oss + '?category=projects#patches'}>{zh ? publicCount + ' 个公开项目' : publicCount + ' public projects'}<ArrowRight/></Link>
        <Link prefetch={false} href={oss + '?category=prs#patches'}>{zh ? contributions.length + ' 个外部 PR' : contributions.length + ' upstream PRs'}<ArrowRight/></Link>
        <Link prefetch={false} href={oss + '?category=community#patches'}>{zh ? community.length + ' 条社区记录' : community.length + ' community posts'}<ArrowRight/></Link>
      </div>
      <PRList items={picks} lang={lang}/>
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
