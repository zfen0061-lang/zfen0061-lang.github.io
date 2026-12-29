import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Intro } from '../components/projects';
import { github, local, say, submissions } from '../site';
import { projects, repoUrl } from '../projects';
import type { Localized } from './info';

export function About({lang}: Localized) {
  const zh = lang === 'zh';
  const entries = [
    {title: zh?'检索与评测':'Retrieval & evaluation', stack:'Python · Chroma · MySQL · FAISS', slug:'knowledgeops-ai',
      text:zh?'从带引用的财报问答，到小样本离线评测。我会检查每个问题需要的材料是否都能找到。':'I test whether a search result includes all the sources needed to answer a question, from financial filings to a small offline benchmark.'},
    {title: zh?'应用工作流':'Application workflows',stack:'Flask · LangGraph · Pydantic · SQLite',slug:'job-gap-agent',
      text:zh?'将岗位原文、候选人经历和改写建议分开，保留人能复查和拒绝的步骤。':'For a résumé assistant, I keep requirements, confirmed experience and suggested edits separate so the applicant can review each change.'},
    {title: zh?'调度与流式服务':'Scheduling & streaming', stack:'Go · WebAssembly · HTTP · SSE', slug:'queueweave-llm',
      text:zh?'把相同请求放进不同的队列策略里。比较响应达标数、拒绝数和长尾等待，再单独验证流式服务的取消和背压。':'I compare first-output deadlines, rejections and tail latency on identical arrival sequences. Separate streaming checks cover cancellation and slow readers.'},
    {title: zh?'后端可靠性':'Backend reliability', stack:'FastAPI · Spring Boot · Express · SQL',slug:'certificate-admin-console',
      text:zh?'我喜欢复现“响应丢了怎么办”。从幂等签发和乐观并发控制，到不同租户的数据隔离。':'I like testing what happens when a response is lost. That leads to idempotency keys, revision checks and isolation between tenants.'},
    {title: zh?'界面与验证':'Interfaces & testing', stack:'TypeScript · React · Vue · Playwright',slug:'fitwise',
      text:zh?'键盘能否操作、手机上会不会溢出、刷新还能否继续，这些问题可以写成浏览器测试。':'I use browser tests to check keyboard access, narrow screens and the ability to resume a partially completed form after a refresh.'},
    {title: zh?'音视频与渲染':'Media & rendering',stack:'Canvas · FFmpeg · JavaScript · Node.js',slug:'framecue-studio',
      text:zh?'短视频工作台和策略游戏都要把时间轴与界面分开。用户应该可以回到某一镜，或在相同规则下重放一场战斗。':'A video editor and a strategy game both need a timeline that survives a change of view. I keep the underlying model separate from rendering.'},
  ];
  return <>
    <Intro label={zh?'关于我':'About me'} title={zh?'你好，我是 Polo':'Hi, I’m Polo'}>
      <p>{zh?'我在莫纳什大学学习计算机科学，正在寻找软件工程和 AI 方向的实习。做项目时，我尤其关注出错之后用户还能看见什么、怎样恢复。':'I study Computer Science at Monash University and I’m looking for software and AI engineering internships. I’m especially interested in what people can inspect and recover when a system gets something wrong.'}</p>
    </Intro>
    <div className="section-head"><h2>{zh?'技术栈与实践':'Tools in practice'}</h2></div>
    <div className="skill-rows">{entries.map(row=>{
      const item=projects.find(p=>p.slug===row.slug)!;
      return <section key={row.slug}><div><h3>{row.title}</h3><p className="mono">{row.stack}</p></div><div><p>{row.text}</p>
        <Link prefetch={false} className="text-link" href={local(lang,'/projects/'+item.slug+'/')}>{say(lang,item.title)}<ArrowRight/></Link></div>
      </section>;
    })}</div>
    <div className="actions"><Link prefetch={false} className="btn filled" href={local(lang,'/contact/')}>{zh?'联系我':'Contact'}<ArrowRight/></Link>
      <a className="btn" href={submissions}>{zh?'公开 PR':'Public pull requests'}<ArrowUpRight/></a></div>
  </>;
}

export function Contact({lang}: Localized) {
  const zh = lang==='zh';
  return <>
    <Intro label={zh?'联系与合作':'Contact'} title={zh?'欢迎交流':'Let’s talk'}>
      <p>{zh?'我正在寻找软件和 AI 工程实习。可以从我的 GitHub 主页查看公开资料、近期项目和贡献记录。':'I’m open to software and AI engineering internships. My GitHub profile is the best place to find my public details, recent work and contributions.'}</p>
    </Intro>
    <div className="actions contact-actions"><a className="btn filled" href={github}>@zfen0061-lang<ArrowUpRight/></a>
      <Link prefetch={false} className="btn" href={local(lang,'/about/')}>{zh?'技术栈与实践':'Tools in practice'}<ArrowRight/></Link></div>
    <div className="section-head"><h2>{zh?'公开项目反馈':'Project feedback'}</h2></div>
    <p className="explain">{zh?'遇到可复现的问题？请选择项目，在对应仓库中提供步骤、预期和实际结果。请先移除个人数据、凭据和账户信息。':'Found a reproducible bug? Choose its issue tracker and include the steps, expected behavior and actual result. Remove personal details and credentials first.'}</p>
    <div className="issue-links">{projects.filter(p=>p.access==='public').map(p=>
      <a key={p.slug} href={repoUrl(p)+'/issues'}>{say(lang,p.title)}<ArrowUpRight/></a>)}</div>
  </>;
}
