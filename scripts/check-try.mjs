// Run from the portfolio root with Node and Playwright, offline.
// Use node scripts/check-try.mjs --refresh-csp after reviewing script edits.
import { strict as assert } from 'node:assert';
import { createHash } from 'node:crypto';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { renderTrials } from './try-pages.mjs';

const publicURL = 'https://zfen0061-lang.github.io/';
const entry = resolve('public/try/index.html');
let html = await readFile(entry,'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]+?)<\/script>/g)];
assert.equal(scripts.length,1);
const hash = createHash('sha256').update(scripts[0][1].replaceAll('\r\n','\n')).digest('base64');
const expected = "script-src 'sha256-"+hash+"'";
if(process.argv.includes('--refresh-csp')) {
  html = html.replace(/script-src 'sha256-[^']+'/,expected);
  await writeFile(entry,html);
}
assert.ok(html.includes(expected),'Check the script before refreshing its CSP hash');
const variants=renderTrials(html);
assert.equal(variants.length,6);
const browser = await chromium.launch({
  channel:process.env.POLO_BROWSER_CHANNEL, executablePath:process.env.POLO_BROWSER_EXECUTABLE
});
try {
  const faults = [];
  const page = await browser.newPage({viewport:{width:1200,height:630},reducedMotion:'reduce'});
  page.setDefaultTimeout(5000);
  page.on('pageerror',err=>faults.push(err.message));
  page.on('console',msg=>{if(msg.type()==='error')faults.push(msg.text());});
  // Serve only these exact HTML bytes. No credentials or real clipboard.
  await page.route('**/*',route=>{
    const u = new URL(route.request().url());
    if (u.protocol==='file:') return route.continue();
    const body=u.pathname==='/try/'?html:variants.find(v=>v.route===u.pathname)?.html;
    if (u.origin+'/'===publicURL && body && route.request().isNavigationRequest()) {
      return route.fulfill({contentType:'text/html;charset=utf-8',body});
    }
    faults.push(u.href);
    return route.abort();
  });
  await page.addInitScript(()=>{
    Object.defineProperty(navigator,'clipboard',{value:{writeText:async value=>{
      if(window.holdCopy) await new Promise(ok=>{window.finishCopy=ok;});
      if(window.denyCopy) throw new Error('Copy disabled');
      window.written=value;
    }}});
  });
  const $ = selector=>page.locator(selector);
  const examples = [
    ['csv',2,'4','csv-keycheck','csv-keycheck.html','?lang=LANG&demo=join'],
    ['tests',1,'10','pytest-rollcall/junit','pytest-rollcall-junit.html','#LANG'],
    ['queue',0,'612','queueweave-llm','QueueWeave.html','#replay=azure-later&lang=LANG&workers=12&chat=24']
  ];
  async function checkWidth(note) {
    const scroll = await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
    assert.ok(scroll<=0, note+' horizontal overflow '+scroll);
  }
  for(const [lang,alt] of [['zh','en'],['en','zh']]) {
    for(const [topic,right,proof,folder,offline,suffix] of examples) {
      const query='?lang='+lang+'&case='+topic;
      const url=publicURL+'try/'+lang+'/'+topic+'/';
      await page.goto(publicURL+'try/'+query+'&session=do-not-copy#private');
      await $('#open').waitFor();
      assert.equal(await $('#answer').isVisible(),false);
      assert.equal(await $('button[data-topic][aria-pressed=true]').getAttribute('data-topic'),topic);
      assert.equal(await $('#open').getAttribute('href'),publicURL+folder+'/'+suffix.replace('LANG',lang));
      assert.ok((await $('#repo').getAttribute('href')).endsWith('/'+folder.split('/')[0]));
      assert.ok((await $('#feedback').getAttribute('href')).includes('/issues/new?template='));
      for(const width of [320,375,390,750,751,1024,1380]) {
        await page.setViewportSize({width,height:844});
        await checkWidth(lang+' '+topic+' '+width);
      }
      await page.setViewportSize({width:320,height:700});
      await $('.pick').nth((right+1)%3).click();
      assert.ok((await $('#verdict').textContent()).includes(proof));
      assert.ok((await $('#verdict').textContent()).startsWith(lang==='zh'?'正确答案':'Answer'));
      await checkWidth('open answer');
      await $('.pick').nth(right).click();
      assert.ok((await $('#verdict').textContent()).startsWith(lang==='zh'?'猜对了':'Correct'));
      await $('#share').click();
      assert.equal(await page.evaluate(()=>window.written),url);
      await $('#'+alt).click();
      assert.ok((await $('#verdict').textContent()).includes(proof));
      assert.equal(page.url(),url.replace('/'+lang+'/','/'+alt+'/'));
      await page.evaluate(()=>{window.denyCopy=true;});
      await $('#share').click();
      assert.equal(await $('#manual').inputValue(),page.url());
      await $('#next').click();
      assert.equal(await $('#manual').isVisible(),false);
      assert.equal(await $('#answer').isVisible(),false);
      await $('button[data-topic="'+topic+'"]').click();
      assert.ok(await $('#answer').isVisible());
      const file=pathToFileURL(entry).href;
      await page.goto(file+query);
      assert.equal(await $('#open').getAttribute('href'),offline+suffix.replace('LANG',lang));
      await $('#share').click();
      assert.equal(await page.evaluate(()=>window.written),url);
    }
  }
  // A private reply must never enter a shared URL, the public issue template, or a different topic.
  for(const [lang,alt] of [['zh','en'],['en','zh']]) {
    for(const mode of [publicURL+'try/',pathToFileURL(entry).href]){
      const query='?lang='+lang+'&case=csv';
      await page.setViewportSize({width:320,height:720});
      await page.goto(mode+query);
      const draft=$('#draft'), trigger=$('#reply summary'), reply=$('#copyReply');
      const demo='A2 vs B2 <sample> · 示例\n☘ #path?token=hidden';
      const issue=await $('#feedback').getAttribute('href');
      await trigger.click();
      assert.ok(await reply.isDisabled());
      await draft.fill(' \n');
      assert.ok(await reply.isDisabled());
      await draft.fill(demo);
      await checkWidth('reply at 320px');
      await reply.click();
      assert.equal(await page.evaluate(()=>window.written),'CSV KeyCheck · '+demo);
      assert.ok((await $('#replyStatus').textContent()).length);
      await $('#share').click();
      assert.equal(await page.evaluate(()=>window.written),publicURL+'try/'+lang+'/csv/');
      assert.equal(await $('#replyStatus').textContent(),'');
      assert.equal(await $('#feedback').getAttribute('href'),issue);
      assert.equal(page.url(),mode+query);
      assert.equal(await page.locator('sample').count(),0);
      await $('#'+alt).click();
      assert.equal(await draft.inputValue(),demo);
      await page.evaluate(()=>{window.denyCopy=true;});
      await reply.click();
      assert.equal(await $('#replyFallback').inputValue(),'CSV KeyCheck · '+demo);
      assert.ok(await $('#replyFallback').evaluate(el=>el.selectionStart===0&&el.selectionEnd===el.value.length));
      await checkWidth('manual reply');
      await $('#next').click();
      assert.equal(await $('#replyFallback').inputValue(),'');
      assert.equal(await draft.inputValue(),'');
      assert.equal(await draft.isVisible(),false);
      await trigger.click();
      await draft.fill('tests sample');
      await page.evaluate(()=>{window.holdCopy=true;});
      await reply.click();
      await page.waitForFunction(()=>typeof window.finishCopy==='function');
      await $('button[data-topic=queue]').click();
      await page.evaluate(()=>window.finishCopy());
      assert.equal(await $('#replyFallback').inputValue(),'');
      assert.equal(await $('#replyStatus').textContent(),'');
      assert.equal(await draft.inputValue(),'');
      await $('button[data-topic=csv]').click();
      await trigger.click();
      assert.equal(await draft.inputValue(),demo);
      await $('#clearReply').click();
      assert.ok(await reply.isDisabled());
      assert.equal(await draft.inputValue(),'');
      await $('button[data-topic=tests]').click();
      assert.equal(await draft.inputValue(),'tests sample');
      await page.reload();
      await $('button[data-topic=tests]').click();
      assert.equal(await draft.inputValue(),'');
    }
  }
  await page.goto(publicURL+'try/?lang=fake&case=__proto__');
  assert.equal(await $('body').getAttribute('data-topic'),'csv');
  assert.equal(await $('.pick').count(),3);
  await page.emulateMedia({colorScheme:'dark'});
  await page.keyboard.press('Tab');
  await $('.pick').last().focus();
  await page.keyboard.press('Enter');
  assert.ok(await $('#proof').isVisible());
  assert.deepEqual(faults,[]);
  if (process.argv.includes('--preview')) {
    await page.setViewportSize({width:1200,height:630});
    await page.emulateMedia({colorScheme:'light'});
    await page.goto(publicURL+'try/?lang=zh&case=csv');
    await $('#open').waitFor();
    await page.addStyleTag({content:'.intro{padding:30px 0 18px}.visual,.question{padding:29px 32px;gap:19px}.public,.reply,footer{display:none}'});
    await page.screenshot({path:'public/try/preview.png'});
  }
  const hashes=new Set();
  if(process.argv.includes('--preview')) await mkdir('public/try/cards',{recursive:true});
  await page.setViewportSize({width:1200,height:630});
  await page.emulateMedia({colorScheme:'light'});
  for (const {topic,app,lang,route,image,html:source} of variants) {
    const url=new URL(route,publicURL).href;
    const preview=new URL(image,publicURL).href;
    assert.ok(source.includes('<meta property="og:url" content="'+url+'">'));
    assert.ok(source.includes('<meta property="og:image" content="'+preview+'">'));
    assert.ok(source.includes('<meta name="twitter:image" content="'+preview+'">'));
    assert.ok(source.match(/<title>([^<]+)<\/title>/)?.[1].includes(app));
    await page.goto(url+'?lang=xx&case=spoof&private=ignore#not-shared');
    assert.equal(await $('html').getAttribute('lang'),lang==='zh'?'zh-CN':'en');
    assert.equal(await $('#tool').textContent(),app);
    assert.equal(await $('body').getAttribute('data-topic'),topic);
    assert.equal(await $('#answer').isVisible(),false);
    if(process.argv.includes('--preview')){
      await page.evaluate(()=>{
        document.querySelector('h1').textContent=document.getElementById('question').textContent;
      });
      const previewStyle=await page.addStyleTag({content:`
        .intro{height:133px;display:flex;align-items:center;padding:0}
        h1{font-size:46px;line-height:1.15;letter-spacing:-1.35px}
        .intro p,.tabs,.public,.reply,footer,#share,#question,#next{display:none}
        .frame{min-height:363px;margin-top:0}
        .visual,.question{padding:25px 32px;gap:21px}
        .tag #tool{font-size:20px}.tools #step{font-size:16px;color:var(--accent)}
        #prompt{font-size:22px;font-weight:560;color:var(--ink);line-height:1.4;text-wrap:balance}
        #caption{font-size:16px;line-height:1.5;text-wrap:balance}
        .choices .pick{font-size:18px}.go{font-size:17px;padding:11px 18px}
      `});
      const rect=await $('.frame').boundingBox();
      await checkWidth('preview '+topic+' '+lang);
      assert.ok(rect.y+rect.height<=613,topic+' '+lang+' cut off at '+(rect.y+rect.height));
      await page.screenshot({path:'public'+image});
      await previewStyle.evaluate(element=>element.remove());
    }
    const png=await readFile('public'+image);
    hashes.add(createHash('sha256').update(png).digest('hex'));
    assert.equal(png.readUInt32BE(16),1200);
    assert.equal(png.readUInt32BE(20),630);
    await $('#share').click();
    assert.equal(await page.evaluate(()=>window.written),url);
  }
  assert.equal(hashes.size,6,'Each topic and language needs a distinct image');
  assert.deepEqual(faults,[]);
  console.log('Three experiments · two languages · six share previews · seven widths · link privacy · draft isolation · file mode · no external loads');
} finally {
  await browser.close();
}
