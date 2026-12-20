# XYZ Signal SCSS-to-CSS Framework (v3.0 — Apple Skeuomorphic Minimalism)

A zero-runtime-dependency, fluid **SCSS-to-CSS** framework built on **ITCSS + 7-1 Hybrid** architecture and bound by the **4 Laws of the XYZ Labs SCSS Standard**.

## Included Working Pages (Open Offline Immediately)

- `index.html` — Minimal lead-gen landing site with interactive Shift Switch, Docker Sovereign Pod diagram (`$5-VPS` class specs), 2-tier CAD pricing, and 2-step Pod Launch modal (`merchant.yaml` + `docker-compose.yml` preview + Wax Seal).
- `ecosystem.html` — Working 6-card interactive Ecosystem Preview (`/live`, `/deck`, `XYZ Pulse` 70/30 sonar radar, `The Weekend Pulse`, `Docker Sovereign Pod`, and `60-Sec Leak Scorecard`) synced in real time.
- `components.html` — Complete Sample List / Living Style Guide documenting every token, fluid `clamp()` scale, LED jewel beacon, button + `data-state` FSM, form/switch, commerce module, print QR tent, layout object, disclosure, and trade theme.

## Folder Structure (ITCSS Specificity Funnel)

- `scss/01-settings/` — **Output-free** `!default` Sass maps (colors, radii, fluid type, spacing, breakpoints, z-index).
- `scss/02-tools/` — **Output-free** getters, mixins, and `@error` validation guards.
- `scss/03-generic/` — Box-sizing & minimal reset.
- `scss/04-elements/` — Single one-way `:root` CSS custom-property bridge + bare HTML typography & media defaults.
- `scss/05-objects/` — Unstyled OOCSS layout primitives (`.o-container`, `.o-split-rail`, `.o-grid-*`, `.o-bento`, `.o-stack`).
- `scss/06-components/` — Explicit BEM components (zero `&__`/`&--` concatenation, zero `@extend`, explicit `data-state` attributes).
- `scss/themes/` — Trade presets (`bakery`, `food-truck`, `cafe`, `barber`, `gig-pro`).
- `scss/07-utilities/` — Accessibility & high-specificity utilities (`.sr-only`, `.skip-to-content`, `.u-num`, `.u-mono`).
- `dist/` — Pre-compiled `xyz-signal.css` (~27 KB expanded), `xyz-signal.min.css` (~22 KB minified), and `xyz-styleguide.css`.
- `js/xyz-ui.js` — Zero-dependency vanilla JS progressive enhancement (persisted toggles, sound, QR SVG, contrast math).

## Build & Verify Commands (Dart Sass)

```bash
# Run 4-Law compliance linter
python3 scripts/check-laws.py

# Compile via npm (requires Node + Dart Sass)
npm install
npm run build
npm run watch

# Or via just
just build
just release   # atomic SHA-256 release pointer rotation (dist/current)
```

*(Note: Pre-compiled `dist/*.css` files were generated directly from `scss/` during packaging so all HTML pages work offline immediately without installing Node first. Running `sass scss/main.scss dist/xyz-signal.css` locally produces the canonical Dart Sass output.)*

## Go Binary Embedding (`//go:embed`)

Copy `dist/xyz-signal.min.css` and `js/xyz-ui.js` into your Sovereign Pod Go repo's `internal/gateway/public/` directory and embed them with `//go:embed` inside your single static `CGO_ENABLED=0` binary for Docker deployment (`1 vCPU / 512MB–1GB RAM`, `SQLite WAL`, `Caddy TLS`, `Litestream`).
# xyzCupertinoUI
