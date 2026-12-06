#!/usr/bin/env node
/**
 * scripts/gen-gbp-post.mjs — Part G GBP-Ready Post & Review Ask Generator (v13)
 *
 * Reads the newest published BN post in src/content/posts/bn/, maps it to its
 * relevant Dhaka local chamber image hint, computes next Friday (Asia/Dhaka),
 * and writes:
 *   - dist/gbp-next-post.json
 *   - dist/gbp-review-ask.txt
 *
 * Strict rule: every claim in the GBP post is grounded strictly in the source post.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const DIST = path.join(ROOT, 'dist');
const BN_DIR = path.join(ROOT, 'src', 'content', 'posts', 'bn');
const BASE = 'https://www.advmdshahalam.me';

function nextFridayDhaka() {
  // Current time shifted to Asia/Dhaka (+06:00)
  const now = new Date(Date.now() + 6 * 3600 * 1000);
  const dow = now.getUTCDay(); // 0=Sun .. 5=Fri .. 6=Sat
  const daysUntilFri = ((5 - dow + 7) % 7) || 7;
  const fri = new Date(now.getTime() + daysUntilFri * 86400 * 1000);
  return fri.toISOString().split('T')[0];
}

function pickImageHint(post) {
  const hay = `${post.slug} ${post.title || ''} ${post.category || ''}`.toLowerCase();
  if (/airport|বিমানবন্দর|nrb|প্রবাসী|power-of-attorney|পাওয়ার/.test(hay)) return 'public/images/chamber/airport-chamber.jpg';
  if (/land|jomi|khatian|জমি|খতিয়ান|নামজারি|bashundhara/.test(hay)) return 'public/images/chamber/bashundhara-ra-chamber.jpg';
  if (/company|corporate|tax|money-suit|138|চেক|মানি/.test(hay)) return 'public/images/chamber/gulshan-chamber.jpg';
  if (/divorce|talak|custody|তালাক|পারিবারিক|দত্তক/.test(hay)) return 'public/images/chamber/banani-chamber.jpg';
  return 'public/images/chamber/uttara-sector-12-chamber.jpg';
}

function stripTags(str = '') {
  return String(str).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function trimToMax(str, maxLen) {
  const s = String(str || '').trim();
  if (s.length <= maxLen) return s;
  const cut = s.slice(0, maxLen - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > maxLen * 0.6 ? cut.slice(0, lastSpace) : cut).trim() + '…';
}

const bnPosts = fs.readdirSync(BN_DIR)
  .filter((f) => f.endsWith('.json'))
  .map((f) => JSON.parse(fs.readFileSync(path.join(BN_DIR, f), 'utf8')))
  .filter((p) => p && p.slug && !p.isDraft && !p._draft)
  .sort((a, b) => {
    const da = a.publishedDate || a.lastModified || '';
    const db = b.publishedDate || b.lastModified || '';
    if (db !== da) return db.localeCompare(da);
    return a.slug.localeCompare(b.slug);
  });

const newest = bnPosts[0];
if (!newest) {
  console.error('[gen-gbp-post] No BN posts found.');
  process.exit(1);
}

const headline = trimToMax(newest.metaTitle || newest.title, 70);
const intro = stripTags(newest.heroIntro || newest.metaDescription || '');
const ctaTail = ' প্রাথমিক আইনি পরামর্শের জন্য কল করুন: +880 1712-655546 অথবা WhatsApp: +880 1955-802007।';

let summary = `${intro}${ctaTail}`;
if (summary.length > 400) {
  const budget = 400 - ctaTail.length;
  summary = `${trimToMax(intro, budget)}${ctaTail}`;
}
if (summary.length < 200) {
  const secText = stripTags(newest.sections?.[0]?.content || '');
  const extraBudget = 380 - summary.length;
  if (extraBudget > 20 && secText) {
    summary = `${intro} ${trimToMax(secText, extraBudget)}${ctaTail}`;
  }
}

const gbpPost = {
  headline,
  summary,
  cta: {
    actionType: 'LEARN_MORE',
    url: `${BASE}/bn/blog/${newest.slug}?utm_source=google&utm_medium=organic&utm_campaign=gbp`,
  },
  imageHint: pickImageHint(newest),
  suggestedDate: nextFridayDhaka(),
  source: `/bn/blog/${newest.slug}`,
};

fs.mkdirSync(DIST, { recursive: true });
fs.writeFileSync(path.join(DIST, 'gbp-next-post.json'), JSON.stringify(gbpPost, null, 2) + '\n', 'utf8');

const reviewAsk = `# Google Business Profile — Review Request Messages (BN + EN)

## বাংলা (WhatsApp / SMS)
আসসালামু আলাইকুম। অ্যাডভোকেট মো. শাহ আলম ল চেম্বার (উত্তরা সেক্টর ১২ ও ঢাকা জজ কোর্ট) থেকে আপনার আইনি পরামর্শ বা সেবা গ্রহণ করার জন্য ধন্যবাদ। আমাদের সেবা আপনার উপকারে এসে থাকলে নিচের লিংকে ১ মিনিট সময় নিয়ে আপনার অভিজ্ঞতা জানিয়ে একটি গুগল রিভিউ দিলে অন্যদেরও সঠিক আইনি সহায়তা পেতে সুবিধা হবে:
https://www.advmdshahalam.me/review

## English (WhatsApp / SMS / Email)
Hello, thank you for consulting Advocate Md. Shah Alam Law Chamber (Uttara Sector 12 & Dhaka Judge Court). If our legal guidance was helpful, we would sincerely appreciate a brief Google review sharing your experience—it helps others in Dhaka and abroad find reliable legal assistance:
https://www.advmdshahalam.me/review
`;

fs.writeFileSync(path.join(DIST, 'gbp-review-ask.txt'), reviewAsk, 'utf8');

console.log(`[gen-gbp-post] wrote dist/gbp-next-post.json (headline=${gbpPost.headline.length}c, summary=${gbpPost.summary.length}c, date=${gbpPost.suggestedDate})`);
console.log(`[gen-gbp-post] wrote dist/gbp-review-ask.txt`);
