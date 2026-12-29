import type { Metadata } from 'next';
import { SiteHeader, SiteFooter } from '../components/chrome';
import { siteOrigin, type Lang } from '../site';
import './styles.css';

export const sharedMetadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  icons: { icon: '/polo.svg' },
  authors: [{name: 'Polo'}],
};

const theme = "try{document.documentElement.dataset.theme=localStorage.getItem('polo-theme')==='dark'?'dark':'light'}catch{}";
export function Shell({children, lang}: Readonly<{ children: React.ReactNode; lang: Lang }>) {
  return <html lang={lang === 'zh' ? 'zh-CN' : 'en'} suppressHydrationWarning>
    <head>
      <script dangerouslySetInnerHTML={{__html: theme}}/>
      <noscript><style>{'.requires-js, .head-actions button { display: none !important; } .nav { display:flex !important; position:static !important; flex-flow:row wrap !important; grid-column:1/-1; } .header-inner{flex-wrap:wrap; height:auto!important} .header{position:static!important}'}</style></noscript>
    </head>
    <body id="top">
      <a className="skip-link" href="#content">{lang === 'zh' ? '跳到正文' : 'Skip to content'}</a>
      <SiteHeader lang={lang}/>
      <main className="shell" id="content">{children}</main>
      <SiteFooter lang={lang}/>
    </body>
  </html>;
}
