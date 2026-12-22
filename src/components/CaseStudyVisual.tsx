import type { PortfolioProject } from '@/data/portfolio'

type CaseStudyVisualProps = {
  project: PortfolioProject
}

export function CaseStudyVisual({ project }: CaseStudyVisualProps) {
  return (
    <div className="min-w-0 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-[color:var(--border)] pb-3">
        <p className="text-xs font-semibold tracking-[0.14em] text-[color:var(--accent)] uppercase">
          Architecture overview
        </p>
        <span className="text-xs font-medium tabular-nums text-[color:var(--text-dim)]">
          {project.proofNote}
        </span>
      </div>

      <div className="mt-4 space-y-3">
        {project.visualLayers.map((layer) => (
          <div
            className="rounded-xl border border-[color:var(--border)] bg-[color:var(--bg)] p-3.5 sm:p-4"
            key={layer.name}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-semibold text-[color:var(--text)]">{layer.name}</span>
              <span className="text-[0.7rem] font-semibold tracking-[0.12em] text-[color:var(--text-dim)] uppercase">
                {layer.tag}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {layer.items.map((item) => (
                <span
                  className="rounded-md bg-[color:var(--surface)] px-2.5 py-1 text-xs font-medium text-[color:var(--text-muted)] ring-1 ring-[color:var(--border)]"
                  key={item}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <dl className="mt-4 grid gap-3 border-t border-[color:var(--border)] pt-4 sm:grid-cols-3">
        {project.snapshot.map((item) => (
          <div className="min-w-0" key={item.label}>
            <dt className="text-[0.7rem] font-semibold tracking-[0.12em] text-[color:var(--text-dim)] uppercase">
              {item.label}
            </dt>
            <dd className="mt-1 text-xs leading-5 text-[color:var(--text-muted)]">{item.value}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-4 border-t border-[color:var(--border)] pt-3 text-xs leading-5 text-[color:var(--text-dim)]">
        {project.visualNote}
      </p>
    </div>
  )
}
