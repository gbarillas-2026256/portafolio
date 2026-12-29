import { ArrowUpRight, Cpu, Languages } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { STACK_TIERS } from '../data/portfolioData';

export default function StackSection({ onNavigateTab }) {
  const { lang, t } = useApp();

  return (
    <section
      id="panel-stack"
      role="tabpanel"
      aria-labelledby="tab-stack"
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
            {t.stack.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            {t.stack.title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-2 sm:text-base">
            {t.stack.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigateTab('proyectos')}
          className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-line-strong bg-surface px-4 py-2 font-mono text-xs font-semibold text-ink hover:bg-surface-2"
        >
          <span>{t.overview.viewAll}</span>
          <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {STACK_TIERS.map((tier) => (
          <div
            key={tier.id}
            className="hud-frame flex flex-col rounded-2xl border border-line bg-surface p-6 shadow-panel"
          >
            <span className="w-fit rounded-full border border-line-strong bg-surface-2 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent-2">
              {tier.badge[lang]}
            </span>
            <h2 className="mt-3 font-display text-lg font-bold text-ink">{tier.title[lang]}</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">{tier.desc[lang]}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {tier.items[lang].map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-line bg-surface-2 px-2.5 py-1 font-mono text-[11px] font-medium text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Idiomas + Transparencia IA (3 capas) */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface p-6 shadow-panel">
          <div className="flex items-center gap-2.5">
            <Languages className="h-5 w-5 text-accent-signal" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-ink">{t.languages.title}</h2>
          </div>
          <div className="mt-4 space-y-3">
            <div className="rounded-xl border border-line bg-surface-2 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-ink">{t.languages.esTitle}</span>
                <span className="rounded-full bg-ok/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-ok">
                  {t.languages.esVal}
                </span>
              </div>
            </div>
            <div className="rounded-xl border border-line bg-surface-2 p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-ink">{t.languages.enTitle}</span>
                <span className="rounded-full bg-accent-signal/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent-signal">
                  {t.languages.enVal}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted">{t.languages.enNote}</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-6 shadow-panel">
          <div className="flex items-center gap-2.5">
            <Cpu className="h-5 w-5 text-accent-2" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-ink">{t.languages.aiTitle}</h2>
          </div>
          <ul className="mt-4 space-y-2.5">
            {t.languages.aiItems.map((line) => (
              <li
                key={line}
                className="flex items-start gap-2.5 rounded-xl border border-line bg-surface-2 p-3 text-xs leading-relaxed text-ink-2 sm:text-sm"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-2" aria-hidden="true" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
