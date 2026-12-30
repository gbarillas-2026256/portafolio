import { useState, useRef, useEffect } from 'react';
import {
  ArrowDownRight,
  Check,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  ZoomIn,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CONTACT } from '../data/portfolioData';
import MotionImage from './MotionImage';

export default function Hero({ onOpenPhoto, onCopyEmail, onNavigateTab }) {
  const { lang, theme, t } = useApp();
  const [emailOpen, setEmailOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setEmailOpen(false);
      }
    };
    const onEsc = (e) => {
      if (e.key === 'Escape') setEmailOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onEsc);
    };
  }, []);

  const handleCopy = async () => {
    const ok = await onCopyEmail();
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
    setEmailOpen(false);
  };

  return (
    <section id="inicio" className="relative mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 sm:pt-12 lg:px-8">
      <div className="hud-frame relative overflow-hidden rounded-2xl border border-line bg-surface shadow-panel">
        {/* Banner NERV a ancho completo (1100×260 nativo) para lectura nítida */}
        {theme === 'nerv' && (
          <div className="relative z-10 w-full border-b border-accent/45 bg-black">
            <MotionImage
              name="nerv-header"
              alt="NERV // Pilot Dossier — Gustavo Barillas"
              className="block h-auto w-full object-cover"
            />
          </div>
        )}

        {/* Fondo arquitectónico sutil de Fundación Kinal */}
        <div
          className="kinal-hero-backdrop pointer-events-none absolute inset-0"
          style={{
            backgroundImage: "url('./images/brand/fondo-kinal.jpg')",
            opacity: theme === 'pro' ? 0.14 : theme === 'nerv' ? 0.12 : 0.17,
            filter: theme === 'nerv' ? 'grayscale(85%) contrast(1.25) brightness(0.5)' : 'grayscale(65%) contrast(1.1)',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              theme === 'pro'
                ? 'linear-gradient(120deg, rgba(255,255,255,0.96) 35%, rgba(248,250,252,0.82) 100%)'
                : theme === 'nerv'
                  ? 'linear-gradient(120deg, rgba(6,7,9,0.96) 30%, rgba(13,15,19,0.86) 100%)'
                  : 'linear-gradient(120deg, rgba(9,14,26,0.95) 35%, rgba(17,24,39,0.82) 100%)',
          }}
          aria-hidden="true"
        />

        <div className="relative grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-12 lg:p-12">
          {/* Columna principal */}
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-accent-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-2" aria-hidden="true" />
                {t.hero.eyebrow}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-3 py-1 text-xs font-medium text-ink-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-ok" aria-hidden="true" />
                {t.hero.status}
              </span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
              GUSTAVO{' '}
              <span className="text-accent">BARILLAS</span>
            </h1>

            <p className="mt-3 font-mono text-sm font-medium text-accent-signal sm:text-base">
              {t.hero.role}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-2 sm:text-[17px]">
              {t.hero.bio}
            </p>

            {/* CTAs principales */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigateTab('proyectos')}
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold shadow-glow transition-transform hover:-translate-y-0.5"
                style={{ color: 'var(--badge-fg)' }}
              >
                <span>{t.hero.ctaProjects}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={CONTACT.cvLive}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-surface-2 px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface"
              >
                <span>{t.hero.ctaCv}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={CONTACT.cvPdf[lang]}
                download={CONTACT.cvPdfName[lang]}
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink-2 transition-colors hover:border-line-strong hover:text-ink"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.ctaPdf}</span>
              </a>
            </div>

            {/* Canales directos */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href={CONTACT.whatsappUrl[lang]}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-ok"
              >
                <MessageCircle className="h-3.5 w-3.5 text-ok" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <div className="relative" ref={menuRef}>
                <button
                  type="button"
                  onClick={() => setEmailOpen((o) => !o)}
                  aria-expanded={emailOpen}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent"
                >
                  <Mail className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>{CONTACT.email}</span>
                  <ChevronDown className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                </button>
                {emailOpen && (
                  <div className="absolute left-0 z-30 mt-2 w-60 rounded-xl border border-line bg-surface p-1.5 shadow-panel">
                    <a
                      href={CONTACT.gmailUrl[lang]}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setEmailOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-ink hover:bg-surface-2"
                    >
                      <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                      <span>{t.contact.gmailBtn}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-ink hover:bg-surface-2"
                    >
                      {copied ? (
                        <Check className="h-4 w-4 text-ok" aria-hidden="true" />
                      ) : (
                        <Copy className="h-4 w-4 text-accent-signal" aria-hidden="true" />
                      )}
                      <span>{copied ? t.contact.copied : t.contact.copyBtn}</span>
                    </button>
                    <a
                      href={CONTACT.mailtoUrl[lang]}
                      onClick={() => setEmailOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-ink-2 hover:bg-surface-2 hover:text-ink"
                    >
                      <ExternalLink className="h-4 w-4 text-muted" aria-hidden="true" />
                      <span>{t.contact.mailtoBtn}</span>
                    </a>
                  </div>
                )}
              </div>

              <a
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-line-strong"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent-signal"
              >
                <Linkedin className="h-3.5 w-3.5 text-accent-signal" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Retrato interactivo con marco técnico */}
          <div className="flex flex-col items-center lg:items-end">
            <button
              type="button"
              onClick={onOpenPhoto}
              className="group relative w-52 overflow-hidden rounded-2xl border-2 border-line-strong bg-surface-2 shadow-glow transition-transform duration-300 hover:scale-[1.03] sm:w-60 lg:w-full"
              aria-label={t.hero.photoZoom}
            >
              <img
                src="./images/brand/perfil-gustavo.jpg"
                alt={t.hero.photoAlt}
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/45 to-transparent px-3.5 pb-3 pt-8 font-mono text-[11px] font-medium text-white">
                <span>Mixco, GT</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-black/50 px-2 py-0.5">
                  <ZoomIn className="h-3 w-3" aria-hidden="true" />
                  {t.hero.photoZoom}
                </span>
              </span>
            </button>

            {theme === 'nerv' && (
              <div className="mt-3 flex w-52 items-center justify-between rounded-lg border border-accent/50 bg-black/80 px-3 py-2 font-mono text-[11px] sm:w-60 lg:w-full">
                <span className="text-accent">ID // 2026256</span>
                <span className="inline-flex items-center gap-1.5 text-ok">
                  <span className="h-1.5 w-1.5 rounded-full bg-ok" aria-hidden="true" />
                  SYNC 98.4%
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Barra de telemetría KPI */}
        <div className="relative grid grid-cols-2 divide-x divide-y divide-line border-t border-line bg-surface-2/85 sm:grid-cols-4 sm:divide-y-0">
          {t.kpis.map((kpi) => (
            <div key={kpi.label} className="px-5 py-4 text-center sm:text-left">
              <div className="font-display text-2xl font-bold text-accent sm:text-3xl">
                {kpi.value}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-ink-2">
                {kpi.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
