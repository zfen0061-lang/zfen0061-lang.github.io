'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { Search, X } from 'lucide-react';
import { fields, projects } from '../projects';
import { contributions, disciplines } from '../contributions';
import { say, type Lang } from '../site';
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
  const zh = lang==='zh';
  const values = contributions.filter(c => (!category || category === c.category || (category === 'merged' && c.merged)) &&
    [c.project,c.repo,'#'+c.number,...c.change].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  return <>
    <div className="search-tools requires-js">
      <Find lang={lang} placeholder={zh?'搜索项目或 PR 编号':'Search project or PR'} value={query} change={setQuery}/>
      <Filters label={zh?'贡献类型':'Contribution type'} value={category} onSelect={setCategory} list={[
        ['', zh?'全部':'All'], ['merged',zh?'已合并':'Merged'],
        ...Object.entries(disciplines).map(([id,words]): [string,string] => [id,say(lang,words)])
      ]}/>
    </div>
    <Results lang={lang} count={values.length} reset={() => {setCategory('');setQuery('');}}>
      <PRList items={values} lang={lang}/>
    </Results>
  </>;
}
