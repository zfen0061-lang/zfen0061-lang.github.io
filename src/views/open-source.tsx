import Link from 'next/link';
import { ArrowRight, ArrowUpRight, GitMerge } from 'lucide-react';
import { Intro } from '../components/projects';
import { ContributionBrowser } from '../components/filters';
import { projects } from '../projects';
import { community, contributions, mergedContributions, observedOn, pull, stages, states } from '../contributions';
import { github, local, say, submissions } from '../site';
import type { Localized } from './info';

export function OpenSource({lang}: Localized) {
  const zh = lang === 'zh';
  const count = contributions.length;
  const ownCount = projects.filter(p => p.access === 'public').length;
  const dialogFix = mergedContributions.find(c=>c.repo==='matraic/m3e' && c.number===222)!;
  const release = dialogFix.evidence.release;
  return <>
    <Intro label={zh?'作品与协作':'Projects and collaboration'} title={zh?'开源贡献':'Open source'}>
      <p>{zh
        ? `我向其他项目提交了 ${count} 个 PR，其中 ${mergedContributions.length} 个已合入主分支。这里也收录了 ${ownCount} 个公开项目和 ${community.length} 条社区记录。`
        : `Maintainers merged ${mergedContributions.length} of my ${count} upstream pull requests. Explore those changes alongside ${ownCount} public projects and ${community.length} community posts.`}</p>
      <nav aria-label={zh?'按进度筛选外部 PR':'Filter upstream pull requests by stage'} className="pr-summary">
        {stages.map(stage => {
          const total = contributions.filter(p=>p.state===stage).length;
          const label = say(lang,states[stage]);
          return total ? <a key={stage} href={'?category='+stage+'#patches'} className={'stage-link '+stage}>
            <span>{label}<ArrowRight aria-hidden="true"/></span><strong>{total}</strong>
          </a> : <div key={stage} className={'stage-link '+stage}><span>{label}</span><strong>0</strong></div>;
        })}
      </nav>
      <div className="links merged-index">
        <span className="pr-status merged"><GitMerge aria-hidden="true"/>{zh?'已合并':'Merged'}</span>
        {mergedContributions.map(p=><a key={pull(p)} href={pull(p)}>{p.project} #{p.number}<ArrowUpRight aria-hidden="true"/></a>)}
      </div>
      <div className="links">
        <a href={local(lang,'/open-source/')+'#patches'}>{zh?'全部记录':'All contributions'}<ArrowRight/></a>
        <a href={'/try/?lang='+lang}>{zh?'三道小实验':'Three challenges'}<ArrowRight/></a>
        <a href="?category=projects#patches">{zh?'全部公开项目':'Public projects'}<ArrowRight/></a>
        <a href="?category=community#patches">{zh?'社区记录':'Community posts'}<ArrowRight/></a>
        <a href={github+'#contributions'}>{zh?'GitHub 贡献日历':'GitHub calendar'}<ArrowUpRight/></a>
      </div>
    </Intro>
    <section className="merge-feature">
      <div className="merge-copy">
        <span className="pr-status merged"><GitMerge/> {zh?'已合并至主分支':'Merged upstream'}</span>
        <h2>{zh?'让键盘用户读完长弹窗':'Scrolling a long dialog by keyboard'}</h2>
        <p>{zh?'M3E 的长弹窗中，键盘焦点会跳过滚动正文，直接落在底部按钮上。补丁只在正文溢出且内部没有其他可聚焦元素时加入一个 Tab 停靠点。两个新增场景在原版中失败，修复后 Chromium 下的 42 个弹窗场景全部通过。':'In a long M3E dialog, focus jumped straight to a footer button. The fix adds a tab stop only when the message overflows and has no tabbable child. Both new scenarios failed on the original build. All 42 Chromium dialog scenarios passed with the patch.'}</p>
        <div className="links">
          <a href={pull(dialogFix)}>M3E #222<ArrowUpRight/></a>
          {release && <a href={release.url}>{release.tag} · {zh?'首次贡献者署名':'First-time contributor credit'}<ArrowUpRight/></a>}
          <a href={dialogFix.evidence.commit}>{zh?'上游提交':'Commit on main'}<ArrowUpRight/></a>
          <a href={pull(dialogFix)+'#issuecomment-8195826935'}>{zh?'维护者反馈':'Maintainer feedback'}<ArrowUpRight/></a>
        </div>
      </div>
      <div className="keys-picture" aria-hidden="true">
        <div className="keyboard-demo"><kbd>Tab</kbd><span>→</span><kbd>PgDn</kbd></div>
        <div className="sample-dialog"><i/><i/><i/><i/><i/><i/><i/><div/></div>
      </div>
    </section>
    <section className="report-callout" id="notification-report">
      <div>
        <p className="eyebrow">{zh?'问题复现 · 已提交 Issue':'Bug report · Filed upstream'}</p>
        <h2>{zh?'只多一条记录，为什么通知就送不到了？':'How can one more record silence a notification?'}</h2>
        <p>{zh?'我在 QwenPaw 提交了一组离线对照。排在有效通知之前的失效记录从 499 条增至 500 条后，连续三轮都没有发出这条通知。调度器只查看最新的 500 条记录，较早的有效任务始终进不了候选列表。':'My report compares two offline runs of the QwenPaw notification scheduler. When the number of newer records for missing chats rose from 499 to 500, the valid task fell outside the lookup window. It still had no delivery after three passes.'}</p>
        <p className="report-scope">{zh?'我用 AI 编程助手和合成数据复现了问题。Fourfire-lee 提交了修复提案，并为 500 条失效记录的场景加入回归测试。':'I used an AI coding assistant to reproduce the issue with synthetic data. Fourfire-lee proposed a fix and added a regression test with 500 records for missing chats.'}</p>
        <div className="links">
          <a href="https://github.com/agentscope-ai/QwenPaw/issues/9554">{zh?'我的报告 #9554':'My report #9554'}<ArrowUpRight/></a>
          <a href="https://github.com/agentscope-ai/QwenPaw/pull/9560">{zh?'Fourfire-lee 的提案 #9560':'PR #9560 by Fourfire-lee'}<ArrowUpRight/></a>
          <span className="mono">★ 38,863 {zh?'上游星标':'upstream stars'} · <time dateTime={observedOn}>{observedOn}</time></span>
        </div>
      </div>
      <table>
        <caption>{zh?'三轮检查后的结果':'After three passes'}</caption>
        <thead><tr><th scope="col">{zh?'失效记录':'Missing-chat records'}</th><th scope="col">{zh?'成功送达':'Deliveries'}</th></tr></thead>
        <tbody>{[[499,1],[500,0],[1999,0]].map(([size,sent])=><tr key={size}><th scope="row">{size.toLocaleString('en-US')}</th><td>{sent}</td></tr>)}</tbody>
      </table>
    </section>
    <div className="section-head" id="patches"><h2>{zh?'贡献索引':'All contributions'}</h2>
      <a className="text-link" href={submissions}>{zh?'最新 PR':'Latest on GitHub'}<ArrowUpRight/></a></div>
    <p className="explain">{zh?'已合并的 PR 排在最前，并附主分支提交。标有 in-review 的开放 PR 单列为评审中。已关闭且未合并的提案排在末尾，附维护者的说明。各组按上游星数降序排列。部分实现和回归测试使用了 OpenAI Codex 辅助。':'Merged PRs come first and link to the main branch. “In review” covers open PRs labeled in-review. Proposals closed without a merge appear last with the maintainer’s decision. Each group is sorted by upstream stars. OpenAI Codex assisted with implementation and testing on several of these patches.'}</p>
    <ContributionBrowser lang={lang}/>
    <div className="under-grid"><a className="text-link" href="https://github.com/sat-06/PaperMindAI/pull/44#pullrequestreview-6570940210">{zh?'PaperMindAI 批准记录':'PaperMindAI approval'}<ArrowUpRight/></a>
      <Link prefetch={false} href={local(lang,'/engineering/')} className="text-link">{zh?'交互式技术笔记':'Interactive notes'}<ArrowRight/></Link>
    </div>
  </>;
}
