import { useEffect, useState } from 'react'
import { Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react'
import { ButtonAnchor } from '@/components/Button'
import { TypewriterName } from '@/components/TypewriterName'
import { usePortfolioUI } from '@/context/PortfolioUIContext'
import type { PortfolioData } from '@/data/portfolio'
import { getLiveCairoStatus } from '@/utils/timezone'

type HeroSectionProps = {
  data: PortfolioData
}

export function HeroSection({ data }: HeroSectionProps) {
  const { openRecruiterBrief } = usePortfolioUI()
  const [cairoNow, setCairoNow] = useState(() => getLiveCairoStatus(new Date()))

  useEffect(() => {
    const timer = window.setInterval(() => setCairoNow(getLiveCairoStatus(new Date())), 30_000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section
      className="safe-px border-b border-[color:var(--border)] pt-6 pb-10 sm:pt-12 sm:pb-16 lg:pt-18 lg:pb-20"
      id="top"
    >
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-12">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <img
              alt="Mohamed Abouelnasr"
              className="size-11 shrink-0 rounded-full border border-[color:var(--border-strong)] object-cover object-top shadow-xs"
              height={44}
              src={data.hero.portraitImage}
              width={44}
            />
            <div className="inline-flex max-w-full items-start gap-2 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] px-3 py-1.5 text-xs leading-snug font-medium text-[color:var(--text-muted)] sm:items-center sm:rounded-full">
              <span className="mt-1 size-2 shrink-0 rounded-full bg-[color:var(--accent)] sm:mt-0" />
              <span>{data.hero.availability}</span>
            </div>
          </div>

          <TypewriterName
            className="mt-4 text-[clamp(2rem,7.2vw,3.5rem)] leading-[1.06] font-bold tracking-tight text-[color:var(--text)] sm:mt-5"
            text={data.hero.name}
          />

          <p className="mt-2.5 text-base leading-snug font-medium text-[color:var(--accent)] sm:mt-3 sm:text-xl">
            {data.hero.role}
          </p>

          <p className="mt-4 max-w-xl text-base leading-7 text-[color:var(--text)] sm:mt-5 sm:text-lg sm:leading-8">
            {data.hero.valueStatement}
          </p>

          <p className="mt-3 max-w-xl text-sm leading-6 text-[color:var(--text-muted)] sm:text-base sm:leading-7">
            {data.hero.summary}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-2.5 min-[380px]:flex min-[380px]:flex-wrap min-[380px]:items-center sm:mt-7 sm:gap-3">
            <ButtonAnchor className="w-full min-[380px]:w-auto" href="#work" icon="arrow" variant="primary">
              View selected work
            </ButtonAnchor>
            <ButtonAnchor
              className="w-full min-[380px]:w-auto"
              download
              href={data.resume.downloadHref}
              icon="download"
              variant="secondary"
            >
              Download resume
            </ButtonAnchor>
            <button
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[color:var(--accent)]/30 bg-[color:var(--accent-soft)]/70 px-4 py-2.5 text-sm font-medium text-[color:var(--accent)] transition-colors duration-150 hover:border-[color:var(--accent)] hover:bg-[color:var(--accent-soft)] active:scale-[0.985] min-[380px]:w-auto"
              onClick={openRecruiterBrief}
              type="button"
            >
              <Sparkles className="size-4 shrink-0" />
              <span>10s recruiter brief</span>
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[color:var(--text-muted)] sm:mt-5 sm:gap-x-3">
            <span className="inline-flex min-h-11 items-center gap-1.5 pr-2">
              <MapPin className="size-4 shrink-0 text-[color:var(--accent)]" />
              <span className="tabular-nums">
                {data.hero.location} · {cairoNow.formatted}
              </span>
            </span>
            <a
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 transition-colors hover:bg-[color:var(--surface-muted)] hover:text-[color:var(--text)]"
              href={`mailto:${data.contact.email}`}
            >
              <Mail className="size-4 shrink-0" />
              <span className="break-all">{data.contact.email}</span>
            </a>
            <a
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 transition-colors hover:bg-[color:var(--surface-muted)] hover:text-[color:var(--text)]"
              href={data.contact.github}
              rel="noreferrer"
              target="_blank"
            >
              <Github className="size-4 shrink-0" />
              <span>GitHub</span>
            </a>
            <a
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 transition-colors hover:bg-[color:var(--surface-muted)] hover:text-[color:var(--text)]"
              href={data.contact.linkedin}
              rel="noreferrer"
              target="_blank"
            >
              <Linkedin className="size-4 shrink-0" />
              <span>LinkedIn</span>
            </a>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-[color:var(--border)] pt-5 sm:mt-7 sm:grid-cols-4 sm:pt-6">
            {data.hero.signals.map((signal) => (
              <div className="min-w-0" key={signal.label}>
                <dt className="text-[11px] font-medium text-[color:var(--text-dim)] sm:text-xs">
                  {signal.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold tracking-tight tabular-nums text-[color:var(--text)] sm:text-base">
                  {signal.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="mx-auto w-full max-w-[440px] min-w-0 overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--studio)] [@media(orientation:landscape)_and_(max-height:500px)]:max-w-[340px] lg:mx-0 lg:max-w-none">
          <div className="aspect-[4/3] w-full overflow-hidden bg-[color:var(--studio)] lg:aspect-square">
            <img
              alt="Isometric 3D Blender-style studio render of Mohamed Abouelnasr's minimalist walnut developer desk setup with external monitor, MacBook Pro, mechanical keyboard, headphones, coffee mug, and desk lamp"
              className="h-full w-full object-cover"
              fetchPriority="high"
              height={1024}
              src={data.hero.deskImage}
              width={1024}
            />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-3 text-xs text-[color:var(--text-muted)]">
            <span className="font-medium text-[color:var(--text)]">3D Workspace Study · Remote Desk</span>
            <span>Angular · NgRx · RxJS · Vitest · Playwright</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
