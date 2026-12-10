// generate_sitemap.js
// Auto-generates a comprehensive sitemap.xml for advmdshahalam.me
// - Scans ALL blog JSON files in src/content/posts/en/ and bn/
// - Excludes slugs that have 301 redirects (from vercel.json)
// - Uses non-www canonical domain

const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://www.advmdshahalam.me';
const TODAY = process.env.TODAY || new Date(Date.now() + 6 * 3600 * 1000).toISOString().split('T')[0]; // YYYY-MM-DD in Asia/Dhaka

// ── Load redirect sources from vercel.json to exclude them ──────────────────
const vercelConfig = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
const redirectSources = new Set(
    (vercelConfig.redirects || [])
        .filter(r => !r.has) // skip conditional redirects (e.g. www→non-www)
        .map(r => r.source)
);

// ── Scan all EN blog post JSON files ────────────────────────────────────────
const enPostDir = path.join('src', 'content', 'posts', 'en');
const enJsonFiles = fs.readdirSync(enPostDir).filter(f => f.endsWith('.json'));
const enPosts = enJsonFiles.map(f => {
    const raw = fs.readFileSync(path.join(enPostDir, f), 'utf8').replace(/^\uFEFF/, '');
    const data = JSON.parse(raw);
    return data;
}).filter(post => {
    // Exclude drafts
    if (post.isDraft || post._draft) return false;
    // Exclude posts whose URL is a redirect source
    if (redirectSources.has(`/blog/${post.slug}`)) return false;
    return true;
});

// ── Scan all BN blog post JSON files ────────────────────────────────────────
const bnPostDir = path.join('src', 'content', 'posts', 'bn');
const bnJsonFiles = fs.readdirSync(bnPostDir).filter(f => f.endsWith('.json'));
const bnPosts = bnJsonFiles.map(f => {
    const raw = fs.readFileSync(path.join(bnPostDir, f), 'utf8').replace(/^\uFEFF/, '');
    const data = JSON.parse(raw);
    return data;
}).filter(post => {
    if (post.isDraft || post._draft) return false;
    if (redirectSources.has(`/bn/blog/${post.slug}`)) return false;
    return true;
});

// ── Helper: prefer lastModified → publishedDate → today ────────────────────
function getDate(post) {
    return post.lastModified || post.publishedDate || TODAY;
}

const HERO_IMAGE = [
    {
        loc: `${BASE_URL}/images/hero/hero-md-shah-alam.png`,
        title: 'Advocate Md. Shah Alam - Supreme Court Lawyer Bangladesh',
        caption: 'Advocate Md. Shah Alam, Supreme Court of Bangladesh, Uttara Dhaka',
    }
];

// ── Build URL entries ───────────────────────────────────────────────────────
function url(loc, lastmod, changefreq, priority, images = []) {
    let imgBlock = '';
    if (images && images.length > 0) {
        imgBlock = images.map(img => `\n    <image:image>\n      <image:loc>${img.loc}</image:loc>\n      <image:title>${img.title}</image:title>\n      <image:caption>${img.caption}</image:caption>\n    </image:image>`).join('');
    }
    return `  <url>\n    <loc>${BASE_URL}${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>${imgBlock}\n  </url>`;
}

const topics = JSON.parse(fs.readFileSync(path.join('src', 'content', 'topics.json'), 'utf8'));

function topicHubLastmod(hub, posts) {
    const rx = new RegExp(hub.regex, 'i');
    let latest = '';
    for (const post of posts) {
        if (rx.test(`${post.slug} ${post.title || ''} ${post.category || ''}`)) {
            const d = getDate(post);
            if (d && d > latest) latest = d;
        }
    }
    return latest || TODAY;
}

const enTopicHubUrls = topics
    .filter(t => !redirectSources.has(`/blog/topic/${t.slug}`))
    .map(t => url(`/blog/topic/${t.slug}`, topicHubLastmod(t, enPosts), 'weekly', '0.8'));

const bnTopicHubUrls = topics
    .filter(t => !redirectSources.has(`/bn/blog/topic/${t.slug}`))
    .map(t => url(`/bn/blog/topic/${t.slug}`, topicHubLastmod(t, bnPosts), 'weekly', '0.7'));

// Honest lastmod policy (v14 Part C.2): only stamp 2026-12-06 when content actually changed in v14;
// unchanged static/legal pages retain their real historical modification date.
const V156_DATE = '2026-12-09';
const V14_DATE = '2026-12-06';
const V13_DATE = '2026-12-05';
const V12_DATE = '2026-12-01';
const LEGACY_STATIC_DATE = '2026-11-14';

