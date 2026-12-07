# Master prompt index - advmdshahalam.me

Workflow: Gemini / Antigravity agent = coder (it has the repo + Pro subscription).
MCode agent (me) = analysis, live verification, monitoring, next card.
You only need to paste ONE card at a time, in this order.

Paste instruction for the Gemini agent (single line, then the file):
  "Read /workspace/output/advmdshahalam-audit/<FILE> and execute it exactly.
   Do not delete any URL that has impressions. Report the acceptance numbers."

| # | File | What it does | Revenue impact | Status |
|---|------|--------------|----------------|--------|
| 1 | master-prompt-v15-ctr-and-ad-placement.md | Move ad slots to the top (slot 1 <= 1200px), 301 the twin-page families, rewrite titles for the CTR leaks, 308 for apex, internal links for the 30 not-indexed URLs, adds an ad-placement CI gate | HIGHEST - this is why $0.10 | ready to paste |
| 2 | master-prompt-v14.1-live-ad-cls.md | Fix live-ad CLS on the 16 local pages (fixed-height slot wrappers + contain: layout paint) + a live CLS gate that measures the deployed URL | HIGH - protects Core Web Vitals after #1 | ready to paste |
| 3 | master-prompt-v14-ads-traffic.md | (v13/v14 release - already shipped 6 Dec, merged 52ae420) | done | shipped |
| - | GSC-GA4-ADSENSE-API-TASKS.md | Not a build card - the list for your agent that has GSC + GA4 + AdSense connected | HIGH - index requests + the earnings proof | do today |
| - | GSC-CTR-ANALYSIS-2026-12-07.md | The numbers behind card #1 (position bands, click leaks, ad slot measurements) | reference | read if needed |
| - | REVENUE-PLAN-2026-12-06.md | The 6 revenue levers, 12-URL GSC index list, GBP + NAP + NRB checklist | context | read once |
| - | gbp-automation/queue/NEXT-POST-TO-PASTE.md | Paste-ready GBP post (Bangla) - publish manually in business.google.com | quick win | publish today |

## Why #1 is the priority (measured on production, 7 Dec 2026)
- GSC: 1.05M impressions, 26.6K clicks, 3 months -> traffic is fine (~300 clicks/day).
- Position 1-3 CTR 9.61% vs position 4-10 CTR 2.34% on 153,787 impressions (86% of all).
  Closing that gap = about +3,700 clicks/month from the SAME impressions.
- Ad slots on the biggest articles sit 9.5 and 18 screens down (24-screen page).
  Ads fill but are never 50% visible for 1s -> no billable impression -> no revenue.
- ads.txt is valid, so the ads are authorised; they are simply never seen.

## After each paste
Tell me what the Gemini agent reported, or just say "done" - I will re-verify on the
live site (ad slot offsets, CLS with real ads, sitemap, parity, redirects) and write
the next card. The daily monitor also runs every morning at 9:30 Dhaka and appends a
verdict line to FREEZE-DAILY-LOG.md.
