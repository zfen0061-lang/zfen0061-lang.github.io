import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Intro } from '../components/projects';
import { github, local, say, submissions } from '../site';
import { projects, repoUrl } from '../projects';
import type { Localized } from './info';

export function About({lang}: Localized) {
  const zh = lang === 'zh';
  const entries = [
    {title:zh?'量化研究与验证':'Quantitative research', stack:'Python · DuckDB · Parquet · NumPy · LightGBM · Optuna', slug:'quantlab',
      text:zh?'把自然语言研究假设拆解为可执行条件，按时点截断训练样本。再改变未来标签、重新训练，检查当时的判断是否被影响。':'I compile research hypotheses into rules, limit each training window to available outcomes and rerun experiments with unseen labels changed.'},
    {title:zh?'财报 RAG 与数据迁移':'Financial RAG & migration', stack:'MySQL 8.4 · Chroma · LlamaIndex · FastEmbed · SQLAlchemy · Alembic', slug:'knowledgeops-ai',
      text:zh?'结合全文和向量检索，用倒数排名融合与可选重排定位出处。两轮迁移逐条核对索引关系、文本块与财务事实，复用已有向量。':'I combine full-text and vector retrieval with reciprocal rank fusion and optional reranking. I reconciled index relationships, chunks and facts through two database migrations.'},
    {title:zh?'自动剪辑与媒体处理':'Automated editing & media', stack:'Flask · JavaScript · FFmpeg · ffprobe · Pillow', slug:'framecue-studio',
      text:zh?'从创作需求和 1–10 张照片生成可修改分镜，或根据阅读量切分原稿。字幕、混音和封面跟随同一稿件，方便继续编辑与导出。':'I turn a brief and photos into an editable shot sequence. Captions, the audio mix, the cover and the exported video share one script.'},
    {title:zh?'智能体与招聘工作流':'Agent workflows', stack:'LangGraph · Pydantic · Playwright · Chrome Extension · DeepSeek · Qwen', slug:'job-gap-agent',
      text:zh?'工作流支持检查点恢复和输入指纹校验，岗位匹配保留证据。桌面投递助手将平台登录、岗位选择和沟通确认留给求职者。':'Checkpoints and input fingerprints let the workflow resume with the right résumé. Candidates can inspect the evidence, select roles and confirm outreach.'},
    {title:zh?'版本控制与异步渲染':'Revision control & rendering', stack:'FastAPI · PostgreSQL 17 · JSONB · React 19 · Qwen3-4B · Kokoro', slug:'frameflow-studio',
      text:zh?'用追加式 JSONB 修订保存分镜，渲染任务绑定具体版本，行锁保护并发更新。对每句配音做时长检查，超时能定位回原稿。':'Append-only JSONB revisions bind each render to a specific cut. Row locks protect updates and sentence-level timing identifies narration that needs editing.'},
    {title:zh?'调度与流式服务':'Scheduling & streaming', stack:'Go · WebAssembly · HTTP · SSE', slug:'queueweave-llm',
      text:zh?'把相同请求交给不同调度策略，比较响应达标数、拒绝数与长尾等待。另用本机流式服务验证取消和慢客户端行为。':'I compare first-output deadlines, rejections and tail latency using identical arrival sequences. Separate streaming checks cover cancellation and slow readers.'},
    {title:zh?'开发工具与测试验证':'Developer tools & test evidence', stack:'Python · pytest · pytest-xdist · HTML · JSON', slug:'pytest-rollcall',
      text:zh?'用完整用例 ID 区分重复、漏跑与跳过，跟踪源码与环境变化。补跑后，在两个真实包上把每项结果和一次独立全量执行对照。':'I reconcile test selections by exact node ID and track changes to measured files. I checked each result against fresh full runs on two Python packages.'},
    {title:zh?'后端可靠性':'Backend reliability', stack:'FastAPI · SQLAlchemy Core · React · TypeScript', slug:'certificate-admin-console',
      text:zh?'模拟响应丢失、并发重试和进程重启，检查证书和审计只写入一次。在导出 10 万行数据期间验证其他查询仍可完成。':'I replay concurrent and delayed requests across restarts to check single issuance and audit behavior. I also test reads while exporting 100,000 rows.'},
    {title:zh?'数据一致性与端到端验证':'Data integrity & browser testing', stack:'PostgreSQL · Express 5 · TypeScript · Zod · Playwright', slug:'fitwise',
      text:zh?'连接池、行锁与版本检查配合，避免旧标签页覆盖新数据。浏览器测试覆盖多步测评、刷新恢复、桌面和手机交互。':'I combine transaction-scoped row locks with version checks to protect edits across tabs. Browser tests cover navigation and recovery on desktop and mobile.'},
    {title:zh?'电商订单与事务':'Commerce & transactions', stack:'Java · Spring Boot · JDBC · H2 · Vue 3', slug:'xiangye-platform',
      text:zh?'验证最后一件商品的并发争抢、订单完整回滚和角色隔离，确保不同身份能操作的订单范围清楚可查。':'I test reservations for the final item, order rollback and role boundaries across customers, sellers and administrators.'},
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
