#!/usr/bin/env node
/**
 * scripts/qa/markdown-artefact.mjs — CI Gate (v12 A2)
 *
 * Scans ALL sitemap prerendered HTML pages in dist/, strips <script>, <style>, and HTML tags,
 * and asserts 0 visible raw markdown artefacts (**, __, `, ]().
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const DIST = path.join(ROOT, 'dist');
const SITEMAP = path.join(ROOT, 'public/sitemap.xml');

function resolveDistFile(uPath) {
  const clean = uPath === '/' ? 'index.html' : uPath.replace(/^\/+/, '');
  for (const c of [path.join(DIST, clean), path.join(DIST, `${clean}.html`), path.join(DIST, clean, 'index.html')]) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  return null;
}

function stripHtmlToText(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ');
}

const xml = fs.readFileSync(SITEMAP, 'utf8');
const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1].trim()).pathname);

const leaks = [];
let totalMarkers = 0;

for (const p of paths) {
  const f = resolveDistFile(p);
  if (!f) continue;
  const text = stripHtmlToText(fs.readFileSync(f, 'utf8'));
  const stars = (text.match(/\*\*/g) || []).length;
  const under = (text.match(/(?:^|\s)__[^_\s]+__(?=\s|[.,;:!?]|$)/g) || []).length;
  const ticks = (text.match(/`[^`]+`/g) || []).length;
  const mdLinks = (text.match(/\]\((?:https?:\/\/|\/)/g) || []).length;
  const count = stars + under + ticks + mdLinks;
  if (count > 0) {
    totalMarkers += count;
    leaks.push(`${p}: **=${stars} __=${under} \`=${ticks} ](=${mdLinks}`);
  }
}

if (leaks.length) {
  console.error(`❌ [markdown-artefact] FAIL: ${leaks.length} pages with ${totalMarkers} raw markdown artefacts:`);
  for (const l of leaks.slice(0, 25)) console.error(`  - ${l}`);
  process.exit(1);
}

console.log(`✅ [markdown-artefact] PASS — scanned ${paths.length} pages, 0 raw markdown artefacts (**, __, \`, ]()`);
