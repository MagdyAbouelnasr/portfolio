import { CapabilityCluster } from '@/components/CapabilityCluster'
import { SectionHeading } from '@/components/SectionHeading'
import type { CapabilityGroup } from '@/data/portfolio'

type CapabilitySectionProps = {
  groups: CapabilityGroup[]
}

export function CapabilitySection({ groups }: CapabilitySectionProps) {
  return (
    <section className="safe-px border-b border-[color:var(--border)] py-12 sm:py-16 lg:py-18" id="capabilities">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          description="Core frontend technologies, reactive architecture, localization, and testing tools used in shipped work."
          eyebrow="Skills"
          title="Focused stack, zero filler."
        />
        <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 md:grid-cols-2">
          {groups.map((group) => (
            <CapabilityCluster
              items={group.items}
              key={group.title}
              summary={group.summary}
              title={group.title}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
