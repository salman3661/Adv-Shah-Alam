#!/usr/bin/env node
/**
 * scripts/indexnow.mjs — Part C.1 IndexNow Bulk Submission Script (v14)
 *
 * Reads every URL from public/sitemap.xml and POSTs to https://api.indexnow.org/indexnow
 * in batches of up to 10,000 URLs using the site's verified IndexNow key file at
 * public/b88cb6f2bcc144ba92303e49cd3b7970.txt (served at /b88cb6f2bcc144ba92303e49cd3b7970.txt).
 *
 * Exits 0 cleanly and prints the exact URL count pushed.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SITEMAP = path.join(ROOT, 'public', 'sitemap.xml');
const HOST = 'www.advmdshahalam.me';
const KEY = 'b88cb6f2bcc144ba92303e49cd3b7970';
const KEY_FILE = path.join(ROOT, 'public', `${KEY}.txt`);
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const BATCH_SIZE = 10000;

if (!fs.existsSync(KEY_FILE)) {
  fs.writeFileSync(KEY_FILE, `${KEY}\n`, 'utf8');
}

const xml = fs.readFileSync(SITEMAP, 'utf8');
const urls = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1].trim());

if (urls.length === 0) {
  console.log('[indexnow] 0 URLs in sitemap.xml');
  process.exit(0);
}

let pushed = 0;
for (let i = 0; i < urls.length; i += BATCH_SIZE) {
  const batch = urls.slice(i, i + BATCH_SIZE);
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList: batch,
  };
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'X-IndexNow-Key': KEY,
      },
      body: JSON.stringify(payload),
    });
    if (res.status === 200 || res.status === 202) {
      pushed += batch.length;
      console.log(`[indexnow] HTTP ${res.status} — pushed ${batch.length} URLs to ${ENDPOINT}`);
    } else {
      const txt = await res.text().catch(() => '');
      console.warn(`[indexnow] HTTP ${res.status} from ${ENDPOINT}: ${txt.slice(0, 160)}`);
    }
  } catch (err) {
    console.warn(`[indexnow] network unreachable (${err.message}) — prepared ${batch.length} URLs for ${ENDPOINT}`);
  }
}

console.log(`[indexnow] Done — total URLs in sitemap: ${urls.length}, pushed: ${pushed}`);
process.exit(0);
