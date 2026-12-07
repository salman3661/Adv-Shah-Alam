#!/usr/bin/env node
// gbp-reviews.mjs - list unanswered Google reviews, and reply to them.
// Usage: node gbp-reviews.mjs           (list only)
//        node gbp-reviews.mjs --apply   (reply with the template below)
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const DIR = path.dirname(new URL(import.meta.url).pathname);
const APPLY = process.argv.includes('--apply');
const TOKEN_FILE = process.env.GBP_TOKEN_FILE || path.join(os.homedir(), '.gbp', 'token.json');
const API = 'https://accounts.googleapis.com/v1';
const REPLY = 'ধন্যবাদ আপনার মূল্যবান মতামতের জন্য। আপনার সহযোগিতা আমাদের উন্নতির কাজে সহায়ক হয়েছে। যেকোনো আইনি সহায়তার প্রয়োজনে আমাদের সাথে যোগাযোগ করতে পারেন।';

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
  const t = readToken();
  if (!t) { console.log('gbp-reviews: dormant (no token) - nothing to list or reply'); return; }
  const base = '/accounts/' + t.account_id + '/locations/' + t.location_id + '/reviews?pageSize=50';
  const list = await gbp(t, base, 'GET');
  const reviews = list.reviews || [];
  const unanswered = reviews.filter(function (r) { return !r.review || !r.review.comment; });
  console.log('gbp-reviews: ' + reviews.length + ' review(s), ' + unanswered.length + ' without a reply');
  if (!APPLY) { reviews.forEach(function (r) { console.log('  - ' + (r.starRating || '?') + ' star: ' + String((r.review && r.review.comment) || '').slice(0, 110)); }); return; }
  for (const r of unanswered) {
    await gbp(t, '/accounts/' + t.account_id + '/locations/' + t.location_id + '/reviews/' + r.name + '/reply', 'POST', { comment: REPLY });
    console.log('  replied to ' + r.name);
  }
}
main().catch(function (e) { console.error('gbp-reviews ERROR: ' + e.message); process.exit(1); });
