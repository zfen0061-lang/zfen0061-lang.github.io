import type { Words } from './site';

export const disciplines = {
  ui: ['Interfaces', '界面与无障碍'],
  data: ['Data & retrieval', '数据与检索'],
  tools: ['Developer tools', '开发工具'],
} satisfies Record<string, Words>;

export const states = {
  merged: ['Merged', '已合并'],
  review: ['In review', '评审中'],
  open: ['Open PR', '开放中'],
  draft: ['Draft', '草稿'],
  closed: ['Closed', '已关闭'],
} satisfies Record<string, Words>;

type MergeEvidence = {
  commit: string;
  release?: { tag: string; url: string };
  port?: { author: string; branch: string; url: string };
} & ({ approval: string } | { feedback: string } | { automatedReview: string } | { mergeEvent: string });
type Stage = keyof typeof states;
type PendingStage = Exclude<Stage, 'merged' | 'closed'>;
type ClosedEvidence = { decision: string };

export type Contribution = {
  project: string;
  repo: string;
  number: number;
  category: keyof typeof disciplines;
  change: Words;
  stars: number;
  issue: number | null;
  relatedIssue?: number;
} & (
  | { state: 'merged'; evidence: MergeEvidence }
  | { state: 'closed'; evidence: ClosedEvidence }
  | { state: PendingStage }
);

// GitHub stargazerCount on the upstream repositories, not stars on my forks.
export const observedOn = '2027-01-01';
export const stages = Object.keys(states) as Contribution['state'][];
const upstreamStars = {
  'AlaSQL/alasql': 7304,
  'Choices-js/Choices': 6817,
  'antvis/G2': 12699,
  'apache/echarts': 68185,
  'chartist-js/chartist': 13473,
  'codex-team/editor.js': 32028,
  'dermotduffy/advanced-camera-card': 1253,
  'django-json-api/django-rest-framework-json-api': 1254,
  'frictionlessdata/frictionless-py': 871,
  'hhatto/autopep8': 4652,
  'jieter/django-tables2': 2004,
  'made-in-common/taze': 4317,
  'matraic/m3e': 388,
  'mdx-js/mdx': 19919,
  'morluto/rea': 519271,
  'openng-org/optimus-ui': 880,
  'prompt-toolkit/python-prompt-toolkit': 10648,
  'pyparsing/pyparsing': 2499,
  'sat-06/PaperMindAI': 3,
  'spartan-ng/spartan': 3039,
  'sphinx-doc/sphinx': 8137,
  'spotify/luigi': 18816,
  'stablyai/orca': 229683,
  'wanasit/chrono': 5311,
};

function patch(project: string, repo: keyof typeof upstreamStars, number: number, issue: number | null, category: Contribution['category'], en: string, zh: string, status: PendingStage | MergeEvidence | ClosedEvidence = 'open', relatedIssue?: number): Contribution {
  const change: Words = [en, zh];
  const info = { project, repo, number, issue, relatedIssue, category, change, stars: upstreamStars[repo] };
  if (typeof status === 'string') return { ...info, state: status };
  return 'decision' in status
    ? { ...info, state: 'closed', evidence: status }
    : { ...info, state: 'merged', evidence: status };
}
export const pull = (p: Contribution) => 'https://github.com/' + p.repo + '/pull/' + p.number;

