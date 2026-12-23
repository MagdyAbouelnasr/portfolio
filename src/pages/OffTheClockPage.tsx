import { ArrowLeft, Award, Clapperboard, Compass, Music } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ButtonAnchor, ButtonLink } from '@/components/Button'
import { Reveal } from '@/components/Reveal'
import { Seo } from '@/components/Seo'
import { portfolioData } from '@/data/portfolio'

const hobbyIcons = {
  music: Music,
  'ai-video': Clapperboard,
  'side-craft': Compass,
} as const

export function OffTheClockPage() {
  const { offTheClock, hero, contact } = portfolioData

  return (
    <div className="safe-px py-8 sm:py-14 lg:py-16" id="off-the-clock-content">
      <Seo
        description="Outside of frontend engineering: classical guitar and music, AI tinkering and video editing, and side experiments in 3D workspace design and open developer tooling."
        title="Off the Clock | Mohamed Abouelnasr"
      />

      <div className="mx-auto max-w-6xl">
        <Link
          className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 -ml-2 text-xs font-semibold tracking-[0.14em] text-[color:var(--text-muted)] uppercase transition-colors hover:bg-[color:var(--surface-muted)] hover:text-[color:var(--text)]"
          to="/"
        >
          <ArrowLeft className="size-3.5 shrink-0" />
          <span>Back to portfolio</span>
        </Link>

        <div className="mt-5 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12">
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-[0.16em] text-[color:var(--accent)] uppercase">
              {offTheClock.eyebrow}
            </p>
            <h1 className="mt-3 text-[clamp(1.85rem,6vw,3rem)] leading-[1.08] font-bold tracking-tight text-[color:var(--text)]">
              {offTheClock.title}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-[color:var(--text)] sm:text-lg sm:leading-8">
              {offTheClock.intro}
            </p>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[color:var(--text-muted)] sm:text-base sm:leading-7">
              {offTheClock.closingNote}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-2.5 min-[380px]:flex min-[380px]:flex-wrap sm:gap-3">
              <ButtonLink className="w-full min-[380px]:w-auto" to="/#work" icon="arrow" variant="primary">
                View engineering work
              </ButtonLink>
              <ButtonAnchor
                className="w-full min-[380px]:w-auto"
                href={contact.recommendationUrl}
                icon="external"
                rel="noreferrer"
                target="_blank"
                variant="secondary"
              >
                Leave a recommendation
              </ButtonAnchor>
            </div>
          </div>

          <figure className="mx-auto w-full max-w-[360px] min-w-0 overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] lg:mx-0 lg:max-w-none">
            <div className="aspect-[4/4.4] w-full overflow-hidden bg-[color:var(--studio)]">
              <img
                alt="Portrait of Mohamed Abouelnasr outdoors at golden hour"
                className="h-full w-full object-cover object-top"
                fetchPriority="high"
                height={851}
                src={hero.portraitImage}
                width={760}
              />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-3 text-xs text-[color:var(--text-muted)]">
              <span className="font-medium text-[color:var(--text)]">Mohamed Abouelnasr</span>
              <span>Alexandria, Egypt · UTC+2</span>
            </figcaption>
          </figure>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3 sm:mt-14">
          {offTheClock.items.map((item, idx) => {
            const Icon = hobbyIcons[item.id as keyof typeof hobbyIcons] ?? Compass
            return (
              <Reveal delayMs={idx * 45} key={item.id}>
                <article className="card-lift flex h-full min-w-0 flex-col rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[color:var(--accent-soft)] text-[color:var(--accent)]">
                      <Icon className="size-5" />
                    </span>
                    <span className="font-mono text-xs font-medium tabular-nums text-[color:var(--text-dim)]">
                      0{idx + 1}
                    </span>
                  </div>

                  <p className="mt-4 text-xs font-semibold tracking-[0.14em] text-[color:var(--accent)] uppercase">
                    {item.category}
                  </p>
                  <h2 className="mt-1.5 text-lg leading-snug font-semibold tracking-tight text-[color:var(--text)]">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-6 text-[color:var(--text-muted)]">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-[color:var(--border)] pt-4 text-sm leading-6 text-[color:var(--text)]">
                    {item.details.map((detail) => (
                      <li className="flex gap-2.5" key={detail}>
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[color:var(--accent)]" />
                        <span className="min-w-0 break-words">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-10 sm:mt-12">
          <div className="flex flex-col gap-4 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[color:var(--accent)] uppercase">
                <Award className="size-3.5 shrink-0" />
                <span>Worked together?</span>
              </p>
              <p className="mt-1.5 text-base font-semibold text-[color:var(--text)]">
                Leave a recommendation on LinkedIn
              </p>
              <p className="mt-1 text-sm text-[color:var(--text-muted)]">
                If we built or shipped something together, a quick note on LinkedIn means a lot.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-2.5 min-[380px]:flex min-[380px]:flex-wrap sm:gap-3">
              <ButtonAnchor
                className="w-full min-[380px]:w-auto"
                href={contact.recommendationUrl}
                icon="external"
                rel="noreferrer"
                target="_blank"
                variant="primary"
              >
                Leave a recommendation
              </ButtonAnchor>
              <ButtonLink className="w-full min-[380px]:w-auto" to="/#contact" variant="secondary">
                Get in touch
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
