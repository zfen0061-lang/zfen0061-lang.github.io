'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react';
import { demoUrl, fields, projects, repoUrl } from '../projects';
import { community, contributions, disciplines, states } from '../contributions';
import { local, say, type Lang } from '../site';
import { ProjectCard, PRList } from './projects';

function useFilter(name: string) {
  const [value, setValue] = useState('');
  useEffect(() => {
    function sync() { setValue(new URLSearchParams(window.location.search).get(name) ?? ''); }
    const frame = requestAnimationFrame(sync);
    window.addEventListener('popstate', sync);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('popstate',sync); };
  },[name]);
  function change(next: string) {
    setValue(next);
    const url = new URL(window.location.href);
    if (next) url.searchParams.set(name,next);
    else url.searchParams.delete(name);
    window.history.replaceState(window.history.state, '', url);
  }
  return [value, change] as const;
}

function Filters({label, list, value, onSelect}: {
  label: string; list: [string, string][]; value: string; onSelect: (value: string) => void;
}) {
  return <div className="filters" role="group" aria-label={label}>
    {list.map(([key, name]) => <button key={key} type="button" aria-pressed={key === value}
      onClick={() => onSelect(key)}>{name}</button>)}
  </div>;
}

function Find({placeholder, value, change, lang}: {
  placeholder: string; value: string; change: (v: string)=>void; lang: Lang;
}) {
  return <div className="find"><Search aria-hidden="true"/>
    <input aria-label={placeholder} placeholder={placeholder} type="search" value={value} maxLength={90} onChange={e => change(e.target.value)}/>
    {!!value && <button type="button" aria-label={lang === 'zh' ? '清空搜索' : 'Clear search'} onClick={() => change('')}><X/></button>}
  </div>;
}

function Results({count, lang, reset, children}: {count: number; lang: Lang; reset: ()=>void; children: ReactNode}) {
  return <>
    <div className="results">
      <span role="status" aria-live="polite">{lang === 'zh' ? '共 ' + count + ' 项' : count + (count === 1 ? ' result' : ' results')}</span>
      <button type="button" className="reset requires-js" onClick={reset}>{lang === 'zh' ? '重置筛选' : 'Reset filters'}</button>
    </div>
    {count ? children : <div className="empty"><p>{lang==='zh' ? '没有匹配结果，可以换个关键词或清除筛选。' : 'No match. Try a different keyword or clear the filters.'}</p>
      <button type="button" className="btn" onClick={reset}>{lang==='zh'?'显示全部':'Show all'}</button></div>}
  </>;
}

