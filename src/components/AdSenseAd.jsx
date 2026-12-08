import React, { useEffect, useRef, useState } from 'react';

/**
 * AdSenseAd — production Google AdSense unit.
 *
 * Props:
 *  slot         — Ad unit slot ID
 *  format       — 'auto' | 'fluid' | 'autorelaxed'
 *  layout       — 'in-article' | ''
 *  layoutKey    — layout key for in-feed units
 *  responsive   — boolean (default true)
 *  className    — extra CSS class
 *  style        — extra inline style
 *  label        — boolean (default true) — show "বিজ্ঞাপন" / "Advertisement"
 *  labelText    — override label text
 *  minHeight    — px reserved for the unit BEFORE it fills (prevents CLS when the ad paints). 0 = none.
 *  densityGroup — units in the same group are never requested closer than MIN_GAP_VH of a viewport
 *                 to each other ('content' = in-article column, 'rail' = sidebar). Prevents two ads
 *                 occupying one screen of the same column (keeps ad density low for Core Web Vitals).
 *
 * Publisher ID: ca-pub-1781126556775676
 */

const PUB_ID = 'ca-pub-1781126556775676';

const AdSenseAd = ({
    slot,
    format = 'auto',
    layout = '',
    responsive = true,
    className = '',
    style = {},
    label = true,
    labelText = 'Advertisement',
    layoutKey = '',
    minHeight = 0,
    mobileMinHeight = 0,
    densityGroup = null,
}) => {
    const wrapRef = useRef(null);
    const adRef = useRef(null);
    const pushed = useRef(false);
    const [stateObj, setStateObj] = useState({ slot, status: 'idle' });
    const state = stateObj.slot === slot ? stateObj.status : 'idle';

    useEffect(() => {
        pushed.current = false;
        const host = typeof window !== 'undefined' ? window.location.hostname : '';
        if (host && host !== 'www.advmdshahalam.me' && host !== 'advmdshahalam.me') {
            return;
        }
        const el = adRef.current;
        const wrap = wrapRef.current;
        if (!slot || !el || !wrap) return;

        let cancelled = false;

        let widthRetries = 0;
        const push = () => {
            if (cancelled || pushed.current || el.getAttribute('data-adsbygoogle-status')) return;
            // Ensure container has computed a non-zero responsive screen width before requesting ad size
            if (wrap.offsetWidth === 0) {
                if (widthRetries < 12) {
                    widthRetries += 1;
                    requestAnimationFrame(() => {
                        if (!cancelled && !pushed.current) push();
                    });
                }
                return;
            }
            pushed.current = true;
            wrap.setAttribute('data-ad-requested', '1');
            try {
                if (typeof window.__ensureAdSenseLoaded === 'function') {
                    window.__ensureAdSenseLoaded();
                }
                (window.adsbygoogle = window.adsbygoogle || []).push({});
            } catch {
                // Ignore if script hasn't attached handler yet; adsbygoogle.js drains queued pushes on load
            }
        };

        // Track fill status accurately for accessibility while keeping reserved height (Zero-CLS)
        const mo = typeof MutationObserver !== 'undefined'
            ? new MutationObserver(() => {
                const st = el.getAttribute('data-ad-status');
                if (st === 'unfilled') setStateObj({ slot, status: 'unfilled' });
                else if (st === 'filled') setStateObj({ slot, status: 'filled' });
            })
            : null;
        if (mo) mo.observe(el, { attributes: true, attributeFilter: ['data-ad-status'] });

        // Request ads well before they scroll into view (1800px lookahead)
        if (typeof IntersectionObserver === 'undefined') {
            push();
            return () => {
                cancelled = true;
                if (mo) mo.disconnect();
            };
        }
        const io = new IntersectionObserver((entries) => {
            if (entries.some((e) => e.isIntersecting)) {
                push();
                io.disconnect();
            }
        }, { rootMargin: '1800px 0px' });
        io.observe(wrap);
        return () => {
            cancelled = true;
            io.disconnect();
            if (mo) mo.disconnect();
            wrap.removeAttribute('data-ad-requested');
            pushed.current = false;
        };
    }, [slot]);

    const isUnfilled = state === 'unfilled';
    const resolvedDesktopMin = minHeight > 0 ? Math.max(250, minHeight) : 250;
    const resolvedMobileMin = mobileMinHeight > 0 ? Math.max(250, mobileMinHeight) : 250;
    const labelHeight = label ? 18 : 0;
    const totalMobileHeight = resolvedMobileMin + labelHeight;
    const totalDesktopHeight = resolvedDesktopMin + labelHeight;

    const {
        margin: _ignoredMargin,
        marginBottom: _ignoredMarginBottom,
        borderRadius: _ignoredRadius,
        border: _ignoredBorder,
        background: _ignoredBg,
        boxShadow: _ignoredShadow,
        padding: _ignoredPadding,
        ...cleanStyle
    } = style || {};

    return (
        <div
            className="ad-slot-lock"
            style={{
                display: 'grid',
                gridTemplateRows: `var(--ad-lock-h-mobile, ${totalMobileHeight}px)`,
                width: '100%',
                maxWidth: '100%',
                margin: '1rem auto 1.25rem',
                padding: 0,
                clear: 'both',
                overflow: 'hidden',
                contain: 'layout paint',
                boxSizing: 'border-box',
                '--ad-lock-h-mobile': `${totalMobileHeight}px`,
                '--ad-lock-h-desktop': `${totalDesktopHeight}px`,
            }}
        >
            <div
                ref={wrapRef}
                className={`adsense-wrapper ad-slot-reserved ${className}`}
                aria-hidden={isUnfilled ? 'true' : undefined}
                data-ad-status-wrapper={state}
                {...(densityGroup ? { 'data-ad-group': densityGroup } : {})}
                style={{
                    display: 'grid',
                    gridTemplateRows: label ? `18px ${resolvedMobileMin}px` : `${resolvedMobileMin}px`,
                    alignItems: 'start',
                    justifyItems: 'center',
                    textAlign: 'center',
                    margin: 0,
                    padding: 0,
                    width: '100%',
                    maxWidth: '100%',
                    clear: 'both',
                    overflow: 'hidden',
                    contain: 'layout paint',
                    boxSizing: 'border-box',
                    background: 'transparent',
                    border: 'none',
                    boxShadow: 'none',
                    '--ad-min-h-mobile': `${totalMobileHeight}px`,
                    '--ad-min-h-desktop': `${totalDesktopHeight}px`,
                    '--ad-slot-inner-mobile': `${resolvedMobileMin}px`,
                    '--ad-slot-inner-desktop': `${resolvedDesktopMin}px`,
                    minHeight: `var(--ad-min-h-mobile)`,
                    height: `var(--ad-min-h-mobile)`,
                    maxHeight: `var(--ad-min-h-mobile)`,
                    ...cleanStyle,
                }}
            >
                {label && (
                    <div
                        aria-hidden={isUnfilled ? 'true' : undefined}
                        style={{
                            fontSize: '0.625rem',
                            letterSpacing: '0.07em',
                            textTransform: 'uppercase',
                            color: 'var(--text-muted, #64748b)',
                            marginBottom: '4px',
                            opacity: isUnfilled ? 0 : 0.75,
                            visibility: isUnfilled ? 'hidden' : 'visible',
                            height: '14px',
                            lineHeight: '14px',
                            width: '100%',
                        }}
                    >
                        {labelText}
                    </div>
                )}
                <div
                    className="ad-slot-frame"
                    style={{
                        width: '100%',
                        maxWidth: '100%',
                        height: '100%',
                        maxHeight: '100%',
                        overflow: 'hidden',
                        contain: 'layout paint',
                    }}
                >
                    <ins
                        ref={adRef}
                        className="adsbygoogle"
                        style={{
                            display: 'block',
                            textAlign: 'center',
                            width: '100%',
                            maxWidth: '100%',
                            // The ad library resizes the <ins> when the creative arrives
                            // (measured: 250px -> 301px on /blog/anticipatory-bail-bangladesh),
                            // which pushed everything below it down by 51px. Let the unit fill
                            // the locked frame instead of setting its own height, and clip the
                            // creative - a clipped ad is far better than a layout shift.
                            height: '100%',
                            maxHeight: '100%',
                            minHeight: '0',
                            position: 'relative',
                            overflow: 'hidden',
                            visibility: isUnfilled ? 'hidden' : 'visible',
                            opacity: isUnfilled ? 0 : 1,
                        }}
                        data-ad-client={PUB_ID}
                        data-ad-slot={slot}
                        data-ad-format={format}
                        data-full-width-responsive={format === 'auto' && responsive ? 'true' : undefined}
                        {...(layout ? { 'data-ad-layout': layout } : {})}
                        {...(layoutKey ? { 'data-ad-layout-key': layoutKey } : {})}
                    />
                </div>
            </div>
        </div>
    );
};

export default AdSenseAd;
