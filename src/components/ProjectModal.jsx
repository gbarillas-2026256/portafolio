import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Lock,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ProjectModal({ project, onClose }) {
  const { lang, t } = useApp();
  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    setImgIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (project.images.length > 1) {
        if (e.key === 'ArrowRight') {
          setImgIdx((i) => (i + 1) % project.images.length);
        } else if (e.key === 'ArrowLeft') {
          setImgIdx((i) => (i - 1 + project.images.length) % project.images.length);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentImg = project.images[imgIdx] || project.images[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="hud-frame relative max-h-[92vh] w-full max-w-4xl overflow-x-hidden overflow-y-auto rounded-2xl border border-line-strong bg-surface shadow-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="hazard-strip" aria-hidden="true" />

        {/* Cabecera */}
        <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-line bg-surface/95 px-5 py-4 backdrop-blur sm:px-7">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-line bg-surface-2 px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent-2">
                {project.status[lang]}
              </span>
              <span className="font-mono text-[11px] text-muted">{project.period[lang]}</span>
            </div>
            <h2 id="case-study-title" className="mt-1.5 font-display text-xl font-bold text-ink sm:text-2xl">
              {project.title[lang]}
            </h2>
            <p className="text-sm text-ink-2">{project.subtitle[lang]}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-2 text-ink transition-colors hover:border-accent"
            aria-label={t.projects.modal.close}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Galería de capturas */}
        {currentImg && (
          <div className="border-b border-line bg-black/50 p-4 sm:p-6">
            <div className="relative overflow-hidden rounded-xl border border-line bg-surface-hero">
              <img
                src={currentImg.src}
                alt={currentImg.caption[lang]}
                className="max-h-[420px] w-full object-contain"
              />
              {project.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setImgIdx((i) => (i - 1 + project.images.length) % project.images.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/25 bg-black/70 p-2 text-white transition-colors hover:bg-black"
                    aria-label={t.projects.modal.prev}
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setImgIdx((i) => (i + 1) % project.images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/25 bg-black/70 p-2 text-white transition-colors hover:bg-black"
                    aria-label={t.projects.modal.next}
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs text-slate-200">
                [{imgIdx + 1}/{project.images.length}] {currentImg.caption[lang]}
              </p>
              {project.images.length > 1 && (
                <div className="flex flex-wrap gap-1.5">
                  {project.images.map((im, idx) => (
                    <button
                      key={im.src}
                      type="button"
                      onClick={() => setImgIdx(idx)}
                      className={`h-2.5 rounded-full transition-all ${
                        idx === imgIdx ? 'w-6 bg-accent' : 'w-2.5 bg-white/35 hover:bg-white/60'
                      }`}
                      aria-label={`${idx + 1}: ${im.caption[lang]}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Contenido técnico */}
        <div className="space-y-6 p-5 sm:p-7">
          {/* Métricas */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {project.metrics.map((m) => (
              <div key={m.label.es} className="rounded-xl border border-line bg-surface-2 px-4 py-3 text-center">
                <div className="font-display text-xl font-bold text-accent">{m.value}</div>
                <div className="mt-0.5 font-mono text-[11px] text-ink-2">{m.label[lang]}</div>
              </div>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-line bg-surface-2 p-4">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-2">
                {t.projects.modal.problem}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">{project.problem[lang]}</p>
            </div>
            <div className="rounded-xl border border-line bg-surface-2 p-4">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-signal">
                {t.projects.modal.solution}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">{project.solution[lang]}</p>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
              {t.projects.modal.highlights}
            </h3>
            <ul className="mt-3 space-y-2">
              {project.highlights[lang].map((line) => (
                <li key={line} className="flex items-start gap-2.5 text-sm text-ink-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-ok" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-line bg-surface-2 px-2.5 py-1 font-mono text-xs text-ink"
              >
                {tech}
              </span>
            ))}
          </div>

          {project.note && (
            <p className="rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 font-mono text-xs text-muted">
              {project.note[lang]}
            </p>
          )}

          {/* Enlaces finales */}
          <div className="flex flex-wrap items-center gap-3 border-t border-line pt-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2 text-sm font-semibold shadow-glow"
                style={{ color: 'var(--badge-fg)' }}
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>{t.projects.live}</span>
              </a>
            )}
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-surface-2 px-4 py-2 text-sm font-semibold text-ink hover:bg-surface"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>{t.projects.code}</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface-2 px-4 py-2 font-mono text-xs text-muted">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.projects.privateBadge}</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
