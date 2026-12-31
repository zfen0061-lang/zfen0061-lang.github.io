import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Intro } from '../components/projects';
import { Retrieval, EditExample, RetryExample, ScanInterval } from '../components/experiments';
import { local, github } from '../site';
import type { Localized } from './info';

export function Engineering({lang}: Localized) {
  const zh=lang==='zh';
  return <>
    <Intro label={zh?'可以动手验证的例子':'Interactive examples'} title={zh?'技术笔记':'Engineering notes'}>
      <p>{zh?'从一个具体问题开始。调整检索深度、输入一条草稿，或试着重放同一个请求。每篇都附有原始测试或上游补丁。':'Change the search depth, edit a draft or replay a request. Each example links to the benchmark, patch or acceptance record behind it.'}</p>
    </Intro>
    <nav className="note-nav" aria-label={zh?'笔记目录':'Note index'}>
      <a href="#retrieval">01 / {zh?'证据召回':'Retrieval'}</a>
      <a href="#editor">02 / {zh?'草稿保护':'Editor state'}</a>
      <a href="#retries">03 / {zh?'请求重试':'Retries'}</a>
      <a href="#rea">04 / REA</a>
      <a href="#orca">05 / Orca</a>
    </nav>
    <article className="note" id="retrieval">
      <div>
        <p className="eyebrow">01 / PaperMindAI · {zh?'初版样例':'Original fixture'}</p>
        <h2>{zh?'第一条结果正确，为什么证据还不够？':'What can a perfect first hit miss?'}</h2>
        <p>{zh?'有一道题要求比较两项公交研究。乡村研究没有覆盖周末，城市研究只跟踪了两周。结果第一名找到了乡村研究，城市研究却排在第四名。':'One question asks about two bus studies. The rural study left out weekends. The city study lasted only two weeks. Search found the rural study first and the city study fourth.'}</p>
        <p>{zh?'平均倒数排名只看第一条相关结果。证据召回率则逐题计算必需页面中找回了多少。取前三页时，七题拿到全部证据，一题只找到一半，所以平均值是 93.75%。':'Mean reciprocal rank rewards the first relevant result. Evidence recall checks how many required pages are present. At k = 3, seven questions have all their evidence and one has half. That gives 93.75% mean recall.'}</p>
        <p>{zh?'这组基准只有九页虚构材料和八个问题，适合比较指标的差异。它无法估计真实论文问答的准确率。':'The benchmark uses nine synthetic pages and eight questions. It illustrates a metric blind spot. Measuring answer accuracy on real papers would require a different test.'}</p>
        <p>{zh?'下方互动用的是初版样例。收到维护者反馈后，我把材料改成论文中的方法、结果与局限段落，并记录每份所需证据在引用列表中的位置。新版取前三页有 7 题证据齐全，取前六页则 8 题齐全，但证据精确率从 37.50% 降至 20.83%。':'The interactive example uses the original fixture. After review, I added synthetic methods, results and limitations sections and mapped required pages to citation positions. With the new fixture, increasing k from 3 to 6 covered every required page for 8 questions instead of 7. Evidence precision fell from 37.50% to 20.83%.'}</p>
        <div className="links"><a href="https://github.com/sat-06/PaperMindAI/commit/c9d4dc9f7403b0d05ecdf005d3caf8820756097c">{zh?'已合并的评测工具':'Merged benchmark'}<ArrowUpRight/></a>
          <a href="https://github.com/sat-06/PaperMindAI/pull/44">PR #44<ArrowUpRight/></a>
          <a href="https://github.com/sat-06/PaperMindAI/issues/21#issuecomment-8189896328">{zh?'Linux 复现':'Linux reproduction'}<ArrowUpRight/></a>
          <a href={github+'/PaperMindAI/blob/2dbd751b37e167a39de5e97c4f4468ed47fdc320/backend/scripts/retrieval_cases.json'}>{zh?'标注题集':'Labels'}<ArrowUpRight/></a></div>
      </div>
      <Retrieval lang={lang}/>
    </article>
    <article className="note" id="editor">
      <div>
        <p className="eyebrow">02 / Apache ECharts</p>
        <h2>{zh?'图表刷新时，如何保留未保存的输入？':'What happens to an edit when a chart refreshes?'}</h2>
        <p>{zh?'图表从 10 改成了 20，已经打开的数据视图还停在 10。直接重建编辑器又会丢掉用户刚输入的 15。':'The chart value changed from 10 to 20, yet the open data view still showed 10. Replacing the editor would also erase a user’s unfinished 15.'}</p>
        <p>{zh?'我提交的补丁保留原文本框，并记住上一次写入的值。只有当文本仍与该值相同时，才自动跟随数据更新。五个回归用例中三个在原版失败，补丁版五个全部通过。':'My patch keeps the original text area and remembers the last value written by the chart. It refreshes the text only if it still matches that value. Three of five regression cases failed on the original code. All five passed with the patch.'}</p>
        <div className="links"><a href="https://github.com/apache/echarts/pull/22125">PR #22125<ArrowUpRight/></a><a href={github+'/echarts/blob/e3f858e966e711b2250d1781b664445aa2c333e4/test/ut/spec/component/toolbox/dataView.test.ts'}>{zh?'回归用例':'Regression cases'}<ArrowUpRight/></a></div>
      </div>
      <EditExample lang={lang}/>
    </article>
    <article className="note" id="retries">
      <div>
        <p className="eyebrow">03 / FastAPI × SQLAlchemy</p>
        <h2>{zh?'四个请求同时到达，应该写几次？':'Four requests arrive together. How many writes?'}</h2>
        <p>{zh?'四次请求都来自同一租户、同一课程，使用相同的幂等键。签发事务保存结果，后续重试和重启后的回放都拿到同一响应。最终只有一张证书和一条签发审计。':'All four requests carry the same tenant, course and idempotency key. The issuance transaction saves the result. Later retries, including a replay after restarting the app, receive the same response. One certificate and one audit entry remain.'}</p>
        <p>{zh?'如果重复使用这个键，却换了另一门课程，系统会拒绝并返回 HTTP 409。再重试原课程，首次操作的结果仍然存在。':'Changing the course while reusing the key returns HTTP 409. Retrying the original operation still retrieves its first result.'}</p>
        <div className="links"><a href={github+'/certificate-admin-console/blob/main/ai/verification.md'}>{zh?'验收记录':'Acceptance record'}<ArrowUpRight/></a><Link prefetch={false} href={local(lang,'/projects/certificate-admin-console/')}>{zh?'查看完整案例':'Read the case'}<ArrowRight/></Link></div>
      </div>
      <RetryExample lang={lang}/>
    </article>
    <article className="note" id="rea">
      <div>
        <p className="eyebrow">04 / REA · {zh?'键盘导航':'Keyboard navigation'}</p>
        <h2>{zh?'按 Tab 选中了链接，为什么看不见它？':'Where did the focus ring go?'}</h2>
        <p>{zh?'窗口宽 320 像素、字号放大到 125% 时，印尼语提示会换行。从 FAQ 按 Tab，焦点移到 MIT license，但整条链接都被提示条挡住。滚动到页面底部也看不见它。':'At 320 pixels wide and 125% text, the Indonesian language prompt wraps. Pressing Tab from FAQ focused the MIT license link, but the prompt covered the entire link even at the end of the page.'}</p>
        <p>{zh?'我让提示条按实际高度占位，在长页面上贴住视口底部。修复后，链接底边位于第 331 像素，提示条从第 415 像素开始。回归测试会检查焦点和位置，再点击链接确认跳到许可条款。':'The prompt now reserves its own height and stays near the bottom of long pages. The link ends at y = 331 and the prompt starts at y = 415. The regression test checks focus and clearance, then clicks through to the license.'}</p>
        <div className="links">
          <a href="https://github.com/morluto/rea/pull/26551">REA #26551<ArrowUpRight/></a>
          <a href="https://github.com/morluto/rea/pull/26551/files">{zh?'样式与回归测试':'CSS and regression test'}<ArrowUpRight/></a>
        </div>
      </div>
      <div className="experiment focus-pair">
        <p className="experiment-label">{zh?'按下 Tab 后的同一页脚':'The same footer after Tab'}</p>
        <div className="focus-shots">
          <a href="/evidence/rea-before.png">
            <span>{zh?'修复前':'Before'}</span>
            <Image unoptimized src="/evidence/rea-before.png" width={320} height={540} alt={zh?'换行的印尼语提示遮住了许可链接':'The wrapped prompt hides the license link.'}/>
          </a>
          <a href="/evidence/rea-after.png">
            <span>{zh?'修复后':'After'}</span>
            <Image unoptimized src="/evidence/rea-after.png" width={320} height={540} alt={zh?'MIT license 的蓝色焦点框完整显示在提示条上方':'The blue focus ring around MIT license clears the prompt.'}/>
          </a>
        </div>
        <p className="fine">320 × 540 · 125% · id-ID · {zh?'点击任一截图查看原图。':'Open either screenshot at full size.'}</p>
      </div>
    </article>
    <article className="note" id="orca">
      <div>
        <p className="eyebrow">05 / Orca · {zh?'Git 调度':'Git scheduling'}</p>
        <h2>{zh?'工作区列表能复用多久？':'How long can a workspace list be reused?'}</h2>
        <p>{zh?'一位用户在同一台虚拟机上运行多个代理，管理约 1,860 个工作区。我给 Git 任务增加了可选的总并发上限，并允许管理员延长工作区列表的复用时间。两项设置默认都不生效。':'A user ran multiple agents with about 1,860 workspaces on one VM. I proposed a shared limit on concurrent Git operations and a longer interval for reusing successful listings. Both settings are opt-in.'}</p>
        <p>{zh?'列表还能用，不代表通知过滤所依据的分支信息仍然可靠。评审指出，第 31 秒读缓存时可能错过验证。我保留了隐藏工作区通知所需的较短检查周期，避免把未经核实的记录当成新数据。':'At 31 seconds a cached list can still be useful while the branch information used to filter notifications needs checking. After review, I kept the shorter verification schedule when alerts for hidden workspaces are muted.'}</p>
        <div className="links">
          <a href="https://github.com/stablyai/orca/issues/86002">{zh?'用户需求':'User report'} #86002<ArrowUpRight/></a>
          <a href="https://github.com/stablyai/orca/pull/93592">Orca #93592<ArrowUpRight/></a>
          <a href="https://github.com/stablyai/orca/pull/93592#discussion_r5090543100">{zh?'评审意见':'Review thread'}<ArrowUpRight/></a>
        </div>
      </div>
      <ScanInterval lang={lang}/>
    </article>
  </>;
}
