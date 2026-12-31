import type { MetadataRoute } from 'next';
import { projects } from '../projects';
import { siteOrigin, local } from '../site';

export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['/', '/projects/', '/open-source/', '/engineering/', '/about/', '/contact/',
    ...projects.map(({slug}) => '/projects/' + slug + '/')];
  const pages = routes.flatMap(path => {
    const en = new URL(path, siteOrigin).href;
    const zh = new URL(local('zh', path), siteOrigin).href;
    return [en, zh].map(url => ({ url, alternates: { languages: {en, 'zh-CN': zh} } }));
  });
  for (const topic of ['csv','tests','queue']) {
    const en = new URL('/try/en/'+topic+'/',siteOrigin).href;
    const zh = new URL('/try/zh/'+topic+'/',siteOrigin).href;
    for (const url of [en,zh]) pages.push({ url, alternates: { languages: { en, 'zh-CN': zh } } });
  }
  return pages;
}
