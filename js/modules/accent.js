// js/modules/accent.js — Standalone WCAG contrast math & dynamic accent setter.

export const THEMES = {
  blue:    { label: 'Blue',    hex: '#1d4ed8' },
  teal:    { label: 'Teal',    hex: '#0f766e' },
  cyan:    { label: 'Cyan',    hex: '#0e7490' },
  forest:  { label: 'Forest',  hex: '#15803d' },
  amber:   { label: 'Amber',   hex: '#b45309' },
  orange:  { label: 'Orange',  hex: '#c2410c' },
  crimson: { label: 'Crimson', hex: '#be123c' },
  plum:    { label: 'Plum',    hex: '#6d28d9' }
};

export function hexToRgb(hex) {
  const clean = String(hex).replace('#', '');
  const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function relativeLuminance(hex) {
  return hexToRgb(hex)
    .map(v => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    })
    .reduce((acc, c, i) => acc + c * [0.2126, 0.7152, 0.0722][i], 0);
}

export function contrastRatio(hexA, hexB) {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

export function applyAccent(hex, root = document.documentElement) {
  const safe = /^#[0-9a-fA-F]{6}$/.test(hex) ? hex : THEMES.blue.hex;
  const whiteRatio = contrastRatio(safe, '#ffffff');
  const darkRatio = contrastRatio(safe, '#0b0d10');
  const ink = whiteRatio >= darkRatio ? '#ffffff' : '#0b0d10';
  const [r, g, b] = hexToRgb(safe);
  const dark = `rgb(${Math.max(0, r - 45)}, ${Math.max(0, g - 45)}, ${Math.max(0, b - 45)})`;

  root.style.setProperty('--accent', safe);
  root.style.setProperty('--accent-ink', ink);
  root.style.setProperty('--accent-dark', dark);

  const ratio = Math.max(whiteRatio, darkRatio);
  const grade = ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : 'LOW';
  return { hex: safe, ink, dark, ratio, grade };
}
