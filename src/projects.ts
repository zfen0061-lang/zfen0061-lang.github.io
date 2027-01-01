import { github, say, type Lang, type Words } from './site';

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
  sample?: {
    caption: Words;
    columns: [Words, Words, Words];
    rows: [Words, number, number][];
  };
  metric: [value: string, label: Words];
  finding: Words;
  resources?: [Words, string][];
  demo?: [Words, string | Words];
  screenshot?: { src: string; alt: Words; width: number; height: number };
}

export const repoUrl = (p: Project) => github + '/' + p.repo;
export function demoUrl(lang: Lang, [,url]: NonNullable<Project['demo']>) {
  return typeof url === 'string' ? url : say(lang,url);
}

export const queueReplay = (lang: Lang) => 'https://zfen0061-lang.github.io/queueweave-llm/#replay=azure-later&lang=' + lang + '&workers=12&chat=24';
export const junitDemo = (lang: Lang) => 'https://zfen0061-lang.github.io/pytest-rollcall/junit/#' + lang;
export const sixMatchDemo = (lang: Lang) => 'https://zfen0061-lang.github.io/csv-keycheck/six/?lang=' + lang;
export const expenseDemo = 'https://w-6ts0xkfp.24hw.cn/i3to4U-wbDC2';

export const projects: Project[] = [
  {
    slug: 'quantlab', repo: 'QuantLab', title: ['QuantLab', 'QuantLab 量化实验室'],
    access: 'private', field: 'intelligence', stage: ['Working lab · ongoing', '已可运行 · 持续迭代'],
    summary: ['Test whether a backtest used information from the future. Turn a hypothesis into a simulation and inspect the decisions, fills and cash ledger.', '回测有没有偷看未来数据？用一句话写下假设，按历史时点重新训练，逐笔核对模拟成交与资金变化。'],
    lead: ['A local research workbench for testing whether a historical decision could actually have been made at the time. It turns supported natural-language ideas into reviewable rules, runs daily simulations and keeps a separate paper record after the rules are frozen.', '在某一天做判断时，系统究竟能看到哪些数据？我把可支持的自然语言假设编译成可审核的规则，接入历史回放、模型训练和逐日账本。规则冻结后，可以独立进行前瞻模拟。'],
    stack: ['Python', 'DuckDB', 'LightGBM', 'Optuna', 'NumPy', 'Parquet', 'JavaScript'],
    flow: [['State a hypothesis','写下假设'], ['Run a replay','历史回放'], ['Inspect the ledger','逐笔对账'], ['Track a fixed rule','冻结后观察']],
    metric: ['10,944', ['selection lists unchanged in a timing test', '份历史名单在扰动未来数据后保持一致']],
    finding: ['In one historical timing check, 10,944 selection lists stayed identical after changes to labels that would have been unavailable at decision time. This is a regression check for that experiment. It says nothing about investment returns.', '一次历史时点复核中，我替换了决策时尚不可知的标签，重新训练和搜索后，10,944 份历史名单保持一致。这个结果只说明该组回归检查通过，不能推断投资收益。'],
    sections: [
      [['From a sentence to a rule', '从一句话到可核对的规则'], ['A constrained parser turns supported phrases into conditions for review. If a condition is incomplete, the workbench asks for clarification before saving an experiment.', '解析器把支持的自然语言表达拆成可检查的条件。遇到条件不完整或超出支持范围时，先提示修改，再保存实验。']],
      [['Separate decisions from fills', '把信号和成交分开'], ['The simulation distinguishes a decision made at the close from a possible fill on a later session. Cash, sellable holdings, costs and corporate actions are recorded separately so a rejected order can be explained.', '模拟区分收盘后的判断和后续交易日可能发生的成交。现金、可卖数量、成本和公司行动分别记录，能追踪一笔委托为何未成交。']],
      [['Keep the original experiment', '保留当时的假设'], ['Changing an assumption creates another version. A fixed version can then be followed prospectively and compared with a benchmark. The application runs research and paper simulations without a broker connection.', '修改假设会留下新版本。冻结后可以在后续日期继续做模拟跟踪，和基准逐日比较。当前系统用于本地研究与模拟，没有连接券商。']],
      [['Follow information through time', '在模型训练前划定可见范围'], ['Market history is queried with DuckDB and Parquet. NumPy prepares point-in-time features. LightGBM fitting and Optuna candidate selection use training windows that keep immature labels out of the decision. Removing and perturbing those labels makes the timing assumption testable.', '用 DuckDB 查询 Parquet 行情档案，NumPy 组织时点特征，LightGBM 拟合模型，Optuna 搜索候选。训练窗口只允许使用截至当时已经兑现的标签，再通过删除或扰动未来标签检验这条边界。']],
      [['Replay the ledger independently', '用截断回放核对账本'], ['A separate historical check cut the timeline short and compared the overlapping days to the original run. Across 456 ledgers, 220,704 closing valuations and 99,829 simulated orders matched. This check exercises the recorded histories only.', '另一组历史验证把回放提前截断，再将重叠日期与原始结果逐项比对。456 份账本中的 220,704 次日终估值和 99,829 笔模拟委托逐项一致，覆盖范围限于这批记录。']],
    ],
  },
  {
    slug: 'knowledgeops-ai', repo: 'KnowledgeOps-AI', title: ['KnowledgeOps AI · Financial RAG', 'KnowledgeOps AI 财报投研'],
    access: 'private', field: 'intelligence', stage: ['Research platform', '持续迭代'],
    summary: ['Ask in Chinese, inspect the original filing in English and trace a quarterly figure back to two cumulative reports.', '跨语言检索 A 股与美股财报。用中文提问，回到英文原文，还能追溯一个单季数字背后的两份累计报告。'],
    lead: ['I extended Kotaemon into an equity research platform for Chinese and US filings. A researcher can compare up to four companies in one market, ask a question in Chinese and inspect the supporting English passage, publication date and financial period.', '我在 Kotaemon 基础上开发了面向 A 股与美股的投研平台。接入上市公司公告与 SEC EDGAR 披露，同一市场最多四家公司对齐报告期。用中文提问，也能回到英文财报原文、披露日期和具体报告期。'],
    stack: ['MySQL 8.4', 'Chroma', 'RAG', 'Python', 'PyMuPDF', 'SQLAlchemy', 'Alembic', 'LlamaIndex', 'FastEmbed', 'Gradio', 'FastAPI · SSO'],
    flow: [['Match peers','选择同行'], ['Align quarters','对齐报告期'], ['Retrieve passages','检索原文'], ['Check citations','核对引用']],
    metric: ['1,751', ['financial facts reconciled after migration', '条财务事实完成迁移核对']],
    finding: ['After adding table evidence, top-five retrieval hits rose from 32/36 to 34/36 on the original set. Both versions scored 11/24 on a separate five-company pilot. This score measures evidence retrieval. Answer quality needs its own evaluation.', '加入表格证据后，原题集 Hit@5 从 32/36 提升至 34/36。换用另外五家公司的 24 道题，两版均为 11/24。这个指标衡量证据命中情况，回答正确率需要另行评估。'],
    sections: [
      [['A quarter can come from two reports', '一个季度可能对应两份报告'], ['When only year-to-date numbers are available, a standalone quarter can be derived by subtraction. The interface labels that calculation and keeps both cumulative reports available for inspection.', '当披露值是年初至今的累计数时，用两个期间的差额推算单季。界面标出推算值，同时保留前后两份累计报告，读者可以核对单位与口径。']],
      [['Finding the passage', '如何找到支持答案的段落'], ['Chroma finds passages by meaning. MySQL full-text search finds the exact terms. Reciprocal rank fusion combines their rankings before an optional reranking pass. Answers retain the report period and cited passages.', 'Chroma 按语义找相近段落，MySQL 全文检索抓准确术语。用倒数排名融合算法（RRF）整合候选，再按需重排。答案保留报告期和原文出处。']],
      [['Two revenue figures, one end date', '截止日相同，为什么营收有两个数？'], ['A 10-Q can show three months and six months of revenue side by side. In a retrieval experiment, I indexed each row with its metric, reporting period, duration and stated unit. For PDF tables, PyMuPDF also gives me the page and table location to check the original row.', '季报里，截至同一天的三个月营收和六个月累计营收常常并排出现。我在检索实验中按行建立索引，把指标、报告期、覆盖时长和披露单位与金额一起保存。解析 PDF 表格时，还用 PyMuPDF 记录页码和表格位置，保留行号供回查。']],
      [['Checking unfamiliar companies', '换一批公司重新检验'], ['The original questions benefited from row indexing. A separate FinanceBench pilot on five other companies showed no improvement, so the feature remains optional. Python handles financial calculations and historical simulations. The model cannot place orders.', '表格行索引提高了原题集的命中率，但在另外五家公司的 FinanceBench 试验中没有带来提升，因此保留为可选功能。财务规则和历史模拟由 Python 计算，模型没有下单接口。']],
      [['A database migration with a reconciliation trail', '两轮 MySQL 迁移，逐条核验数据'], ['Five public SEC filings generated 7,636 index relationships, 3,818 text chunks and 1,751 financial facts. Two migrations reconciled all three sets against the source while reusing the existing Chroma vectors. The MySQL 8.4 integration record covers nine checks and a 57-question replay.', '用五份公开 SEC 文件做迁移验证，逐条核对 7,636 条索引关系、3,818 个文本块和 1,751 条结构化财务事实。两轮核验一致，原有 Chroma 向量无需重算。MySQL 8.4 环境另完成 9 项集成测试和 57 道检索回放。']],
      [['Scope a document to the right researcher', '文档权限与引用链'], ['Document identity includes the user, collection and filing accession. Gradio provides the workbench, and the SSO entry mounts it through FastAPI. The retrieval path can rerank candidate passages with a cross-encoder. Local Qwen runs exercised citation lookup and user separation.', '按用户、集合和披露编号识别文件。Gradio 承载工作台，单点登录入口由 FastAPI 挂载。检索候选可通过 Cross-Encoder 重排，并在本地 Qwen 环境验证引用回查和多用户数据隔离。']],
    ],
  },
  {
    slug: 'framecue-studio', repo: 'FrameCue-Studio', title: ['FrameCue Studio · Automated editing', '镜序 FrameCue · 一键成片'],
    access: 'private', field: 'studio', stage: ['Desktop preview · ongoing', '桌面版 · 持续迭代'],
    summary: ['Start with 1–10 photos and a brief. Draft narration with a language model, adjust individual shots and export a vertical cut with captions and a mixed soundtrack.', '选 1–10 张照片，写下创作需求。用大模型辅助起草口播，自动排镜、配字幕和混音，修改单镜后即可导出。'],
    lead: ['A creator has a handful of photos and an idea but no script, timing or edit. FrameCue brings reference research, drafting, shot planning, captions and export into a Windows workbench. Creators can bring a finished script or start from a short brief and edit the generated shot list.', '手里只有几张照片和一个想法，常常卡在选题、写口播、排镜头和对字幕。镜序把这几步放进同一个 Windows 工作台。输入创作需求、上传 1–10 张照片，或直接粘贴原稿，就能得到可以逐镜修改的竖屏短片。'],
    stack: ['Python', 'FFmpeg', 'Flask', 'Pillow', 'JavaScript', 'ffprobe', 'LLM integration'],
    flow: [['Find an angle', '选题与素材'], ['Draft the shots', '生成分镜'], ['Mix and caption', '混音与字幕'], ['Export the cut', '导出成片']],
    metric: ['5,517', ['works indexed across three platforms', '条作品索引，覆盖三个内容平台']],
    finding: ['The reference library indexes 5,517 public works across three platforms. It records source links and available engagement data. The original media stays on each platform. Creators supply their own footage and recordings.', '选题库收录 B 站 2,545 条、抖音 2,289 条、小红书 683 条，共 5,517 条作品索引。保留来源和可用互动指标，原视频留在原平台，剪辑时使用创作者自己的素材。'],
    sections: [
      [['Turn a trend into a shooting plan', '从热点发现到可拍的脚本'], ['Filter by topic, platform and publication window, then compare a pattern against its own platform baseline. A promising opening becomes a three-part shooting plan. The workbench keeps source links and sample sizes visible so a pattern can be tested against other explanations.', '按行业、关键词、平台和时间窗口检索作品，将同类开场与同平台基线比较。选中感兴趣的拍法后，把开场、主体动作和结尾整理成三段拍摄建议，同时保留来源与样本量，方便判断是否值得试拍。']],
      [['Go from a brief to editable shots', '一句需求怎样变成分镜'], ['A brief captures the audience, topic and facts supplied by the creator. With a configured language model, the drafting path can suggest narration and shot descriptions. Local drafting is also available. Each line and its composition can be revised or locked before rendering.', '用户写明受众、场景和希望传达的事实。配置语言模型后可辅助起草口播和分镜描述，本机也能按规则起稿。每一镜都可以修改台词、构图和字幕，满意的句子单独锁定，改稿时保留。']],
      [['Two ways to build the first cut', '照片自动剪辑与纯文字成片'], ['Photo mode maintains a link from each shot to its source image after changes in order. Text mode respects the original wording and allocates 15–60 seconds according to reading load. Longer scripts can be previewed in parts while the full original stays intact.', '照片模式按顺序自动排镜，调换照片后保持镜头与原图的对应。纯文字模式按阅读量分配 15–60 秒节奏，避免把小数、标点和表情随意拆开。长稿可以分集预览，本次只制作选中的一集。']],
      [['Make speech audible without riding the fader', '让口播清楚，减少手工调音'], ['Pillow lays out the captions. FFmpeg lowers the music under speech with sidechain compression. The creator can record against the script, check levels and export an MP4, cover, subtitles and publishing copy together.', '用 Pillow 处理字幕排版，用 FFmpeg 侧链压缩在人声出现时自动压低配乐。创作者可以对稿录音、检查音量，一次导出 MP4、封面、独立字幕和发布文案。']],
      [['Recover interrupted work', '中断恢复与验证范围'], ['The task center can reopen interrupted tasks and retry a saved version. Local photo and text rendering work without a cloud key. Cloud video generation has a separate integration path that still needs production validation.', '本机账号保存原稿和草稿，断线后能找回原任务，也能按历史版本重试。照片和文字成片可在本机完成，无需云端密钥。云端生成式视频另有接入流程，尚待生产环境验证。']],
    ],
  },
  {
    slug: 'job-gap-agent', repo: 'job-gap-agent', title: ['Job Gap Agent', 'Job Gap Agent 求职助手'],
    access: 'private', field: 'intelligence', stage: ['Windows · ongoing', '桌面版 · 持续迭代'],
    summary: ['Read a job screenshot on Windows, check requirements against experience and tailor a résumé. The applicant reviews BOSS Zhipin messages before sending.', '在本机识别岗位截图，按六个维度核对简历证据。支持定制简历、模拟面试和本人确认的 BOSS 直聘沟通。'],
    lead: ['A Windows workbench that brings job discovery, résumé tailoring, BOSS Zhipin outreach and mock interviews into one application. Each recommendation links to a job requirement and evidence the applicant can inspect before making contact.', 'Windows 求职工作台把企业官网找岗、岗位匹配、简历定制、BOSS 直聘辅助投递和模拟面试连在一起。每条建议都能回看岗位要求和本人确认的项目经历，投递之前由本人复核。'],
    stack: ['LangGraph', 'Flask', 'Playwright', 'Windows OCR', 'pypdf', 'Python', 'Pydantic', 'Chrome Extension', 'DeepSeek', 'Qwen'],
    flow: [['Find roles', '检索岗位'], ['Verify evidence', '六维核对'], ['Tailor a résumé', '定制简历'], ['Review outreach', '确认沟通']],
    metric: ['8,715', ['distinct job titles in one sample', '条去重职位标题，来自一次采样']],
    finding: ['A recruiting snapshot covered 515 Beisen employer portals and 8,715 deduplicated job titles. Titles support discovery. Skills are scored only when the full job description and relevant evidence are available. Current availability varies by source.', '一次北森招聘来源快照覆盖 515 个企业门户，去重整理 8,715 条职位标题。标题用于发现线索，有正文和对应经历才计算能力匹配分。样本数不代表当前在招岗位数。'],
    screenshot: {src: '/projects/job-gap-workbench.jpg', width: 1040, height: 688, alt: ['The career workbench with a fictional demo profile.', '职业工作台，画面使用虚构的演示档案。']},
    sections: [
      [['When the job ad is a screenshot', '群里只发了一张招聘截图，怎么比对岗位？'], ['Windows OCR reads a PNG or JPEG on the device and puts the text in an editable field. Applicants can check pay, shifts and location against the image before comparing roles. For a PDF résumé, pypdf reads the text layer and flags files that have no extractable text.', '选一张 PNG 或 JPEG 招聘截图，Windows OCR 在本机识别，结果填入可编辑文本框。先对照原图核对薪资、班次和地点，再比较岗位。简历 PDF 由 pypdf 读取文字层，遇到纯扫描件会提示换用含文字的版本。']],
      [['A ten-node workflow that can resume', '10 个节点如何恢复中断任务'], ['LangGraph routes the application through evidence checks, matching and drafting. Each node writes a checkpoint and records elapsed time. An input fingerprint prevents a previous run from being reused for a different job or résumé.', '用 LangGraph 的 10 个节点串联核对、匹配与改写。节点完成时保存检查点和耗时，通过输入指纹核验岗位与简历版本，避免恢复时串用另一份申请的结果。']],
      [['Explain a six-part match', '把匹配度拆成六项依据'], ['The scoring record separates skills, project experience, field of study, hard requirements, preferences and transferable experience. Each part keeps its evidence and usable weight. A title without a job description stays a lead.', '把技能、项目实践、专业、硬性资格、个人偏好和可迁移能力拆开，保留每项对应的原文和可计算权重。只有职位名、拿不到完整要求时，保留为线索。']],
      [['Review a BOSS Zhipin application', 'BOSS 直聘一键投递入口'], ['The desktop app opens the official site with a companion extension. The user signs in, checks filtered roles and personalized greetings, then explicitly confirms communication. The extension does not attach a résumé automatically. The signed-in interaction was tested with a simulated session.', '桌面版一键打开专用浏览器和配套扩展。本人在官网登录并完成验证，核对筛选理由，勾选岗位，预览定制招呼语，确认后才发起沟通。不会自动附加简历。官网已验证到登录提示，登录后流程通过模拟会话测试。']],
      [['Keep edits anchored in evidence', '简历改写保留证据'], ['Applicants can accept individual suggestions and export a tailored PDF or Word résumé. Local checks flag newly introduced skills, responsibilities or numerical claims so that a draft can be corrected before export.', '逐项决定是否采纳改写，导出岗位版 PDF 或 Word 简历。对新增技能、职责和业绩数字进行本地核对，方便在导出前找到缺少依据的内容。']],
      [['Practice the follow-up question', '模拟面试与逐题复盘'], ['Eight interview formats include follow-up questions based on the preceding answer. Supported browser and language combinations enable local transcription and recording playback. Text input remains available when speech support is missing.', '八类模拟面试支持按回答继续追问和逐题复盘。浏览器和语言包支持时可使用本地语音转写与录音回听，缺少语音组件时保留文字作答。']],
    ],
  },
  {
    slug: 'frameflow-studio', repo: 'FrameFlow-Studio', title: ['FrameFlow Studio · AI video editing', '灵帧 FrameFlow · AI 分镜'],
    access: 'private', field: 'studio', stage: ['Local prototype', '本机原型'],
    summary: ['Draft narration with local Qwen, time each line with Kokoro and render an approved revision while the next edit is still in progress.', '本地模型起稿、中文神经配音、逐镜校时。锁定导出版本后继续剪辑，已经确认的台词和录音不会被覆盖。'],
    lead: ['A line of narration is half a second too long. The creator can find the exact shot, trim the line, listen again and save a new revision while other shots stay locked.', '一段旁白多了半秒。创作者能定位到具体镜头，缩短一句台词，重新试听后保存新修订。其他已锁定镜头和录音保持原样。'],
    stack: ['FastAPI', 'PostgreSQL 17', 'React 19', 'TypeScript', 'SQLAlchemy', 'Alembic', 'Qwen3-4B', 'Kokoro'],
    flow: [['Draft narration','生成初稿'], ['Time each shot','逐镜校时'], ['Lock a revision','锁定修订'], ['Render locally','本机渲染']],
    metric: ['4.55 s', ['speech budget per five-second shot', '每个 5 秒镜头预留的旁白时长']],
    finding: ['A local acceptance run covered a four-shot, 20-second cut and 71 passing tests. Each five-second shot reserves 4.55 seconds for speech. The editor identifies the sentence that runs long so the creator can rewrite it.', '本地验收记录包含四镜 20 秒成片和 71 项通过的测试。每个 5 秒镜头为旁白保留 4.55 秒，超时可定位到具体句子，调整文案或重新配音。'],
    sections: [
      [['A script with an edit history', '能回退的脚本'], ['Qwen drafts narration and visual suggestions. The creator supplies media, checks the wording and can protect a recording or lock a shot. Kokoro supports Chinese voice previews at the sentence level.', '千问生成旁白初稿和画面建议，创作者自己提供素材，核对用词并保护录音或锁定镜头。Kokoro 支持逐句中文配音试听。']],
      [['Render the cut that was approved', '导出用户确认的那一版'], ['PostgreSQL stores append-only revisions. A render job points at a specific revision so later edits can continue without changing the export already in progress.', 'PostgreSQL 以追加方式保存修订。每次渲染固定到具体版本，后台导出时继续改稿也不会影响已经排队的成片。']],
      [['When the application restarts', '中断后如何恢复'], ['Queued work can resume on startup. A render interrupted mid-job is marked failed for an explicit retry. The current local prototype supports one to six vertical shots.', '启动时可以接续排队任务。中断的本机渲染会标为失败，等待用户确认重试。当前原型支持 1 至 6 个竖屏镜头。']],
      [['Isolate editing from rendering', '怎样防止导出时串版'], ['A React editor calls FastAPI. PostgreSQL 17 keeps append-only JSONB revisions. Transactions and row locks protect edits, and a worker claims a queued render with FOR UPDATE SKIP LOCKED. The local prototype uses a single worker.', 'React 编辑器通过 FastAPI 保存镜头。PostgreSQL 17 用 JSONB 追加修订，事务和行锁保护版本更新。渲染进程以 FOR UPDATE SKIP LOCKED 领取任务，导出绑定提交那一版。当前本机原型运行单个工作进程。']],
    ],
  },
  {
    slug: 'queueweave-llm', repo: 'queueweave-llm', title: ['QueueWeave LLM', 'QueueWeave LLM'],
    access: 'public', field: 'systems', stage: ['Interactive lab', '交互实验'],
    summary: ['Change how chat and code requests share a queue. Compare first-token latency, missed deadlines and rejections side by side.', '调节聊天与代码任务的调度权重，比较首个词元的等待时间、达标数和拒绝数。'],
    lead: ['Would you trade 612 chat hits for 65 more hits overall? Replay 3,921 public arrivals with simulated service times. Choose “Try chat weight 1” to compare it with weight 24. A hit requires a first token within 500 ms and eventual completion.', '总达标数多 65 条，对话达标数却少 612 条，你会怎么选？打开 3,921 条公开请求的模拟回放，点「试试对话权重 1」，和权重 24 比较。达标要求 500 毫秒内收到首次输出且请求最终完成。'],
    stack: ['Go', 'WebAssembly', 'SSE', 'HTTP'],
    flow: [['Replay arrivals','重放请求'], ['Set weights','分配权重'], ['Schedule work','调度任务'], ['Compare costs','比较代价']],
    metric: ['3,921', ['requests in the browser replay', '个请求可直接在浏览器回放']],
    finding: ['On a later block, the selected policy gained 457 hits over FIFO. It also rejected 108 more requests, and the p95 time to first output for completed requests rose from 4,215 to 9,019 ms.', '在后续验证窗口，选出的策略比 FIFO 多达标 457 次，也多拒绝 108 次。完成请求的首个输出耗时 P95 从 4,215 毫秒升至 9,019 毫秒。'],
    sections: [
      [['Hold the arrivals fixed', '保持到达序列一致'], ['The browser, CLI and local service share a Go scheduler. Each policy sees the same public Azure arrival times and token counts. Share copies a link that reruns the preset. Imported files and settings carried over from them cannot generate links.', '浏览器、命令行和本机服务共用 Go 调度内核。不同策略重放相同的 Azure 公开到达时间与词元数，点「分享」可复制链接，让对方重放同一组设置。导入文件和沿用其参数的实验不会生成链接。']],
      [['Whose latency improves?', '谁得到了更快的响应？'], ['Equal-weight deficit round robin gave 1,709 total hits, but only 888 chat hits. FIFO gave 1,037 chat hits. A 24 to 1 weight chosen on earlier data reached 1,500 chat hits and 1,644 total in the later window. The extra rejections and longer tail matter too.', '等权赤字轮询一共达标 1,709 次，但对话只有 888 次，低于 FIFO 的 1,037 次。用更早窗口选出的 24 比 1 权重，在验证窗口达到 1,500 次对话达标、总计 1,644 次。对比时还要计入拒绝数和长尾时延。']],
      [['Separate replay from streaming', '分开验证调度与流式传输'], ['The browser replay runs as WebAssembly. A separate loopback service streams numbered events with SSE to exercise cancellation, overload and slow readers. These experiments measure queue behavior under stated assumptions. They provide no GPU throughput estimate.', '浏览器用 WebAssembly 运行回放。另一个本机服务通过 SSE 传输编号事件，测试取消、过载和慢客户端。实验说明给定假设下的排队行为，不能用于推断 GPU 吞吐。']],
    ],
    demo: [['Replay 3,921 arrivals','重放 3,921 条请求'], [queueReplay('en'),queueReplay('zh')]],
    resources: [[['Results','实验记录'], '/blob/main/docs/verification.md'], [['Decision table','候选策略'], '/blob/main/evidence/decision.txt']],
  },
  {
    slug: 'csv-keycheck', repo: 'csv-keycheck', title: ['CSV KeyCheck', 'CSV KeyCheck · 编号核对'],
    access: 'public', field: 'systems', stage: ['Offline page & CLI', '离线网页与命令行'],
    summary: ['Orders 00123 and 123 share a number but ship to different places. See how Excel’s 15-digit model turns 8 matches into 14.', '订单 00123 和 123 发往不同地区，转成数字却会撞号。试试 Excel 的 15 位有效数字模型，看 8 对匹配为何变成了 14 对。'],
    lead: ['Order 00123 ships north. Order 123 ships south. If a spreadsheet drops the leading zeros, the same shipment can appear on both orders. I built CSV KeyCheck to flag these extra matches before you combine two files. Your data stays on your device.', '订单 00123 发往北区，123 发往南区。表格一旦去掉前导零，同一条发货记录就可能同时挂到两笔订单上。我做了 CSV KeyCheck，在合表前标出可能错配的行。文件只在你的设备上处理。'],
    stack: ['JavaScript', 'Web Workers', 'Node.js', 'XLSX', 'CSV'],
    flow: [['Pick two ID columns','选两列编号'], ['Join as text','按原文关联'], ['Model conversion','模拟数字转换'], ['Inspect extra pairs','核对额外行对']],
    metric: ['8 → 14', ['matching pairs after Excel imported the sample CSVs', '对匹配，桌面 Excel 导入样例后多配了 6 对']],
    sample: {
      caption: ['Sample join of 11 orders and 8 shipments', '合表示例 · 11 行订单与 8 行发货记录'],
      columns: [['Match IDs by','匹配方式'], ['Pairs','行对数'], ['Extra pairs','额外行对']],
      rows: [[['Exact text','原文'],8,0], [['Excel · 15 digits','Excel · 15 位'],14,6], [['JS Number','JS Number'],13,5]],
    },
    finding: ['The IDs 1234567890123451 and 1234567890123459 differ in the final digit. The 15-digit model maps both to 1234567890123450. JavaScript Number keeps these two integers distinct.', '1234567890123451 和 1234567890123459 只有末位不同。在 15 位有效数字模型下，两者都变成 1234567890123450。JavaScript 的 Number 仍能区分这两个整数。'],
    sections: [
      [['Trace a mismatch to its source', '顺着行号回查一对误配'], ['Choose “See extra pairs” to inspect all six new matches. The first match links order 00123 on line 2 to shipment S1 for order 123 on line 2 of the other file. The exact text match is S2 on line 3. Export up to 20,000 pairs as XLSX or page through larger results.', '点「逐对查看」核对多出的 6 对。第一对来自两张表各自的第 2 行，订单号是 00123，发货记录 S1 引用的却是 123。按原文匹配，正确的是第 3 行的 S2。最多可导出 2 万对到 XLSX，更多结果可直接翻页查看。']],
      [['Count pairs without building the join', '不必生成整张合并表'], ['I group rows by the value the conversion would produce. For each group, I multiply the row counts from the two files and subtract the pairs that already matched as text. This keeps legitimate repeats in the baseline and avoids generating every possible pair just to count them.', '我按模拟转换后的值分组。每组用左表行数乘以右表行数，再减去原文就能匹配的行对数。这样能保留同一客户多笔订单的正常关联，也不用把所有可能的组合逐条写进内存。']],
      [['Check the result in Excel', '用桌面版 Excel 复验'], ['I opened the sample CSVs in Excel 16.0 build 20625 and counted 14 matching pairs in the imported data. In a separate XLSX export, Excel read all 13 test values as text, including 00123 and =1+1. Actual CSV import settings can differ. If digits were already lost, start from the original file.', '在桌面版 Excel 16.0（内部版本 20625）里打开样例 CSV 后，按实际读到的值配对，结果也是 14 对。另一次测试中，导出的 XLSX 里 13 个测试值都保持为文本，包括 00123 和 =1+1。不同的导入设置可能改变结果。已经丢失的数字无法恢复，需要找回原始文件。']],
      [['Review the rows offline', '在本机逐行复查'], ['The offline page and Node.js CLI share one counting engine. I made the workbook writer read every cell back and compare it with the expected text. A separate review sheet lists each flagged ID with its source line and the number of extra partners. The counts report includes the model, grouping mode and totals. “Share example” copies only a question and a public sample link.', '离线网页和 Node.js 命令行共用一套计数逻辑。我给工作簿导出加了逐格回读核对。单独下载的核对清单列出要检查的编号、原文件行号以及多配的次数。统计报告保留模型、分组模式和汇总数字。「分享示例」只复制问题和公开样例链接。']],
      [['Six matches. Which two are wrong?', '同样匹配了六对，哪两对错了？'], ['In the matching challenge, order IDs 01 and 1 are different orders. As region codes they refer to the same place. A text-only join returns six pairs, including two wrong ones. Checking the type of ID and comparing each pair of source rows finds all six correctly.', '在这个练习里，订单 01 和 1 是两笔订单，地区码 01 和 1 却指向同一地区。只比较文本的方案返回六对记录，其中两对错配、两对漏配。按编号类型分别制定规则，再逐对核对来源行，六对才能全部匹配正确。']],
    ],
    demo: [['Try the sample join','试合并两张表'], ['https://zfen0061-lang.github.io/csv-keycheck/?lang=en&demo=join','https://zfen0061-lang.github.io/csv-keycheck/?lang=zh&demo=join']],
    resources: [[['Scoring code','评分器源码'], '/tree/main/lab'], [['Sample files','示例文件'], '/tree/main/samples'], [['Download offline','下载离线版'], '/releases/latest'], [['Verification','复验步骤'], '/blob/main/docs/verification.md'], [['Report a mismatch','反馈误配案例'], '/issues/new?template=feedback.md']],
  },
  {
    slug: 'pytest-rollcall', repo: 'pytest-rollcall', title: ['pytest-rollcall', 'pytest-rollcall 测试遗漏检查'],
    access: 'public', field: 'systems', stage: ['CLI & interactive report', '命令行工具 · 在线报告'],
    summary: ['Two pytest runs each passed 60 tests. Find the 10 that never ran in a 100-test suite and run just those cases.', '两次 pytest 各通过 60 项，100 项里为什么还漏了 10 项？按用例 ID 对齐多轮记录，找出遗漏并单独补跑。'],
    lead: ['A developer and an AI assistant can each run a different subset and both see a green result. Rollcall records which tests ran, identifies overlap and flags results that predate a source change. The report works offline in English and Chinese.', '开发者和 AI 助手各跑一部分测试，两边都显示通过，交接时却说不清还有什么没跑。这个命令行工具会核对每轮实际选中的测试，找出重复与遗漏。改过代码后，它会提醒你哪些结论已经过期。'],
    stack: ['Python', 'pytest', 'pytest-xdist', 'JUnit XML', 'CLI', 'HTML', 'JSON'],
    flow: [['Collect IDs','收集用例'], ['Compare runs','合并去重'], ['Run missing tests','补跑遗漏'], ['Check freshness','核对时效']],
    sample: {
      caption: ['Cumulative results for a 100-test suite', '实测记录 · 100 个用例的累计结果'],
      columns: [['Stage','阶段'], ['Distinct passes','去重通过'], ['Missing','未选中']],
      rows: [[['First run','首轮后'],60,40], [['Second run','两轮后'],90,10], [['Gap run','补跑后'],100,0]],
    },
    metric: ['186', ['test IDs compared across two packages', '个用例在两个真实 Python 包中逐项核对']],
    finding: ['In local comparisons with Colorama and aioitertools, all 52 and 134 outcomes respectively matched separate full executions after filling the gaps. The 11 skipped tests stayed visible. Neither package received a clean pass.', '在 Colorama 与 aioitertools 两个包中，补跑后分别有 52 和 134 项结果与独立全量运行逐项一致。两组共 11 项跳过仍保留在报告里，工具没有把它们标成全部通过。'],
    demo: [['Try the five-stage report','体验五阶段报告'], ['https://zfen0061-lang.github.io/pytest-rollcall/#en','https://zfen0061-lang.github.io/pytest-rollcall/#zh']],
    sections: [
      [['Already have pytest reports?', '已经有 pytest 报告？'], ['Compare one trusted full JUnit XML report with up to 32 shards in your browser. Files stay on your device. The tool matches each test by its exact classname and name. Use the same revision and environment because XML alone cannot confirm either or establish a full pass.', '在浏览器里选一份可信的全量 JUnit XML 报告，再选最多 32 份分片报告。文件留在本机，工具按类名和测试名逐项核对遗漏、重复和结果冲突。请使用同一版代码和环境，XML 本身无法验证这两点，也不能证明全部测试通过。']],
      [['Count tests by identity', '为什么 60 加 60 只有 90'], ['The five-stage report uses results from real pytest runs. One selection covers cart and checkout, the next checkout and billing. Thirty checkout tests occur in both. Matching exact node IDs, including parameter IDs, reveals the ten refund tests that never ran.', '五阶段报告展示真实 pytest 运行的结果。第一轮测购物车与结算，第二轮测结算与账单。30 个结算用例重复，去重后只执行了 90 个。工具连同参数化用例编号一起核对，找出从未执行的 10 个退款用例。']],
      [['A combined pass and a single full run', '补齐和全量运行有什么区别'], ['The missing command selects only eligible cases never selected in the session. A clean union of subsets receives its own verdict. The default check still requires a single clean full run, which can expose interactions between tests.', '补跑命令只选择符合条件、此前从未被选中的用例。凑齐全部通过记录后，报告单独标记多轮合并结果。默认检查仍要求一次完整执行，保留发现顺序依赖与共享状态问题的机会。']],
      [['A passing result can expire', '修改过代码，旧结果还能用吗'], ['A change to a measured file or environment setting marks the existing evidence stale. Skips, failures and incomplete runs remain visible. Redacted exports replace parameterized names with case numbers. The inventory reflects pytest discovery and does not measure line coverage.', '被跟踪的文件或环境信息改变时，旧结果会标为过期。跳过、失败与中断仍可追查。分享前可把参数化名称替换成编号。核对范围由 pytest 默认收集规则决定，代码行覆盖率需要另行测量。']],
      [['When is it worth recording?', '什么情况下值得记录'], ['In five-trial local measurements, recording was slower on a fast 100-case suite. With a simulated 50 ms wait per test, the median for all three commands fell from 12.75 to 11.17 seconds. The linked script includes collection overhead.', '本机做了五轮对照，把首次收集和记录开销也计入总时间。快速用例直接全跑更省时。每项模拟等待 50 毫秒时，三个步骤的总耗时中位数从 12.75 秒降到 11.17 秒。']],
    ],
    resources: [[['Test evidence','逐项核对结果'], '/blob/main/evidence/packages.json'], [['Timing method','耗时与复现方法'], '/blob/main/docs/timing.md'], [['Example report','遗漏报告'], '/blob/main/examples/overlap.md'], [['Download','下载工具'], '/releases/latest'], [['Report an issue','反馈问题'], '/issues/new?template=reproduction.md']],
  },
  {
    slug: 'certificate-admin-console', repo: 'certificate-admin-console', title: ['Certificate Admin Console', '证书管理控制台'],
    access: 'public', field: 'systems', stage: ['Acceptance tested', '已完成验收'],
    summary: ['Design idempotent certificate issuance across tenants. Stream 100,000 rows while the console continues to answer list queries.', '多租户证书签发、幂等重试和审计追踪。10 万行 CSV 流式导出期间，列表查询仍可完成。'],
    lead: ['A lost response can turn one issuance into two when an administrator retries. A React console calls a FastAPI service that persists the result and its audit trail in one transaction. Tenant checks cover both data access and local date boundaries.', '管理员双击签发，或者服务端已写入却丢失响应时，怎样避免重复证书？React 控制台调用 FastAPI 服务，通过 SQLAlchemy Core 在事务内保存操作结果与审计记录，并按租户隔离权限和日期口径。'],
    stack: ['FastAPI', 'SQLAlchemy Core', 'React', 'TypeScript', 'Python'],
    flow: [['Scope the tenant','确认租户'], ['Check the key','核对请求键'], ['Issue once','签发并记账'], ['Replay the result','回放同一结果']],
    metric: ['100,000', ['rows in each of two identical exports', '行 CSV，两次导出逐字节相同']],
    finding: ['Four simultaneous requests, a later retry and a replay after restart produced one certificate and one issuance audit record.', '四次并发请求、稍后的重试和重启后的回放返回同一结果。数据库只新增一张证书和一条签发审计。'],
    sections: [
      [['One operation, one result', '让重试拿到原结果'], ['The same key and course replay the original response. Reusing the key for a different course returns HTTP 409. The first response remains available for a correct retry.', '相同请求键与课程组合可以回放首次响应。如果同一键被拿去签发另一门课程，接口返回 HTTP 409，原操作仍可以正确重试。']],
      [['Two tenants, two local dates', '同一时刻，两种本地日期'], ['The demo uses Sydney and Perth. The same instant can fall on different local dates. List, detail and CSV views have to agree within each tenant, and neither administrator can issue or revoke across the boundary.', '同一 UTC 时刻，在悉尼已进入次日，珀斯仍是前一天。列表、详情和导出都使用各自时区。跨租户请求不能修改证书或审计记录。']],
      [['An export under load', '导出时仍可查询'], ['A test held a 100,000-row stream open while a list request completed. It then repeated the export and checked order and every byte. The two files matched. The demo uses test administrator identities.', '验收时让 10 万行 CSV 保持流式输出，同时完成列表请求，再做第二次导出。两次顺序正确，文件逐字节一致。管理员身份使用演示数据。']],
    ],
    resources: [[['Seven acceptance checks','七项验收结果'], '/blob/main/ai/verification.md'], [['Reproduction steps','复现步骤'], '#verify-a1a7']],
  },
  {
    slug: 'fitwise', repo: 'FitWise', title: ['FitWise', 'FitWise 生活计划'],
    access: 'public', field: 'interactive', stage: ['Web demo', '在线演示'],
    summary: ['Resume an assessment after refresh and protect answers from conflicting browser tabs with row locks and revision checks.', '把多步测评、七日计划、计时与打卡连成完整流程。行锁和版本校验防止多个页面相互覆盖。'],
    lead: ['FitWise saves an assessment one answer at a time. A person can refresh midway, choose preferences and inspect a seven-day plan. The demo includes sample data and a simulated unlock.', 'FitWise 每一步都保存回答。用户可以随时刷新继续，配置偏好，查看一周计划和每日记录。演示提供示例数据和模拟解锁。'],
    stack: ['PostgreSQL', 'Express 5', 'TypeScript', 'Zod', 'Playwright', 'PGlite'],
    flow: [['Answer in steps','分步填写'], ['Save revision','保存版本'], ['Build a plan','生成计划'], ['Log progress','记录进展']],
    metric: ['HTTP 409', ['on conflicting writes from an older tab', '阻止旧页面覆盖新答案']],
    finding: ['A stale, conflicting write returns HTTP 409. Repeating an identical answer leaves the revision unchanged.', '从旧页面提交不同答案会得到 HTTP 409。重复提交同样的内容不会递增版本号。'],
    demo: [['Try the demo','体验示例'], 'https://fitwise-assessment.onrender.com/'],
    screenshot: {src: '/projects/fitwise.png', width: 1440, height: 932, alt: ['FitWise assessment and sample plan entry points on desktop.', 'FitWise 桌面端测评与示例计划入口。']},
    sections: [
      [['Two tabs, one assessment', '两个标签页，一份测评'], ['A revision travels with each step. If an older tab tries to replace a newer answer, the service rejects that change. The original user can refresh and recover the saved step.', '每次提交通知服务端当前版本。旧标签页不能覆盖新答案。用户刷新后可以从已保存的步骤继续。']],
      [['A week of activity', '一周的使用过程'], ['Meals, timed activity, check-ins and progress use the same saved session. Replacing a meal clears its earlier check-in. Daily entries merge by date and task so unrelated updates survive.', '餐单、运动计时、打卡和进展共用当前会话。换餐后清除该餐的打卡，日记按日期和任务合并，其他记录保持不变。']],
      [['Check it on a phone', '在手机上验证'], ['HTTP tests cover step order, retries and isolation between sessions. Playwright covers desktop and mobile browser paths. The example unlock changes demo state only. Use fictional data when exploring it.', '接口测试覆盖步骤顺序、重试和会话隔离。Playwright 同时走桌面和移动端流程。体验时请使用虚构数据，解锁仅改变演示状态。']],
      [['Keep concurrent edits predictable', '从连接池到版本冲突'], ['The hosted build uses a PostgreSQL connection pool. A transaction locks the relevant row and checks the expected revision. An identical retry reuses the result, and a stale, conflicting update returns HTTP 409. PGlite supports local single-process demonstrations.', '在线版采用 PostgreSQL 连接池，事务内锁定目标行并检查请求版本。相同内容的重试复用结果，旧页面提交冲突内容返回 HTTP 409。本机单进程演示也可使用 PGlite。']],
    ],
    resources: [[['API and browser tests','接口与浏览器测试'], '/tree/main/tests'], [['Mobile progress screen','手机进展页'], '/blob/main/docs/progress.png']],
  },
  {
    slug: 'xiangye-platform', repo: 'xiangye-platform', title: ['Xiangye Market', '乡野集'],
    access: 'private', field: 'systems', stage: ['Commerce prototype', '电商原型'],
    summary: ['Coordinate buyers, farmers and administrators through an order without overselling inventory.', '消费者、农户和管理员共用一条订单流程，库存不足时整单回滚。'],
    lead: ['Two buyers reach the last item at the same time. In this agricultural marketplace prototype, the backend decides who can reserve stock, which order a farmer may ship and when a cancellation releases inventory.', '两位买家同时抢最后一件商品。这个农产品电商原型需要在服务端判断谁能扣减库存、哪位农户可以发货，以及取消订单时什么时候该恢复库存。'],
    stack: ['Java', 'Spring Boot', 'Vue 3', 'H2', 'JDBC'],
    flow: [['Browse produce','挑选商品'], ['Reserve stock','预留库存'], ['Fulfil an order','模拟发货'], ['Confirm receipt','确认并评价']],
    metric: ['12', ['backend tests passed', '项后端测试通过']],
    finding: ['Twelve backend tests pass, including concurrent requests for the final item, rollbacks, role boundaries and the order lifecycle.', '12 项后端测试通过，覆盖最后一件库存并发争抢、整单回滚、角色隔离和订单流转。'],
    sections: [
      [['A complete order or none', '一件不足，整单回滚'], ['The service verifies quantities and totals inside the order operation. If a second product has insufficient stock, the earlier deduction must be undone. A cancelled unpaid order releases its reservation.', '下单时核对数量和金额。多件商品中只要有一件库存不足，已经扣减的库存也要回滚。未付款订单取消后释放原预留量。']],
      [['Who can ship it?', '谁能发货'], ['Customers, sellers and administrators have different responsibilities. The backend checks the authenticated role and the order owner before allowing a change.', '消费者、农户和管理员有不同权限。后端根据已登录身份和订单归属决定能否操作，页面显示的按钮只提供入口。']],
      [['Two demo environments', '两种演示环境'], ['The standalone Vue demo stores sample actions in the browser. The Spring Boot build uses H2 and JDBC. Payments, shipment details and customers are fictional. The tests exercise the backend with an in-memory database.', '独立 Vue 演示把操作留在浏览器中。Spring Boot 版使用 JDBC 与 H2，自动化验收使用内存库。付款、物流和用户均为教学模拟。']],
    ],
  },
  {
    slug: 'ocean-conquest', repo: 'ocean-conquest', title: ['Ocean Conquest', '海岛战争 · 潮汐航线'],
    access: 'public', field: 'interactive', stage: ['Playable', '可以试玩'],
    summary: ['Command fleets across 200 scenarios with one battle engine for the browser and Douyin.', '在 200 场战役中调度舰队，浏览器和抖音小游戏共享一套战斗规则。'],
    lead: ['Drag across friendly islands, choose a target and watch the fleets converge. Captured ports change the balance of the next encounter. The campaign grows from simple routes to battles with multiple rival factions.', '划过己方岛屿，再选择目标，多支舰队会同时出发。港口易手会改变后续兵力。战役从简单双方争夺，逐步发展到多方夹击与据点防御。'],
    stack: ['JavaScript', 'Canvas', 'Node.js'],
    flow: [['Select ports','选择港口'], ['Send fleets','调度舰队'], ['Resolve collisions','结算交战'], ['Save progress','保存进度']],
    metric: ['200', ['scenarios across four regions', '场战役，覆盖四片海域']],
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
    slug: 'aurora-creator-studio', repo: 'aurora-creator-studio', title: ['Aurora Creator Studio', '极光创作台 Aurora'],
    access: 'private', field: 'studio', stage: ['Browser prototype', '浏览器原型'],
    summary: ['Make a vertical promo in one click from up to three photos and an optional recording, with five story templates in the browser.', '浏览器一键成片，用 1–3 张照片和可选原声，切换五种叙事模板，直接录制竖屏宣传片。'],
    lead: ['A shop owner has three photos and one fact worth sharing. The browser prototype turns those materials into a short vertical video, with a preview before the final recording.', '一家小店，三张照片，一个想告诉顾客的细节。创作者在浏览器里选择叙事方式，试听自己的声音，核对画面后再生成竖屏短片。'],
    stack: ['Canvas 2D', 'Web Audio', 'MediaRecorder', 'JavaScript'],
    flow: [['Choose a brief','选择场景'], ['Add photos','加入照片'], ['Preview narration','预览口播'], ['Record video','录制成片']],
    metric: ['5', ['story templates built into the browser', '种竖屏短片叙事模板']],
    finding: ['One set of photos can tell five different stories. A product demo and a local shop introduction use different shot order, caption timing and emphasis.', '同一套照片可以对照五种叙事。产品展示与同城到店会采用不同的镜头顺序、字幕节奏和内容重点。'],
    sections: [
      [['Decide what matters first', '先选要讲的重点'], ['The noodle shop sample lets the creator compare a visit, a vlog, a product showcase, a company introduction and a brand story before supplying any files.', '面馆样例可在同城到店、Vlog、产品展示、企业宣传和品牌故事之间切换。用户先比较章节与节奏，再决定用什么素材。']],
      [['Small inputs', '少量素材也能试做'], ['The editor accepts one to three photos and an optional recording of up to a minute. Without audio the clip stays silent. The creator can preview both the sequence and captions before export.', '使用 1 至 3 张有权使用的照片，可选录制或导入最长一分钟的音频。没有音频时保持静音，导出前可以先核对顺序和字幕。']],
      [['Respect browser limits', '浏览器录制的边界'], ['Export records a 720 × 1280 composition in real time. MP4 is preferred where supported, with a WebM fallback. Moving the recording tab into the background cancels the capture.', '按实际片长录制 720 × 1280 的画面。浏览器支持时优先 MP4，否则回退 WebM。标签页切入后台会取消本次录制。']],
    ],
  },
  {
    slug: 'polo-copytrade', repo: 'polo-copytrade', title: ['Polo CopyTrade', 'Polo CopyTrade'],
    access: 'public', field: 'systems', stage: ['Under validation', '验证中'],
    summary: ['Track order intent across retries, restarts and uncertain exchange responses.', '持久化委托意图，在重启、重试和交易所响应不确定时核对真实状态。'],
    lead: ['If a request times out after an order leaves the machine, sending it again can duplicate the order. This local application records the intent first and checks the exchange before deciding what to do next.', '请求发出后超时，盲目重发可能产生重复订单。本机应用先保存委托意图，再查询交易所状态，确定后续动作。'],
    stack: ['Python', 'Playwright', 'Binance Futures API', 'JavaScript', 'PyInstaller'],
    flow: [['Deduplicate','信号去重'], ['Persist intent','保存意图'], ['Check fills','核对成交'], ['Reconcile','更新账本']],
    metric: ['4', ['virtual orders in the demo verification', '笔模拟资金委托完成验证']],
    finding: ['The verification record includes four virtual-fund orders and a recovered cancellation. No real-money round trip was run during development.', '验证记录涵盖四笔模拟资金委托和一次撤单状态恢复。开发期间没有完成真实资金交易回路。'],
    sections: [
      [['An order has a history', '每笔订单都有来路'], ['Playwright observes public activity. Python normalizes each signal, checks for a duplicate and applies the configured price and size limits. The durable order ledger pairs each intent with the exchange response.', 'Playwright 观察公开操作。Python 规范化信号、去重，检查价格偏差和数量限制。本地账本先保存订单意图，再记录交易所响应。']],
      [['Execution workspaces', '执行环境隔离'], ['The paper lab simulates fills locally. Futures Demo uses a separate ledger and virtual funds. Production starts disarmed and can place real orders only after the user explicitly enables the session. The older Windows preview predates these source changes.', '纸面模拟在本地计算成交。Futures Demo 使用独立账本与虚拟资金。生产环境默认关闭，人工明确启动后才可能发出真实订单。旧版 Windows 预览包早于这些源码变更。']],
      [['Validation status', '已验证的范围'], ['Tests cover duplicate events, restarts, partial fills and cancellation uncertainty. The recorded Demo checks include protective stops and a retry of a status query. Stop-trigger reconciliation still needs validation. The project makes no performance claim.', '测试覆盖重复事件、重启、部分成交和撤单状态不确定。模拟环境记录了保护单与状态查询恢复。保护单实际触发后的对账仍需验证。项目只展示工程实现。']],
    ],
    resources: [[['Demo verification record','模拟验证记录'], '/blob/main/docs/DEMO_VERIFICATION.md'], [['Execution architecture','执行设计'], '/blob/main/docs/REAL_EXECUTION.md']],
  },
  {
    slug: 'aoying-monitor', repo: 'aoying-monitor', title: ['Aoying Monitor', '熬鹰 · 活动提醒'],
    access: 'private', field: 'systems', stage: ['Local utility', '本机工具'],
    summary: ['Detect new events in a public activity feed and recover missed notifications after a restart.', '跟踪公开活动变化，跨重启去重，并在邮件发送失败后恢复待发队列。'],
    lead: ['Public activity can arrive twice in a second. A refresh can also reveal an older page of history. This monitor separates those cases before deciding whether a new notification is due.', '一秒内可能出现两条相似记录，刷新也可能只是补出了更早的历史。监控工具需要先分清两种情况，再判断哪些事件需要通知。'],
    stack: ['Python', 'Playwright', 'SMTP', 'SQL'],
    flow: [['Read the feed','读取公开记录'], ['Match events','对照事件'], ['Queue alerts','写入队列'], ['Retry delivery','失败后重试']],
    metric: ['17', ['offline tests passed', '项离线测试通过']],
    finding: ['Seventeen offline tests passed across the monitor and its separate execution simulator. Validation used temporary databases and test doubles.', '监控与独立执行模拟模块合计通过 17 项离线测试。测试使用临时数据库和模拟服务。'],
    sections: [
      [['A baseline for the first read', '首次读取先建立基线'], ['The monitor records existing activity before sending alerts. When older entries become visible later, it compares them with known history to avoid announcing them as new events.', '第一次读取只记录已有活动。后续加载到更久以前的记录时，先和已知历史对齐，避免把历史补页当作新事件。']],
      [['Same timestamp, separate records', '同一个时间也可能有多条记录'], ['When an event ID is missing, the monitor tracks a fingerprint of the visible fields and a count of identical occurrences. Source time and discovery time stay distinct.', '没有事件编号时，用可见字段指纹和相同记录的出现次数一起识别。页面时间与本机发现时间分开记录，保留时区的不确定性。']],
      [['A queue survives restarts', '重启后找回待发送的通知'], ['The persistent queue keeps failed deliveries pending. If the source format changes or a gap cannot be reconciled, the monitor reports the uncertainty. The notification entry point is separate from execution.', '发送失败的事件保留在持久化队列中。如果页面结构变化或历史记录无法衔接，监控会提示可能漏读。邮件监控与执行模块使用不同入口。']],
    ],
  },
];
