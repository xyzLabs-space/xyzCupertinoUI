# xyzCupertinoUI

A lightweight, zero-dependency Cupertino-inspired **SCSS-to-CSS** framework with fully decoupled components. Works in plain HTML, static sites, server-rendered templates, or any JS stack—no bundler required.

## Quick Start

**Full stylesheet:**
```html
<html lang="en" data-corners="app" data-relief="tactile" data-surface="light" data-theme="blue">
<head>
  <link rel="stylesheet" href="dist/xyz-cupertino.min.css">
</head>
<body>
  <button class="c-btn c-btn-accent">Action</button>
  <script src="js/xyz-cupertino.js"></script> <!-- optional -->
</body>
</html>
```

**Cherry-pick individual components** (`dist/xyz-tokens.css` + any file in `dist/components/`):
```html
<link rel="stylesheet" href="dist/xyz-tokens.css">
<link rel="stylesheet" href="dist/components/surface.css">
<link rel="stylesheet" href="dist/components/buttons.css">
```

**Sass `@use`** (customize `!default` settings or load individual partials):
```scss
@use "scss/01-settings" with (
  $brand-defaults: ("accent": #0f766e, "accent-ink": #ffffff, "accent-dark": #09504a)
);
@use "scss/tokens";
@use "scss/06-components/buttons";
```

**Optional JS:** Use `js/xyz-cupertino.js` (classic `<script>`) or import individual ES modules from `js/modules/` (`accent.js`, `modal.js`, `preferences.js`, `sound.js`, `toast.js`).

## Preview Pages

Open directly in a browser (no server needed):
- [`index.html`](index.html) — Interactive component showcase & tokens
- [`app-shell.html`](app-shell.html) — Responsive sidebar + inspector starter layout

## Appearance Attributes

Set on `<html>` or scope to any container:

| Attribute | Values | Default |
| --- | --- | --- |
| `data-corners` | `app`, `catalina` | `app` |
| `data-relief` | `tactile`, `crisp` | `tactile` |
| `data-surface` | `light`, `operator` | `light` |
| `data-density` | `compact`, `standard`, `touch` | `standard` |
| `data-theme` | `blue`, `teal`, `cyan`, `forest`, `amber`, `orange`, `crimson`, `plum` | `blue` |

## Project Structure

- `dist/` — Pre-compiled CSS: `xyz-cupertino(.min).css`, modular layers (`xyz-tokens.css`, `xyz-base.css`, `xyz-objects.css`, `xyz-utilities.css`), 20 standalone `components/*.css`, and 8 `themes/*.css`.
- `scss/` — ITCSS 7-1 source (`01-settings` through `07-utilities`, plus `themes/`). Every partial in `06-components/` is self-contained with zero cross-component dependencies.
- `js/` — Optional vanilla JS (`xyz-cupertino.js` and decoupled `modules/*.js`).
- `scripts/` — `check-laws.py` (linting & decoupling checks) and `build.sh` (Dart Sass compiler).

## Build & Local Preview (Bash)

Pre-compiled CSS is already included in `dist/`. To rebuild from `scss/`, install standalone [Dart Sass](https://sass-lang.com/install):

```bash
# Run compliance & component-decoupling checks
python3 scripts/check-laws.py

# Compile full bundle, layers, standalone components, and themes
bash scripts/build.sh

# Watch main stylesheet during development
sass --watch scss/main.scss:dist/xyz-cupertino.css --no-source-map

# Serve preview pages locally
python3 -m http.server 8080
```
