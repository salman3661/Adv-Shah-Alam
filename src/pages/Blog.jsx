import React, { useState, useMemo, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Search, Clock, ChevronRight, BookOpen, Flame, Award, ShieldCheck, UserCheck, Scale, ArrowUpRight, X, Calendar, Sparkles } from 'lucide-react';
import seo from '../content/seo.js';
import topicsData from '../content/topics.json';
import pageHeadings from '../content/pageHeadings.json';
import NotFound from './NotFound';
import AdSenseAd from '../components/AdSenseAd';
import LocalAreasStrip from '../components/LocalAreasStrip';

// Load all EN blog posts from JSON files (bundled at build time by Vite)
import postsMeta_en from '../content/posts-meta-en.json';
import { coverFor } from '../utils/coverImage';
import { parseBdDate, formatBdDate } from '../utils/bdDate.mjs';
import { evergreenYear } from '../utils/evergreenYear.mjs';
const _postModules = postsMeta_en;
const blogPosts = Object.values(_postModules)
    .map((m) => m.default ?? m)
    .filter((p) => p && p.slug && p.title)
    .map((p) => ({ ...p, title: evergreenYear(p.title) }));

function isPublished(post) {
  return Boolean(post && !post.isDraft && !post._draft);
}

// "Recent" ordering uses the later of publish date and last-updated date, anchored to Asia/Dhaka.
function freshness(post) {
  const t = (d) => parseBdDate(d)?.getTime() || 0;
  return Math.max(t(post.publishedDate), t(post.lastModified));
}

function popularity(post) {
  if (!post) return 0;
  const clicksScore = (Number(post.clicks) || 0) * 10;
  const impScore = Number(post.impressions) || 0;
  const viewsScore = (Number(post.pageViews) || 0) * 5;
  return clicksScore + impScore + viewsScore;
}

function stripHtml(html) {
  if (!html) return '';
  return String(html).replace(/<[^>]*>?/gm, '').replace(/\*\*([^*]+)\*\*/g, '$1').trim();
}

const CATEGORIES = seo.categoriesEn;
const categoryColors = seo.categoryColors;

const getCatColor = (cat) => categoryColors[cat] || 'var(--accent)';

