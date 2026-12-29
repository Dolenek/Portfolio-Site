#!/usr/bin/env bash
set -euo pipefail

cd "${STATE_DIRECTORY:-/var/lib/portfolio-site}"
repo=https://github.com/Dolenek/Portfolio-Site.git
refs=$(git ls-remote --heads "$repo" main deploy)
main=$(awk '$2 == "refs/heads/main" {print $1}' <<< "$refs")
[[ $main =~ ^[0-9a-f]{40}$ ]] || exit 1
if [[ -f current/revision.txt && $(<current/revision.txt) == "$main" ]]; then
  exit 0
fi

# While CI is building, keep serving the last successful release.
published=$(awk '$2 == "refs/heads/deploy" {print $1}' <<< "$refs")
[[ -n $published ]] || exit 0
[[ $published =~ ^[0-9a-f]{40}$ ]] || exit 1
if [[ ! -d builds.git ]]; then
  git init -q --bare builds.git
fi
# A persistent ref lets Git negotiate deltas. FETCH_HEAD alone refetches all media.
ref=refs/remotes/origin/deploy
if [[ $(git --git-dir=builds.git rev-parse --verify -q "$ref") != "$published" ]]; then
  git --git-dir=builds.git fetch -q --depth=1 --no-tags "$repo" "+refs/heads/deploy:$ref"
fi
revision=$(git --git-dir=builds.git show "$ref:revision.txt")
[[ $revision == "$main" ]] || exit 0

# Only regular static files are allowed in the web root.
git --git-dir=builds.git ls-tree -r "$ref" | awk '$1 != "100644" {bad=1} END {exit bad}'
slot=blue
if [[ $(readlink current || true) == blue ]]; then
  slot=green
fi
mkdir -p "$slot"
staging=$(mktemp -d)
trap 'rm -rf -- "$staging"' EXIT
git --git-dir=builds.git archive "$ref" | tar -xf - -C "$staging"
test -s "$staging/index.html"
# A rollback to a release of the former SPA only has an index.
if grep -q 'data-version=' "$staging/index.html"; then
  for file in about.html projects.html cs/index.html cs/about.html cs/projects.html sitemap.xml; do
    test -s "$staging/$file"
  done
fi
test -s "$staging/revision.txt"
test -d "$staging/assets"
# Older releases have no .gz files. Never publish a stale compressed response.
find "$staging" -type f -name '*.gz' -print0 | while IFS= read -r -d '' file; do
  gzip -dc -- "$file" | cmp - "${file%.gz}"
done
# The archive timestamps every file with the commit time, even unchanged media.
rsync -rtc --delete "$staging/" "$slot/"
ln -sfn "$slot" next
mv -Tf next current
echo "Published $revision to $slot"
