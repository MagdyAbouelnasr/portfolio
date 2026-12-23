import { useMemo, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ModernizationProofWidget } from '@/components/ModernizationProofWidget'
import { Reveal } from '@/components/Reveal'
import type { PortfolioProject } from '@/data/portfolio'
import { cn } from '@/utils/cn'

type ProjectShowcaseProps = {
  projects: PortfolioProject[]
}

type WorkLens = 'all' | 'modernization' | 'solo' | 'opensource'

const LENS_OPTIONS: Array<{ id: WorkLens; label: string }> = [
  { id: 'all', label: 'All work' },
  { id: 'modernization', label: 'Angular upgrades' },
  { id: 'solo', label: 'Solo product' },
  { id: 'opensource', label: 'Open source' },
]

function matchesLens(project: PortfolioProject, lens: WorkLens): boolean {
  if (lens === 'all') return true
  if (lens === 'modernization') return project.slug === 'angular-modernization'
  if (lens === 'solo') return project.slug === 'commerce-platform' || project.slug === 'workflow-operations-platform'
  if (lens === 'opensource') return project.slug === 'ngx-hyperpay'
  return true
}

export function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  const [lens, setLens] = useState<WorkLens>('all')

  const visibleProjects = useMemo(
    () => projects.filter((project) => matchesLens(project, lens)),
    [lens, projects],
  )

  return (
    <div className="mt-8 sm:mt-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          aria-label="Filter selected work by focus"
          className="flex flex-wrap gap-1.5"
          role="tablist"
        >
          {LENS_OPTIONS.map((option) => {
            const active = option.id === lens
            const count = projects.filter((p) => matchesLens(p, option.id)).length
            return (
              <button
                aria-selected={active}
                className={cn(
                  'inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3.5 text-xs font-medium transition-colors sm:text-sm',
                  active
                    ? 'bg-[color:var(--btn-primary-bg)] text-[color:var(--btn-primary-text)]'
                    : 'border border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--text-muted)] hover:border-[color:var(--border-strong)] hover:text-[color:var(--text)]',
                )}
                key={option.id}
                onClick={() => setLens(option.id)}
                role="tab"
                type="button"
              >
                <span>{option.label}</span>
                <span
                  className={cn(
                    'tabular-nums text-[11px]',
                    active ? 'opacity-75' : 'text-[color:var(--text-dim)]',
                  )}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        <p aria-live="polite" className="text-xs tabular-nums text-[color:var(--text-dim)]">
          Showing {visibleProjects.length} of {projects.length} case studies
        </p>
      </div>

      <div className="mt-5 space-y-4 sm:space-y-5">
        {visibleProjects.map((project, index) => (
          <Reveal delayMs={index * 35} key={project.slug}>
            <article className="card-lift rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 transition-colors hover:border-[color:var(--border-strong)] sm:p-6 lg:p-7">
              <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                    <span className="font-mono tabular-nums text-[color:var(--text-dim)]">
                      0{index + 1}
                    </span>
                    <span className="rounded-md bg-[color:var(--accent-soft)] px-2.5 py-0.5 text-[color:var(--accent)]">
                      {project.status}
                    </span>
                    <span className="text-[color:var(--text-dim)]">{project.role}</span>
                  </div>

                  <h3 className="mt-2.5 text-lg leading-snug font-semibold tracking-tight text-[color:var(--text)] sm:text-2xl">
                    <Link
                      className="inline-flex min-h-11 items-center py-1 transition-colors hover:text-[color:var(--accent)]"
                      to={`/projects/${project.slug}`}
                    >
                      {project.name}
                    </Link>
                  </h3>

                  <p className="mt-1.5 text-sm leading-6 text-[color:var(--text-muted)] sm:text-base sm:leading-7">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((item) => (
                      <span
                        className="rounded-md border border-[color:var(--border)] bg-[color:var(--bg)] px-2.5 py-1 text-xs font-medium text-[color:var(--text-muted)]"
                        key={item}
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 sm:gap-3">
                    <Link
                      className="hover-nudge inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2.5 -ml-2.5 text-sm font-semibold text-[color:var(--text)] transition-colors hover:bg-[color:var(--surface-muted)] hover:text-[color:var(--accent)]"
                      to={`/projects/${project.slug}`}
                    >
                      <span>Read case study</span>
                      <ArrowRight className="hover-nudge-icon size-4 shrink-0 transition-transform duration-150" />
                    </Link>

                    {project.links?.github ? (
                      <a
                        className="inline-flex min-h-11 items-center gap-1 rounded-lg px-2.5 text-sm font-medium text-[color:var(--text-muted)] transition-colors hover:bg-[color:var(--surface-muted)] hover:text-[color:var(--text)]"
                        href={project.links.github}
                        rel="noreferrer"
                        target="_blank"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="size-3.5 shrink-0" />
                      </a>
                    ) : null}

                    {project.links?.npm ? (
                      <a
                        className="inline-flex min-h-11 items-center gap-1 rounded-lg px-2.5 text-sm font-medium text-[color:var(--text-muted)] transition-colors hover:bg-[color:var(--surface-muted)] hover:text-[color:var(--text)]"
                        href={project.links.npm}
                        rel="noreferrer"
                        target="_blank"
                      >
                        <span>npm</span>
                        <ArrowUpRight className="size-3.5 shrink-0" />
                      </a>
                    ) : null}
                  </div>
                </div>

                {project.slug === 'angular-modernization' ? (
                  <ModernizationProofWidget />
                ) : (
                  <div className="min-w-0 rounded-xl border border-[color:var(--border)] bg-[color:var(--bg)] p-4 sm:p-5">
                    <p className="text-xs font-semibold tracking-[0.14em] text-[color:var(--accent)] uppercase">
                      Key deliverables
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {project.built.map((item) => (
                        <li className="flex gap-2.5 text-sm leading-6 text-[color:var(--text-muted)]" key={item}>
                          <Check className="mt-1 size-4 shrink-0 text-[color:var(--accent)]" />
                          <span className="min-w-0 break-words">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
