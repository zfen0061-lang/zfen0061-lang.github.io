import type { MetadataRoute } from 'next';
import { projects } from '../projects';
import { siteOrigin } from '../site';

export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/projects/', '/about/', '/engineering/', '/contact/', ...projects.map(({ slug }) => '/projects/' + slug + '/')].map((path) => ({ url: new URL(path, siteOrigin).href }));
}