/* ─── Premium Glassmorphic Blog Card ─── */
const BlogCardEn = ({ post, isRecent = false, isPopular = false }) => {
    const catColor = getCatColor(post.category);
    const modTime = parseBdDate(post.lastModified)?.getTime() || 0;
    const pubTime = parseBdDate(post.publishedDate)?.getTime() || 0;
    const displayDate = modTime > pubTime ? post.lastModified : post.publishedDate;
    const pubDateFormatted = formatBdDate(displayDate, 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) || null;

    return (
        <article
            className="group relative flex flex-col h-full overflow-hidden transition-[color,background-color,border-color,box-shadow,opacity,transform] duration-300 hover:-translate-y-1.5"
            style={{
                background: 'var(--surface)',
                border: '1.5px solid var(--card-border)',
                borderRadius: '1.25rem',
                boxShadow: '0 10px 28px -12px rgba(15, 23, 42, 0.14)',
            }}
        >
            {/* Top Cover Artwork Banner */}
            <Link to={`/blog/${post.slug}`} className="block relative overflow-hidden" style={{ height: '162px', background: '#0B1938' }} aria-hidden="true" tabIndex={-1}>
                <img
                    src={coverFor(post.category)}
                    alt=""
                    width="600"
                    height="315"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(9,21,46,0.12) 0%, rgba(9,21,46,0.78) 100%)' }} />
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-1.5 flex-wrap">
                        <span
                            className="text-xs font-extrabold px-3 py-1 rounded-full text-white shadow"
                            style={{
                                background: catColor,
                                letterSpacing: '0.04em',
                            }}
                        >
                            {post.category}
                        </span>
                        {isRecent && (
                            <span
                                className="inline-flex items-center gap-0.5 text-[10px] font-extrabold px-2 py-0.5 rounded-full text-white shadow-sm"
                                style={{ background: '#2563EB' }}
                            >
                                <Sparkles size={10} /> NEW
                            </span>
                        )}
                        {isPopular && (
                            <span
                                className="inline-flex items-center gap-0.5 text-[10px] font-extrabold px-2 py-0.5 rounded-full text-white shadow-sm"
                                style={{ background: '#0284C7' }}
                            >
                                <Flame size={10} /> POPULAR
                            </span>
                        )}
                    </div>
                    <span
                        className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full"
                        style={{ color: '#F8FAFC', background: 'rgba(15,23,42,0.72)', border: '1px solid rgba(255,255,255,0.2)' }}
                    >
                        <Clock size={12} style={{ color: '#93C5FD' }} />
                        {post.readTime}
                    </span>
                </div>
            </Link>

            <div className="p-6 flex flex-col flex-1">

                {/* Post Title */}
                <h2
                    className="text-lg md:text-xl font-bold leading-snug mb-3 group-hover:text-[var(--accent)] transition-colors"
                    style={{
                        color: 'var(--text)',
                        fontFamily: "Georgia, serif",
                        lineHeight: 1.35
                    }}
                >
                    <Link to={`/blog/${post.slug}`} className="hover:underline">
                        {post.title}
                    </Link>
                </h2>

                {/* Excerpt */}
                <p
                    className="text-sm leading-relaxed line-clamp-3 mb-4 flex-1"
                    style={{
                        color: 'var(--text-secondary)',
                        fontSize: '0.925rem',
                        lineHeight: 1.7
                    }}
                >
                    {stripHtml(post.heroIntro)}
                </p>

                {/* Author & Read Action Footer */}
                <div className="pt-4 border-t flex items-center justify-between mt-auto" style={{ borderColor: 'var(--card-border)' }}>
                    <div className="flex items-center gap-2">
                        <img
                            src="/images/hero/hero-md-shah-alam.webp"
                            alt="Advocate Md. Shah Alam"
                            className="w-7 h-7 rounded-full object-cover border border-[var(--gold)] flex-shrink-0 shadow-sm"
                            loading="lazy"
                            width="28"
                            height="28"
                        />
                        <div className="flex flex-col">
                            <span className="text-xs font-semibold leading-tight" style={{ color: 'var(--text)' }}>
                                Adv. Md. Shah Alam
                            </span>
                            {pubDateFormatted && (
                                <span className="text-[11px] leading-tight mt-0.5 flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                                    <Calendar size={10} /> {pubDateFormatted}
                                </span>
                            )}
                        </div>
                    </div>

                    <Link
                        to={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-lg transition-[color,background-color,border-color,box-shadow,opacity,transform] group-hover:bg-[var(--accent)] group-hover:text-white"
                        style={{
                            background: 'linear-gradient(135deg, #1E3A8A 0%, #1D4ED8 100%)',
                            color: '#FFFFFF',
                            boxShadow: '0 3px 10px rgba(29, 78, 216, 0.22)',
                        }}
                        aria-label={`Read: ${post.title}`}
                    >
                        Read <ArrowUpRight size={14} />
                    </Link>
                </div>
            </div>
        </article>
    );
};

const ARCHIVE_PER_PAGE = 24;

