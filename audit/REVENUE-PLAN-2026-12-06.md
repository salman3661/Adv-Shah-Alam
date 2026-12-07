# advmdshahalam.me — clicks & earnings plan (measured 6 Dec 2026, v13 live)

## Bottom line
$0.10 is an IMPRESSIONS problem, not a CTR problem and not an ads-code problem.
Ads are healthy on every page type. Google is simply sending almost nobody to the site.
Revenue = pageviews x page RPM x ads shown. Fix pageviews first; adding more ad
slots cannot fix a zero-impression site, and on the pages that already carry many
slot elements Google marks them unfill-optimized (it suppresses overlapping units),
so extra slots cannibalise instead of earning.

## What I measured on the live site today (no guessing)
AdSense client ca-pub-1781126556775676 loads on every page; ad requests fire in
0.5-2.4 s with no scroll or click; auto ads are ON (anchor + vignette + sodar
requests observed). Page-type ad inventory in the rendered DOM:

  page type      manual wrappers   ad elements   filled   unfill-optimized
  home                     3              11          8            3
  service page             4              11          5            5
  EN blog post             4              10          2            7
  BN blog post             2              10          4            5
  LOCAL landing page       0               8          5            5
  /updates                 0               -          -            -

Other checks: max CLS 0.0258 (no ad shift), local pages are genuinely unique
(13-18 pct text overlap, 0 shared headings -> no doorway-page risk), schema/GA4
all live, SERP 5 of 15 tracked queries ranking -> 10 commercial queries rank NOWHERE.

## The 6 levers, in revenue order

1. GET INDEXED (owner, ~20 min, free, fastest win)
   The 12 new v13 URLs are live but almost certainly not indexed, so they earn
   nothing yet. In Google Search Console -> URL Inspection -> Request Indexing for
   each (list below). Then do the same for the 10 new BN posts' EN twins if any
   are missing from the sitemap.
   ALSO: 44 sitemap URLs carry lastmod 2026-12-06, but the bulk still show old
   dates (2026-11-14 x283, 2026-09-22 x94, 2026-07-12 x22). Refresh the top
   20-30 MONEY pages with a genuinely new section (new Q&A, new statute, new
   2026 update) so lastmod is honest. Google rewards that far more than new posts.

2. TARGET THE QUERIES THAT RANK NOWHERE (builder, 1-2 days)
   These 10 tracked commercial queries have zero top-10 presence:
     how to get bail in bangladesh (just entered at #10 - keep it fresh)
     divorce lawyer in bangladesh | supreme court lawyer bangladesh
     land registration lawyer dhaka | nrb property registration bangladesh
     power of attorney bangladesh nrb | police clearance certificate bangladesh from abroad
     tax lawyer bangladesh | আইনজীবী ঢাকা | তালাক নোটিস | ভূমি রেজিস্ট্রেশন ঢাকা
   v13 published BN twins of exactly these topics, but a twin of a non-ranking
   page does not rank either. Each needs: a dedicated money page (EN) + BN twin,
   3+ inbound internal links, FAQ schema, and to be in the sitemap + IndexNow.

3. ADD AD INVENTORY TO THE 16 LOCAL PAGES (builder, ~1 hour)
   Local pages (Uttara, Gulshan, Banani, Bashundhara R/A, Turag, Dakshinkhan,
   Airport, Mirpur x EN/BN) carry ZERO manual ad slots today - only auto ads.
   They are the highest-intent pages on the whole site (someone already typed
   "lawyer near me"). Add 1 in-content slot after the Quick Answer block and
   1 end-of-page slot on local pages only, using the same unit IDs the service
   pages use, keeping the reserved-height wrapper so CLS stays 0.

4. OWNER OUT-OF-SITE + GBP (7 days, free, compounding)
   - Publish the GBP post (paste-ready card ready: 138 ধারা চেক ডিজঅনার article).
   - Add real chamber photos to GBP. Same photos fill the 46 gradient image
     placeholders on the site - currently no /images/chamber/*.jpg exists (404).
   - Submit the 6 off-site NAP citations.
   - Post in NRB communities (Facebook/LinkedIn/NRB forums). The NRB queries have
     the least competition of all 15 and zero presence right now.
   - Ask for Google reviews from existing clients (local ranking -> local clicks).

5. CTR TUNING (cheap, compounding)
   - Titles: money query + year + "Bangladesh" (EN) / "ঢাকা" (BN) first.
   - Keep the Quick Answer table at the top (already there) - it wins sitelinks.
   - FAQ schema on every post (done) and HowTo only where it is legal to use it.
   - Refresh the sitemap lastmod on money pages (see lever 1) - this is the
     biggest CTR lever, because a stale date makes people skip the result.

6. CASH REALITY CHECK
   Bangladeshi legal traffic earns roughly $1-5 per 1,000 views on AdSense, and a
   large share of BD visitors run ad blockers, so ad blockers + low RPM is the
   structural reason $0.10 is plausible even with decent traffic.
   ONE bail / 138-ধারা / mutation case is worth more than months of $0.10 ads.
   So: treat the sticky call bar + local pages as the money path, and measure
   LEADS, not just ad clicks. The GA4 events call_click / whatsapp_click /
   local_consult_request are live - wire a simple report on them.

## Index-request list (paste into GSC URL Inspection)
https://www.advmdshahalam.me/bn/blog/agrim-jamin-abedon-niyom-bangladesh
https://www.advmdshahalam.me/bn/blog/138-dhara-ni-act-cheque-dishonour-mamla-bangladesh
https://www.advmdshahalam.me/bn/blog/probashi-krishi-jomi-malikana-sima-ain-bangladesh
https://www.advmdshahalam.me/bn/blog/online-jomir-malikana-khatian-porcha-jachai-bangladesh
https://www.advmdshahalam.me/bn/blog/probashi-talak-o-shontan-hefajot-muslim-paribarik-ain
https://www.advmdshahalam.me/bn/blog/bangladeshe-shishu-dottok-o-ovibhabokotto-probashi-guide
https://www.advmdshahalam.me/bn/blog/bidesh-theke-sompottir-power-of-attorney-bangladesh
https://www.advmdshahalam.me/bn/blog/bangladesh-kagojpotro-sottayon-embassy-mofa-notary-guide
https://www.advmdshahalam.me/bn/blog/money-suit-order-37-cpc-rin-aday-mamla-bangladesh
https://www.advmdshahalam.me/bn/blog/fir-ejahar-hole-koroniyo-aini-podokkhep-bangladesh
https://www.advmdshahalam.me/updates
https://www.advmdshahalam.me/bn/updates
