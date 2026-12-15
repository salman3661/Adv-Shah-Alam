/**
 * scripts/gen-blog-meta.mjs
 * Builds lightweight metadata indexes (src/content/posts-meta-{en,bn}.json) so list pages
 * and "related post" widgets do NOT have to bundle the full text of every article.
 * Full articles are loaded on demand (one small chunk per post) by BlogPost / BlogPostBn.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const KEEP = ['slug', 'title', 'category', 'readTime', 'publishedDate', 'lastModified', 'bnSlug', 'enSlug', 'metaDescription', 'keywords', 'impressions', 'clicks'];

const plain = (html = '', n = 300) => String(html).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\*\*([\s\S]+?)\*\*/g, '$1').replace(/\*\*/g, '').replace(/`([^`\n]+?)`/g, '$1').replace(/\s+/g, ' ').trim().slice(0, n);

// Posts whose URL is a plain (unconditional) 301 source in vercel.json are consolidated into a master pillar.
// Keep them out of list / related / popular widgets so internal links never point at redirected URLs.
const vercelCfg = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
const redirectSources = new Set((vercelCfg.redirects || []).filter((r) => !r.has).map((r) => r.source));

// Load GA4 pageViews and popular_bn fallback ranks so Popular sorting works even for posts without embedded GSC stats
const ga4Views = {};
try {
  const ga4 = JSON.parse(fs.readFileSync(path.join(root, 'src', 'content', 'ga4_summary.json'), 'utf8'));
  for (const row of ga4.topPages || []) {
    const m = String(row.path || '').match(/\/(?:bn\/blog|blog)\/([^/?#]+)/);
    if (m) ga4Views[m[1]] = (ga4Views[m[1]] || 0) + (Number(row.pageViews) || 0);
  }
} catch {}

// Also read GSC export Excel if available locally to enrich English & Bengali impressions/clicks
const gscMap = {};
try {
  const xlsxMod = await import('xlsx');
  const XLSX = xlsxMod.default || xlsxMod;
  const gscPath = path.join(root, 'Search Console CSV', 'advmdshahalam.me-Performance-on-Search-2026-10-17.xlsx');
  if (fs.existsSync(gscPath)) {
    const wb = XLSX.readFile(gscPath);
    const pages = XLSX.utils.sheet_to_json(wb.Sheets['Pages'] || {});
    for (const r of pages) {
      const u = String(r['Top pages'] || '');
      const m = u.match(/\/(?:bn\/blog|blog)\/([^/?#]+)/);
      if (m) {
        gscMap[m[1]] = {
          clicks: Number(r.Clicks) || 0,
          impressions: Number(r.Impressions) || 0,
        };
      }
    }
  }
} catch {}

const previewData = { en: [], bn: [] };

for (const lang of ['en', 'bn']) {
  const dir = path.join(root, 'src', 'content', 'posts', lang);
  const out = [];
  const urlPrefix = lang === 'en' ? '/blog/' : '/bn/blog/';
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json')).sort()) {
    try {
      const j = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
      if (!j || !j.slug || j.isDraft || j._draft) continue;
      if (redirectSources.has(urlPrefix + j.slug)) continue;
      const m = {};
      for (const k of KEEP) {
        if (j[k] !== undefined && j[k] !== null && j[k] !== false && j[k] !== 0) {
          m[k] = j[k];
        }
      }
      if (j.featured === true) m.featured = true;
      const gsc = gscMap[j.slug];
      const imp = Math.max(Number(m.impressions) || 0, gsc ? gsc.impressions : 0);
      const clk = Math.max(Number(m.clicks) || 0, gsc ? gsc.clicks : 0);
      const views = ga4Views[j.slug] || 0;
      if (imp > 0) m.impressions = imp; else delete m.impressions;
      if (clk > 0) m.clicks = clk; else delete m.clicks;
      if (views > 0) m.pageViews = views;
      m.heroIntro = plain(j.heroIntro || j.quickAnswer?.text || j.metaDescription, 140);
      out.push(m);
    } catch (e) {
      console.warn('[gen-blog-meta] skip', f, e.message);
    }
  }
  const target = path.join(root, 'src', 'content', `posts-meta-${lang}.json`);
  fs.writeFileSync(target, JSON.stringify(out));
  console.log(`[gen-blog-meta] ${lang}: ${out.length} posts, ${(fs.statSync(target).size / 1024).toFixed(0)} KB`);

  // Compute deterministic cross-cluster related links (6 post slugs from OTHER topic clusters + hub slug)
  const topics = JSON.parse(fs.readFileSync(path.join(root, 'src', 'content', 'topics.json'), 'utf8'));
  const topicRegexes = topics.map((t) => ({ ...t, re: new RegExp(t.regex, 'i'), reAll: new RegExp(t.regex, 'gi') }));
  const tokenize = (p) => new Set(
    `${p.slug} ${p.title || ''} ${(p.keywords || []).join(' ')} ${p.category || ''}`
      .toLowerCase()
      .replace(/[-_/,.:;()'"?!]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 3)
  );
  const assignHub = (p) => {
    const text = `${p.slug} ${p.title || ''} ${p.category || ''}`;
    let best = topics[topics.length - 1];
    let bestHits = 0;
    for (const t of topicRegexes) {
      const hits = (text.match(t.reAll) || []).length;
      if (hits > bestHits) { bestHits = hits; best = t; }
    }
    return best;
  };

  const enriched = out.map((p) => ({
    slug: p.slug,
    hub: assignHub(p),
    tokens: tokenize(p),
    imp: Number(p.impressions) || 0,
  }));

  const relatedMap = {};
  for (let i = 0; i < enriched.length; i++) {
    const cur = enriched[i];
    const scored = [];
    for (let j = 0; j < enriched.length; j++) {
      if (i === j) continue;
      const cand = enriched[j];
      const diffCluster = cand.hub.slug !== cur.hub.slug;
      let inter = 0;
      for (const tok of cur.tokens) {
        if (cand.tokens.has(tok)) inter++;
      }
      const union = cur.tokens.size + cand.tokens.size - inter || 1;
      const sim = inter / union;
      // Strongly prefer cross-cluster links; use slight impression + similarity rank
      const score = (diffCluster ? 10 : 0) + sim * 5 + Math.min(cand.imp, 1000) / 5000;
      scored.push({ slug: cand.slug, hub: cand.hub.slug, score });
    }
    scored.sort((a, b) => b.score - a.score || a.slug.localeCompare(b.slug));
    // Pick up to 6 posts spreading across different clusters
    const picks = [];
    const seenHubs = new Set();
    for (const s of scored) {
      if (picks.length >= 6) break;
      if (picks.length < 4 && seenHubs.has(s.hub)) continue;
      seenHubs.add(s.hub);
      picks.push(s.slug);
    }
    for (const s of scored) {
      if (picks.length >= 6) break;
      if (!picks.includes(s.slug)) picks.push(s.slug);
    }
    relatedMap[cur.slug] = { h: cur.hub.slug, r: picks };
  }

  // Inbound rescue pass: ensure every post (especially newly published posts) receives >= 2 contextual inbound links
  const inboundCount = new Map();
  for (const item of Object.values(relatedMap)) {
    for (const target of item.r) inboundCount.set(target, (inboundCount.get(target) || 0) + 1);
  }
  const byHub = new Map();
  for (const [slug, item] of Object.entries(relatedMap)) {
    if (!byHub.has(item.h)) byHub.set(item.h, []);
    byHub.get(item.h).push(slug);
  }
  for (const [slug, item] of Object.entries(relatedMap)) {
    let inb = inboundCount.get(slug) || 0;
    if (inb >= 2) continue;
    const candidates = (byHub.get(item.h) || []).filter((s) => s !== slug && !relatedMap[s].r.includes(slug));
    // Prefer candidates whose last slot points to a heavily-linked post (so we never starve another post)
    candidates.sort((a, b) => {
      const lastA = relatedMap[a].r[relatedMap[a].r.length - 1];
      const lastB = relatedMap[b].r[relatedMap[b].r.length - 1];
      return (inboundCount.get(lastB) || 0) - (inboundCount.get(lastA) || 0);
    });
    for (const donor of candidates) {
      if (inb >= 2) break;
      const arr = relatedMap[donor].r;
      const dropped = arr.length >= 6 ? arr.pop() : null;
      if (dropped) inboundCount.set(dropped, Math.max(0, (inboundCount.get(dropped) || 1) - 1));
      arr.push(slug);
      inb++;
      inboundCount.set(slug, inb);
    }
  }

  const relTarget = path.join(root, 'src', 'content', `related-links-${lang}.json`);
  fs.writeFileSync(relTarget, JSON.stringify(relatedMap));
  console.log(`[gen-blog-meta] related-links-${lang}: ${(fs.statSync(relTarget).size / 1024).toFixed(1)} KB`);

  const ts = (d) => (d ? new Date(/^\d{4}-\d{2}-\d{2}$/.test(d) ? `${d}T00:00:00+06:00` : d).getTime() || 0 : 0);
  previewData[lang] = [...out]
    .sort((a, b) => Math.max(ts(b.lastModified), ts(b.publishedDate)) - Math.max(ts(a.lastModified), ts(a.publishedDate)))
    .slice(0, 6)
    .map((p) => ({
      slug: p.slug,
      title: p.title,
      category: p.category,
      readTime: p.readTime,
      publishedDate: Math.max(ts(p.lastModified), ts(p.publishedDate)) > ts(p.publishedDate) ? p.lastModified : p.publishedDate,
      heroIntro: plain(p.heroIntro, 125),
    }));
}

const previewTarget = path.join(root, 'src', 'content', 'posts-preview.json');
fs.writeFileSync(previewTarget, JSON.stringify(previewData));
console.log(`[gen-blog-meta] preview: ${(fs.statSync(previewTarget).size / 1024).toFixed(1)} KB`);

// Scan public/images/chamber/ so ChamberImageSlot automatically switches from placeholder to real <img>
const chamberImgDir = path.join(root, 'public', 'images', 'chamber');
const chamberFiles = fs.existsSync(chamberImgDir)
  ? fs.readdirSync(chamberImgDir).filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f)).sort()
  : [];
const chamberManifestPath = path.join(root, 'src', 'data', 'chamberImagesManifest.js');
const manifestObj = { generatedAt: new Date(Date.now() + 6 * 3600 * 1000).toISOString().split('T')[0], files: chamberFiles };
fs.writeFileSync(
  chamberManifestPath,
  `// Auto-generated by scripts/gen-blog-meta.mjs from public/images/chamber/\nexport const CHAMBER_IMAGE_MANIFEST = ${JSON.stringify(manifestObj, null, 2)};\n`
);
console.log(`[gen-blog-meta] chamber images: ${chamberFiles.length} real file(s) in public/images/chamber/`);

