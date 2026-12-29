import { useEffect } from 'react';
import { X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function PhotoModal({ open, onClose }) {
  const { t } = useApp();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onEsc);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={t.hero.modalTitle}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-2xl border border-line-strong bg-surface p-4 shadow-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-xs font-semibold text-ink">{t.hero.modalTitle}</span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-line bg-surface-2 p-1.5 text-ink hover:border-accent"
            aria-label={t.projects.modal.close}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <img
          src="./images/brand/perfil-gustavo.jpg"
          alt={t.hero.photoAlt}
          className="max-h-[70vh] w-full rounded-xl object-cover object-top"
        />
        <p className="mt-3 text-center font-mono text-xs text-muted">{t.hero.modalCaption}</p>
      </div>
    </div>
  );
}
