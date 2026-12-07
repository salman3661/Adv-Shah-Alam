#!/usr/bin/env node
// gbp-metrics.mjs - fetch Google Business Profile daily metrics for the last N days.
// Usage: node gbp-metrics.mjs 28
import path from 'node:path';
import os from 'node:os';

const TOKEN_FILE = process.env.GBP_TOKEN_FILE || path.join(os.homedir(), '.gbp', 'token.json');
const API = 'https://accounts.googleapis.com/v1';
const DAYS = parseInt(process.argv[2] || '28', 10);
const METRICS = ['views','clicks','googleSearchQueries','discoverySearchQueries','calls','websiteClicks','directionRequests'];

function readToken() {
  try { return JSON.parse(fs.readFileSync(TOKEN_FILE, 'utf8')); } catch (e) { return null; }
}
function d(d) { return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() }; }
async function main() {
  const t = readToken();
  if (!t) { console.log('gbp-metrics: dormant (no token)'); return; }
  const end = new Date();
  const start = new Date(end.getTime() - DAYS * 86400000);
  const q = '?startDate.year=' + d(start).year + '&startDate.month=' + d(start).month + '&startDate.day=' + d(start).day +
    '&endDate.year=' + d(end).year + '&endDate.month=' + d(end).month + '&endDate.day=' + d(end).day +
    '&dailyMetrics=' + METRICS.join(',') + '&pageSize=250';
  const res = await fetch(API + '/accounts/' + t.account_id + '/locations/' + t.location_id + '/dailyMetrics' + q, {
    headers: { 'Authorization': 'Bearer ' + t.access_token }
  });
  const txt = await res.text();
  if (!res.ok) { console.error('gbp-metrics ERROR ' + res.status + ' ' + txt.slice(0, 240)); process.exit(1); }
  const rows = (JSON.parse(txt).dailyMetrics || []);
  const sum = {};
  for (const row of rows) {
    for (const m of row.metrics || []) { sum[m.metric] = (sum[m.metric] || 0) + (m.value || 0); }
  }
  console.log('gbp-metrics: ' + rows.length + ' day(s), totals: ' + JSON.stringify(sum));
}
main().catch(function (e) { console.error('gbp-metrics ERROR: ' + e.message); process.exit(1); });
