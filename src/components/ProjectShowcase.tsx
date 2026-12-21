import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { PortfolioProject } from '@/data/portfolio'

type ProjectShowcaseProps = {
  projects: PortfolioProject[]
}

export function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  return (
    <div className="mt-10 space-y-5">
      {projects.map((project, index) => (
        <article
          className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 transition-colors hover:border-[color:var(--border-strong)] sm:p-7"
          key={project.slug}
        >
          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium">
                <span className="font-mono text-[color:var(--text-dim)]">0{index + 1}</span>
                <span className="rounded-md bg-[color:var(--accent-soft)] px-2.5 py-0.5 text-[color:var(--accent)]">
                  {project.status}
                </span>
                <span className="text-[color:var(--text-dim)]">{project.role}</span>
              </div>

              <h3 className="mt-3 text-xl font-semibold tracking-tight text-[color:var(--text)] sm:text-2xl">
                <Link className="transition-colors hover:text-[color:var(--accent)]" to={`/projects/${project.slug}`}>
                  {project.name}
                </Link>
              </h3>

              <p className="mt-2.5 text-sm leading-6 text-[color:var(--text-muted)] sm:text-base sm:leading-7">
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

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <Link
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[color:var(--text)] transition-colors hover:text-[color:var(--accent)]"
                  to={`/projects/${project.slug}`}
                >
                  <span>Read case study</span>
                  <ArrowRight className="size-4" />
                </Link>

                {project.links?.github ? (
                  <a
                    className="inline-flex items-center gap-1 text-sm font-medium text-[color:var(--text-muted)] transition-colors hover:text-[color:var(--text)]"
                    href={project.links.github}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="size-3.5" />
                  </a>
                ) : null}

                {project.links?.npm ? (
                  <a
                    className="inline-flex items-center gap-1 text-sm font-medium text-[color:var(--text-muted)] transition-colors hover:text-[color:var(--text)]"
                    href={project.links.npm}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <span>npm</span>
                    <ArrowUpRight className="size-3.5" />
                  </a>
                ) : null}
              </div>
            </div>

            <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--bg)] p-5">
              <p className="text-xs font-semibold tracking-[0.14em] text-[color:var(--accent)] uppercase">
                Key deliverables
              </p>
              <ul className="mt-3 space-y-2.5">
                {project.built.map((item) => (
                  <li className="flex gap-2.5 text-sm leading-6 text-[color:var(--text-muted)]" key={item}>
                    <Check className="mt-1 size-4 shrink-0 text-[color:var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
