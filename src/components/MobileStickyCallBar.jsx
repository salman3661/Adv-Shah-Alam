import React from 'react';
import { Phone } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { resolveArea } from '../lib/cta-tracking';

const SERVICE_OR_LOCAL_RX = /^\/(?:bn\/)?(?:services\/[^/]+|(?:uttara|gulshan|banani|bashundhara-ra|turag|dakshinkhan|airport|mirpur)-lawyer)\/?$/;

export function isStickyCallBarRoute(pathname = '') {
  return SERVICE_OR_LOCAL_RX.test(String(pathname || ''));
}

export function isLocalLandingRoute(pathname = '') {
  return /^\/(?:bn\/)?(?:uttara|gulshan|banani|bashundhara-ra|turag|dakshinkhan|airport|mirpur)-lawyer\/?$/.test(String(pathname || ''));
}

/**
 * MobileStickyCallBar — Mobile-only bottom sticky call bar (h=56px + safe-area padding).
 * Strictly rendered ONLY on service pages and local landing pages — NEVER on blog/article pages.
 */
export default function MobileStickyCallBar() {
  const { pathname } = useLocation();
  if (!isStickyCallBarRoute(pathname)) return null;

  const isBn = pathname.startsWith('/bn/');
  const isLocal = isLocalLandingRoute(pathname);
  const area = isLocal ? resolveArea(null, pathname) : '';

  return (
    <>
      <style>{`
        .mobile-sticky-call-bar {
          display: none;
        }
        @media (max-width: 768px) {
          .mobile-sticky-call-bar {
            display: flex;
            position: fixed;
            left: 0;
            right: 0;
            bottom: 0;
            z-index: 2147483635;
            min-height: 56px;
            padding: 8px 16px calc(8px + env(safe-area-inset-bottom, 0px));
            background: #0A1424;
            border-top: 1px solid rgba(204, 168, 86, 0.35);
            box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.35);
            align-items: center;
            justify-content: center;
          }
          .mobile-sticky-call-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            width: 100%;
            max-width: 440px;
            height: 40px;
            border-radius: 9999px;
            background: #163A70;
            border: 1px solid rgba(147, 197, 253, 0.4);
            color: #FFFFFF;
            font-size: 0.95rem;
            font-weight: 700;
            text-decoration: none;
            letter-spacing: 0.01em;
          }
          .mobile-sticky-call-btn:active {
            transform: scale(0.98);
          }
        }
      `}</style>
      <div
        className="mobile-sticky-call-bar google-anno-skip"
        data-sticky-call-bar="true"
        role="region"
        aria-label={isBn ? 'মোবাইল কল বার' : 'Mobile Call Bar'}
      >
        <a
          href="tel:+8801712655546"
          className="mobile-sticky-call-btn"
          data-cta="sticky_call_bar"
          data-source="sticky_bar"
          data-placement="sticky_bar"
          {...(area ? { 'data-area': area } : {})}
          aria-label={isBn ? 'ফোন করুন +880 1712-655546' : 'Call now +880 1712-655546'}
        >
          <Phone size={18} aria-hidden="true" />
          <span>{isBn ? 'ফোন করুন' : 'Call now'}</span>
          <span style={{ opacity: 0.9, fontSize: '0.82rem', fontWeight: 500 }}>+880 1712-655546</span>
        </a>
      </div>
    </>
  );
}
