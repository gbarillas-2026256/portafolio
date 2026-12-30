export default function TechTags({ items, limit }) {
  const visible = limit ? items.slice(0, limit) : items;
  return (
    <div className={`flex flex-wrap ${limit ? 'mt-4 gap-1.5' : 'gap-2'}`}>
      {visible.map((tech) => (
        <span
          key={tech}
          className={`rounded-md border border-line bg-surface-2 font-mono ${
            limit ? 'px-2 py-0.5 text-[11px] text-ink-2' : 'px-2.5 py-1 text-xs text-ink'
          }`}
        >
          {tech}
        </span>
      ))}
      {limit && items.length > limit && (
        <span className="rounded-md border border-line bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-muted">
          +{items.length - limit}
        </span>
      )}
    </div>
  );
}
