cd /home/von/Documents/git/xyzCupertinoUI
python3 - <<'EOF'
import pathlib

root = pathlib.Path.cwd()
root_scss = root / "scss/04-elements/_root.scss"
if not root_scss.exists():
    raise SystemExit(f"Missing {root_scss}; run from /home/von/Documents/git/xyzCupertinoUI")

def write_file(rel: str, text: str) -> None:
    p = root / rel
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(text.lstrip("\n"), encoding="utf-8")

# 1. Density tokens
r_txt = root_scss.read_text(encoding="utf-8")
density_scss = """
[data-density="compact"] {
  --sp-4: 10px;
  --sp-3: 8px;
  --tap-public: 34px;
  --fs-base: clamp(0.8125rem, 0.79rem + 0.12vw, 0.875rem);
}
[data-density="standard"] {
  --sp-4: 14px;
  --sp-3: 12px;
  --tap-public: 44px;
  --fs-base: clamp(0.9375rem, 0.90rem + 0.22vw, 1.03125rem);
}
[data-density="touch"] {
  --sp-4: 18px;
  --sp-3: 14px;
  --tap-public: 54px;
  --tap-deck: 72px;
  --fs-base: clamp(1rem, 0.95rem + 0.25vw, 1.0625rem);
}
"""
if '[data-density="compact"]' not in r_txt:
    root_scss.write_text(r_txt + density_scss, encoding="utf-8")

# 2. App shells
write_file("scss/05-objects/_app-shell.scss", """
@use "../02-tools" as tools;

.o-app-shell { display: grid; min-height: calc(100vh - 56px); }
.o-app-sidebar { display: none; }
.o-app-main { min-width: 0; padding: var(--sp-4); padding-bottom: calc(var(--sp-7) + env(safe-area-inset-bottom)); }
@include tools.above("lg") {
  .o-app-shell { grid-template-columns: 232px minmax(0, 1fr); }
  .o-app-sidebar { display: flex; flex-direction: column; gap: var(--sp-2); padding: var(--sp-4); border-right: 1px solid var(--line); background: var(--well-bg); }
  .o-app-main { padding-bottom: var(--sp-6); }
}
.o-split-inspector { display: grid; gap: var(--sp-4); }
@include tools.above("lg") {
  .o-split-inspector { grid-template-columns: minmax(0, 1fr) 310px; align-items: start; }
}
.o-bottom-nav {
  position: fixed; left: 0; right: 0; bottom: 0; z-index: tools.z("sticky");
  display: grid; grid-auto-flow: column; grid-auto-columns: 1fr;
  background: var(--nav-bg); backdrop-filter: blur(14px);
  border-top: 1px solid var(--line); padding: 6px 8px calc(6px + env(safe-area-inset-bottom));
}
@include tools.above("lg") { .o-bottom-nav { display: none; } }
""")

# 3. Utility & modeling components
write_file("scss/06-components/_kpi.scss", """
.c-kpi-val { font-size: var(--fs-xl); font-weight: 800; font-family: var(--font-mono); font-variant-numeric: tabular-nums; line-height: 1.1; }
.c-kpi-delta { font-size: var(--fs-xs); font-family: var(--font-mono); font-weight: 700; }
""")
write_file("scss/06-components/_empty-state.scss", """
.c-empty { text-align: center; padding: var(--sp-6) var(--sp-4); border: 1px dashed var(--line-strong); border-radius: var(--r-card); background: var(--well-bg); }
""")
write_file("scss/06-components/_keyvalue.scss", """
.c-kv-row { display: flex; align-items: baseline; justify-content: space-between; gap: var(--sp-3); padding: 7px 0; border-bottom: 1px solid var(--line); font-size: var(--fs-sm); }
.c-kv-row:last-child { border-bottom: 0; }
.c-kv-key { color: var(--muted); font-family: var(--font-mono); font-size: var(--fs-xs); }
.c-kv-val { font-family: var(--font-mono); font-weight: 700; text-align: right; }
""")
write_file("scss/06-components/_toolbar.scss", """
.c-toolbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--sp-2); padding: var(--sp-3); border-radius: var(--r-card); background: var(--card-bg); border: var(--border-w) solid var(--line); box-shadow: var(--card-shadow); }
""")

