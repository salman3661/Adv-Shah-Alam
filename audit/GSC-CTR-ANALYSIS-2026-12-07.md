# advmdshahalam.me - what the Search Console export actually says (7 Dec 2026)

Source: GSC Performance exports (last 24h / 7d / 3 months) + Coverage Drilldown exports,
cross-checked against live production on 7 Dec 2026.

## 1. Correction to my earlier advice
My 6 Dec note said the site gets "almost no impressions" because only 5 of 15 hand-picked
commercial queries ranked. That was wrong - it came from a 15-query sample of hard commercial
terms. The real data:

  last 24 hours   251 clicks   12.4K impressions   CTR 2.0%   avg position 6.8
  last 7 days   1,867 clicks   91.1K impressions   CTR 2.1%   avg position ~5
  last 3 months 26.6K clicks   1.05M impressions   CTR 2.5%   avg position 6.1
  devices        mobile 22,514 clicks (85%)  desktop 4,013  tablet 88

So the site has REAL traffic: about 300 clicks/day, 13-16K impressions/day.
The problem is not traffic volume. It is (a) click-through on the pages you already reach and
(b) where the ads sit on those pages.

## 2. Where the clicks are being lost - position bands (3 months, top 1000 queries)

  position band   queries   impressions      clicks     CTR
  1-3                99         23,211        2,230     9.61%
  4-10              770        153,787        3,605     2.34%   <-- 86% of impressions
  11-20              27          1,490           68     4.56%
  21+                10            125           21     16.8% (tiny sample)

At position 1-3 your CTR is 9.6%. At position 4-10 it is 2.3% on 153,787 impressions.
If the position 4-10 set converted like the position 1-3 set you would gain
+11,170 clicks per 3 months = about +3,700 clicks per month from the SAME impressions.
That is the single biggest lever on the site and it costs no traffic - it is title/snippet
work plus winning the slot for the queries you are already close on.

## 3. Twin pages are splitting the same intent - the losers get ~1% CTR

  family            winner page (CTR)                        loser page(s) (CTR)
  বাবার সম্পত্তি      "বাবার সম্পত্তি বন্টন আইন বাংলাদেশ 2026"     "বাবার সম্পত্তি ভাগের নিয়ম" 178 cl @ 2.98
                     542 cl, 15.1% CTR, pos 1.5                "বাবার সম্পত্তি ভাগের নিয়ম" 35 cl @ 1.7%
                     (bn) /babar-sampatti-banton-ain-bangladesh-2026   (bn) /babar-sampatti-banton-faraiz-ain-2026-bn 96 cl @ 6.0%
                                                                (bn) /babar-sampatti-bantay-faraiz-ain-hisab-bd 6 cl
  মায়ের সম্পত্তি      "মায়ের সম্পত্তি ভাগের নিয়ম 2026" 267 cl      "মায়ের সম্পত্তি ভাগের নিয়ম" 35 cl @ 1.7%
                     pos 1.68                                  (bn) /mayer-sampatti-vibhajan-ain-shathik-niyom 3,829 imp, 38 cl, 1.0%
                                                                (bn) /mayer-sampatti-vibhajan-ain-bangladesh-2026 518 cl @ 2.4%
  জমি রেজিস্ট্রি খরচ  "land registration fee in bangladesh 2026"   "জমি রেজিস্ট্রি খরচ কত 2026" 3,118 imp, 36 cl, 1.2%
                     129 cl, 16% CTR, pos 2.3                   "জমি রেজিস্ট্রেশন খরচ ক্যালকুলেটর 2026" 2,306 imp, 68 cl, 2.9%
  চেক ডিজঅনার       /blog/cheque-dishonour-legal-notice-pathanor  ~10 EN+BN pages with almost no clicks:
                     3,120 imp, 79 cl, 2.5%                     cheque-dishonour-138-ni-act-settlement-compromise-solenama-guide
                                                                103 imp, 0 cl | cheque-dishonour-case-section-138-bangladesh-expats
                                                                122 imp, 0 cl | cheque-dishonour-138-ni-act-guide-bangladesh 5 imp, 0 cl
  নামজারি           "নামজারি আবেদন ট্রাকিং নাম্বার" 65 cl @ 5.1% "ই নামজারি আবেদন চেক" 3,165 imp, 30 cl, 0.9%
                                                                "নামজারি আবেদন চেক" 2,829 imp, 29 cl, 1.0%
                                                                "নামজারি আবেদন ট্রাকিং" 2,947 imp, 73 cl, 2.5%
                                                                (bn) /e-namjari-tracking-mutation-check 19,301 imp, 367 cl, 1.9%
  bail bond         /bn/blog/bail-bond-jamin-nama-dakhil-surety-  "bail bond" query: 7,188 imp, 9 clicks, 0.1% CTR, pos 6.03
                     niyom-2026 270 imp, 9 cl, 3.3%              /blog/bail-bond-meaning-rules-bangladesh 9,397 imp, 23 cl, 0.2%

