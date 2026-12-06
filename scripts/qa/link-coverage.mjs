#!/usr/bin/env node
/**
 * scripts/qa/link-coverage.mjs — Part E Internal Linking & Orphan CI Gate (v13)
 *
 * Enforces across all sitemap URLs in dist/:
 *   1. orphan pages === 0 (every sitemap page except "/" has >= 1 inbound internal link).
 *   2. every money page (14 service + 16 local + 14 topic = 44 pages) has inbound >= 3.
 *   3. every topic hub (14) links to its money service page.
 *   4. every service page (14) links to at least 1 local area page.
 *   5. every local page (16) links to >= 3 related service pages.
 *   6. zero self-links (<a href="<same-page>">) on any sitemap page.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const DIST = path.join(ROOT, 'dist');
const SITEMAP = path.join(ROOT, 'public/sitemap.xml');
const topics = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/content/topics.json'), 'utf8'));

const xml = fs.readFileSync(SITEMAP, 'utf8');
const sitemapUrls = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => {
  const p = new URL(m[1].trim()).pathname;
  return p === '/' ? '/' : p.replace(/\/+$/, '');
});
const sitemapSet = new Set(sitemapUrls);

function resolveDistFile(uPath) {
  const clean = uPath === '/' ? 'index.html' : uPath.replace(/^\/+/, '');
  for (const c of [path.join(DIST, clean), path.join(DIST, `${clean}.html`), path.join(DIST, clean, 'index.html')]) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  return null;
}

function extractAnchorHrefs(html) {
  const out = new Set();
  for (const m of html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["']/gi)) {
    const raw = m[1].split('?')[0].split('#')[0].trim();
    if (!raw || raw.startsWith('mailto:') || raw.startsWith('tel:') || raw.startsWith('javascript:')) continue;
    let norm = null;
    if (raw.startsWith('/')) {
      norm = raw === '/' ? '/' : raw.replace(/\/+$/, '');
    } else if (raw.startsWith('https://www.advmdshahalam.me')) {
      const rest = raw.slice('https://www.advmdshahalam.me'.length) || '/';
      norm = rest === '/' ? '/' : rest.replace(/\/+$/, '');
    }
    if (norm) out.add(norm);
  }
  return out;
}

const inbound = Object.fromEntries(sitemapUrls.map((u) => [u, 0]));
const errors = [];
const selfLinks = [];

const SERVICE_PAGES = sitemapUrls.filter((u) => /^\/(?:bn\/)?services\/[^/]+$/.test(u));
const LOCAL_PAGES = sitemapUrls.filter((u) => /^\/(?:bn\/)?(?:uttara|gulshan|banani|bashundhara-ra|turag|dakshinkhan|airport|mirpur)-lawyer$/.test(u));
const TOPIC_PAGES = sitemapUrls.filter((u) => /^\/(?:bn\/)?blog\/topic\/[^/]+$/.test(u));
const MONEY_PAGES = [...SERVICE_PAGES, ...LOCAL_PAGES, ...TOPIC_PAGES];

const localSet = new Set(LOCAL_PAGES);
const serviceSet = new Set(SERVICE_PAGES);

for (const uPath of sitemapUrls) {
  const f = resolveDistFile(uPath);
  if (!f) {
    errors.push(`${uPath}: missing dist file`);
    continue;
  }
  const html = fs.readFileSync(f, 'utf8');
  const hrefs = extractAnchorHrefs(html);

  if (hrefs.has(uPath)) {
    selfLinks.push(uPath);
  }

  for (const target of hrefs) {
    if (target !== uPath && sitemapSet.has(target)) {
      inbound[target]++;
    }
  }

  // Topic hub -> money service page check
  if (TOPIC_PAGES.includes(uPath)) {
    const isBn = uPath.startsWith('/bn/');
    const slug = uPath.split('/').pop();
    const hub = topics.find((t) => t.slug === slug);
    if (hub) {
      const expectedService = isBn ? `/bn/services/${hub.service}` : `/services/${hub.service}`;
      if (!hrefs.has(expectedService)) {
        errors.push(`Topic hub ${uPath} missing contextual link to ${expectedService}`);
      }
    }
  }

  // Service page -> at least 1 local area page check
  if (SERVICE_PAGES.includes(uPath)) {
    const hasLocal = [...hrefs].some((h) => localSet.has(h));
    if (!hasLocal) {
      errors.push(`Service page ${uPath} missing link to a local area page`);
    }
  }

  // Local page -> >= 3 related service pages check
  if (LOCAL_PAGES.includes(uPath)) {
    const svcCount = [...hrefs].filter((h) => serviceSet.has(h)).length;
    if (svcCount < 3) {
      errors.push(`Local page ${uPath} links to only ${svcCount} service pages (min 3)`);
    }
  }
}

// Note: also allow pagination pages (/blog/page/2..N) to count as inbound sources for older blog posts
for (const prefix of ['/blog/page/', '/bn/blog/page/']) {
  for (let p = 2; p <= 40; p++) {
    const f = resolveDistFile(`${prefix}${p}`);
    if (!f) break;
    const html = fs.readFileSync(f, 'utf8');
    const hrefs = extractAnchorHrefs(html);
    for (const target of hrefs) {
      if (sitemapSet.has(target)) inbound[target]++;
    }
  }
}

const orphans = sitemapUrls.filter((u) => u !== '/' && inbound[u] === 0);
const lowMoney = MONEY_PAGES.filter((u) => inbound[u] < 3);

if (orphans.length) errors.push(`Orphan pages (${orphans.length}): ${orphans.slice(0, 10).join(', ')}`);
if (lowMoney.length) errors.push(`Money pages with inbound < 3 (${lowMoney.length}): ${lowMoney.map((u) => `${u}(${inbound[u]})`).join(', ')}`);
if (selfLinks.length) errors.push(`Self-links found on ${selfLinks.length} page(s): ${selfLinks.slice(0, 10).join(', ')}`);

console.log(`[link-coverage] scanned ${sitemapUrls.length} sitemap URLs`);
console.log(`[link-coverage] orphans=${orphans.length} moneyPages=${MONEY_PAGES.length} lowInboundMoney=${lowMoney.length} selfLinks=${selfLinks.length}`);
if (errors.length) {
  for (const e of errors.slice(0, 20)) console.error(`  FAIL: ${e}`);
  process.exit(1);
}
console.log('[link-coverage] PASS');
