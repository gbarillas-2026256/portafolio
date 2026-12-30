import { ArrowUpRight, Globe, Server, Wrench } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PROJECTS } from '../data/portfolioData';
import Hero from './Hero';
import MotionImage from './MotionImage';

export default function OverviewSection({
  onOpenPhoto,
  onCopyEmail,
  onNavigateTab,
  onSelectProject,
}) {
  const { lang, theme, t } = useApp();
  const serviceIcons = [Server, Globe, Wrench];
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <div id="panel-inicio" role="tabpanel" aria-labelledby="tab-inicio">
      <Hero
        onOpenPhoto={onOpenPhoto}
        onCopyEmail={onCopyEmail}
        onNavigateTab={onNavigateTab}
      />

      {/* 3 frentes convertidos en accesos a pestañas */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
          {t.services.eyebrow}
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
          {t.services.title}
        </h2>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {t.services.items.map((svc, idx) => {
            const Icon = serviceIcons[idx] || Server;
            const targetTab = t.overview.serviceTabs[idx] || 'proyectos';
            return (
              <button
                key={svc.title}
                type="button"
                onClick={() => onNavigateTab(targetTab)}
                className="hud-frame group flex flex-col items-start rounded-2xl border border-line bg-surface p-6 text-left shadow-panel transition-all duration-200 hover:-translate-y-1 hover:border-line-strong"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-line-strong bg-surface-2 text-accent transition-transform group-hover:scale-105">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-ink">{svc.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-2">{svc.desc}</p>
                <div className="mt-4 flex w-full flex-wrap items-center justify-between gap-2 pt-2">
                  <span className="inline-block whitespace-nowrap rounded-full border border-line bg-surface-2 px-3 py-1 font-mono text-[11px] font-medium text-accent-signal">
                    {svc.tag}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-mono text-[11px] font-semibold text-accent">
                    <span>{t.overview.exploreTab}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Vitrina rápida de 3 proyectos destacados -> salto a pestaña Proyectos */}
      <section className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              {t.overview.featuredEyebrow}
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-ink sm:text-3xl">
              {t.overview.featuredTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('proyectos')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line-strong bg-surface px-4 py-2 font-mono text-xs font-semibold text-ink transition-colors hover:bg-surface-2"
          >
            <span>{t.overview.viewAll}</span>
            <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {featuredProjects.map((proj) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => onSelectProject(proj)}
              className="group overflow-hidden rounded-2xl border border-line bg-surface text-left shadow-panel transition-all duration-200 hover:-translate-y-1 hover:border-line-strong"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface-hero">
                <img
                  src={proj.images[0].src}
                  alt={proj.images[0].caption[lang]}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 rounded-full border border-white/25 bg-black/70 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-white">
                  {proj.period[lang]}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-display text-base font-bold text-ink group-hover:text-accent">
                  {proj.title[lang]}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-ink-2">{proj.subtitle[lang]}</p>
              </div>
            </button>
          ))}
        </div>

        {theme === 'nerv' && (
          <div className="mt-8 overflow-hidden rounded-2xl border border-accent/40">
            <MotionImage
              name="magi-footer"
              alt="MAGI System Decision Matrix"
              className="h-auto w-full object-cover"
            />
          </div>
        )}
      </section>
    </div>
  );
}
