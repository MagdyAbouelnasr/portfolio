import { Download, Mail, MoveLeft } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { portfolioData } from '@/data/portfolio'
import { cn } from '@/utils/cn'

type SiteHeaderProps = {
  navItems: Array<{ id: string; label: string }>
  activeSection?: string
  resumeUrl: string
}

export function SiteHeader({ navItems, activeSection, resumeUrl }: SiteHeaderProps) {
  const location = useLocation()
  const isProjectPage = location.pathname.startsWith('/projects/')

  return (
    <header
      className="sticky top-0 z-50 border-b border-[color:var(--border)] bg-[color:var(--bg)]/92 backdrop-blur-md"
      data-site-header
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          className="flex min-w-0 items-center gap-3 text-[color:var(--text)] transition-colors hover:text-[color:var(--accent)]"
          to="/"
        >
          <span className="grid size-8 shrink-0 place-items-center rounded-md bg-[color:var(--text)] text-xs font-semibold tracking-wider text-white">
            MA
          </span>
          <span className="truncate text-sm font-semibold tracking-tight">
            Mohamed Abouelnasr
          </span>
        </Link>

        {isProjectPage ? (
          <Link
            className="inline-flex items-center gap-2 rounded-lg border border-[color:var(--border-strong)] bg-[color:var(--surface)] px-3 py-1.5 text-xs font-medium text-[color:var(--text)] transition-colors hover:border-[color:var(--text)]"
            to="/#work"
          >
            <MoveLeft className="size-3.5" />
            <span>Back to work</span>
          </Link>
        ) : (
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                aria-current={activeSection === item.id ? 'location' : undefined}
                className={cn(
                  'rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                  activeSection === item.id
                    ? 'bg-[color:var(--surface-muted)] text-[color:var(--text)]'
                    : 'text-[color:var(--text-muted)] hover:text-[color:var(--text)]',
                )}
                href={`#${item.id}`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}

        <div className="flex shrink-0 items-center gap-2">
          <a
            className="inline-flex items-center gap-1.5 rounded-lg border border-[color:var(--border-strong)] bg-[color:var(--surface)] px-3 py-1.5 text-xs font-medium text-[color:var(--text)] transition-colors hover:border-[color:var(--text)] sm:text-sm"
            download
            href={resumeUrl}
          >
            <Download className="size-3.5" />
            <span>Resume</span>
          </a>
          <a
            aria-label="Email Mohamed Abouelnasr"
            className="grid size-9 place-items-center rounded-lg bg-[color:var(--text)] text-white transition-colors hover:bg-[color:var(--accent)]"
            href={`mailto:${portfolioData.contact.email}?subject=Senior%20Frontend%20Engineer%20Opportunity`}
          >
            <Mail className="size-4" />
          </a>
        </div>
      </div>

      {!isProjectPage ? (
        <div className="border-t border-[color:var(--border)] bg-[color:var(--bg)] md:hidden">
          <nav
            aria-label="Mobile navigation"
            className="no-scrollbar mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 py-2 sm:px-6"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                aria-current={activeSection === item.id ? 'location' : undefined}
                className={cn(
                  'shrink-0 rounded-md px-3 py-1 text-xs font-medium transition-colors',
                  activeSection === item.id
                    ? 'bg-[color:var(--text)] text-white'
                    : 'text-[color:var(--text-muted)] hover:text-[color:var(--text)]',
                )}
                href={`#${item.id}`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  )
}
