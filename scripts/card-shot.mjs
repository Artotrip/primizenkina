// Screenshots of the live product card (source for the "Карточки товаров" section).
// Usage: node scripts/card-shot.mjs <outDir> [url]
// Saves the page as 2000px-tall segments: seg-00.png, seg-01.png, ...
import puppeteer from 'puppeteer-core';
const outDir = process.argv[2] || '.';
const url = process.argv[3] || 'https://lasercut.ru/katalog/lazernyie-stanki/lazernyy-stanok-wattsan-1290-lt/';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
  args: ['--hide-scrollbars'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1.5 });
await page.goto(url, { waitUntil: 'networkidle2', timeout: 90000 });
// the cookie bar is only hidden for the picture, nothing is accepted
await page.addStyleTag({ content: '.cookie-notification{display:none!important} .header{position:absolute!important}' });
let h = await page.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < h; y += 500) { await page.evaluate((v) => window.scrollTo(0, v), y); await sleep(200); }
await page.evaluate(() => window.scrollTo(0, 0));
await sleep(1500);
h = await page.evaluate(() => document.documentElement.scrollHeight);
const seg = 2000;
let i = 0;
for (let y = 0; y < h; y += seg, i++) {
  await page.screenshot({
    path: `${outDir}/seg-${String(i).padStart(2, '0')}.png`,
    clip: { x: 0, y, width: 1440, height: Math.min(seg, h - y) },
    captureBeyondViewport: true,
  });
}
console.log('height', h, 'segments', i);
await browser.close();
