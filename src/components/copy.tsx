'use client';
import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { Lang } from '../site';

export function CopyUrl({url,lang}:{url:string;lang:Lang}) {
  const [state, set] = useState<'ready'|'done'|'manual'>('ready');
  const zh = lang === 'zh';
  async function copy(){
    try {
      await navigator.clipboard.writeText(url);
      set('done');
    } catch {
      set('manual');
    }
  }
  return <div className="copy requires-js">
    <button className="btn subtle" type="button" onClick={copy} aria-live="polite">
      {state === 'done' ? <Check/> : <Copy/>}
      {state === 'done' ? (zh?'已复制':'Copied') : (zh?'复制仓库地址':'Copy repo URL')}
    </button>
    {state==='manual' && <input readOnly value={url} aria-label={zh?'仓库地址':'Repository address'} onFocus={e=>e.currentTarget.select()}/>}
  </div>;
}
