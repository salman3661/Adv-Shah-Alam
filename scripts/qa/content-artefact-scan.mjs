#!/usr/bin/env node
/**
 * scripts/qa/content-artefact-scan.mjs — Rendered-DOM Scanner (v12 PART D)
 *
 * Renders sitemap URLs in headless Chromium (playwright-core), reads document.body.innerText,
 * and enforces:
 *   (a) "Bail & Surety Requirement" only on slug matching bail|criminal|arrest|fir|497|498|496|420|gd-
 *   (b) visible double-asterisk markdown markers count === 0
 *   (c) "Code of Criminal Procedure 1898 (Sections 496, 497, 498, 499)" only on bail/criminal slug
 *
 * Usage:
 *   node scripts/qa/content-artefact-scan.mjs
 *   node scripts/qa/content-artefact-scan.mjs --base https://www.advmdshahalam.me
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const DIST = path.join(ROOT, 'dist');
const SITEMAP = path.join(ROOT, 'public/sitemap.xml');
const BAIL_RE = /(?:bail|criminal|arrest|fir|497|498|496|420|gd-)/i;
const CRPC_STR = 'Code of Criminal Procedure 1898 (Sections 496, 497, 498, 499)';
const BAIL_ROW_STR = 'Bail & Surety Requirement';

const argv = process.argv.slice(2);
const baseIdx = argv.indexOf('--base');
const LIVE_BASE = baseIdx >= 0 && argv[baseIdx + 1] ? argv[baseIdx + 1].replace(/\/$/, '') : null;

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

const xml = fs.readFileSync(SITEMAP, 'utf8');
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1].trim()).pathname);

let server = null;
let base = LIVE_BASE;
if (!base) {
  server = http.createServer((req, res) => {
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

const CONCURRENCY = LIVE_BASE ? 3 : 4;
let cursor = 0;
const failures = [];
let scanned = 0;
let bailMatches = 0;

async function worker() {
  let ctx = await browser.newContext();
  await ctx.route('**/*', (route) => {
    const req = route.request();
    const u = req.url();
    if (!u.startsWith(base)) return route.abort();
    if (['image', 'font', 'media', 'stylesheet'].includes(req.resourceType())) return route.abort();
    return route.continue();
  });
  let page = await ctx.newPage();
  let handled = 0;
  while (true) {
    const idx = cursor++;
    if (idx >= urls.length) break;
    const p = urls[idx];
    if (handled > 0 && handled % 80 === 0) {
      await page.close().catch(() => {});
      await ctx.close().catch(() => {});
      ctx = await browser.newContext();
      await ctx.route('**/*', (route) => {
        const req = route.request();
        const u = req.url();
        if (!u.startsWith(base)) return route.abort();
        if (['image', 'font', 'media', 'stylesheet'].includes(req.resourceType())) return route.abort();
        return route.continue();
      });
      page = await ctx.newPage();
    }
    handled++;
    try {
      await page.goto(base + p, { waitUntil: 'domcontentloaded', timeout: 12000 });
      await page.waitForSelector('h1', { timeout: 3000 }).catch(() => {});
      const info = await page.evaluate(
        ({ crpcStr, bailRowStr }) => {
          const text = document.body?.innerText || '';
          return {
            hasBailRow: text.includes(bailRowStr),
            hasCrpc: text.includes(crpcStr),
            stars: (text.match(/\*\*/g) || []).length,
          };
        },
        { crpcStr: CRPC_STR, bailRowStr: BAIL_ROW_STR }
      );
      scanned++;
      if (scanned % 200 === 0) console.log(`  ... scanned ${scanned}/${urls.length}`);
      const isBail = BAIL_RE.test(p);
      if (info.hasBailRow && !isBail) failures.push(`(a) ${p}: Bail & Surety Requirement on non-bail page`);
      if (info.stars > 0) failures.push(`(b) ${p}: ${info.stars} visible ** markers`);
      if (info.hasCrpc && !isBail) failures.push(`(c) ${p}: CrPC 496-499 on non-bail page`);
      if ((info.hasBailRow || info.hasCrpc) && isBail) bailMatches++;
    } catch (err) {
      failures.push(`ERR ${p}: ${err.message}`);
      await page.close().catch(() => {});
      page = await ctx.newPage();
    }
  }
  await page.close().catch(() => {});
  await ctx.close().catch(() => {});
}

await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
await browser.close();
if (server) server.close();

if (failures.length) {
  console.error(`❌ [content-artefact-scan] FAIL (${failures.length} issues across ${scanned}/${urls.length} URLs):`);
  for (const f of failures.slice(0, 25)) console.error(`  - ${f}`);
  process.exit(1);
}

console.log(
  `✅ [content-artefact-scan] PASS — ${scanned}/${urls.length} rendered DOM URLs scanned: 0 bail-box mismatches (${bailMatches} valid bail/criminal pages), 0 visible ** markers`
);
