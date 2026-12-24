set shell := ["bash", "-euo", "pipefail", "-c"]

# Validate 4-Law & component decoupling rules
check:
    python3 scripts/check-laws.py

# Compile full bundle, modular layers, standalone components, and themes via standalone Dart Sass
build:
    bash scripts/build.sh

# Watch main stylesheet during development (requires standalone Dart Sass)
watch:
    sass --watch scss/main.scss:dist/xyz-cupertino.css --no-source-map

# Serve showcase & starter pages locally with Python (zero dependencies)
serve:
    python3 -m http.server 8080
