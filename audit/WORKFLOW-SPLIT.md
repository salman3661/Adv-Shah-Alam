# advmdshahalam.me - who does what, and the road to #1 in Bangladesh

Owner decision (7 Dec 2026): the coding agent (Gemini / Antigravity) takes all coding and
bulk content writing. The MCode agent (me) is the strategist + verifier, because my runs
are expensive. You (owner) do the things only you can do.

## 1. THE ROUTING TABLE
| Work | Owner | Why |
|---|---|---|
| Code changes, new pages/templates, CI gates, bug fixes | Gemini agent | it has the repo, the Pro subscription, and the build pipeline; a coding turn for me costs ~10x more |
| Bulk content writing (new posts, BN twins, FAQ expansion, article refreshes) | Gemini agent | it can run dupcheck + hreflang + word-count gates in the same loop; volume work |
| Strategy: what to fix first, topic clusters, internal-link plan, anchor text, title formulas | ME | this is where the GSC numbers and my measurement decide the order; a bad plan here wastes a month of agent time |
| Verification after every release: live slot offsets, live CLS, sitemap, parity, redirects | ME | I catch what the agent's local gates cannot (no ads in a local build = false green). This has already caught 2 real defects |
| Daily health monitor + verdict line | ME (cron, 09:30 Dhaka) | free, automated, appends to FREEZE-DAILY-LOG.md |
| Weekly GSC/GA4/AdSense analysis + next release card | ME | I turn exports into one concrete prompt you paste to the agent |
| Google Business Profile posts, photos, review replies | YOU (I draft the paste-ready card) | needs your login |
| Off-site NAP citations, NRB community posts, client review requests | YOU | outreach, not code |
| GSC index requests / API tokens | YOU once, then ME | needs your account |
| Vercel deploy | merge to main | automatic |

Cost rule: never ask me to write code you can get from the agent. Ask me for
(a) a plan, (b) a verification verdict, (c) a paste-ready prompt, (d) a surgical fix I
cannot delegate safely.

## 2. THE "#1 IN BANGLADESH" ROADMAP (ranked by measured impact)
Current position (GSC, 3 months): 1.05M impressions, 26.6K clicks, CTR 2.5%, avg position 6.1,
~300 clicks/day. Position 1-3 CTR is 9.61%; position 4-10 CTR is 2.34% on 153,787 impressions
(86% of all impressions). Closing that gap alone = ~+3,700 clicks/month with ZERO new content.

W1. Move the 4-10 band into 1-3  (biggest single win, mostly content + internal links)
    - Pick the 10 money topics you already rank 4-10 for: property partition (সম্পত্তি বন্টন),
      land registration fee (জমি রেজিস্ট্রি খরচ), mutation (নামজারি), kabinnama fee, bail (জামিন),
      138 ধারা cheque, cyber crime, divorce (তালাক), NRB property, police clearance.
    - For each: ONE hub page per language (EN + BN) that owns the topic, then 5-10 supporting
      posts that link UP to the hub with exact-match anchors. The site is currently FLAT
      (800+ posts, no strong hubs) - Google cannot tell which page is authoritative.
    - Deliverable from Gemini: hub-and-spoke map + internal links + title formula applied.
    - Note: "বাবার সম্পত্তি বন্টন আইন বাংলাদেশ 2026" already sits at #1.5 with 15.1% CTR
      (542 clicks) - copy that title pattern onto the other 9 topics.

W2. Index everything that earns  (no content needed, pure plumbing)
    - 30 URLs are "crawled - currently not indexed" (incl. /updates and the new money pages):
      each needs >= 3 inbound links from real pages (home, service page, topic hub, local page).
    - 5 URLs return 404 but still have impressions -> 301 them to their hub.
    - Sitemap must be generated from the route table, not a hand list.
    - IndexNow after every build (already in the repo) + Bing Webmaster + GSC "Validate fix" on
      the 54 previously noindex pages.

W3. Earn trust signals (E-E-A-T) - legal is a YMYL topic, trust decides rankings
    - Real author page: chamber address, 10+ years, bar council enrolment, photos, review of
      every legal page ("Reviewed by Adv. Md. Shah Alam, 7 Dec 2026" + author schema).
    - sameAs: Google Business Profile, Facebook, LinkedIn, YouTube, chamber directory.
    - Real chamber photos (the 46 slots are gradient placeholders today) + GBP photo uploads.
    - Every legal page: statute citations, case references, last-updated + reviewer.

W4. CTR engineering  (same traffic, more clicks)
    - Answer-first: 2-3 line direct answer under the H1 (it becomes the snippet).
    - Title formula that already works: "<exact query> + 2026 + ঢাকা/Bangladesh".
    - FAQPage schema on posts (done) + sitelinks on service/local pages.
    - Internal link anchors must be the exact query phrase, not "click here".

W5. Local dominance (Uttara/Gulshan/Banani/Bashundhara/Turag/Dakshinkhan/Airport/Mirpur)
    - GBP posts weekly + photos + review requests (highest ROI for local intent).
    - NAP citations on the 6 off-site directories.
    - Local pages: click-to-call + callback form (already live) + the 2 ad slots (fixed today).

W6. Authority / off-site (slow, compounding)
    - NRB community posts (Facebook/LinkedIn/NRB forums) - the NRB queries have the least
      competition and zero presence right now.
    - Legal directories, .gov.bd reference mentions, YouTube explainer with the same topic.

## 3. THE CONTRACT WITH THE AGENT (keeps my verification cheap)
Every release, the agent must report EXACTLY this, or my verification cannot be cheap:
 1. commit SHA + branch + merge commit
 2. sitemap URL count + any URL added/removed
 3. per-page table: page -> ad slot offsets (px) -> slot count
 4. live CLS before/after per sampled page
 5. every URL 301'd (from -> to) and every URL deleted (must be none)
 6. gate list with PASS/FAIL
 7. what was NOT done and why
I verify with one Chromium probe against the live site (not a rebuild) and give a go/no-go.

## 4. HOW TO USE ME WITHOUT BURNING MONEY
- Batch your questions: one message with everything, not 5 small ones (each turn re-reads context).
- Ask for a card, not code. I write the prompt; the agent implements.
- I read your GSC exports (xlsx) directly - drop them in and I will analyse. That is much
  cheaper than asking me to log into anything.
- Ask me "should I paste this to the agent or ask you to do it?" - that is the cheapest
  question you can ask me and it protects the budget.
- I have GitHub write access now, so surgical fixes (1 file, 1 gate) are safe for me to do
  directly when the agent is slow or when a release needs a hotfix.

## 5. WHAT TO DO NEXT (this week)
1. MERGE the branch I pushed: feat/ad-placement-v15 (commit 15f1e25).
   https://github.com/salman3661/Adv-Shah-Alam/pull/new/feat/ad-placement-v15
   Then I will run the live placement + CLS gate against production and confirm the slot
   moved (8,035px -> ~900px) in the real world, not just in the local build.
2. Ask the Gemini agent to execute MASTER-PROMPT-v15-ALL-IN-ONE.md phases 3, 4 and 5
   (301 consolidation + the 5 dead URLs, title rewrite for the 12 leak queries, 308 apex +
   asset noindex + internal links for the 16 not-indexed pages). Phases 1-2 are done.
3. Give me the GSC "Queries" + "Pages" export (28 days) after the merge - I will produce the
   exact hub-and-spoke map for W1 so the agent does not guess which pages to consolidate.
4. Owner-only, start now: publish the GBP post (gbp-automation/queue/NEXT-POST-TO-PASTE.md),
   upload real chamber photos, request reviews from 3 past clients.
