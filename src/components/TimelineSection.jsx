import { ArrowUpRight, Briefcase, GraduationCap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CERTIFICATIONS, TIMELINE } from '../data/portfolioData';

export default function TimelineSection({ onNavigateTab }) {
  const { lang, t } = useApp();

  return (
    <section
      id="panel-recorrido"
      role="tabpanel"
      aria-labelledby="tab-recorrido"
      className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
            {t.experience.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            {t.experience.title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-2 sm:text-base">
            {t.experience.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigateTab('certificaciones')}
          className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-line-strong bg-surface px-4 py-2 font-mono text-xs font-semibold text-ink hover:bg-surface-2"
        >
          <span>{t.nav.certs} ({CERTIFICATIONS.length})</span>
          <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
        </button>
      </div>

      <div className="relative mt-8 space-y-6 border-l-2 border-line pl-6 sm:ml-3 sm:pl-8">
        {TIMELINE.map((item) => {
          const Icon = item.kind === 'edu' ? GraduationCap : Briefcase;
          return (
            <article
              key={item.id}
              className="hud-frame relative rounded-2xl border border-line bg-surface p-5 shadow-panel sm:p-6"
            >
              <span
                className="absolute -left-[35px] top-6 flex h-7 w-7 items-center justify-center rounded-full border-2 border-accent bg-surface text-accent sm:-left-[43px]"
                aria-hidden="true"
              >
                <Icon className="h-3.5 w-3.5" />
              </span>

              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-line bg-surface-2 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-accent-2">
                  {item.badge[lang]}
                </span>
                <span className="font-mono text-xs text-muted">{item.period[lang]}</span>
              </div>

              <h2 className="mt-2 font-display text-xl font-bold text-ink">
                {item.role[lang]}
              </h2>
              <p className="mt-0.5 font-mono text-xs text-accent-signal">{item.org[lang]}</p>

              <ul className="mt-3 space-y-2">
                {item.points[lang].map((pt) => (
                  <li key={pt} className="flex items-start gap-2 text-sm text-ink-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
