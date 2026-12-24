#!/usr/bin/env bash
set -euo pipefail
# Standalone Dart Sass compiler for xyzCupertinoUI (zero Node.js required).
# Produces:
#   - Full framework bundles:   dist/xyz-cupertino.css, dist/xyz-cupertino.min.css
#   - Modular layer bundles:    dist/xyz-tokens.css, dist/xyz-base.css, dist/xyz-objects.css, dist/xyz-utilities.css
#   - Standalone components:    dist/components/<name>.css
#   - Standalone accent themes: dist/themes/<name>.css

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

python3 scripts/check-laws.py

SASS_BIN="${SASS_BIN:-sass}"
if ! command -v "$SASS_BIN" >/dev/null 2>&1; then
  echo "ERROR: Dart Sass ('$SASS_BIN') not found." >&2
  echo "Install standalone Dart Sass from https://sass-lang.com/install (e.g. brew install sass/sass/sass)." >&2
  exit 1
fi

SASS_VERSION="$("$SASS_BIN" --version 2>&1 || true)"
if echo "$SASS_VERSION" | grep -qi "Ruby Sass"; then
  echo "ERROR: '$SASS_BIN' is Ruby Sass ($SASS_VERSION), which does not support @use/@forward." >&2
  echo "Install standalone Dart Sass from https://sass-lang.com/install or set SASS_BIN=/path/to/dart-sass." >&2
  exit 1
fi

TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

mkdir -p "$TMP_DIR/components" "$TMP_DIR/themes"

# 1. Full framework & modular layer bundles
"$SASS_BIN" scss/main.scss "$TMP_DIR/xyz-cupertino.css" --no-source-map
"$SASS_BIN" scss/main.scss "$TMP_DIR/xyz-cupertino.min.css" --style=compressed --no-source-map
"$SASS_BIN" scss/tokens.scss "$TMP_DIR/xyz-tokens.css" --no-source-map
"$SASS_BIN" scss/base.scss "$TMP_DIR/xyz-base.css" --no-source-map
"$SASS_BIN" scss/objects.scss "$TMP_DIR/xyz-objects.css" --no-source-map
"$SASS_BIN" scss/utilities.scss "$TMP_DIR/xyz-utilities.css" --no-source-map
"$SASS_BIN" scss/styleguide.scss "$TMP_DIR/xyz-styleguide.css" --no-source-map

# 2. Independently compiled standalone component CSS files
comp_count=0
while IFS= read -r comp; do
  comp="${comp%%#*}"
  comp="$(echo "$comp" | xargs)"
  [ -z "$comp" ] && continue
  "$SASS_BIN" "scss/06-components/_${comp}.scss" "$TMP_DIR/components/${comp}.css" --no-source-map
  comp_count=$((comp_count + 1))
done < components.manifest

# 3. Independently compiled standalone theme CSS files
theme_count=0
for theme_file in scss/themes/_*.scss; do
  name="$(basename "$theme_file" .scss)"
  name="${name#_}"
  [ "$name" = "index" ] && continue
  "$SASS_BIN" "$theme_file" "$TMP_DIR/themes/${name}.css" --no-source-map
  theme_count=$((theme_count + 1))
done

# 4. Sync cleanly into dist/
rm -rf dist/components dist/themes
mkdir -p dist/components dist/themes
cp "$TMP_DIR"/*.css dist/
cp "$TMP_DIR"/components/*.css dist/components/
cp "$TMP_DIR"/themes/*.css dist/themes/

echo "Built xyzCupertinoUI (full + layers + ${comp_count} standalone components + ${theme_count} themes) -> dist/"
