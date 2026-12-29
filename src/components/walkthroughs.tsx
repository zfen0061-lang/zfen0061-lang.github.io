'use client';

import { useState, type ReactNode } from 'react';
import { BookOpenCheck, FileCheck2, NotebookTabs } from 'lucide-react';
import { say, type Lang, type Words } from '../site';

type Props = {lang: Lang};
type ChoiceProps = Props & {
  name: Words;
  options: Words[];
  active: number;
  choose: (index: number) => void;
};

function Choices({lang, name, options, active, choose}: ChoiceProps) {
  return <div className="walk-options requires-js" role="group" aria-label={say(lang, name)}>
    {options.map((option, i) => <button key={option[0]} type="button" aria-pressed={active === i}
      onClick={()=>choose(i)}>{say(lang, option)}</button>)}
  </div>;
}

function Walkthrough({lang, title, prompt, children}: Props & {title: Words; prompt: Words; children: ReactNode}) {
  return <section className="walk" id="example">
    <div className="walk-text">
      <p className="eyebrow">{lang === 'zh' ? '交互示例 · 虚构数据' : 'Walkthrough · fictional data'}</p>
      <h2>{say(lang,title)}</h2>
      <p>{say(lang,prompt)}</p>
      <p className="fine">{lang === 'zh' ? '这是为作品集单独制作的示意，所有操作都在浏览器里完成，不连接私有系统。' : 'This illustration was built for the portfolio. It runs in this page and has no connection to the private application.'}</p>
    </div>
    <div className="walk-sample">{children}</div>
  </section>;
}

export function LedgerExample({lang}: Props) {
  const [step, choose] = useState(1);
  const zh = lang === 'zh';
  const units = step === 0 ? 0 : 10;
  const cash = 1000 - units * 12;
  const price = [12,12.4,11.7][step];
  const stock = units * price;
  const detail: Words[] = [
    ['The order was recorded after the close. Nothing has filled, so all 1,000 units are still in cash.', '收盘后留下委托记录。此时尚未成交，1,000 个单位仍全部是现金。'],
    ['Ten units filled at 12. At the close, 10 × 12.40 gives a holding worth 124. Add 880 in cash to get 1,004.', '按 12 成交 10 份，现金减少 120。收盘时 10 × 12.40 得到持仓市值 124，加上现金 880，合计 1,004。'],
    ['No trade today. At a closing price of 11.70 the holding is worth 117. The change of 7 comes entirely from valuation.', '当天没有交易。收盘以 11.70 计价，持仓市值变为 117。总额减少的 7 个单位都来自估值变化。'],
  ];
  return <Walkthrough lang={lang} title={['Why did the balance change?', '没有新交易，余额为什么变了？']}
    prompt={['Follow a fictional order for ten units over three days. The example leaves out fees and uses arbitrary units.', '用三天的虚构记录核对一笔 10 份的模拟委托。金额使用假设单位，为便于手算，示例忽略费用。']}>
    <Choices lang={lang} name={['Ledger day','账本日期']} active={step} choose={choose}
      options={[[ 'Day 1 · Order','第 1 天 · 委托'],['Day 2 · Fill','第 2 天 · 成交'],['Day 3 · Hold','第 3 天 · 持有']]}/>
    <div role="status" aria-live="polite" aria-atomic="true">
      <dl className="walk-stats">
        <div><dt>{zh ? '现金' : 'Cash'}</dt><dd>{cash.toLocaleString('en-US')}</dd></div>
        <div><dt>{zh ? '持仓市值' : 'Holdings'}</dt><dd>{stock}</dd></div>
        <div><dt>{zh ? '合计' : 'Total'}</dt><dd>{(cash+stock).toLocaleString('en-US')}</dd></div>
      </dl>
      <p className="walk-result"><NotebookTabs/>{say(lang,detail[step])}</p>
    </div>
  </Walkthrough>;
}

