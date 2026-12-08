# master-prompt-v15.2 - audit fixes, dead URLs, indexation and title rewrites

You are the Antigravity build agent for Adv-Shah-Alam. v15 and v15.1 are already merged to
main. This prompt covers the remaining measured defects. Work on a branch, run the gates,
merge to main, push, and report in the EXACT format at the bottom.

REPO FACTS YOU MUST NOT BREAK
- sitemap 864 URLs, all 200. 18 CI gates green. AdSense client id and every ad unit id stay.
- The first ad slot on every money page must stay within the first 2 mobile screens
  (gate scripts/qa/ad-placement.mjs, first slot <= 1700px, no slot below 88% of page height).
- BN posts have 3 manual slots, EN posts 4, service 4, local 2, home 3. Do not change counts.
- The callback form must keep sending the lead to WhatsApp automatically (v15.1) and keep
  firing local_consult_request with urgency.

PHASE 1 - META FIXES (measured on production 7 Dec 2026)
a) 15 pages have a meta title longer than 60 chars (Google truncates). Shorten every title
   to <= 58 chars without losing the money keyword. Examples:
   /uttara-lawyer 62, /turag-lawyer 61, /services/divorce-lawyer 62, /services/tax-lawyer 62,
   /blog/criminal-lawyer-bangladesh-guide-2026 61, /blog/cross-border-divorce-custody-bangladesh-muslim-family-law-usa-uk-canada 65.
   Take the full list from the audit file: /workspace/output/advmdshahalam-audit/tools/full-audit-report.json (issues.titleTooLong).
b) 19 pages have a meta description longer than 165 chars (examples: /banani-lawyer 207,
   /gulshan-lawyer 209, /bashundhara-ra-lawyer 221, /bn/gulshan-lawyer 178, /uttara-lawyer 183,
   /nrb-legal-help 194). Rewrite to 150-160 chars.
c) 26 topic-hub pages have a description shorter than 110 chars (examples:
   /blog/topic/bail-law 108, /blog/topic/supreme-court-writ 105, /blog/topic/criminal-law 100,
   /bn/blog/topic/divorce-family-law 103, /bn/blog/topic/bail-law 96, /bn/blog/topic/nrb-immigration-law 106).
   Rewrite to 150-160 chars with the topic keyword first.
   Read the exact lists from full-audit-report.json (issues.descTooLong / descTooShort).
d) 1 thin post: /bn/blog/company-garar-khoroch-prokriya-bangladesh = 645 words. Expand to
   1,000+ words with a new 2026 section and 2 more FAQs (dupcheck must still pass).
e) 1 real broken internal link: /bn/blog/divorce-process-bangladesh-2026-bn is linked from
   another post but returns 404. Either create the BN twin (EN source:
   /blog/divorce-process-bangladesh-complete-guide, BN content, 1,000+ words, hreflang pair)
   or 301 the link to the EN page. Do not leave a 404 link in the body.
f) 30 prerendered pages reference a JS chunk under /assets/ that returns 404 (only 2 pages are
   actually affected and they still hydrate, but the references are junk). Find where the
   prerender writes those module references and stop emitting references to chunks that do
   not exist in dist/assets. Verify with: grep the prerendered HTML for /assets/ references and
   assert each one exists in dist/assets.

PHASE 2 - THE 5 DEAD URLs THAT STILL GET IMPRESSIONS -> 301
Google's coverage report shows 5 URLs as "Not found (404)" while they still hold
impressions. Add a permanent 301 from each to its live hub:
  /bn/blog/mayer-sampatti-vibhajan-ain-faraiz-ain-2026-bn  -> /bn/blog/mayer-sampatti-vibhajan-ain-bangladesh-2026
  /bn/blog/mayer-sampatti-banton-ain-faraiz-ain-2026-bn     -> /bn/blog/mayer-sampatti-vibhajan-ain-bangladesh-2026
  /bn/blog/mayer-sampatti-vibhajan-ain-faraiz-ain-2026      -> /bn/blog/mayer-sampatti-vibhajan-ain-bangladesh-2026
  /bn/blog/bail-bond-jamin-nama-dakhil-surety-niyom         -> /blog/bail-bond-meaning-rules-bangladesh
  /bn/blog/babar-sampatti-banton-faraiz-ain-hisab-bd        -> /bn/blog/sampatti-uttoradhikar-ain-2026-bn
Each redirect must be a real 301, must have its target in the sitemap, and must be covered by
the redirect-chain gate (no chains: the target must return 200).

