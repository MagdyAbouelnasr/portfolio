import { Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { ButtonAnchor } from '@/components/Button'
import type { PortfolioData } from '@/data/portfolio'

type HeroSectionProps = {
  data: PortfolioData
}

export function HeroSection({ data }: HeroSectionProps) {
  return (
    <section className="border-b border-[color:var(--border)] px-4 pt-12 pb-14 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8 lg:pt-20" id="top">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-12">
        <div className="min-w-0">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] px-3 py-1.5 text-xs font-medium text-[color:var(--text-muted)]">
            <span className="size-2 rounded-full bg-[color:var(--accent)]" />
            <span>{data.hero.availability}</span>
          </div>

          <h1 className="mt-5 text-4xl leading-[1.06] font-bold tracking-tight text-[color:var(--text)] sm:text-5xl lg:text-[3.5rem]">
            {data.hero.name}
          </h1>

          <p className="mt-3 text-lg font-medium text-[color:var(--accent)] sm:text-xl">
            {data.hero.role}
          </p>

          <p className="mt-5 max-w-xl text-base leading-7 text-[color:var(--text)] sm:text-lg sm:leading-8">
            {data.hero.valueStatement}
          </p>

          <p className="mt-3 max-w-xl text-sm leading-6 text-[color:var(--text-muted)] sm:text-base sm:leading-7">
            {data.hero.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <ButtonAnchor href="#work" icon="arrow" variant="primary">
              View selected work
            </ButtonAnchor>
            <ButtonAnchor download href={data.resume.downloadHref} icon="download" variant="secondary">
              Download resume
            </ButtonAnchor>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[color:var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-4 text-[color:var(--accent)]" />
              {data.hero.location}
            </span>
            <a
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[color:var(--text)]"
              href={`mailto:${data.contact.email}`}
            >
              <Mail className="size-4" />
              {data.contact.email}
            </a>
            <a
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[color:var(--text)]"
              href={data.contact.github}
              rel="noreferrer"
              target="_blank"
            >
              <Github className="size-4" />
              GitHub
            </a>
            <a
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[color:var(--text)]"
              href={data.contact.linkedin}
              rel="noreferrer"
              target="_blank"
            >
              <Linkedin className="size-4" />
              LinkedIn
            </a>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-[color:var(--border)] pt-6 sm:grid-cols-4">
            {data.hero.signals.map((signal) => (
              <div className="min-w-0" key={signal.label}>
                <dt className="text-[11px] font-medium text-[color:var(--text-dim)] sm:text-xs">{signal.label}</dt>
                <dd className="mt-1 text-sm font-semibold tracking-tight text-[color:var(--text)] sm:text-base">
                  {signal.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="min-w-0 overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--studio)]">
          <div className="aspect-square w-full overflow-hidden bg-[color:var(--studio)]">
            <img
              alt="Isometric 3D Blender-style studio render of Mohamed Abouelnasr's minimalist walnut developer desk setup with external monitor, MacBook Pro, mechanical keyboard, headphones, coffee mug, and desk lamp"
              className="h-full w-full object-cover"
              fetchPriority="high"
              height={1024}
              src={data.hero.deskImage}
              width={1024}
            />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-3 text-xs text-[color:var(--text-muted)]">
            <span className="font-medium text-[color:var(--text)]">3D Workspace Study · Remote Desk</span>
            <span>Angular · NgRx · RxJS · Vitest · Playwright</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