# 4. Sync components.manifest & scss/main.scss
manifest = root / "components.manifest"
m_lines = [ln.strip() for ln in (manifest.read_text(encoding="utf-8").splitlines() if manifest.exists() else []) if ln.strip() and not ln.strip().startswith("#")]
for name in ("kpi", "empty-state", "keyvalue", "toolbar"):
    if name not in m_lines:
        m_lines.append(name)
manifest.write_text("\n".join(m_lines) + "\n", encoding="utf-8")

main_scss = root / "scss/main.scss"
if main_scss.exists():
    main_txt = main_scss.read_text(encoding="utf-8")
    if '@use "05-objects/app-shell";' not in main_txt:
        main_txt = main_txt.replace('@use "05-objects/stack";', '@use "05-objects/stack";\n@use "05-objects/app-shell";')
    for comp in ("kpi", "empty-state", "keyvalue", "toolbar"):
        line = f'@use "06-components/{comp}";'
        if line not in main_txt:
            main_txt = main_txt.replace('@use "06-components/diagram";', f'@use "06-components/diagram";\n{line}')
    main_scss.write_text(main_txt, encoding="utf-8")

# 5. Direct CSS injection into dist/
css_patch = """
/* v3.2 app-shell + density injection */
[data-density="compact"]{--sp-4:10px;--sp-3:8px;--tap-public:34px;--fs-base:clamp(0.8125rem,0.79rem + 0.12vw,0.875rem)}
[data-density="standard"]{--sp-4:14px;--sp-3:12px;--tap-public:44px;--fs-base:clamp(0.9375rem,0.90rem + 0.22vw,1.03125rem)}
[data-density="touch"]{--sp-4:18px;--sp-3:14px;--tap-public:54px;--tap-deck:72px;--fs-base:clamp(1rem,0.95rem + 0.25vw,1.0625rem)}
.o-app-shell{display:grid;min-height:calc(100vh - 56px)}
.o-app-sidebar{display:none}
.o-app-main{min-width:0;padding:var(--sp-4);padding-bottom:calc(var(--sp-7) + env(safe-area-inset-bottom))}
@media (min-width:1024px){.o-app-shell{grid-template-columns:232px minmax(0,1fr)}.o-app-sidebar{display:flex;flex-direction:column;gap:var(--sp-2);padding:var(--sp-4);border-right:1px solid var(--line);background:var(--well-bg)}.o-app-main{padding-bottom:var(--sp-6)}}
.o-split-inspector{display:grid;gap:var(--sp-4)}
@media (min-width:1024px){.o-split-inspector{grid-template-columns:minmax(0,1fr) 310px;align-items:start}}
.o-bottom-nav{position:fixed;left:0;right:0;bottom:0;z-index:20;display:grid;grid-auto-flow:column;grid-auto-columns:1fr;background:var(--nav-bg);backdrop-filter:blur(14px);border-top:1px solid var(--line);padding:6px 8px calc(6px + env(safe-area-inset-bottom))}
@media (min-width:1024px){.o-bottom-nav{display:none}}
.c-kpi-val{font-size:var(--fs-xl);font-weight:800;font-family:var(--font-mono);font-variant-numeric:tabular-nums;line-height:1.1}
.c-kpi-delta{font-size:var(--fs-xs);font-family:var(--font-mono);font-weight:700}
.c-empty{text-align:center;padding:var(--sp-6) var(--sp-4);border:1px dashed var(--line-strong);border-radius:var(--r-card);background:var(--well-bg)}
.c-kv-row{display:flex;align-items:baseline;justify-content:space-between;gap:var(--sp-3);padding:7px 0;border-bottom:1px solid var(--line);font-size:var(--fs-sm)}.c-kv-row:last-child{border-bottom:0}
.c-kv-key{color:var(--muted);font-family:var(--font-mono);font-size:var(--fs-xs)}
.c-kv-val{font-family:var(--font-mono);font-weight:700;text-align:right}
.c-toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--sp-2);padding:var(--sp-3);border-radius:var(--r-card);background:var(--card-bg);border:var(--border-w) solid var(--line);box-shadow:var(--card-shadow)}
"""
for rel in ("dist/xyz-signal.css", "dist/xyz-signal.min.css"):
    p = root / rel
    if p.exists():
        txt = p.read_text(encoding="utf-8")
        if "v3.2 app-shell" not in txt:
            p.write_text(txt + "\n" + css_patch.strip() + "\n", encoding="utf-8")

