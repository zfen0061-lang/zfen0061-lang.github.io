import type { MetadataRoute } from 'next';
import { projects } from '../projects';
import { siteOrigin, local } from '../site';

export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['/', '/projects/', '/open-source/', '/engineering/', '/about/', '/contact/',
    ...projects.map(({slug}) => '/projects/' + slug + '/')];
  return routes.flatMap(path => {
    const en = new URL(path, siteOrigin).href;
    const zh = new URL(local('zh', path), siteOrigin).href;
    return [en, zh].map(url => ({ url, alternates: { languages: {en, 'zh-CN': zh} } }));
  });
}
