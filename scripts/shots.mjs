// Review screenshots of the landing: node scripts/shots.mjs <outDir> [width...]
// Saves the page in 1400px-tall slices per width (shot-<width>-<n>.png).
import puppeteer from 'puppeteer-core';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = process.argv[2] || root;
const widths = process.argv.slice(3).map(Number).filter(Boolean);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--hide-scrollbars'] });
for (const w of widths.length ? widths : [1440, 390]) {
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('requestfailed', (r) => errors.push('FAILED ' + r.url()));
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.setViewport({ width: w, height: w < 600 ? 844 : 900, deviceScaleFactor: w < 600 ? 2 : 1, isMobile: w < 600 });
  await page.goto(pathToFileURL(path.join(root, 'index.html')).href, { waitUntil: 'networkidle0' });
  let h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 600) { await page.evaluate((v) => window.scrollTo(0, v), y); await sleep(80); }
  await page.evaluate(() => window.scrollTo(0, 0)); await sleep(300);
  const info = await page.evaluate(() => ({
    h: document.documentElement.scrollHeight,
    overflowX: document.documentElement.scrollWidth - innerWidth,
    fonts: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family + ' ' + f.weight),
    broken: [...document.images].filter((i) => i.getAttribute('src') && !i.naturalWidth).map((i) => i.src),
  }));
  h = info.h;
  const step = w < 600 ? 1700 : 1400;
  let n = 0;
  for (let y = 0; y < h; y += step, n++) {
    await page.screenshot({ path: `${outDir}/shot-${w}-${String(n).padStart(2, '0')}.png`, clip: { x: 0, y, width: w, height: Math.min(step, h - y) }, captureBeyondViewport: true });
  }
  console.log(w, JSON.stringify(info), 'slices', n, errors.length ? errors : 'no errors');
  await page.close();
}
await browser.close();