const Blog = () => {
    const { page, topic } = useParams();
    const isPageRoute = page !== undefined;
    const isTopicRoute = topic !== undefined;
    const parsedPage = isPageRoute ? Number(page) : 1;
    const pageNum = Number.isInteger(parsedPage) && parsedPage >= 1 ? parsedPage : 0;

    const topicObj = useMemo(() => {
        if (!isTopicRoute) return null;
        return topicsData.find((t) => t.slug === topic) || null;
    }, [isTopicRoute, topic]);

    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState(() => {
        try {
            return new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '').get('q') || '';
        } catch {
            return '';
        }
    });
    const [sortBy, setSortBy] = useState('recent'); // 'recent' | 'popular'
    const POSTS_PER_PAGE = 12;
    const [visibleCount, setVisibleCount] = useState(() => {
        try {
            const saved = sessionStorage.getItem('blog_en_visible_count');
            return saved ? Math.max(12, parseInt(saved, 10)) : 12;
        } catch {
            return 12;
        }
    });
    const isFirstRender = React.useRef(true);

    useEffect(() => {
        if (typeof window === 'undefined') return;
        const qParam = new URLSearchParams(window.location.search).get('q');
        if (qParam !== null) setSearchQuery(qParam);
    }, [pageNum, topic]);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pageNum, topic]);

    // Deterministic sort matching scripts/prerender.mjs exactly
    const publishedPosts = useMemo(() => {
        return [...blogPosts]
            .filter(isPublished)
            .sort((a, b) => freshness(b) - freshness(a) || a.slug.localeCompare(b.slug));
    }, []);

    const totalArchivePages = Math.max(1, Math.ceil(publishedPosts.length / ARCHIVE_PER_PAGE));

    // Dynamic Spotlight Featured Post
    const featuredPost = useMemo(() => {
        if (!publishedPosts.length) return null;
        const explicitFeatured = publishedPosts.find(p => p.featured === true);
        if (explicitFeatured) return explicitFeatured;
        return publishedPosts[0];
    }, [publishedPosts]);

    const categoryCounts = useMemo(() => {
        const counts = { All: publishedPosts.length };
        publishedPosts.forEach(p => {
            counts[p.category] = (counts[p.category] || 0) + 1;
        });
        return counts;
    }, [publishedPosts]);

    const filtered = useMemo(() => {
        if (isTopicRoute && topicObj) {
            const rx = new RegExp(topicObj.regex, 'i');
            return publishedPosts.filter(p => rx.test(`${p.slug} ${p.title} ${p.category || ''}`));
        }
        if (isPageRoute && pageNum >= 2) {
            return publishedPosts.slice((pageNum - 1) * ARCHIVE_PER_PAGE, pageNum * ARCHIVE_PER_PAGE);
        }

        let posts = [...publishedPosts];
        if (activeCategory !== 'All') {
            posts = posts.filter(p => p.category === activeCategory);
        }
        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase().trim();
            posts = posts.filter(p =>
                p.title.toLowerCase().includes(q) ||
                p.category.toLowerCase().includes(q) ||
                (p.heroIntro && p.heroIntro.toLowerCase().includes(q)) ||
                (p.keywords && p.keywords.some(k => String(k).toLowerCase().includes(q)))
            );
        }

        // Apply sorting
        if (sortBy === 'recent') {
            posts.sort((a, b) => freshness(b) - freshness(a) || a.slug.localeCompare(b.slug));
        } else if (sortBy === 'popular') {
            posts.sort((a, b) => popularity(b) - popularity(a) || freshness(b) - freshness(a) || a.slug.localeCompare(b.slug));
        }

        return posts;
    }, [publishedPosts, activeCategory, searchQuery, sortBy, isTopicRoute, topicObj, isPageRoute, pageNum]);

    // Reset pagination only when user actually changes filters after mount
    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }
        setVisibleCount(POSTS_PER_PAGE);
        try {
            sessionStorage.setItem('blog_en_visible_count', String(POSTS_PER_PAGE));
        } catch {}
    }, [activeCategory, searchQuery, sortBy]);

    useEffect(() => {
        try {
            sessionStorage.setItem('blog_en_visible_count', String(visibleCount));
        } catch {}
    }, [visibleCount]);

    // Handle invalid page / unknown topic cleanly with NotFound
    if ((isPageRoute && (pageNum < 1 || pageNum > totalArchivePages)) || (isTopicRoute && !topicObj)) {
        return <NotFound />;
    }

    const pageH1 = isTopicRoute && topicObj
        ? topicObj.en
        : (isPageRoute && pageNum >= 2 ? `${pageHeadings.blogPagePrefixEn} (Page ${pageNum})` : pageHeadings.blogEn);

    const pageTitle = isTopicRoute && topicObj
        ? `${topicObj.en} | Adv. Shah Alam`
        : (isPageRoute && pageNum >= 2
            ? `${pageHeadings.blogPagePrefixEn} — Page ${pageNum} | Adv. Shah Alam`
            : 'Bangladesh Legal Guides & Law Blog | Adv. Shah Alam');

    const canonicalHref = isTopicRoute && topicObj
        ? `https://www.advmdshahalam.me/blog/topic/${topicObj.slug}`
        : (isPageRoute && pageNum >= 2
            ? `https://www.advmdshahalam.me/blog/page/${pageNum}`
            : 'https://www.advmdshahalam.me/blog');

    const prevHref = !isTopicRoute && isPageRoute && pageNum >= 2
        ? (pageNum === 2 ? 'https://www.advmdshahalam.me/blog' : `https://www.advmdshahalam.me/blog/page/${pageNum - 1}`)
        : null;
    const nextHref = !isTopicRoute && pageNum < totalArchivePages
        ? `https://www.advmdshahalam.me/blog/page/${pageNum + 1}`
        : null;

    const displayedPosts = (isTopicRoute || (isPageRoute && pageNum >= 2))
        ? filtered
        : filtered.slice(0, visibleCount);

    return (
        <>
            <Helmet>
                <title>{pageTitle}</title>
                <meta
                    name="description"
                    content={isTopicRoute && topicObj
                        ? `${topicObj.en} — ${filtered.length} expert legal articles and statute guides by Advocate Md. Shah Alam.`
                        : (isPageRoute && pageNum >= 2
                            ? `${pageHeadings.blogPagePrefixEn} archive page ${pageNum} of ${totalArchivePages} by Advocate Md. Shah Alam, Supreme Court of Bangladesh.`
                            : 'Read expert legal guides on Bangladesh criminal law, High Court bail, divorce, land registration, mutation, and corporate law by Advocate Md. Shah Alam.')}
                />
                <link rel="canonical" href={canonicalHref} />
                {prevHref && <link rel="prev" href={prevHref} />}
                {nextHref && <link rel="next" href={nextHref} />}
                <meta name="robots" content="index, follow" />
                {!isPageRoute && !isTopicRoute && (
                    <>
                        <link rel="alternate" hrefLang="en" href="https://www.advmdshahalam.me/blog" />
                        <link rel="alternate" hrefLang="bn" href="https://www.advmdshahalam.me/bn/blog" />
                        <link rel="alternate" hrefLang="x-default" href="https://www.advmdshahalam.me/blog" />
                    </>
                )}
                {isTopicRoute && topicObj && (
                    <>
                        <link rel="alternate" hrefLang="en" href={`https://www.advmdshahalam.me/blog/topic/${topicObj.slug}`} />
                        <link rel="alternate" hrefLang="bn" href={`https://www.advmdshahalam.me/bn/blog/topic/${topicObj.slug}`} />
                        <link rel="alternate" hrefLang="x-default" href={`https://www.advmdshahalam.me/blog/topic/${topicObj.slug}`} />
                    </>
                )}
            </Helmet>

            {/* ════ HERO HEADER ════ */}
            <section className="pt-28 md:pt-32 pb-12 relative overflow-hidden" style={{ background: 'var(--bg)' }}>
                <div
                    className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none blur-3xl opacity-20"
                    style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }}
                />

                <div className="container mx-auto px-6 max-w-5xl relative z-10 text-center">
                    <nav aria-label="Breadcrumb" className="text-xs font-semibold mb-4 flex justify-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
                        <Link to="/en" className="hover:underline">Home</Link>
                        <span>&rsaquo;</span>
                        {isTopicRoute && topicObj ? (
                            <>
                                <Link to="/blog" className="hover:underline">Blog</Link>
                                <span>&rsaquo;</span>
                                <span style={{ color: 'var(--text)' }}>{topicObj.shortEn}</span>
                            </>
                        ) : pageNum > 1 ? (
                            <>
                                <Link to="/blog" className="hover:underline">Blog</Link>
                                <span>&rsaquo;</span>
                                <span style={{ color: 'var(--text)' }}>{`${pageHeadings.blogPagePrefixEn} (Page ${pageNum})`}</span>
                            </>
                        ) : (
                            <span style={{ color: 'var(--text)' }}>Blog</span>
                        )}
                    </nav>

                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold mb-6 shadow-sm border"
                        style={{
                            background: 'var(--accent-subtle)',
                            color: 'var(--accent)',
                            borderColor: 'rgba(198,167,94,0.25)',
                        }}
                    >
                        <Scale size={15} style={{ color: 'var(--gold)' }} />
                        Supreme Court Advocate Legal Resource Center
                    </div>

                    <h1
                        className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 leading-tight"
                        style={{
                            color: 'var(--text)',
                            fontFamily: "Georgia, serif",
                            letterSpacing: '-0.02em'
                        }}
                    >
                        {pageH1}
                    </h1>

                    <p
                        className="text-base md:text-lg mb-8 max-w-2xl mx-auto leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                    >
                        {isTopicRoute && topicObj ? (
                            <>Explore {filtered.length} statute-cited guides in this topic cluster or visit our{' '}
                                <Link to={`/services/${topicObj.service}`} style={{ color: 'var(--accent)', fontWeight: 700, textDecoration: 'underline' }}>
                                    {topicObj.serviceEn}
                                </Link> practice page.</>
                        ) : (
                            'Practical, plain-language legal guides on criminal, divorce, land, tax & corporate law in Bangladesh.'
                        )}
                    </p>

                    {/* Trust Badges */}
                    <div className="flex flex-wrap justify-center items-center gap-6 mb-10 text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                        <span className="flex items-center gap-1.5">
                            <ShieldCheck size={16} className="text-emerald-500" /> 100% Law &amp; Precedent Verified
                        </span>
                        <span className="flex items-center gap-1.5">
                            <UserCheck size={16} style={{ color: "var(--accent)" }} /> Supreme Court Advocate Author
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Award size={16} className="text-blue-500" /> Free Information Access
                        </span>
                    </div>

                    {/* Topic Hub Links (Crawlable Cluster Navigation) */}
                    <nav aria-label="Topics" className="flex flex-wrap justify-center gap-2 mb-6">
                        {topicsData.map(t => {
                            const active = isTopicRoute && t.slug === topic;
                            return (
                                <Link
                                    key={t.slug}
                                    to={`/blog/topic/${t.slug}`}
                                    className="px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors"
                                    style={active
                                        ? { background: '#1A3FBF', color: '#FFFFFF', borderColor: '#1A3FBF' }
                                        : { background: 'var(--surface)', color: 'var(--accent)', borderColor: 'var(--card-border)' }}
                                >
                                    {t.shortEn}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Interactive Search & Category Filter (Blog Index View) */}
                    {!isPageRoute && !isTopicRoute && (
                        <>
                            <div className="relative max-w-2xl mx-auto mb-8 shadow-lg rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--card-border)', background: 'var(--surface)' }}>
                                <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--accent)' }} />
                                <input
                                    type="search"
                                    placeholder="Search legal topic (e.g. bail, divorce, land mutation, cheque)..."
                                    value={searchQuery}
                                    onChange={e => setSearchQuery(e.target.value)}
                                    className="w-full pl-12 pr-28 py-4 text-sm md:text-base outline-none transition-[color,background-color,border-color,box-shadow,opacity,transform]"
                                    style={{
                                        background: 'transparent',
                                        color: 'var(--text)',
                                    }}
                                />

                                {/* Search Action / Result Pill */}
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                                    {searchQuery.trim() ? (
                                        <>
                                            <span
                                                className="text-xs px-3 py-1.5 rounded-lg font-bold"
                                                style={{
                                                    background: 'var(--accent-subtle)',
                                                    color: 'var(--accent)',
                                                }}
                                            >
                                                {filtered.length} results
                                            </span>
                                            <button
                                                onClick={() => setSearchQuery('')}
                                                className="p-1.5 rounded-lg hover:bg-black/10 text-gray-400 hover:text-gray-600 transition-[color,background-color,border-color,box-shadow,opacity,transform]"
                                                title="Clear search"
                                            >
                                                <X size={16} />
                                            </button>
                                        </>
                                    ) : (
                                        <button
                                            className="text-xs px-4 py-2 rounded-lg font-bold text-white shadow-md transition-[color,background-color,border-color,box-shadow,opacity,transform] hover:scale-105"
                                            style={{
                                                background: 'var(--accent)',
                                            }}
                                        >
                                            Search
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Category Filter Pills */}
                            <div className="flex flex-wrap justify-center gap-2.5">
                                {CATEGORIES.map(cat => {
                                    const count = categoryCounts[cat] || 0;
                                    const isActive = activeCategory === cat;
                                    const color = getCatColor(cat);
                                    return (
                                        <button
                                            key={cat}
                                            onClick={() => setActiveCategory(cat)}
                                            className="px-4 py-2 rounded-xl text-xs md:text-sm font-semibold border transition-[color,background-color,border-color,box-shadow,opacity,transform] flex items-center gap-1.5"
                                            style={
                                                isActive
                                                    ? {
                                                        background: '#1A3FBF',
                                                        color: '#fff',
                                                        borderColor: 'var(--accent)',
                                                        boxShadow: '0 4px 14px rgba(26,63,191,0.3)',
                                                    }
                                                    : {
                                                        background: 'var(--surface)',
                                                        color: 'var(--text-secondary)',
                                                        borderColor: 'var(--card-border)',
                                                    }
                                            }
                                        >
                                            <span>{cat}</span>
                                            <span
                                                className="px-1.5 py-0.5 rounded-full text-[10px] font-bold"
                                                style={{
                                                    background: isActive ? 'rgba(255,255,255,0.2)' : 'var(--accent-subtle)',
                                                    color: isActive ? '#fff' : color
                                                }}
                                            >
                                                {count}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </>
                    )}
                </div>
            </section>

            {/* ════ SPOTLIGHT DYNAMIC FEATURED ARTICLE ════ */}
            {!isPageRoute && !isTopicRoute && activeCategory === 'All' && !searchQuery.trim() && featuredPost && (
                <section className="py-6" style={{ background: 'var(--bg)' }}>
                    <div className="container mx-auto px-6 max-w-6xl">
                        <div
                            className="relative overflow-hidden p-6 md:p-8 rounded-2xl border transition-[color,background-color,border-color,box-shadow,opacity,transform] duration-300"
                            style={{
                                background: 'var(--surface)',
                                borderColor: 'var(--card-border)',
                                borderLeft: '3.5px solid var(--gold)',
                                boxShadow: 'var(--shadow-sm)'
                            }}
                        >
                            <div className="flex flex-col md:flex-row gap-6 items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full" style={{ background: 'var(--gold-subtle)', color: 'var(--gold)', border: '1px solid var(--gold-border)' }}>
                                            <Flame size={13} /> Editor's Pick — Top Legal Guide
                                        </span>
                                        <span className="text-xs text-[var(--text-muted)]">
                                            {featuredPost.readTime}
                                        </span>
                                    </div>
                                    <h2
                                        className="text-2xl md:text-3xl font-serif font-bold mb-3 leading-snug"
                                        style={{ color: 'var(--text)', fontFamily: "Georgia, serif" }}
                                    >
                                        <Link to={`/blog/${featuredPost.slug}`} className="hover:text-[var(--accent)] transition-colors">
                                            {featuredPost.title}
                                        </Link>
                                    </h2>
                                    <p
                                        className="text-sm md:text-base leading-relaxed line-clamp-3 mb-5"
                                        style={{ color: 'var(--text-secondary)' }}
                                    >
                                        {stripHtml(featuredPost.heroIntro)}
                                    </p>
                                    <div className="flex items-center gap-3 mb-6">
                                        <img
                                            src="/images/hero/hero-md-shah-alam.webp"
                                            alt="Advocate Md. Shah Alam"
                                            className="w-8 h-8 rounded-full object-cover border-2 border-[var(--gold)] flex-shrink-0"
                                            loading="lazy"
                                            width="32"
                                            height="32"
                                            style={{ objectPosition: 'center top' }}
                                        />
                                        <div>
                                            <p className="text-xs font-bold" style={{ color: 'var(--text)' }}>Adv. Md. Shah Alam</p>
                                            {(featuredPost.lastModified || featuredPost.publishedDate) && (
                                                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                                                    {formatBdDate(
                                                        (parseBdDate(featuredPost.lastModified)?.getTime() || 0) > (parseBdDate(featuredPost.publishedDate)?.getTime() || 0)
                                                            ? featuredPost.lastModified
                                                            : featuredPost.publishedDate,
                                                        'en-GB',
                                                        { day: 'numeric', month: 'short', year: 'numeric' }
                                                    )}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                    <Link
                                        to={`/blog/${featuredPost.slug}`}
                                        className="inline-flex items-center gap-2 text-sm font-bold px-6 py-3 rounded-xl text-white shadow-md transition-[color,background-color,border-color,box-shadow,opacity,transform]"
                                        style={{ background: 'var(--btn-primary-bg)' }}
                                    >
                                        Read Full Legal Guide <ChevronRight size={18} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* ════ MAIN ARTICLES GRID ════ */}
            <section className="py-10 pb-24" style={{ background: 'var(--bg)' }}>
                <div className="container mx-auto px-6 max-w-6xl">
                    {/* ── Sort & Results Control Bar ── */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 pb-4 border-b" style={{ borderColor: 'var(--card-border)' }}>
                        <div className="flex items-center gap-2">
                            <span className="text-sm md:text-base font-bold" style={{ color: 'var(--text)' }}>
                                {isTopicRoute && topicObj
                                    ? topicObj.en
                                    : (isPageRoute && pageNum >= 2
                                        ? `Archive Page ${pageNum} of ${totalArchivePages}`
                                        : (activeCategory === 'All' ? 'All Legal Guides' : activeCategory))}
                            </span>
                            <span className="text-xs px-2.5 py-0.5 rounded-full font-bold" style={{ background: 'var(--accent-subtle)', color: 'var(--accent)' }}>
                                {filtered.length} Articles
                            </span>
                        </div>

                        {/* Sort Switcher */}
                        {!isPageRoute && !isTopicRoute && (
                            <div className="flex items-center gap-1.5 p-1 rounded-xl border" style={{ background: 'var(--surface)', borderColor: 'var(--card-border)' }}>
                                <button
                                    onClick={() => setSortBy('recent')}
                                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-[color,background-color,border-color,box-shadow,opacity,transform] ${sortBy === 'recent' ? 'bg-[var(--btn-primary-bg)] text-white shadow-sm' : 'text-[var(--text-secondary)] hover:text-[var(--text)]'}`}
                                >
                                    <Sparkles size={13} /> Newest First
                                </button>
                                <button
                                    onClick={() => setSortBy('popular')}
                                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-[color,background-color,border-color,box-shadow,opacity,transform] ${sortBy === 'popular' ? 'bg-[var(--btn-primary-bg)] text-white shadow-sm' : 'text-[var(--text-secondary)] hover:text-[var(--text)]'}`}
                                >
                                    <Flame size={13} /> Most Popular
                                </button>
                            </div>
                        )}
                    </div>

                    {displayedPosts.length === 0 ? (
                        <div className="text-center py-20 rounded-2xl border" style={{ background: 'var(--surface)', borderColor: 'var(--card-border)', color: 'var(--text-muted)' }}>
                            <BookOpen size={48} className="mx-auto mb-4 text-[var(--accent)] opacity-50" />
                            <h3 className="text-lg font-bold mb-2">No Legal Guides Found</h3>
                            <p className="text-sm mb-4">Try searching with a different legal term or keyword.</p>
                            <button
                                onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                                className="px-5 py-2 rounded-lg text-xs font-bold text-white bg-[var(--accent)] shadow-md transition-[color,background-color,border-color,box-shadow,opacity,transform] hover:scale-105"
                            >
                                View All Articles
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {displayedPosts.slice(0, 6).map((post, idx) => (
                                    <BlogCardEn
                                        key={post.slug}
                                        post={post}
                                        isRecent={!isPageRoute && !isTopicRoute && sortBy === 'recent' ? idx < POSTS_PER_PAGE : false}
                                        isPopular={!isPageRoute && !isTopicRoute && sortBy === 'popular' ? idx < POSTS_PER_PAGE : false}
                                    />
                                ))}
                            </div>

                            {displayedPosts.length > 6 && (
                                <>
                                    <div className="my-8">
                                        <AdSenseAd
                                            key="blog-en-mid-grid"
                                            slot="9118178745"
                                            format="fluid"
                                            layout="in-article"
                                            labelText="Advertisement"
                                            minHeight={250}
                                        />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {displayedPosts.slice(6).map((post, idx) => (
                                            <BlogCardEn
                                                key={post.slug}
                                                post={post}
                                                isRecent={!isPageRoute && !isTopicRoute && sortBy === 'recent' ? (idx + 6) < POSTS_PER_PAGE : false}
                                                isPopular={!isPageRoute && !isTopicRoute && sortBy === 'popular' ? (idx + 6) < POSTS_PER_PAGE : false}
                                            />
                                        ))}
                                    </div>
                                </>
                            )}

                            {/* ── Load More Button (Index only) ── */}
                            {!isPageRoute && !isTopicRoute && visibleCount < filtered.length && (
                                <div className="mt-10 text-center">
                                    <button
                                        onClick={() => setVisibleCount(v => v + POSTS_PER_PAGE)}
                                        className="inline-flex items-center gap-2 px-8 py-3 rounded-2xl text-sm font-bold border transition-[color,background-color,border-color,box-shadow,opacity,transform] hover:scale-105 hover:shadow-lg"
                                        style={{
                                            background: 'var(--surface)',
                                            color: 'var(--accent)',
                                            borderColor: 'var(--accent)',
                                        }}
                                    >
                                        <BookOpen size={16} />
                                        Load More Articles ({filtered.length - visibleCount} remaining)
                                    </button>
                                    <p className="text-xs mt-3" style={{ color: 'var(--text-muted)' }}>
                                        Showing {Math.min(visibleCount, filtered.length)} of {filtered.length} legal guides
                                    </p>
                                </div>
                            )}

                            {/* ── Real Crawlable Archive Pagination Links ── */}
                            {!isTopicRoute && totalArchivePages > 1 && (
                                <nav aria-label="Pagination" className="mt-10 flex flex-wrap justify-center items-center gap-2">
                                    {Array.from({ length: totalArchivePages }, (_, i) => {
                                        const n = i + 1;
                                        const href = n === 1 ? '/blog' : `/blog/page/${n}`;
                                        const current = isPageRoute ? pageNum === n : n === 1;
                                        return (
                                            <Link
                                                key={n}
                                                to={href}
                                                aria-current={current ? 'page' : undefined}
                                                className="px-3.5 py-2 rounded-lg text-xs font-bold border transition-colors"
                                                style={current
                                                    ? { background: '#132A4A', color: '#FFFFFF', borderColor: '#132A4A' }
                                                    : { background: 'var(--surface)', color: 'var(--accent)', borderColor: 'var(--card-border)' }}
                                            >
                                                {n}
                                            </Link>
                                        );
                                    })}
                                </nav>
                            )}
                        </>
                    )}

                    {/* ════ HUB AD 2: MULTIPLEX BOTTOM GRID ════ */}
                    <div className="mt-12">
                        <AdSenseAd
                            key="blog-en-hub-grid"
                            slot="3667074343"
                            format="autorelaxed"
                            responsive={true}
                            labelText="Sponsored Content"
                            minHeight={280}
                        />
                    </div>

                    <div className="mt-8">
                        <LocalAreasStrip lang="en" />
                    </div>

                    {/* Language Switch Footer */}
                    <div className="mt-10 text-center">
                        <Link
                            to="/bn/blog"
                            className="inline-flex items-center gap-2 text-sm font-bold px-6 py-3 rounded-2xl border transition-[color,background-color,border-color,box-shadow,opacity,transform] hover:bg-[var(--accent-subtle)] shadow-sm"
                            style={{ color: 'var(--accent)', borderColor: 'var(--accent)', fontFamily: "var(--font-bn), 'Noto Serif Bengali', sans-serif" }}
                        >
                            বাংলা আইনি জ্ঞান কেন্দ্র ও ব্লগ দেখুন
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Blog;
