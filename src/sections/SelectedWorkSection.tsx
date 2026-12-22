import { ProjectShowcase } from '@/components/ProjectShowcase'
import { SectionHeading } from '@/components/SectionHeading'
import type { PortfolioProject } from '@/data/portfolio'

type SelectedWorkSectionProps = {
  projects: PortfolioProject[]
}

export function SelectedWorkSection({ projects }: SelectedWorkSectionProps) {
  return (
    <section className="safe-px border-b border-[color:var(--border)] py-12 sm:py-16 lg:py-18" id="work">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          description="Production enterprise Angular platforms and public open-source tooling. Open any case study for architecture, decisions, and constraints."
          eyebrow="Selected work"
          title="Shipped systems & open source."
        />

        <ProjectShowcase projects={projects} />
      </div>
    </section>
  )
}
