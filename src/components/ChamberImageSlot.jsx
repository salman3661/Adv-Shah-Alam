import React from 'react';
import { CHAMBER_IMAGE_FILES } from '../data/chamberImages';

/**
 * ChamberImageSlot — Zero-CLS image slot for local landing pages & service pages.
 * Renders a real <img> if public/images/chamber/<filename> exists in the build manifest;
 * otherwise renders a styled architectural chamber silhouette placeholder (never a broken <img>).
 */
export default function ChamberImageSlot({ slot, isBn = false, slotRole = 'hero', className = '' }) {
  if (!slot) return null;
  const alt = isBn ? slot.altBn : slot.altEn;
  const caption = isBn ? slot.captionBn : slot.captionEn;
  const hasRealImage = CHAMBER_IMAGE_FILES.has(slot.filename);
  const src = `/images/chamber/${slot.filename}`;

  return (
    <figure
      className={`rounded-xl overflow-hidden border ${className}`}
      style={{ background: 'var(--card-bg)', borderColor: 'var(--card-border)' }}
      data-image-slot={slot.filename}
      data-slot-role={slotRole}
      data-slot-state={hasRealImage ? 'real' : 'placeholder'}
      data-width={String(slot.width)}
      data-height={String(slot.height)}
      data-alt={alt}
    >
      <div
        className="w-full relative overflow-hidden"
        style={{
          aspectRatio: slot.aspectRatio || `${slot.width} / ${slot.height}`,
          background: 'linear-gradient(135deg, #0B162C 0%, #162B4D 55%, #1E3A5F 100%)',
        }}
      >
        {hasRealImage ? (
          <img
            src={src}
            alt={alt}
            width={slot.width}
            height={slot.height}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover block"
          />
        ) : (
          <div
            role="img"
            aria-label={alt}
            className="w-full h-full flex flex-col items-center justify-center p-6 text-center select-none"
          >
            <svg
              width={slot.width}
              height={slot.height}
              viewBox="0 0 240 120"
              aria-hidden="true"
              className="w-40 h-20 mb-3 opacity-85"
              style={{ maxWidth: '160px', maxHeight: '80px' }}
            >
              {/* Stylized classical law chamber pillars & scales silhouette */}
              <rect x="20" y="98" width="200" height="8" rx="2" fill="#CCA856" fillOpacity="0.85" />
              <polygon points="120,16 32,44 208,44" fill="none" stroke="#CCA856" strokeWidth="3" />
              <rect x="48" y="48" width="12" height="46" rx="1" fill="#E2E8F0" fillOpacity="0.7" />
              <rect x="86" y="48" width="12" height="46" rx="1" fill="#E2E8F0" fillOpacity="0.7" />
              <rect x="142" y="48" width="12" height="46" rx="1" fill="#E2E8F0" fillOpacity="0.7" />
              <rect x="180" y="48" width="12" height="46" rx="1" fill="#E2E8F0" fillOpacity="0.7" />
              <circle cx="120" cy="68" r="10" fill="none" stroke="#CCA856" strokeWidth="2.5" />
              <line x1="120" y1="54" x2="120" y2="86" stroke="#CCA856" strokeWidth="2" />
            </svg>
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-amber-200">
              {isBn ? 'অ্যাডভোকেট মো. শাহ আলম ল চেম্বার' : 'Advocate Md. Shah Alam Law Chamber'}
            </p>
            <p className="text-xs text-slate-300 mt-1 max-w-md">{caption}</p>
          </div>
        )}
      </div>
      <figcaption className="px-4 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2" style={{ color: 'var(--text-secondary)' }}>
        <span>{caption}</span>
        <span className="opacity-70">{isBn ? 'উত্তরা সেক্টর ১২ ও জজ কোর্ট, ঢাকা' : 'Uttara Sector 12 & Judge Court, Dhaka'}</span>
      </figcaption>
    </figure>
  );
}
