import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react'
import { cn } from '@/utils/cn'

type ButtonVariant = 'primary' | 'accent' | 'secondary' | 'ghost'

type CommonProps = {
  children: ReactNode
  variant?: ButtonVariant
  className?: string
  icon?: 'arrow' | 'external' | 'download'
}

type AnchorButtonProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>
type RouterButtonProps = CommonProps & LinkProps

function iconForType(icon?: CommonProps['icon']) {
  if (icon === 'download') {
    return <Download className="size-4 shrink-0" />
  }

  if (icon === 'external') {
    return <ArrowUpRight className="size-4 shrink-0" />
  }

  if (icon === 'arrow') {
    return <ArrowRight className="hover-nudge-icon size-4 shrink-0 transition-transform duration-150" />
  }

  return null
}

function sharedClassName(variant: ButtonVariant, className?: string) {
  return cn(
    'hover-nudge group inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-medium transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.985]',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--accent)]',
    variant === 'primary' &&
      'bg-[color:var(--btn-primary-bg)] text-[color:var(--btn-primary-text)] hover:bg-[color:var(--btn-primary-hover)]',
    variant === 'accent' &&
      'bg-[color:var(--accent)] text-[color:var(--btn-primary-text)] hover:bg-[color:var(--accent-hover)]',
    variant === 'secondary' &&
      'border border-[color:var(--border-strong)] bg-[color:var(--surface)] text-[color:var(--text)] hover:border-[color:var(--text)] hover:bg-[color:var(--surface-muted)]/60',
    variant === 'ghost' &&
      'text-[color:var(--text-muted)] hover:bg-[color:var(--surface-muted)] hover:text-[color:var(--text)]',
    className,
  )
}

export function ButtonLink({
  children,
  variant = 'primary',
  className,
  icon,
  ...props
}: RouterButtonProps) {
  return (
    <Link className={sharedClassName(variant, className)} {...props}>
      <span>{children}</span>
      {iconForType(icon)}
    </Link>
  )
}

export function ButtonAnchor({
  children,
  variant = 'primary',
  className,
  icon,
  ...props
}: AnchorButtonProps) {
  return (
    <a className={sharedClassName(variant, className)} {...props}>
      <span>{children}</span>
      {iconForType(icon)}
    </a>
  )
}
