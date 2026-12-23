import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { cn } from '@/utils/cn'

type CopyEmailButtonProps = {
  email: string
  className?: string
}

export function CopyEmailButton({ email, className }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    return () => {
      if (timerRef.current !== undefined) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      if (timerRef.current !== undefined) {
        window.clearTimeout(timerRef.current)
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <button
      aria-label={copied ? 'Email address copied to clipboard' : `Copy email address ${email}`}
      className={cn(
        'inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[color:var(--border-strong)] bg-[color:var(--surface)] px-3.5 py-2 text-sm font-medium text-[color:var(--text)] transition-[background-color,border-color,color,transform] duration-150 hover:border-[color:var(--text)] hover:bg-[color:var(--surface-muted)]/60 active:scale-[0.985]',
        className,
      )}
      onClick={handleCopy}
      type="button"
    >
      <span className="relative grid size-4 place-items-center">
        <Copy
          aria-hidden="true"
          className={cn(
            'icon-swap col-start-1 row-start-1 size-4',
            copied ? 'icon-swap-hidden' : 'icon-swap-visible',
          )}
        />
        <Check
          aria-hidden="true"
          className={cn(
            'icon-swap col-start-1 row-start-1 size-4 text-[color:var(--accent)]',
            copied ? 'icon-swap-visible' : 'icon-swap-hidden',
          )}
        />
      </span>
      <span>{copied ? 'Email copied' : 'Copy email'}</span>
      <span aria-live="polite" className="sr-only">
        {copied ? 'Email copied to clipboard' : ''}
      </span>
    </button>
  )
}
