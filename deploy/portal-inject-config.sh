#!/bin/sh
# Copies the portal into nginx's web root and fills in runtime config,
# so the API key and API URL never have to be committed to git.
set -e

SRC=/portal-src
DST=/usr/share/nginx/html

rm -rf "${DST:?}"/*
cp -r "$SRC"/. "$DST"/

esc() { printf '%s' "$1" | sed -e 's/[\/&|]/\\&/g'; }

for f in "$DST"/index.html "$DST"/template.html; do
  [ -f "$f" ] || continue
  sed -i \
    -e "s|__WAHA_API_KEY__|$(esc "${WAHA_API_KEY:-}")|g" \
    -e "s|__PORTAL_WAHA_URL__|$(esc "${PORTAL_WAHA_URL:-}")|g" \
    "$f"
done

echo "portal: config injected (api url: ${PORTAL_WAHA_URL:-auto})"
