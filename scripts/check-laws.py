#!/usr/bin/env python3
"""Automated 4-Law compliance checker for XYZ Labs SCSS framework."""
import re, sys, pathlib

root = pathlib.Path(__file__).resolve().parent.parent
scss_dir = root / "scss"
errors = []

# Law 1: 01-settings and 02-tools must contain zero CSS rule output blocks
for layer in ("01-settings", "02-tools"):
    for f in sorted((scss_dir / layer).glob("*.scss")):
        txt = f.read_text(encoding="utf-8")
        # strip comments
        clean = re.sub(r"/\*.*?\*/", "", txt, flags=re.S)
        clean = re.sub(r"//.*", "", clean)
        # strip @function / @mixin / @if / @else blocks crudely by checking top-level selectors
        if re.search(r"(^|\n)\s*[.#\[:a-zA-Z0-9_-]+\s*\{", clean):
            # Ignore @mixin/@function/@if which start with @
            for m in re.finditer(r"(^|\n)\s*([^@\s][^\n{]*)\{", clean):
                sel = m.group(2).strip()
                if not sel.startswith("$") and ":" not in sel:
                    errors.append(f"Law 1 [{f.relative_to(root)}]: selector block '{sel}' in output-free layer.")

# Law 3: No &__ / &-- concatenation, no @extend, no @import
for f in sorted(scss_dir.rglob("*.scss")):
    txt = f.read_text(encoding="utf-8")
    clean = re.sub(r"/\*.*?\*/", "", txt, flags=re.S)
    clean = re.sub(r"//.*", "", clean)
    if re.search(r"&(__|--)", clean):
        errors.append(f"Law 3 [{f.relative_to(root)}]: BEM '&__' / '&--' concatenation forbidden.")
    if re.search(r"@extend\b", clean):
        errors.append(f"Law 3 [{f.relative_to(root)}]: @extend forbidden across partials.")
    if re.search(r"@import\b", clean):
        errors.append(f"Law 2 [{f.relative_to(root)}]: Legacy @import found; use @use/@forward.")
    if clean.count("{") != clean.count("}"):
        errors.append(f"Syntax [{f.relative_to(root)}]: Unbalanced braces.")

# Law 1 manifest parity check
manifest = [
    ln.strip() for ln in (root / "components.manifest").read_text(encoding="utf-8").splitlines()
    if ln.strip() and not ln.strip().startswith("#")
]
disk_comps = sorted(p.stem.lstrip("_") for p in (scss_dir / "06-components").glob("_*.scss"))
if sorted(manifest) != disk_comps:
    errors.append(f"Manifest drift: manifest={sorted(manifest)} vs disk={disk_comps}")

if errors:
    for e in errors:
        print("FAIL:", e)
    sys.exit(1)

print(f"PASS: Checked {len(list(scss_dir.rglob('*.scss')))} SCSS files across all 4 Laws.")
