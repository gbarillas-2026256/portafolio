export default function ProjectMetrics({ metrics, lang, compact = false }) {
  return (
    <div className={`grid grid-cols-2 sm:grid-cols-4 ${compact ? 'mt-4 gap-2' : 'gap-3'}`}>
      {metrics.map((metric) => (
        <div
          key={metric.label.es}
          className={`border border-line bg-surface-2 text-center ${compact ? 'rounded-lg px-2.5 py-2' : 'rounded-xl px-4 py-3'}`}
        >
          <div className={`font-display font-bold text-accent ${compact ? 'text-base' : 'text-xl'}`}>
            {metric.value}
          </div>
          <div className={`font-mono text-ink-2 ${compact ? 'text-[10px]' : 'mt-0.5 text-[11px]'}`}>
            {metric.label[lang]}
          </div>
        </div>
      ))}
    </div>
  );
}
