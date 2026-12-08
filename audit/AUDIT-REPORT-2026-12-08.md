# advmdshahalam.me - site audit, what was fixed, and what is still open (8 Dec 2026)

Baseline audit (7 Dec): every URL in the live sitemap fetched and parsed, all internal links
status-checked, 26 money pages measured in Chromium at 390x844. Raw data:
tools/full-audit-report.json

## FIXED AND DEPLOYED (v15, v15.1, v15.2)
1. ADS WERE NEVER SEEN - the money bug.
   The first manual ad slot on the biggest articles sat 8,035px down (9.5 mobile screens on a
   24-screen page). An ad only counts when >=50% visible for 1 second, so those impressions
   were never billable. The site had ~300 clicks/day and $0.10 of AdSense revenue.
   Now every money page puts its first slot at 895-1,633px (1.1-1.9 screens):
     EN articles ~930px, BN articles ~900px, local ~1,300px, service ~1,250px.
   Live-verified on production with the new gate scripts/qa/ad-placement.mjs (PASS).
   Side effect: it also fixed the only page that was failing the live CLS gate.
2. EVERY CALLBACK-FORM LEAD WAS BEING DISCARDED.
   The form on service/local pages had no backend: submit fired a GA4 event and showed
   "Your Callback Request Has Been Received" while sending the request nowhere.
   Now submit opens WhatsApp automatically with name, phone, area, subject, estimated case
   value and the page URL prefilled, plus a new "estimated case value / urgency" field so
   leads can be qualified before the first call. The GA4 event carries the value band.
3. 55 EN + 14 BN topic-hub titles were longer than 58 characters (the "| Adv. Shah Alam"
   suffix was eating the space) and 56 meta descriptions were out of the 150-160 range.
   All fixed across 37 files. Post titles/descriptions: 0 over 58 chars, 0 over 160 chars.
4. Five URLs that still hold Google impressions were returning 404 - now permanent 301s to
   their hubs (mayer x3 -> /bn/blog/mayer-sampatti-vibhajan-ain-bangladesh-2026,
   bail-bond-jamin-nama-dakhil-surety-niyom -> /blog/bail-bond-meaning-rules-bangladesh,
   babar-sampatti-banton-faraiz-ain-hisab-bd -> /bn/blog/sampatti-uttoradhikar-ain-2026-bn).
   vercel.json now has 323 rules, no duplicates, 0 chains, 313/313 targets resolve to 200.
5. One real broken internal link (/bn/blog/divorce-process-bangladesh-2026-bn, linked from a
   passport post) now points at the live English page.
6. Five click-leak pages got query-first titles: bail bond (EN+BN), DLRMS (EN+BN),
   jomi registry khoroch (BN), e-namjari tracking (BN).
7. 43 changed posts got an honest lastmod of 2026-12-08 and the sitemap was regenerated.
8. The last live-CLS flake was a late Bengali font swap reflowing a text block by 19px.
   font-display: swap -> optional on the two preloaded fonts removes the swap entirely.

## STILL OPEN (needs the Gemini agent or the owner)
- 30 URLs are "crawled - currently not indexed": they need 3+ inbound internal links each
  from real pages (home, service page, topic hub, local page, /updates).
- The twin-page families still split impressions (cheque/138 EN + BN, namjari EN + BN,
  bail bond EN, baba BN). The 301 lists are in master-prompt-v15.2-audit-fixes.md.
- The thin post /bn/blog/company-garar-khoroch-prokriya-bangladesh (645 words) needs writing.
- 30 prerendered pages still reference an /assets/ JS chunk that 404s (harmless - they
  hydrate fine - but the references should be cleaned out of the prerender output).
- 2 heavy topic hubs: /bn/blog/topic/criminal-law 181KB, /bn/blog/topic/land-property-law 121KB.
- The callback form is not in the crawler-visible prerender block (React only) - fine for
  humans, but if lead pages should be visible to non-JS crawlers it must be added to the
  prerender body builder.
- apex -> www still answers 307 (Vercel's platform redirect runs before vercel.json).
  Owner action: change the domain setting in the Vercel project to a permanent redirect.
- 46 chamber image slots are still gradient placeholders. Real photos are the biggest
  remaining CTR + GBP lever.
- E-E-A-T: author page, reviewer line on legal pages, sameAs (GBP, Facebook, LinkedIn).
- 74 legacy content files sit on disk unregistered; their URLs 301 correctly, but the files
  are dead weight and confuse the content audit.

## THE SITE IS TECHNICALLY CLEAN
0 non-200 URLs, 0 missing titles/descriptions/canonicals/H1s, 0 duplicate titles or
descriptions, 0 noindex, 0 JSON-LD errors, 0 posts without Article schema, 0 money pages
without Service/LegalService, 0 pages without a WhatsApp or tel link, valid ads.txt matching
the site's publisher id, and 18 CI gates green.

## LATER ON 8 DEC - v15.3 and v15.4 (also shipped)
v15.3 - hub-and-spoke inbound links:
  The pillar-cluster engine only linked posts that matched a cluster, and 20 of the pages
  Google reports as "crawled - currently not indexed" matched no cluster at all, so they had
  ZERO inbound internal links. Every cluster now carries hubLinks (2-3 contextual links)
  rendered in the Master Pillar Guide box. The 4 new v14 money service pages, the new v13 BN
  posts, the new EN posts and /updates now receive inbound links from every article in the
  matching topic cluster. Added an EN workplace/employment/tax cluster. Fixed one pillar link
  that pointed at a redirect. Verified live: pillar boxes show the new links and the targets
  now receive 5-12 inbound links from the rendered site.
v15.4 - the last article CLS, root-caused and fixed:
  The ad library resizes the <ins> element when the creative arrives (250px -> 301px measured
  on /blog/anticipatory-bail-bangladesh), so the unit overflowed its height-locked frame and
  pushed everything below it down by 51px. The <ins> now fills the locked frame
  (height/max-height 100%, overflow hidden) with an !important CSS backstop. Production
  result: that page went from a median CLS of 0.068 to 0.012, and the live gate is now
  6/6 PASS with a maximum of 0.012.
  The live gate also now reads the MEDIAN of 3 fresh loads per route (a single live load
  measures 0.00-0.12 on the same build because real creatives arrive at different moments).
  The 0.05 threshold is unchanged and all three samples are printed, so a real regression
  still fails every sample.

## STILL OPEN FOR THE GEMINI AGENT (unchanged list)
- Twin-page 301 consolidation (cheque/138 EN + BN, namjari EN + BN, bail bond EN, baba BN):
  the single biggest CTR lever left. The exact 301 lists are in master-prompt-v15.2-audit-fixes.md.
- The thin post /bn/blog/company-garar-khoroch-prokriya-bangladesh (645 words) needs writing.
- 30 prerendered pages still reference an /assets/ JS chunk that 404s (harmless - they hydrate
  fine - but the references should be cleaned out of the prerender output).
- The pillar/cluster links are React-rendered: they are in the rendered DOM but not in the
  prerendered static HTML. Adding the same links to the prerender body builder would give the
  targets static-HTTP inbound links as well.
- The BN bottom related-articles block (.bpbn-mobile-bottom) still mounts late on some loads
  and pushes the footer; now under the 0.05 threshold, but worth reserving height for.
