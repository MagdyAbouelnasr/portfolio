import { Github, Linkedin, Mail } from 'lucide-react'
import { ButtonAnchor } from '@/components/Button'
import { SectionHeading } from '@/components/SectionHeading'
import type { PortfolioData } from '@/data/portfolio'

type ContactSectionProps = {
  data: PortfolioData
}

export function ContactSection({ data }: ContactSectionProps) {
  return (
    <section className="px-4 py-14 sm:px-6 sm:py-20 lg:px-8" id="contact">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <SectionHeading
                description={data.contact.invitation}
                eyebrow="Contact"
                title="Let’s talk about your frontend team."
              />

              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonAnchor
                  href={`mailto:${data.contact.email}?subject=Senior%20Frontend%20Engineer%20Opportunity`}
                  icon="arrow"
                  variant="primary"
                >
                  Email me
                </ButtonAnchor>
                <ButtonAnchor download href={data.resume.downloadHref} icon="download" variant="secondary">
                  Download resume
                </ButtonAnchor>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  className="rounded-xl border border-[color:var(--border)] bg-[color:var(--bg)] p-4 transition-colors hover:border-[color:var(--text)]"
                  href={`mailto:${data.contact.email}`}
                >
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[color:var(--accent)] uppercase">
                    <Mail className="size-3.5" />
                    Email
                  </p>
                  <p className="mt-2 break-all text-sm font-semibold text-[color:var(--text)]">
                    {data.contact.email}
                  </p>
                </a>

                <a
                  className="rounded-xl border border-[color:var(--border)] bg-[color:var(--bg)] p-4 transition-colors hover:border-[color:var(--text)]"
                  href={data.contact.linkedin}
                  rel="noreferrer"
                  target="_blank"
                >
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[color:var(--accent)] uppercase">
                    <Linkedin className="size-3.5" />
                    LinkedIn
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[color:var(--text)]">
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
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[color:var(--text)] transition-colors hover:text-[color:var(--accent)]"
                  href={data.contact.github}
                  rel="noreferrer"
                  target="_blank"
                >
                  <Github className="size-3.5" />
                  <span>github.com/MagdyAbouelnasr</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
