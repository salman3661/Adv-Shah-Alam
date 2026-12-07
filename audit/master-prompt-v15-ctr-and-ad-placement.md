# master-prompt-v15 - advmdshahalam.me: ad placement for revenue + CTR on twin pages

Paste this to the Antigravity build agent. Repo: Adv-Shah-Alam.
DO NOT delete any URL that has impressions. Protect these numbers at all times:
sitemap 864 URLs all 200, redirects 48/48, parity 8/12 (the 4 known client-side title
overrides), CLS <= 0.05 on mobile WITH live ads, all 18 CI gates green.

## Why (measured on production 7 Dec 2026)
The site gets real traffic - 1.05M impressions and 26.6K clicks in 3 months, ~300
clicks/day, 85% mobile. AdSense shows almost no earnings. Two root causes, both
fixable in code, no new traffic required:

1) AD SLOTS ARE TOO FAR DOWN. On /bn/blog/biye-notun-ain-2026-kabinnama-sarkari-fee-hisab
   (20,273px = 24 mobile screens) manual slot 1 sits at 8,035px (9.5 screens) and slot 2
   at 15,156px (18 screens). On /blog/cyber-crime-helpline-bangladesh-2026 (40.8 screens)
   slots sit at 3, 18.2, 29.1 and 34.2 screens. An ad only earns when >=50% visible for 1s,
   so those slots are never billable. Ads DO fill (server returns 200, creatives render,
   ads.txt is valid) - they are simply never seen.

2) TWIN PAGES SPLIT ONE INTENT AND THE LOSERS GET ~1% CTR. Position 1-3 queries get
   9.61% CTR; position 4-10 queries (153,787 impressions = 86% of all impressions) get
   2.34%. Closing that gap is worth about +3,700 clicks/month from the SAME impressions.

## A) AD SLOT PLACEMENT (do this first, it is the earnings fix)
For every article page (EN and BN), on mobile 390x844:
  slot 1  within the FIRST 1.5 screens   -> top <= 1,200px from document top
           place it directly after the hero + Quick Answer block, BEFORE the first long
           H2 section, so it is visible without any scrolling
  slot 2  35-45% of document height
  slot 3  65-75% of document height
  no manual slot may sit below 85% of document height
For long articles (20k+ px) add a 4th slot at 85-90% only if the article continues.
BN posts currently have 2 slots at 9.5 and 18 screens - bring BN to the same rhythm as EN
(3 slots: <=1.5 screens, ~40%, ~70%).
Service pages: slot 1 within the first 1.5 screens as well. Local pages: slot 1 after the
Quick Answer block (already close to the top - verify).
Keep the .adsense-wrapper.ad-slot-reserved behaviour from v14.1: fixed height before the ad
loads (mobile 250px, desktop 250px) plus contain: layout paint, so inserting the creative
cannot move anything. Keep the sticky call bar OFF article pages and make sure nothing
overlaps the AdSense anchor (currently a collapsed 52x52 icon bottom-right at x=322).
Do NOT change ad unit IDs. Do NOT change the number of slots on service pages (4) or home (3).

