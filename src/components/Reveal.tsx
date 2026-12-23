import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/utils/cn'

type RevealProps = {
  children: ReactNode
  className?: string
  delayMs?: number
}

function shouldSkipReveal(): boolean {
  if (typeof window === 'undefined') {
    return true
  }
  if (!('IntersectionObserver' in window)) {
    return true
  }
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
}

export function Reveal({ children, className, delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState<boolean>(() => shouldSkipReveal())

  useEffect(() => {
    if (visible) {
      return
    }

    const node = ref.current
    if (!node) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -36px 0px', threshold: 0.06 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [visible])

  const cappedDelay = Math.min(delayMs, 140)

  return (
    <div
      ref={ref}
      className={cn('reveal-base', visible && 'reveal-visible', className)}
      style={cappedDelay > 0 ? { transitionDelay: `${cappedDelay}ms` } : undefined}
    >
      {children}
    </div>
  )
}
