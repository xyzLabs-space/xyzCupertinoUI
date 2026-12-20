set shell := ["bash", "-euo", "pipefail", "-c"]

check:
    python3 scripts/check-laws.py

build: check
    sass scss/main.scss dist/xyz-signal.css --no-source-map
    sass scss/main.scss dist/xyz-signal.min.css --style=compressed --no-source-map
    sass scss/styleguide.scss dist/xyz-styleguide.css --no-source-map

watch:
    sass --watch scss/main.scss:dist/xyz-signal.css

serve:
    python3 -m http.server 8080

release: check
    bash scripts/build.sh
