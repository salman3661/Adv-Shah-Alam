# Connect GitHub to the MCode agent (advmdshahalam.me)

Both routes below are already prepared from my side. Pick ONE - Route A needs no
secret at all, Route B uses the encrypted secret store.

Current state (verified 7 Dec 2026):
  git 2.39.5 present, ssh-keygen present, github.com reachable over HTTPS,
  npm registry reachable -> I can clone the repo, npm ci, run the 18 CI gates,
  edit code, commit, push and open pull requests.
  Missing: any credential. That is the only thing left to do.

## ROUTE A - SSH deploy key (recommended, no token anywhere)
I already generated the key pair. My public key (add this in GitHub):

  ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIEXehGxk6HYZYfdg3Ivwh/oSNAoAbYqJz67EAiFv9A2i mcode-agent@advmdshahalam

Steps:
  1. Open the repo on github.com (your Adv-Shah-Alam repo).
  2. Settings -> Deploy keys -> Add deploy key
  3. Title: "MCode agent"   Key: paste the line above
  4. Tick "Allow write access" (only if you want me to push branches)
  5. Save.
Note: the private key lives only in my sandbox. If the sandbox is ever reset I
regenerate it and you re-paste the public key - that is the only maintenance.

## ROUTE B - fine-grained personal access token in the encrypted secret store
Steps:
  1. github.com -> your avatar -> Settings -> Developer settings ->
     Personal access tokens -> Fine-grained tokens -> Generate new token
  2. Token name: "MCode agent"
     Expiration: 90 days
     Resource owner: your account
     Repository access: "Only select repositories" -> tick Adv-Shah-Alam
     Repository permissions:
        Contents            : Read and write
        Pull requests       : Read and write
        Metadata            : Read-only (automatic)
  3. Generate token, copy it once (it starts with github_pat_).
  4. Store it as a secret named GITHUB_TOKEN in the MCode app (secrets screen),
     OR paste it to me once and I will store it encrypted immediately - after that
     the value never appears in the chat again and my commands use the
     GITHUB_TOKEN environment variable.

## Step 3 (both routes) - tell me the repo URL
On the machine that has the repo (the Antigravity builder, path
/home/antigravity/salman3661/Adv-Shah-Alam) run:   git remote -v
Send me the "origin" URL (github.com/<you>/Adv-Shah-Alam.git).

## What I will do once connected
  git clone <url> /workspace/repo/Adv-Shah-Alam
  npm ci                      (npm registry is reachable from my sandbox)
  npm run ci:qa               (run the 18 gates myself to see the baseline)
  git checkout -b feat/<name> -> edit -> npm run ci:qa -> git commit -> git push
  open a pull request for you to review and merge to main (Vercel deploys on merge)

## What stays the same either way
  - I still verify every release on the LIVE site (ad slot offsets, CLS with real ads,
    sitemap, parity, redirects) - that does not need GitHub access.
  - The daily monitor keeps running and appending to FREEZE-DAILY-LOG.md.
  - The master-prompt cards keep working if you keep pasting them to the Gemini agent.
    GitHub access is an upgrade, not a requirement.

## Optional but useful
  Mirror this audit folder (monitor script, daily log, all master cards) into the same
  repo under /audit/ so nothing is lost if the workspace mount is wiped again.
  It is already a local git repo (25 files, first commit 9673669) - one push command.