## B) CONSOLIDATE THE TWIN PAGE FAMILIES (one page per intent, 301 the rest)
For each family below pick the page that already has the best CTR/position, make its title
and intro match the winning query exactly, and 301 (not noindex) every sibling to it.
Never delete a URL - use a permanent 301 so the link signals and impressions transfer.

  family                     keep (winner)                                   301 the siblings to it
  বাবার সম্পত্তি বন্টন        /bn/blog/sampatti-uttoradhikar-ain-2026-bn         /bn/blog/babar-sampatti-banton-ain-bangladesh-2026
                            (542 cl, 15.1% CTR, pos 1.5)                     /bn/blog/babar-sampatti-banton-faraiz-ain-2026-bn
                                                                     /bn/blog/babar-sampatti-bantay-faraiz-ain-hisab-bd
                                                                     /bn/blog/babar-sampatti-bantay-ain-bangladesh
                                                                     and the matching EN pages on the same topic
  মায়ের সম্পত্তি ভাগ         the page ranking for "মায়ের সম্পত্তি ভাগের নিয়ম 2026"  /bn/blog/mayer-sampatti-vibhajan-ain-shathik-niyom
                            (267 cl, pos 1.68)                              /bn/blog/mayer-sampatti-vibhajan-ain-bangladesh-2026
                                                                     /bn/blog/mayer-sampatti-theke-chele-meyer-odhikar-2026
                                                                     /blog/mayer-sampatti-vibhajan-ain-bangladesh-2026
  জমি রেজিস্ট্রি খরচ        the page ranking for "land registration fee in bangladesh 2026"  the pages behind "জমি রেজিস্ট্রি খরচ কত 2026",
                            (129 cl, 16% CTR, pos 2.3)                       "জমি রেজিস্ট্রেশন খরচ ক্যালকুলেটর 2026",
                                                                     /blog/land-registration-cost-fees-calculator-bangladesh-2026
  চেক ডিজঅনার / 138 ধারা    ONE EN hub + ONE BN hub (the 138 ধারা cheque dishonour    the other ~8 EN+BN cheque pages that earn
                            page that already ranks)                          ~0 clicks: cheque-dishonour-138-ni-act-settlement-compromise-
                                                                     solenama-guide, cheque-dishonour-case-section-138-bangladesh-expats,
                                                                     cheque-dishonour-138-ni-act-guide-bangladesh, cheque-dishonour-case-law-bangladesh,
                                                                     section-138-ni-act-cheque-bounce-bail-punishment-bangladesh,
                                                                     cheque-bounce-138-ni-act-legal-notice-2026-bn, etc.
  নামজারি ট্রাকিং            the page ranking for "নামজারি আবেদন ট্রাকিং নাম্বর"     the siblings behind "ই নামজারি আবেদন চেক" (0.9%),
                                                                     "নামজারি আবেদন চেক" (1.0%), "নামজারি আবেদন ট্রাকিং" (2.5%),
                                                                     /bn/blog/e-namjari-tracking-status-check-online-mutation-2026-bn
  bail bond                  the page that ranks for "bail bond"                  /blog/bail-bond-surety-rules-bangladesh
                                                                     /bn/blog/bail-bond-jamin-nama-dakhil-surety-niyom-2026
                                                                     and the 2026-2027 rewrites of the same topic
Every 301 must point to the sibling that already has the best position, must be a real 301,
must keep the target published and in sitemap.xml, and must be added to the redirect-chain
gate. After the 301, that page's impressions should show up on the target - check in GSC
that the target's impressions rise instead of dropping.

## C) TITLE / SNIPPET REWRITE FOR THE LEAKS
Only for pages that will NOT be 301'd. Lead with the exact query string that already
impressions them, and keep the year + Bangla/English qualifier that the winners use:
  "bail bond" - make the title start with the literal phrase (EN) / "জামিন বন্ড" (BN)
  "জমি রেজিস্ট্রি খরচ কত 2026" - start with that phrase, keep "2026" and add ঢাকা
  "নামজারি আবেদন ট্রাকিং" - start with that phrase
  "ই নামজারি আবেদন চেক" / "নামজারি আবেদন চেক" - one phrasing only, do not keep all three
  "মায়ের সম্পত্তি ভাগের নিয়ম" - keep the 2026 suffix on the winner
Add a 2-3 line answer directly under the H1 for these queries (it becomes the snippet and
it lifts CTR on position 4-10 pages). metaTitle <= 58 chars, metaDescription 150-160 chars.

## D) TECHNICAL
1. apex -> www: change the 307 to a permanent 308 in vercel.json so link signals are kept.
2. Serve images with X-Robots-Tag: noindex (or 404 the path) so /adv-md-shah-alam.png and
   similar image URLs stop appearing in the index.
3. Give the 30 "Crawled - currently not indexed" URLs at least 3 inbound internal links each
   from real pages (not just the sitemap): link them from the matching service page, the
   matching topic hub, /updates, and the relevant local page. The new v13/v14 money pages,
   /updates and /bn/updates are the most important ones.
4. Leave the 54 previously noindex pages alone - they now serve index,follow and are in the
   sitemap; GSC just needs to re-crawl them.

## E) ACCEPTANCE (prove it, do not assert it)
- New gate scripts/qa/ad-placement.mjs: for 20 sampled article pages (10 EN, 10 BN, mix of
  the top-traffic ones), load the DEPLOYED site at 390x844, record the offsetTop of every
  manual ad slot and the document height, and assert slot 1 <= 1200px, no slot > 85% of
  document height, and that the page has the intended slot count. It must run against
  production, not the local dist.
- Keep the v14.1 live-ad CLS gate: CLS <= 0.05 on mobile with live ads.
- All 18 existing gates stay green; redirect-chain now covers every new 301.
- Report: for each consolidated family, the URL kept and the URLs 301'd; and for the 20
  sampled pages, the measured slot offsets.
