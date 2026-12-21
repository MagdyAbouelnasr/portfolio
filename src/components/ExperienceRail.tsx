import { ArrowUpRight } from 'lucide-react'
import type { ExperienceEntry } from '@/data/portfolio'

type ExperienceRailProps = {
  entry: ExperienceEntry
}

export function ExperienceRail({ entry }: ExperienceRailProps) {
  return (
    <article className="grid gap-4 p-6 lg:grid-cols-[240px_1fr] lg:gap-8">
      <div>
        <p className="text-xs font-semibold tracking-[0.12em] text-[color:var(--accent)] uppercase">
          {entry.period}
        </p>
        <h3 className="mt-1.5 text-base font-semibold text-[color:var(--text)]">
          <a
            className="inline-flex items-center gap-1 transition-colors hover:text-[color:var(--accent)]"
            href={entry.companyUrl}
            rel="noreferrer"
            target="_blank"
          >
            <span>{entry.company}</span>
            <ArrowUpRight className="size-3.5 shrink-0 text-[color:var(--text-dim)]" />
          </a>
        </h3>
        <p className="mt-1 text-sm font-medium text-[color:var(--text-muted)]">{entry.role}</p>
        <p className="mt-1 text-xs text-[color:var(--text-dim)]">{entry.workMode}</p>
      </div>

      <div>
        <p className="text-sm leading-6 text-[color:var(--text-muted)]">{entry.context}</p>
        <ul className="mt-3 space-y-2 text-sm leading-6 text-[color:var(--text)]">
          {entry.highlights.map((highlight) => (
            <li className="flex gap-2.5" key={highlight}>
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[color:var(--accent)]" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
