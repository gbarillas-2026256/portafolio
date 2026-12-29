import { useState } from 'react';
import { ExternalLink, Menu, Palette, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CONTACT } from '../data/portfolioData';

export default function Navbar({ activeTab, onNavigateTab }) {
  const { theme, setTheme, lang, toggleLang, t } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: 'inicio', label: t.nav.home },
    { id: 'proyectos', label: t.nav.projects },
    { id: 'recorrido', label: t.nav.experience },
    { id: 'stack', label: t.nav.stack },
    { id: 'certificaciones', label: t.nav.certs },
    { id: 'contacto', label: t.nav.contact },
  ];

  const themeOptions = [
    { id: 'hybrid', label: t.themes.hybrid },
    { id: 'pro', label: t.themes.pro },
    { id: 'nerv', label: t.themes.nerv },
  ];

  const handleTabKeyDown = (e, idx) => {
    let nextIdx = idx;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % navItems.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + navItems.length) % navItems.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = navItems.length - 1;
    else return;

    e.preventDefault();
    const target = navItems[nextIdx];
    const btn = document.getElementById(`tab-${target.id}`);
    if (btn) btn.focus();
    onNavigateTab(target.id);
  };

  return (
    <header
      className="sticky top-0 z-40 border-b border-line backdrop-blur-md transition-colors"
      style={{ backgroundColor: 'var(--nav-bg)' }}
    >
      <div className="hazard-strip" aria-hidden="true" />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Marca -> pestaña Inicio */}
        <button
          type="button"
          onClick={() => {
            setMenuOpen(false);
            onNavigateTab('inicio');
          }}
          className="group flex items-center gap-2.5 text-left text-ink focus-visible:rounded-md"
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-lg border bg-surface-2 font-mono text-sm font-bold text-ink shadow-glow transition-transform group-hover:scale-105"
            style={{ borderColor: 'var(--millennium-gold)' }}
          >
            GB
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-sm font-bold tracking-tight sm:text-base">
              Gustavo Barillas
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
              {theme === 'nerv' ? 'NERV // DEV-2026256' : 'Software · Web · TI'}
            </span>
          </span>
        </button>

        {/* Navegación por pestañas Desktop (WAI-ARIA tablist) */}
        <nav
          className="hidden items-center gap-1 rounded-xl border border-line bg-surface/70 p-1 lg:flex"
          role="tablist"
          aria-label={t.nav.tablistAria}
        >
          {navItems.map((item, idx) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`panel-${item.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => onNavigateTab(item.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`relative rounded-lg border px-3 py-1.5 text-xs font-semibold tracking-wide transition-all ${
                  active
                    ? 'tab-active-ring bg-surface-2 text-ink'
                    : 'border-transparent text-ink-2 hover:bg-surface-2/60 hover:text-ink'
                }`}
              >
                {active && (
                  <span
                    className="mr-1.5 inline-block h-1.5 w-1.5 rotate-45 align-middle"
                    style={{ backgroundColor: 'var(--millennium-gold)' }}
                    aria-hidden="true"
                  />
                )}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Controles: Tema (Híbrido/Pro/NERV) + ES/EN + CV Web */}
        <div className="flex items-center gap-2">
          <div
            className="hidden items-center rounded-lg border border-line bg-surface p-0.5 sm:flex"
            role="group"
            aria-label={t.themes.label}
          >
            <Palette className="mx-1.5 h-3.5 w-3.5 text-muted" aria-hidden="true" />
            {themeOptions.map((opt) => {
              const active = theme === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTheme(opt.id)}
                  aria-pressed={active}
                  className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wide transition-all ${
                    active ? 'bg-accent shadow-sm' : 'text-ink-2 hover:text-ink'
                  }`}
                  style={active ? { color: 'var(--badge-fg)' } : undefined}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleLang}
            className="rounded-lg border border-line bg-surface px-2.5 py-1.5 font-mono text-xs font-semibold text-ink transition-colors hover:border-line-strong"
            aria-label="Cambiar idioma / Switch language"
          >
            {lang === 'es' ? 'ES → EN' : 'EN → ES'}
          </button>

          <a
            href={CONTACT.cvLive}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold shadow-glow transition-transform hover:-translate-y-0.5 sm:inline-flex"
            style={{ color: 'var(--badge-fg)' }}
          >
            <span>{t.nav.cvBtn}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink lg:hidden"
            aria-label={
              lang === 'es'
                ? menuOpen ? 'Cerrar menú' : 'Abrir menú'
                : menuOpen ? 'Close menu' : 'Open menu'
            }
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      {menuOpen && (
        <div className="border-t border-line bg-surface px-4 py-4 lg:hidden">
          <nav
            className="grid grid-cols-2 gap-2"
            aria-label={lang === 'es' ? 'Navegación móvil' : 'Mobile navigation'}
          >
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onNavigateTab(item.id);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-lg border px-3 py-2 text-left text-sm font-semibold transition-colors ${
                    active
                      ? 'tab-active-ring bg-surface-2 text-ink'
                      : 'border-line bg-canvas/40 text-ink-2 hover:bg-surface-2 hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-3">
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
              {t.themes.label}:
            </span>
            {themeOptions.map((opt) => {
              const active = theme === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTheme(opt.id)}
                  aria-pressed={active}
                  className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold uppercase ${
                    active ? 'border-accent bg-accent' : 'border-line bg-surface-2 text-ink-2'
                  }`}
                  style={active ? { color: 'var(--badge-fg)' } : undefined}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <a
            href={CONTACT.cvLive}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-accent px-3 py-2 text-sm font-semibold"
            style={{ color: 'var(--badge-fg)' }}
          >
            <span>{t.nav.cvBtn}</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      )}
    </header>
  );
}
