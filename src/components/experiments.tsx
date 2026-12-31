'use client';

import { useState } from 'react';
import { Check, ArrowRight, RotateCcw, FileText } from 'lucide-react';
import type { Lang } from '../site';

export function Retrieval({lang}: {lang: Lang}) {
  const zh = lang==='zh';
  const [k,setK] = useState(3);
  const scores: Record<number, string> = {1:'87.5%',3:'93.75%',4:'100%',6:'100%'};
  return <div className="experiment retrieval">
    <p className="experiment-label">{zh?'每题取回的页数':'Pages retrieved per question'}</p>
    <div className="k-controls requires-js" role="group" aria-label={zh?'选择检索深度':'Choose retrieval depth'}>
      {[1,3,4,6].map(depth => <button type="button" key={depth} aria-pressed={depth===k} onClick={() => setK(depth)}>k = {depth}</button>)}
    </div>
    <div className="page-ranks" aria-hidden="true">{[1,2,3,4,5,6].map(i =>
      <div className={i<=k ? 'retrieved' : 'outside'} data-hit={i===1||i===4} key={i}>
        <span className="mono">0{i}</span>{(i===1||i===4) && i<=k ? <Check/> : <FileText/>}
      </div>)}
    </div>
    <div role="status" aria-live="polite">
      <p className="rank-story">{k>=4 ? (zh?'第 1 和第 4 页都被取回，两项研究的局限都能查到。':'Both sources are in reach at ranks 1 and 4.') : (zh?'第 1 名的乡村研究已取回，另一项城市研究排在第 4 名。':'The rural study ranks first. The city study is still outside the cutoff at rank 4.')}</p>
      <div className="metrics"><div><span>Recall@{k}</span><strong>{scores[k]}</strong></div><div><span>MRR@{k}</span><strong>1.00</strong></div></div>
    </div>
    <p className="fine">{zh?'上图是一道比较题。下方指标取 8 道题的平均值。':'One comparison question is illustrated. Metrics cover all eight questions.'}</p>
  </div>;
}

// Paired listing reuse windows measured with a simulated clock.
export function ScanInterval({lang}: {lang: Lang}) {
  const zh = lang === 'zh';
  const [rows,setRows] = useState(1860);
  const baseline = rows === 1 ? 30 : 37.2;
  const extended = 120;
  return <div className="experiment scan-interval">
    <p className="experiment-label">{zh?'成功列表的复用时间':'Successful listing reuse window'}</p>
    <div className="k-controls requires-js" role="group" aria-label={zh?'模拟工作区数量':'Synthetic workspaces'}>
      {[1, 1860].map(n=><button type="button" key={n} aria-pressed={n===rows} onClick={()=>setRows(n)}>
        {n.toLocaleString('en-US')} {zh?'个工作区':n===1?'workspace':'workspaces'}
      </button>)}
    </div>
    <div role="status" aria-live="polite">
      <p className="fine">{rows.toLocaleString('en-US')} {zh?'条模拟记录':rows===1?'synthetic row':'synthetic rows'}</p>
      <div className="scan-row"><span>{zh?'默认设置':'Default'}</span><strong>{baseline} s</strong>
        <div aria-hidden="true"><i style={{width:baseline/extended*100+'%'}}/></div>
      </div>
      <div className="scan-row"><span>{zh?'设为 120 秒':'120 s setting'}</span><strong>{extended} s</strong>
        <div aria-hidden="true"><i style={{width:'100%'}}/></div>
      </div>
      <p className="fine">{zh?'合成数据，模拟时钟。记录的是列表可复用的时长，未测量 CPU 节省量。显式失效或到期验证仍会提前触发检查。':'The probe used synthetic rows and a simulated clock. CPU savings were not measured. Invalidation or verification can trigger an earlier check.'}</p>
    </div>
  </div>;
}

export function EditExample({lang}: {lang: Lang}) {
  const zh = lang==='zh';
  const [chart, setChart] = useState(10);
  const [draft, setDraft] = useState('10');
  const [message, setMessage] = useState('');
  function update(){
    const next = chart===10 ? 20 : 10;
    if (draft===String(chart)) {
      setDraft(String(next));
      setMessage(zh?'没有草稿，编辑器跟随图表更新。':'No pending edit. The editor followed the chart.');
    } else {
      setMessage(zh?'图表已更新，编辑框保留你输入的内容。':'The chart updated and your draft stayed in place.');
    }
    setChart(next);
  }
  return <div className="experiment editor requires-js">
    <p className="experiment-label">{zh?'简化交互示意':'Simplified interaction'}</p>
    <div className="edit-demo"><div><span>{zh?'图表值':'Chart'}</span><strong>{chart}</strong></div>
      <ArrowRight/><label>{zh?'编辑框':'Editor'}<input inputMode="numeric" maxLength={6} value={draft} onChange={e => {setDraft(e.target.value);setMessage('');}}/></label>
    </div>
    <div className="actions">
      <button className="btn filled" type="button" onClick={update}>{zh?'刷新图表':'Update chart'}</button>
      <button className="btn" type="button" onClick={()=>{setDraft('10');setChart(10);setMessage('');}}><RotateCcw/>{zh?'重置':'Reset'}</button>
    </div>
    <p role="status" className="fine">{message || (zh?'先填入 15，再刷新图表。重置后直接刷新，对比两次结果。':'Type 15, then update the chart. Reset and try again without editing.')}</p>
  </div>;
}

export function RetryExample({lang}: {lang: Lang}) {
  const zh=lang==='zh';
  const [requests,setRequests]=useState(4);
  return <div className="experiment retry requires-js">
    <p className="experiment-label">{zh?'同一请求键的写入示意':'Same-key replay illustration'}</p>
    <div className="retry-dots" aria-hidden="true">{Array.from({length:requests}, (_,i)=>
      <span key={i}>{i+1}</span>)}<ArrowRight/><span className="result">1</span></div>
    <div role="status" className="metrics">
      <div><span>{zh?'请求数':'Requests'}</span><strong>{requests}</strong></div>
      <div><span>{zh?'证书':'Certificates'}</span><strong>1</strong></div>
      <div><span>{zh?'审计记录':'Audit entries'}</span><strong>1</strong></div>
    </div>
    <div className="actions"><button type="button" className="btn filled" onClick={()=>setRequests(n=>n+1)} disabled={requests>=6}>
      {requests===4 ? (zh?'重试':'Retry') : requests===5 ? (zh?'模拟重启回放':'Replay after restart') : (zh?'回放结束':'Replay complete')}
    </button><button type="button" className="btn" onClick={()=>setRequests(4)}><RotateCcw/>{zh?'重置':'Reset'}</button></div>
    <p className="fine">{zh?'按验收记录演示状态变化，不向实际服务发出请求。':'Illustration of the recorded test. No requests leave this page.'}</p>
  </div>;
}
