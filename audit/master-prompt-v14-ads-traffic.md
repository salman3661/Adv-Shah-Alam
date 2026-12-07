# master-prompt-v14 — advmdshahalam.me: ad inventory on local pages, money-page
# clusters for the 10 zero-ranking queries, IndexNow + honest lastmod
#
# PASTE THIS WHOLE FILE TO THE Antigravity build agent. Repo: Adv-Shah-Alam.
# Do not delete or rename any existing URL. Do not change the AdSense client id.
# Baseline to protect: sitemap 856 URLs all 200, redirects 48/48, parity 8/12
# (the 4 known client-side <title> overrides), max CLS 0.0258, SERP 5/15.

## GOAL
Earnings are $0.10 because Google sends almost no visitors - the site is fine.
Two code-side levers only:
  A) more ad inventory where intent is highest (16 local landing pages, 0 manual
     slots today) and less cannibalisation where slots already overlap;
  B) dedicated money pages + internal links + instant indexing for the 10
     commercial queries that currently rank nowhere.

## A) AD INVENTORY
1. Local landing pages (uttara-lawyer, gulshan-lawyer, banani-lawyer,
   bashundhara-ra-lawyer, turag-lawyer, dakshinkhan-lawyer, airport-lawyer,
   mirpur-lawyer, plus each bn/ twin = 16 pages) currently render ZERO manual ad
   slots. Add exactly 2 using the SAME component, unit ids and
   .adsense-wrapper.ad-slot-reserved markup the service pages use:
     slot 1: immediately after the "Quick Answer" block, above the H2 sections;
     slot 2: end of the article, before the footer CTA.
   Keep the reserved-height wrapper (minH 100 mobile / 250 desktop) so CLS stays 0.
   Do NOT add the sticky call bar to these pages beyond what exists, and do not
   add ads to /blog/*, /bn/blog/*, /updates, /bn/updates.
2. Do not reduce the existing slot counts (home 3, blog 2, service 4, EN post 4,
   BN post 2). Google already reports many of those elements as
   "unfill-optimized" (suppressed because units overlap), so more slots on those
   pages would cannibalise, not earn.
3. Extend scripts/qa/ with a new gate scripts/qa/ad-inventory.mjs that asserts
   per page type: home >= 3, service >= 4, blog >= 2, EN post >= 4, BN post >= 2,
   local >= 2, and every rendered ad element has a non-empty data-ad-slot.
   Wire it into npm run ci:qa as an 18th gate.
4. Add a visible "request a callback" form on local + service pages (name,
   phone, area, subject select, submit) that pushes the existing GA4 event
   local_consult_request and writes to a static confirmation state - leads are
   worth more to this practice than ad clicks. Keep it CLS-safe (reserved height).

## B) MONEY-PAGE CLUSTERS FOR THE 10 ZERO-RANKING QUERIES
For each query below create ONE dedicated EN money page plus its bn/ twin, with
the same structure the existing money posts use (1200+ words EN, 1000+ BN, 4-5
FAQs, FAQPage schema, hero, Quick Answer table, in-content links, sticky call
bar only on service/local pages):
   1. divorce lawyer in bangladesh        -> /services/divorce-lawyer (exists -
      verify it is indexed-worthy, add 300+ words of fresh 2026 content)
   2. supreme court lawyer bangladesh     -> /services/supreme-court-lawyer
   3. land registration lawyer dhaka      -> /services/land-lawyer + mutation
   4. nrb property registration bangladesh-> dedicated NRB service page
   5. power of attorney bangladesh nrb    -> dedicated POA service page
   6. police clearance certificate bangladesh from abroad -> /services/police-clearance
   7. tax lawyer bangladesh               -> /services/tax-lawyer (exists)
   8. আইনজীবী ঢাকা                         -> /services/lawyer-dhaka or a hub
   9. তালাক নোটিস                           -> /services/divorce-lawyer (BN) + post
  10. ভূমি রেজিস্ট্রেশন ঢাকা                 -> /services/land-lawyer (BN) + post
Rules: metaTitle <= 58 chars, metaDescription 150-160 chars, no keyword stuffing,
no duplicated paragraph blocks across the cluster (dupcheck gate must pass), and
each new page needs >= 3 inbound internal links from real pages (home, topic hub,
local pages, service pages) - not only from the sitemap.

## C) INDEXING SPEED + HONEST LASTMOD
1. IndexNow: generate a key, place the key file at the site root as
   /<key>.txt, and add a scripts/indexnow.mjs that reads sitemap.xml and POSTs
   every URL to https://api.indexnow.org/indexnow (batch 10000, header
   X-IndexNow-Key). Run it from the deploy script after every build, so the
   12 new URLs reach Bing within minutes instead of days.
2. lastmod honesty: the sitemap currently stamps old dates for most URLs
   (2026-11-14 x283, 2026-09-22 x94, 2026-07-12 x22). Only stamp a URL's lastmod
   when its content actually changed in that build - do not bulk-bump dates.
3. Add a visible "Last updated" line to the 20-30 highest-value money pages
   (bail, 138 dhara, land/mutation, divorce, tax, NRB, power of attorney,
   police clearance, all 12 local pages, /updates) and refresh each one with
   genuinely new 2026 material (a new statute, a new FAQ, updated court
   practice). A new section updates lastmod honestly and lifts CTR.

## D) ACCEPTANCE (must pass before you hand it back)
- npm run ci:qa green including the new ad-inventory gate
- sitemap still 856+ URLs, 0 non-200, redirects 48/48, no URL removed or renamed
- local pages: exactly 2 manual ad slots, each with data-ad-slot and reserved
  height, CLS still <= 0.10 in the cls-gate
- max CLS site-wide must not exceed 0.026 on /blog/topic/bail-law mobile
- every new money page: >= 1200 words EN / >= 1000 BN, 4-5 FAQs, FAQPage schema,
  hreflang EN<->BN + x-default pair, in sitemap.xml and hreflang-map.csv
- IndexNow script runs clean (exit 0) and prints the URL count it pushed
- GA4 events call_click, whatsapp_click, local_consult_request still fire
  (verify in Chromium: read the raw dataLayer array, the events are pushed in
  ARRAY form ["event", name, params] - do not read the .event key)
