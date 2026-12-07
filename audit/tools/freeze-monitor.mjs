import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const BASE = 'https://www.advmdshahalam.me';
const ROOT = '/workspace/output/advmdshahalam-audit';
const TOOLS = ROOT + '/tools';
const SNAP = TOOLS + '/snapshots';
const UA = 'Mozilla/5.0 (compatible; SiteHealthBot/1.0)';
const QUIET = process.argv.includes('--quiet');
const TODAY = new Date().toISOString().slice(0, 10);
const FREEZE_START = '2026-11-21';
const FREEZE_DAY = Math.max(1, Math.round((Date.parse(TODAY + 'T00:00:00Z') - Date.parse(FREEZE_START + 'T00:00:00Z')) / 86400000) + 1);
const KNOWN_PARITY_FAIL = ['/', '/en', '/bn/blog', '/advocate-md-shah-alam'];
const PAGES = ['/', '/en', '/blog', '/bn/blog', '/blog/topic/bail-law', '/bn/blog/topic/bail-law', '/contact', '/bn/contact', '/services/bail-lawyer', '/services/tax-lawyer', '/bn/services/divorce-lawyer', '/advocate-md-shah-alam'];
const DESKTOP_PAGES = ['/', '/blog', '/contact', '/en'];
const CLS_FAIL = 0.20;
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
function log(...a) { if (!QUIET) console.error(...a); }
function jread(p, d) { try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch (e) { return d; } }
async function req(url, opts) { opts = opts || {}; let last;
  const h = Object.assign({ 'user-agent': UA }, opts.headers || {});
  for (let i = 0; i < 3; i++) { try {
    const r = await fetch(url, Object.assign({}, opts, { headers: h }));
    if (r.status >= 500 && i < 2) { last = new Error('http ' + r.status); await sleep(1200); continue; }
    return r;
  } catch (e) { last = e; await sleep(1200); } }
  throw last || new Error('request failed ' + url);
}
async function pool(items, limit, fn) { const out = new Array(items.length); let idx = 0;
  const workers = Array.from({ length: Math.max(1, Math.min(limit, items.length)) }, async () => {
    while (true) { const i = idx++; if (i >= items.length) return;
      try { out[i] = await fn(items[i], i); } catch (e) { out[i] = { error: String((e && e.message) || e).slice(0, 140) }; } } });
  await Promise.all(workers); return out; }
function norm(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
function dec(s) { return String(s || '').replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (m, g) => { const l = g.toLowerCase();
  if (l === 'amp') return '&'; if (l === 'lt') return '<'; if (l === 'gt') return '>';
  if (l === 'quot') return String.fromCharCode(34); if (l === 'apos') return String.fromCharCode(39);
  if (l === 'nbsp') return ' '; if (l === 'middot') return String.fromCharCode(183);
  if (l === 'ndash') return String.fromCharCode(8211); if (l === 'mdash') return String.fromCharCode(8212);
  if (l === 'lsquo') return String.fromCharCode(8216); if (l === 'rsquo') return String.fromCharCode(8217);
  if (l === 'hellip') return String.fromCharCode(8230);
  if (l.charAt(0) === '#') { const n = l.charAt(1) === 'x' ? parseInt(l.slice(2), 16) : parseInt(l.slice(1), 10); return isFinite(n) ? String.fromCodePoint(n) : m; }
  return m; }); }

// ---------- stage 1: sitemap ----------
async function stageSitemap() {
  const r = await req(BASE + '/sitemap.xml'); const xml = await r.text();
  if (!xml || xml.length < 500) throw new Error('sitemap empty/short: ' + xml.length);
  const entries = []; const re = /<url>([\s\S]*?)<\/url>/g; let m;
  while ((m = re.exec(xml))) {
    const loc = (m[1].match(/<loc>([^<]+)<\/loc>/) || [])[1];
    const lm = (m[1].match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1];
    if (loc) entries.push({ url: loc.trim(), lastmod: lm ? lm.trim() : null }); }
  const res = await pool(entries, 12, async (e) => {
    let resp = await req(e.url, { method: 'HEAD', redirect: 'manual' });
    if (resp.status === 405 || resp.status === 501) resp = await req(e.url, { method: 'GET', redirect: 'manual' });
    const lm = resp.headers.get('last-modified'); const etag = resp.headers.get('etag'); const cl = resp.headers.get('content-length');
    return { url: e.url, path: new URL(e.url).pathname, status: resp.status, lastModified: lm, etag, contentLength: cl, lastmod: e.lastmod,
      sig: (lm || '') + '|' + (etag || '') + '|' + (cl || '') }; });
  const failed = res.filter(x => x && x.error); const ok = res.filter(x => x && x.status === 200);
  const non200 = res.filter(x => x && x.status !== 200).map(x => ({ path: x.path, status: x.status, error: x.error || null }));
  const hist = {}; for (const e of entries) { const k = e.lastmod || 'none'; hist[k] = (hist[k] || 0) + 1; }
  const lms = res.filter(x => x && x.lastModified).map(x => x.lastModified).sort();
  return { total: entries.length, ok: ok.length, non200, failed, entries, res, lastmodHist: hist, lmMin: lms[0] || null, lmMax: lms[lms.length - 1] || null };
}

