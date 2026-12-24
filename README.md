# xyzCupertinoUI

A portable, zero-dependency, Cupertino-inspired **SCSS-to-CSS** frontend framework built on an **ITCSS + 7-1** architecture.

- **Zero runtime or bundler dependencies** — works in plain HTML, static site generators, server-rendered templates (Go, Python, Rails, PHP, Rust), HTMX, or any JS UI library.
- **Decoupled, copy-and-paste components** — every component partial is self-contained with zero cross-component selectors and compiles to its own standalone CSS file under `dist/components/`.
- **No Node.js required** — pre-compiled CSS ships in `dist/`; recompile anytime using standalone [Dart Sass](https://sass-lang.com/install).

---

## Quick Start

### 1. Drop in the full stylesheet (fastest)

```html
<html lang="en" data-corners="app" data-relief="tactile" data-surface="light" data-theme="blue">
<head>
  <link rel="stylesheet" href="dist/xyz-cupertino.min.css">
</head>
<body>
  <button class="c-btn c-btn-accent">Action</button>
  <!-- Optional progressive enhancement (preferences, modals, toasts) -->
  <script src="js/xyz-cupertino.js"></script>
</body>
</html>
```

### 2. Cherry-pick only the components you need (most portable)

Copy `dist/xyz-tokens.css` and only the component files you want from `dist/components/` into any project:

```html
<link rel="stylesheet" href="dist/xyz-tokens.css">
<link rel="stylesheet" href="dist/components/surface.css">
<link rel="stylesheet" href="dist/components/buttons.css">
<link rel="stylesheet" href="dist/components/modal.css">
```

Each component also includes safe CSS variable fallbacks, so even a single file from `dist/components/` renders cleanly on its own.

### 3. Import directly in Sass (`@use`)

```scss
// Override !default tokens before loading the framework
@use "scss/01-settings" with (
  $brand-defaults: (
    "accent": #0f766e,
    "accent-ink": #ffffff,
    "accent-dark": #09504a
  )
);

// Load only the layers & components you need
@use "scss/tokens";
@use "scss/06-components/surface";
@use "scss/06-components/buttons";
```

### 4. Optional Modular JavaScript (ES Modules or Classic Script)

Use the all-in-one classic script (`js/xyz-cupertino.js`), or import individual browser-native ES modules from `js/modules/` with no bundler:

```html
<script type="module">
  import { initPreferences } from './js/modules/preferences.js';
  import { initModals } from './js/modules/modal.js';
  import { toast } from './js/modules/toast.js';

  initPreferences();
  initModals();
  toast('Ready');
</script>
```

---

## Live Preview Pages (Open Offline Immediately)

- [`index.html`](index.html) — Interactive Component Showcase & token reference.
- [`app-shell.html`](app-shell.html) — Responsive sidebar, inspector, and mobile bottom-nav starter layout.

---

## Global Appearance Attributes

Set any combination of these attributes on `<html>` (or scope them to a container):

| Attribute | Values | Default |
| --- | --- | --- |
| `data-corners` | `app`, `catalina` | `app` |
| `data-relief` | `tactile`, `crisp` | `tactile` |
| `data-surface` | `light`, `operator` | `light` |
| `data-density` | `compact`, `standard`, `touch` | `standard` |
| `data-theme` | `blue`, `teal`, `cyan`, `forest`, `amber`, `orange`, `crimson`, `plum` | `blue` |

---

## Decoupled Component Inventory

Every component in `scss/06-components/` has zero cross-component dependencies and outputs a matching standalone file in `dist/components/`:

| Component | Standalone CSS | Key Classes |
| --- | --- | --- |
| Alerts | `dist/components/alerts.css` | `.c-alert`, `.c-alert-ok`, `.c-alert-warn`, `.c-alert-err` |
| Beacons | `dist/components/beacons.css` | `.c-beacon`, `.c-led-socket`, `.c-led-jewel`, `.c-led-ok` / `warn` / `info` / `danger` / `idle` |
| Brand | `dist/components/brand.css` | `.c-logo-box`, `.c-logo-box-sm` |
| Buttons | `dist/components/buttons.css` | `.c-btn`, `.c-btn-accent` / `green` / `amber` / `danger` / `ghost` / `sm` / `lg`, `[data-state]` |
| Chips & Swatches | `dist/components/chips.css` | `.c-chip`, `.c-swatch` |
| Disclosure | `dist/components/disclosure.css` | `.c-faq` (`<details>` / `<summary>`) |
| Empty State | `dist/components/empty-state.css` | `.c-empty` |
| Forms | `dist/components/forms.css` | `.c-field`, `.c-label`, `.c-input`, `.c-hint`, `.c-hint-err`, `[data-state]` |
| Key-Value | `dist/components/keyvalue.css` | `.c-kv-row`, `.c-kv-key`, `.c-kv-val` |
| KPI & Stats | `dist/components/kpi.css` | `.c-kpi-val`, `.c-kpi-delta`, `.c-stat-box`, `.c-stat-val` |
| Modal | `dist/components/modal.css` | `.c-modal-backdrop`, `.c-modal-sheet` |
| Navigation | `dist/components/navigation.css` | `.c-glass-bar`, `.c-nav-link`, `.c-footer` |
| Progress | `dist/components/progress.css` | `.c-trough`, `.c-trough-fill`, `.c-trough-fill-amber`, `.c-trough-fill-accent` |
| Segmented | `dist/components/segmented.css` | `.c-seg`, `.c-seg-btn` |
| Surface | `dist/components/surface.css` | `.c-card`, `.c-card-lg`, `.c-card-operator`, `.c-well`, `.c-eyebrow` |
| Switch | `dist/components/switch.css` | `.c-switch`, `.c-switch-input`, `.c-switch-track`, `.c-switch-knob` |
| Table | `dist/components/table.css` | `.c-table-wrap`, `.c-table` |
| Tags | `dist/components/tags.css` | `.c-tag`, `.c-tag-accent`, `.c-tag-ok`, `.c-tag-warn`, `.c-tag-err` |
| Toast | `dist/components/toast.css` | `.c-toast` |
| Toolbar | `dist/components/toolbar.css` | `.c-toolbar` |

---

## Architecture (ITCSS 7-1)

- `scss/01-settings/` — **Output-free** `!default` Sass maps (colors, radii, fluid typography, spacing, breakpoints, z-index).
- `scss/02-tools/` — **Output-free** getters, mixins, and `@error` validation guards.
- `scss/03-generic/` — Box-sizing and minimal base reset.
- `scss/04-elements/` — Single one-way `:root` CSS custom-property bridge (`_root.scss`) + bare HTML typography and media defaults.
- `scss/05-objects/` — Unstyled layout primitives (`.o-container*`, `.o-grid-*`, `.o-bento`, `.o-stack*`, `.o-app-shell`).
- `scss/06-components/` — 20 decoupled BEM components (zero `&__`/`&--` concatenation, zero `@extend`, zero cross-component imports).
- `scss/themes/` — 8 standalone accent color themes (`blue`, `teal`, `cyan`, `forest`, `amber`, `orange`, `crimson`, `plum`).
- `scss/07-utilities/` — Accessibility, typography, and visibility utilities (`.sr-only`, `.skip-to-content`, `.u-num`, `.u-mono`).

---

## Building & Checking (Standalone Dart Sass + Python 3)

No Node.js toolchain is required. Install standalone [Dart Sass](https://sass-lang.com/install) (`sass` on your `PATH`, or pass `SASS_BIN=/path/to/sass`):

```bash
# Run 4-Law & component-decoupling compliance checks
python3 scripts/check-laws.py

# Compile full bundle, modular layers, 20 standalone components, and 8 themes
bash scripts/build.sh

# Optional: using just
just check
just build
just serve
```
