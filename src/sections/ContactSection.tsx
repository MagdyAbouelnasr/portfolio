import { Github, Linkedin, Mail } from 'lucide-react'
import { ButtonAnchor } from '@/components/Button'
import { CopyEmailButton } from '@/components/CopyEmailButton'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { TimezoneOverlapCard } from '@/components/TimezoneOverlapCard'
import type { PortfolioData } from '@/data/portfolio'

type ContactSectionProps = {
  data: PortfolioData
}

export function ContactSection({ data }: ContactSectionProps) {
  return (
    <section className="safe-px py-12 sm:py-16 lg:py-20" id="contact">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 sm:p-8 lg:p-10">
            <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
              <div className="min-w-0">
                <SectionHeading
                  description={data.contact.invitation}
                  eyebrow="Contact"
                  title="Let’s talk about your frontend team."
                />

                <div className="mt-6 grid grid-cols-1 gap-2.5 min-[380px]:flex min-[380px]:flex-wrap sm:gap-3">
                  <ButtonAnchor
                    className="w-full min-[380px]:w-auto"
                    href={`mailto:${data.contact.email}?subject=Senior%20Frontend%20Engineer%20Opportunity`}
                    icon="arrow"
                    variant="primary"
                  >
                    Email me
                  </ButtonAnchor>
                  <CopyEmailButton className="w-full min-[380px]:w-auto" email={data.contact.email} />
                  <ButtonAnchor
                    className="w-full min-[380px]:w-auto"
                    download
                    href={data.resume.downloadHref}
                    icon="download"
                    variant="secondary"
                  >
                    Download resume
                  </ButtonAnchor>
                  <ButtonAnchor
                    className="w-full min-[380px]:w-auto"
                    href={data.contact.recommendationUrl}
                    icon="external"
                    rel="noreferrer"
                    target="_blank"
                    variant="ghost"
                  >
                    Leave a recommendation
                  </ButtonAnchor>
                </div>
              </div>

              <div className="min-w-0 space-y-4">
                <TimezoneOverlapCard />

                <div className="grid gap-3 sm:grid-cols-2">
                  <a
                    className="card-lift flex min-h-[76px] min-w-0 flex-col justify-center rounded-xl border border-[color:var(--border)] bg-[color:var(--bg)] p-4 transition-colors hover:border-[color:var(--text)]"
                    href={`mailto:${data.contact.email}`}
                  >
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[color:var(--accent)] uppercase">
                      <Mail className="size-3.5 shrink-0" />
                      Email
                    </p>
                    <p className="mt-2 break-all text-sm font-semibold text-[color:var(--text)]">
                      {data.contact.email}
                    </p>
                  </a>

                  <a
                    className="card-lift flex min-h-[76px] min-w-0 flex-col justify-center rounded-xl border border-[color:var(--border)] bg-[color:var(--bg)] p-4 transition-colors hover:border-[color:var(--text)]"
                    href={data.contact.linkedin}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[color:var(--accent)] uppercase">
                      <Linkedin className="size-3.5 shrink-0" />
                      LinkedIn
                    </p>
                    <p className="mt-2 truncate text-sm font-semibold text-[color:var(--text)]">
                      mohamed-abouelnasr
                    </p>
                  </a>
                </div>

                <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--bg)] p-4">
                  <p className="text-xs font-semibold tracking-[0.14em] text-[color:var(--text-dim)] uppercase">
                    Best fit roles
                  </p>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-[color:var(--text-muted)]">
                    {data.contact.preferences.map((item) => (
                      <li className="flex gap-2" key={item}>
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[color:var(--accent)]" />
                        <span className="min-w-0 break-words">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 -ml-2 text-xs font-semibold text-[color:var(--text)] transition-colors hover:bg-[color:var(--surface-muted)] hover:text-[color:var(--accent)]"
                    href={data.contact.github}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <Github className="size-3.5 shrink-0" />
                    <span>github.com/MagdyAbouelnasr</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