// ---------- stage 2: redirects (48 = 4 groups x 12) ----------
async function stageRedirects(sm) {
  const paths = sm.entries.map(e => new URL(e.url).pathname);
  const enBlogs = paths.filter(p => p.startsWith('/blog/') && p.split('/').length === 3 && !p.includes('/topic/'));
  const bnBlogs = paths.filter(p => p.startsWith('/bn/blog/') && p.split('/').length === 4);
  const pathSet = new Set(paths);
  const enSlugs = enBlogs.map(p => p.split('/')[2]).slice(0, 12);
  const bnSlugs = bnBlogs.map(p => p.split('/')[2]).slice(0, 12);
  const groups = [
    { name: 'posts-prefix', pool: enSlugs, make: s => '/posts/' + s, expect: s => '/blog/' + s },
    { name: 'bn-posts-prefix', pool: bnSlugs, make: s => '/bn/posts/' + s, expect: s => '/bn/blog/' + s },
    { name: 'en-blog-prefix', pool: enSlugs, make: s => '/en/blog/' + s, expect: s => '/blog/' + s },
    { name: 'html-suffix', pool: enSlugs, make: s => '/blog/' + s + '.html', expect: s => '/blog/' + s }
  ];
  const tasks = []; for (const g of groups) for (const s of g.pool) tasks.push({ g, s });
  const res = await pool(tasks, 10, async (t) => {
    const from = t.g.make(t.s); const r = await req(BASE + from, { method: 'HEAD', redirect: 'manual' });
    const rawLoc = r.headers.get('location') || '';
    let loc = rawLoc; try { loc = new URL(rawLoc, BASE).pathname; } catch (e) {}
    const redirectOk = r.status >= 300 && r.status < 400 && loc === t.g.expect(t.s);
    const exp = t.g.expect(t.s);
    let targetOk = false; let targetPublished = pathSet.has(exp);
    if (redirectOk) { if (targetPublished) { const tr = await req(BASE + exp, { method: 'HEAD', redirect: 'manual' }); targetOk = tr.status === 200; } else { targetOk = true; } }
    return { group: t.g.name, from, status: r.status, loc, redirectOk, targetOk, targetPublished, ok: redirectOk && targetOk }; });
  const byPattern = {}; for (const x of res) { if (!byPattern[x.group]) byPattern[x.group] = { ok: 0, total: 0 }; byPattern[x.group].total++; if (x.ok) byPattern[x.group].ok++; }
  return { ok: res.filter(x => x.ok).length, total: res.length, byPattern, failed: res.filter(x => !x.ok), items: res };
}

