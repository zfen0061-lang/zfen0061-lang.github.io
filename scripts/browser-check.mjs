import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { chromium } from 'playwright';

const root = resolve('out');
const originPath = process.env.NEXT_PUBLIC_SITE_URL || 'https://zfen0061-lang.github.io';
const routes = ['/', '/projects/', '/projects/job-gap-agent/', '/projects/polo-copytrade/', '/projects/polaris-quant-ai/', '/projects/ocean-conquest/', '/about/', '/engineering/', '/contact/'];
const names = ['Job Gap Agent', 'Polo CopyTrade', 'Polaris Quant AI', 'Ocean Conquest'];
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
  const desktop = await browser.newPage({ viewport: { width: 1440, height: 960 }, colorScheme: 'dark' });
  const errors = [];
  desktop.on('pageerror', (error) => errors.push(error.message));
  desktop.on('response', (response) => {
    if (response.status() >= 400 && response.request().resourceType() !== 'document') errors.push(response.url());
  });
  const screenshotDir = process.env.POLO_QA_SCREENSHOTS;
  for (const route of routes) {
    const response = await desktop.goto(base + route);
    assert.equal(response.status(), 200, route);
    assert.equal(await desktop.locator('h1').count(), 1, route);
    assert.equal(await desktop.locator('link[rel="canonical"]').getAttribute('href'), new URL(route, originPath).href);
    assert.match(await desktop.title(), /Polo/);
    assert.ok(await desktop.locator('meta[name="description"]').getAttribute('content'));
    for (const img of await desktop.locator('main img').all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate((element) => element.decode());
      assert.ok(await img.evaluate((element) => element.naturalWidth > 0));
    }
  }

  await desktop.goto(base);
  assert.equal(await desktop.locator('html').getAttribute('data-theme'), 'light');
  assert.deepEqual(await desktop.locator('.project-card .project-title').allTextContents(), names);
  const projectCard = desktop.locator('.project-card').filter({ hasText: 'Polo CopyTrade' });
  await projectCard.hover();
  await desktop.waitForFunction(() => getComputedStyle(document.querySelectorAll('.project-card')[1]).transform !== 'none');
  if (screenshotDir) {
    await desktop.mouse.move(5, 95);
    await desktop.screenshot({ path: resolve(screenshotDir, 'portfolio-home.png'), fullPage: true });
  }
  await projectCard.getByRole('link', { name: 'Polo CopyTrade' }).click();
  await desktop.waitForURL(/\/projects\/polo-copytrade\/$/);
  await desktop.getByRole('heading', { level: 1, name: 'Polo CopyTrade', exact: true }).waitFor();
  assert.deepEqual(await desktop.getByRole('navigation', { name: 'Project navigation', exact: true }).locator('li').allTextContents(), names);
  await desktop.getByRole('heading', { name: 'Order lifecycle' }).waitFor();
  await desktop.getByRole('heading', { name: 'Validation status' }).waitFor();
  if (screenshotDir) await desktop.screenshot({ path: resolve(screenshotDir, 'portfolio-copytrade.png'), fullPage: true });
  const theme = desktop.getByRole('button', { name: 'Dark mode' });
  await theme.click();
  assert.equal(await theme.getAttribute('aria-pressed'), 'true');
  await desktop.reload();
  assert.equal(await desktop.locator('html').getAttribute('data-theme'), 'dark');
  if (screenshotDir) await desktop.screenshot({ path: resolve(screenshotDir, 'portfolio-dark.png'), fullPage: true });
  await theme.click();
  assert.equal(await desktop.locator('html').getAttribute('data-theme'), 'light');
  await desktop.getByRole('link', { name: 'Back to top' }).click();
  await desktop.waitForFunction(() => window.scrollY < 4);
  await desktop.getByRole('link', { name: 'All projects' }).click();
  await desktop.getByRole('heading', { name: 'Projects', exact: true }).waitFor();
  assert.deepEqual(await desktop.locator('.project-card .project-title').allTextContents(), names);
  assert.deepEqual(errors, []);

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  for (const route of routes) {
    await mobile.goto(base + route);
    assert.ok(await mobile.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), route);
  }
  await mobile.goto(base);
  if (screenshotDir) await mobile.screenshot({ path: resolve(screenshotDir, 'portfolio-mobile.png'), fullPage: true });
  await mobile.setViewportSize({ width: 320, height: 720 });
  assert.ok(await mobile.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
  await mobile.setViewportSize({ width: 390, height: 844 });
  const nav = mobile.getByRole('navigation', { name: 'Main navigation' });
  assert.equal(await nav.isVisible(), false);
  await mobile.getByRole('button', { name: 'Open navigation' }).click();
  await nav.getByRole('link', { name: 'Projects' }).click();
  await mobile.getByRole('heading', { name: 'Projects', exact: true }).waitFor();
  assert.equal(await nav.isVisible(), false);
  await mobile.getByRole('button', { name: 'Open navigation' }).click();
  await mobile.keyboard.press('Escape');
  assert.equal(await nav.isVisible(), false);
  assert.equal(await mobile.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto');

  const sitemap = await (await desktop.request.get(base + '/sitemap.xml')).text();
  for (const route of routes) assert.ok(sitemap.includes(new URL(route, originPath).href));
  assert.match(await (await desktop.request.get(base + '/robots.txt')).text(), /Sitemap:/);
  assert.equal((await desktop.request.get(base + '/missing/')).status(), 404);
  console.log('Passed: 9 static routes and mobile layouts, canonical metadata, images, four-project navigation, hover, persisted theme, mobile menu and Escape, reduced motion, back to top, sitemap, robots and 404.');
} finally {
  await browser?.close();
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
}
