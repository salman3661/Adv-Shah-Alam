#!/usr/bin/env node
/**
 * scripts/qa/ad-inventory.mjs — 18th CI Gate: AdSense Inventory & Slot Verification (v14)
 *
 * Asserts in headless Chromium rendered DOM per page type:
 *   - home >= 3
 *   - service >= 4
 *   - blog >= 2
 *   - EN post >= 4
 *   - BN post >= 2
 *   - local >= 2 (exactly 2 manual ad slots on all 16 local landing pages)
 *   - every rendered <ins class="adsbygoogle"> has a non-empty data-ad-slot
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const DIST = path.join(ROOT, 'dist');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

function resolveDistFile(uPath) {
  const clean = uPath === '/' ? 'index.html' : uPath.replace(/^\/+/, '');
  for (const c of [path.join(DIST, clean), path.join(DIST, `${clean}.html`), path.join(DIST, clean, 'index.html')]) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  return null;
}

const server = http.createServer((req, res) => {
  const clean = decodeURIComponent((req.url || '/').split('?')[0]);
  const f = resolveDistFile(clean);
  if (!f) {
    res.writeHead(404);
    res.end('404');
    return;
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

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

const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 } });
await ctx.route('**/*', (route) => {
  const u = route.request().url();
  if (!u.startsWith(base) && !u.startsWith('data:') && !u.startsWith('blob:')) return route.abort();
  return route.continue();
});

const CHECKS = [
  { path: '/', type: 'home', min: 3 },
  { path: '/en', type: 'home', min: 3 },
  { path: '/blog', type: 'blog', min: 2 },
  { path: '/bn/blog', type: 'blog', min: 2 },
  { path: '/services/criminal-lawyer', type: 'service', min: 4 },
  { path: '/bn/services/criminal-lawyer', type: 'service', min: 4 },
  { path: '/services/divorce-lawyer', type: 'service', min: 4 },
  { path: '/services/nrb-property-registration', type: 'service', min: 4 },
  { path: '/services/property-lawyer-dhaka', type: 'service', min: 4, exact: 4 },
  { path: '/services/mutation-lawyer', type: 'service', min: 4, exact: 4 },
  { path: '/services/divorce-lawyer-dhaka', type: 'service', min: 4, exact: 4 },
  { path: '/services/dlrms-land-record', type: 'service', min: 4, exact: 4 },
  { path: '/services/bail-bond-surety', type: 'service', min: 4, exact: 4 },
  { path: '/services/succession-certificate', type: 'service', min: 4, exact: 4 },
  { path: '/services/settlement-certificate', type: 'service', min: 4, exact: 4 },
  { path: '/services/police-verification', type: 'service', min: 4, exact: 4 },
  { path: '/blog/anticipatory-bail-bangladesh', type: 'en-post', min: 4 },
  { path: '/bn/blog/agrim-jamin-abedon-niyom-bangladesh', type: 'bn-post', min: 3 },
  { path: '/uttara-lawyer', type: 'local', min: 2, exact: 2 },
  { path: '/bn/uttara-lawyer', type: 'local', min: 2, exact: 2 },
  { path: '/gulshan-lawyer', type: 'local', min: 2, exact: 2 },
  { path: '/bn/gulshan-lawyer', type: 'local', min: 2, exact: 2 },
  { path: '/banani-lawyer', type: 'local', min: 2, exact: 2 },
  { path: '/bn/banani-lawyer', type: 'local', min: 2, exact: 2 },
  { path: '/bashundhara-ra-lawyer', type: 'local', min: 2, exact: 2 },
  { path: '/bn/bashundhara-ra-lawyer', type: 'local', min: 2, exact: 2 },
  { path: '/turag-lawyer', type: 'local', min: 2, exact: 2 },
  { path: '/bn/turag-lawyer', type: 'local', min: 2, exact: 2 },
  { path: '/dakshinkhan-lawyer', type: 'local', min: 2, exact: 2 },
  { path: '/bn/dakshinkhan-lawyer', type: 'local', min: 2, exact: 2 },
  { path: '/airport-lawyer', type: 'local', min: 2, exact: 2 },
  { path: '/bn/airport-lawyer', type: 'local', min: 2, exact: 2 },
  { path: '/mirpur-lawyer', type: 'local', min: 2, exact: 2 },
  { path: '/bn/mirpur-lawyer', type: 'local', min: 2, exact: 2 },
];

const errors = [];
const page = await ctx.newPage();

for (const c of CHECKS) {
  await page.goto(`${base}${c.path}`, { waitUntil: 'load', timeout: 20000 });
  await page.waitForSelector('h1', { timeout: 8000 });
  if (c.type === 'home') {
    await page.evaluate(() => window.scrollTo(0, 800));
    await page.waitForFunction(() => document.querySelectorAll('ins.adsbygoogle').length >= 3, null, { timeout: 8000 }).catch(() => {});
  }
  await page.waitForTimeout(150);

  const info = await page.evaluate(() => {
    const wrappers = Array.from(document.querySelectorAll('.adsense-wrapper.ad-slot-reserved'));
    const insList = Array.from(document.querySelectorAll('ins.adsbygoogle'));
    const slots = insList.map((el) => (el.getAttribute('data-ad-slot') || '').trim());
    const emptySlots = slots.filter((s) => !s).length;
    return { wrappers: wrappers.length, insCount: insList.length, slots, emptySlots };
  });

  if (info.insCount < c.min) {
    errors.push(`${c.path} (${c.type}): rendered ad count ${info.insCount} < min ${c.min}`);
  }
  if (c.exact !== undefined && info.insCount !== c.exact) {
    errors.push(`${c.path} (${c.type}): rendered ad count ${info.insCount} !== exact ${c.exact}`);
  }
  if (info.emptySlots > 0) {
    errors.push(`${c.path} (${c.type}): ${info.emptySlots} ad element(s) have empty data-ad-slot`);
  }
  if (c.type === 'local' && info.wrappers !== 2) {
    errors.push(`${c.path} (${c.type}): expected 2 .adsense-wrapper.ad-slot-reserved wrappers, found ${info.wrappers}`);
  }
}

await browser.close();
server.close();

console.log(`[ad-inventory] checked ${CHECKS.length} routes across home, blog, service, en-post, bn-post, and all 16 local pages`);
if (errors.length) {
  for (const e of errors) console.error(`  FAIL: ${e}`);
  process.exit(1);
}
console.log('[ad-inventory] PASS — all page types meet ad slot & non-empty data-ad-slot requirements');
