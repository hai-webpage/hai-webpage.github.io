#!/usr/bin/env bash
# Fail if any built page loads a script, stylesheet, image, frame or font from
# another host. Keeps the site self-hosted so it works from mainland China
# (see TODO.md). Plain <a href> links to other sites are fine.
#
# Usage: scripts/check-external-resources.sh [site_dir]   (default: _site)
set -euo pipefail

SITE_DIR="${1:-_site}"
# Hosts that may be loaded from (regex fragment). Empty by default.
ALLOW='^$'

[ -d "$SITE_DIR" ] || { echo "No $SITE_DIR directory: run 'jekyll build' first." >&2; exit 2; }

found=$(
  {
    # Tags that fetch a resource: script/img/iframe/source/video/audio/embed src,
    # and <link href> other than canonical/alternate/self.
    grep -rnoE --include='*.html' \
      '<(script|img|iframe|source|video|audio|embed|track)[^>]*[[:space:]]src=["'"'"']?(https?:)?//[^"'"'"' >]+' "$SITE_DIR" || true
    grep -rnoE --include='*.html' \
      '<link[^>]*rel=["'"'"']?(stylesheet|preload|prefetch|preconnect|dns-prefetch|icon|shortcut icon|apple-touch-icon)[^>]*href=["'"'"']?(https?:)?//[^"'"'"' >]+' "$SITE_DIR" || true
    # CSS url(...) and @import pointing off-site.
    grep -rnoE --include='*.css' --include='*.html' \
      'url\(["'"'"']?(https?:)?//[^)"'"'"']+|@import[[:space:]]+(url\()?["'"'"']?(https?:)?//[^"'"'"')]+' "$SITE_DIR" || true
    # Conditional-comment scripts (old IE shims) are not matched above on purpose
    # because they sit inside HTML comments; catch them explicitly.
    grep -rnoE --include='*.html' 'src=["'"'"']?(https?:)?//[^"'"'"' >]+' "$SITE_DIR" || true
  } | sort -u
)

# Drop allowed hosts.
bad=$(printf '%s\n' "$found" | grep -vE "//($ALLOW)" | grep -v '^$' || true)

if [ -n "$bad" ]; then
  echo "External resources found (the site must be self-hosted):" >&2
  printf '%s\n' "$bad" >&2
  exit 1
fi
echo "OK: no external scripts, styles, images, frames or fonts."
