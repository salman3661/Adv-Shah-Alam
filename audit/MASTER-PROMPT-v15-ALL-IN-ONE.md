# MASTER PROMPT - advmdshahalam.me: revenue + CTR + indexing + repo hygiene (ALL IN ONE)

You are the build agent for Adv-Shah-Alam (Antigravity). Execute EVERY phase below in one
pass, in order, on a branch, then merge to main and push (Vercel deploys on merge).
Do not stop after one phase. Do not ask the owner questions - everything you need is here.

WHY (measured on production 7 Dec 2026, not guesses):
- The site HAS traffic: GSC 3 months = 1.05M impressions, 26.6K clicks, CTR 2.5%, avg
  position 6.1, ~300 clicks/day, 85% mobile. Traffic is not the problem.
- CTR is: position 1-3 queries get 9.61% CTR (23,211 imp); position 4-10 queries get 2.34%
  on 153,787 impressions = 86% of ALL impressions. Closing that gap is worth about
  +11,170 clicks / 3 months = +3,700 clicks/month from the SAME impressions.
- AdSense earns $0.10 because the ads are never seen: on the biggest articles the first
  manual ad slot is 8,035px down = 9.5 mobile screens (page is 24 screens), the second at
  15,156px = 18 screens. An ad only counts when >=50% visible for 1 second, so those
  impressions are never billable. ads.txt is valid (pub-1781126556775676) and the ad server
  returns 200 with creatives - they are simply below the fold.
- GSC coverage: 5 URLs that still carry impressions are now 404 (list in phase 3a),
  30 URLs are "crawled - currently not indexed" (phase 5), 54 were "noindex" and are now
  fixed (phase 5 - no action needed there, just confirm).

HARD GUARDRAILS (breaking any of these is worse than doing nothing):
- NEVER delete a URL. Consolidations are permanent 301 redirects to a page that stays live.
- Never merge EN (/blog/...) with BN (/bn/blog/...). They are separate hubs with separate
  hreflang pairs. A BN hub and its EN twin both stay live.
- Before redirecting a page that has clicks, merge its unique content (sections, FAQs,
  tables) into the destination so nothing is lost.
- Keep: sitemap >= 864 URLs and every one returns 200; redirects 48/48 (plus new ones);
  parity 8/12 with exactly these four known client-side title overrides failing
  (/, /en, /bn/blog, /advocate-md-shah-alam); max CLS <= 0.05 on mobile with live ads;
  all 18 existing CI gates green; AdSense client id and every ad unit id unchanged.
- Do not touch ad unit ids: 9118178745, 3667074343, 5230990345, 1128008083, 8630877987,
  6519719969, 3423084657.
- Keep the sticky call bar off article pages, on service + local pages.
- The AdSense anchor is a 52x52 collapsed icon bottom-right (x=322 on a 390px viewport).
  Never let a sticky bar or a new element overlap it.

=====================================================================
PHASE 1 - AD PLACEMENT (highest revenue impact; do this first)
=====================================================================
Target mobile viewport 390x844, measured from document top:
  slot 1   <= 1200px  (first 1.5 screens) - place directly after the hero + Quick Answer
           block, BEFORE the first long H2 section, so it is visible with zero scrolling
  slot 2   35-45% of document height
  slot 3   65-75% of document height
  slot 4   80-88% (only for articles > 20,000px)
  NO manual slot may sit below 88% of document height.
