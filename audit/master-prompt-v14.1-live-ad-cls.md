# master-prompt-v14.1 — advmdshahalam.me: live-ad CLS on the 16 local landing pages

## Why this exists
v14 is live and verified working (2 manual ad slots per local page, callback form,
GA4 events, 864-URL sitemap). But on the LIVE site, with real AdSense creatives
loading, the local pages shift content when the ads arrive. The v14 report said
"cls-gate 48/48 max 0.0000" and "all 16 local pages CLS <= 0.0001" - those numbers
were measured against the LOCAL build (dist), where no ad network exists, so no
ad creative ever inserts. On production the ads do insert and they push content.

## Measured on production, 6 Dec 2026, mobile 390x844, /uttara-lawyer
  after load (no scroll)              CLS 0.0021  (breadcrumb/meta only)
  after programmatic scroll to bottom  CLS 0.2539  <- the problem
  shift breakdown:
    0.0239  t=3864  SECTION (slot wrapper sizing)
    0.1659  t=4224  DIV + DIV + IFRAME   <- AdSense creative inserted into a manual slot
    0.0621  t=4428  DIV.google-auto-placed + DIV  <- Google auto-placed ad inserted
  The 0.2539 is entirely ad insertion. Real users scroll with a wheel or finger,
  but an ad response usually lands more than 500 ms after the scroll, so
  hadRecentInput is false and the shift is counted in real CLS too.
  Note: the shared desktop/mobile ad wrapper only reserves min-height 100 on
  mobile, while a mobile display creative is ~250 px tall, so the creative
  overflows the reservation and pushes everything below it.

## Fix (do this, nothing else)
1. Every manual ad slot on ALL page types must sit in a container whose height is
   fixed before the ad loads and cannot grow when it does:
     - keep the existing .adsense-wrapper.ad-slot-reserved class, and
     - on mobile give the wrapper a fixed height that fits the mobile creative
       (min-height 250px is the safe value for 300x250 / 320x50 units), or
     - better: wrap the slot in a grid row / fixed aspect-ratio box with
       overflow hidden and add "contain: layout paint" so an inserted iframe
       cannot move any sibling.
   Do this for the 2 local-page slots, the 4 service slots, the home/blog/post
   slots and the auto-placed container wrapper too - the auto-placed ad was the
   second-biggest contributor (0.0621).
2. Keep the reserved space visible (no content jumps into the gap): the wrapper
   must already occupy its final height at first paint.
3. Do NOT reduce the number of slots. v14's inventory is correct; the problem is
   the reservation, not the count.

## Acceptance (must be proven against PRODUCTION, not only the local build)
- On https://www.advmdshahalam.me/uttara-lawyer and /gulshan-lawyer and
  /bn/mirpur-lawyer, mobile 390x844: scroll to the bottom, wait 4 s for the ads to
  load, then read the cumulative CLS. It must be <= 0.05 (today it is ~0.25).
  Measure it the way a user experiences it: PerformanceObserver on
  layout-shift, summing entries where hadRecentInput is false.
- Same check on 1 service page, 1 EN post and 1 BN post.
- Add scripts/qa/live-ad-cls.mjs to CI so this can never regress: it must run
  against the deployed URL, not the local dist, and fail the build when CLS
  exceeds the threshold. If a CI step cannot reach production, make the gate
  report SKIP loudly instead of PASS.
- Keep all 18 existing gates green: sitemap 864 URLs all 200, redirects 48/48,
  parity 8/12 (the 4 known client-side title overrides), ad-inventory 26/26 with
  exactly 2 manual slots on each of the 16 local pages and unchanged slot
  counts elsewhere, callback form still submits and still pushes
  cta_click / consult_request / local_consult_request / form_submit, and the
  confirmation panel still renders "Your Callback Request Has Been Received".
- Ship as v14.1, merge to main, push, then re-verify on production yourself and
  report the measured numbers.
