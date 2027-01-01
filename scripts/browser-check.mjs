import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat, readFile, mkdir } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { chromium } from 'playwright';

const root = resolve('out');
const originPath = process.env.NEXT_PUBLIC_SITE_URL || 'https://zfen0061-lang.github.io';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.xml': 'text/xml', '.txt': 'text/plain', '.woff2': 'font/woff2' };
const server = createServer(async (request, response) => {
  const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  let file = resolve(root, '.' + path, path.endsWith('/') ? 'index.html' : '');
  let status = 200;
  try {
    if (!file.startsWith(root + sep) || !(await stat(file)).isFile()) throw new Error('Missing export file');
  } catch {
    file = resolve(root, '404.html');
    status = 404;
  }
  response.writeHead(status, { 'Content-Type': types[extname(file)] || 'application/octet-stream' });
  createReadStream(file).pipe(response);
});

await new Promise((resolve, reject) => server.listen(0, '127.0.0.1', resolve).once('error', reject));
const base = 'http://127.0.0.1:' + server.address().port;
let browser;
try {
  browser = await chromium.launch({ channel: process.env.POLO_BROWSER_CHANNEL, executablePath: process.env.POLO_BROWSER_EXECUTABLE });
  const shots = process.env.POLO_QA_SCREENSHOTS;
  if (shots) await mkdir(shots, { recursive: true });
  const errors = [];
  const navigation = await readFile(resolve(root, 'sitemap.xml'), 'utf8');
  const locations = [...navigation.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([,url]) => new URL(url).pathname);
  const routes = locations.filter(p=>!p.startsWith('/try/'));
  const trials = locations.filter(p=>p.startsWith('/try/'));
  assert.deepEqual(trials.sort(),['en','zh'].flatMap(lang=>['csv','queue','tests'].map(t=>'/try/'+lang+'/'+t+'/')));
  const slugs = routes.filter(path => /^\/projects\/[^/]+\/$/.test(path));
  assert.equal(slugs.length,15);
  assert.equal(new Set(routes).size, (slugs.length + 6) * 2);
  const captures = { '/': 'home', '/zh/': 'home-zh', '/zh/projects/': 'projects-zh',
    '/zh/projects/framecue-studio/': 'framecue-zh', '/zh/projects/quantlab/': 'quantlab-zh', '/projects/job-gap-agent/': 'job',
    '/zh/engineering/': 'notes-zh', '/open-source/': 'opensource', '/projects/queueweave-llm/': 'queue',
    '/projects/csv-keycheck/': 'keycheck', '/zh/projects/pytest-rollcall/': 'rollcall-zh' };

  function check(page) {
    page.setDefaultTimeout(6500);
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => {
      if (response.status() >= 400 && response.request().resourceType() !== 'document') {
        errors.push(response.status() + ' ' + response.url());
      }
    });
    page.on('request', request => {
      if (/^https?:/.test(request.url()) && new URL(request.url()).origin !== base) errors.push('Off-site request ' + request.url());
    });
    return page;
  }
  async function shot(page, name, fullPage = true) {
    if (!shots) return;
    await page.evaluate(async () => { await document.fonts.ready; window.scrollTo(0,0); });
    await page.screenshot({path:resolve(shots, name+'.png'),fullPage,animations:'disabled'});
  }
  async function verifyWidth(page, route) {
    const found = await page.evaluate(() => {
      if (document.documentElement.scrollWidth <= window.innerWidth) return '';
      return [...document.querySelectorAll('body *')].filter(el=>el.getBoundingClientRect().right > window.innerWidth+1)
        .map(e=>e.tagName + '.' + (e.className.baseVal ?? e.className)).slice(0,7).join(', ');
    });
    assert.ok(!found, route + ' ' + page.viewportSize().width + 'px overflow ' + found);
  }
  const desktop = check(await browser.newPage({viewport:{width:1440,height:960},colorScheme:'dark',reducedMotion:'reduce'}));
  const mobile = check(await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'}));
  const localLinks = new Set();
  const privateCases = new Set();
  const titles = new Set();
  for (const route of routes) {
    const zh = route.startsWith('/zh/');
    const url = new URL(route,originPath).href;
    const content = await desktop.goto(base + route);
    assert.equal(content.status(),200,route);
    assert.equal(await desktop.locator('h1').count(),1,route);
    assert.equal(await desktop.locator('html').getAttribute('lang'),zh ? 'zh-CN' : 'en');
    assert.equal(await desktop.locator('link[rel="canonical"]').getAttribute('href'),url);
    assert.equal(await desktop.locator('link[hreflang]').count(),3);
    assert.ok(await desktop.locator('meta[name="description"]').getAttribute('content'));
    assert.match(await desktop.title(),/Polo/);
    titles.add(await desktop.title());
    assert.equal(await desktop.locator('.language').getAttribute('href'),zh ? route.slice(3) : '/zh'+route);
    for (const [slug,suffix,counts,template] of [
      ['csv-keycheck',zh?'?lang=zh&demo=join':'?lang=en&demo=join',['8','0','14','6','13','5'],'feedback'],
      ['pytest-rollcall',zh?'#zh':'#en',['60','40','90','10','100','0'],'reproduction'],
    ]) {
      const home=zh?'/zh/':'/';
      const href='https://zfen0061-lang.github.io/'+slug+'/'+suffix;
      if (route === home) {
        const demo=desktop.locator('.quick-demos a[href="'+href+'"]');
        assert.equal(await demo.count(),1);
        await demo.click({trial:true});
      }
      if (route === home+'projects/'+slug+'/') {
        assert.equal(await desktop.locator('.article-head a.btn.filled').getAttribute('href'),href);
        assert.deepEqual(await desktop.locator('.sample-table td').allTextContents(),counts);
        const links=await desktop.locator('.repo-panel a').evaluateAll(nodes=>nodes.map(x=>x.href));
        const repo='https://github.com/zfen0061-lang/'+slug;
        assert.ok(links.includes(repo+'/releases/latest'));
        assert.ok(links.includes(repo+'/issues/new?template='+template+'.md'));
      }
    }
    if (['/','/zh/','/open-source/','/zh/open-source/'].includes(route)) {
      const chooser=desktop.locator('a[href="/try/?lang='+(zh?'zh':'en')+'"]');
      assert.equal(await chooser.count(),1);
      await chooser.click({trial:true});
    }
    if (route.endsWith('/projects/pytest-rollcall/')) {
      const compare=desktop.locator('.article-head a.btn').filter({hasText:'JUnit XML'});
      assert.equal(await compare.getAttribute('href'),'https://zfen0061-lang.github.io/pytest-rollcall/junit/#'+(zh?'zh':'en'));
      await compare.click({trial:true});
    }
    if (route.endsWith('/projects/queueweave-llm/')) {
      const replay=desktop.locator('.article-head a.btn.filled');
      assert.equal(await replay.getAttribute('href'),'https://zfen0061-lang.github.io/queueweave-llm/#replay=azure-later&lang='+(zh?'zh':'en')+'&workers=12&chat=24');
      await replay.click({trial:true});
    }
    if (route.endsWith('/projects/csv-keycheck/')) {
      assert.match(await desktop.locator('.chapters').innerText(),zh?/逐对查看/:/See extra pairs/);
    }
    if (route.includes('/projects/') && !route.endsWith('/projects/')) {
      assert.ok(await desktop.locator('.chapters section').count() >= 3);
      assert.equal(await desktop.locator('.workflow li').count(),4);
      const repo = await desktop.locator('.repo-address').getAttribute('href');
      assert.match(repo,/^https:\/\/github\.com\/zfen0061-lang\/[\w.-]+$/);
      if (await desktop.locator('.repo-panel[data-access="private"]').count()) {
        privateCases.add(repo);
        assert.ok((await desktop.locator('.repo-panel p').innerText()).includes('404'));
        assert.equal(await desktop.locator('.article-head .btn.filled').getAttribute('href'),(await desktop.locator('.walk').count())?'#example':'#case');
      }
    }
    const links = await desktop.locator('a[href]').evaluateAll(nodes=>nodes.map(el=>el.href));
    for (const link of links) if (link.startsWith(base+'/')) localLinks.add(link);
    for (const img of await desktop.locator('main img').all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate(node => node.decode());
      assert.ok(await img.evaluate(node => node.naturalWidth > 0));
    }
    await verifyWidth(desktop,route);
    if (captures[route]) await shot(desktop,captures[route]);
    await mobile.setViewportSize({width:390,height:844});
    await mobile.goto(base + route);
    await mobile.evaluate(()=>document.fonts.ready);
    await verifyWidth(mobile,route);
    if (route.includes('/projects/') && !route.endsWith('/projects/')) {
      const columns = await mobile.locator('.article-head,.reading-grid').evaluateAll(nodes =>
        nodes.map(node => getComputedStyle(node).gridTemplateColumns.split(' ').length));
      assert.deepEqual(columns,[1,1],route+' must stack content on a phone');
      assert.ok(await mobile.locator('.article-head h1').evaluate(el=>el.getBoundingClientRect().width > 300),route);
    }
    if (captures[route] && shots) {
      await mobile.evaluate(async()=>{await Promise.all([...document.images].map(async img=>{img.loading='eager';await img.decode();}));});
      await shot(mobile,'mobile-'+captures[route]);
    }
    for (const width of [320,768,980]) {
      await mobile.setViewportSize({width,height:820});
      await verifyWidth(mobile,route);
    }
  }
  assert.ok(titles.size >= slugs.length+6);
  assert.equal(privateCases.size,8);
  assert.ok(privateCases.has('https://github.com/zfen0061-lang/FrameCue-Studio'));
  assert.ok(!routes.some(path => path.includes('polaris-quant-ai')));
  await desktop.goto(base+'/zh/projects/framecue-studio/');
  assert.equal(await desktop.locator('video,iframe,a[href*="/releases/"],a[href*=".mp4"],.screenshot').count(), 0);
  assert.match(await desktop.locator('.finding').innerText(),/5,517/);
  await desktop.goto(base+'/zh/projects/pytest-rollcall/');
  assert.equal(await desktop.locator('.article-head a.btn.filled').getAttribute('href'),'https://zfen0061-lang.github.io/pytest-rollcall/#zh');
  assert.match(await desktop.locator('.finding').innerText(),/52 和 134/);
  console.log(routes.length+' bilingual pages, '+slugs.length+' projects and '+privateCases.size+' private cases verified.');
  const images = new Set();
  for (const path of trials) {
    const [, ,lang,topic] = path.split('/');
    const response = await mobile.goto(base+path);
    assert.equal(response.status(),200);
    assert.equal(await mobile.locator('body').getAttribute('data-topic'),topic);
    assert.equal(await mobile.locator('html').getAttribute('lang'),lang==='zh'?'zh-CN':'en');
    assert.equal(await mobile.locator('link[rel=canonical]').getAttribute('href'),originPath+path);
    assert.equal(await mobile.locator('link[hreflang]').count(),3);
    const imageURL = await mobile.locator('meta[property="og:image"]').getAttribute('content');
    const image = new URL(imageURL).pathname;
    const png = await readFile(resolve(root,'.'+image));
    assert.equal(png.readUInt32BE(16),1200);
    assert.equal(png.readUInt32BE(20),630);
    images.add(image);
    await verifyWidth(mobile,path);
    await mobile.locator('#next').click();
    const changed = mobile.url();
    assert.ok(changed.startsWith(base+'/try/'+lang+'/') && changed!==base+path);
    const nextTopic=await mobile.locator('body').getAttribute('data-topic');
    assert.equal((await mobile.reload()).status(),200);
    assert.equal(await mobile.locator('body').getAttribute('data-topic'),nextTopic);
  }
  assert.equal(images.size,6);
  console.log('Six unique localized previews and reloadable challenge URLs verified.');
  for (const lang of ['zh','en']) {
    await desktop.goto(base+'/try/?lang='+lang);
    await desktop.locator('#open').waitFor();
    assert.equal(await desktop.locator('html').getAttribute('lang'),lang==='zh'?'zh-CN':'en');
    await desktop.locator('.pick').last().click();
    assert.match(await desktop.locator('#verdict').innerText(),/4/);
    await desktop.locator('#next').click();
    assert.equal(await desktop.locator('#open').getAttribute('href'),'https://zfen0061-lang.github.io/pytest-rollcall/junit/#'+lang);
  }
  for (const link of localLinks) {
    const {pathname,hash} = new URL(link);
    const path = resolve(root,'.'+decodeURIComponent(pathname),pathname.endsWith('/')?'index.html':'');
    assert.ok(path.startsWith(root+sep) && (await stat(path)).isFile(),link);
    if (hash) assert.ok((await readFile(path,'utf8')).includes('id="'+hash.slice(1)+'"'),link);
  }
  console.log(localLinks.size+' local destinations and fragments resolved.');
  await desktop.goto(base + '/');
  assert.equal(await desktop.locator('html').getAttribute('data-theme'),'light');
  assert.equal(await desktop.locator('.project-grid .project-card').count(),6);
  assert.equal(await desktop.locator('.project-card .card-metric').count(),6);
  assert.equal(await desktop.locator('.more-work a').count(),slugs.length-6);
  const homeProjects = await desktop.locator('#work .card-link,#work .more-work a').evaluateAll(nodes=>nodes.map(a=>a.pathname));
  assert.deepEqual([...homeProjects].sort(),[...slugs].sort());
  assert.equal(await desktop.locator('.demo-strip > a').count(),3);
  assert.equal(await desktop.locator('.demo-strip a[href$="/six/?lang=en"]').count(),1);
  assert.equal(await desktop.locator('.demo-strip a[href="https://w-6ts0xkfp.24hw.cn/i3to4U-wbDC2"]').count(),1);
  assert.equal(await desktop.locator('.demo-strip a[href$="/m3e/pull/222"]').count(),1);
  await shot(desktop,'landing',false);
  await desktop.locator('.more-work a[href="/projects/quantlab/"]').click();
  await desktop.waitForURL('**/projects/quantlab/');
  await desktop.locator('.language').click();
  await desktop.waitForURL('**/zh/projects/quantlab/');
  await desktop.locator('.article-head .btn').click();
  await desktop.waitForURL('**/#example');
  await desktop.locator('.walk-options button').last().click();
  assert.deepEqual(await desktop.locator('.walk-stats dd').allTextContents(),['880','117','997']);
  await desktop.locator('.walk-options button').first().click();
  assert.deepEqual(await desktop.locator('.walk-stats dd').allTextContents(),['1,000','0','1,000']);
  const toggle = desktop.getByRole('button',{name:'深色模式'});
  await toggle.click();
  assert.equal(await toggle.getAttribute('aria-pressed'),'true');
  await desktop.reload();
  assert.equal(await desktop.locator('html').getAttribute('data-theme'),'dark');
  await shot(desktop,'dark-quantlab');
  await desktop.getByRole('link',{name:'回到顶部'}).click();
  await desktop.waitForFunction(()=>window.scrollY < 5);
  await toggle.click();
  await desktop.locator('.repo-panel .copy button').click();
  await desktop.waitForFunction(()=>document.querySelector('.copy').innerText.includes('已复制') || document.querySelector('.copy input'));
  await desktop.goto(base + '/zh/projects/knowledgeops-ai/#example');
  assert.deepEqual(await desktop.locator('.walk-stats dd').allTextContents(),['73','38','35']);
  await desktop.locator('.walk-options button').first().click();
  assert.deepEqual(await desktop.locator('.walk-stats dd').allTextContents(),['120','50','70']);
  await desktop.goto(base + '/projects/job-gap-agent/');
  await desktop.locator('.walk-options button').last().click();
  assert.match(await desktop.locator('.walk-result').innerText(),/No evidence/);
  await desktop.goto(base + '/projects/?access=private');
  await desktop.waitForFunction(()=>document.querySelectorAll('.project-card').length===8);
  await desktop.getByRole('searchbox').fill('RAG');
  await desktop.locator('[data-slug="knowledgeops-ai"]').waitFor();
  assert.ok(new URL(desktop.url()).searchParams.get('q')==='RAG');
  await desktop.getByRole('searchbox').fill('zzzz123');
  await desktop.getByRole('button',{name:'Show all'}).click();
  assert.equal(await desktop.locator('.project-card').count(),slugs.length);
  assert.equal(new URL(desktop.url()).search,'');
  await desktop.locator('select').selectOption('systems');
  await desktop.getByRole('button',{name:'Public repos'}).click();
  await desktop.getByRole('searchbox').fill('queue');
  await desktop.reload();
  await desktop.waitForFunction(()=>document.querySelectorAll('.project-card').length===1);
  const m3eRelease = 'https://github.com/matraic/m3e/releases/tag/v2.18.0';
  const creditedFix = '.pr:has(.pr-main[href$="/matraic/m3e/pull/222"])';
  async function checkReleaseLinks() {
    const credit = desktop.locator('.pr-evidence a[href*="/releases/tag/"]');
    assert.deepEqual(await credit.evaluateAll(links=>links.map(a=>a.href)),[m3eRelease]);
    assert.equal(await desktop.locator(creditedFix+' a[href="'+m3eRelease+'"]').count(),1);
    const port = 'https://github.com/openng-org/optimus-ui/pull/2698';
    const optimus = desktop.locator('.pr:has(.pr-main[href$="/openng-org/optimus-ui/pull/2664"])');
    const portLink = optimus.locator('.pr-evidence a[href="'+port+'"]');
    assert.equal(await portLink.count(),1);
    assert.match(await portLink.innerText(),/MeAkib.*next/);
    assert.equal(await desktop.locator('.pr-main[href="'+port+'"]').count(),0);
  }
  assert.equal(await desktop.locator('.project-card').getAttribute('data-slug'),'queueweave-llm');
  await desktop.locator('.language').click();
  await desktop.waitForURL(url=>url.pathname==='/zh/projects/'&&url.searchParams.get('q')==='queue');
  await desktop.waitForFunction(()=>document.querySelectorAll('.project-card').length===1);
  const expectedMerged = ['102187','102118','102099','102036','2664','222','44'];
  const expectedPRs = 32;
  for (const prefix of ['/','/zh/']) {
    await desktop.goto(base+prefix);
    const zh = prefix==='/zh/';
    const total = desktop.locator('#contributions a[href$="?category=prs#patches"]');
    const adopted = desktop.locator('#contributions a[href$="?category=merged#patches"]');
    assert.equal(await total.innerText(), expectedPRs + (zh ? ' 个外部 PR' : ' upstream PRs'));
    assert.equal(await adopted.innerText(), expectedMerged.length + (zh ? ' 个已合并 PR' : ' merged PRs'));
    await checkReleaseLinks();
    assert.match(await desktop.locator('.demo-strip a[href$="/m3e/pull/222"]').innerText(),/v2\.18\.0/i);
    assert.deepEqual(await desktop.locator('#contributions .pr-main').evaluateAll(rows=>rows.map(row=>row.href.split('/').at(-1))),['102187','2664','222','44','26551']);
  }
  await desktop.goto(base+'/open-source/');
  const notificationReport = 'https://github.com/agentscope-ai/QwenPaw/issues/9554';
  const proposedFix = 'https://github.com/agentscope-ai/QwenPaw/pull/9560';
  assert.deepEqual(await desktop.locator('.report-callout tbody td').allTextContents(),['1','0','0']);
  const submissions = await desktop.locator('.pr').count();
  assert.equal(submissions,expectedPRs);
  assert.equal(await desktop.locator('.star-count').count(),submissions);
  assert.ok((await desktop.locator('.star-count').allTextContents()).every(t=>/^[\d,]+ stars$/.test(t)));
  const upstreamLinks = await desktop.locator('.pr-main').evaluateAll(nodes => nodes.map(a=>a.href));
  assert.equal(new Set(upstreamLinks).size, submissions);
  const order = await desktop.locator('.pr').evaluateAll(rows => rows.map(row=>({
    stage: row.querySelector('.pr-status').classList[1],
    stars: Number(row.querySelector('.star-count').textContent.replace(/[^0-9]/g,'')),
    url: row.querySelector('.pr-main').href,
  })));
  const stages = ['merged','review','open','draft','closed'];
  assert.deepEqual(stages.map(stage=>order.filter(x=>x.stage===stage).length),[7,0,24,0,1]);
  assert.ok(order.every(({stage})=>stages.includes(stage)));
  const byProgress = (a,b) => stages.indexOf(a.stage) - stages.indexOf(b.stage) || b.stars - a.stars;
  assert.deepEqual(order,[...order].sort(byProgress));
  assert.deepEqual(await desktop.locator('.pr-summary strong').allTextContents(),stages.map(stage=>String(order.filter(x=>x.stage===stage).length)));
  const linkedIssues = await desktop.locator('.pr-evidence a[href*="/issues/"]:not([href*="#"])').evaluateAll(links=>links.map(a=>a.href));
  assert.equal(linkedIssues.length,submissions-1);
  assert.equal(new Set(linkedIssues).size,linkedIssues.length);
  for (const [id,section] of [['26551','rea'],['93592','orca']]) {
    const links=desktop.locator('.pr-evidence a[href$="/engineering/#'+section+'"]');
    assert.equal(await links.count(),1);
    assert.equal(await desktop.locator('.pr').filter({has:links}).locator('.pr-main[href$="/'+id+'"]').count(),1);
  }
  const terminal = 'https://github.com/stablyai/orca/pull/98997';
  const search = 'https://github.com/morluto/rea/pull/27021';
  assert.equal(order.find(item=>item.url===terminal)?.stage,'open');
  assert.equal(order.find(item=>item.url===search)?.stage,'open');
  const menuRow=desktop.locator('.pr').filter({has:desktop.locator('.pr-main[href="'+terminal+'"]')});
  assert.equal(await menuRow.locator('a[href$="/issues/102066"]').count(),1);
  assert.equal(await menuRow.locator('a[href$="/issues/75777"]').count(),1);
  assert.equal(await menuRow.locator('a[href$="#orca--windows-terminal-menu"]').count(),1);
  const merged = order.filter(row=>row.stage==='merged').map(row=>row.url);
  assert.deepEqual(merged.map(url=>url.split('/').at(-1)),expectedMerged);
  assert.deepEqual(await desktop.locator('.merged-index a').evaluateAll(links=>links.map(a=>a.href)),merged);
  const open = order.filter(row=>row.stage==='open');
  assert.deepEqual(open.filter(row=>row.url.includes('/morluto/rea/')).map(row=>row.url.split('/').at(-1)),['26551','27021']);
  assert.deepEqual(open.filter(row=>row.url.includes('/stablyai/orca/')).map(row=>row.url.split('/').at(-1)),
    ['102193','98997','93592']);
  const closedPR = 'https://github.com/stablyai/orca/pull/102061';
  assert.deepEqual(order.filter(row=>row.stage==='closed').map(row=>row.url),[closedPR]);
  assert.equal(order.at(-1).url,closedPR);
  assert.equal(await desktop.locator('.pr-evidence a[href*="/commit/"]').count(),merged.length);
  assert.equal(await desktop.locator('.pr-evidence a[href*="#pullrequestreview-"]').count(),2);
  for (const url of merged) {
    const row = desktop.locator('.pr').filter({has:desktop.locator('.pr-main[href="'+url+'"]')});
    assert.equal(await row.locator('a[href^="'+url.split('/pull/')[0]+'/commit/"]').count(),1);
  }
  for (const slug of ['stablyai/orca/pull/102036', 'stablyai/orca/pull/102061', 'stablyai/orca/pull/102099', 'stablyai/orca/pull/102118', 'stablyai/orca/pull/102187', 'stablyai/orca/pull/102193', 'stablyai/orca/pull/93592', 'stablyai/orca/pull/98997', 'spotify/luigi/pull/3559', 'morluto/rea/pull/26551', 'morluto/rea/pull/27021']) {
    assert.equal(await desktop.locator('.pr-evidence a[href="https://github.com/'+slug+'/checks"]').count(),1);
  }
  for (const stage of stages) {
    assert.equal(await desktop.locator('a.stage-link.'+stage).count(),Number(order.some(row=>row.stage===stage)));
  }
  assert.equal(await desktop.locator('.work-group').first().locator('.pr').count(),submissions);
  await shot(desktop,'status-overview',false);
  assert.ok(upstreamLinks.every(link=>/^https:\/\/github\.com\/[^/]+\/[^/]+\/pull\/\d+$/.test(link)));
  assert.match(await desktop.locator('.star-context').innerText(),/upstream repositories/);
  const projectsInIndex = desktop.locator('.release-list li');
  const postsInIndex = desktop.locator('.community-list li');
  const indexQuery = desktop.getByRole('searchbox');
  const selectCategory = name => desktop.getByRole('button',{name,exact:true}).click();
  assert.equal(await projectsInIndex.count(),slugs.length-privateCases.size);
  assert.equal(await postsInIndex.count(),6);
  assert.equal(await desktop.locator('.results [role=status]').innerText(),(submissions + await projectsInIndex.count() + 6)+' results');
  const repoLinks = await desktop.locator('.release-list a[aria-label$="GitHub"]').evaluateAll(nodes=>nodes.map(a=>a.href));
  assert.equal(new Set(repoLinks).size,slugs.length-privateCases.size);
  assert.ok(repoLinks.every(url=>!privateCases.has(url)));
  for(const slug of ['csv-keycheck','pytest-rollcall','queueweave-llm']){
    assert.ok(repoLinks.includes('https://github.com/zfen0061-lang/'+slug));
    assert.equal(await desktop.locator('.release-list a[href*="github.io/'+slug+'/"]').count(),1);
  }
  assert.equal(await desktop.locator('.pr a[href$="/2664"] .merged').count(),1);
  assert.equal(await desktop.locator('.pr a[href$="/26551"] .open').count(),1);
  await selectCategory('Projects');
  assert.equal(await desktop.locator('.pr,.community-list').count(),0);
  await indexQuery.fill('pytest-rollcall');
  assert.equal(await projectsInIndex.count(),1);
  await desktop.locator('.reset').click();
  await selectCategory('Community');
  assert.equal(await desktop.locator('.pr,.release-list').count(),0);
  assert.equal(await desktop.locator('.community-list a[href*="discussioncomment-"]').count(),3);
  await indexQuery.fill('Hello-Agents');
  assert.equal(await postsInIndex.count(),2);
  await desktop.locator('.reset').click();
  await selectCategory('Pull requests');
  assert.equal(await desktop.locator('.release-list,.community-list').count(),0);
  const prFilter = desktop.getByRole('combobox',{name:'PR status or discipline'});
  for (const stage of stages) {
    await prFilter.selectOption(stage);
    const expected=order.filter(row=>row.stage===stage).map(row=>row.url);
    assert.deepEqual(await desktop.locator('.pr-main').evaluateAll(links=>links.map(a=>a.href)),expected);
    assert.equal(await desktop.locator('.empty').count(),Number(!expected.length));
  }
  await prFilter.selectOption('data');
  assert.equal(await desktop.locator('.pr a[href$="/760"]').count(),1);
  assert.equal(await desktop.locator('.pr a[href$="/222"]').count(),0);
  await selectCategory('Merged');
  assert.deepEqual(await desktop.locator('.pr-main').evaluateAll(links=>links.map(a=>a.href)),merged);
  await desktop.locator('.reset').click();
  await desktop.getByRole('searchbox').fill('22125');
  assert.equal(await desktop.locator('.pr').count(),1);
  await desktop.goto(base+'/zh/open-source/?category=community#patches');
  await desktop.waitForFunction(()=>document.querySelectorAll('.community-list li').length===6 && !document.querySelector('.pr'));
  assert.equal(await desktop.locator('.results [role=status]').innerText(),'共 6 项');
  await desktop.getByRole('button',{name:'全部',exact:true}).click();
  assert.equal(await desktop.locator('.pr').count(),submissions);
  await desktop.locator('#patches').scrollIntoViewIfNeeded();
  await desktop.evaluate(()=>document.querySelector('#patches').scrollIntoView({behavior:'instant'}));
  if(shots) await desktop.screenshot({path:resolve(shots,'index-zh.png'),animations:'disabled'});
  await desktop.locator('.stage-link.merged').click();
  await desktop.waitForFunction(n=>document.querySelectorAll('.pr').length===n,merged.length);
  assert.deepEqual(await desktop.locator('.pr-main').evaluateAll(links=>links.map(a=>a.href)),merged);
  await desktop.locator('.stage-link.closed').click();
  await desktop.waitForFunction(()=>document.querySelectorAll('.pr').length===1 && document.querySelector('.pr-status.closed'));
  assert.equal(await desktop.locator('.pr-main').getAttribute('href'),closedPR);
  assert.equal(await desktop.getByRole('combobox',{name:'按 PR 状态或领域筛选'}).inputValue(),'closed');
  assert.equal(await desktop.locator('.results [role=status]').innerText(),'共 1 项');
  await desktop.locator('.reset').click();
  await desktop.getByRole('searchbox').fill('#86002');
  assert.equal(await desktop.locator('.pr').count(),1);
  assert.equal(await desktop.locator('.pr-main[href$="/93592"]').count(),1);
  for (const [issue,number] of [[102066,98997],[102030,102036],[102056,102061],[102094,102099],[102116,102118]]) {
    await desktop.getByRole('searchbox').fill('#'+issue);
    assert.deepEqual(await desktop.locator('.pr-main').evaluateAll(links=>links.map(a=>a.href)),['https://github.com/stablyai/orca/pull/'+number]);
  }
  await desktop.getByRole('searchbox').fill('#75777');
  assert.deepEqual(await desktop.locator('.pr-main').evaluateAll(links=>links.map(a=>a.href)),[terminal]);
  await desktop.getByRole('searchbox').fill('#27021');
  assert.deepEqual(await desktop.locator('.pr-main').evaluateAll(links=>links.map(a=>a.href)),[search]);
  await desktop.goto(base + '/zh/projects/csv-keycheck/');
  assert.equal(await desktop.locator('a[href$="/six/?lang=zh"]').count(),1);
  assert.equal(await desktop.locator('a[href$="csv-keycheck/tree/main/lab"]').count(),1);
  for (const prefix of ['/','/zh/']) {
    await desktop.goto(base+prefix+'open-source/');
    await checkReleaseLinks();
    const csv = desktop.locator('.pr:has(.pr-main[href$="/stablyai/orca/pull/102036"])');
    assert.equal(await csv.locator('a[href="https://github.com/stablyai/orca/commit/6e949022a476edb212372deed2ff0514e56023b8"]').count(),1);
    assert.equal(await csv.locator('a[href$="#orca--sorting-a-danish-price-list"]').count(),1);
    assert.equal(await csv.locator('a[href$="#discussion_r5118047829"]').innerText(),prefix==='/zh/'?'自动评审讨论':'Automated review');
    const zh=prefix==='/zh/';
    const engineering='https://github.com/zfen0061-lang/zfen0061-lang/blob/main/ENGINEERING.md#orca--';
    const orcaRow = n => desktop.locator('.pr:has(.pr-main[href$="/stablyai/orca/pull/'+n+'"])');
    const closed = orcaRow(102061);
    assert.equal(await closed.locator('.pr-status.closed').innerText(),zh?'已关闭':'Closed');
    assert.equal(await closed.locator('a[href="'+closedPR+'#issuecomment-8288226909"]').innerText(),zh?'维护者说明':'Maintainer decision');
    assert.equal(await closed.locator('a[href*="/commit/"]').count(),0);
    assert.match(await closed.locator('.pr-desc').innerText(),zh?/合成.*维护者.*成本/:/synthetic.*maintainer.*upkeep/);
    assert.match(await orcaRow(102099).locator('.pr-desc').innerText(),/app\/users\/\[id\]\/page\.tsx/);
    assert.equal(await orcaRow(102099).locator('a[href="https://github.com/stablyai/orca/commit/54bd00bac2d67437a6c9a8128f5be2fad8acf60e"]').count(),1);
    assert.equal(await orcaRow(102099).locator('a[href$="#discussion_r5118284190"]').innerText(),zh?'维护者反馈':'Maintainer feedback');
    assert.equal(await orcaRow(102118).locator('a[href="https://github.com/stablyai/orca/commit/9adda14a2f9001db3cae7b38c34c66afe0a0be72"]').count(),1);
    assert.equal(await orcaRow(102118).locator('a[href="https://github.com/stablyai/orca/pull/102118#event-41484153411"]').innerText(),zh?'合并记录':'Merge event');
    assert.match(await orcaRow(102118).locator('.pr-desc').innerText(),/4\/3 – 4\/9.*03\/04 – 09\/04/);
    for (const [pr,issue,anchor,en,cn] of [
      [102061,102056,'finding-a-skill-across-languages','Search screenshots','搜索前后截图'],
      [102099,102094,'preserving-links-in-linear-descriptions','Saved link comparison','保存前后链接对照'],
      [102118,102116,'reading-iteration-dates-in-french','French date comparison','法语日期对照'],
      [102187,102175,'sorting-negative-amounts-in-hebrew-exports','Signed amount comparison','负数排序对照'],
      [102193,101525,'recovering-from-a-failed-folder-import','Folder notice comparison','目录提示对照'],
    ]) {
      assert.equal(await orcaRow(pr).locator('a[href="'+engineering+anchor+'"]').innerText(),zh?cn:en);
      assert.equal(await orcaRow(pr).locator('a[href="https://github.com/stablyai/orca/issues/'+issue+'"]').count(),1);
    }
    assert.equal(await orcaRow(102187).locator('a[href="https://github.com/stablyai/orca/commit/be0e7834eea35c123987e58877b8daea7c50689a"]').count(),1);
    assert.equal(await orcaRow(102187).locator('a[href="https://github.com/stablyai/orca/pull/102187#discussion_r5118545071"]').count(),1);
    assert.match(await orcaRow(102187).locator('.pr-desc').innerText(),/−5.*−25.*16.*106/);
    assert.match(await orcaRow(102193).locator('.pr-desc').innerText(),/21.*12/);
    assert.match(await menuRow.locator('.pr-desc').innerText(),/ConPTY.*PowerShell 7/);
    assert.match(await menuRow.locator('a[href$="#orca--windows-terminal-menu"]').innerText(),
      prefix==='/zh/' ? /启动结果/ : /launch results/);
    const reportLinks = desktop.locator('#notification-report a');
    assert.deepEqual(await reportLinks.evaluateAll(links=>links.map(a=>a.href)),[notificationReport,proposedFix]);
    assert.match(await reportLinks.last().innerText(),/Fourfire-lee/);
    assert.equal(await desktop.locator('.pr-main[href="'+proposedFix+'"]').count(),0);
    assert.equal(await desktop.locator('.community-list a[href="'+notificationReport+'"]').count(),1);
    if (shots) await desktop.locator('#notification-report').screenshot({path:resolve(shots,prefix==='/zh/'?'report-zh.png':'report-en.png'),animations:'disabled'});
    const releaseCredit = desktop.locator('.merge-feature a[href="'+m3eRelease+'"]');
    assert.match(await releaseCredit.innerText(),prefix==='/zh/' ? /首次贡献者/ : /first-time contributor/i);
    const proof = desktop.locator('.pr-evidence a[href="'+prefix+'engineering/#rea"]');
    assert.equal(await proof.count(),1);
    await proof.click();
    await desktop.waitForURL(base+prefix+'engineering/#rea');
    const pair = desktop.locator('#rea .focus-shots img');
    await pair.first().scrollIntoViewIfNeeded();
    assert.deepEqual(await pair.evaluateAll(async images => Promise.all(images.map(async img=>{
      await img.decode();
      return [img.naturalWidth,img.naturalHeight,img.getAttribute('src')===img.closest('a').getAttribute('href'),!!img.alt];
    }))),[[320,540,true,true],[320,540,true,true]]);
    if(prefix==='/zh/' && shots) await desktop.locator('#rea').screenshot({path:resolve(shots,'rea-zh.png'),animations:'disabled'});
    await desktop.goto(base+prefix+'open-source/');
    await desktop.locator('.pr-evidence a[href="'+prefix+'engineering/#orca"]').click();
    await desktop.waitForURL(base+prefix+'engineering/#orca');
    const scan=desktop.locator('#orca .scan-interval');
    assert.deepEqual(await scan.locator('strong').allTextContents(),['37.2 s','120 s']);
    await scan.getByRole('button').first().click();
    assert.deepEqual(await scan.locator('strong').allTextContents(),['30 s','120 s']);
    await scan.getByRole('button').last().click();
    assert.equal(await scan.getByRole('button').last().getAttribute('aria-pressed'),'true');
    assert.deepEqual(await scan.locator('strong').allTextContents(),['37.2 s','120 s']);
    if(prefix==='/zh/' && shots) await desktop.locator('#orca').screenshot({path:resolve(shots,'orca-zh.png'),animations:'disabled'});
  }
  await desktop.goto(base+'/engineering/');
  await desktop.getByRole('button',{name:'k = 4'}).click();
  assert.equal(await desktop.locator('.retrieval strong').first().innerText(),'100%');
  assert.equal(await desktop.locator('.retrieved[data-hit="true"]').count(),2);
  const input = desktop.locator('.edit-demo input');
  await input.fill('15');
  await desktop.getByRole('button',{name:'Update chart'}).click();
  assert.equal(await input.inputValue(),'15');
  assert.equal(await desktop.locator('.edit-demo strong').innerText(),'20');
  await desktop.locator('.editor .btn:not(.filled)').click();
  await desktop.getByRole('button',{name:'Update chart'}).click();
  assert.equal(await input.inputValue(),'20');
  await desktop.locator('.retry .btn.filled').click({clickCount:2});
  assert.deepEqual(await desktop.locator('.retry strong').allTextContents(),['6','1','1']);
  await mobile.setViewportSize({width:320,height:720});
  await mobile.goto(base + '/zh/');
  await shot(mobile,'phone-intro-zh',false);
  const menu = mobile.locator('#menu-toggle');
  await menu.click();
  await mobile.locator('.nav.open').waitFor();
  await mobile.keyboard.press('Escape');
  assert.equal(await menu.getAttribute('aria-expanded'),'false');
  await menu.click();
  await mobile.locator('.nav a[href="/zh/projects/"]').click();
  await mobile.locator('.filters button').last().click();
  assert.equal(await mobile.locator('.project-card').count(),8);
  await mobile.getByRole('searchbox').fill('求职');
  await mobile.locator('.project-card[data-slug="job-gap-agent"] a').click();
  await mobile.locator('.chapters').waitFor();
  await mobile.locator('.language').click();
  await mobile.waitForURL('**/projects/job-gap-agent/');
  await mobile.locator('html[lang="en"] .article h1').waitFor();
  const game = check(await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true}));
  await game.goto(base+'/play/ocean-conquest/');
  await game.locator('canvas').first().waitFor({state:'visible'});
  await shot(game,'game',false);
  await game.locator('#openMenu').click();
  await game.locator('#restart').waitFor();
  await game.close();
  const offline = check(await browser.newPage({javaScriptEnabled:false,viewport:{width:360,height:800}}));
  for (const path of ['/projects/','/zh/projects/knowledgeops-ai/','/zh/projects/job-gap-agent/','/zh/projects/quantlab/']) {
    await offline.goto(base+path);
    await verifyWidth(offline,path);
    if(path==='/projects/') assert.equal(await offline.locator('.project-card').count(),slugs.length);
    else assert.ok((await offline.locator('.chapters').innerText()).length>120);
  }
  assert.equal((await desktop.goto(base + '/absent/')).status(),404);
  assert.ok(await desktop.locator('a[href="/zh/"]').count());
  assert.deepEqual([...new Set(errors)],[]);
  console.log(submissions+' contributions, filters, experiments, menu, themes, 404, no-script access and the browser game passed.');
} finally {
  await browser?.close();
  server.closeAllConnections();
  server.close();
}
