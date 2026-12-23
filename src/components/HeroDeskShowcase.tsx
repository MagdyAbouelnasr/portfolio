import { InteractiveDeskStudio } from '@/components/InteractiveDeskStudio'
import { usePortfolioUI } from '@/context/PortfolioUIContext'

type HeroDeskShowcaseProps = {
  imageSrc: string
}

export function HeroDeskShowcase({ imageSrc }: HeroDeskShowcaseProps) {
  const { mood, toggleMood } = usePortfolioUI()

  return (
    <figure className="mx-auto w-full max-w-[440px] min-w-0 overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--studio)] [@media(orientation:landscape)_and_(max-height:500px)]:max-w-[340px] lg:mx-0 lg:max-w-none">
      <InteractiveDeskStudio imageSrc={imageSrc} mood={mood} onToggleMood={toggleMood} />

      <figcaption className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-3 text-xs text-[color:var(--text-muted)]">
        <span className="font-medium text-[color:var(--text)]">
          Interactive Desk · Click a pin to zoom in
        </span>
        <span className="text-[11px] font-medium text-[color:var(--accent)]">
          {mood === 'after-hours' ? 'After Hours · Acoustic Evening' : 'Studio · Full-Time Focus'}
        </span>
      </figcaption>
    </figure>
  )
}
