import { ButtonAnchor } from '@/components/Button'
import { ExperienceRail } from '@/components/ExperienceRail'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { portfolioData, type ExperienceEntry, type PortfolioData } from '@/data/portfolio'

type ExperienceSectionProps = {
  experience: ExperienceEntry[]
  education: PortfolioData['education']
}

export function ExperienceSection({ experience, education }: ExperienceSectionProps) {
  return (
    <section className="safe-px border-b border-[color:var(--border)] py-12 sm:py-16 lg:py-18" id="experience">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            description="4+ years shipping production Angular applications across Saudi Arabia, Switzerland, and Egypt."
            eyebrow="Experience"
            title="Work history & education."
          />
          <ButtonAnchor
            className="w-full shrink-0 sm:w-auto"
            href={portfolioData.contact.recommendationUrl}
            icon="external"
            rel="noreferrer"
            target="_blank"
            variant="secondary"
          >
            Leave a recommendation
          </ButtonAnchor>
        </div>

        <Reveal className="mt-8 sm:mt-10">
          <div className="divide-y divide-[color:var(--border)] rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)]">
            {experience.map((entry) => (
              <ExperienceRail entry={entry} key={entry.company} />
            ))}

            <div className="grid gap-3 bg-[color:var(--bg)]/60 p-4 sm:p-6 lg:grid-cols-[240px_1fr] lg:gap-8">
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-[0.12em] tabular-nums text-[color:var(--text-dim)] uppercase">
                  {portfolioData.internships.period}
                </p>
                <p className="mt-1 text-sm font-semibold text-[color:var(--text)]">
                  Earlier Internships
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {portfolioData.internships.items.map((intern) => (
                  <div className="min-w-0" key={intern.company}>
                    <p className="text-sm font-semibold text-[color:var(--text)]">
                      {intern.role} · <span className="font-medium text-[color:var(--text-muted)]">{intern.company}</span>
                    </p>
                    <p className="mt-0.5 text-xs tabular-nums text-[color:var(--text-dim)]">
                      {intern.period} · {intern.stack}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-5 grid gap-4 sm:mt-6 sm:grid-cols-2">
          {education.map((edu, idx) => (
            <Reveal delayMs={idx * 40} key={edu.institution}>
              <div className="h-full min-w-0 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-4 sm:px-5">
                <p className="text-xs font-semibold tracking-[0.14em] text-[color:var(--accent)] uppercase">
                  Education
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[color:var(--text)]">{edu.degree}</p>
                <p className="mt-0.5 text-sm leading-6 text-[color:var(--text-muted)]">
                  {edu.institution} · {edu.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
