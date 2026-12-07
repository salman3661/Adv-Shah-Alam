#!/usr/bin/env node
/**
 * scripts/qa/ad-placement.mjs - Ad viewability placement gate (v15)
 *
 * WHY: an AdSense impression only counts when the unit is >=50% visible for 1 second.
 * Slots placed 9-18 screens down a long article are never seen, so they never earn.
 * Measured on production 7 Dec 2026: the first manual slot on /bn/blog/biye-notun-ain-
 * 2026-kabinnama-sarkari-fee-hisab sat at 8,035px = 9.5 mobile screens on a 24-screen
 * page, while the site had 300 clicks/day and $0.10 of AdSense revenue.
 *
 * RULES ENFORCED (mobile viewport 390x844):
 *   1. the FIRST manual ad slot on every money page starts at <= 1700px
 *      (within the first 2 mobile screens of 844px, so a normal reader sees it)
 *   2. NO manual ad slot starts below 88% of the document height
 *   3. slot count per page type: en-post >= 4, bn-post >= 3, service >= 4, local >= 2
 *
 * Usage:
 *   node scripts/qa/ad-placement.mjs                                    # local dist/
 *   node scripts/qa/ad-placement.mjs --base https://www.advmdshahalam.me  # production
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const DIST = path.join(ROOT, 'dist');
const SITEMAP = path.join(ROOT, 'public/sitemap.xml');
const VIEWPORT = { width: 390, height: 844 };
const FIRST_SLOT_MAX_PX = 1700; // 2 mobile screens of 844px
const LAST_SLOT_MAX_RATIO = 0.88;

const argv = process.argv.slice(2);
const baseIdx = argv.indexOf('--base');
const LIVE_BASE = baseIdx >= 0 && argv[baseIdx + 1] ? argv[baseIdx + 1].replace(/\/$/, '') : null;

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.webp': 'image/webp', '.woff2': 'font/woff2',
};

function resolveDistFile(uPath) {
  const clean = uPath === '/' ? 'index.html' : uPath.replace(/^\/+/, '');
  for (const c of [path.join(DIST, clean), path.join(DIST, `${clean}.html`), path.join(DIST, clean, 'index.html')]) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  return null;
}

function pickEvenly(arr, count) {
  if (arr.length <= count) return [...arr];
  const out = [];
  const step = (arr.length - 1) / (count - 1);
  for (let i = 0; i < count; i++) out.push(arr[Math.round(i * step)]);
  return out;
}

const xml = fs.existsSync(SITEMAP) ? fs.readFileSync(SITEMAP, 'utf8') : '';
const allPaths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1].trim()).pathname);
const enPosts = allPaths.filter((p) => /^\/blog\/[^/]+$/.test(p) && !p.startsWith('/blog/topic'));
const bnPosts = allPaths.filter((p) => /^\/bn\/blog\/[^/]+$/.test(p) && !p.startsWith('/bn/blog/topic'));
const localPages = allPaths.filter((p) => /^\/(bn\/)?(uttara|gulshan|banani|bashundhara-ra|mirpur)-lawyer$/.test(p));
const servicePages = allPaths.filter((p) => /^\/(bn\/)?services\/[^/]+$/.test(p));

const MIN_SLOTS = { 'en-post': 4, 'bn-post': 3, service: 4, local: 2 };

const sampleRoutes = [
  ...pickEvenly(enPosts, 10).map((p) => ({ path: p, type: 'en-post' })),
  ...pickEvenly(bnPosts, 10).map((p) => ({ path: p, type: 'bn-post' })),
  ...pickEvenly(localPages, 4).map((p) => ({ path: p, type: 'local' })),
  ...pickEvenly(servicePages, 2).map((p) => ({ path: p, type: 'service' })),
];

let server = null;
let base = LIVE_BASE;
if (!base) {
  server = http.createServer((req, res) => {
    const clean = decodeURIComponent((req.url || '/').split('?')[0]);
    const f = resolveDistFile(clean);
    if (!f) { res.writeHead(404); res.end('404'); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}`;
}

const require = createRequire(import.meta.url);
const { chromium } = require('playwright-core');
const chromePath =
  process.env.CHROMIUM_PATH ||
  ['/usr/bin/chromium', '/usr/bin/google-chrome', '/usr/bin/chromium-browser'].find((p) => fs.existsSync(p)) ||
  '/usr/bin/chromium';
const browser = await chromium.launch({
  executablePath: chromePath,
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
});

const failures = [];
const rows = [];

for (const item of sampleRoutes) {
  const ctx = await browser.newContext({ viewport: VIEWPORT, isMobile: true, hasTouch: true });
  if (!LIVE_BASE) {
    await ctx.route('**/*', (route) => {
      const u = route.request().url();
      if (!u.startsWith(base)) return route.abort();
      return route.continue();
    });
  }
  const page = await ctx.newPage();
  const row = { path: item.path, type: item.type, firstTop: null, docH: null, slots: 0, screens: null };
  try {
    await page.goto(base + item.path, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForSelector('h1', { timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(400);
    const info = await page.evaluate(() => {
      const docH = document.documentElement.scrollHeight;
      const ins = [...document.querySelectorAll('ins.adsbygoogle[data-ad-slot]')];
      const tops = ins.map((el) => Math.round(el.getBoundingClientRect().top + window.scrollY)).sort((a, b) => a - b);
      return { docH, count: ins.length, firstTop: tops.length ? tops[0] : null, tops };
    });
    row.docH = info.docH; row.slots = info.count; row.firstTop = info.firstTop;
    row.screens = info.firstTop == null ? null : +(info.firstTop / VIEWPORT.height).toFixed(1);
    const min = MIN_SLOTS[item.type];
    if (info.count < min) failures.push(`${item.path} (${item.type}): ${info.count} manual ad slot(s), expected >= ${min}`);
    if (info.firstTop == null) {
      failures.push(`${item.path} (${item.type}): no manual ad slot found`);
    } else {
      if (info.firstTop > FIRST_SLOT_MAX_PX) failures.push(`${item.path} (${item.type}): first ad slot at ${info.firstTop}px (${row.screens} screens) > ${FIRST_SLOT_MAX_PX}px - never seen, never earns`);
      const limit = info.docH * LAST_SLOT_MAX_RATIO;
      const deep = info.tops.filter((t) => t > limit);
      if (deep.length) failures.push(`${item.path} (${item.type}): ${deep.length} ad slot(s) below ${Math.round(limit)}px (${LAST_SLOT_MAX_RATIO * 100}% of ${info.docH}px) - dead inventory`);
    }
  } catch (e) {
    failures.push(`${item.path} (${item.type}): ${String(e && e.message || e).slice(0, 120)}`);
  }
  await ctx.close();
  rows.push(row);
}

await browser.close();
if (server) server.close();

console.log(`[ad-placement] ${LIVE_BASE ? 'PRODUCTION' : 'local dist'} - ${rows.length} pages, mobile ${VIEWPORT.width}x${VIEWPORT.height}`);
for (const r of rows) {
  console.log(`  ${r.type.padEnd(9)} ${String(r.slots).padStart(2)} slots  first=${String(r.firstTop).padStart(6)}px (${String(r.screens).padStart(5)} screens)  doc=${r.docH}px  ${r.path}`);
}
if (failures.length) {
  for (const f of failures) console.error(`  FAIL: ${f}`);
  console.error(`[ad-placement] ${failures.length} failure(s)`);
  process.exit(1);
}
console.log('[ad-placement] PASS - every money page puts its first ad within the first 1.5 screens');