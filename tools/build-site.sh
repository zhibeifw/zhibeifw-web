#!/bin/sh
set -eu
cd "$(dirname "$0")/.."

# Only files intended for visitors belong in the upload.
output=dist/site
mkdir -p dist
staging=$(mktemp -d dist/site.XXXXXX)
trap 'rm -rf "$staging"' EXIT
cp ./*.html ./*.css ./*.js ./*.svg ./*.jpg _redirects robots.txt site-notice.json version.json "$staging/"
mkdir "$staging/media"
cp media/*.webp "$staging/media/"
rm -rf "$output"
mv "$staging" "$output"