// A merged label needs evidence in the upstream repository. The linked PR is the live record.
export const contributions: Contribution[] = [
  patch('M3E', 'matraic/m3e', 222, 219, 'ui',
    'Restored keyboard scrolling in long dialogs with no focusable content. All 42 Chromium dialog tests passed.',
    '修复键盘用户无法滚动长弹窗正文的问题。Chromium 下 42 项弹窗测试全部通过。', {
      commit: 'https://github.com/matraic/m3e/commit/57753340d6376dea0452f96e9f01eb8eba4c79c9',
      release: { tag: 'v2.18.0', url: 'https://github.com/matraic/m3e/releases/tag/v2.18.0' },
      feedback: 'https://github.com/matraic/m3e/pull/222#issuecomment-8195826935',
    }),
  patch('REA', 'morluto/rea', 26551, null, 'ui',
    'Kept the footer link reachable by keyboard and click under all 26 language suggestions at 320 px. Ready for maintainer review.',
    '修复语言提示条遮挡页脚链接的问题。320 像素宽下实测 26 种语言提示，均可用键盘和鼠标访问。已送审，等待维护者评审。'),
  patch('REA', 'morluto/rea', 27021, null, 'ui',
    'Made Escape clear a contributor search while preserving focus and text during composition. In WebKit the test page went from zero matches back to all 644 contributors.',
    '按 Esc 清空贡献者搜索并保留焦点，输入法组字时保留已输入内容。WebKit 测试页从 0 条匹配恢复显示全部 644 位贡献者。'),
  patch('Orca', 'stablyai/orca', 102193, 101525, 'ui',
    'When a batch import stops, the notice names the untried folders. An earlier folder awaiting review no longer inflates the count. I checked 21 simulated batches and 12 Chromium scenarios.',
    '批量添加中断后，提示会列出尚未尝试的目录。之前需要单独确认的目录不会再计入剩余数量。我核对了 21 组模拟批次和 12 个 Chromium 场景。'),
  patch('Orca', 'stablyai/orca', 102187, 102175, 'data',
    'A Hebrew CSV export put −5 before −25. I fixed how the sorter handles invisible marks and padding. Neil extended the fix to currency codes. All 16 inspection tests and 106 additional comparisons passed.',
    '希伯来语 CSV 导出会把 −5 排在 −25 前面。我修复了方向标记和空格影响排序的问题，Neil 补齐了货币代码场景。16 项单测和 106 项排序对照通过。', {
      commit: 'https://github.com/stablyai/orca/commit/be0e7834eea35c123987e58877b8daea7c50689a',
      feedback: 'https://github.com/stablyai/orca/pull/102187#discussion_r5118545071',
    }),
  patch('Orca', 'stablyai/orca', 102118, 102116, 'ui',
    'Localized iteration dates in GitHub Projects tables and roadmaps. For a synthetic April 3–9 iteration, the French headers changed from 4/3 – 4/9 to 03/04 – 09/04. English stayed the same.',
    '让 GitHub Projects 的表格和路线图按界面语言显示迭代日期。用 4 月 3 日至 9 日的合成样例验证，法语表头从 4/3 – 4/9 改为 03/04 – 09/04，英语显示保持不变。', {
      commit: 'https://github.com/stablyai/orca/commit/9adda14a2f9001db3cae7b38c34c66afe0a0be72',
      mergeEvent: 'https://github.com/stablyai/orca/pull/102118#event-41484153411',
    }),
  patch('Orca', 'stablyai/orca', 102099, 102094, 'tools',
    'Fixed a Markdown bug that could rewrite [id] inside app/users/[id]/page.tsx. In Chromium, I edited, saved and reopened a synthetic Linear description. The path stayed intact and the separate [id] reference still resolved.',
    '修复编辑 Linear 问题描述时把 app/users/[id]/page.tsx 里的 [id] 误当成引用的问题。我在 Chromium 中编辑、保存并重新打开合成样例，确认文件路径保留原样，正文中的 [id] 引用也指向正确地址。', {
      commit: 'https://github.com/stablyai/orca/commit/54bd00bac2d67437a6c9a8128f5be2fad8acf60e',
      feedback: 'https://github.com/stablyai/orca/pull/102099#discussion_r5118284190',
    }),
  patch('Orca', 'stablyai/orca', 102036, 102030, 'data',
    'Fixed CSV sorting for Danish prices. The viewer now places 75,00 kr. before 1.250,50 kr. The new regression test failed before the patch, then all 13 tests passed.',
    '修复 CSV 查看器把丹麦克朗金额当文本排序的问题。现在 75,00 kr. 排在 1.250,50 kr. 前面。新增回归用例在原版失败，修复后 13 项测试全部通过。', {
      commit: 'https://github.com/stablyai/orca/commit/6e949022a476edb212372deed2ff0514e56023b8',
      automatedReview: 'https://github.com/stablyai/orca/pull/102036#discussion_r5118047829',
    }),
  patch('Orca', 'stablyai/orca', 98997, 102066, 'tools',
    'Aligned the Windows + menu with Ctrl+T. In an isolated ConPTY test, the menu and search both launched the saved PowerShell 7.',
    '让 Windows「+」菜单与 Ctrl+T 使用同一终端。隔离的 ConPTY 测试确认，菜单和搜索都能启动已保存的 PowerShell 7。', 'open', 75777),
  patch('Orca', 'stablyai/orca', 93592, 86002, 'tools',
    'Let busy hosts cap concurrent Git jobs across workspaces and reuse successful directory listings. Keep the existing defaults.',
    '允许同一主机上的多个工作区共用 Git 并发上限，复用成功获取的目录列表，保留原有默认行为。'),
  patch('Orca', 'stablyai/orca', 102061, 102056, 'ui',
    'I used synthetic skill descriptions to show how “istanbul” could find “İstanbul”. The maintainer kept simple lowercase matching because these names rarely appear and extra matching rules would need upkeep across lists.',
    '我用合成的技能数据验证了如何让 istanbul 搜到「İstanbul」。维护者认为这类名称在实际列表中很少出现，在各个列表同步维护额外规则成本较高，因此保留原有的小写匹配。', {
      decision: 'https://github.com/stablyai/orca/pull/102061#issuecomment-8288226909',
    }),
  patch('Apache ECharts', 'apache/echarts', 22125, 12594, 'ui',
    'Refresh the data view after chart updates while preserving unsaved edits. All five regression tests passed. Awaiting review.',
    '图表更新后刷新已打开的数据视图，保留用户尚未保存的输入。5 项回归测试通过，等待评审。'),
  patch('PaperMindAI', 'sat-06/PaperMindAI', 44, 21, 'data',
    'Built an offline retrieval benchmark that maps citations to source pages. Increasing retrieval depth from 3 to 6 improved evidence coverage from 7/8 to 8/8 questions.',
    '开发离线检索评测工具，逐页核对引用。合成样本中，检索深度从 3 增至 6 时，证据齐全的问题从 7/8 增至 8/8。', {
      commit: 'https://github.com/sat-06/PaperMindAI/commit/c9d4dc9f7403b0d05ecdf005d3caf8820756097c',
      approval: 'https://github.com/sat-06/PaperMindAI/pull/44#pullrequestreview-6570940210',
    }),
  patch('Editor.js', 'codex-team/editor.js', 3125, 2976, 'ui',
    'Anchor block controls to the first input with a layout box. Two new Cypress cases reproduced the positioning bug. All 11 passed after the fix.',
    '按首个有实际布局的输入框定位工具栏，避免隐藏字段把按钮推到页顶。两个新增场景复现问题，修复后 11 项 Cypress 测试全部通过。'),
  patch('MDX', 'mdx-js/mdx', 2723, 2722, 'tools',
    'Include exports added by recma plugins when compiling an MDX function body.',
    '编译为函数体时，把 recma 插件追加的导出也纳入最终结果。'),
  patch('Spotify Luigi', 'spotify/luigi', 3559, 3036, 'tools',
    'Use Python’s streaming gzip on Windows and keep the target’s atomic write behavior intact.',
    'Windows 本地目标使用 Python 流式 gzip，同时保留原子写入语义。'),
  patch('Chartist', 'chartist-js/chartist', 1571, 701, 'ui',
    'Draw bars from a custom baseline so a positive value can sit below its target.',
    '为柱状图增加可设置的基线，展示正数低于目标时的差额。'),
  patch('AntV G2', 'antvis/G2', 8653, 5500, 'ui',
    'Align links to the visible edges of stacked bars when the maximum width limits the rendered bar.',
    '柱宽受限时，让堆叠柱之间的连接线贴合实际渲染边缘。'),
  patch('Prompt Toolkit', 'prompt-toolkit/python-prompt-toolkit', 2230, 1864, 'tools',
    'Offer a native directory separator on path completion without adding a second slash.',
    '路径补全可选追加本机目录分隔符，避免重复斜杠。'),
  patch('Sphinx', 'sphinx-doc/sphinx', 15046, 9502, 'tools',
    'Keep Unicode letters and numbers when creating a default EPUB filename from a book title.',
    '从书名生成 EPUB 默认文件名时，保留中文等 Unicode 字母和数字。'),
  patch('AlaSQL', 'AlaSQL/alasql', 3407, 3326, 'data',
    'Preserved index parameters for later inserts and resolved a conflict with the upstream variable fix. All 26 focused tests passed.',
    '保留创建索引时绑定的参数，确保后续插入使用相同的键值。已解决与上游变量修复的冲突，26 项针对性测试通过。'),
  patch('Choices.js', 'Choices-js/Choices', 1523, 1348, 'ui',
    'Keep remove buttons outside listbox options in searchable multiple selects.',
    '多选搜索控件将删除按钮放到列表选项之外，改善辅助技术下的交互。'),
  patch('Chrono', 'wanasit/chrono', 760, 438, 'data',
    'Parse English dates such as “Monday after next” without dropping the time. The build and coverage checks passed.',
    '解析英语中的 “Monday after next”，保留紧随其后的时间。构建和覆盖率检查均已通过。'),
  patch('autopep8', 'hhatto/autopep8', 888, 241, 'tools',
    'Apply whole-file fixes when a line range covers every line, while respecting smaller selections.',
    '选区覆盖整份文件时执行全局修复，局部选区仍限制修改范围。'),
  patch('taze', 'made-in-common/taze', 362, 206, 'tools',
    'Exclude named workspace catalogs from dependency updates across pnpm, Yarn and Bun.',
    '支持按名称排除 pnpm、Yarn 与 Bun 工作区的依赖目录。'),
  patch('spartan', 'spartan-ng/spartan', 2007, 2006, 'ui',
    'Disable combobox options when the parent control is disabled.',
    '让组合框选项跟随父控件的禁用状态。'),
  patch('pyparsing', 'pyparsing/pyparsing', 831, 525, 'tools',
    'Avoid copying the same grammar subtree repeatedly. An 80-level test went from 3,320 word copies to 81.',
    '减少语法子树重复复制。80 层嵌套用例中，词项复制调用从 3,320 次降到 81 次。'),
  patch('Django Tables 2', 'jieter/django-tables2', 1078, 908, 'ui',
    'Let tables and columns add custom HTML attributes to sortable header links.',
    '允许表格和列为表头排序链接设置自定义 HTML 属性。'),
  patch('Django REST JSON:API', 'django-json-api/django-rest-framework-json-api', 1375, 1236, 'data',
    'Use serialized StringRelatedField values for relationship identifiers without another lookup.',
    '把序列化得到的 StringRelatedField 值用作关联标识，省去重复查询。'),
  patch('Advanced Camera Card', 'dermotduffy/advanced-camera-card', 3043, 2638, 'ui',
    'Keep the last media filter option clickable beyond the edge of a short drawer.',
    '调整媒体筛选下拉层，让较矮抽屉外的最后一个选项仍可点击。'),
  patch('Optimus UI', 'openng-org/optimus-ui', 2664, 2662, 'ui',
    'Fixed date pickers sliding off screen in right-to-left layouts and a 5.25 px shift during the opening animation. All 154 focused tests passed.',
    '修复从右向左布局时日期选择器越界及展开动画中偏移 5.25 像素的问题。154 项针对性测试全部通过。', {
      commit: 'https://github.com/openng-org/optimus-ui/commit/f9484e689f3ed4ca510b26b9b1c9ea82f6761d2d',
      port: { author: 'MeAkib', branch: 'next', url: 'https://github.com/openng-org/optimus-ui/pull/2698' },
      approval: 'https://github.com/openng-org/optimus-ui/pull/2664#pullrequestreview-6565902495',
    }),
  patch('Frictionless', 'frictionlessdata/frictionless-py', 1918, 1849, 'data',
    'Preserve four-digit years such as 0001 through a calendar field round trip.',
    '读写日期字段时保留 0001 等四位年份，避免写回后丢失前导零。'),
].sort((a, b) => stages.indexOf(a.state) - stages.indexOf(b.state) ||
  b.stars - a.stars || a.repo.localeCompare(b.repo));