// ---------- stage 3+4: parity + CLS (one fresh context per page) ----------
const CLS_INIT = () => {
  window.__cls = 0; window.__shifts = [];
  try { new PerformanceObserver((list) => { for (const e of list.getEntries()) {
    if (!e.hadRecentInput) { window.__cls += e.value; if (window.__shifts.length < 8) {
      const src = (e.sources || []).map(s => { const n = s.node; if (!n) return '?'; const cn = (typeof n.className === 'string' && n.className) ? '.' + n.className.split(' ').filter(Boolean).slice(0,2).join('.') : ''; return n.nodeName + cn; });
      window.__shifts.push({ v: e.value, t: e.startTime, src: src.slice(0,4) }); } } } }).observe({ type: 'layout-shift', buffered: true }); } catch (e) {}
};
async function measurePage(browser, p, viewport, mobile) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: mobile ? 2 : 1, isMobile: !!mobile, hasTouch: !!mobile, userAgent: UA });
  await ctx.addInitScript(CLS_INIT);
  const page = await ctx.newPage(); const out = { path: p, viewport: mobile ? 'mobile' : 'desktop', cls: 0, shifts: [], title: '', h1: [], h1n: 0, error: null };
  try {
    await page.goto(BASE + p, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(2000);
    await page.evaluate(async () => { const step = Math.round(window.innerHeight * 0.8); const max = document.body ? document.body.scrollHeight : 0; for (let y = 0; y < max; y += step) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 250)); } window.scrollTo(0, max); });
    await page.waitForTimeout(1800);
    await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(400);
    const d = await page.evaluate(() => ({ cls: window.__cls, shifts: window.__shifts, title: document.title, h1: [...document.querySelectorAll('h1')].map(h => h.innerText.trim()), h1n: document.querySelectorAll('h1').length }));
    out.cls = Math.round((d.cls || 0) * 10000) / 10000; out.shifts = d.shifts; out.title = d.title; out.h1 = d.h1; out.h1n = d.h1n;
  } catch (e) { out.error = String((e && e.message) || e).slice(0, 140); }
  await ctx.close(); return out;
}
async function stagePages(browser) {
  const ssr = {};
  await pool(PAGES, 8, async (p) => {
    try { const r = await req(BASE + p); const html = await r.text();
      const t = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '';
      const h1 = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => norm(dec(m[1].replace(/<[^>]+>/g, ''))));
      ssr[p] = { title: norm(dec(t)), h1, status: r.status };
    } catch (e) { ssr[p] = { error: String(e.message).slice(0,100) }; } });
  const mobile = []; for (const p of PAGES) { const m = await measurePage(browser, p, { width: 390, height: 844 }, true); mobile.push(m); }
  const desktop = []; for (const p of DESKTOP_PAGES) { const m = await measurePage(browser, p, { width: 1440, height: 900 }, false); desktop.push(m); }
  const all = mobile.concat(desktop);
  const parity = [];
  for (const m of mobile) { const s = ssr[m.path] || {};
    const reasons = [];
    if (!s.title) reasons.push('ssr-title-missing'); else if (norm(s.title) !== norm(m.title)) reasons.push('title-overridden-client-side');
    if (m.h1n !== 1) reasons.push('h1-count-' + m.h1n);
    else if (s.h1 && s.h1[0] && norm(s.h1[0]) !== norm(m.h1[0])) reasons.push('h1-text-differs');
    parity.push({ path: m.path, ok: reasons.length === 0, reasons, ssrTitle: s.title || null, liveTitle: m.title || null }); }
  const cls = all.map(c => ({ path: c.path, viewport: c.viewport, cls: c.cls, shifts: c.shifts, error: c.error }));
  return { parity, cls };
}

// ---------- stage 5: SERP ----------
function stageSerp() {
  const cur = jread(TOOLS + '/serp-results.json', null);
  const prevDir = TOOLS + '/serp-prev'; let prev = null, prevFile = null;
  if (fs.existsSync(prevDir)) { const files = fs.readdirSync(prevDir).filter(f => f.endsWith('.json')).sort();
    if (files.length) { prevFile = files[files.length - 1]; prev = jread(prevDir + '/' + prevFile, null); } }
  const results = (cur && cur.results) || []; const of = results.length || 15;
  const ranked = results.filter(r => typeof r.position === 'number').length;
  const prevMap = {}; for (const r of ((prev && prev.results) || [])) prevMap[r.q] = r.position;
  const movement = [];
  for (const r of results) { const from = (r.q in prevMap) ? prevMap[r.q] : null; const to = typeof r.position === 'number' ? r.position : null;
    const fv = (typeof from === 'number') ? from : 11; const tv = (typeof to === 'number') ? to : 11;
    const delta = tv - fv; if (Math.abs(delta) > 0) movement.push({ q: r.q, from, to, delta }); }
  const prevRanked = ((prev && prev.results) || []).filter(r => typeof r.position === 'number').length;
  return { ranked, of, movement, prevRanked, prevFile, curTs: (cur && cur.ts) || null, results };
}

// ---------- stage 6: freeze baseline + snapshot ----------
function stageFreeze(sm) {
  const sigs = {}; for (const x of sm.res) if (x && x.url) sigs[x.url] = x.sig;
  const basePath = TOOLS + '/freeze-baseline.json'; const base = jread(basePath, null);
  if (!base || !base.sigs) { fs.writeFileSync(basePath, JSON.stringify({ seededOn: TODAY, note: 'content signature (last-modified|etag|content-length) per sitemap URL', sigs }));
    return { status: 'seeded', changed: 0, changedPaths: [], seededOn: TODAY }; }
  const changedPaths = [];
  for (const u of Object.keys(sigs)) { if (base.sigs[u] !== sigs[u]) changedPaths.push(u); }
  const added = Object.keys(sigs).filter(u => !(u in base.sigs));
  return { status: 'compared', changed: changedPaths.length, changedPaths: changedPaths.slice(0, 20), added: added.length, baselineSeededOn: base.seededOn };
}
function latestSnapshot() {
  if (!fs.existsSync(SNAP)) return null; const files = fs.readdirSync(SNAP).filter(f => f.endsWith('.json')).sort();
  if (!files.length) return null; return { file: files[files.length - 1], data: jread(SNAP + '/' + files[files.length - 1], null) };
}

// ---------- main ----------
const t0 = Date.now(); const errors = {}; const warns = [];
let sm = null, redirects = null, pages = null, serp = null, freeze = null;
try { sm = await stageSitemap(); } catch (e) { errors.sitemap = String(e.message); }
if (sm) { try { redirects = await stageRedirects(sm); } catch (e) { errors.redirects = String(e.message); }
  try { freeze = stageFreeze(sm); } catch (e) { errors.freeze = String(e.message); } }
