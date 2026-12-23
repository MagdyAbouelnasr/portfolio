import { useEffect, useState, type MouseEvent } from 'react'
import { ArrowRight, RefreshCw, Sparkles, ZoomOut } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { PortfolioMood } from '@/context/PortfolioUIContext'
import { cn } from '@/utils/cn'

type HotspotId = 'monitor' | 'macbook' | 'headphones' | 'lamp'

type ScreenJoke = {
  tab: string
  line: string
  sub: string
}

const STUDIO_MONITOR_TABS: ScreenJoke[] = [
  {
    tab: 'bundle-report.txt',
    line: '1.91 MB → 265 KB (-86%).',
    sub: 'Mostly by finally evicting moment.js and 140 unused locales.',
  },
  {
    tab: 'zoneless-migration.log',
    line: 'Dropped zone.js and 67 NgModules. Zero fires in prod.',
    sub: 'Still checking SigNoz every 4 minutes just in case.',
  },
  {
    tab: 'ai-guardrails.sh',
    line: 'Agent tried to batch-edit 42 files in one commit.',
    sub: 'Vitest + Playwright said no. Coffee remained unspilled.',
  },
]

const AFTER_HOURS_MONITOR_TABS: ScreenJoke[] = [
  {
    tab: 'edit_v9_FINAL_actually_final.prproj',
    line: '14 cuts in, tweaking one 0.2s audio fade at 1:30 AM.',
    sub: 'Nobody else will notice. I will absolutely notice.',
  },
  {
    tab: 'classical_guitar_practice.md',
    line: 'Looping the same 4 classical guitar bars for 40 minutes.',
    sub: 'Fingertip callus seniority: Staff level.',
  },
  {
    tab: 'weekend_experiment_07.ts',
    line: '"Just a tiny weekend side tool" — Day 19.',
    sub: 'Somehow now has CI, tests, and a design system.',
  },
]

type HotspotDef = {
  id: HotspotId
  x: string
  y: string
  zoomScale: number
  studio: {
    label: string
    title: string
    detail: string
    href?: string
    linkLabel?: string
  }
  afterHours: {
    label: string
    title: string
    detail: string
    href?: string
    linkLabel?: string
  }
}

const HOTSPOTS: HotspotDef[] = [
  {
    id: 'monitor',
    x: '37%',
    y: '34%',
    zoomScale: 1.72,
    studio: {
      label: 'Primary Monitor · Live Peek',
      title: 'What is actually open on my screen',
      detail: 'Angular v14 → v22 upgrades, Signals, Zoneless & bundle budgets.',
      href: '/projects/angular-modernization',
      linkLabel: 'Read case study',
    },
    afterHours: {
      label: 'Primary Monitor · After Hours',
      title: 'What is open at midnight',
      detail: 'Video timelines, AI tinkering, and classical guitar tabs.',
      href: '/off-the-clock',
      linkLabel: 'Off the clock',
    },
  },
  {
    id: 'macbook',
    x: '60%',
    y: '35%',
    zoomScale: 1.62,
    studio: {
      label: 'MacBook Pro · Secondary Screen',
      title: 'Tests, RTL checks & AI workflows',
      detail: 'Where Playwright runs 142 E2E checks, Vitest guards refactors, and Arabic RTL layouts get verified side by side.',
      href: '/#capabilities',
      linkLabel: 'See full stack',
    },
    afterHours: {
      label: 'MacBook Pro · Side Craft',
      title: 'Tinkering & Personal AI Skills',
      detail: 'Building open AI skills (MagdyAbouelnasr/ai-skills), UI audits, and testing new tools before the hype fades.',
      href: '/off-the-clock',
      linkLabel: 'Explore Off the Clock',
    },
  },
  {
    id: 'headphones',
    x: '23%',
    y: '58%',
    zoomScale: 1.58,
    studio: {
      label: 'Studio Headphones',
      title: 'Deep Focus · Global Remote Rhythm',
      detail: 'Zero-distraction mode from Alexandria (UTC+2) — aligned to full 8h shifts for Gulf, EU, or US teams.',
      href: '/#contact',
      linkLabel: 'Check timezone',
    },
    afterHours: {
      label: 'Acoustic Mode',
      title: 'Classical Guitar & Listening',
      detail: 'Unplugging from screens with classical guitar, other instruments, and good music to reset between sprints.',
      href: '/off-the-clock',
      linkLabel: 'Off the clock',
    },
  },
  {
    id: 'lamp',
    x: '73%',
    y: '24%',
    zoomScale: 1.58,
    studio: {
      label: 'Desk Lamp · Daylight Studio',
      title: 'On the Clock Mode',
      detail: 'Crisp warm-paper daylight palette for enterprise Angular architecture and high-signal engineering.',
    },
    afterHours: {
      label: 'Desk Lamp · Warm Glow',
      title: 'After Hours Mode',
      detail: 'Warm walnut & brass evening lighting inspired by classical guitar wood and late-night editing.',
    },
  },
]

