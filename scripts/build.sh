#!/usr/bin/env bash
set -euo pipefail
# Atomic Dart Sass build + SHA-256 release pointer rotation (Law 4)

python3 scripts/check-laws.py

if ! command -v sass >/dev/null 2>&1; then
  echo "ERROR: Dart Sass ('sass') not found. Install via npm i -D sass or brew install sass/sass/sass." >&2
  exit 1
fi

TMP_DIR=$(mktemp -d)
trap 'rm -rf "$TMP_DIR"' EXIT

sass scss/main.scss "$TMP_DIR/xyz-signal.css" --no-source-map
sass scss/main.scss "$TMP_DIR/xyz-signal.min.css" --style=compressed --no-source-map
sass scss/styleguide.scss "$TMP_DIR/xyz-styleguide.css" --no-source-map

HASH=$(sha256sum "$TMP_DIR/xyz-signal.min.css" | awk '{print substr($1,1,12)}')
REL_DIR="dist/releases/$HASH"
mkdir -p "$REL_DIR"
cp "$TMP_DIR/"* "$REL_DIR/"

# Atomic overwrite into dist/
cp "$TMP_DIR/xyz-signal.css" dist/xyz-signal.css.tmp && mv -f dist/xyz-signal.css.tmp dist/xyz-signal.css
cp "$TMP_DIR/xyz-signal.min.css" dist/xyz-signal.min.css.tmp && mv -f dist/xyz-signal.min.css.tmp dist/xyz-signal.min.css
cp "$TMP_DIR/xyz-styleguide.css" dist/xyz-styleguide.css.tmp && mv -f dist/xyz-styleguide.css.tmp dist/xyz-styleguide.css

if [ -L dist/current ]; then
  ln -sfn "$(readlink dist/current)" dist/prev
fi
ln -sfn "releases/$HASH" dist/current

echo "Released xyz-signal-scss build $HASH -> dist/current"
