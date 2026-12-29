import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Lock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EVOLUTION_REPOS, PROJECTS } from '../data/portfolioData';

export default function ProjectsSection({ onSelectProject }) {
  const { lang, t } = useApp();
  const [filter, setFilter] = useState('all');

  const visible =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const filterKeys = [
    { id: 'all', label: t.projects.filters.all },
    { id: 'desktop', label: t.projects.filters.desktop },
    { id: 'web', label: t.projects.filters.web },
  ];

  return (
    <section
      id="panel-proyectos"
      role="tabpanel"
      aria-labelledby="tab-proyectos"
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
            {t.projects.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            {t.projects.title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-2 sm:text-base">
            {t.projects.subtitle}
          </p>
        </div>

        {/* Filtros */}
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label={lang === 'es' ? 'Filtrar proyectos' : 'Filter projects'}
        >
          {filterKeys.map((fk) => {
            const active = filter === fk.id;
            return (
              <button
                key={fk.id}
                type="button"
                onClick={() => setFilter(fk.id)}
                aria-pressed={active}
                className={`rounded-lg border px-3.5 py-1.5 font-mono text-xs font-semibold transition-all ${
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
      </div>

      {/* Grid de proyectos */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {visible.map((proj, idx) => {
          const isFeaturedFull = filter === 'all' && idx === 0;
          return (
            <article
              key={proj.id}
              className={`hud-frame group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-panel transition-all duration-300 hover:-translate-y-1 hover:border-line-strong ${
                isFeaturedFull ? 'md:col-span-2 lg:grid lg:grid-cols-[1.1fr_1fr]' : ''
              }`}
            >
              {/* Imagen / Preview */}
              <button
                type="button"
                onClick={() => onSelectProject(proj)}
                className="relative block aspect-[16/10] w-full overflow-hidden bg-surface-hero text-left focus-visible:outline-none lg:aspect-auto lg:min-h-[250px]"
                aria-label={`${t.projects.openCase}: ${proj.title[lang]}`}
              >
                <img
                  src={proj.images[0].src}
                  alt={proj.images[0].caption[lang]}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-white/25 bg-black/70 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
                    {proj.status[lang]}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between">
                  <span className="font-mono text-xs text-white/90">{proj.period[lang]}</span>
                  <span
                    className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold"
                    style={{ color: 'var(--badge-fg)' }}
                  >
                    {t.projects.openCase}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>

              {/* Información */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <h3 className="font-display text-xl font-bold text-ink">
                    {proj.title[lang]}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-accent-signal">
                    {proj.subtitle[lang]}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-2">
                    {proj.summary[lang]}
                  </p>

                  {/* Métricas */}
                  <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {proj.metrics.map((m) => (
                      <div
                        key={m.label.es}
                        className="rounded-lg border border-line bg-surface-2 px-2.5 py-2 text-center"
                      >
                        <div className="font-display text-base font-bold text-accent">
                          {m.value}
                        </div>
                        <div className="font-mono text-[10px] text-muted">
                          {m.label[lang]}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Stack */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {proj.stack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-line bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-ink-2"
                      >
                        {tech}
                      </span>
                    ))}
                    {proj.stack.length > 6 && (
                      <span className="rounded-md border border-line bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-muted">
                        +{proj.stack.length - 6}
                      </span>
                    )}
                  </div>
                </div>

                {/* Acciones */}
                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(proj)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-1.5 text-xs font-semibold transition-opacity hover:opacity-90"
                    style={{ color: 'var(--badge-fg)' }}
                  >
                    <span>{t.projects.openCase}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-surface-2 px-3 py-1.5 text-xs font-semibold text-ink hover:bg-surface"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.projects.live}</span>
                    </a>
                  )}

                  {proj.repoUrl ? (
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-xs font-medium text-ink-2 hover:border-line-strong hover:text-ink"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.projects.code}</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-2.5 py-1.5 font-mono text-[11px] text-muted">
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      <span>{t.projects.privateBadge}</span>
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Repositorios iniciales (evolución histórica pública) */}
      <div className="mt-10 rounded-2xl border border-line bg-surface p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-base font-bold text-ink">
              {t.projects.evoTitle}
            </h3>
            <p className="text-xs text-muted">{t.projects.evoDesc}</p>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-accent-2">
            {lang === 'es' ? 'Jul → Dic 2026' : 'Jul → Dec 2026'}
          </span>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {EVOLUTION_REPOS.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-line bg-surface-2 p-3.5 transition-colors hover:border-line-strong"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-xs font-semibold text-ink group-hover:text-accent">
                    {repo.name}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                </div>
                <p className="mt-1.5 text-xs text-ink-2">{repo.desc[lang]}</p>
              </div>
              <span className="mt-2 font-mono text-[10px] text-muted">{repo.date[lang]}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
