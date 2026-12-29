import { Briefcase, Cpu, Globe, GraduationCap, Languages, Server, Wrench } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { STACK_TIERS, TIMELINE } from '../data/portfolioData';

export default function TimelineAndStack() {
  const { lang, t } = useApp();

  const serviceIcons = [Server, Globe, Wrench];

  return (
    <>
      {/* Servicios / 3 Frentes */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
          {t.services.eyebrow}
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
          {t.services.title}
        </h2>

        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {t.services.items.map((svc, idx) => {
            const Icon = serviceIcons[idx] || Server;
            return (
              <div
                key={svc.title}
                className="hud-frame rounded-2xl border border-line bg-surface p-6 shadow-panel transition-colors hover:border-line-strong"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-line-strong bg-surface-2 text-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-ink">{svc.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">{svc.desc}</p>
                <span className="mt-4 inline-block rounded-full border border-line bg-surface-2 px-3 py-1 font-mono text-[11px] font-medium text-accent-signal">
                  {svc.tag}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recorrido: Experiencia & Educación */}
      <section id="recorrido" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
          {t.experience.eyebrow}
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
          {t.experience.title}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-ink-2 sm:text-base">
          {t.experience.subtitle}
        </p>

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

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-line bg-surface-2 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-accent-2">
                      {item.badge[lang]}
                    </span>
                    <span className="font-mono text-xs text-muted">{item.period[lang]}</span>
                  </div>
                </div>

                <h3 className="mt-2 font-display text-xl font-bold text-ink">
                  {item.role[lang]}
                </h3>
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

      {/* Stack Técnico (3 Niveles Honestos) */}
      <section id="stack" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
          {t.stack.eyebrow}
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
          {t.stack.title}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-ink-2 sm:text-base">
          {t.stack.subtitle}
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {STACK_TIERS.map((tier) => (
            <div
              key={tier.id}
              className="hud-frame flex flex-col rounded-2xl border border-line bg-surface p-6 shadow-panel"
            >
              <span className="w-fit rounded-full border border-line-strong bg-surface-2 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent-2">
                {tier.badge[lang]}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold text-ink">{tier.title[lang]}</h3>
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
              <h3 className="font-display text-lg font-bold text-ink">{t.languages.title}</h3>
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
              <h3 className="font-display text-lg font-bold text-ink">{t.languages.aiTitle}</h3>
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
    </>
  );
}
