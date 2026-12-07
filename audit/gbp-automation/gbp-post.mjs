#!/usr/bin/env node
// gbp-post.mjs - publish the oldest PENDING entry from queue/posts.json to Google Business Profile.
// Usage: node gbp-post.mjs          (dry run / report only)
//        node gbp-post.mjs --apply  (actually publish; marks the entry done:true)
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const DIR = path.dirname(new URL(import.meta.url).pathname);
const QUEUE = path.join(DIR, 'queue', 'posts.json');
const APPLY = process.argv.includes('--apply');
const TOKEN_FILE = process.env.GBP_TOKEN_FILE || path.join(os.homedir(), '.gbp', 'token.json');
const API = 'https://accounts.googleapis.com/v1';

function readToken() {
  try { return JSON.parse(fs.readFileSync(TOKEN_FILE, 'utf8')); } catch (e) { return null; }
}

async function gbp(t, apiPath, method, body) {
  const res = await fetch(API + apiPath, {
    method: method || 'GET',
    headers: { 'Authorization': 'Bearer ' + t.access_token, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  });
  const txt = await res.text();
  if (!res.ok) throw new Error((method || 'GET') + ' ' + apiPath + ' -> ' + res.status + ' ' + txt.slice(0, 240));
  return txt ? JSON.parse(txt) : {};
}

async function main() {
  const queue = JSON.parse(fs.readFileSync(QUEUE, 'utf8'));
  const pending = queue.filter(function (e) { return !e.done; });
  if (!pending.length) { console.log('gbp-post: nothing pending'); return; }
  const entry = pending[0];
  const label = entry.headline || String(entry.summary || '').slice(0, 60);
  const t = readToken();
  if (!t) { console.log('gbp-post: publish dormant (no token at ' + TOKEN_FILE + ') - pending: ' + label); return; }
  if (!APPLY) { console.log('gbp-post: dry-run, would publish: ' + label); return; }
  const body = {
    languageCode: entry.languageCode || 'bn-BD',
    topicType: String(entry.topicType || 'standard').toUpperCase(),
    summary: entry.summary,
    callToAction: entry.callToAction,
    media: entry.media || []
  };
  if (entry.scheduledTime) body.scheduledTime = entry.scheduledTime;
  const out = await gbp(t, '/accounts/' + t.account_id + '/locations/' + t.location_id + '/localPosts', 'POST', body);
  entry.done = true;
  entry.publishedAt = new Date().toISOString();
  entry.gbpResourceName = out.name || null;
  fs.writeFileSync(QUEUE, JSON.stringify(queue, null, 2));
  console.log('gbp-post: published ' + (out.name || '(no name)') + ' - ' + label);
}
main().catch(function (e) { console.error('gbp-post ERROR: ' + e.message); process.exit(1); });
