// Run from the portfolio root with Node and Playwright, offline.
// Use node scripts/check-try.mjs --refresh-csp after reviewing script edits.
import { strict as assert } from 'node:assert';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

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
    if (u.origin+'/'===publicURL && u.pathname==='/try/' && route.request().isNavigationRequest()) {
      return route.fulfill({contentType:'text/html;charset=utf-8',body:html});
    }
    faults.push(u.href);
    return route.abort();
  });
  await page.addInitScript(()=>{
    Object.defineProperty(navigator,'clipboard',{value:{writeText:async value=>{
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
      const url=publicURL+'try/'+query;
      await page.goto(url+'&session=do-not-copy#private');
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
      assert.equal(page.url(),url.replace('lang='+lang,'lang='+alt));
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
    await page.screenshot({path:'public/try/preview.png'});
  }
  console.log('Three experiments · two languages · seven widths · link privacy · file mode · no external loads');
} finally {
  await browser.close();
}
