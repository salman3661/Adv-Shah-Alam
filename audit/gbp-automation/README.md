# gbp-automation — Google Business Profile toolkit (advmdshahalam.me)

STATUS: DRAFT-ONLY. The GBP API token does not exist yet, so publishing is
dormant by design (owner decision, 1 Dec 2026). The owner publishes manually
until a token appears; once ~/.gbp/token.json exists the weekly job publishes
automatically with no per-post approval.

FILES
  queue/posts.json           pending + published GBP posts (append only, never
                             reset a done flag)
  queue/NEXT-POST-TO-PASTE.md paste-ready card the owner uses by hand
  gbp-post.mjs               publish the oldest pending entry (needs --apply)
  gbp-reviews.mjs            list + reply to Google reviews (needs --apply)
  gbp-metrics.mjs            fetch N days of GBP performance metrics
  logs/                      run logs

TOKEN FILE (not present yet) ~/.gbp/token.json
  { "access_token": "...", "account_id": "...", "location_id": "..." }
  or set the env var GBP_TOKEN_FILE to a different path.

API NOTE: these scripts target the Google Business Profile API v4 endpoints
    https://accounts.googleapis.com/v1/{account_id}/locations/{location_id}
with a short-lived OAuth access token. They were written against that spec but
have NEVER been executed against the live API (no token), so the first run with
a real token should be treated as a test run: check the log before publishing.
