import type { Words } from './site';

export const disciplines = {
  ui: ['Interfaces', '界面与无障碍'],
  data: ['Data & retrieval', '数据与检索'],
  tools: ['Developer tools', '开发工具'],
} satisfies Record<string, Words>;

export interface Contribution {
  project: string;
  repo: string;
  number: number;
  category: keyof typeof disciplines;
  change: Words;
  merged: boolean;
  stars: number;
}

// GitHub stargazerCount on the upstream repositories, not stars on my forks.
export const observedOn = '2026-12-30';
const upstreamStars = {
  'AlaSQL/alasql': 7304,
  'Choices-js/Choices': 6816,
  'antvis/G2': 12700,
  'apache/echarts': 68113,
  'chartist-js/chartist': 13471,
  'codex-team/editor.js': 32032,
  'dermotduffy/advanced-camera-card': 1253,
  'django-json-api/django-rest-framework-json-api': 1254,
  'frictionlessdata/frictionless-py': 870,
  'hhatto/autopep8': 4654,
  'jieter/django-tables2': 2005,
  'made-in-common/taze': 4315,
  'matraic/m3e': 381,
  'mdx-js/mdx': 19918,
  'morluto/rea': 515470,
  'openng-org/optimus-ui': 878,
  'prompt-toolkit/python-prompt-toolkit': 10647,
  'pyparsing/pyparsing': 2498,
  'sat-06/PaperMindAI': 2,
  'spartan-ng/spartan': 3039,
  'sphinx-doc/sphinx': 8132,
  'spotify/luigi': 18813,
  'stablyai/orca': 222763,
  'wanasit/chrono': 5312,
};

function patch(project: string, repo: keyof typeof upstreamStars, number: number, category: Contribution['category'], en: string, zh: string, merged = false): Contribution {
  return { project, repo, number, category, change: [en, zh], merged, stars: upstreamStars[repo] };
}
export const pull = (p: Contribution) => 'https://github.com/' + p.repo + '/pull/' + p.number;