const urls = [
    // ── Core Pages ───────────────────────────────────────────────────────────
    url('/', V12_DATE, 'weekly', '1.0', HERO_IMAGE),
    url('/en', V12_DATE, 'weekly', '1.0', HERO_IMAGE),
    url('/advocate-md-shah-alam', LEGACY_STATIC_DATE, 'monthly', '0.9', HERO_IMAGE),
    url('/contact', LEGACY_STATIC_DATE, 'monthly', '0.9'),
    url('/bn/contact', LEGACY_STATIC_DATE, 'monthly', '0.9'),
    url('/blog', V13_DATE, 'weekly', '0.8'),
    url('/updates', V14_DATE, 'weekly', '0.8'),
    url('/bn/updates', V14_DATE, 'weekly', '0.8'),
    url('/nrb-legal-help', V12_DATE, 'weekly', '0.9'),
    url('/uttara-lawyer', V14_DATE, 'weekly', '0.9'),
    url('/bn/uttara-lawyer', V14_DATE, 'weekly', '0.9'),
    url('/gulshan-lawyer', V14_DATE, 'weekly', '0.9'),
    url('/bn/gulshan-lawyer', V14_DATE, 'weekly', '0.9'),
    url('/banani-lawyer', V14_DATE, 'weekly', '0.9'),
    url('/bn/banani-lawyer', V14_DATE, 'weekly', '0.9'),
    url('/bashundhara-ra-lawyer', V14_DATE, 'weekly', '0.9'),
    url('/bn/bashundhara-ra-lawyer', V14_DATE, 'weekly', '0.9'),
    url('/turag-lawyer', V14_DATE, 'weekly', '0.9'),
    url('/bn/turag-lawyer', V14_DATE, 'weekly', '0.9'),
    url('/dakshinkhan-lawyer', V14_DATE, 'weekly', '0.9'),
    url('/bn/dakshinkhan-lawyer', V14_DATE, 'weekly', '0.9'),
    url('/airport-lawyer', V14_DATE, 'weekly', '0.9'),
    url('/bn/airport-lawyer', V14_DATE, 'weekly', '0.9'),
    url('/mirpur-lawyer', V14_DATE, 'weekly', '0.9'),
    url('/bn/mirpur-lawyer', V14_DATE, 'weekly', '0.9'),
    url('/review', LEGACY_STATIC_DATE, 'monthly', '0.7'),
    url('/education', LEGACY_STATIC_DATE, 'monthly', '0.6'),
    url('/privacy-policy', LEGACY_STATIC_DATE, 'yearly', '0.3'),
    url('/terms-of-service', LEGACY_STATIC_DATE, 'yearly', '0.3'),

    // ── Service Pages (English & Bengali) ───────────────────────────────────
    url('/services/criminal-lawyer', V13_DATE, 'monthly', '0.9'),
    url('/services/bail-lawyer', V13_DATE, 'monthly', '0.9'),
    url('/services/divorce-lawyer', V14_DATE, 'monthly', '0.9'),
    url('/services/land-lawyer', V14_DATE, 'monthly', '0.9'),
    url('/services/supreme-court-lawyer', V14_DATE, 'monthly', '0.9'),
    url('/services/company-corporate-lawyer', V13_DATE, 'monthly', '0.9'),
    url('/services/tax-lawyer', V14_DATE, 'monthly', '0.9'),
    url('/services/nrb-property-registration', V156_DATE, 'monthly', '0.9'),
    url('/services/power-of-attorney-nrb', V156_DATE, 'monthly', '0.9'),
    url('/services/police-clearance', V156_DATE, 'monthly', '0.9'),
    url('/services/lawyer-dhaka', V14_DATE, 'monthly', '0.9'),
    url('/services/property-lawyer-dhaka', V156_DATE, 'monthly', '0.9'),
    url('/services/mutation-lawyer', V156_DATE, 'monthly', '0.9'),
    url('/services/divorce-lawyer-dhaka', V156_DATE, 'monthly', '0.9'),
    url('/services/dlrms-land-record', V156_DATE, 'monthly', '0.9'),
    url('/services/bail-bond-surety', V156_DATE, 'monthly', '0.9'),
    url('/services/succession-certificate', V156_DATE, 'monthly', '0.9'),
    url('/services/settlement-certificate', V156_DATE, 'monthly', '0.9'),
    url('/services/police-verification', V156_DATE, 'monthly', '0.9'),

    url('/bn/services/criminal-lawyer', V13_DATE, 'monthly', '0.9'),
    url('/bn/services/bail-lawyer', V13_DATE, 'monthly', '0.9'),
    url('/bn/services/divorce-lawyer', V14_DATE, 'monthly', '0.9'),
    url('/bn/services/land-lawyer', V14_DATE, 'monthly', '0.9'),
    url('/bn/services/supreme-court-lawyer', V13_DATE, 'monthly', '0.9'),
    url('/bn/services/company-corporate-lawyer', V13_DATE, 'monthly', '0.9'),
    url('/bn/services/tax-lawyer', V13_DATE, 'monthly', '0.9'),
    url('/bn/services/nrb-property-registration', V156_DATE, 'monthly', '0.9'),
    url('/bn/services/power-of-attorney-nrb', V156_DATE, 'monthly', '0.9'),
    url('/bn/services/police-clearance', V156_DATE, 'monthly', '0.9'),
    url('/bn/services/lawyer-dhaka', V14_DATE, 'monthly', '0.9'),
    url('/bn/services/property-lawyer-dhaka', V156_DATE, 'monthly', '0.9'),
    url('/bn/services/mutation-lawyer', V156_DATE, 'monthly', '0.9'),
    url('/bn/services/divorce-lawyer-dhaka', V156_DATE, 'monthly', '0.9'),
    url('/bn/services/dlrms-land-record', V156_DATE, 'monthly', '0.9'),
    url('/bn/services/bail-bond-surety', V156_DATE, 'monthly', '0.9'),
    url('/bn/services/succession-certificate', V156_DATE, 'monthly', '0.9'),
    url('/bn/services/settlement-certificate', V156_DATE, 'monthly', '0.9'),
    url('/bn/services/police-verification', V156_DATE, 'monthly', '0.9'),

    // ── Topic Cluster Hubs (English & Bengali) ───────────────────────────────
    ...enTopicHubUrls,
    ...bnTopicHubUrls,

    // ── All EN Blog Posts (auto-detected, excluding redirected slugs) ────────
    ...enPosts.map(post => url('/blog/' + post.slug, getDate(post), 'monthly', '0.7')),

    // ── BN Blog Index ────────────────────────────────────────────────────────
    url('/bn/blog', V13_DATE, 'weekly', '0.7'),

    // ── All BN Blog Posts (auto-detected, excluding redirected slugs) ────────
    ...bnPosts.map(post => url('/bn/blog/' + post.slug, getDate(post), 'monthly', '0.6')),
];

