#!/usr/bin/env bash
set -euo pipefail

cd /var/lib/portfolio-site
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
if [[ ! -d builds.git ]]; then
  git init -q --bare builds.git
fi
git --git-dir=builds.git fetch -q --depth=1 --no-tags "$repo" refs/heads/deploy
revision=$(git --git-dir=builds.git show FETCH_HEAD:revision.txt)
[[ $revision == "$main" ]] || exit 0

# Only regular static files are allowed in the web root.
git --git-dir=builds.git ls-tree -r FETCH_HEAD | awk '$1 != "100644" {bad=1} END {exit bad}'
slot=blue
if [[ $(readlink current || true) == blue ]]; then
  slot=green
fi
mkdir -p "$slot"
staging=$(mktemp -d)
trap 'rm -rf -- "$staging"' EXIT
git --git-dir=builds.git archive FETCH_HEAD | tar -xf - -C "$staging"
test -s "$staging/index.html"
# A rollback to a release of the former SPA only has an index.
if grep -q 'data-version=' "$staging/index.html"; then
  for file in about.html projects.html cs/index.html cs/about.html cs/projects.html sitemap.xml; do
    test -s "$staging/$file"
  done
fi
test -s "$staging/revision.txt"
test -d "$staging/assets"
rsync -rt --delete "$staging/" "$slot/"
ln -sfn "$slot" next
mv -Tf next current
echo "Published $revision to $slot"
