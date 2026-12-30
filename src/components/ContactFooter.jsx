import { Copy, ExternalLink, Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CONTACT } from '../data/portfolioData';
import MotionImage from './MotionImage';

export default function ContactFooter({ onCopyEmail }) {
  const { lang, theme, t } = useApp();

  return (
    <section
      id="panel-contacto"
      role="tabpanel"
      aria-labelledby="tab-contacto"
      className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8"
    >
      <div className="hud-frame overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-panel">
        <div className="hazard-strip" aria-hidden="true" />
        <div className="p-7 text-center sm:p-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
            {t.contact.eyebrow}
          </p>
          <h1 className="mx-auto mt-2 max-w-2xl font-display text-2xl font-bold text-ink sm:text-4xl">
            {t.contact.title}
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-ink-2 sm:text-base">
            {t.contact.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={CONTACT.whatsappUrl[lang]}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-ok px-5 py-2.5 text-sm font-semibold text-slate-950 transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t.contact.waBtn}</span>
            </a>

            <a
              href={CONTACT.gmailUrl[lang]}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold shadow-glow transition-transform hover:-translate-y-0.5"
              style={{ color: 'var(--badge-fg)' }}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{t.contact.gmailBtn}</span>
            </a>

            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface-2 px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-line-strong"
            >
              <Copy className="h-4 w-4 text-accent-signal" aria-hidden="true" />
              <span>{t.contact.copyBtn}</span>
            </button>

            <a
              href={CONTACT.cvLive}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface-2 px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-line-strong"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>{t.contact.cvBtn}</span>
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-xs text-muted">
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-ink"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>github.com/gbarillas-2026256</span>
            </a>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-ink"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>in/gustavo-barillas-dev</span>
            </a>
            <span className="font-mono">{CONTACT.email}</span>
            <span className="font-mono">{CONTACT.whatsappDisplay}</span>
          </div>
        </div>

        {theme === 'nerv' && (
          <div className="border-t border-accent/35">
            <MotionImage
              name="magi-footer"
              alt="MAGI System Decision Matrix"
              className="h-auto w-full object-cover"
            />
          </div>
        )}
      </div>

      <p className="mt-6 text-center font-mono text-[11px] text-muted">
        {CONTACT.email} · {CONTACT.whatsappDisplay} · Mixco, Guatemala
      </p>
    </section>
  );
}
