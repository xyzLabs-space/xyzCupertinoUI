// js/modules/toast.js — Standalone accessible floating toast helper.

let toastTimer = null;

export function toast(message, { duration = 2400, hostId = 'xyzToastHost' } = {}) {
  let host = document.getElementById(hostId);
  if (!host) {
    host = document.createElement('div');
    host.id = hostId;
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
  toastTimer = setTimeout(() => {
    host.textContent = '';
  }, duration);
}
