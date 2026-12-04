import type { Metadata } from 'next';
import { SiteHeader, SiteFooter } from '../components/chrome';
import { siteOrigin } from '../site';
import './site.css';

const description = 'Polo’s developer portfolio covering AI engineering, trading systems, quantitative research, and game development.';
export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: { default: 'Polo / Digital Workspace', template: '%s | Polo' },
  description,
  openGraph: { type: 'website', siteName: 'Polo / Digital Workspace', description },
  icons: { icon: '/polo.svg' },
};

const themeScript = "try{document.documentElement.dataset.theme=localStorage.getItem('polo-theme')==='dark'?'dark':'light'}catch{}";

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body id="top">
        <a className="skip-link" href="#content">Skip to content</a>
        <SiteHeader />
        <main id="content" className="shell">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
