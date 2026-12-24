// js/xyz-cupertino.js — Optional zero-dependency classic <script> bundle (works offline & via file://).
// For selective imports in ES-module projects, use individual files under js/modules/.
(function () {
  'use strict';

  const STORAGE_PREFIX = 'xyz_cupertino_';

  const THEMES = {
    blue:    { label: 'Blue',    hex: '#1d4ed8' },
    teal:    { label: 'Teal',    hex: '#0f766e' },
    cyan:    { label: 'Cyan',    hex: '#0e7490' },
    forest:  { label: 'Forest',  hex: '#15803d' },
    amber:   { label: 'Amber',   hex: '#b45309' },
    orange:  { label: 'Orange',  hex: '#c2410c' },
    crimson: { label: 'Crimson', hex: '#be123c' },
    plum:    { label: 'Plum',    hex: '#6d28d9' }
  };

  const ATTR_CONFIG = [
    { key: 'corners', attr: 'data-corners', selector: '[data-set-corners]', datasetKey: 'setCorners', fallback: 'app', freq: 560 },
    { key: 'relief',  attr: 'data-relief',  selector: '[data-set-relief]',  datasetKey: 'setRelief',  fallback: 'tactile', freq: 500 },
    { key: 'surface', attr: 'data-surface', selector: '[data-set-surface]', datasetKey: 'setSurface', fallback: 'light', freq: 440 },
    { key: 'density', attr: 'data-density', selector: '[data-set-density]', datasetKey: 'setDensity', fallback: 'standard', freq: 480 },
    { key: 'theme',   attr: 'data-theme',   selector: '[data-set-theme]',   datasetKey: 'setTheme',   fallback: 'blue', freq: 540 }
  ];

  function hexToRgb(hex) {
    const clean = String(hex).replace('#', '');
    const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
    const num = parseInt(full, 16);
    return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
  }

  function relativeLuminance(hex) {
    return hexToRgb(hex)
      .map(v => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
      })
      .reduce((acc, c, i) => acc + c * [0.2126, 0.7152, 0.0722][i], 0);
  }

  function contrastRatio(hexA, hexB) {
    const l1 = relativeLuminance(hexA);
    const l2 = relativeLuminance(hexB);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  function applyAccent(hex, root) {
    const target = root || document.documentElement;
    const safe = /^#[0-9a-fA-F]{6}$/.test(hex) ? hex : THEMES.blue.hex;
    const whiteRatio = contrastRatio(safe, '#ffffff');
    const darkRatio = contrastRatio(safe, '#0b0d10');
    const ink = whiteRatio >= darkRatio ? '#ffffff' : '#0b0d10';
    const [r, g, b] = hexToRgb(safe);
    const dark = 'rgb(' + Math.max(0, r - 45) + ', ' + Math.max(0, g - 45) + ', ' + Math.max(0, b - 45) + ')';

    target.style.setProperty('--accent', safe);
    target.style.setProperty('--accent-ink', ink);
    target.style.setProperty('--accent-dark', dark);

    const ratio = Math.max(whiteRatio, darkRatio);
    return { hex: safe, ink, dark, ratio, grade: ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : 'LOW' };
  }

  function getPreference(key, fallback) {
    try { return localStorage.getItem(STORAGE_PREFIX + key) || fallback; } catch (_) { return fallback; }
  }

  function setPreference(key, value) {
    try { localStorage.setItem(STORAGE_PREFIX + key, value); } catch (_) {}
  }

  let audioCtx = null;
  function clickSound(freq) {
    if (getPreference('sound', 'off') !== 'on') return;
    try {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return;
      audioCtx = audioCtx || new AudioCtor();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq || 520, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(140, audioCtx.currentTime + 0.045);
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.055);
    } catch (_) {}
  }

  let toastTimer = null;
  function toast(message, duration) {
    let host = document.getElementById('xyzToastHost');
    if (!host) {
      host = document.createElement('div');
      host.id = 'xyzToastHost';
      document.body.appendChild(host);
    }
    host.textContent = '';
    const pill = document.createElement('div');
    pill.className = 'c-toast';
    pill.setAttribute('role', 'status');
    pill.setAttribute('aria-live', 'polite');
    pill.textContent = String(message == null ? '' : message);
    host.appendChild(pill);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { host.textContent = ''; }, duration || 2400);
  }

  function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.hidden = false;
  }

  function closeModal(modalOrId) {
    const modal = typeof modalOrId === 'string' ? document.getElementById(modalOrId) : modalOrId;
    if (modal) modal.hidden = true;
  }

  function syncPreferenceControls() {
    const root = document.documentElement;
    ATTR_CONFIG.forEach(cfg => {
      const current = root.getAttribute(cfg.attr) || cfg.fallback;
      document.querySelectorAll(cfg.selector).forEach(el => {
        const active = el.dataset[cfg.datasetKey] === current;
        el.setAttribute('aria-pressed', active ? 'true' : 'false');
        el.classList.toggle('is-active', active);
      });
    });

    const soundOn = getPreference('sound', 'off') === 'on';
    document.querySelectorAll('[data-toggle-sound]').forEach(el => {
      el.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
      el.textContent = soundOn ? 'Sound: On' : 'Sound: Off';
    });
  }

  function init() {
    const root = document.documentElement;
    ATTR_CONFIG.forEach(cfg => {
      const initial = root.getAttribute(cfg.attr) || cfg.fallback;
      root.setAttribute(cfg.attr, getPreference(cfg.key, initial));
    });
    syncPreferenceControls();

    document.addEventListener('click', function (e) {
      for (let i = 0; i < ATTR_CONFIG.length; i++) {
        const cfg = ATTR_CONFIG[i];
        const trigger = e.target.closest(cfg.selector);
        if (trigger) {
          const next = trigger.dataset[cfg.datasetKey];
          root.setAttribute(cfg.attr, next);
          if (cfg.key === 'theme') {
            root.style.removeProperty('--accent');
            root.style.removeProperty('--accent-ink');
            root.style.removeProperty('--accent-dark');
          }
          setPreference(cfg.key, next);
          clickSound(cfg.freq);
          syncPreferenceControls();
          root.dispatchEvent(new CustomEvent('xyz:preference', { detail: { key: cfg.key, value: next } }));
          return;
        }
      }

      const soundBtn = e.target.closest('[data-toggle-sound]');
      if (soundBtn) {
        const next = getPreference('sound', 'off') === 'on' ? 'off' : 'on';
        setPreference('sound', next);
        if (next === 'on') clickSound(720);
        syncPreferenceControls();
        return;
      }

      const modalOpen = e.target.closest('[data-modal-open]');
      if (modalOpen) {
        openModal(modalOpen.dataset.modalOpen);
        clickSound(560);
        return;
      }

      const modalClose = e.target.closest('[data-modal-close]');
      if (modalClose) {
        closeModal(modalClose.dataset.modalClose || modalClose.closest('.c-modal-backdrop'));
        return;
      }

      if (e.target.classList && e.target.classList.contains('c-modal-backdrop')) {
        closeModal(e.target);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      document.querySelectorAll('.c-modal-backdrop:not([hidden])').forEach(closeModal);
    });
  }

  window.XYZCupertino = {
    THEMES,
    contrastRatio,
    applyAccent,
    clickSound,
    toast,
    openModal,
    closeModal,
    getPreference,
    setPreference,
    syncPreferenceControls
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