// ── Generate XML ────────────────────────────────────────────────────────────
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>`;

// Write to public (Vite copies to dist at build time)
fs.writeFileSync('public/sitemap.xml', sitemap, 'utf8');

const enCount = enPosts.length;
const bnCount = bnPosts.length;
const urlCount = urls.length;

console.log(`\nSitemap written: ${urlCount} URLs`);
console.log(`  Core pages: 4`);
console.log(`  Service pages: 7`);
console.log(`  EN blog posts: ${enCount}`);
console.log(`  BN blog posts: ${bnCount}`);
console.log(`  BN blog index: 1`);
console.log(`Path: public/sitemap.xml`);
console.log(`Base URL: ${BASE_URL}`);

// ── Validation ──────────────────────────────────────────────────────────────
let errors = 0;

// Check no non-www URLs leaked in
if (sitemap.replace(/www\.advmdshahalam\.me/g, '').includes('advmdshahalam.me')) {
    console.error('ERROR: non-www bare URLs found in sitemap! Must be www only.');
    errors++;
}

// Check no redirect-source slugs leaked in
const redirectSourceSlugs = [...redirectSources];
const leaked = redirectSourceSlugs.filter(s => sitemap.includes(`<loc>${BASE_URL}${s}</loc>`));
if (leaked.length > 0) {
    console.error('ERROR: Redirect-source URLs found in sitemap:', leaked);
    errors++;
}

// Check for duplicate <loc> entries
const locRegex = /<loc>(.*?)<\/loc>/g;
const allLocs = [];
let match;
while ((match = locRegex.exec(sitemap)) !== null) {
    allLocs.push(match[1]);
}
const uniqueLocs = new Set(allLocs);
if (allLocs.length !== uniqueLocs.size) {
    const dupes = allLocs.filter((loc, i) => allLocs.indexOf(loc) !== i);
    console.error('ERROR: Duplicate URLs found in sitemap:', [...new Set(dupes)]);
    errors++;
}

if (errors > 0) {
    console.error(`\n[FAIL] ${errors} validation error(s)`);
    process.exit(1);
}

console.log('\n[PASS] No non-www URLs');
console.log('[PASS] No redirect-source slugs');
console.log('[PASS] No duplicate URLs');
console.log(`[PASS] Total: ${urlCount} URLs`);
