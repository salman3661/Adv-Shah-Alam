import React, { useState } from 'react';
import { Calculator, CheckSquare, Square, ExternalLink, Clock, Landmark } from 'lucide-react';

/**
 * Zero-CLS interactive utility widget for service money pages (v15.6).
 * Supports:
 *   - Interactive statutory fee / timeline estimator (radio/pill options)
 *   - Interactive document readiness checklist with live progress counter
 *   - Official Bangladesh government portal link
 */
export default function ServiceInteractiveTool({ tool, isBn = false }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [checked, setChecked] = useState({});

  if (!tool) return null;

  const options = Array.isArray(tool.options) ? tool.options : [];
  const activeOption = options[selectedIdx] || options[0] || null;
  const checklist = Array.isArray(tool.checklist) ? tool.checklist : [];
  const checkedCount = checklist.filter((_, idx) => Boolean(checked[idx])).length;
  const bnFontStyle = isBn ? { fontFamily: "var(--font-bn), 'Noto Serif Bengali', sans-serif" } : {};

  const toggleItem = (idx) => {
    setChecked((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section
      className="py-10 border-b"
      aria-label={tool.title}
      style={{ background: 'var(--bg)', borderColor: 'var(--card-border)' }}
    >
      <div className="container mx-auto px-6 max-w-5xl">
        <div
          className="rounded-2xl border p-6 md:p-7"
          style={{
            background: 'var(--surface)',
            borderColor: 'var(--card-border)',
            boxShadow: '0 12px 32px -18px rgba(15,23,42,0.18)',
          }}
        >
          <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
            <div>
              <span
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider mb-1.5"
                style={{ color: 'var(--accent)', ...bnFontStyle }}
              >
                <Calculator size={14} aria-hidden="true" />
                {isBn ? 'ইন্টারেক্টিভ আইনি টুল ও চেকলিস্ট (২০২৬)' : 'Interactive Legal Estimator & Checklist (2026)'}
              </span>
              <h2
                className="text-xl md:text-2xl font-serif font-bold m-0"
                style={{
                  color: 'var(--text)',
                  fontFamily: isBn ? "var(--font-bn), 'Noto Serif Bengali', sans-serif" : 'Georgia, serif',
                }}
              >
                {tool.title}
              </h2>
              {tool.subtitle && (
                <p className="text-sm mt-1.5 mb-0" style={{ color: 'var(--text-secondary)', ...bnFontStyle }}>
                  {tool.subtitle}
                </p>
              )}
            </div>

            {tool.portalUrl && (
              <a
                href={tool.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border transition-opacity hover:opacity-90"
                style={{
                  background: '#132A4A',
                  color: '#FFFFFF',
                  borderColor: 'rgba(201,162,39,0.45)',
                  textDecoration: 'none',
                  ...bnFontStyle,
                }}
              >
                <Landmark size={14} aria-hidden="true" />
                <span>{tool.portalLabel || (isBn ? 'অফিসিয়াল সরকারি পোর্টাল' : 'Official Government Portal')}</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Left: Interactive Fee & Timeline Estimator */}
            {options.length > 0 && (
              <div
                className="p-5 rounded-xl border"
                style={{ background: 'var(--bg)', borderColor: 'var(--card-border)' }}
              >
                <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--accent)', ...bnFontStyle }}>
                  {tool.estimatorLabel || (isBn ? 'আপনার পরিস্থিতি নির্বাচন করুন' : 'Select Your Scenario')}
                </p>
                <div className="flex flex-wrap gap-2 mb-4" role="tablist" aria-label={tool.estimatorLabel || 'Scenario'}>
                  {options.map((opt, idx) => {
                    const isActive = idx === selectedIdx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelectedIdx(idx)}
                        className="px-3 py-2 rounded-lg text-xs font-semibold border cursor-pointer transition-colors"
                        style={{
                          background: isActive ? 'var(--accent)' : 'var(--surface)',
                          color: isActive ? '#FFFFFF' : 'var(--text)',
                          borderColor: isActive ? 'var(--accent)' : 'var(--card-border)',
                          ...bnFontStyle,
                        }}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {activeOption && (
                  <div
                    className="rounded-xl p-4 border space-y-2.5"
                    style={{
                      background: 'var(--surface)',
                      borderColor: 'var(--card-border)',
                      borderLeft: '3.5px solid var(--gold)',
                    }}
                  >
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <span className="font-semibold" style={{ color: 'var(--text-secondary)', ...bnFontStyle }}>
                        {isBn ? 'সরকারি ফি / কোর্ট ফি:' : 'Statutory / Govt Fee:'}
                      </span>
                      <span className="font-bold text-right" style={{ color: 'var(--text)', ...bnFontStyle }}>
                        {activeOption.fee}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <span className="font-semibold inline-flex items-center gap-1" style={{ color: 'var(--text-secondary)', ...bnFontStyle }}>
                        <Clock size={13} aria-hidden="true" />
                        {isBn ? 'আনুমানিক সময়:' : 'Typical Timeline:'}
                      </span>
                      <span className="font-bold text-right" style={{ color: 'var(--accent)', ...bnFontStyle }}>
                        {activeOption.timeline}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <span className="font-semibold" style={{ color: 'var(--text-secondary)', ...bnFontStyle }}>
                        {isBn ? 'সংশ্লিষ্ট দপ্তর / আদালত:' : 'Competent Office / Court:'}
                      </span>
                      <span className="font-semibold text-right" style={{ color: 'var(--text)', ...bnFontStyle }}>
                        {activeOption.office}
                      </span>
                    </div>
                    {activeOption.note && (
                      <p className="text-xs leading-relaxed pt-2 border-t m-0" style={{ color: 'var(--text-secondary)', borderColor: 'var(--card-border)', ...bnFontStyle }}>
                        {activeOption.note}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Right: Interactive Document Readiness Checklist */}
            {checklist.length > 0 && (
              <div
                className="p-5 rounded-xl border"
                style={{ background: 'var(--bg)', borderColor: 'var(--card-border)' }}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <p className="text-xs font-bold uppercase tracking-wider m-0" style={{ color: 'var(--gold)', ...bnFontStyle }}>
                    {tool.checklistLabel || (isBn ? 'কাগজপত্র প্রস্তুতি চেকলিস্ট' : 'Document Readiness Checklist')}
                  </p>
                  <span
                    className="text-xs font-bold px-2.5 py-0.5 rounded-full"
                    style={{ background: 'var(--surface)', color: 'var(--accent)', border: '1px solid var(--card-border)', ...bnFontStyle }}
                  >
                    {checkedCount}/{checklist.length} {isBn ? 'প্রস্তুত' : 'ready'}
                  </span>
                </div>
                <ul className="space-y-2 m-0 p-0 list-none">
                  {checklist.map((item, idx) => {
                    const done = Boolean(checked[idx]);
                    return (
                      <li key={idx}>
                        <button
                          type="button"
                          onClick={() => toggleItem(idx)}
                          aria-pressed={done}
                          className="w-full text-left flex items-start gap-2.5 p-2 rounded-lg border cursor-pointer transition-colors"
                          style={{
                            background: done ? 'rgba(22,163,74,0.08)' : 'var(--surface)',
                            borderColor: done ? 'rgba(22,163,74,0.35)' : 'var(--card-border)',
                            color: 'var(--text-secondary)',
                            ...bnFontStyle,
                          }}
                        >
                          {done ? (
                            <CheckSquare size={16} className="flex-shrink-0 mt-0.5" style={{ color: '#16A34A' }} aria-hidden="true" />
                          ) : (
                            <Square size={16} className="flex-shrink-0 mt-0.5" style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
                          )}
                          <span className="text-xs leading-snug" style={{ textDecoration: done ? 'line-through' : 'none' }}>
                            {item}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