# 6. Starter app-shell.html
write_file("app-shell.html", """<!DOCTYPE html>
<html lang="en" data-corners="app" data-relief="tactile" data-surface="operator" data-density="standard">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>XYZ Signal — App Shell Starter</title>
<link rel="stylesheet" href="dist/xyz-signal.css">
</head>
<body>
<header class="c-glass-bar">
  <div class="o-container o-between">
    <strong>XYZ Signal · Pod Modeler</strong>
    <div class="c-seg" id="densitySeg">
      <button type="button" class="c-seg-btn" data-d="compact">Compact</button>
      <button type="button" class="c-seg-btn is-active" data-d="standard">Standard</button>
      <button type="button" class="c-seg-btn" data-d="touch">Touch</button>
    </div>
  </div>
</header>
<div class="o-app-shell">
  <aside class="o-app-sidebar">
    <span class="c-eyebrow">Fleet Pods</span>
    <a class="c-nav-link" href="#" aria-current="page">rise-and-crumb</a>
    <a class="c-nav-link" href="#">taco-norte</a>
    <a class="c-nav-link" href="#">cedar-steam</a>
  </aside>
  <main class="o-app-main o-stack">
    <div class="c-toolbar">
      <div class="o-cluster"><span class="c-tag c-tag-ok">c2b2q</span><span class="u-mono u-fs-xs">Tier 1 · $59 CAD/mo</span></div>
      <button type="button" class="c-btn c-btn-accent c-btn-sm">Export merchant.yaml</button>
    </div>
    <div class="o-grid-3">
      <div class="c-card"><div class="c-eyebrow">Net Margin</div><div class="c-kpi-val">76%</div><div class="c-kpi-delta c-tag-ok">+$45/mo</div></div>
      <div class="c-card"><div class="c-eyebrow">SMS Guard</div><div class="c-kpi-val">142/1000</div><div class="c-kpi-delta u-muted">5-miss prune</div></div>
      <div class="c-card"><div class="c-eyebrow">Pod Spec</div><div class="c-kpi-val">512 MB</div><div class="c-kpi-delta u-muted">$5 VPS parity</div></div>
    </div>
    <div class="o-split-inspector">
      <section class="c-card o-stack">
        <div class="c-empty">
          <div class="u-strong">No active campaign drafts</div>
          <div class="u-fs-sm u-muted">Trigger <code>OPEN</code> or model a rainy-day <code>FLASH</code> drop.</div>
        </div>
      </section>
      <aside class="c-card">
        <div class="c-eyebrow" style="margin-bottom:6px;">Inspector</div>
        <div class="c-kv-row"><span class="c-kv-key">runtime</span><span class="c-kv-val">docker-pod</span></div>
        <div class="c-kv-row"><span class="c-kv-key">db</span><span class="c-kv-val">sqlite-wal</span></div>
        <div class="c-kv-row"><span class="c-kv-key">lease_ttl</span><span class="c-kv-val">90m</span></div>
      </aside>
    </div>
  </main>
</div>
<nav class="o-bottom-nav" aria-label="Mobile navigation">
  <a class="c-nav-link" href="#" aria-current="page">Model</a>
  <a class="c-nav-link" href="ecosystem.html">Radar</a>
  <a class="c-nav-link" href="components.html">Tokens</a>
</nav>
<script>
document.getElementById("densitySeg").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-d]");
  if (!btn) return;
  document.documentElement.setAttribute("data-density", btn.dataset.d);
  document.querySelectorAll("#densitySeg .c-seg-btn").forEach(b => b.classList.toggle("is-active", b === btn));
});
</script>
</body>
</html>
""")
print("Injected v3.2 into", root)
EOF
python3 scripts/check-laws.py
