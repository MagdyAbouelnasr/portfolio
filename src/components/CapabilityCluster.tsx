type CapabilityClusterProps = {
  title: string
  summary: string
  items: string[]
}

export function CapabilityCluster({ title, summary, items }: CapabilityClusterProps) {
  return (
    <article className="min-w-0 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 sm:p-6">
      <h3 className="text-base font-semibold text-[color:var(--text)]">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[color:var(--text-muted)]">{summary}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {items.map((item) => (
          <span
            className="rounded-md bg-[color:var(--surface-muted)] px-2.5 py-1 text-xs font-medium text-[color:var(--text)]"
            key={item}
          >
            {item}
          </span>
        ))}
      </div>
    </article>
  )
}
