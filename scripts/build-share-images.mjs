#!/usr/bin/env node
/**
 * Builds the link-sharing pictures (1200 x 630) for Home, Walk, Breathe and
 * Ground: the page's own daylight photograph beside its words, in the site's
 * own paper, ink and type. Dev-only; the site itself has no build step.
 *
 *   node scripts/build-share-images.mjs      (needs system Chrome, npm install)
 *
 * If a picture changes, rename it (og-<page>-2.jpg) and update the page's
 * og:image: apps and sites keep old link pictures by address.
 */
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const OUT = join(ROOT, 'assets/share');
const data = (file, type) => `data:${type};base64,${readFileSync(join(ROOT, file)).toString('base64')}`;
const font = (file) => data(`assets/fonts/${file}`, 'font/woff2');

const CARDS = [
  { name: 'home', photo: 'assets/motion/plate-coast-clean.jpg', at: '50% 34%', title: 'A quiet<br>place to<br><em>ride out an urge.</em>', line: 'For iPhone and Apple Watch' },
  { name: 'walk', photo: 'assets/motion/book/path.jpg', at: '50% 48%', title: 'Walk<br><em>it out.</em>', line: 'A free walk timer: 5, 10 or 15 minutes' },
  { name: 'breathe', photo: 'assets/motion/book/inlet.jpg', at: '50% 52%', title: 'Breathe<br><em>for a minute.</em>', line: 'A free one-minute breathing exercise' },
  { name: 'ground', photo: 'assets/motion/book/shore.jpg', at: '50% 72%', title: 'Ground<br><em>yourself.</em>', line: 'The free 5-4-3-2-1 grounding exercise' },
];

const html = (c) => `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:C;font-weight:400;font-style:normal;src:url(${font('cormorant-garamond-latin-500-normal.woff2')})}
@font-face{font-family:C;font-weight:400;font-style:italic;src:url(${font('cormorant-garamond-latin-400-italic.woff2')})}
@font-face{font-family:I;src:url(${font('inter-latin-400-normal.woff2')})}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;display:grid;grid-template-columns:680px 520px;background:#f2efe8;color:#181a18}
.words{display:flex;flex-direction:column;justify-content:space-between;padding:56px 48px 60px 64px}
.brand{display:flex;align-items:center;gap:16px;font:400 34px/1 C;letter-spacing:.02em}
.brand img{width:52px;height:52px}
h1{font:400 94px/1.02 C;letter-spacing:-.01em;text-wrap:balance}
p{margin-top:26px;font:400 28px/1.35 I;color:#4b4f4b}
.photo{width:520px;height:630px;object-fit:cover;object-position:${c.at}}
</style><div class="words"><div class="brand"><img src="${data('assets/icon-jv2.svg', 'image/svg+xml')}" alt="">Urge Walk</div><div><h1>${c.title}</h1><p>${c.line}</p></div></div><img class="photo" src="${data(c.photo, 'image/jpeg')}" alt="">`;

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const c of CARDS) {
  await page.setContent(html(c), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const over = await page.evaluate(() => {
    const words = document.querySelector('.words');
    return words.scrollWidth > words.clientWidth || words.scrollHeight > 630;
  });
  if (over) throw new Error(`${c.name}: the words don't fit`);
  await page.screenshot({ path: join(OUT, `og-${c.name}.jpg`), type: 'jpeg', quality: 86 });
  console.log(`assets/share/og-${c.name}.jpg`);
}
await browser.close();
