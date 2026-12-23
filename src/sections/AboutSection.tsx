import { ButtonLink } from '@/components/Button'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import type { PortfolioData } from '@/data/portfolio'

type AboutSectionProps = {
  data: PortfolioData
}

export function AboutSection({ data }: AboutSectionProps) {
  return (
    <section className="safe-px border-b border-[color:var(--border)] py-12 sm:py-16 lg:py-18" id="setup">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            description={data.about.summary}
            eyebrow="About & Setup"
            title="Who I am, how I work, and my daily setup."
          />
          <ButtonLink className="w-full shrink-0 sm:w-auto" icon="arrow" to="/off-the-clock" variant="secondary">
            Off the clock
          </ButtonLink>
        </div>

        <div className="mt-8 grid gap-5 sm:mt-10 sm:gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {data.about.setup.map((item, idx) => (
              <Reveal delayMs={idx * 35} key={item.category}>
                <article className="card-lift h-full min-w-0 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 sm:p-5">
                  <p className="text-xs font-semibold tracking-[0.14em] text-[color:var(--accent)] uppercase">
                    {item.category}
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-[color:var(--text)]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[color:var(--text-muted)]">{item.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delayMs={70}>
            <div className="flex h-full min-w-0 flex-col justify-between gap-6 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <img
                  alt="Portrait of Mohamed Abouelnasr"
                  className="size-20 shrink-0 rounded-2xl border border-[color:var(--border)] object-cover object-top"
                  decoding="async"
                  height={80}
                  src={data.hero.portraitImage}
                  width={80}
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold tracking-[0.14em] text-[color:var(--accent)] uppercase">
                    Engineering approach
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[color:var(--text-muted)]">
                    Pragmatic Angular architecture, strict typing, and verification-backed AI workflows.
                  </p>
                </div>
              </div>

              <ul className="space-y-3 text-sm leading-6 text-[color:var(--text-muted)]">
                {data.about.howIWork.map((item) => (
                  <li className="flex gap-2.5" key={item}>
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[color:var(--accent)]" />
                    <span className="min-w-0 break-words">{item}</span>
                  </li>
                ))}
              </ul>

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
          </Reveal>
        </div>
      </div>
    </section>
  )
}
