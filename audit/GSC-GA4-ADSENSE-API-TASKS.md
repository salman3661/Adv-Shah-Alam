# Tasks for the agent that has GSC + GA4 + AdSense connected

1. GSC - index requests (do these first, they cost nothing and every day of delay is lost
   impressions): URL Inspection -> Request Indexing for
   /bn/blog/agrim-jamin-abedon-niyom-bangladesh, /bn/blog/138-dhara-ni-act-cheque-dishonour-mamla-bangladesh,
   /bn/blog/probashi-krishi-jomi-malikana-sima-ain-bangladesh, /bn/blog/online-jomir-malikana-khatian-porcha-jachai-bangladesh,
   /bn/blog/probashi-talak-o-shontan-hefajot-muslim-paribarik-ain, /bn/blog/bangladeshe-shishu-dottok-o-ovibhabokotto-probashi-guide,
   /bn/blog/bidesh-theke-sompottir-power-of-attorney-bangladesh, /bn/blog/bangladesh-kagojpotro-sottayon-embassy-mofa-notary-guide,
   /bn/blog/money-suit-order-37-cpc-rin-aday-mamla-bangladesh, /bn/blog/fir-ejahar-hole-koroniyo-aini-podokkhep-bangladesh,
   /updates, /bn/updates
   plus the 30 "Crawled - currently not indexed" URLs from the coverage export, plus
   "Validate fix" on the 54 previously noindex pages.
2. GSC - export the two buckets that were not exported: "Not found (404)" (5) and
   "Blocked by robots.txt" (3), so the 404 list can be fixed.
3. AdSense - last 28 days: Pageviews, Page RPM, Ad serving status, Site review status, and
   the earnings report by page. The decisive test: GSC shows ~8,900 clicks/month, so if
   AdSense pageviews are roughly 12,000-20,000/month while earnings are still $0.10, the
   ads are not being counted (viewability/ad serving). If AdSense pageviews are near zero
   while GSC shows 300 clicks/day, ad serving itself is broken for real visitors - check
   ad serving status and that the AdSense property maps to advmdshahalam.me.
4. GA4 - report scroll_depth_50 and scroll_depth_90 split by page type (article / service /
   local) for the last 28 days. This is the independent confirmation of the ad-slot
   finding: the first manual ad slot currently sits 9.5 screens down on the biggest
   BN articles, so scroll depth tells us exactly what fraction of readers can ever see it.
5. GA4 - report the lead events (call_click, whatsapp_click, local_consult_request,
   form_submit) by landing page for the last 28 days. These are worth more than the ad
   clicks, and right now nobody has looked at them.
