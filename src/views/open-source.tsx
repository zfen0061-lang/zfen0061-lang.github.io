import Link from 'next/link';
import { ArrowRight, ArrowUpRight, GitMerge } from 'lucide-react';
import { Intro } from '../components/projects';
import { ContributionBrowser } from '../components/filters';
import { contributions, pull } from '../contributions';
import { github, local, submissions } from '../site';
import type { Localized } from './info';

export function OpenSource({lang}: Localized) {
  const zh = lang === 'zh';
  const count = contributions.length;
  const mergedCount = contributions.filter(c => c.merged).length;
  const merged = contributions.find(c=>c.repo==='matraic/m3e')!;
  return <>
    <Intro label={zh?'公开的上游工作':'Upstream work'} title={zh?'开源贡献':'Open source'}>
      <p>{zh ? '这里收录了我向开源项目提交的 ' + count + ' 个公开 PR，其中 ' + mergedCount + ' 个已合并。这里记录了每个改动解决的问题，以及对应的代码和评审讨论。' : 'A selection of ' + count + ' public pull requests to other projects, with ' + mergedCount + ' merged so far. Each entry links the problem to the proposed change and the review.'}</p>
    </Intro>
    <section className="merge-feature">
      <div className="merge-copy">
        <span className="pr-status merged"><GitMerge/> {zh?'已合并至主分支':'Merged upstream'}</span>
        <h2>{zh?'键盘可以到达按钮，却读不到正文。':'The footer was reachable. The message wasn’t.'}</h2>
        <p>{zh?'M3E 的长弹窗中，键盘焦点会跳过滚动正文，直接落在底部按钮上。补丁只在正文溢出且内部没有其他可聚焦元素时加入一个 Tab 停靠点。两个新增场景在原版中失败，修复后 Chromium 下的 42 个弹窗场景全部通过。':'In a long M3E dialog, focus jumped straight to a footer button. The fix adds a tab stop only when the message overflows and has no tabbable child. Both new scenarios failed on the original build. All 42 Chromium dialog scenarios passed with the patch.'}</p>
        <div className="links">
          <a href={pull(merged)}>M3E #222<ArrowUpRight/></a>
          <a href="https://github.com/matraic/m3e/commit/57753340d6376dea0452f96e9f01eb8eba4c79c9">{zh?'上游提交':'Commit on main'}<ArrowUpRight/></a>
          <a href={pull(merged)+'#issuecomment-8195826935'}>{zh?'维护者反馈':'Maintainer feedback'}<ArrowUpRight/></a>
        </div>
      </div>
      <div className="keys-picture" aria-hidden="true">
        <div className="keyboard-demo"><kbd>Tab</kbd><span>→</span><kbd>PgDn</kbd></div>
        <div className="sample-dialog"><i/><i/><i/><i/><i/><i/><i/><div/></div>
      </div>
    </section>
    <div className="section-head" id="patches"><h2>{zh?'贡献索引':'Patch index'}</h2>
      <a className="text-link" href={submissions}>{zh?'最新 PR':'Latest on GitHub'}<ArrowUpRight/></a></div>
    <p className="explain">{zh?'可按领域或合并状态筛选，也可以搜索仓库名和 PR 编号。部分实现和回归测试使用了 OpenAI Codex 辅助。':'Filter by discipline or merged status, or search by repository and PR number. OpenAI Codex assisted with implementation and testing on several of these patches.'}</p>
    <ContributionBrowser lang={lang}/>
    <div className="under-grid"><a className="text-link" href={github+'#contributions'}>{zh?'GitHub 贡献日历':'GitHub activity'}<ArrowUpRight/></a>
      <Link prefetch={false} href={local(lang,'/engineering/')} className="text-link">{zh?'交互式技术笔记':'Interactive notes'}<ArrowRight/></Link>
    </div>
  </>;
}
