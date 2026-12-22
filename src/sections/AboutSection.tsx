import { SectionHeading } from '@/components/SectionHeading'
import type { PortfolioData } from '@/data/portfolio'

type AboutSectionProps = {
  data: PortfolioData
}

export function AboutSection({ data }: AboutSectionProps) {
  return (
    <section className="safe-px border-b border-[color:var(--border)] py-12 sm:py-16 lg:py-18" id="setup">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          description={data.about.summary}
          eyebrow="About & Setup"
          title="Who I am, how I work, and my daily setup."
        />

        <div className="mt-8 grid gap-5 sm:mt-10 sm:gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {data.about.setup.map((item) => (
              <article
                className="min-w-0 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 sm:p-5"
                key={item.category}
              >
                <p className="text-xs font-semibold tracking-[0.14em] text-[color:var(--accent)] uppercase">
                  {item.category}
                </p>
                <h3 className="mt-2 text-base font-semibold text-[color:var(--text)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[color:var(--text-muted)]">{item.detail}</p>
              </article>
            ))}
          </div>

          <div className="flex min-w-0 flex-col justify-between gap-6 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 sm:p-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[color:var(--accent)] uppercase">
                Engineering approach
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-[color:var(--text-muted)]">
                {data.about.howIWork.map((item) => (
                  <li className="flex gap-2.5" key={item}>
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[color:var(--accent)]" />
                    <span className="min-w-0 break-words">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[color:var(--border)] pt-5">
              <p className="text-xs font-semibold tracking-[0.14em] text-[color:var(--text-dim)] uppercase">
                Domains delivered
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {data.about.productAreas.map((area) => (
                  <span
                    className="rounded-md bg-[color:var(--surface-muted)] px-2.5 py-1 text-xs font-medium text-[color:var(--text)]"
                    key={area}
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