Slot counts:
  EN article posts   4 slots (keep 4, reposition all four)
  BN article posts   3 slots (currently only 2, and they sit at 9.5 and 18 screens)
  service pages      4 slots (keep 4, slot 1 within the first 1.5 screens)
  local landing      2 slots (keep 2, slot 1 right after the Quick Answer block)
  home               3 slots (keep 3, slot 1 within the first 1.5 screens)
  /blog/*, /bn/blog/*, /updates, /bn/updates must have NO sticky call bar.
Also: the two Google auto-placed slots must not push content either - wrap the
auto-ads container the same way you wrap manual slots (phase 2).

=====================================================================
PHASE 2 - CLS-SAFE SLOT CONTAINERS (ship with phase 1)
=====================================================================
Live ad insertion currently shifts content on mobile (measured 0.2539 CLS on
/uttara-lawyer after scroll: 0.1659 from an AdSense IFRAME inserting into a manual slot,
0.0621 from DIV.google-auto-placed, 0.0239 from the wrapper). Fix by construction:
- The slot wrapper must have a FIXED height before the ad loads: mobile min-height 250px
  (a mobile display creative is ~250px tall, not 100px), desktop 250px. Keep the
  .adsense-wrapper.ad-slot-reserved class and keep the reserved space visible.
- Add contain: layout paint to the slot wrapper so an inserted iframe cannot move
  siblings, and give the wrapper overflow: hidden.
- The same treatment for the Google auto-ads container.
- Do not reduce the number of slots - the inventory is correct, the reservation is not.

=====================================================================
PHASE 3 - URL CONSOLIDATION AND RECOVERY
=====================================================================
3a. RECOVER THE 5 DEAD URLs (Google still shows impressions for them, they return 404).
    Add a permanent 301 from each to its live hub:
    /bn/blog/mayer-sampatti-vibhajan-ain-faraiz-ain-2026-bn
        -> /bn/blog/mayer-sampatti-vibhajan-ain-bangladesh-2026
    /bn/blog/mayer-sampatti-banton-ain-faraiz-ain-2026-bn
        -> /bn/blog/mayer-sampatti-vibhajan-ain-bangladesh-2026
    /bn/blog/mayer-sampatti-vibhajan-ain-faraiz-ain-2026
        -> /bn/blog/mayer-sampatti-vibhajan-ain-bangladesh-2026
    /bn/blog/bail-bond-jamin-nama-dakhil-surety-niyom
        -> /blog/bail-bond-meaning-rules-bangladesh  (create the BN twin of the EN hub if
           it does not exist, otherwise point to the closest live bail-bond page)
    /bn/blog/babar-sampatti-banton-faraiz-ain-hisab-bd
        -> /bn/blog/sampatti-uttoradhikar-ain-2026-bn
    (These 5 are exactly the "Not found (404)" bucket in the GSC coverage report.)

3b. CONSOLIDATE THE REMAINING LIVE DUPLICATES (301 after merging unique content).
    Already consolidated - do not touch, verify only: the baba/mayer 301s that already
    point at /bn/blog/sampatti-uttoradhikar-ain-2026-bn and
    /bn/blog/mayer-sampatti-vibhajan-ain-bangladesh-2026, and the namjari ones pointing
    at /bn/blog/jomi-kharij-namjari-khoroch-niyom-2026-bn.
    Still live and still splitting impressions - consolidate these:
    CHEQUE (EN) hub = /blog/cheque-dishonour-penalty-bangladesh-138-ni-act
        /blog/cheque-dishonour-138-ni-act-settlement-compromise-solenama-guide  (103 imp, 0 clicks)
        /blog/cheque-dishonour-case-section-138-bangladesh-expats                (122 imp, 0 clicks)
        /blog/section-138-ni-act-cheque-bounce-bail-punishment-bangladesh       (238 imp, 3 clicks)
        /blog/138-ni-act-bangladesh-cheque-case-guide                            (335 imp, 2 clicks)
        /blog/cheque-bounce-recovery-notice-procedure-section-138-ni-act         (351 imp, 1 click)
      merge their unique sections/FAQs into the hub first, then 301.
    CHEQUE (BN) hub = /bn/blog/cheque-dishonour-legal-notice-pathanor-niyom-ni-act
        /bn/blog/cheque-dishonar-notis-dhap-2026                                 (515 imp, 32 cl)
        /bn/blog/138-dhara-cheque-dishonour-bail-punishment-bd                   (842 imp, 24 cl)
        /bn/blog/chek-dishonour-138-ni-act-taka-adai-prokriya-2026-bn            (503 imp, 15 cl)
        /bn/blog/138-dhara-cheque-bounce-jamin-joggo-kina-2026                   (522 imp, 13 cl)
        /bn/blog/cheque-dishonour-138-dhara-shasti-jorimana-bn                  (464 imp, 4 cl)
        /bn/blog/cheque-bounce-138-ni-act-legal-notice-2026-bn                  (286 imp, 4 cl)
        /bn/blog/chek-dishonour-mamla-solenama-aposh-niyom-138-ni-act-2026-bn  (286 imp, 12 cl)
        /bn/blog/chek-bounce-138-ni-act-mamla-jamin-saja-bd                      (747 imp, 10 cl)
        /bn/blog/cheque-dishonour-notis-shomoy-niyom-2026                        (194 imp, 9 cl)
    NAMEJARI / MUTATION (BN) hub = /bn/blog/jomi-kharij-namjari-khoroch-niyom-2026-bn
        /bn/blog/jomi-kharij-e-namjari-niyom-khoroch-2026      (11,902 imp, 102 cl, pos 7.72)
        /bn/blog/e-namjari-tracking-vua-namjari-batil-2026-bn   (607 imp, 17 cl)
        /bn/blog/jomi-registry-por-namjari-na-korle-jhuki-2026-bn (773 imp, 4 cl, 0.5% CTR)
    NAMEJARI / MUTATION (EN) hub = the EN twin of the BN hub; consolidate:
        /blog/e-namjari-online-check-bangladesh-2026      (5,389 imp, 130 cl, pos 6.21)
        /blog/namjari-tracking-status-check-bangladesh-2026 (5,705 imp, 166 cl, pos 6.51)
    BAIL BOND (EN) hub = /blog/bail-bond-meaning-rules-bangladesh (9,397 imp, only 23 clicks,
        0.2% CTR - worst page on the site)
        /blog/bail-bond-surety-rules-bangladesh            (585 imp, 9 cl)
    BABA PROPATTI (BN) hub = /bn/blog/sampatti-uttoradhikar-ain-2026-bn
        /bn/blog/pita-jibito-thakle-sontan-sampatti-dabi-ain-bangladesh (800 imp, 13 cl)
        /bn/blog/babar-sampattite-meyer-adhikar-farayez-ain-2026        (513 imp, 23 cl)
    RULES FOR 3b: cluster by SEARCH INTENT, not by keyword. Before any 301, print your
    cluster map (URL -> intent -> hub) in the final report. If two pages in a cluster both
    have > 100 clicks, merge the content of both into the hub before redirecting. Never
    redirect a navigational-intent page (rs khatian, dlrms, bangladesh land record by
    name, police clearance / pcc.police.gov.bd) into a commercial page - instead improve
    them in phase 4 as a step-by-step guide with the official portal link.

=====================================================================
PHASE 4 - TITLE / SNIPPET FIX FOR THE CLICK LEAKS
=====================================================================
These queries get impressions but almost no clicks (3 months). Fix the page that ranks
for them: put the exact query phrase at the front of the title, keep the year, and add a
2-3 line direct answer right under the H1 (that becomes the snippet and lifts CTR at
position 4-10). metaTitle <= 58 chars, metaDescription 150-160 chars.
  "bail bond"                    7,188 imp, 9 clicks, 0.1% CTR, pos 6.0
  "dlrms"                        6,982 imp, 59 clicks, 0.8% CTR, pos 6.9
  "pcc.police.gov.bd"            5,921 imp, 14 clicks, 0.2% CTR, pos 8.9
  "ই নামজারি আবেদন চেক"          3,165 imp, 30 clicks, 0.9% CTR, pos 8.9
  "জমি রেজিস্ট্রি খরচ কত 2026"   3,118 imp, 36 clicks, 1.2% CTR, pos 8.3
  "অনলাইনে হয়রানির শিকার হলে..."  2,763 imp, 11 clicks, 0.4% CTR, pos 8.2
  "নামজারি আবেদন চেক"             2,829 imp, 29 clicks, 1.0% CTR, pos 9.3
  "নামজারি আবেদন ট্রাকিং"         2,947 imp, 73 clicks, 2.5% CTR, pos 7.7
  "কাবিন নামা সরকারি ফি কত ২০২৬"  2,311 imp, 26 clicks, 1.1% CTR, pos 5.9
  "মায়ের সম্পত্তি ভাগের নিয়ম"    2,030 imp, 35 clicks, 1.7% CTR, pos 4.6
  "জমি রেজিস্ট্রেশন খরচ ক্যালকুলেটর 2026"  2,306 imp, 68 clicks, 2.9%, pos 5.7
  "তালাক নামা"                    1,712 imp, 36 clicks, 2.1% CTR, pos 5.0
For the two navigational clusters (dlrms / land record by name / rs khatian, and police
clearance) rewrite the page as: what the government service is, the exact official URL, a
step-by-step checklist, and when a lawyer is actually needed. Add the same official link
in the page, plus FAQPage schema where valid.
Keep the winning title patterns that already work - "বাবার সম্পত্তি বন্টন আইন বাংলাদেশ 2026"
(542 clicks, 15.1% CTR, position 1.5) and "land registration fee in bangladesh 2026"
(129 clicks, 16% CTR) - and mirror their "year + exact phrase" shape on the loser pages.

=====================================================================
PHASE 5 - INDEXING AND TECHNICAL
=====================================================================
1. EN/BN slug alignment: for each hub, the EN twin must return 200 and mirror the BN slug
   (/blog/<bn-slug-without-bn-prefix>). Right now some EN twins are 404 (e.g.
   /blog/bail-bond-ki-jamin-bond-rules-bangladesh-2026) while the BN twin ranks - that
   means the English query has nowhere to land. Restore the EN twin, or 301 the old EN
   slug to the live EN hub. Verify hreflang EN<->BN + x-default still pairs correctly
   after every slug change (the hreflang-gaps and phase3-hreflang-verify gates must pass).
2. Internal links for the URLs Google calls "crawled - currently not indexed" - each needs
   at least 3 inbound links from real pages (home, the matching service page, the matching
   topic hub, /updates, the matching local page), not just the sitemap:
   /updates, /bn/updates, /services/corporate-lawyer, /services/property-lawyer,
   /blog/cheque-bounce-case-defend-bangladesh, /blog/sexual-harassment-law-workplace-bangladesh,
   /blog/divorce-process-bangladesh-complete-guide, /blog/withholding-tax-tds-dispute-bangladesh,
   /bn/blog/bangladesh-kagojpotro-sottayon-embassy-mofa-notary-guide,
   /bn/blog/bangladeshe-shishu-dottok-o-ovibhabokotto-probashi-guide,
   /bn/blog/probashi-nrb-bidesh-theke-jomi-kena-ainee-checklist,
   /bn/blog/talaknama-kivabe-likhben-form-niyom-2026, /bn/blog/nbr-tax-raid-bangladesh,
   /bn/blog/digital-security-act-bangladesh-bn, /bn/blog/anticipatory-bail-bangladesh-bn,
   /bn/blog/mayer-sampatti-vibhajan-ain-bangladesh-2026 (hubs get links from the service
   pages too), plus the 4 new v14 service pages (nrb-property-registration,
   power-of-attorney-nrb, police-clearance, lawyer-dhaka - EN and BN).
3. Sitemap from the route table: generate_sitemap.js must enumerate EVERY route that
   returns 200 and is indexable (not a hand-maintained list), so a renamed post can never
   fall out of the sitemap again. Keep honest lastmod - only stamp a URL whose content
   actually changed in that build; never bulk-bump dates. Every sitemap URL must return
   200 and every indexable live route must be in the sitemap.
4. Non-HTML assets must not be indexable as pages: serve /fonts/*.woff2, /adv-md-shah-alam.png,
   /favicon.ico, /rss.xml, /rss-bn.xml and any image path with X-Robots-Tag: noindex
   (they appear in the GSC "crawled - not indexed" list).
5. apex -> www must be a permanent 308, not a temporary 307, in vercel.json.
6. Keep IndexNow working: scripts/indexnow.mjs pushes every sitemap URL after each build
   and the key file /b88cb6f2bcc144ba92303e49cd3b7970.txt must stay reachable (it returns
   200 today). Run it after this build too and report the number of URLs pushed.

=====================================================================
PHASE 6 - REPO HYGIENE
=====================================================================
The repo is bloated because build output and dependencies are committed. Fix it:
  printf 'node_modules/\ndist/\nbuild/\n.out/\n.vercel/\n*.log\n.DS_Store\n' >> .gitignore
  git rm -r --cached dist node_modules build .vercel 2>/dev/null
  git add -A && git commit -m 'chore: stop tracking build output and dependencies'
Do NOT run git filter-repo or rewrite history (other clones exist). Do not change the
deployment pipeline (Vercel builds from the repo; keep the build scripts intact).

=====================================================================
NEW CI GATES (add both; wire into npm run ci:qa as gates 19 and 20)
=====================================================================
19) scripts/qa/ad-placement.mjs - MUST run against the DEPLOYED site
    (https://www.advmdshahalam.me), not the local dist, because the local build has no ads.
    Load 20 sampled article pages (10 EN, 10 BN, include the top-traffic ones:
    /bn/blog/sampatti-uttoradhikar-ain-2026-bn, /bn/blog/jomi-registry-khoroch-sarkaree-fee-bd,
    /blog/land-registration-cost-fees-calculator-bangladesh-2026, /bn/blog/e-namjari-tracking-mutation-check-prokriya-bangladesh-2026,
    /blog/bangladesh-cyber-crime-complaint-portal-guide-2026, /bn/blog/biye-notun-ain-2026-kabinnama-sarkari-fee-hisab,
    /blog/cyber-crime-helpline-bangladesh-2026, /blog/mayer-sampatti-vibhajan-ain-bangladesh-2026,
    /bn/blog/mayer-sampatti-vibhajan-ain-bangladesh-2026, /bn/blog/batwara-mamla-din-khoroch-prokriya-2026)
    at 390x844, record document height and the offsetTop of every manual ad slot, and assert:
    slot 1 <= 1200px; no slot below 88% of document height; BN posts have >= 3 slots;
    EN posts have >= 4; service pages 4; local pages 2; the sticky call bar is absent on
    /blog/*, /bn/blog/*, /updates, /bn/updates. If the deployed site cannot be reached the
    gate must report SKIP loudly - never PASS silently.
20) scripts/qa/live-ad-cls.mjs - deployed site, mobile 390x844: scroll to the bottom, wait 4s
    for the ad request to return, then sum layout-shift entries where hadRecentInput is false.
    Assert CLS <= 0.05 on at least 6 pages (3 article + 1 service + 1 local + 1 topic hub).
    Today /uttara-lawyer measures 0.2539 - this gate must fail until phase 2 is done.

=====================================================================
ACCEPTANCE - all of these must be true before you report back
=====================================================================
- npm run ci:qa green, now 20 gates.
- sitemap >= 864 URLs, 0 non-200, every indexable live route present, honest lastmod.
- redirects: the original 48/48 still pass, plus every new 301, no redirect chains
  (no URL that redirects to a URL that redirects), redirect-chain gate extended and green.
- parity 8/12 with exactly the four known client-side title overrides failing.
- live-ad CLS <= 0.05 on the sampled pages; ad placement gate green against production.
- AdSense client id and ad unit ids unchanged; slot counts per page type unchanged except
  BN posts 2 -> 3; no ad slot below 88% of document height; nothing overlapping the anchor.
- Callback form still works and still pushes cta_click / consult_request /
  local_consult_request / form_submit, and the confirmation panel still renders
  "Your Callback Request Has Been Received".
- GA4 events unchanged; hreflang EN<->BN + x-default complete; 0 self-links; 0 orphans.

=====================================================================
REPORT BACK (this exact structure, with real numbers)
=====================================================================
1. Commit SHA, branch name, merge commit, deploy status.
2. Sitemap count + number of URLs added back; IndexNow URLs pushed.
3. Table: cluster -> intent -> hub kept -> URLs 301'd -> clicks those URLs had in 3 months.
4. Table: query -> old CTR -> new title -> expected position change (no promises of ranking,
   just what you changed).
5. Ad placement: for each of the 20 sampled pages - document height, slot offsets, slot count.
6. live-ad CLS per sampled page (before and after).
7. New/changed internal links for the 16 pages that needed them.
8. Everything that did NOT get done and why.
9. The 20 gate names with PASS/FAIL.
