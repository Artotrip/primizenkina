// Link preview image (assets/og.jpg, 1200×630) from the landing's first screen: node scripts/og.mjs
import puppeteer from 'puppeteer-core';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--hide-scrollbars'] });
const page = await browser.newPage();
await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(path.join(root, 'index.html')).href, { waitUntil: 'networkidle0' });
// preview: no header, name + lead + direction tiles peeking from below
await page.addStyleTag({ content: '.top{display:none}.hero{padding-top:56px}.hero__cta{display:none}.hero h1{font-size:100px}.hero__photo{width:250px}.dirs{margin-top:44px}' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: path.join(root, 'assets/og.jpg'), type: 'jpeg', quality: 88 });
await browser.close();
