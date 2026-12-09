#!/usr/bin/env bash
# Publish the site to Cloudflare Pages (https://pranavwedsmanu.pages.dev).
# Needs CLOUDFLARE_API_TOKEN (Pages: Edit) and CLOUDFLARE_ACCOUNT_ID in the environment.
# Run `node tools/release.mjs` first so every link has a fresh ?v= version.
set -euo pipefail
cd "$(dirname "$0")/.."
export WRANGLER_HOME="$(mktemp -d)"
OUT=$(mktemp -d)
git archive HEAD | tar -x -C "$OUT"
rm -rf "$OUT/tools" "$OUT/README.md" "$OUT/.nojekyll"
npx -y wrangler@latest pages deploy "$OUT" --project-name pranavwedsmanu --branch main --commit-dirty=true
