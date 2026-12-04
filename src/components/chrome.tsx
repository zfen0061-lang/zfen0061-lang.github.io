'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUp, GitFork, Menu, Moon, Sun, X } from 'lucide-react';
import { github } from '../projects';

const links = [
  ['Home', '/'], ['Projects', '/projects/'], ['About', '/about/'],
  ['Engineering', '/engineering/'], ['Contact', '/contact/'],
];

export function SiteHeader() {
  const path = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [dark, setDark] = useState(false);
  const menuOpen = openPath === path;

  useEffect(() => {
    const frame = requestAnimationFrame(() => setDark(document.documentElement.dataset.theme === 'dark'));
    return () => cancelAnimationFrame(frame);
  }, []);

  function toggleTheme() {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    setDark(next === 'dark');
    try { localStorage.setItem('polo-theme', next); } catch { /* Session toggle still works. */ }
  }

  return (
    <header className="header" onKeyDown={(event) => {
      if (event.key === 'Escape' && menuOpen) {
        setOpenPath(null);
        document.getElementById('menu-toggle')?.focus();
      }
    }}>
      <div className="shell header-inner">
        <Link prefetch={false} href="/" className="brand" onClick={() => setOpenPath(null)} aria-label="Polo home">POLO<span>.</span></Link>
        <nav id="site-nav" className={menuOpen ? 'site-nav open' : 'site-nav'} aria-label="Main navigation">
          {links.map(([name, href]) => {
            const current = path === href || path === href.slice(0, -1);
            const active = current || (href === '/projects/' && path.startsWith(href));
            return <Link prefetch={false} key={href} href={href} onClick={() => setOpenPath(null)} aria-current={current ? 'page' : undefined} data-active={active}>{name}</Link>;
          })}
        </nav>
        <div className="header-actions">
          <button type="button" className="icon-button" onClick={toggleTheme} aria-label="Dark mode" aria-pressed={dark}>{dark ? <Sun /> : <Moon />}</button>
          <button type="button" id="menu-toggle" className="icon-button menu-toggle" onClick={() => setOpenPath(menuOpen ? null : path)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="site-nav">{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="shell footer">
      <span>POLO / DIGITAL WORKSPACE</span>
      <div><a href={github}><GitFork aria-hidden="true" /> GitHub</a><a href="#top"><ArrowUp aria-hidden="true" /> Back to top</a></div>
    </footer>
  );
}
