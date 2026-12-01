// Builds portfolio-primizenkina.pdf from pdf.html (16:9 pages, 1600×900 px).
// Run: npm run pdf
import puppeteer from 'puppeteer-core';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'portfolio-primizenkina.pdf');
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1600, height: 900 });
await page.goto(pathToFileURL(path.join(root, 'pdf.html')).href, { waitUntil: 'networkidle0' });
await page.evaluate(() => document.fonts.ready);
// report pages whose content does not fit
const overflow = await page.evaluate(() => [...document.querySelectorAll('.pg')].map((p, i) => ({
  page: i + 1, over: p.scrollHeight - p.clientHeight, overX: p.scrollWidth - p.clientWidth,
})).filter((o) => o.over > 0 || o.overX > 0));
if (overflow.length) console.warn('Не помещается:', JSON.stringify(overflow));
await page.pdf({ path: out, width: '1600px', height: '900px', printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log('saved', out);
