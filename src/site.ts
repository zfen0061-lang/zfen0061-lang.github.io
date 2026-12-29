import type { Metadata } from 'next';

export const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL || 'https://zfen0061-lang.github.io';
export const github = 'https://github.com/zfen0061-lang';
export const submissions = 'https://github.com/search?q=is%3Apr+is%3Apublic+author%3Azfen0061-lang+-user%3Azfen0061-lang&type=pullrequests';
export type Lang = 'en' | 'zh';
export type Words = [string, string];
export const say = (lang: Lang, [en, zh]: Words) => lang === 'zh' ? zh : en;
export const local = (lang: Lang, path = '/') => (lang === 'zh' ? '/zh' : '') + path;
export const other = (lang: Lang): Lang => lang === 'zh' ? 'en' : 'zh';

export function metadataFor(lang: Lang, route: string, name: Words, description: Words): Metadata {
  const url = local(lang, route);
  const title = say(lang, name) + ' · Polo';
  const summary = say(lang, description);
  return {
    title: { absolute: title },
    description: summary,
    alternates: { canonical: url, languages: { en: route, 'zh-CN': local('zh', route), 'x-default': route } },
    openGraph: {
      url, title, description: summary, type: 'website', siteName: 'Polo',
      locale: lang === 'zh' ? 'zh_CN' : 'en_US',
      images: [{url: '/social.png', width: 1200, height: 630, alt: 'Polo · AI applications and backend engineering'}],
    },
    twitter: { card: 'summary_large_image', title, description: summary, images: ['/social.png'] },
  };
}
