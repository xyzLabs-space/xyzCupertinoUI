// js/modules/index.js — Convenience barrel export for browser-native ES modules.
export { THEMES, hexToRgb, relativeLuminance, contrastRatio, applyAccent } from './accent.js';
export { toast } from './toast.js';
export { playClick } from './sound.js';
export { getPreference, setPreference, isSoundEnabled, syncPreferenceControls, initPreferences } from './preferences.js';
export { openModal, closeModal, initModals } from './modal.js';
