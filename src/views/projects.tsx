import { Intro, Disclosure } from '../components/projects';
import { ProjectBrowser } from '../components/filters';
import { ArrowUpRight } from 'lucide-react';
import { expenseDemo, projects } from '../projects';
import type { Localized } from './info';

export function Catalogue({lang}: Localized) {
  const zh = lang === 'zh';
  const locked = projects.filter(p => p.access === 'private').length;
  return <>
    <Intro label={zh ? '项目索引' : 'Project index'} title={zh ? '项目作品' : 'Projects'}>
      <p>{zh ? '这里有 ' + projects.length + ' 个项目，包含 ' + (projects.length-locked) + ' 个公开仓库与 ' + locked + ' 个私有仓库。选择一个项目，查看设计、实现与验证过程。' :
        projects.length + ' projects across AI, backend systems, creative tools and games. Each case study walks through a design decision and what I tested.'}</p>
      <div className="links"><a href={expenseDemo}>{zh?'另有在线工具「屋檐下」合租分账器':'Also online · Under One Roof, a shared expense calculator in Chinese'}<ArrowUpRight/></a></div>
    </Intro>
    <Disclosure lang={lang}/>
    <ProjectBrowser lang={lang}/>
  </>;
}
