// js/modules/modal.js — Standalone declarative modal sheet controller.

export function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.hidden = false;
}

export function closeModal(modalOrId) {
  const modal = typeof modalOrId === 'string' ? document.getElementById(modalOrId) : modalOrId;
  if (modal) modal.hidden = true;
}

export function initModals() {
  const onClick = e => {
    const opener = e.target.closest('[data-modal-open]');
    if (opener) {
      openModal(opener.dataset.modalOpen);
      return;
    }

    const closer = e.target.closest('[data-modal-close]');
    if (closer) {
      const targetId = closer.dataset.modalClose;
      closeModal(targetId || closer.closest('.c-modal-backdrop'));
      return;
    }

    if (e.target.classList && e.target.classList.contains('c-modal-backdrop')) {
      closeModal(e.target);
    }
  };

  const onKeydown = e => {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.c-modal-backdrop:not([hidden])').forEach(closeModal);
  };

  document.addEventListener('click', onClick);
  document.addEventListener('keydown', onKeydown);
  return () => {
    document.removeEventListener('click', onClick);
    document.removeEventListener('keydown', onKeydown);
  };
}
