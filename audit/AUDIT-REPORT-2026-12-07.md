# advmdshahalam.me - full site audit (7 Dec 2026, production + repo)

Method: every URL in the live sitemap was fetched and parsed (864 URLs), all internal links
were status-checked, and 26 money pages were measured in headless Chromium at 390x844.
Full data: tools/full-audit-report.json

## VERDICT: the site is technically clean. The problems are money, not markup.

### What is already correct (no action needed)
- 864/864 URLs return 200. 0 fetch failures. 0 broken redirects in the sitemap.
- 0 missing titles, 0 missing meta descriptions, 0 missing canonicals, 0 wrong canonicals.
- 0 duplicate titles, 0 duplicate meta descriptions.
- 0 pages with a missing or multiple H1.
- 0 noindex pages, 0 JSON-LD parse errors, 0 pages without schema.
- 0 posts missing Article/BlogPosting schema, 0 money pages missing Service/LegalService.
- 0 pages missing a WhatsApp link, 0 pages missing a tel: link.
- ads.txt is valid: google.com, pub-1781126556775676, DIRECT (matches the site's client id).
- v15 is LIVE and verified: the first ad slot now starts at 895-1,633px on every money page
  (it was 8,035px = 9.5 screens on the worst BN page). Live gate: ad-placement PASS,
  live-ad-cls 6/6 PASS (the 0.0638 page is now 0.0187).
- GA4 lead funnel fires correctly: form_start -> cta_click -> consult_request ->
  local_consult_request -> form_submit, with area / service / page_path / urgency.
- Local pages are genuinely unique (13-18% text overlap, 0 shared headings) - no doorway risk.
- The site has real traffic: 1.05M impressions and 26.6K clicks in 3 months, ~300 clicks/day.

### ERRORS TO FIX (ranked)
1. CRITICAL - the callback form on service/local pages had NO backend. Submit fired a GA4
   event and showed "Your Callback Request Has Been Received" while sending the request
   nowhere. Every visitor who did not click the second WhatsApp button was lost.
   FIXED in v15.1 (deployed 7 Dec): submit now opens WhatsApp automatically with name,
   phone, area, subject, estimated case value and page URL prefilled, and a new
   "estimated case value / urgency" field was added so leads can be qualified.
2. 15 pages have meta titles longer than 60 chars - Google truncates them.
   (/uttara-lawyer 62, /turag-lawyer 61, /services/divorce-lawyer 62, /services/tax-lawyer 62,
   /blog/criminal-lawyer-bangladesh-guide-2026 61, /blog/cross-border-divorce-custody... 65)
3. 19 pages have meta descriptions longer than 165 chars (/bn/gulshan-lawyer 178,
   /banani-lawyer 207, /uttara-lawyer 183, /gulshan-lawyer 209, /bashundhara-ra-lawyer 221,
   /nrb-legal-help 194). 26 topic-hub pages have descriptions shorter than 110 chars
   (/blog/topic/bail-law 108, /blog/topic/supreme-court-writ 105, /blog/topic/criminal-law 100).
4. 1 real broken internal link: /bn/blog/divorce-process-bangladesh-2026-bn returns 404.
   (It is linked from another post; the BN twin does not exist.)
5. 30 prerendered pages reference a JS chunk under /assets/ that 404s. Only 2 of those pages
   are actually affected and they still hydrate fine (0 console errors), but the references
   should be cleaned out of the prerender output.
6. 1 thin post: /bn/blog/company-garar-khoroch-prokriya-bangladesh = 645 words.
7. 2 heavy pages: /bn/blog/topic/criminal-law 181KB, /bn/blog/topic/land-property-law 121KB.
8. The callback form is NOT in the crawler-visible prerender block (the prerender builds a
   hidden HTML block for crawlers; the React form only exists at runtime). Low impact -
   humans get the form - but if lead pages should be visible to non-JS crawlers it must be
   added to the prerender body builder.
9. apex -> www still answers 307 even though vercel.json says 308 - Vercel's own platform
   redirect runs before vercel.json, so this must be changed in the project domain settings
   (owner action in the Vercel dashboard).
10. Still open from the GSC coverage report (see the v15 master prompt):
    5 URLs that still get impressions now 404 -> they need a 301 to their hub;
    30 "crawled - currently not indexed" URLs need inbound internal links;
    the 12 zero-ranking commercial queries need title/snippet rewrites;
    the twin-page families need 301 consolidation.
