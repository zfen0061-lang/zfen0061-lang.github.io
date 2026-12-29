import { metadataFor, type Lang, type Words } from '../site';

const pages = {
  home: [['AI applications & backend engineering', 'AI 应用与后端工程'], ['Polo’s work in document retrieval, backend reliability and local creative tools. Explore projects, public pull requests and interactive engineering notes.', 'Polo 的工程作品集。浏览量化研究、财报检索、求职工具、创作工作台和后端系统，查看开源贡献与技术笔记。']],
  projects: [['Projects', '项目作品'], ['Browse public case studies for software projects, including projects with private source. Find runnable demos, technologies and verification notes.', '按方向和源码权限筛选项目。公开案例涵盖应用场景、技术栈、工作流程、验证结果及仓库地址。']],
  'open-source': [['Open source', '开源贡献'], ['Trace patches for accessibility, data handling and developer tools from a failing example to the upstream pull request.', '从可复现的问题出发，查看在界面无障碍、数据处理和开发工具方面提交给上游的补丁。']],
  engineering: [['Engineering notes', '技术笔记'], ['Explore an interactive retrieval benchmark, an editable chart and the behavior of repeated requests.', '交互式了解检索召回、图表更新与草稿保护，以及请求重试和写入冲突。']],
  about: [['About', '关于我'], ['Polo studies Computer Science at Monash University. See the tools used in recent AI and backend projects.', 'Polo 就读于莫纳什大学计算机科学专业，关注 AI 应用、检索评测和后端系统。']],
  contact: [['Contact', '联系'], ['Find Polo’s GitHub profile, open-source work and public project issue trackers.', '在 GitHub 查看 Polo 的主页、开源贡献与公开项目问题追踪入口。']],
} satisfies Record<string, [Words, Words]>;

export function pageInfo(lang: Lang, name: keyof typeof pages) {
  const [title, desc] = pages[name];
  return metadataFor(lang, name === 'home' ? '/' : '/' + name + '/', title, desc);
}
export interface Localized { lang: Lang }