## 4. Navigation queries inflate impressions but never convert
dlrms (6,982 imp, 59 cl), pcc.police.gov.bd (5,921 imp, 14 cl), rs khatian online check,
bangladesh land record online - the user wants the .gov.bd portal, so they never click you.
/bn/blog/dlrms-bhumi-tathya-bangladesh-2026 = 12,513 imp, 165 cl, 1.3% CTR.
These queries drag your impression-weighted CTR down. Keep the pages (they do convert a
little) but make them a step-by-step guide + official link so you are the useful answer.

## 5. The real reason there is no money: the ad slots are 9-18 screens down
Measured on production, mobile 390x844:

  /bn/blog/biye-notun-ain-2026-kabinnama-sarkari-fee-hisab  (20,273px = 24 screens)
     manual slot 1  at 8,035px  = 9.5 screens down   <-- nothing to see it
     manual slot 2  at 15,156px = 18 screens down
  /blog/cyber-crime-helpline-bangladesh-2026 (34,398px = 40.8 screens)
     manual slots at 3, 18.2, 29.1 and 34.2 screens
  /bn/blog/sampatti-uttoradhikar-ain-2026-bn - 28,896px, last slot at 34.2 screens

Ads fill (the ad server returns HTTP 200 and the creatives render: 1-3 of 4 elements filled
on every top-traffic page, ads.txt is valid: pub-1781126556775676 = the site's client id).
But an ad only counts for revenue when it is at least 50% visible for 1 second. A reader
does not scroll to screen 9.5 on a 24-screen article, so those impressions are never
billable. The only viewable format on these pages is the collapsed 52x52 anchor icon.
Result: real traffic, real ads, and $0.10 of revenue.

Fix = put the first manual slot within the first 1-1.5 screens (after the hero + Quick
Answer), the second at 35-45% of the document, the third at 65-75%. Never below 85%.
This single change is worth more than every content idea in the plan.

## 6. Indexing status (GSC coverage drilldown, checked against production)
  sitemap 864 URLs, 0 non-200 - the sitemap itself is healthy
  344  page with redirect        old /blog/* and /bn/blog/* slugs + non-www variants - normal
  54   excluded by noindex       VERIFIED FIXED: those URLs now serve index,follow and are in
                                  the sitemap. GSC just has not re-crawled. Press "Validate fix".
  30   crawled - not indexed     includes /updates, the new v13/v14 money pages,
                                  /services/corporate-lawyer, /services/property-lawyer,
                                  /blog/cheque-bounce-case-defend-bangladesh - these need
                                  inbound internal links, not manual sitemap work
  9    alternate with canonical  /blog?cat=... and /contact?service=... - fine
  5    not found (404)            not exported - request that export
  3    blocked by robots.txt      not exported (robots.txt blocks /admin, /api/, ?q= URLs)

Technical extras:
  apex advmdshahalam.me -> www is 307 (temporary). Make it 308 so link signals are kept.
  /adv-md-shah-alam.png is being crawled as a page - serve images with
  X-Robots-Tag: noindex or 404 them so they leave the index.

## 7. What your other agent (with GSC + GA4 + AdSense connected) should pull
1. AdSense: last 28 days - Pageviews, Page RPM, Ad serving status, Site review status.
   Test: if AdSense pageviews are roughly 2x GSC clicks (12-20K/month) but earnings are
   still $0.10, it is a viewability/ad-serving problem (which is what we measured). If
   AdSense pageviews are near zero while GSC shows 300 clicks/day, the ads are not being
   counted at all - check ad serving status and the AdSense property mapping.
2. GA4: scroll_depth_50 / scroll_depth_90 by page type - this confirms whether slot 1 at
   9.5 screens is ever seen.
3. GSC: URL inspection -> Request Indexing for the 12 new URLs and the 30
   crawled-not-indexed URLs, and "Validate fix" on the 54 noindex pages.
