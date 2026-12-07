# PROMPT - grant the MCode agent (me) write access to this GitHub repo

You are the Antigravity build agent for Adv-Shah-Alam. You have this repo checked out and
GitHub credentials. Your ONE job in this prompt: give the MCode agent push access to the
repository, then report exactly what you did. Then do the repo hygiene fix at the end.

CONTEXT: I am a separate agent (MCode) working in a Linux sandbox that has git, ssh and
npm, and can reach github.com and the npm registry. I cannot see this repo yet because I
have no credential. Once I have a deploy key with write access I can clone the repo, run
the CI gates myself (npm ci and npm run ci:qa), open branches, commit and push - which
takes the paste-and-wait loop out of the owner's day.

MY PUBLIC SSH KEY (add this to the repo):

ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIEXehGxk6HYZYfdg3Ivwh/oSNAoAbYqJz67EAiFv9A2i mcode-agent@advmdshahalam

=====================================================================
STEP 1 - Work out the repo coordinates
=====================================================================
    cd <repo root>            (it is at /home/antigravity/salman3661/Adv-Shah-Alam)
    git remote get-url origin
Derive OWNER and REPO from that URL and print both, for example:
owner=salman3661  repo=Adv-Shah-Alam

=====================================================================
STEP 2 - Register my key as a deploy key WITH WRITE ACCESS
=====================================================================
Use the first path that works.

2a. If the gh CLI is available and authenticated:
      gh auth status
      gh api --method PUT repos/OWNER/REPO/keys -f title='MCode agent' -f key='ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIEXehGxk6HYZYfdg3Ivwh/oSNAoAbYqJz67EAiFv9A2i mcode-agent@advmdshahalam' -F read_only=false
    A 422 "key is already in use" means it is already registered - check with
    "gh api repos/OWNER/REPO/keys" and confirm read_only is false.

2b. Else if a GitHub token exists in the environment (GITHUB_TOKEN or GH_TOKEN) or in
    ~/.config/gh/hosts.yml:
      curl -X PUT -H "Authorization: Bearer TOKEN" -H "Accept: application/vnd.github+json"         https://api.github.com/repos/OWNER/REPO/keys         -d '{"title":"MCode agent","key":"ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIEXehGxk6HYZYfdg3Ivwh/oSNAoAbYqJz67EAiFv9A2i mcode-agent@advmdshahalam","read_only":false}'

2c. Else (no CLI, no token): print these instructions for the owner and then continue
    with step 4:
      https://github.com/OWNER/REPO/settings/keys/new
      Title: MCode agent
      Key : ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIEXehGxk6HYZYfdg3Ivwh/oSNAoAbYqJz67EAiFv9A2i mcode-agent@advmdshahalam
      Tick "Allow write access", then Add deploy key.

=====================================================================
STEP 3 - Verify and report these exact facts
=====================================================================
  - owner, repo, the exact origin URL, and whether the repo is private
    (gh api repos/OWNER/REPO --jq '.private')
  - the deploy key title and its read_only flag
  - the clone URL I should use: git@github.com:OWNER/REPO.git
  - whether the default branch is main
  - whether gh is available and authenticated for you (I will use you to open PRs)

=====================================================================
STEP 4 - Repo hygiene (do it while you are in the repo)
=====================================================================
The repo is bloated because build output and dependencies are committed.
    printf 'node_modules/\ndist/\nbuild/\n.out/\n.vercel/\n*.log\n.DS_Store\n' >> .gitignore
    git rm -r --cached dist node_modules build .vercel 2>/dev/null
    git add -A
    git commit -m 'chore: stop tracking build output and dependencies'
Report the .git size before and after (du -sh .git) and how many tracked files were removed.
Do NOT run git filter-repo and do NOT rewrite history - other clones exist.
Do NOT change the build scripts or the deployment pipeline (Vercel builds from the repo).
Put this commit on a separate branch named chore/repo-hygiene and do NOT merge it - say
clearly which branch it is on.

=====================================================================
STEP 5 - Leave the tree clean
=====================================================================
    git status --short
must be empty, or list exactly what is still pending.
Do not push anything in this prompt. Do not merge anything. Do not change site code.
