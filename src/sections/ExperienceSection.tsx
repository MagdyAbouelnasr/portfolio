import { ExperienceRail } from '@/components/ExperienceRail'
import { SectionHeading } from '@/components/SectionHeading'
import type { ExperienceEntry, PortfolioData } from '@/data/portfolio'

type ExperienceSectionProps = {
  experience: ExperienceEntry[]
  education: PortfolioData['education']
}

export function ExperienceSection({ experience, education }: ExperienceSectionProps) {
  return (
    <section className="border-b border-[color:var(--border)] px-4 py-14 sm:px-6 sm:py-18 lg:px-8" id="experience">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          description="4+ years shipping production Angular applications across Saudi Arabia, Switzerland, and Egypt."
          eyebrow="Experience"
          title="Work history & education."
        />

        <div className="mt-10 divide-y divide-[color:var(--border)] rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)]">
          {experience.map((entry) => (
            <ExperienceRail entry={entry} key={entry.company} />
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {education.map((edu) => (
            <div
              className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] px-5 py-4"
              key={edu.institution}
            >
              <p className="text-xs font-semibold tracking-[0.14em] text-[color:var(--accent)] uppercase">
                Education
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[color:var(--text)]">{edu.degree}</p>
              <p className="mt-0.5 text-sm text-[color:var(--text-muted)]">
                {edu.institution} · {edu.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
