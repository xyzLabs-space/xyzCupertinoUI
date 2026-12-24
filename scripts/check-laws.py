#!/usr/bin/env python3
"""Automated 4-Law & component-decoupling compliance checker for xyzCupertinoUI."""
import re
import sys
import pathlib

root = pathlib.Path(__file__).resolve().parent.parent
scss_dir = root / "scss"
errors = []


def strip_comments(text: str) -> str:
    clean = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
    return re.sub(r"//.*", "", clean)


# Law 1: 01-settings and 02-tools must emit zero CSS rule output blocks
for layer in ("01-settings", "02-tools"):
    for f in sorted((scss_dir / layer).glob("*.scss")):
        clean = strip_comments(f.read_text(encoding="utf-8"))
        for m in re.finditer(r"(^|\n)\s*([^@\s][^\n{]*)\{", clean):
            sel = m.group(2).strip()
            if not sel.startswith("$") and ":" not in sel:
                errors.append(
                    f"Law 1 [{f.relative_to(root)}]: selector block '{sel}' in output-free layer."
                )

# Laws 2 & 3: No @import, no &__ / &-- concatenation, no @extend, balanced braces
for f in sorted(scss_dir.rglob("*.scss")):
    clean = strip_comments(f.read_text(encoding="utf-8"))
    if re.search(r"&(__|--)", clean):
        errors.append(f"Law 3 [{f.relative_to(root)}]: BEM '&__' / '&--' concatenation forbidden.")
    if re.search(r"@extend\b", clean):
        errors.append(f"Law 3 [{f.relative_to(root)}]: @extend forbidden across partials.")
    if re.search(r"@import\b", clean):
        errors.append(f"Law 2 [{f.relative_to(root)}]: Legacy @import found; use @use/@forward.")
    if clean.count("{") != clean.count("}"):
        errors.append(f"Syntax [{f.relative_to(root)}]: Unbalanced braces.")

# Law 1 & 4: Manifest parity with scss/06-components/ and scss/main.scss
manifest = [
    ln.strip()
    for ln in (root / "components.manifest").read_text(encoding="utf-8").splitlines()
    if ln.strip() and not ln.strip().startswith("#")
]
disk_comps = sorted(p.stem.lstrip("_") for p in (scss_dir / "06-components").glob("_*.scss"))
if sorted(manifest) != disk_comps:
    errors.append(f"Manifest drift: manifest={sorted(manifest)} vs disk={disk_comps}")

main_txt = strip_comments((scss_dir / "main.scss").read_text(encoding="utf-8"))
for comp in manifest:
    if f'@use "06-components/{comp}";' not in main_txt:
        errors.append(f"Bundle drift: component '{comp}' missing from scss/main.scss.")

# Component decoupling check: no component partial may @use another component partial
# or reach across into another component's surface class (.c-card-operator).
for f in sorted((scss_dir / "06-components").glob("_*.scss")):
    clean = strip_comments(f.read_text(encoding="utf-8"))
    if re.search(r'@use\s+["\'](?:\./|\.\./06-components/)', clean):
        errors.append(
            f"Decoupling [{f.relative_to(root)}]: Component partial must not @use another component."
        )
    if f.stem != "_surface" and ".c-card-operator" in clean:
        errors.append(
            f"Decoupling [{f.relative_to(root)}]: Cross-component selector '.c-card-operator' forbidden; use CSS custom properties."
        )

if errors:
    for e in errors:
        print("FAIL:", e)
    sys.exit(1)

print(
    f"PASS: Checked {len(list(scss_dir.rglob('*.scss')))} SCSS files and "
    f"{len(manifest)} decoupled components across all 4 Laws."
)
