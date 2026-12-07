# How this site reaches USD 1,000 per month - the honest version (7 Dec 2026)

## The numbers first
Measured: 1.05M impressions, 26.6K clicks, CTR 2.5%, avg position 6.1 in 3 months.
That is ~8,900 organic clicks/month and roughly 14,000-20,000 pageviews/month.

PATH A - USD 1,000 from AdSense alone:
  Bangladesh legal traffic earns roughly USD 0.50-3.00 per 1,000 pageviews.
  At USD 2 RPM you need 500,000 pageviews/month = 17x today's traffic.
  At USD 1 RPM (realistic for BD) you need 1,000,000/month = 34x.
  v15 makes those pageviews billable for the first time (the slots were never visible),
  so expect the RPM to multiply, but AdSense alone will not pay USD 1,000/month for
  roughly 12-24 months. Do not plan the business around this.

PATH B - USD 1,000 from case fees (this is the realistic route, 3-6 months):
  USD 1,000 = about BDT 120,000.
  A single partition suit, bail, mutation, 138-section or divorce matter runs BDT 15,000-60,000
  for this practice, so USD 1,000/month = 2-8 cases/month.
  Their traffic is already high-intent: the queries that bring impressions are
  "land registration fee", "kabinnama government fee", "nomajari tracking", "batwara case cost",
  "talak nama", "jamin fee" - people who are about to file.
  Math: 8,900 clicks/month x 2.5% raising a query = ~220 inquiries/month;
  220 x 3% closing = 6-7 cases/month = BDT 90,000-420,000 = USD 750-3,500/month.
  => The site does not need 17x traffic to pay USD 1,000. It needs to CONVERT the traffic it has.

## What is already done (7 Dec 2026)
- v15: every first ad slot is now inside the first 2 mobile screens (was 9.5 screens on the
  biggest BN pages). Ads now render where readers actually are.
- v15.1: the callback form sends the lead to WhatsApp automatically with name, phone, area,
  subject, case value band and page URL. Previously every one of those leads was discarded.
- Articles already had a WhatsApp form that opens chat with the article title prefilled.
- GA4 fires the whole funnel with area / service / page_path / urgency.
- Local landing pages have a sticky call bar, a callback form and 2 ad slots.

## What is still needed for USD 1,000/month
1. OWNER - answer every WhatsApp inquiry within 10 minutes. Response time is the single
   biggest multiplier on close rate. Set a notification for 01955-802007.
2. OWNER - ask two qualifying questions in the first reply: (a) what is the matter and how
   far along is it, (b) what is the estimated value of the dispute. Then quote a fixed
   consultation fee and the case fee in writing.
3. OWNER - ask every closed client for a Google review on the business profile. Reviews are
   the ranking signal for the local pages, and local pages are the highest-intent traffic.
4. OWNER - publish a Google Business Profile post every week (the card is already written in
   gbp-automation/queue/NEXT-POST-TO-PASTE.md) and upload real chamber photos. The 46 chamber
   image slots on the site are still gradient placeholders - real photos lift both CTR and
   conversion, and the same photos are needed for the business profile.
5. OWNER - 6 off-site NAP citations + NRB community posts. The NRB queries have the least
   competition of all 15 tracked queries and currently rank nowhere.
6. AGENT (code) - the remaining fixes: 15 long titles, 45 meta descriptions, 1 broken link,
   1 thin post, 30 broken asset references, the 5 dead URLs -> 301, the 30 not-indexed URLs ->
   internal links, the 12 leak-query title rewrites, twin-page consolidation.
   See master-prompt-v15.2-audit-fixes.md.
7. ME - weekly: one GSC/GA4/AdSense export -> one prioritised card. Give me the exports
   (xlsx) or let your GA4-connected agent pull them, and I will do the analysis.

## The weekly report that must exist (ask your GA4-connected agent for this)
For the last 28 days, by landing page and topic:
  - GA4 events: local_consult_request (split by source=callback_form / form_submit),
    consult_request, whatsapp_click, call_click, form_submit
  - dimensions: page_path, area, service, urgency (new field)
  - AdSense: pageviews, page RPM, impressions, ad clicks, ad revenue
  - Google Search Console: clicks, impressions, CTR, average position for the tracked queries
  Deliverable: a table of (a) how many people asked, (b) which topic they asked about,
  (c) which area, (d) which value band, (e) how many became calls, (f) revenue per 1,000
  pageviews. If (f) is still near zero after v15+v15.1, the ads are still not rendering for
  real visitors and I need to see the AdSense "Ad serving status" page.

## What would change the math fastest
- A single retained client who pays a monthly retainer (BDT 10,000-30,000/month) is worth
  more than a year of AdSense. Offer it: "chamber retainer - monthly legal consultation +
  document review + priority appointments".
- A fixed-price "case document review" product at BDT 1,500-3,000 sells on every page that
  mentions a procedure. It converts the many visitors who are not ready to retain anyone.