if (sm) {
  try { const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] });
    pages = await stagePages(browser); await browser.close();
  } catch (e) { errors.cls = String(e.message).slice(0, 200); } }
try { serp = stageSerp(); } catch (e) { errors.serp = String(e.message); }

const prevSnap = latestSnapshot();
let redeployed = 0;
if (sm && prevSnap && prevSnap.data && prevSnap.data.sigs) { const ps = prevSnap.data.sigs;
  for (const x of sm.res) if (x && x.url && ps[x.url] && ps[x.url] !== x.sig) redeployed++; }
let newCount = 0;
if (sm && prevSnap && prevSnap.data && prevSnap.data.urls) { const pu = new Set(prevSnap.data.urls.map(u => u.url));
  newCount = sm.entries.filter(e => !pu.has(e.url)).length; }

const clsList = (pages && pages.cls) || [];
const worst = clsList.filter(c => typeof c.cls === 'number').sort((a, b) => b.cls - a.cls)[0] || { path: 'n/a', viewport: 'n/a', cls: 0 };
const parityList = (pages && pages.parity) || [];
const parityOk = parityList.filter(p => p.ok).length;
const parityNewFails = parityList.filter(p => !p.ok && !KNOWN_PARITY_FAIL.includes(p.path)).map(p => p.path);
const knownFails = parityList.filter(p => !p.ok && KNOWN_PARITY_FAIL.includes(p.path)).map(p => p.path);
const fails = [];
if (sm && sm.non200.length) fails.push('sitemap');
if (redirects && redirects.ok < redirects.total) fails.push('redirects');
if (parityNewFails.length) fails.push('parity');
if (worst.cls > CLS_FAIL) fails.push('cls');
if (serp && serp.prevRanked && serp.ranked < serp.prevRanked) fails.push('serp');
if (freeze && freeze.status === 'compared' && freeze.changed > 0) fails.push('freeze');
if (errors.sitemap) fails.push('sitemap');
const mark = fails.length ? '\u274c' : '\u2705';
const line = mark + ' ' + TODAY + ' freeze day ' + FREEZE_DAY + ' \u00b7 sitemap ' + (sm ? sm.ok + '/' + sm.total : '0/0') + ' (new ' + newCount + ', redeployed since last run ' + redeployed + ') \u00b7 redirects ' + (redirects ? redirects.ok + '/' + redirects.total : '0/0') + ' \u00b7 parity ' + parityOk + '/' + parityList.length + ' \u00b7 max CLS ' + worst.cls + ' (' + worst.path + ' ' + worst.viewport + ') \u00b7 SERP ' + (serp ? serp.ranked + '/' + serp.of : '0/15') + (fails.length ? ' \u00b7 FAIL: ' + fails.join(', ') : '');

const run = { runNumber: 1, ts: new Date().toISOString(), durationSec: Math.round((Date.now() - t0) / 1000), errors, warns,
  sitemap: sm ? { total: sm.total, ok: sm.ok, non200: sm.non200, fetchFailed: sm.failed.length, lastmodHist: sm.lastmodHist, lmMin: sm.lmMin, lmMax: sm.lmMax } : null,
  redirects: redirects ? { ok: redirects.ok, total: redirects.total, byPattern: redirects.byPattern, failed: redirects.failed.map(f => ({ from: f.from, status: f.status, loc: f.loc })) } : null,
  parity: { ok: parityOk, total: parityList.length, failed: parityList.filter(p => !p.ok).map(p => ({ path: p.path, reasons: p.reasons })), knownExpected: knownFails, newFailures: parityNewFails },
  cls: clsList, maxCls: worst.cls,
  serpCompare: serp ? { ranked: serp.ranked, of: serp.of, prevRanked: serp.prevRanked, prevFile: serp.prevFile, movement: serp.movement, ts: serp.curTs } : null,
  freeze: freeze, newCount, redeployedSinceLastRun: redeployed };
try { fs.appendFileSync(TOOLS + '/monitor-history.jsonl', JSON.stringify(run) + '\n'); } catch (e) {}
try { fs.mkdirSync(SNAP, { recursive: true });
  const sigs = {}; const urls = []; if (sm) for (const x of sm.res) if (x && x.url) { sigs[x.url] = x.sig; urls.push({ url: x.url, path: x.path, status: x.status, lastModified: x.lastModified, etag: x.etag, contentLength: x.contentLength, lastmod: x.lastmod }); }
  fs.writeFileSync(SNAP + '/post-' + TODAY + '.json', JSON.stringify({ date: TODAY, ts: new Date().toISOString(), total: sm ? sm.total : 0, urls, sigs }));
} catch (e) {}
console.log(line);