export function FilingExample({lang}: Props) {
  const [field, choose] = useState(1);
  const zh = lang === 'zh';
  const cumulative = [120,73][field];
  const first = [50,38][field];
  return <Walkthrough lang={lang} title={['Where did the second quarter come from?', '第二季度的数字从哪来？']}
    prompt={['A fictional company reports cumulative figures. Compare its earnings and operating cash flow for the second quarter. Both reports use millions in the same currency.', '一家虚构公司只披露了累计值。切换净利润和经营现金流，查看第二季度单季数字分别来自哪两份材料。示例单位均为万元。']}>
    <Choices lang={lang} name={['Metric','财务指标']} active={field} choose={choose}
      options={[[ 'Net income','净利润'],['Operating cash flow','经营现金流']]}/>
    <div role="status" aria-live="polite" aria-atomic="true">
      <dl className="walk-stats">
        <div><dt>{zh ? '半年报 · 上半年' : 'Half-year report'}</dt><dd>{cumulative}</dd></div>
        <div><dt>{zh ? '一季报 · 第一季' : 'Q1 report'}</dt><dd>{first}</dd></div>
        <div><dt>{zh ? '第二季 · 推算' : 'Q2 derived'}</dt><dd>{cumulative-first}</dd></div>
      </dl>
      <p className="walk-result"><BookOpenCheck/><span><b>{cumulative} − {first} = {cumulative-first}. </b>
        {field === 0 ? (zh ? '利润表的两行累计值相减，得到第二季度净利润。' : 'Subtract the two cumulative income statement figures to isolate Q2 earnings.') :
          (zh ? '现金流量表推算出的单季经营现金流为 35，只有同期净利润 70 的一半。' : 'Operating cash flow derived from the two cash flow statements is half the quarterly net income of 70.')}</span></p>
    </div>
  </Walkthrough>;
}

export function EvidenceExample({lang}: Props) {
  const [item, choose] = useState(0);
  const zh = lang === 'zh';
  const evidence: [Words, Words, Words][] = [
    [['Build Python APIs','开发 Python 接口'],['I wrote two FastAPI endpoints for a campus booking tool.','我为校园预约工具编写过两个 FastAPI 接口。'],['Draft for review · Built two booking endpoints with FastAPI.','建议改写，待本人确认 · 使用 FastAPI 实现两个预约接口。']],
    [['Manage a PostgreSQL database','维护 PostgreSQL 数据库'],['The team used PostgreSQL. I tested the booking form.','团队使用 PostgreSQL。我负责预约表单测试。'],['Ask for clarification · What database work did you personally do?','还需确认 · 团队用过这个工具，你本人负责过哪些数据库工作？']],
    [['Deploy services to Kubernetes','在 Kubernetes 部署服务'],['I ran the app on my laptop.','我在自己的电脑上运行了应用。'],['No evidence · Leave deployment experience out of the draft.','依据不足 · 当前简历草稿暂不加入集群部署经历。']],
  ];
  const [requirement,source,outcome] = evidence[item];
  return <Walkthrough lang={lang} title={['What belongs on the résumé?', '哪条岗位要求可以写进简历？']}
    prompt={['Compare three requirements for one fictional role with the applicant’s own words. Only supported experience can become a draft for review.', '切换虚构岗位的三条要求，核对候选人的经历原文。材料能支持的内容才会进入改写建议，最终由本人确认。']}>
    <Choices lang={lang} name={['Job requirement','岗位要求']} active={item} choose={choose}
      options={[[ 'Python API','Python 接口'],['PostgreSQL','PostgreSQL'],['Kubernetes','Kubernetes']]}/>
    <div role="status" aria-live="polite" aria-atomic="true" className="walk-evidence">
      <h3>{say(lang,requirement)}</h3>
      <p>{zh ? '经历原文' : 'Source'} · “{say(lang,source)}”</p>
      <p className="walk-result"><FileCheck2/>{say(lang,outcome)}</p>
    </div>
  </Walkthrough>;
}
