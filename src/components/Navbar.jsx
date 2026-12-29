import { useState } from 'react';
import { ExternalLink, Menu, Palette, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CONTACT } from '../data/portfolioData';

export default function Navbar() {
  const { theme, setTheme, lang, toggleLang, t } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: '#proyectos', label: t.nav.projects },
    { href: '#recorrido', label: t.nav.experience },
    { href: '#stack', label: t.nav.stack },
    { href: '#certificaciones', label: t.nav.certs },
    { href: '#contacto', label: t.nav.contact },
  ];

  const themeOptions = [
    { id: 'hybrid', label: t.themes.hybrid },
    { id: 'pro', label: t.themes.pro },
    { id: 'nerv', label: t.themes.nerv },
  ];

  return (
    <header
      className="sticky top-0 z-40 border-b border-line backdrop-blur-md transition-colors"
      style={{ backgroundColor: 'var(--nav-bg)' }}
    >
      <div className="hazard-strip" aria-hidden="true" />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Marca */}
        <a
          href="#inicio"
          className="group flex items-center gap-2.5 text-ink no-underline focus-visible:rounded-md"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line-strong bg-surface-2 font-mono text-sm font-bold text-ink shadow-glow transition-transform group-hover:scale-105">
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
        </a>

        {/* Navegación Desktop */}
        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label={lang === 'es' ? 'Navegación principal' : 'Primary navigation'}
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink"
            >
              {item.label}
            </a>
          ))}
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
                    active
                      ? 'bg-accent shadow-sm'
                      : 'text-ink-2 hover:text-ink'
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
            className="flex flex-col gap-1"
            aria-label={lang === 'es' ? 'Navegación móvil' : 'Mobile navigation'}
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-ink hover:bg-surface-2"
              >
                {item.label}
              </a>
            ))}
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
                    active
                      ? 'border-accent bg-accent'
                      : 'border-line bg-surface-2 text-ink-2'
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
