import { useEffect, useState } from 'react'

type TypewriterNameProps = {
  text: string
  className?: string
  charDelayMs?: number
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return true
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function TypewriterName({
  text,
  className,
  charDelayMs = 42,
}: TypewriterNameProps) {
  const [visibleCount, setVisibleCount] = useState<number>(() =>
    prefersReducedMotion() ? text.length : 0,
  )

  useEffect(() => {
    if (prefersReducedMotion()) {
      setVisibleCount(text.length)
      return
    }

    let index = 0
    const startTimer = window.setTimeout(() => {
      const interval = window.setInterval(() => {
        index += 1
        setVisibleCount(index)
        if (index >= text.length) {
          window.clearInterval(interval)
        }
      }, charDelayMs)

      cleanupInterval = interval
    }, 120)

    let cleanupInterval: number | undefined

    return () => {
      window.clearTimeout(startTimer)
      if (cleanupInterval !== undefined) {
        window.clearInterval(cleanupInterval)
      }
    }
  }, [charDelayMs, text])

  const isComplete = visibleCount >= text.length

  return (
    <h1 aria-label={text} className={className}>
      <span className="inline-grid">
        {/* Invisible sizer reserves exact final height/width for CLS = 0 */}
        <span aria-hidden="true" className="invisible col-start-1 row-start-1 select-none">
          {text}
        </span>
        <span aria-hidden="true" className="col-start-1 row-start-1">
          {text.slice(0, visibleCount)}
          <span
            className={
              isComplete ? 'typewriter-caret typewriter-caret-done' : 'typewriter-caret'
            }
          />
        </span>
      </span>
    </h1>
  )
}
