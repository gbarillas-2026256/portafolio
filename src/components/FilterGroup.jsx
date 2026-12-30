export default function FilterGroup({ items, value, onChange, label }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
      {items.map((item) => {
        const active = value === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            aria-pressed={active}
            className={`rounded-lg border px-3.5 py-1.5 font-mono text-xs font-semibold transition-all ${
              active
                ? 'border-accent bg-accent shadow-glow'
                : 'border-line bg-surface text-ink-2 hover:border-line-strong hover:text-ink'
            }`}
            style={active ? { color: 'var(--badge-fg)' } : undefined}
          >
            {item.label} ({item.count})
          </button>
        );
      })}
    </div>
  );
}
