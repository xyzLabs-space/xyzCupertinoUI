(function () {
  'use strict';

  const PRESETS = {
    bakery: {
      theme: 'bakery', label: 'Bakery', name: 'Rise & Crumb Bakehouse', slug: 'rise-and-crumb',
      hood: 'Mount Pleasant', addr: 'Main & 14th St', accent: '#b45309', icon: 'wheat',
      beacon: 'AMBER_FLASH', flash: 'Warm sourdough & cardamom knots out now!',
      ticket: 17.50, phone: '+1 (604) 555-0142',
      items: [
        { id: 'i1', name: 'Country Sourdough', price: 9.00, stock: 6, is86: false, tag: 'CORE' },
        { id: 'i2', name: 'Cardamom Knot', price: 5.25, stock: 4, is86: false, tag: 'WARM' },
        { id: 'i3', name: 'Almond Croissant', price: 5.75, stock: 8, is86: false, tag: 'DF-ALT' },
        { id: 'i4', name: 'Cinnamon Brioche', price: 5.50, stock: 0, is86: true, tag: 'CORE' }
      ]
    },
    'food-truck': {
      theme: 'food-truck', label: 'Food Truck', name: 'Taco Norte Kitchen', slug: 'taco-norte',
      hood: 'Downtown', addr: 'Burrard & Pender', accent: '#c2410c', icon: 'truck',
      beacon: 'GREEN_OPEN', flash: 'Parked at Burrard & Pender until 2:30 PM.',
      ticket: 18.50, phone: '+1 (604) 555-0188',
      items: [
        { id: 'i1', name: 'Birria Tacos (3)', price: 16.00, stock: 12, is86: false, tag: 'HOT' },
        { id: 'i2', name: 'Charred Elote Cup', price: 7.50, stock: 5, is86: false, tag: 'GF' },
        { id: 'i3', name: 'Cold Horchata', price: 5.00, stock: 9, is86: false, tag: 'DF' },
        { id: 'i4', name: 'Baja Fish Tacos', price: 17.00, stock: 0, is86: true, tag: 'CORE' }
      ]
    },
    cafe: {
      theme: 'cafe', label: 'Cafe', name: 'Cedar & Steam Espresso', slug: 'cedar-steam',
      hood: 'Kitsilano', addr: 'W 4th & Balsam', accent: '#0f766e', icon: 'cup',
      beacon: 'GREEN_OPEN', flash: 'Rainy-day $1 off pour-overs till 3:30 PM.',
      ticket: 11.25, phone: '+1 (604) 555-0155',
      items: [
        { id: 'i1', name: 'Maple Oat Latte', price: 6.25, stock: 18, is86: false, tag: 'DF' },
        { id: 'i2', name: 'Pour-Over Filter', price: 5.75, stock: 10, is86: false, tag: 'CORE' },
        { id: 'i3', name: 'Matcha Tonic', price: 6.50, stock: 3, is86: false, tag: 'LOW' },
        { id: 'i4', name: 'Pistachio Tart', price: 6.00, stock: 0, is86: true, tag: 'DAILY' }
      ]
    },
    barber: {
      theme: 'barber', label: 'Barber', name: 'Main Street Cuts', slug: 'main-st-cuts',
      hood: 'Mount Pleasant', addr: '2814 Main St', accent: '#1d4ed8', icon: 'scissors',
      beacon: 'CYAN_SLOT', flash: '1 chair just opened right now — 45m hold.',
      ticket: 42.00, phone: '+1 (604) 555-0177',
      items: [
        { id: 'i1', name: 'Skin Fade / Cut', price: 42.00, stock: 1, is86: false, tag: 'OPEN' },
        { id: 'i2', name: 'Beard Trim', price: 25.00, stock: 2, is86: false, tag: 'WALK-IN' },
        { id: 'i3', name: 'Cut + Hot Towel', price: 62.00, stock: 1, is86: false, tag: 'CORE' },
        { id: 'i4', name: '8 PM Slot', price: 48.00, stock: 0, is86: true, tag: 'FULL' }
      ]
    },
    'gig-pro': {
      theme: 'gig-pro', label: 'Gig Pro', name: 'Kits Mobile Detail', slug: 'kits-detail',
      hood: 'Kitsilano', addr: 'Mobile · Kits / Downtown', accent: '#0e7490', icon: 'spark',
      beacon: 'GREEN_OPEN', flash: '3:00 PM driveway opening in Kitsilano.',
      ticket: 185.00, phone: '+1 (604) 555-0194',
      items: [
        { id: 'i1', name: 'Interior Deep Clean', price: 185.00, stock: 1, is86: false, tag: 'CORE' },
        { id: 'i2', name: 'Hand Wash + Wax', price: 95.00, stock: 2, is86: false, tag: 'MOBILE' },
        { id: 'i3', name: 'Pet Hair Reset', price: 45.00, stock: 2, is86: false, tag: 'POPULAR' },
        { id: 'i4', name: '8 AM Slot', price: 185.00, stock: 0, is86: true, tag: 'BOOKED' }
      ]
    }
  };

  const BEACONS = {
    GREEN_OPEN:     { cls: 'c-led-open',     glyph: '●', text: 'OPEN NOW' },
    AMBER_FLASH:    { cls: 'c-led-flash',    glyph: '!', text: 'FRESH DROP' },
    CYAN_SLOT:      { cls: 'c-led-slot',     glyph: '1', text: 'OPEN SLOT' },
    CORAL_SCARCITY: { cls: 'c-led-scarcity', glyph: '▾', text: 'LAST CALL' },
    STANDBY:        { cls: 'c-led-standby',  glyph: '○', text: 'STANDBY' }
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function hexToRgb(hex) {
    const h = String(hex).replace('#', '');
    const f = h.length === 3 ? h.split('').map(x => x + x).join('') : h;
    const n = parseInt(f, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function relLum(hex) {
    return hexToRgb(hex).map(v => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    }).reduce((a, c, i) => a + c * [0.2126, 0.7152, 0.0722][i], 0);
  }

  function contrastRatio(a, b) {
    const l1 = relLum(a), l2 = relLum(b);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  function applyAccent(hex) {
    const safe = /^#[0-9a-fA-F]{6}$/.test(hex) ? hex : '#b45309';
    const w = contrastRatio(safe, '#ffffff');
    const d = contrastRatio(safe, '#0b0d10');
    const ink = w >= d ? '#ffffff' : '#0b0d10';
    const [r, g, b] = hexToRgb(safe);
    const dark = 'rgb(' + Math.max(0, r - 45) + ', ' + Math.max(0, g - 45) + ', ' + Math.max(0, b - 45) + ')';
    document.documentElement.style.setProperty('--accent', safe);
    document.documentElement.style.setProperty('--accent-ink', ink);
    document.documentElement.style.setProperty('--accent-dark', dark);
    const ratio = Math.max(w, d);
    return { hex: safe, ink, dark, ratio, grade: ratio >= 7 ? 'AAA' : (ratio >= 4.5 ? 'AA' : 'LOW') };
  }

  let audioCtx = null;
  function getPref(k, fallback) {
    try { return localStorage.getItem('xyz_ui_' + k) || fallback; } catch (_) { return fallback; }
  }
  function setPref(k, v) {
    try { localStorage.setItem('xyz_ui_' + k, v); } catch (_) {}
  }

  function clickSound(freq) {
    if (getPref('sound', 'off') !== 'on') return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(freq || 520, audioCtx.currentTime);
      o.frequency.exponentialRampToValueAtTime(140, audioCtx.currentTime + 0.045);
      g.gain.setValueAtTime(0.08, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(); o.stop(audioCtx.currentTime + 0.055);
    } catch (_) {}
  }

  let toastTimer = null;
  function toast(msg) {
    let host = document.getElementById('xyzToastHost');
    if (!host) {
      host = document.createElement('div');
      host.id = 'xyzToastHost';
      document.body.appendChild(host);
    }
    host.innerHTML = '<div class="c-toast" role="status" aria-live="polite">' + esc(msg) + '</div>';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { host.innerHTML = ''; }, 2400);
  }

  function iconSVG(name, size) {
    const sz = size || 22;
    const paths = {
      wheat: '<path d="M12 3v18M8 7c2 0 4 2 4 4-2 0-4-2-4-4zm8 0c-2 0-4 2-4 4 2 0 4-2 4-4zM7 13c2.5 0 5 2 5 4.5C9.5 17.5 7 15.5 7 13zm10 0c-2.5 0-5 2-5 4.5 2.5 0 5-2 5-4.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
      truck: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="7" cy="17.5" r="1.8" fill="currentColor"/><circle cx="17.5" cy="17.5" r="1.8" fill="currentColor"/>',
      cup: '<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9zm12 1h2a2.5 2.5 0 0 1 0 5h-2M8 5c0 1.5 1 1.5 1 3M12 5c0 1.5 1 1.5 1 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
      scissors: '<circle cx="6.5" cy="7.5" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="6.5" cy="16.5" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8.5 9l11 9M8.5 15l11-9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
      spark: '<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'
    };
    return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" aria-hidden="true">' + (paths[name] || paths.spark) + '</svg>';
  }

  function waxSealSVG(size) {
    const s = size || 58;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28" fill="#10b981" stroke="#047857" stroke-width="3"/><circle cx="32" cy="32" r="21" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="1.5" stroke-dasharray="3 2"/><path d="M21 32l7 7 15-15" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  function qrSVG(seedStr, size) {
    const n = 21;
    const sz = size || 160;
    let h = 2166136261;
    for (let i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const isF = (r, c) => (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
    const fv = (r, c) => {
      const rr = r >= n - 7 ? r - (n - 7) : r;
      const cc = c >= n - 7 ? c - (n - 7) : c;
      if (rr === 0 || rr === 6 || cc === 0 || cc === 6) return 1;
      if (rr >= 2 && rr <= 4 && cc >= 2 && cc <= 4) return 1;
      return 0;
    };
    let rects = '';
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        let on = false;
        if (isF(r, c)) on = fv(r, c) === 1;
        else if ((r === 7 && c < 8) || (c === 7 && r < 8) || (r === 7 && c >= n - 8) || (c === 7 && r >= n - 8)) on = false;
        else { h ^= (r * 31 + c * 17); h = Math.imul(h, 1103515245) + 12345; on = ((h >>> 16) & 1) === 1; }
        if (on) rects += '<rect x="' + c + '" y="' + r + '" width="1" height="1"/>';
      }
    }
    return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 ' + n + ' ' + n + '" shape-rendering="crispEdges" role="img" aria-label="QR for ' + esc(seedStr) + '"><rect width="' + n + '" height="' + n + '" fill="#fff"/><g fill="#09090b">' + rects + '</g></svg>';
  }

  function beaconHTML(key) {
    const b = BEACONS[key] || BEACONS.STANDBY;
    return '<span class="c-beacon"><span class="c-led-socket"><span class="c-led-jewel ' + b.cls + '"></span></span><span>(' + b.glyph + ') ' + b.text + '</span></span>';
  }

  function syncToolbarButtons() {
    const corners = document.documentElement.getAttribute('data-corners') || 'app';
    const relief = document.documentElement.getAttribute('data-relief') || 'tactile';
    const surface = document.documentElement.getAttribute('data-surface') || 'light';
    const sound = getPref('sound', 'off');
    document.querySelectorAll('[data-set-corners]').forEach(el => {
      el.setAttribute('aria-pressed', el.dataset.setCorners === corners ? 'true' : 'false');
    });
    document.querySelectorAll('[data-set-relief]').forEach(el => {
      el.setAttribute('aria-pressed', el.dataset.setRelief === relief ? 'true' : 'false');
    });
    document.querySelectorAll('[data-set-surface]').forEach(el => {
      el.setAttribute('aria-pressed', el.dataset.setSurface === surface ? 'true' : 'false');
    });
    document.querySelectorAll('[data-toggle-sound]').forEach(el => {
      el.setAttribute('aria-pressed', sound === 'on' ? 'true' : 'false');
      el.textContent = sound === 'on' ? 'Sound: On' : 'Sound: Off';
    });
  }

  function initGlobalPrefs() {
    document.documentElement.setAttribute('data-corners', getPref('corners', 'app'));
    document.documentElement.setAttribute('data-relief', getPref('relief', 'tactile'));
    document.documentElement.setAttribute('data-surface', getPref('surface', 'light'));
    syncToolbarButtons();

    document.addEventListener('click', function (e) {
      const c = e.target.closest('[data-set-corners]');
      if (c) {
        document.documentElement.setAttribute('data-corners', c.dataset.setCorners);
        setPref('corners', c.dataset.setCorners);
        clickSound(560); syncToolbarButtons(); return;
      }
      const r = e.target.closest('[data-set-relief]');
      if (r) {
        document.documentElement.setAttribute('data-relief', r.dataset.setRelief);
        setPref('relief', r.dataset.setRelief);
        clickSound(500); syncToolbarButtons(); return;
      }
      const s = e.target.closest('[data-set-surface]');
      if (s) {
        document.documentElement.setAttribute('data-surface', s.dataset.setSurface);
        setPref('surface', s.dataset.setSurface);
        clickSound(440); syncToolbarButtons(); return;
      }
      const snd = e.target.closest('[data-toggle-sound]');
      if (snd) {
        const next = getPref('sound', 'off') === 'on' ? 'off' : 'on';
        setPref('sound', next);
        if (next === 'on') clickSound(720);
        syncToolbarButtons(); return;
      }
    });
  }

  window.XYZUI = {
    PRESETS, BEACONS, esc, contrastRatio, applyAccent, clickSound,
    toast, iconSVG, waxSealSVG, qrSVG, beaconHTML, syncToolbarButtons
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initGlobalPrefs);
  else initGlobalPrefs();
})();
