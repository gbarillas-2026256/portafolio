import { useState } from 'react';
import { Award, ExternalLink, MessageCircle, Sparkles, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CERTIFICATIONS, CONTACT, PROJECTS } from '../data/portfolioData';

export default function DragoAssistant({ onNavigateTab }) {
  const { lang, theme, setTheme, t } = useApp();
  const [open, setOpen] = useState(false);

  const handleToggleTheme = () => {
    setTheme(theme === 'nerv' ? 'hybrid' : 'nerv');
    setOpen(false);
  };

  const handleJump = (tabId) => {
    setOpen(false);
    onNavigateTab(tabId);
  };

  return (
    <aside
      className="fixed bottom-4 right-4 z-40 flex flex-col items-end"
      aria-label={t.drago.badge}
    >
      {open && (
        <div className="mb-2 w-64 rounded-2xl border border-line-strong bg-surface p-3.5 shadow-panel">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full bg-accent/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-accent">
              {t.drago.badge}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-md p-1 text-muted hover:bg-surface-2 hover:text-ink"
              aria-label={t.drago.closeAria}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-ink-2">{t.drago.speech}</p>
          <div className="mt-3 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => handleJump('proyectos')}
              className="w-full rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-left text-xs font-medium text-ink hover:border-line-strong"
            >
              {t.drago.actions.projects} ({PROJECTS.length})
            </button>
            <button
              type="button"
              onClick={() => handleJump('certificaciones')}
              className="flex w-full items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-left text-xs font-medium text-ink hover:border-line-strong"
            >
              <Award className="h-3.5 w-3.5 text-accent-signal" aria-hidden="true" />
              <span>{t.drago.actions.certs} ({CERTIFICATIONS.length})</span>
            </button>
            <button
              type="button"
              onClick={handleToggleTheme}
              className="flex items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-left text-xs font-medium text-accent-2 hover:border-accent-2"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{theme === 'nerv' ? t.drago.actions.themeAlt : t.drago.actions.theme}</span>
            </button>
            <a
              href={CONTACT.cvLive}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-xs font-medium text-ink hover:border-line-strong"
            >
              <span>{t.drago.actions.cv}</span>
              <ExternalLink className="h-3 w-3 text-muted" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => handleJump('contacto')}
              className="flex items-center justify-between rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold"
              style={{ color: 'var(--badge-fg)' }}
            >
              <span>{t.drago.actions.contact}</span>
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="group relative flex flex-col items-center focus-visible:rounded-full"
        aria-label={open ? t.drago.closeAria : t.drago.openAria}
        aria-expanded={open}
      >
        {open ? (
          <img
            src="./images/brand/drago-abierto.webp"
            alt={lang === 'es' ? 'Drago desplegado' : 'Expanded Drago'}
            className="drago-pop h-auto w-28 drop-shadow-xl sm:w-32"
          />
        ) : (
          <>
            <img
              src="./images/brand/drago-cerrado.webp"
              alt={lang === 'es' ? 'Esfera Bakugan Drago' : 'Drago Bakugan sphere'}
              className="drago-float h-12 w-12 object-contain drop-shadow-lg transition-transform group-hover:-rotate-12 group-hover:scale-110 sm:h-14 sm:w-14"
            />
            <span className="mt-0.5 rounded-full border border-accent bg-surface px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-ink opacity-90 shadow-sm">
              {t.drago.hint}
            </span>
          </>
        )}
      </button>
    </aside>
  );
}
