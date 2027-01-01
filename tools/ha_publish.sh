#!/usr/bin/env bash
# Copie la version web (www/) dans Home Assistant : /local/flux-rss/index.html
# Le cache des flux (data/cache) est produit par ha_cache.py et conservé.
set -euo pipefail
SRC="$(cd "$(dirname "$0")/../www" && pwd)"
DEST="${FLUX_DEST:-/home/laurent/homeassistant-config/www/flux-rss}"
mkdir -p "$DEST/data/cache"
rsync -a --delete --exclude='data/cache/' "$SRC"/ "$DEST"/
# Home Assistant fait garder /local 31 jours aux navigateurs : la version dans
# l'adresse force le rechargement après chaque mise à jour.
V="$(grep -oP "APP_VERSION = '\K[^']+" "$SRC/app.js")"
sed -i -E "s#(href|src)=\"(styles\.css|app\.js|autobackup\.js)\"#\1=\"\2?v=$V\"#" "$DEST/index.html"
echo "Publié v$V -> $DEST"
