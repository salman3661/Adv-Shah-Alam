#!/usr/bin/env node
/**
 * scripts/qa/statute-consistency.mjs — CI Gate (v12 A1)
 *
 * Scans ALL sitemap prerendered HTML pages in dist/ and fails if:
 *   1. "Code of Criminal Procedure 1898 (Sections 496, 497, 498, 499)" appears on a page
 *      whose slug does NOT match bail|criminal|arrest|fir|497|498|496|420|gd-
 *   2. "Bail & Surety Requirement" appears on a non-bail/non-criminal page.
 *
 * PASS = 0 mismatches.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const DIST = path.join(ROOT, 'dist');
const SITEMAP = path.join(ROOT, 'public/sitemap.xml');

const BAIL_RE = /(?:bail|criminal|arrest|fir|497|498|496|420|gd-)/i;
const CRPC_STR = 'Code of Criminal Procedure 1898 (Sections 496, 497, 498, 499)';
const BAIL_ROW_STR = 'Bail & Surety Requirement';
const BAIL_ROW_HTML = 'Bail &amp; Surety Requirement';

function resolveDistFile(uPath) {
  const clean = uPath === '/' ? 'index.html' : uPath.replace(/^\/+/, '');
  for (const c of [path.join(DIST, clean), path.join(DIST, `${clean}.html`), path.join(DIST, clean, 'index.html')]) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  return null;
}

const xml = fs.readFileSync(SITEMAP, 'utf8');
const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1].trim()).pathname);

let bailPages = 0;
const mismatches = [];

for (const p of paths) {
  const f = resolveDistFile(p);
  if (!f) continue;
  const html = fs.readFileSync(f, 'utf8');
  const hasCrpc = html.includes(CRPC_STR);
  const hasBailRow = html.includes(BAIL_ROW_STR) || html.includes(BAIL_ROW_HTML);

  if (hasCrpc || hasBailRow) {
    if (BAIL_RE.test(p)) {
      bailPages++;
    } else {
      mismatches.push(`${p} (crpc=${hasCrpc}, bailRow=${hasBailRow})`);
    }
  }
}

if (mismatches.length) {
  console.error(`❌ [statute-consistency] FAIL: ${mismatches.length} non-bail pages show CrPC 496-499 / Bail & Surety Requirement:`);
  for (const m of mismatches.slice(0, 20)) console.error(`  - ${m}`);
  process.exit(1);
}

console.log(`✅ [statute-consistency] PASS — scanned ${paths.length} pages, ${bailPages} bail/criminal pages matched, 0 mismatches`);
