import { github, type Words } from './site';

export const fields = {
  intelligence: ['AI & research', 'AI 与研究'],
  studio: ['Creative tools', '创作工具'],
  systems: ['Backend systems', '后端系统'],
  interactive: ['Interactive', '交互与游戏'],
} satisfies Record<string, Words>;

export interface Project {
  slug: string;
  title: Words;
  repo: string;
  access: 'public' | 'private';
  field: keyof typeof fields;
  stage: Words;
  summary: Words;
  lead: Words;
  stack: string[];
  flow: Words[];
  sections: [Words, Words][];
  finding: Words;
  resources?: [Words, string][];
  demo?: [Words, string];
  screenshot?: { src: string; alt: Words; width: number; height: number };
}

export const repoUrl = (p: Project) => github + '/' + p.repo;
export const projects: Project[] = [
  {
    slug: 'quantlab', repo: 'QuantLab', title: ['QuantLab', 'QuantLab 量化实验室'],
    access: 'private', field: 'intelligence', stage: ['In development', '持续开发'],
    summary: ['Trace a research idea through a daily simulation, then follow a frozen rule with paper trades.', '把研究假设变成可复核的逐日模拟，冻结规则后继续做前瞻观察。'],
    lead: ['A chart can tell you how a simulation ended. QuantLab lets you ask why the balance changed on a particular day. Follow the signal to the simulated order, check the cash ledger, and compare the result with a reference portfolio.', '回测曲线能说明最后发生了什么。如果想知道某一天的余额为什么变了，可以从信号一路查到模拟委托、现金账本、持仓和对照组合。'],
    stack: ['Python', 'JavaScript', 'SQLite', 'DuckDB'],
    flow: [['State a hypothesis','写下假设'], ['Run a replay','历史回放'], ['Inspect the ledger','逐笔对账'], ['Track a fixed rule','冻结后观察']],
    finding: ['A short synthetic ledger makes an order easy to audit. The larger historical experiments keep the eligible sample separate from the broader market browser.', '短周期合成账本可逐笔手算核对。历史实验会区分可浏览的行情范围和经过核验、能用于模拟的样本。'],
    sections: [
      [['From a sentence to a rule', '从一句话到可核对的规则'], ['A constrained parser turns supported phrases into conditions for review. If a condition is incomplete, the workbench asks for clarification before saving an experiment.', '解析器把支持的自然语言表达拆成可检查的条件。遇到条件不完整或超出支持范围时，先提示修改，再保存实验。']],
      [['Separate decisions from fills', '把信号和成交分开'], ['The simulation distinguishes a decision made at the close from a possible fill on a later session. Cash, sellable holdings, costs and corporate actions are recorded separately so a rejected order can be explained.', '模拟区分收盘后的判断和后续交易日可能发生的成交。现金、可卖数量、成本和公司行动分别记录，能追踪一笔委托为何未成交。']],
      [['Keep the original experiment', '保留当时的假设'], ['Changing an assumption creates another version. A fixed version can then be followed prospectively and compared with a benchmark. The application runs research and paper simulations without a broker connection.', '修改假设会留下新版本。冻结后可以在后续日期继续做模拟跟踪，和基准逐日比较。当前系统用于本地研究与模拟，没有连接券商。']],
    ],
  },
  {
    slug: 'knowledgeops-ai', repo: 'KnowledgeOps-AI', title: ['KnowledgeOps AI', 'KnowledgeOps AI'],
    access: 'private', field: 'intelligence', stage: ['Research workbench', '研究工作台'],
    summary: ['Compare earnings with cash flow, then trace the figures back to the original filings.', '把同行的利润和现金流放在同一报告期比较，再沿引用回到财报原文。'],
    lead: ['Did cash flow keep up with earnings? Built on Kotaemon, this workbench lets a researcher compare up to four A-share or US companies in the same market, choose a period and follow an answer back to the filing.', '利润涨了，经营现金流跟上了吗？我在 Kotaemon 基础上开发了财报研究工作台。在 A 股或美股的同一市场选出最多四家公司，统一报告期后横向比较，还能带着问题回到财报原文。'],
    stack: ['Python', 'MySQL', 'Chroma', 'RAG', 'SQL'],
    flow: [['Match peers','选择同行'], ['Align quarters','对齐报告期'], ['Retrieve passages','检索原文'], ['Check citations','核对引用']],
    finding: ['Top-five evidence hits rose from 32/36 to 34/36 in a historical replay. On a separate 24-question pilot, both versions scored 11/24.', '历史回放中，前五条结果命中证据的题数从 32/36 提升至 34/36。另取不同公司的 24 题试测，两版均为 11/24。'],
    sections: [
      [['A quarter can come from two reports', '一个季度可能对应两份报告'], ['When only year-to-date numbers are available, a standalone quarter can be derived by subtraction. The interface labels that calculation and keeps both cumulative reports available for inspection.', '当披露值是年初至今的累计数时，用两个期间的差额推算单季。界面标出推算值，同时保留前后两份累计报告，读者可以核对单位与口径。']],
      [['Finding the passage', '如何找到支持答案的段落'], ['Chroma finds passages by meaning. MySQL full-text search finds the exact terms. Reciprocal rank fusion combines their rankings before an optional reranking pass. Answers retain the report period and cited passages.', 'Chroma 按语义找相近段落，MySQL 全文检索抓准确术语。用倒数排名融合合并候选，再按需重排。答案保留报告期和原文出处。']],
      [['Checking unfamiliar companies', '换一批公司重新检验'], ['The table-aware experiment improved the historical replay but that gain did not carry over to the five-issuer FinanceBench pilot. Both results belong beside the demo. Financial rules and historical simulations run in Python. The model has no order interface.', '加入表格识别后，历史题集的命中率提高了。在另选五家公司的 FinanceBench 小样本中，优势没有复现。财务规则和历史模拟由 Python 计算，模型没有下单接口。']],
    ],
  },
  {
    slug: 'queueweave-llm', repo: 'queueweave-llm', title: ['QueueWeave LLM', 'QueueWeave LLM'],
    access: 'public', field: 'systems', stage: ['Interactive lab', '交互实验'],
    summary: ['Replay 3,921 arrivals with different schedulers. See who gets a fast first token and who is rejected.', '用同一组 3,921 个请求比较调度策略，观察谁能更快收到首个输出，谁会被拒绝。'],
    lead: ['A limited pool of workers serves chat and code requests. Can a scheduler deliver more first outputs within 500 ms while keeping at least as many chat hits as FIFO? Change the weights in the playground and follow the cost of each choice.', '对话和代码请求共享有限的工作线程。在不减少对话达标数的前提下，能否让更多请求在 500 毫秒内收到首次输出？在浏览器里调节权重，观察选择的代价。'],
    stack: ['Go', 'WebAssembly', 'SSE', 'HTTP'],
    flow: [['Replay arrivals','重放请求'], ['Set weights','分配权重'], ['Schedule work','调度任务'], ['Compare costs','比较代价']],
    finding: ['On a later block, the selected policy gained 457 hits over FIFO. It also rejected 108 more requests, and the p95 time to first output for completed requests rose from 4,215 to 9,019 ms.', '在后续验证窗口，选出的策略比 FIFO 多达标 457 次，也多拒绝 108 次。完成请求的首个输出耗时 P95 从 4,215 毫秒升至 9,019 毫秒。'],
    sections: [
      [['Hold the arrivals fixed', '保持到达序列一致'], ['The browser, CLI and local service share a Go scheduler. Each policy sees the same public Azure arrival times and token counts. Service durations are simulated. A hit requires a timely first output and eventual completion.', '浏览器、命令行和本机服务共用 Go 调度内核。不同策略重放相同的 Azure 公开到达时间与词元数，服务时长由公式模拟。首次输出在时限内且最终完成，才算一次达标。']],
      [['Whose latency improves?', '谁得到了更快的响应？'], ['Equal-weight deficit round robin gave 1,709 total hits, but only 888 chat hits. FIFO gave 1,037 chat hits. A 24 to 1 weight chosen on earlier data reached 1,500 chat hits and 1,644 total in the later window. The extra rejections and longer tail matter too.', '等权赤字轮询一共达标 1,709 次，但对话只有 888 次，低于 FIFO 的 1,037 次。用更早窗口选出的 24 比 1 权重，在验证窗口达到 1,500 次对话达标、总计 1,644 次。对比时还要计入拒绝数和长尾时延。']],
      [['Separate replay from streaming', '分开验证调度与流式传输'], ['The browser replay runs as WebAssembly. A separate loopback service streams numbered events with SSE to exercise cancellation, overload and slow readers. These experiments measure queue behavior under stated assumptions. They provide no GPU throughput estimate.', '浏览器用 WebAssembly 运行回放。另一个本机服务通过 SSE 传输编号事件，测试取消、过载和慢客户端。实验说明给定假设下的排队行为，不能用于推断 GPU 吞吐。']],
    ],
    demo: [['Try the scheduler','调度实验'], 'https://zfen0061-lang.github.io/queueweave-llm/'],
    resources: [[['Results','实验记录'], '/blob/main/docs/verification.md'], [['Decision table','候选策略'], '/blob/main/evidence/decision.txt']],
  },
  {
    slug: 'framecue-studio', repo: 'FrameCue-Studio', title: ['FrameCue Studio', '镜序 FrameCue'],
    access: 'public', field: 'studio', stage: ['Local app', '本机应用'],
    summary: ['Turn a set of photos into a narrated storyboard and render the edit locally.', '把一组照片整理成口播和分镜，逐镜审稿，在本机预览并导出短片。'],
    lead: ['Start with the coffee example or bring up to ten photos. A creator can rewrite a line, swap a shot or adjust its duration before rendering an MP4 on the same machine.', '从咖啡示例开始，也可以带上自己的 1 到 10 张照片。创作者能修改一句口播、替换一个画面或调整时长，在同一台电脑上完成预览和 MP4 导出。'],
    stack: ['Python', 'JavaScript', 'FFmpeg', 'ffprobe'],
    flow: [['Find references','寻找选题'], ['Choose photos','选择照片'], ['Edit the script','审核分镜'], ['Render MP4','本机成片']],
    finding: ['The bundled index holds 5,416 references from three platforms. A creator can browse it offline and take a draft all the way to a local render.', '随版收录三个平台的 5,416 条作品索引。断网时也能查选题，用规则起稿并在本机剪辑导出。'],
    sections: [
      [['A reference is a starting point', '参考作品如何变成选题'], ['The reference browser filters by platform, category and date. Each entry keeps its source context because view counts and update times vary across platforms. The creator supplies the story and media.', '选题库按平台、行业和日期筛选。不同来源的更新时间和指标各异，保留来源信息便于回看。创作者再补充自己的经历、场景与素材。']],
      [['An editable cut', '先让每一镜都能修改'], ['The script has a narrator, a scene and a point of view. Matching lines to selected photos turns it into a shot list. One timing change can stay local to the shot being reviewed.', '先确定讲述者、拍摄场景和想表达的事，再把第一人称台词对应到照片。审稿时可以只改一镜的画面、文字和时长。']],
      [['Where the work runs', '本机和云端的边界'], ['Rule-based drafting and editing work locally. FFmpeg and ffprobe handle the final export. Cloud image analysis and generation require separate configuration and are optional.', '规则起稿与基础剪辑在本机运行。最终导出依赖 FFmpeg 和 ffprobe。云端识图和视频生成由使用者单独配置。']],
    ],
    resources: [[['Module checks','模块验收记录'], '/blob/main/网页端/studio/模块审查与测试.md'], [['Creator guide','工作台试用指南'], '/blob/main/网页端/studio/团队试用.md']],
  },
  {
    slug: 'certificate-admin-console', repo: 'certificate-admin-console', title: ['Certificate Admin Console', '证书管理控制台'],
    access: 'public', field: 'systems', stage: ['Tested prototype', '已验收原型'],
    summary: ['Issue training certificates once, even when four requests arrive at the same time.', '四个并发请求、一次重试和一次重启回放，最终只签发一张证书。'],
    lead: ['When an administrator clicks twice or an HTTP response gets lost, the system still needs one certificate and one audit entry. This multi-tenant assessment project follows that operation from a React console to a persistent SQLite record.', '管理员连续点击签发，或者服务端已成功写入却丢了响应，系统仍应只生成一张证书和一条审计记录。这个多租户考核项目把操作从 React 控制台一直追踪到 SQLite。'],
    stack: ['FastAPI', 'React', 'TypeScript', 'SQLite', 'SQLAlchemy'],
    flow: [['Scope the tenant','确认租户'], ['Check the key','核对请求键'], ['Issue once','签发并记账'], ['Replay the result','回放同一结果']],
    finding: ['Four simultaneous requests, a later retry and a replay after restart produced one certificate and one issuance audit record.', '四次并发请求、稍后的重试和重启后的回放返回同一结果。数据库只新增一张证书和一条签发审计。'],
    sections: [
      [['One operation, one result', '让重试拿到原结果'], ['The same key and course replay the original response. Reusing the key for a different course returns HTTP 409. The first response remains available for a correct retry.', '相同请求键与课程组合可以回放首次响应。如果同一键被拿去签发另一门课程，接口返回 HTTP 409，原操作仍可以正确重试。']],
      [['Two tenants, two local dates', '同一时刻，两种本地日期'], ['The demo uses Sydney and Perth. The same instant can fall on different local dates. List, detail and CSV views have to agree within each tenant, and neither administrator can issue or revoke across the boundary.', '同一 UTC 时刻，在悉尼已进入次日，珀斯仍是前一天。列表、详情和导出都使用各自时区。跨租户请求不能修改证书或审计记录。']],
      [['An export under load', '导出时仍可查询'], ['A test held a 100,000-row stream open while a list request completed. It then repeated the export and checked order and every byte. The two files matched. The demo uses test administrator identities.', '验收时让 10 万行 CSV 保持流式输出，同时完成列表请求，再做第二次导出。两次顺序正确，文件逐字节一致。管理员身份使用演示数据。']],
    ],
    resources: [[['Seven acceptance checks','七项验收结果'], '/blob/main/ai/verification.md'], [['Reproduction steps','复现步骤'], '#verify-a1a7']],
  },
  {
    slug: 'job-gap-agent', repo: 'job-gap-agent', title: ['Job Gap Agent', 'Job Gap Agent 求职助手'],
    access: 'private', field: 'intelligence', stage: ['Local release', '本机版本'],
    summary: ['Match a job description to confirmed experience before drafting a tailored résumé.', '逐条核对岗位要求与本人确认的经历，审阅修改后再导出岗位简历。'],
    lead: ['A job description asks for experience with a tool. Where did the applicant use it? This local workbench keeps the requirement, candidate evidence and proposed résumé edit together so a person can check them before export.', '岗位要求用过某项工具，候选人究竟在哪个项目里用过？本机工作台把岗位原文、已确认的经历和建议改写并排呈现，导出前逐条核查。'],
    stack: ['Python', 'Flask', 'LangGraph', 'Pydantic', 'SQLite', 'JavaScript'],
    flow: [['Confirm experience','确认经历'], ['Import a role','导入岗位'], ['Check evidence','核对证据'], ['Review & export','审阅并导出']],
    finding: ['The sample workflow can run without an API key. A user can inspect the supporting text, edit a suggestion or reject it before downloading a résumé.', '示例流程无需 API Key 即可运行。用户能回看原文，修改或拒绝建议，确认版式后再下载简历。'],
    screenshot: {src: '/projects/job-gap-workbench.jpg', width: 1040, height: 688, alt: ['The career workbench with a fictional demo profile.', '职业工作台，画面使用虚构的演示档案。']},
    sections: [
      [['Experience needs a source', '经历要能追溯到原文'], ['Imported documents become candidate facts. The user reviews those facts before matching them to a role. A repository can demonstrate a feature, while the applicant still needs to confirm their own role in building it.', '导入简历与项目材料后，先整理候选事实，再由用户核实。一个仓库能展示某个功能，个人在项目中的分工还需要本人确认。']],
      [['What the workflow remembers', '流程需要记住什么'], ['LangGraph connects requirements, evidence checks and drafting. The local workspace stores the reviewed profile, job records and résumé versions so a later edit can be traced to the right application.', 'LangGraph 串联岗位条件、证据核查和改写。SQLite 分开保留确认过的档案、岗位与简历版本，回访时能找到对应岗位和修改依据。']],
      [['The final decision stays with the applicant', '导出前由求职者决定'], ['A side-by-side edit can be accepted, changed or rejected. The sample uses fictional material. Online model assistance is optional and can send submitted text to a configured provider.', '逐句修改可以采纳、继续编辑或拒绝。示例使用虚构资料。在线模型是可选能力，使用前需要知道提交的文本会发给配置的服务商。']],
    ],
  },
  {
    slug: 'frameflow-studio', repo: 'FrameFlow-Studio', title: ['FrameFlow Studio', '灵帧 FrameFlow'],
    access: 'private', field: 'studio', stage: ['Local prototype', '本机原型'],
    summary: ['Revise one shot without losing an approved voice track or an earlier cut.', '只重做一个镜头，保留已确认的配音和能随时回看的旧版本。'],
    lead: ['A line of narration is half a second too long. Instead of redoing an entire short film, the creator can find the exact shot, trim the line, listen again and save a new revision.', '一段旁白多了半秒。创作者能定位到具体镜头，缩短一句台词，重新试听后保存新修订。其他已锁定镜头和录音保持原样。'],
    stack: ['Python', 'TypeScript', 'PostgreSQL', 'SQLAlchemy', 'Qwen', 'Kokoro'],
    flow: [['Draft narration','生成初稿'], ['Time each shot','逐镜校时'], ['Lock a revision','锁定修订'], ['Render locally','本机渲染']],
    finding: ['For a five-second shot, the editor budgets 4.55 seconds of speech. It identifies the line that runs over so the creator can revise it at normal speed.', '每个 5 秒镜头为旁白预留 4.55 秒。超时会指出具体镜号，创作者可以按正常语速改稿或重录。'],
    sections: [
      [['A script with an edit history', '能回退的脚本'], ['Qwen drafts narration and visual suggestions. The creator supplies media, checks the wording and can protect a recording or lock a shot. Kokoro supports Chinese voice previews at the sentence level.', '千问生成旁白初稿和画面建议，创作者自己提供素材，核对用词并保护录音或锁定镜头。Kokoro 支持逐句中文配音试听。']],
      [['Render the cut that was approved', '导出用户确认的那一版'], ['PostgreSQL stores append-only revisions. A render job points at a specific revision so later edits can continue without changing the export already in progress.', 'PostgreSQL 以追加方式保存修订。每次渲染固定到具体版本，后台导出时继续改稿也不会影响已经排队的成片。']],
      [['When the application restarts', '中断后如何恢复'], ['Queued work can resume on startup. A render interrupted mid-job is marked failed for an explicit retry. The current local prototype supports one to six vertical shots.', '启动时可以接续排队任务。中断的本机渲染会标为失败，等待用户确认重试。当前原型支持 1 至 6 个竖屏镜头。']],
    ],
  },
  {
    slug: 'fitwise', repo: 'FitWise', title: ['FitWise', 'FitWise 生活计划'],
    access: 'public', field: 'interactive', stage: ['Web demo', '在线演示'],
    summary: ['Resume a multi-step assessment and explore a seven-day plan across desktop and mobile.', '刷新后继续多步测评，在桌面和手机上查看七日计划、打卡与进展。'],
    lead: ['FitWise saves an assessment one answer at a time. A person can refresh midway, choose preferences and inspect a seven-day plan. The demo includes sample data and a simulated unlock.', 'FitWise 每一步都保存回答。用户可以随时刷新继续，配置偏好，查看一周计划和每日记录。演示提供示例数据和模拟解锁。'],
    stack: ['TypeScript', 'Express', 'PostgreSQL', 'PGlite', 'Playwright'],
    flow: [['Answer in steps','分步填写'], ['Save revision','保存版本'], ['Build a plan','生成计划'], ['Log progress','记录进展']],
    finding: ['A stale, conflicting write returns HTTP 409. Repeating an identical answer leaves the revision unchanged.', '从旧页面提交不同答案会得到 HTTP 409。重复提交同样的内容不会递增版本号。'],
    demo: [['Try the demo','体验示例'], 'https://fitwise-assessment.onrender.com/'],
    screenshot: {src: '/projects/fitwise.png', width: 1440, height: 932, alt: ['FitWise assessment and sample plan entry points on desktop.', 'FitWise 桌面端测评与示例计划入口。']},
    sections: [
      [['Two tabs, one assessment', '两个标签页，一份测评'], ['A revision travels with each step. If an older tab tries to replace a newer answer, the service rejects that change. The original user can refresh and recover the saved step.', '每次提交通知服务端当前版本。旧标签页不能覆盖新答案。用户刷新后可以从已保存的步骤继续。']],
      [['A week of activity', '一周的使用过程'], ['Meals, timed activity, check-ins and progress use the same saved session. Replacing a meal clears its earlier check-in. Daily entries merge by date and task so unrelated updates survive.', '餐单、运动计时、打卡和进展共用当前会话。换餐后清除该餐的打卡，日记按日期和任务合并，其他记录保持不变。']],
      [['Check it on a phone', '在手机上验证'], ['HTTP tests cover step order, retries and isolation between sessions. Playwright covers desktop and mobile browser paths. The example unlock changes demo state only. Use fictional data when exploring it.', '接口测试覆盖步骤顺序、重试和会话隔离。Playwright 同时走桌面和移动端流程。体验时请使用虚构数据，解锁仅改变演示状态。']],
    ],
    resources: [[['API and browser tests','接口与浏览器测试'], '/tree/main/tests'], [['Mobile progress screen','手机进展页'], '/blob/main/docs/progress.png']],
  },
  {
    slug: 'ocean-conquest', repo: 'ocean-conquest', title: ['Ocean Conquest', '海岛战争 · 潮汐航线'],
    access: 'public', field: 'interactive', stage: ['Playable', '可以试玩'],
    summary: ['Command fleets across 200 scenarios with one battle engine for the browser and Douyin.', '在 200 场战役中调度舰队，浏览器和抖音小游戏共享一套战斗规则。'],
    lead: ['Drag across friendly islands, choose a target and watch the fleets converge. Captured ports change the balance of the next encounter. The campaign grows from simple routes to battles with multiple rival factions.', '划过己方岛屿，再选择目标，多支舰队会同时出发。港口易手会改变后续兵力。战役从简单双方争夺，逐步发展到多方夹击与据点防御。'],
    stack: ['JavaScript', 'Canvas', 'Node.js'],
    flow: [['Select ports','选择港口'], ['Send fleets','调度舰队'], ['Resolve collisions','结算交战'], ['Save progress','保存进度']],
    finding: ['Four regions hold 50 scenarios each. The first 40 maps retain their original save identifiers, so earlier progress can survive the larger campaign.', '四片海域各有 50 场战役。前 40 张地图沿用原存档编号，扩展关卡也能保留旧进度。'],
    demo: [['Play in browser · 中文','浏览器试玩'], '/play/ocean-conquest/'],
    screenshot: {src: '/projects/ocean-conquest.png', width: 1200, height: 820, alt: ['The first scenario in the browser build, with ports and fleet strengths.', '浏览器版的第一场战役，可见岛屿归属和当前兵力。']},
    sections: [
      [['A shared simulation', '共用一套模拟逻辑'], ['Island production, fleet movement, interception and rival decisions live in a shared core. The same rules drive a quick browser session and the mini-game build.', '岛屿产兵、舰队移动、海空拦截和对手决策都由核心层负责。浏览器版和小游戏构建使用相同规则。']],
      [['Different ways to play', '适配两种输入方式'], ['Shared Canvas drawing keeps the map consistent. Each host handles input, storage and lifecycle events. Touch selection translates into the same fleet orders as a pointer gesture.', '两端复用 Canvas 绘制，平台各自处理触摸、存档和前后台事件。滑动选岛和鼠标操作会转换成相同的出兵指令。']],
      [['Campaign checks', '如何验证关卡'], ['Node tests simulate the campaign and cover randomized maps, saves and mini-game input. This page links to a self-contained browser build in Chinese. The Douyin runtime checks use mocks.', 'Node 测试覆盖战役模拟、随机地图、存档兼容和小游戏输入。这里可以直接打开完整的中文浏览器版。抖音端运行时测试采用模拟接口。']],
    ],
    resources: [[['Simulation code','战斗核心'], '/tree/main/src/core'], [['Game tests','游戏测试'], '/tree/main/tests']],
  },
  {
    slug: 'polo-copytrade', repo: 'polo-copytrade', title: ['Polo CopyTrade', 'Polo CopyTrade'],
    access: 'public', field: 'systems', stage: ['Under validation', '验证中'],
    summary: ['Track order intent across retries, restarts and uncertain exchange responses.', '持久化委托意图，在重启、重试和交易所响应不确定时核对真实状态。'],
    lead: ['If a request times out after an order leaves the machine, sending it again can duplicate the order. This local application records the intent first and checks the exchange before deciding what to do next.', '请求发出后超时，盲目重发可能产生重复订单。本机应用先保存委托意图，再查询交易所状态，确定后续动作。'],
    stack: ['Python', 'JavaScript', 'SQLite', 'Playwright', 'Binance Futures API', 'PyInstaller'],
    flow: [['Deduplicate','信号去重'], ['Persist intent','保存意图'], ['Check fills','核对成交'], ['Reconcile','更新账本']],
    finding: ['The verification record includes four virtual-fund orders and a recovered cancellation. No real-money round trip was run during development.', '验证记录涵盖四笔模拟资金委托和一次撤单状态恢复。开发期间没有完成真实资金交易回路。'],
    sections: [
      [['An order has a history', '每笔订单都有来路'], ['Playwright observes public activity. Python normalizes each signal, checks for a duplicate and applies the configured price and size limits. SQLite holds the intended order and the later exchange response.', 'Playwright 观察公开操作。Python 规范化信号、去重，检查价格偏差和数量限制。SQLite 先保存订单意图，再记录交易所响应。']],
      [['Execution workspaces', '执行环境隔离'], ['The paper lab simulates fills locally. Futures Demo uses a separate ledger and virtual funds. Production starts disarmed and can place real orders only after the user explicitly enables the session. The older Windows preview predates these source changes.', '纸面模拟在本地计算成交。Futures Demo 使用独立账本与虚拟资金。生产环境默认关闭，人工明确启动后才可能发出真实订单。旧版 Windows 预览包早于这些源码变更。']],
      [['Validation status', '已验证的范围'], ['Tests cover duplicate events, restarts, partial fills and cancellation uncertainty. The recorded Demo checks include protective stops and a retry of a status query. Stop-trigger reconciliation still needs validation. The project makes no performance claim.', '测试覆盖重复事件、重启、部分成交和撤单状态不确定。模拟环境记录了保护单与状态查询恢复。保护单实际触发后的对账仍需验证。项目只展示工程实现。']],
    ],
    resources: [[['Demo verification record','模拟验证记录'], '/blob/main/docs/DEMO_VERIFICATION.md'], [['Execution architecture','执行设计'], '/blob/main/docs/REAL_EXECUTION.md']],
  },
  {
    slug: 'aurora-creator-studio', repo: 'aurora-creator-studio', title: ['Aurora Creator Studio', '极光创作台 Aurora'],
    access: 'private', field: 'studio', stage: ['Browser prototype', '浏览器原型'],
    summary: ['Build a vertical shop promo from a few photos and a recording, entirely in the browser.', '用几张授权照片和一段录音，在浏览器内完成一条商家竖屏短片。'],
    lead: ['A shop owner has three photos and one fact worth sharing. The browser prototype turns those materials into a short vertical video, with a preview before the final recording.', '一家小店，三张照片，一个想告诉顾客的细节。创作者在浏览器里选择叙事方式，试听自己的声音，核对画面后再生成竖屏短片。'],
    stack: ['JavaScript', 'HTML', 'CSS', 'MediaRecorder'],
    flow: [['Choose a brief','选择场景'], ['Add photos','加入照片'], ['Preview narration','预览口播'], ['Record video','录制成片']],
    finding: ['One set of photos can tell five different stories. A product demo and a local shop introduction use different shot order, caption timing and emphasis.', '同一套照片可以对照五种叙事。产品展示与同城到店会采用不同的镜头顺序、字幕节奏和内容重点。'],
    sections: [
      [['Decide what matters first', '先选要讲的重点'], ['The noodle shop sample lets the creator compare a visit, a vlog, a product showcase, a company introduction and a brand story before supplying any files.', '面馆样例可在同城到店、Vlog、产品展示、企业宣传和品牌故事之间切换。用户先比较章节与节奏，再决定用什么素材。']],
      [['Small inputs', '少量素材也能试做'], ['The editor accepts one to three photos and an optional recording of up to a minute. Without audio the clip stays silent. The creator can preview both the sequence and captions before export.', '使用 1 至 3 张有权使用的照片，可选录制或导入最长一分钟的音频。没有音频时保持静音，导出前可以先核对顺序和字幕。']],
      [['Respect browser limits', '浏览器录制的边界'], ['Export records a 720 × 1280 composition in real time. MP4 is preferred where supported, with a WebM fallback. Moving the recording tab into the background cancels the capture.', '按实际片长录制 720 × 1280 的画面。浏览器支持时优先 MP4，否则回退 WebM。标签页切入后台会取消本次录制。']],
    ],
  },
  {
    slug: 'polaris-quant-ai', repo: 'Polaris-Quant-AI', title: ['Polaris Quant AI', 'Polaris Quant AI 北极星'],
    access: 'private', field: 'intelligence', stage: ['Design phase', '设计阶段'],
    summary: ['Define the data, review and approval steps for a planned paper-trading research platform.', '为模拟交易研究平台设计数据边界、复现实验、风险复核和人工审批流程。'],
    lead: ['Polaris is an early design for a digital-asset research platform. Its current deliverables are an initial Python package, architecture decisions and an acceptance plan for a future paper-trading workflow.', 'Polaris 是数字资产研究平台的早期设计。当前成果包括 Python 基础工程、架构边界、开发路线和模拟交易流程的验收计划。'],
    stack: ['Python', 'pytest', 'Ruff'],
    flow: [['Define inputs','定义输入'], ['Plan replay','规划回放'], ['Review risk','风险复核'], ['Simulate','模拟执行']],
    finding: ['The initial package has an import smoke test. The strategy engine, full backtest and simulated execution remain on the roadmap.', '目前有基础包导入测试。策略引擎、完整回测和模拟执行仍处于规划阶段。'],
    sections: [
      [['What was known at the time?', '那个时点能看到什么'], ['The design calls for dated inputs and a record of the assumptions behind each experiment. These requirements make it possible to specify when a result should be reproducible.', '设计要求保留数据时点和每个实验的假设，明确在什么条件下应当复现实验，哪些输入可能在事后发生变化。']],
      [['Review before simulation', '进入模拟前先审核'], ['The proposed workflow separates strategy research from review. A human decision would be required before an experiment moves to a virtual account. The planned MVP uses public or offline data and virtual funds.', '规划中将策略研究与复核分离。实验进入虚拟账户前需要人工确认。最小版本计划仅使用公开或离线数据与虚拟资金。']],
      [['A separate effort from QuantLab', '与 QuantLab 的区别'], ['QuantLab already runs local daily replays. Polaris documents the architecture for a separate platform. Its roadmap is presented here so readers can distinguish design work from completed experiments.', 'QuantLab 已有可运行的本地日频回放。Polaris 则记录另一套平台的架构与验收设计，两者开发进度分别列出。']],
    ],
  },
  {
    slug: 'xiangye-platform', repo: 'xiangye-platform', title: ['Xiangye Market', '乡野集'],
    access: 'private', field: 'systems', stage: ['Commerce prototype', '电商原型'],
    summary: ['Coordinate buyers, farmers and administrators through an order without overselling inventory.', '消费者、农户和管理员共用一条订单流程，库存不足时整单回滚。'],
    lead: ['Two buyers reach the last item at the same time. In this agricultural marketplace prototype, the backend decides who can reserve stock, which order a farmer may ship and when a cancellation releases inventory.', '两位买家同时抢最后一件商品。这个农产品电商原型需要在服务端判断谁能扣减库存、哪位农户可以发货，以及取消订单时什么时候该恢复库存。'],
    stack: ['Java', 'Spring Boot', 'Vue 3', 'H2', 'JDBC'],
    flow: [['Browse produce','挑选商品'], ['Reserve stock','预留库存'], ['Fulfil an order','模拟发货'], ['Confirm receipt','确认并评价']],
    finding: ['Twelve backend tests pass, including concurrent requests for the final item, rollbacks, role boundaries and the order lifecycle.', '12 项后端测试通过，覆盖最后一件库存并发争抢、整单回滚、角色隔离和订单流转。'],
    sections: [
      [['A complete order or none', '一件不足，整单回滚'], ['The service verifies quantities and totals inside the order operation. If a second product has insufficient stock, the earlier deduction must be undone. A cancelled unpaid order releases its reservation.', '下单时核对数量和金额。多件商品中只要有一件库存不足，已经扣减的库存也要回滚。未付款订单取消后释放原预留量。']],
      [['Who can ship it?', '谁能发货'], ['Customers, sellers and administrators have different responsibilities. The backend checks the authenticated role and the order owner rather than trusting a button or a field sent by the page.', '消费者、农户和管理员有不同权限。后端根据已登录身份和订单归属决定能否操作，页面显示的按钮只提供入口。']],
      [['Two demo environments', '两种演示环境'], ['The standalone Vue demo stores sample actions in the browser. The Spring Boot build uses H2 and JDBC. Payments, shipment details and customers are fictional. The tests exercise the backend with an in-memory database.', '独立 Vue 演示把操作留在浏览器中。Spring Boot 版使用 JDBC 与 H2，自动化验收使用内存库。付款、物流和用户均为教学模拟。']],
    ],
  },
  {
    slug: 'aoying-monitor', repo: 'aoying-monitor', title: ['Aoying Monitor', '熬鹰 · 活动提醒'],
    access: 'private', field: 'systems', stage: ['Local utility', '本机工具'],
    summary: ['Detect new events in a public activity feed and recover missed notifications after a restart.', '跟踪公开活动变化，跨重启去重，并在邮件发送失败后恢复待发队列。'],
    lead: ['Public activity can arrive twice in a second. A refresh can also reveal an older page of history. This monitor separates those cases before deciding whether a new notification is due.', '一秒内可能出现两条相似记录，刷新也可能只是补出了更早的历史。监控工具需要先分清两种情况，再判断哪些事件需要通知。'],
    stack: ['Python', 'Playwright', 'SQLite', 'SMTP'],
    flow: [['Read the feed','读取公开记录'], ['Match events','对照事件'], ['Queue alerts','写入队列'], ['Retry delivery','失败后重试']],
    finding: ['Seventeen offline tests passed across the monitor and its separate execution simulator. Validation used temporary databases and test doubles.', '监控与独立执行模拟模块合计通过 17 项离线测试。测试使用临时数据库和模拟服务。'],
    sections: [
      [['A baseline for the first read', '首次读取先建立基线'], ['The monitor records existing activity before sending alerts. When older entries become visible later, it compares them with known history to avoid announcing them as new events.', '第一次读取只记录已有活动。后续加载到更久以前的记录时，先和已知历史对齐，避免把历史补页当作新事件。']],
      [['Same timestamp, separate records', '同一个时间也可能有多条记录'], ['When an event ID is missing, the monitor tracks a fingerprint of the visible fields and a count of identical occurrences. Source time and discovery time stay distinct.', '没有事件编号时，用可见字段指纹和相同记录的出现次数一起识别。页面时间与本机发现时间分开记录，保留时区的不确定性。']],
      [['A queue survives restarts', '重启后找回待发送的通知'], ['The SQLite queue keeps failed deliveries pending. If the source format changes or a gap cannot be reconciled, the monitor reports the uncertainty. The notification entry point is separate from execution.', '发送失败的事件保留在 SQLite 队列中。如果页面结构变化或历史记录无法衔接，监控会提示可能漏读。邮件监控与执行模块使用不同入口。']],
    ],
  },
];
