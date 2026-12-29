#!/usr/bin/env bash
set -euo pipefail

root=$(pwd)
work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT
export STATE_DIRECTORY="$work/site" GIT_CONFIG_GLOBAL="$work/gitconfig"
export GIT_CONFIG_NOSYSTEM=1 GIT_ALLOW_PROTOCOL=file
mkdir "$STATE_DIRECTORY"
git init -q -b main "$work/source"
cd "$work/source"
git config user.name "Deployment test"
git config user.email "test@example.invalid"
# Match the non-executable files restored by download-artifact, including on WSL.
git config core.filemode false
git config --file "$GIT_CONFIG_GLOBAL" "url.file://$PWD.insteadOf" https://github.com/Dolenek/Portfolio-Site.git
git commit -qm source --allow-empty
git switch -qc deploy
cp -R "$root/dist/." .

publish() {
  git rev-parse main > revision.txt
  git add -Af .
  git commit -qm release
}

check_release() {
  test "$(readlink "$STATE_DIRECTORY/current")" = "$1"
  test "$(<"$STATE_DIRECTORY/current/revision.txt")" = "$2"
}

publish
first=$(git rev-parse main)
GIT_TRACE_PACKFILE="$work/first.pack" bash "$root/deploy/portfolio-update.sh"
check_release blue "$first"
asset=$(find "$STATE_DIRECTORY/blue/assets" -type f -name '*.woff2' -print -quit)
inode=$(stat -c %i "$asset")
touch -d @1000000000 "$asset"

# New source, but CI has not updated deploy yet.
git branch -f main HEAD
GIT_TRACE_PACKFILE="$work/wait.pack" bash "$root/deploy/portfolio-update.sh"
check_release blue "$first"
test ! -s "$work/wait.pack"

# Only the marker changes. Git should reuse the large media objects.
publish
second=$(git rev-parse main)
second_build=$(git rev-parse HEAD)
GIT_TRACE_PACKFILE="$work/next.pack" bash "$root/deploy/portfolio-update.sh"
check_release green "$second"
test -s "$work/next.pack"
first_bytes=$(wc -c < "$work/first.pack")
next_bytes=$(wc -c < "$work/next.pack")
echo "Git pack bytes: initial=$first_bytes, revision-only=$next_bytes"
((100 * next_bytes < first_bytes))
diff -qr "$root/dist" "$STATE_DIRECTORY/current" --exclude=revision.txt

# Failed validation must leave both the live release and rollback slot intact.
git branch -f main HEAD
git rm -q cs/about.html
publish
if bash "$root/deploy/portfolio-update.sh"; then exit 1; fi
check_release green "$second"
test "$(<"$STATE_DIRECTORY/blue/revision.txt")" = "$first"
test -s "$STATE_DIRECTORY/blue/cs/about.html"

# Even a valid gzip stream must match the corresponding page.
git restore --source=HEAD^ -- cs/about.html
cp about.html.gz cs/about.html.gz
publish
if bash "$root/deploy/portfolio-update.sh"; then exit 1; fi
check_release green "$second"

# Rebuilding the same source revision must recover without manual intervention.
git restore --source=HEAD^ -- cs/about.html.gz
publish
bash "$root/deploy/portfolio-update.sh"
check_release blue "$(git rev-parse main)"
diff -qr "$root/dist" "$STATE_DIRECTORY/current" --exclude=revision.txt
test "$(stat -c %i "$asset")" = "$inode"

# A forced rollback of the deploy ref must not require a repository reset.
git branch -f main "$second"
git switch -q --detach
git branch -f deploy "$second_build"
bash "$root/deploy/portfolio-update.sh"
check_release green "$second"