type InteractiveDeskStudioProps = {
  imageSrc: string
  mood: PortfolioMood
  onToggleMood: () => void
}

export function InteractiveDeskStudio({
  imageSrc,
  mood,
  onToggleMood,
}: InteractiveDeskStudioProps) {
  const [activeId, setActiveId] = useState<HotspotId | null>(null)
  const [jokeIndex, setJokeIndex] = useState(0)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  useEffect(() => {
    if (!activeId) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveId(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeId])

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (activeId) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const nx = (event.clientX - rect.left) / rect.width - 0.5
    const ny = (event.clientY - rect.top) / rect.height - 0.5
    setTilt({
      rx: Number((-ny * 5).toFixed(2)),
      ry: Number((nx * 5).toFixed(2)),
    })
  }

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 })
  }

  const activeSpot = HOTSPOTS.find((spot) => spot.id === activeId) ?? null
  const activeCopy = activeSpot
    ? mood === 'after-hours'
      ? activeSpot.afterHours
      : activeSpot.studio
    : null

  const monitorTabs = mood === 'after-hours' ? AFTER_HOURS_MONITOR_TABS : STUDIO_MONITOR_TABS
  const currentJoke = monitorTabs[jokeIndex % monitorTabs.length]

  const isZoomed = Boolean(activeSpot)
  const sceneTransform = activeSpot
    ? `scale(${activeSpot.zoomScale})`
    : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.rx || tilt.ry ? 1.02 : 1})`

  const sceneOrigin = activeSpot ? `${activeSpot.x} ${activeSpot.y}` : '50% 50%'

  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden bg-[color:var(--studio)] lg:aspect-square"
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      style={{ perspective: '1100px' }}
    >
      <div
        className="relative h-full w-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transformOrigin: sceneOrigin,
          transform: sceneTransform,
        }}
      >
        <img
          alt="Isometric 3D Blender-style studio render of Mohamed Abouelnasr's minimalist walnut developer desk setup with external monitor, MacBook Pro, mechanical keyboard, headphones, coffee mug, and desk lamp"
          className={cn(
            'h-full w-full object-cover transition-[filter] duration-300',
            mood === 'after-hours' && 'brightness-[0.8] contrast-[1.08] sepia-[0.16]',
          )}
          fetchPriority="high"
          height={1024}
          src={imageSrc}
          width={1024}
        />

        {/* Warm evening desk-lamp ambiance in After Hours mood */}
        {mood === 'after-hours' ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 73% 28%, rgba(224, 164, 88, 0.28) 0%, rgba(224, 164, 88, 0.08) 32%, rgba(22, 20, 18, 0.36) 100%)',
            }}
          />
        ) : null}

        {/* Interactive Desk Hotspots (hidden cleanly while zoomed in) */}
        {!isZoomed
          ? HOTSPOTS.map((spot) => {
              const copy = mood === 'after-hours' ? spot.afterHours : spot.studio
              return (
                <button
                  aria-label={`Zoom into ${copy.label}`}
                  className="group absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-[color:var(--accent)]"
                  key={spot.id}
                  onClick={() => {
                    setTilt({ rx: 0, ry: 0 })
                    setActiveId(spot.id)
                  }}
                  style={{ left: spot.x, top: spot.y }}
                  type="button"
                >
                  <span className="grid size-5 place-items-center rounded-full border-2 border-white bg-[color:var(--text)]/80 shadow-md transition-transform duration-150 group-hover:scale-115 group-hover:bg-[color:var(--accent)]">
                    <span className="size-1.5 rounded-full bg-white" />
                  </span>
                </button>
              )
            })
          : null}
      </div>

      {/* Subtle zoom-out control when focused on an item */}
      {isZoomed ? (
        <button
          aria-label="Zoom out to full desk"
          className="motion-backdrop absolute top-2.5 right-2.5 z-20 inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-[color:var(--border-strong)] bg-[color:var(--surface)]/95 px-3 text-xs font-medium text-[color:var(--text)] shadow-sm backdrop-blur-sm transition-colors hover:border-[color:var(--text)]"
          onClick={() => setActiveId(null)}
          type="button"
        >
          <ZoomOut className="size-3.5" />
          <span>Zoom out</span>
        </button>
      ) : null}

      {/* Docked Interactive Card when zoomed in */}
      {activeSpot && activeCopy ? (
        <div className="motion-drawer absolute inset-x-3 bottom-3 z-20 rounded-xl border border-[color:var(--border-strong)] bg-[color:var(--surface)]/96 p-3.5 shadow-xl backdrop-blur-sm sm:inset-x-4 sm:bottom-4 sm:p-4">
          {activeSpot.id === 'monitor' ? (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[color:var(--border)] pb-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[color:var(--accent)]">
                  <span className="size-2 rounded-full bg-[color:var(--accent)]" />
                  <span>{currentJoke.tab}</span>
                </span>
                <button
                  className="inline-flex min-h-11 items-center gap-1.5 -my-2 rounded-lg px-2 text-xs font-medium text-[color:var(--text-muted)] transition-colors hover:bg-[color:var(--surface-muted)] hover:text-[color:var(--text)]"
                  onClick={() => setJokeIndex((i) => i + 1)}
                  type="button"
                >
                  <RefreshCw className="size-3.5" />
                  <span>Next tab ({(jokeIndex % monitorTabs.length) + 1}/{monitorTabs.length})</span>
                </button>
              </div>

              <p className="mt-2.5 text-sm font-semibold text-[color:var(--text)]">
                {currentJoke.line}
              </p>
              <p className="mt-1 text-xs leading-5 text-[color:var(--text-muted)]">
                {currentJoke.sub}
              </p>

              {activeCopy.href && activeCopy.linkLabel ? (
                <Link
                  className="mt-2 inline-flex min-h-11 items-center gap-1 -my-2 text-xs font-semibold text-[color:var(--accent)] hover:text-[color:var(--accent-hover)]"
                  to={activeCopy.href}
                >
                  <span>{activeCopy.linkLabel}</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              ) : null}
            </div>
          ) : (
            <div>
              <p className="text-[10px] font-semibold tracking-[0.14em] text-[color:var(--accent)] uppercase">
                {activeCopy.label}
              </p>
              <p className="mt-0.5 text-sm font-semibold text-[color:var(--text)]">
                {activeCopy.title}
              </p>
              <p className="mt-1 text-xs leading-5 text-[color:var(--text-muted)]">
                {activeCopy.detail}
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-3">
                {activeSpot.id === 'lamp' ? (
                  <button
                    className="inline-flex min-h-11 items-center gap-1.5 -my-2 rounded-lg text-xs font-semibold text-[color:var(--accent)] hover:text-[color:var(--accent-hover)]"
                    onClick={onToggleMood}
                    type="button"
                  >
                    <Sparkles className="size-3.5" />
                    <span>
                      Switch lamp to {mood === 'after-hours' ? 'Studio daylight' : 'After hours'}
                    </span>
                  </button>
                ) : activeCopy.href && activeCopy.linkLabel ? (
                  activeCopy.href.startsWith('/#') ? (
                    <a
                      className="inline-flex min-h-11 items-center gap-1 -my-2 text-xs font-semibold text-[color:var(--accent)] hover:text-[color:var(--accent-hover)]"
                      href={activeCopy.href.slice(1)}
                      onClick={() => setActiveId(null)}
                    >
                      <span>{activeCopy.linkLabel}</span>
                      <ArrowRight className="size-3.5" />
                    </a>
                  ) : (
                    <Link
                      className="inline-flex min-h-11 items-center gap-1 -my-2 text-xs font-semibold text-[color:var(--accent)] hover:text-[color:var(--accent-hover)]"
                      to={activeCopy.href}
                    >
                      <span>{activeCopy.linkLabel}</span>
                      <ArrowRight className="size-3.5" />
                    </Link>
                  )
                ) : null}
              </div>
            </div>
          )}
        </div>
      ) : null}
    </div>
  )
}