PHASE 3 - INTERNAL LINKS FOR THE 30 "CRAWLED - CURRENTLY NOT INDEXED" URLS
Each needs at least 3 inbound links from real pages (not just the sitemap). Add links from the
matching service page, the matching topic hub, /updates, and the matching local page:
  /updates, /bn/updates, /services/corporate-lawyer, /services/property-lawyer,
  /blog/cheque-bounce-case-defend-bangladesh, /blog/sexual-harassment-law-workplace-bangladesh,
  /blog/divorce-process-bangladesh-complete-guide, /blog/withholding-tax-tds-dispute-bangladesh,
  /bn/blog/bangladesh-kagojpotro-sottayon-embassy-mofa-notary-guide,
  /bn/blog/bangladeshe-shishu-dottok-o-ovibhabokotto-probashi-guide,
  /bn/blog/probashi-nrb-bidesh-theke-jomi-kena-ainee-checklist,
  /bn/blog/talaknama-kivabe-likhben-form-niyom-2026, /bn/blog/nbr-tax-raid-bangladesh,
  /bn/blog/digital-security-act-bangladesh-bn, /bn/blog/anticipatory-bail-bangladesh-bn,
  /bn/blog/mayer-sampatti-vibhajan-ain-bangladesh-2026,
  /services/nrb-property-registration, /services/power-of-attorney-nrb, /services/police-clearance,
  /services/lawyer-dhaka (and each /bn/ twin).
Use exact-match anchor text (the query phrase), never "click here" or "read more".

PHASE 4 - TITLE + SNIPPET REWRITE FOR THE 12 CLICK LEAKS
These queries get impressions but almost no clicks. Fix the page that ranks for each: put the
exact query phrase at the front of the title, keep the year, and add a 2-3 line direct answer
under the H1 (that becomes the snippet). metaTitle <= 58, metaDescription 150-160.
  "bail bond" (7,188 imp, 9 clicks, 0.1% CTR, pos 6.0)
  "dlrms" (6,982 imp, 59 clicks, 0.8%, pos 6.9)
  "pcc.police.gov.bd" (5,921 imp, 14 clicks, 0.2%, pos 8.9)
  "ই নামজারি আবেদন চেক" (3,165 imp, 30 clicks, 0.9%, pos 8.9)
  "জমি রেজিস্ট্রি খরচ কত 2026" (3,118 imp, 36 clicks, 1.2%, pos 8.3)
  "অনলাইনে হয়রানির শিকার হলে তাৎক্ষণিক সহায়তার জন্য..." (2,763 imp, 11 clicks, 0.4%, pos 8.2)
  "নামজারি আবেদন চেক" (2,829 imp, 29 clicks, 1.0%, pos 9.3)
  "নামজারি আবেদন ট্রাকিং" (2,947 imp, 73 clicks, 2.5%, pos 7.7)
  "কাবিন নামা সরকারি ফি কত ২০২৬" (2,311 imp, 26 clicks, 1.1%, pos 5.9)
  "মায়ের সম্পত্তি ভাগের নিয়ম" (2,030 imp, 35 clicks, 1.7%, pos 4.6)
  "জমি রেজিস্ট্রেশন খরচ ক্যালকুলেটর 2026" (2,306 imp, 68 clicks, 2.9%, pos 5.7)
  "তালাক নামা" (1,712 imp, 36 clicks, 2.1%, pos 5.0)
Copy the winning pattern: "বাবার সম্পত্তি বন্টন আইন বাংলাদেশ 2026" = 542 clicks, 15.1% CTR, pos 1.5.
For the two navigational clusters (dlrms / land record by name / rs khatian, and police
clearance) rewrite the page as: what the government service is, the exact official URL, a
step-by-step checklist, and when a lawyer is actually needed. Do not merge these into
commercial pages.

