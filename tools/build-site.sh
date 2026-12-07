#!/bin/sh
set -eu
cd "$(dirname "$0")/.."

# Only files intended for visitors belong in the upload.
output=dist/site
mkdir -p dist
staging=$(mktemp -d dist/site.XXXXXX)
trap 'rm -rf "$staging"' EXIT
cp ./*.html ./*.css ./*.js ./*.svg ./*.jpg _redirects robots.txt health.txt site-notice.json version.json "$staging/"
mkdir "$staging/media"
cp media/*.webp "$staging/media/"
revision=${WORKERS_CI_COMMIT_SHA:-$(git rev-parse --verify HEAD 2>/dev/null || true)}
if [ -n "$revision" ]; then
  printf '/*\n  X-Site-Revision: %s\n' "$revision" > "$staging/_headers"
fi
printf '/health.txt\n  Cache-Control: no-store\n' >> "$staging/_headers"
rm -rf "$output"
mv "$staging" "$output"
