import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ButtonAnchor, ButtonLink } from '@/components/Button'
import { CaseStudyVisual } from '@/components/CaseStudyVisual'
import { Seo } from '@/components/Seo'
import { portfolioData } from '@/data/portfolio'

const slugAliases: Record<string, string> = {
  tagdeer: 'commerce-platform',
  tahkeem: 'workflow-operations-platform',
}

export function ProjectPage() {
  const { slug } = useParams<{ slug: string }>()
  const resolvedSlug = slug ? (slugAliases[slug] ?? slug) : undefined
  const project = portfolioData.projects.find((entry) => entry.slug === resolvedSlug)

  if (!project) {
    return <Navigate replace to="/" />
  }

  return (
    <div className="safe-px py-8 sm:py-14 lg:py-16" id="case-study-content">
      <Seo
        description={project.summary}
        title={`${project.name} | Mohamed Abouelnasr`}
      />

      <div className="mx-auto max-w-6xl">
        <Link
          className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 -ml-2 text-xs font-semibold tracking-[0.14em] text-[color:var(--text-muted)] uppercase transition-colors hover:bg-[color:var(--surface-muted)] hover:text-[color:var(--text)]"
          to="/#work"
        >
          <ArrowLeft className="size-3.5 shrink-0" />
          <span>All selected work</span>
        </Link>

        <div className="mt-4 grid gap-6 sm:mt-6 sm:gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
              <span className="rounded-md bg-[color:var(--accent-soft)] px-2.5 py-1 text-[color:var(--accent)]">
                {project.status}
              </span>
              <span className="text-[color:var(--text-dim)]">{project.role}</span>
            </div>

            <h1 className="mt-3 text-[clamp(1.625rem,5.5vw,2.75rem)] leading-[1.12] font-bold tracking-tight text-[color:var(--text)] sm:mt-4">
              {project.name}
            </h1>

            <p className="mt-3 text-base leading-7 text-[color:var(--text)] sm:mt-4 sm:text-lg sm:leading-8">
              {project.summary}
            </p>

            <p className="mt-3 text-sm leading-6 text-[color:var(--text-muted)] sm:text-base sm:leading-7">
              {project.caseStudyIntro}
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5 sm:mt-6 sm:gap-2">
              {project.stack.map((item) => (
                <span
                  className="rounded-md border border-[color:var(--border)] bg-[color:var(--surface)] px-2.5 py-1 text-xs font-medium text-[color:var(--text)]"
                  key={item}
                >
                  {item}
                </span>
              ))}
            </div>

            {project.links ? (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.links.github ? (
                  <a
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-[color:var(--text)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[color:var(--accent)]"
                    href={project.links.github}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <span>View on GitHub</span>
                    <ArrowUpRight className="size-4 shrink-0" />
                  </a>
                ) : null}
                {project.links.npm ? (
                  <a
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-[color:var(--border-strong)] bg-[color:var(--surface)] px-4 py-2 text-sm font-medium text-[color:var(--text)] transition-colors hover:border-[color:var(--text)]"
                    href={project.links.npm}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <span>View on npm</span>
                    <ArrowUpRight className="size-4 shrink-0" />
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>

          <CaseStudyVisual project={project} />
        </div>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 lg:grid-cols-2">
          <article className="min-w-0 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 sm:p-6">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[color:var(--accent)] uppercase">
              Challenge
            </h2>
            <p className="mt-3 text-sm leading-7 text-[color:var(--text-muted)] sm:text-base">
              {project.challenge}
            </p>
          </article>
          <article className="min-w-0 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 sm:p-6">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[color:var(--accent)] uppercase">
              Context
            </h2>
            <p className="mt-3 text-sm leading-7 text-[color:var(--text-muted)] sm:text-base">
              {project.context}
            </p>
          </article>
        </div>

        <div className="mt-4 grid gap-4 sm:mt-5 sm:gap-5 lg:grid-cols-2">
          <article className="min-w-0 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 sm:p-6">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[color:var(--accent)] uppercase">
              What I built
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-[color:var(--text)]">
              {project.built.map((item) => (
                <li className="flex gap-2.5" key={item}>
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[color:var(--accent)]" />
                  <span className="min-w-0 break-words">{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="min-w-0 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 sm:p-6">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[color:var(--accent)] uppercase">
              Technical decisions
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-[color:var(--text)]">
              {project.decisions.map((item) => (
                <li className="flex gap-2.5" key={item}>
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[color:var(--accent)]" />
                  <span className="min-w-0 break-words">{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="mt-4 grid gap-4 sm:mt-5 sm:gap-5 lg:grid-cols-2">
          <article className="min-w-0 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 sm:p-6">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[color:var(--accent)] uppercase">
              Constraints
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-[color:var(--text-muted)]">
              {project.constraints.map((item) => (
                <li className="flex gap-2.5" key={item}>
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[color:var(--border-strong)]" />
                  <span className="min-w-0 break-words">{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="min-w-0 rounded-xl border border-[color:var(--accent)]/25 bg-[color:var(--accent-soft)]/55 p-4 sm:p-6">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[color:var(--accent)] uppercase">
              Outcome
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-[color:var(--text)]">
              {project.impact.map((item) => (
                <li className="flex gap-2.5" key={item}>
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[color:var(--accent)]" />
                  <span className="min-w-0 break-words">{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[color:var(--text)]">Want the compact version?</p>
            <p className="mt-1 text-sm text-[color:var(--text-muted)]">
              Return to the project overview or download the updated 1-page ATS resume.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-2.5 min-[380px]:flex min-[380px]:flex-wrap sm:gap-3">
            <ButtonLink className="w-full min-[380px]:w-auto" to="/#work" variant="secondary">
              Back to selected work
            </ButtonLink>
            <ButtonAnchor
              className="w-full min-[380px]:w-auto"
              download
              href={portfolioData.resume.downloadHref}
              icon="download"
              variant="primary"
            >
              Download resume
            </ButtonAnchor>
          </div>
        </div>
      </div>
    </div>
  )
}