export const mergedContributions = contributions.filter(p => p.state === 'merged');

export interface CommunityNote {
  subject: string;
  kind: Words;
  detail: Words;
  url: string;
}

export const community: CommunityNote[] = [
  {
    subject: 'QwenPaw #9554', kind: ['Bug report', '问题报告'],
    detail: ['Reported a missed notification at the 500-record cutoff. Fourfire-lee added a regression test in PR #9560.', '我报告了第 500 条失效记录导致通知漏发的问题。Fourfire-lee 在修复提案 #9560 中加入了回归测试。'],
    url: 'https://github.com/agentscope-ai/QwenPaw/issues/9554',
  },
  {
    subject: 'Hello-Agents #542', kind: ['Issue comment', '问题复现'],
    detail: ['Used a mock forecast to trace an invented temperature from the backend to the itinerary.', '用模拟天气数据追踪错误温度，核对后端结果和行程页面。'],
    url: 'https://github.com/datawhalechina/hello-agents/issues/542#issuecomment-8190831108',
  },
  {
    subject: 'Hello-Agents #1129', kind: ['PR comment', '补充用例'],
    detail: ['Found a multiline note that breaks the next session’s Markdown header and shared a regression case.', '复现多行笔记破坏 Markdown 文件头、跨会话丢失上下文的情况，提供回归用例。'],
    url: 'https://github.com/datawhalechina/hello-agents/pull/1129#issuecomment-8190822996',
  },
  {
    subject: 'Orca #6231', kind: ['Discussion', '讨论回复'],
    detail: ['Explained how to set separate Chinese fallback fonts for the interface and terminal.', '说明如何分别为界面和终端配置中文回退字体。'],
    url: 'https://github.com/stablyai/orca/discussions/6231#discussioncomment-20884344',
  },
  {
    subject: 'Orca #7833', kind: ['Discussion', '讨论回复'],
    detail: ['Outlined a way to amend an unshared commit without editing its message.', '说明如何在不改提交说明的前提下补充尚未推送的本地提交。'],
    url: 'https://github.com/stablyai/orca/discussions/7833#discussioncomment-20884411',
  },
  {
    subject: 'workmux #409', kind: ['Discussion', '讨论回复'],
    detail: ['Suggested using tracked manifests to separate host and guest build directories before the first install.', '建议用受版本管理的清单文件定位依赖目录，在首次安装前隔离宿主机与虚拟机的构建产物。'],
    url: 'https://github.com/raine/workmux/discussions/409#discussioncomment-20884401',
  },
];
