import { useState } from 'react';
import { Award, ExternalLink, FileText } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CERTIFICATIONS } from '../data/portfolioData';

export default function CertificationsSection() {
  const { lang, t } = useApp();
  const [filter, setFilter] = useState('all');

  const filterKeys = [
    { id: 'all', label: t.certs.filters.all },
    { id: 'core', label: t.certs.filters.core },
    { id: 'ai', label: t.certs.filters.ai },
    { id: 'cloud', label: t.certs.filters.cloud },
    { id: 'dev', label: t.certs.filters.dev },
    { id: 'comp', label: t.certs.filters.comp },
  ];

  const filtered =
    filter === 'all'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.tags.includes(filter));

  return (
    <section
      id="panel-certificaciones"
      role="tabpanel"
      aria-labelledby="tab-certificaciones"
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
            {t.certs.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            {t.certs.title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-2 sm:text-base">
            {t.certs.subtitle}
          </p>
        </div>
      </div>

      {/* Filtros */}
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label={t.certs.title}>
        {filterKeys.map((fk) => {
          const active = filter === fk.id;
          return (
            <button
              key={fk.id}
              type="button"
              onClick={() => setFilter(fk.id)}
              aria-pressed={active}
              className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-all ${
                active
                  ? 'border-accent bg-accent shadow-glow'
                  : 'border-line bg-surface text-ink-2 hover:border-line-strong hover:text-ink'
              }`}
              style={active ? { color: 'var(--badge-fg)' } : undefined}
            >
              {fk.label}
            </button>
          );
        })}
      </div>

      {/* Grid de diplomas */}
      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((cert) => (
          <article
            key={cert.id}
            className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-panel transition-all hover:-translate-y-0.5 hover:border-line-strong"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-accent-2">
                  <Award className="h-3 w-3" aria-hidden="true" />
                  {cert.badge[lang]}
                </span>
                <span className="font-mono text-[11px] text-muted">{cert.date[lang]}</span>
              </div>

              <h3 className="mt-3 font-display text-base font-bold leading-snug text-ink">
                {cert.title[lang]}
              </h3>
              <p className="mt-1 font-mono text-xs font-medium text-accent-signal">
                {cert.school}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-ink-2">{cert.desc[lang]}</p>
              <p className="mt-2 font-mono text-[10px] text-muted">{cert.meta[lang]}</p>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-3">
              <a
                href={cert.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent-hover inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-xs font-semibold text-ink transition-colors"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.certs.viewPdf}</span>
              </a>
              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-ink-2 transition-colors hover:border-line-strong hover:text-ink"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{cert.verifyLabel[lang]}</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
