// js/modules/preferences.js — Persisted UI surface, corner, relief, density, and theme controller.
import { playClick } from './sound.js';

const STORAGE_PREFIX = 'xyz_cupertino_';

const ATTR_CONFIG = [
  { key: 'corners', attr: 'data-corners', selector: '[data-set-corners]', datasetKey: 'setCorners', fallback: 'app', freq: 560 },
  { key: 'relief',  attr: 'data-relief',  selector: '[data-set-relief]',  datasetKey: 'setRelief',  fallback: 'tactile', freq: 500 },
  { key: 'surface', attr: 'data-surface', selector: '[data-set-surface]', datasetKey: 'setSurface', fallback: 'light', freq: 440 },
  { key: 'density', attr: 'data-density', selector: '[data-set-density]', datasetKey: 'setDensity', fallback: 'standard', freq: 480 },
  { key: 'theme',   attr: 'data-theme',   selector: '[data-set-theme]',   datasetKey: 'setTheme',   fallback: 'blue', freq: 540 }
];

export function getPreference(key, fallback) {
  try {
    return localStorage.getItem(STORAGE_PREFIX + key) || fallback;
  } catch (_) {
    return fallback;
  }
}

export function setPreference(key, value) {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, value);
  } catch (_) {}
}

export function isSoundEnabled() {
  return getPreference('sound', 'off') === 'on';
}

export function syncPreferenceControls(root = document.documentElement) {
  ATTR_CONFIG.forEach(({ attr, selector, datasetKey, fallback }) => {
    const current = root.getAttribute(attr) || fallback;
    document.querySelectorAll(selector).forEach(el => {
      const active = el.dataset[datasetKey] === current;
      el.setAttribute('aria-pressed', active ? 'true' : 'false');
      el.classList.toggle('is-active', active);
    });
  });

  const soundOn = isSoundEnabled();
  document.querySelectorAll('[data-toggle-sound]').forEach(el => {
    el.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
    el.textContent = soundOn ? 'Sound: On' : 'Sound: Off';
  });
}

export function initPreferences({ root = document.documentElement, persist = true } = {}) {
  ATTR_CONFIG.forEach(({ key, attr, fallback }) => {
    const initial = root.getAttribute(attr) || fallback;
    const value = persist ? getPreference(key, initial) : initial;
    root.setAttribute(attr, value);
  });

  syncPreferenceControls(root);

  const onClick = e => {
    for (const cfg of ATTR_CONFIG) {
      const trigger = e.target.closest(cfg.selector);
      if (trigger) {
        const next = trigger.dataset[cfg.datasetKey];
        root.setAttribute(cfg.attr, next);
        if (cfg.key === 'theme') {
          root.style.removeProperty('--accent');
          root.style.removeProperty('--accent-ink');
          root.style.removeProperty('--accent-dark');
        }
        if (persist) setPreference(cfg.key, next);
        if (isSoundEnabled()) playClick(cfg.freq);
        syncPreferenceControls(root);
        root.dispatchEvent(new CustomEvent('xyz:preference', { detail: { key: cfg.key, value: next } }));
        return;
      }
    }

    const soundBtn = e.target.closest('[data-toggle-sound]');
    if (soundBtn) {
      const next = isSoundEnabled() ? 'off' : 'on';
      setPreference('sound', next);
      if (next === 'on') playClick(720);
      syncPreferenceControls(root);
    }
  };

  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}