PHASE 5 - TWIN-PAGE CONSOLIDATION (301, same language only - never merge EN with BN)
Cluster by SEARCH INTENT, not by keyword. Keep the page with the most clicks, merge the
unique sections/FAQs of the others into it first, then 301 the rest to it.
Already consolidated - verify only: the baba/mayer pages pointing at
/bn/blog/sampatti-uttoradhikar-ain-2026-bn and /bn/blog/mayer-sampatti-vibhajan-ain-bangladesh-2026,
and the namjari pages pointing at /bn/blog/jomi-kharij-namjari-khoroch-niyom-2026-bn.
Still live and still splitting impressions:
  CHEQUE EN hub = /blog/cheque-dishonour-penalty-bangladesh-138-ni-act
    301 into it: /blog/cheque-dishonour-138-ni-act-settlement-compromise-solenama-guide,
    /blog/cheque-dishonour-case-section-138-bangladesh-expats,
    /blog/section-138-ni-act-cheque-bounce-bail-punishment-bangladesh,
    /blog/138-ni-act-bangladesh-cheque-case-guide,
    /blog/cheque-bounce-recovery-notice-procedure-section-138-ni-act
  CHEQUE BN hub = /bn/blog/cheque-dishonour-legal-notice-pathanor-niyom-ni-act
    301 into it: /bn/blog/cheque-dishonar-notis-dhap-2026, /bn/blog/138-dhara-cheque-dishonour-bail-punishment-bd,
    /bn/blog/chek-dishonour-138-ni-act-taka-adai-prokriya-2026-bn, /bn/blog/138-dhara-cheque-bounce-jamin-joggo-kina-2026,
    /bn/blog/cheque-dishonour-138-dhara-shasti-jorimana-bn, /bn/blog/cheque-bounce-138-ni-act-legal-notice-2026-bn,
    /bn/blog/chek-dishonour-mamla-solenama-aposh-niyom-138-ni-act-2026-bn,
    /bn/blog/chek-bounce-138-ni-act-mamla-jamin-saja-bd, /bn/blog/cheque-dishonour-notis-shomoy-niyom-2026
  NAMEJARI BN hub = /bn/blog/jomi-kharij-namjari-khoroch-niyom-2026-bn
    301 into it: /bn/blog/jomi-kharij-e-namjari-niyom-khoroch-2026, /bn/blog/e-namjari-tracking-vua-namjari-batil-2026-bn,
    /bn/blog/jomi-registry-por-namjari-na-korle-jhuki-2026-bn
  NAMEJARI EN hub = /blog/namjari-tracking-status-check-bangladesh-2026
    301 into it: /blog/e-namjari-online-check-bangladesh-2026
  BAIL BOND EN hub = /blog/bail-bond-meaning-rules-bangladesh
    301 into it: /blog/bail-bond-surety-rules-bangladesh
  BABA hub = /bn/blog/sampatti-uttoradhikar-ain-2026-bn
    301 into it: /bn/blog/pita-jibito-thakle-sontan-sampatti-dabi-ain-bangladesh,
    /bn/blog/babar-sampattite-meyer-adhikar-farayez-ain-2026
  Also make the EN twin of every BN hub exist and return 200 (some EN twins are 404 today,
  e.g. /blog/bail-bond-ki-jamin-bond-rules-bangladesh-2026) so English queries have a landing page.

PHASE 6 - OPTIONAL BUT VALUABLE
  Add the callback form markup for local and service pages into the prerender body builder so
  the lead form exists in the crawler-visible HTML as well (today it only exists in the React
  runtime).

ACCEPTANCE
  npm run ci:qa green (18 gates + the new ad-placement gate).
  sitemap still 864+ URLs, 0 non-200. Every new 301 is a real 301 with a 200 target, no chains.
  ad-placement PASS: first slot <= 1700px on every money page.
  The callback form still opens WhatsApp automatically and still fires the GA4 funnel.
  No URL that has impressions may be deleted - consolidation is always a 301.

REPORT BACK (exactly this structure, with real numbers)
  1. commit SHA, branch, merge commit, deploy status
  2. titles/descriptions changed (count + the 5 longest before/after)
  3. every URL 301'd (from -> to) and every new URL created
  4. internal links added per URL from phase 3
  5. query -> old CTR -> new title for each of the 12 leak queries
  6. sitemap count before/after, gates PASS/FAIL
  7. what was NOT done and why

=====================================================================
ADDENDUM - 8 Dec 2026: what is ALREADY DONE (do not redo it)
=====================================================================
Shipped and live (main 9ab7dc2):
- 37 files of meta fixes: 0 titles over 58 chars, 0 descriptions over 160 (was 55 EN + 14 BN
  long titles and 56 bad descriptions).
- The 5 dead URLs now 301 to their hubs; vercel.json has 323 rules, 0 duplicates, 313/313
  targets resolve, 0 chains.
- The one real broken internal link now points at a live page.
- Query-first titles on bail bond (EN+BN), DLRMS (BN), jomi registry khoroch (BN),
  e-namjari tracking (BN).
- Honest lastmod 2026-12-08 on the 43 changed posts; sitemap regenerated (864 URLs).
- font-display: swap -> optional on the two preloaded fonts.

REMAINING (this is the actual work left):
1. INTERNAL LINKS for the 30 "crawled - currently not indexed" URLs (phase 3 above).
2. TWIN-PAGE 301 CONSOLIDATION (phase 5 above) - still the biggest single CTR lever.
3. The thin post /bn/blog/company-garar-khoroch-prokriya-bangladesh (645 words) - needs writing.
4. 30 prerendered pages reference an /assets/ JS chunk that 404s (harmless but should be
   cleaned out of the prerender output).
5. CLS: /bn/blog/agrim-jamin-abedon-niyom-bangladesh still measures 0.12-0.17 on mobile
   (sources: SECTION / ASIDE / text inside H1 and P - a late font reflow plus a related-
   articles block mounting late). Fix by reserving the height of the bottom related-articles
   block (.bpbn-mobile-bottom) and the related-posts aside on mobile, and by confirming no
   @font-face still uses font-display: swap. Every other sampled page is <= 0.03.