// A merged label needs evidence in the upstream repository. The linked PR is the live record.
export const contributions = [
  patch('M3E', 'matraic/m3e', 222, 'ui',
    'Make overflowing dialog text reachable with Tab and Page Down when there is no focusable child.',
    '当长弹窗里没有可聚焦的子元素时，允许用户用 Tab 进入正文，再用翻页键滚动。', true),
  patch('REA', 'morluto/rea', 26551, 'ui',
    'Keep focused footer links visible under the language prompt on small screens. Checked at 320 × 540 with text at 125%.',
    '修复语言提示条遮挡页脚焦点的问题，在 320 × 540 的窗口下放大文字到 125% 复测键盘导航。'),
  patch('Orca', 'stablyai/orca', 93592, 'tools',
    'Let busy hosts cap concurrent Git jobs across workspaces and reuse successful directory listings. Keep the existing defaults.',
    '允许同一主机上的多个工作区共用 Git 并发上限，复用成功获取的目录列表，保留原有默认行为。'),
  patch('Apache ECharts', 'apache/echarts', 22125, 'ui',
    'Refresh an open data view after a chart update while preserving unsaved edits.',
    '图表更新后刷新已打开的数据视图，保留用户尚未保存的输入。'),
  patch('PaperMindAI', 'sat-06/PaperMindAI', 44, 'data',
    'Benchmark evidence retrieval offline and show why a relevant first hit can still miss a necessary source.',
    '加入离线证据检索评测，定位第一条结果正确却遗漏另一份关键材料的情况。'),
  patch('Editor.js', 'codex-team/editor.js', 3125, 'ui',
    'Anchor block controls to the first input with a layout box. Two new Cypress cases reproduced the positioning bug. All 11 passed after the fix.',
    '按首个有实际布局的输入框定位工具栏，避免隐藏字段把按钮推到页顶。两个新增场景复现问题，修复后 11 项 Cypress 测试全部通过。'),
  patch('MDX', 'mdx-js/mdx', 2723, 'tools',
    'Include exports added by recma plugins when compiling an MDX function body.',
    '编译为函数体时，把 recma 插件追加的导出也纳入最终结果。'),
  patch('Spotify Luigi', 'spotify/luigi', 3559, 'tools',
    'Use Python’s streaming gzip on Windows and keep the target’s atomic write behavior intact.',
    'Windows 本地目标使用 Python 流式 gzip，同时保留原子写入语义。'),
  patch('Chartist', 'chartist-js/chartist', 1571, 'ui',
    'Draw bars from a custom baseline so a positive value can sit below its target.',
    '为柱状图增加可设置的基线，展示正数低于目标时的差额。'),
  patch('AntV G2', 'antvis/G2', 8653, 'ui',
    'Align links to the visible edges of stacked bars when the maximum width limits the rendered bar.',
    '柱宽受限时，让堆叠柱之间的连接线贴合实际渲染边缘。'),
  patch('Prompt Toolkit', 'prompt-toolkit/python-prompt-toolkit', 2230, 'tools',
    'Offer a native directory separator on path completion without adding a second slash.',
    '路径补全可选追加本机目录分隔符，避免重复斜杠。'),
  patch('Sphinx', 'sphinx-doc/sphinx', 15046, 'tools',
    'Keep Unicode letters and numbers when creating a default EPUB filename from a book title.',
    '从书名生成 EPUB 默认文件名时，保留中文等 Unicode 字母和数字。'),
  patch('AlaSQL', 'AlaSQL/alasql', 3407, 'data',
    'Keep the parameter values bound when creating an index so later inserts use the same keys.',
    '保留索引创建时绑定的参数，使后续插入和已有行使用同一套键值。'),
  patch('Choices.js', 'Choices-js/Choices', 1523, 'ui',
    'Keep remove buttons outside listbox options in searchable multiple selects.',
    '多选搜索控件将删除按钮放到列表选项之外，改善辅助技术下的交互。'),
  patch('Chrono', 'wanasit/chrono', 760, 'data',
    'Parse English dates such as “Monday after next” and keep the following time attached.',
    '解析英语中的 “Monday after next”，并正确合并后面的时间。'),
  patch('autopep8', 'hhatto/autopep8', 888, 'tools',
    'Apply whole-file fixes when a line range covers every line, while respecting smaller selections.',
    '选区覆盖整份文件时执行全局修复，局部选区仍限制修改范围。'),
  patch('taze', 'made-in-common/taze', 362, 'tools',
    'Exclude named workspace catalogs from dependency updates across pnpm, Yarn and Bun.',
    '支持按名称排除 pnpm、Yarn 与 Bun 工作区的依赖目录。'),
  patch('spartan', 'spartan-ng/spartan', 2007, 'ui',
    'Disable combobox options when the parent control is disabled.',
    '让组合框选项跟随父控件的禁用状态。'),
  patch('pyparsing', 'pyparsing/pyparsing', 831, 'tools',
    'Avoid copying the same grammar subtree repeatedly. An 80-level test went from 3,320 word copies to 81.',
    '减少语法子树重复复制。80 层嵌套用例中，词项复制调用从 3,320 次降到 81 次。'),
  patch('Django Tables 2', 'jieter/django-tables2', 1078, 'ui',
    'Let tables and columns add custom HTML attributes to sortable header links.',
    '允许表格和列为表头排序链接设置自定义 HTML 属性。'),
  patch('Django REST JSON:API', 'django-json-api/django-rest-framework-json-api', 1375, 'data',
    'Use serialized StringRelatedField values for relationship identifiers without another lookup.',
    '把序列化得到的 StringRelatedField 值用作关联标识，省去重复查询。'),
  patch('Advanced Camera Card', 'dermotduffy/advanced-camera-card', 3043, 'ui',
    'Keep the last media filter option clickable beyond the edge of a short drawer.',
    '调整媒体筛选下拉层，让较矮抽屉外的最后一个选项仍可点击。'),
  patch('Optimus UI', 'openng-org/optimus-ui', 2664, 'ui',
    'Position right-to-left overlays from the correct edge and keep panels inside the viewport.',
    '从正确的起始边计算从右向左界面的浮层位置，防止面板越界。'),
  patch('Frictionless', 'frictionlessdata/frictionless-py', 1918, 'data',
    'Preserve four-digit years such as 0001 through a calendar field round trip.',
    '读写日期字段时保留 0001 等四位年份，避免写回后丢失前导零。'),
];