export function ProjectBrowser({lang}: {lang: Lang}) {
  const zh = lang === 'zh';
  const [access, setAccess] = useFilter('access');
  const [field, setField] = useFilter('field');
  const [query, setQuery] = useFilter('q');
  const values = projects.filter(p => (!access || p.access === access) && (!field || p.field === field) &&
    [...p.title, ...p.stack, ...p.summary, p.repo, ...fields[p.field]].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  function reset(){setQuery(''); setAccess(''); setField('');}
  return <>
    <div className="search-tools requires-js">
      <Find placeholder={zh ? '搜索项目或技术栈' : 'Search projects or tools'} lang={lang} value={query} change={setQuery}/>
      <Filters label={zh?'源码权限':'Source access'} value={access} onSelect={setAccess} list={[
        ['',zh?'全部':'All'], ['public', zh?'公开仓库':'Public repos'], ['private',zh?'私有仓库':'Private repos']
      ]}/>
      <label className="field">
        <select aria-label={zh?'项目方向':'Project category'} value={field} onChange={e => setField(e.target.value)}>
          <option value="">{zh?'全部方向':'All categories'}</option>
          {Object.entries(fields).map(([id, words]) => <option key={id} value={id}>{say(lang, words)}</option>)}
        </select>
      </label>
    </div>
    <Results lang={lang} count={values.length} reset={reset}>
      <div className="project-grid">{values.map(p => <ProjectCard key={p.slug} project={p} lang={lang}/>)}</div>
    </Results>
  </>;
}

export function ContributionBrowser({lang}: {lang: Lang}) {
  const [category, setCategory] = useFilter('category');
  const [query, setQuery] = useFilter('q');
  const zh = lang === 'zh';
  const matches = (...terms: string[]) => terms.join(' ').toLowerCase().includes(query.trim().toLowerCase());
  const patches = contributions.filter(c =>
    (!category || category === 'prs' || category === c.category || category === c.state) &&
    matches(c.project, c.repo, '#' + c.number, c.issue ? '#' + c.issue : '', c.relatedIssue ? '#' + c.relatedIssue : '', ...c.change, ...states[c.state]));
  const releases = projects.filter(p => p.access === 'public' && (!category || category === 'projects') &&
    matches(p.repo, ...p.title, ...p.summary, ...p.stack));
  const notes = community.filter(n => (!category || category === 'community') &&
    matches(n.subject, ...n.detail, ...n.kind, n.url));
  return <>
    <div className="search-tools work-tools requires-js">
      <Find lang={lang} placeholder={zh?'搜索项目、问题或编号':'Search projects, topics or numbers'} value={query} change={setQuery}/>
      <Filters label={zh?'贡献类型':'Contribution type'} value={category} onSelect={setCategory} list={[
        ['', zh?'全部':'All'], ['projects',zh?'原创项目':'Projects'], ['prs',zh?'外部 PR':'Pull requests'],
        ['merged',zh?'已合并':'Merged'], ['community',zh?'社区记录':'Community']
      ]}/>
      <label className="field">
        <select aria-label={zh?'按 PR 状态或领域筛选':'PR status or discipline'}
          value={category} onChange={e => setCategory(e.target.value)}>
          <option value="">{zh?'全部记录':'All records'}</option>
          <option value="projects">{zh?'原创项目':'Public projects'}</option>
          <option value="community">{zh?'社区记录':'Community posts'}</option>
          <option value="prs">{zh?'全部外部 PR':'All upstream PRs'}</option>
          <optgroup label={zh?'PR 状态':'Status'}>
            {Object.entries(states).map(([id,words]) => <option key={id} value={id}>{say(lang,words)}</option>)}
          </optgroup>
          <optgroup label={zh?'PR 领域':'Discipline'}>
            {Object.entries(disciplines).map(([id,words]) => <option key={id} value={id}>{say(lang,words)}</option>)}
          </optgroup>
        </select>
      </label>
    </div>
    <Results lang={lang} count={patches.length + releases.length + notes.length} reset={() => {setCategory('');setQuery('');}}>
      {patches.length > 0 && <section className="work-group">
        <h3>{zh?'外部项目的 PR':'Upstream pull requests'} <span className="mono">{patches.length}</span></h3>
        <PRList items={patches} lang={lang}/>
      </section>}
      {releases.length > 0 && <section className="work-group">
        <h3>{zh?'原创公开项目':'My public projects'} <span className="mono">{releases.length}</span></h3>
        <ul className="release-list">{releases.map(p =>
          <li key={p.slug}>
            <div>
              <Link prefetch={false} href={local(lang, '/projects/' + p.slug + '/')}>{say(lang,p.title)}<ArrowRight/></Link>
              <p>{say(lang,p.summary)}</p>
            </div>
            <div className="links">
              {p.demo && <a href={demoUrl(lang,p.demo)}>{say(lang,p.demo[0])}<ArrowUpRight/></a>}
              <a href={repoUrl(p)} aria-label={p.repo + ' · GitHub'}>GitHub<ArrowUpRight/></a>
            </div>
          </li>)}
        </ul>
      </section>}
      {notes.length > 0 && <section className="work-group">
        <h3>{zh?'问题报告、复现与讨论':'Reports, reproductions and discussions'} <span className="mono">{notes.length}</span></h3>
        <ul className="community-list">{notes.map(n => <li key={n.url}>
          <a href={n.url}>
            <span><b>{n.subject}</b><small>{say(lang,n.kind)}</small></span>
            <span className="pr-desc">{say(lang,n.detail)}</span><ArrowUpRight aria-hidden="true"/>
          </a>
        </li>)}</ul>
      </section>}
    </Results>
  </>;
}
