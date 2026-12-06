import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Calendar, ArrowRight, Phone, MessageCircle, Scale } from 'lucide-react';
import { CHAMBER_UPDATES } from '../data/chamberUpdates';
import { telLink, waLink } from '../data/contactInfo';
import { SITE_BASE } from '../seo/entity';

export default function UpdatesPage({ lang = 'en' }) {
  const isBn = lang === 'bn';
  const pagePath = isBn ? '/bn/updates' : '/updates';
  const pageUrl = `${SITE_BASE}${pagePath}`;
  const homeHref = isBn ? '/' : '/en';
  const homeLabel = isBn ? 'হোম' : 'Home';
  const pageTitle = isBn
    ? 'চেম্বার আপডেট ও আইনি নোট | অ্যাডভোকেট মো. শাহ আলম'
    : 'Chamber Updates & Legal Notes | Advocate Md. Shah Alam';
  const metaDesc = isBn
    ? 'অ্যাডভোকেট মো. শাহ আলম ল চেম্বারের সাম্প্রতিক আইনি পর্যবেক্ষণ, প্রক্রিয়াগত পরামর্শ, চেম্বারের সময়সূচি ও উত্তর ঢাকা আইনি সেবার হালনাগাদ তথ্য।'
    : 'Recent legal procedure notes, chamber hours, and practice advisories from Advocate Md. Shah Alam Law Chamber in Uttara Sector 12 and Judge Court, Dhaka.';
  const h1 = isBn
    ? 'চেম্বার আপডেট ও আইনি প্রক্রিয়া নোট'
    : 'Chamber Updates & Legal Procedure Notes';
  const subtitle = isBn
    ? 'আমাদের উত্তরা সেক্টর ১২ ও ঢাকা জজ কোর্ট চেম্বারের নিয়মিত আইনি পর্যবেক্ষণ, কাগজপত্র প্রস্তুতি ও সেবার হালনাগাদ তথ্য।'
    : 'Practical procedural notes, document checklists, and chamber advisories from our Uttara Sector 12 and Dhaka Judge Court practice.';

  const bnFontStyle = isBn ? { fontFamily: "var(--font-bn), 'Noto Serif Bengali', sans-serif" } : {};

  return (
    <div className="min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8" style={{ color: 'var(--text)', ...bnFontStyle }}>
      <Helmet>
        <html lang={isBn ? 'bn' : 'en'} />
        <title>{pageTitle}</title>
        <meta name="description" content={metaDesc} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={pageUrl} />
        <link rel="alternate" hrefLang="en" href={`${SITE_BASE}/updates`} />
        <link rel="alternate" hrefLang="bn" href={`${SITE_BASE}/bn/updates`} />
        <link rel="alternate" hrefLang="x-default" href={`${SITE_BASE}/updates`} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={metaDesc} />
        <meta property="og:url" content={pageUrl} />
      </Helmet>

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Visible Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link to={homeHref} className="hover:underline" style={{ color: 'var(--accent)' }}>
                {homeLabel}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold" style={{ color: 'var(--text)' }}>
              {isBn ? 'চেম্বার আপডেট' : 'Chamber Updates'}
            </li>
          </ol>
        </nav>

        {/* Page Header */}
        <header className="rounded-xl p-6 sm:p-8 border" style={{ background: 'var(--card-bg)', borderColor: 'var(--card-border)' }}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              <Scale size={15} aria-hidden="true" />
              {isBn ? 'চেম্বার ডিসপ্যাচ · উত্তরা ও জজ কোর্ট, ঢাকা' : 'Chamber Dispatch · Uttara & Judge Court, Dhaka'}
            </span>
            <Link
              to={isBn ? '/updates' : '/bn/updates'}
              className="text-xs font-semibold underline"
              style={{ color: 'var(--accent)' }}
            >
              {isBn ? 'Read in English' : 'বাংলায় পড়ুন'}
            </Link>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight mb-3">{h1}</h1>
          <p className="text-base leading-relaxed mb-2" style={{ color: 'var(--text-secondary)' }}>
            {subtitle}
          </p>
          <p className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
            {isBn ? 'সর্বশেষ হালনাগাদ: ৬ ডিসেম্বর ২০২৬' : 'Last updated: December 6, 2026'}
          </p>
        </header>

        {/* Clean list of updates (no pagination, no newsletter form) */}
        <section aria-label={isBn ? 'সাম্প্রতিক আপডেট তালিকা' : 'Recent Chamber Updates'} className="space-y-6">
          {CHAMBER_UPDATES.map((entry) => {
            const copy = isBn ? entry.bn : entry.en;
            return (
              <article
                key={entry.id}
                id={entry.id}
                className="rounded-xl p-6 sm:p-8 border space-y-4"
                style={{ background: 'var(--card-bg)', borderColor: 'var(--card-border)' }}
              >
                <div className="flex items-center gap-2 text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                  <Calendar size={14} aria-hidden="true" />
                  <time dateTime={entry.date}>{entry.date}</time>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold leading-snug">{copy.title}</h2>

                <div className="space-y-3 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {copy.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <div className="pt-3 border-t flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4" style={{ borderColor: 'var(--card-border)' }}>
                  <Link
                    to={copy.relatedPost.to}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold hover:underline"
                    style={{ color: 'var(--accent)' }}
                  >
                    <span>{copy.relatedPost.label}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>

                  <div className="flex flex-wrap gap-2">
                    <a
                      href={telLink()}
                      data-cta={`updates_call_${entry.id}`}
                      data-placement="updates-entry"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors"
                      style={{ borderColor: 'var(--card-border)', background: 'var(--surface)' }}
                    >
                      <Phone size={14} aria-hidden="true" />
                      <span>{isBn ? 'কল: ০১৭১২-৬৫৫৫৪৬' : 'Call +880 1712-655546'}</span>
                    </a>
                    <a
                      href={waLink(copy.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cta={`updates_whatsapp_${entry.id}`}
                      data-placement="updates-entry"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors"
                    >
                      <MessageCircle size={14} aria-hidden="true" />
                      <span>{isBn ? 'হোয়াটসঅ্যাপ পরামর্শ' : 'WhatsApp Consultation'}</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </div>
  );
}
