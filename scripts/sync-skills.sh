#!/usr/bin/env bash
# Copy the skills listed in scripts/skills.txt from the upstream
# Wikipedia-AI-Skills repository into .claude/skills/, replacing the old copies.
#
# Usage: scripts/sync-skills.sh [git-ref]   (default: the upstream default branch)
#
# A skill removed from skills.txt is not deleted: remove its folder by hand.
set -euo pipefail

UPSTREAM=https://github.com/fuzheado/Wikipedia-AI-Skills.git
REF=${1:-}
ROOT=$(git rev-parse --show-toplevel)
LIST="$ROOT/scripts/skills.txt"
DEST="$ROOT/.claude/skills"

TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT

if [ -n "$REF" ]; then
	git clone --quiet "$UPSTREAM" "$TMP/upstream"
	git -C "$TMP/upstream" checkout --quiet "$REF"
else
	git clone --quiet --depth 1 "$UPSTREAM" "$TMP/upstream"
fi
COMMIT=$(git -C "$TMP/upstream" rev-parse HEAD)

mkdir -p "$DEST"
grep -vE '^[[:space:]]*(#|$)' "$LIST" | while read -r skill; do
	src="$TMP/upstream/.claude/skills/$skill"
	if [ ! -f "$src/SKILL.md" ]; then
		echo "error: skill '$skill' not found upstream at $COMMIT" >&2
		exit 1
	fi
	rm -rf "${DEST:?}/$skill"
	cp -R "$src" "$DEST/$skill"
	echo "synced $skill"
done

cp "$TMP/upstream/LICENSE" "$DEST/LICENSE-Wikipedia-AI-Skills"
echo "$COMMIT" > "$DEST/UPSTREAM_COMMIT"
echo "done: upstream commit $COMMIT"
