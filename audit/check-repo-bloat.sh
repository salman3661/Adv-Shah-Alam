#!/usr/bin/env bash
# check-repo-bloat.sh - run INSIDE the site repo (Adv-Shah-Alam) to find what is bloating it.
set -u
cd "${1:-.}" || exit 1
echo "=== top 12 biggest folders ==="
du -sh ./*/ 2>/dev/null | sort -h | tail -12
echo
echo "=== .git size ==="
du -sh .git 2>/dev/null
echo
echo "=== is build output committed? ==="
git ls-files | grep -cE '^(dist|build|out|\.vercel)/' | sed 's/^/  tracked build files: /'
git ls-files | grep -cE '^node_modules/' | sed 's/^/  tracked node_modules files: /'
echo
echo "=== tracked file count by top dir ==="
git ls-files | awk -F/ '{print $1}' | sort | uniq -c | sort -rn | head -10
echo
echo "=== .gitignore (if any) ==="
cat .gitignore 2>/dev/null || echo "  (no .gitignore)"
echo
echo "=== fix (read before running) ==="
cat <<'FIX'
If dist/ or node_modules/ are tracked, the repo grows by ~864 prerendered pages on EVERY build:
  printf 'node_modules/\ndist/\nbuild/\n.out/\n.vercel/\n*.log\n.DS_Store\n' >> .gitignore
  git rm -r --cached dist node_modules build .vercel 2>/dev/null
  git add -A && git commit -m 'chore: stop tracking build output and dependencies'
  # optional, prunes history (rewrites SHAs - do it only if nobody else has clones):
  #   git filter-repo --path dist --path node_modules --invert-paths
FIX
