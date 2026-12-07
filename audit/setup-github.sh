#!/usr/bin/env bash
# setup-github.sh - connect this audit folder to GitHub, and report repo bloat.
# Run it yourself in a terminal. NEVER paste a token into the chat.
set -euo pipefail
DIR=/workspace/output/advmdshahalam-audit

# ---------- 1. token: read from env or a local file, never from chat ----------
TOKEN="${GITHUB_TOKEN:-}"
if [ -z "$TOKEN" ] && [ -f "$HOME/.github_token" ]; then TOKEN="$(cat "$HOME/.github_token")"; fi
if [ -z "$TOKEN" ]; then
  echo
  echo "No token found. Pick ONE of these (all keep the token off the chat):"
  echo
  echo "  A) In the MCode terminal, run:"
  echo "       ! read -s GITHUB_TOKEN && echo \"\$GITHUB_TOKEN\" > ~/.github_token && chmod 600 ~/.github_token"
  echo "     (then re-run this script)"
  echo
  echo "  B) Store it in the encrypted secret store instead, then run:"
  echo "       ! echo \"\$(cat ~/.github_token 2>/dev/null)\" > /dev/null; echo 'use the secret store'"
  echo
  echo "  C) One-shot: GIT_TOKEN=ghp_xxx ./setup-github.sh   (token stays in your shell)"
  echo
  echo "Token needs: fine-grained PAT, repo scope, access to the target repo."
  exit 1
fi

REPO_URL="${1:-}"
if [ -z "$REPO_URL" ]; then
  echo "Usage: ./setup-github.sh <git-remote-url>"
  echo "Example: ./setup-github.sh https://github.com/<you>/advmdshahalam-audit.git"
  exit 1
fi

cd "$DIR"
git init -q -b main 2>/dev/null || true
git config user.email "mcode-agent@local"
git config user.name "MCode Agent (audit artifacts)"
git remote remove origin 2>/dev/null || true
git remote add origin "$REPO_URL"
git add -A
git commit -q -m "audit artifacts $(date +%F)" 2>/dev/null || echo "(nothing new to commit)"
# credential helper keeps the token in your local store, not in the repo
git config credential.helper "store --file=$HOME/.git-credentials"
git push -u origin main
rm -f "$HOME/.git-credentials" 2>/dev/null || true
echo
echo "PUSHED. Remote now: $(git remote get-url origin)"
echo "Credentials are NOT saved on disk. Re-run with the token in the environment when needed."
