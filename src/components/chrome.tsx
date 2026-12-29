'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { github, local, other, say, type Lang, type Words } from '../site';

const menu: [string, Words][] = [
  ['/', ['Home', '首页']],
  ['/projects/', ['Projects', '项目']],
  ['/open-source/', ['Open source', '开源贡献']],
  ['/engineering/', ['Notes', '技术笔记']],
  ['/about/', ['About', '关于我']],
  ['/contact/', ['Contact', '联系']],
];

export function Logo({lang}: {lang: Lang}) {
  return <Link prefetch={false} className="brand" href={local(lang)} aria-label={lang === 'zh' ? 'Polo 首页' : 'Polo home'}>
    <svg aria-hidden="true" viewBox="0 0 40 40" width="38" height="38">
      <rect x="1" y="1" width="38" height="38" rx="11" fill="#3653ed" />
      <path d="M10 31V9h12a8 8 0 0 1 0 16h-6v6zm6-11h6a3 3 0 1 0 0-6h-6z" fill="#fff"/>
      <circle cx="29" cy="29" r="3" fill="#92f3cb"/>
    </svg>
    Polo<span>.</span>
  </Link>;
}

export function SiteHeader({lang}: {lang: Lang}) {
  const current = usePathname() || '/';
  const path = current.replace(/^\/zh(?=\/|$)/, '').replace(/\/?$/, '/');
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [dark, setDark] = useState(false);
  const open = openPath === current;
  const zh = lang === 'zh';
  useEffect(() => {
    const frame = requestAnimationFrame(() => setDark(document.documentElement.dataset.theme === 'dark'));
    return () => cancelAnimationFrame(frame);
  }, []);
  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (event.target instanceof Element && !event.target.closest('.header')) setOpenPath(null);
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [open]);

  function toggleTheme() {
    const value = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = value;
    setDark(value === 'dark');
    try { localStorage.setItem('polo-theme', value); } catch { /* The current page still updates. */ }
  }

  return <header className="header" onKeyDown={e => {
    if (e.key === 'Escape' && open) {
      setOpenPath(null);
      document.getElementById('menu-toggle')?.focus();
    }
  }}>
    <div className="shell header-inner">
      <Logo lang={lang}/>
      <div className="head-actions">
        <Link href={local(other(lang), path)} prefetch={false} className="language" lang={zh ? 'en' : 'zh-CN'}
              hrefLang={zh ? 'en' : 'zh-CN'} onClick={event => {
                setOpenPath(null);
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                const { search, hash } = window.location;
                if (search || hash) {
                  event.preventDefault();
                  window.location.assign(local(other(lang), path) + search + hash);
                }
              }}>{zh ? 'EN' : '中文'}</Link>
        <button type="button" className="icon-button" aria-label={zh ? '深色模式' : 'Dark mode'} aria-pressed={dark} onClick={toggleTheme}>
          {dark ? <Sun/> : <Moon/>}
        </button>
        <a className="github-link" href={github} aria-label="GitHub · zfen0061-lang">
          <GitHubMark/><span>GitHub</span><ArrowUpRight aria-hidden="true"/>
        </a>
        <button className="icon-button menu-toggle" id="menu-toggle" type="button"
          aria-label={open ? (zh ? '关闭导航' : 'Close navigation') : (zh ? '打开导航' : 'Open navigation')}
          aria-expanded={open} aria-controls="nav" onClick={() => setOpenPath(open ? null : current)}>
          {open ? <X/> : <Menu/>}
        </button>
      </div>
      <nav aria-label={zh ? '主导航' : 'Main navigation'} id="nav" className={open ? 'nav open' : 'nav'}>
        {menu.map(([route, title]) => <Link href={local(lang, route)} prefetch={false} key={route}
            onClick={() => setOpenPath(null)}
            aria-current={path === route ? 'page' : undefined}
            data-active={path === route || (route !== '/' && path.startsWith(route))}>{say(lang, title)}</Link>)}
      </nav>
    </div>
  </header>;
}

function GitHubMark() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M12 .8a11.5 11.5 0 0 0-3.6 22.4c.55.1.75-.24.75-.53v-2.13c-3.1.67-3.76-1.32-3.76-1.32-.5-1.33-1.25-1.68-1.25-1.68-1-.7.08-.69.08-.69 1.12.08 1.72 1.18 1.72 1.18 1 1.74 2.65 1.24 3.3.95.09-.73.38-1.23.7-1.52-2.51-.28-5.13-1.26-5.13-5.64 0-1.25.43-2.26 1.15-3.06-.11-.29-.5-1.46.11-3.02 0 0 .94-.31 3.12 1.17a10.56 10.56 0 0 1 5.63 0c2.17-1.48 3.1-1.17 3.1-1.17.62 1.56.24 2.73.12 3.02a4.46 4.46 0 0 1 1.17 3.06c0 4.39-2.65 5.34-5.17 5.62.4.36.76 1.05.76 2.13v3.11c0 .3.19.65.76.54A11.5 11.5 0 0 0 12 .8Z"/>
  </svg>;
}

export function SiteFooter({lang}: {lang: Lang}) {
  const zh = lang === 'zh';
  return <footer className="shell footer">
    <div className="footer-start"><Logo lang={lang}/><span>{zh ? '计算机科学 · 莫纳什大学' : 'Computer Science · Monash University'}</span></div>
    <div className="footer-links">
      <a href={github + '/zfen0061-lang.github.io'}>{zh ? '本站源码' : 'Site source'}<ArrowUpRight/></a>
      <a href={github + '#contributions'}>{zh ? '贡献日历' : 'Activity'}<ArrowUpRight/></a>
      <a href="#top">{zh ? '回到顶部' : 'Back to top'}<ArrowUp/></a>
    </div>
  </footer>;
}
