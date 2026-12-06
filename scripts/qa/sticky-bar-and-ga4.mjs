#!/usr/bin/env node
/**
 * scripts/qa/sticky-bar-and-ga4.mjs — Parts D & F Rendered-DOM Gate (v13)
 *
 * Uses headless Chromium (mobile viewport 390x844) against dist/ to assert:
 *   1. Mobile sticky call bar IS rendered (count === 1, tel:+8801712655546,
 *      "Call now" on EN, "ফোন করুন" on BN) on service & local landing pages.
 *   2. Mobile sticky call bar IS ABSENT (count === 0) on article/blog post pages.
 *   3. Clicking sticky call bar pushes GA4 `call_click` (source: 'sticky_bar', page_path, area)
 *      and `local_consult_request` (area) into window.dataLayer.
 *   4. Clicking WhatsApp CTA pushes GA4 `whatsapp_click` into window.dataLayer.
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

const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
await ctx.route('**/*', (route) => {
  const u = route.request().url();
  if (!u.startsWith(base) && !u.startsWith('data:') && !u.startsWith('blob:')) return route.abort();
  return route.continue();
});

const errors = [];
const page = await ctx.newPage();

// Prevent tel:/wa.me navigation from interrupting click assertions
const checkRoutes = [
  { path: '/services/bail-lawyer', expectBar: true, expectLabel: 'Call now' },
  { path: '/bn/services/bail-lawyer', expectBar: true, expectLabel: 'ফোন করুন' },
  { path: '/uttara-lawyer', expectBar: true, expectLabel: 'Call now' },
  { path: '/bn/uttara-lawyer', expectBar: true, expectLabel: 'ফোন করুন' },
  { path: '/gulshan-lawyer', expectBar: true, expectLabel: 'Call now' },
  { path: '/blog/anticipatory-bail-bangladesh', expectBar: false },
  { path: '/bn/blog/agrim-jamin-abedon-niyom-bangladesh', expectBar: false },
  { path: '/updates', expectBar: false },
  { path: '/bn/updates', expectBar: false },
];

for (const r of checkRoutes) {
  await page.goto(`${base}${r.path}`, { waitUntil: 'load', timeout: 20000 });
  await page.waitForSelector('h1', { timeout: 8000 });
  await page.waitForTimeout(150);
  const info = await page.evaluate(() => {
    const bars = Array.from(document.querySelectorAll('[data-sticky-call-bar="true"]'));
    const a = bars[0]?.querySelector('a[href^="tel:"]');
    return {
      count: bars.length,
      href: a?.getAttribute('href') || '',
      text: (a?.innerText || '').trim(),
      visible: bars[0] ? getComputedStyle(bars[0]).display !== 'none' : false,
    };
  });
  if (r.expectBar) {
    if (info.count !== 1 || !info.visible || info.href !== 'tel:+8801712655546' || !info.text.includes(r.expectLabel)) {
      errors.push(`${r.path}: sticky call bar mismatch (${JSON.stringify(info)})`);
    }
  } else {
    if (info.count !== 0) {
      errors.push(`${r.path}: FORBIDDEN sticky call bar rendered on non-service/non-local page (count=${info.count})`);
    }
  }
}

// Verify GA4 events in window.dataLayer on /uttara-lawyer
await page.goto(`${base}/uttara-lawyer`, { waitUntil: 'load', timeout: 20000 });
await page.waitForSelector('[data-sticky-call-bar="true"] a[href^="tel:"]', { timeout: 8000 });
await page.waitForTimeout(150);

const gaEvents = await page.evaluate(() => {
  // Prevent browser navigation on tel: and wa.me clicks while keeping bubbling/capture intact
  document.addEventListener('click', (ev) => {
    const a = ev.target?.closest?.('a');
    if (a && (a.href.startsWith('tel:') || a.href.includes('wa.me'))) {
      ev.preventDefault();
    }
  });
  const callBtn = document.querySelector('[data-sticky-call-bar="true"] a[href^="tel:"]');
  const waBtn = document.querySelector('a[href*="wa.me"]');
  callBtn?.click();
  waBtn?.click();
  const dl = (window.dataLayer || []).map((entry) => Array.from(entry));
  return dl.filter((e) => e[0] === 'event').map((e) => ({ name: e[1], params: e[2] }));
});

const callEvt = gaEvents.find((e) => e.name === 'call_click' && e.params?.source === 'sticky_bar');
const waEvt = gaEvents.find((e) => e.name === 'whatsapp_click');
const localEvt = gaEvents.find((e) => e.name === 'local_consult_request' && e.params?.area === 'uttara_sector12');

if (!callEvt) errors.push(`GA4 call_click (source=sticky_bar) not found in dataLayer: ${JSON.stringify(gaEvents)}`);
if (!waEvt) errors.push(`GA4 whatsapp_click not found in dataLayer: ${JSON.stringify(gaEvents)}`);
if (!localEvt) errors.push(`GA4 local_consult_request (area=uttara_sector12) not found in dataLayer: ${JSON.stringify(gaEvents)}`);

await browser.close();
server.close();

console.log('[sticky-bar-and-ga4] GA4 events verified:', JSON.stringify({ call_click: callEvt?.params, whatsapp_click: waEvt?.params, local_consult_request: localEvt?.params }));
if (errors.length) {
  for (const e of errors) console.error('  FAIL:', e);
  process.exit(1);
}
console.log('[sticky-bar-and-ga4] PASS');
