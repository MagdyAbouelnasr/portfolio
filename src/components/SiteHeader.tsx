import { useEffect, useRef, useState } from 'react'
import { Download, Mail, Menu, Moon, MoveLeft, Search, Sun, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { usePortfolioUI } from '@/context/PortfolioUIContext'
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
  const isOffTheClockPage = location.pathname === '/off-the-clock'
  const isSubPage = isProjectPage || isOffTheClockPage
  const [menuOpen, setMenuOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const { openCommandPalette, mood, toggleMood } = usePortfolioUI()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (!menuOpen) {
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        triggerRef.current?.focus()
      }
    }

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [menuOpen])

  const closeMenu = (restoreFocus = false) => {
    setMenuOpen(false)
    if (restoreFocus) {
      requestAnimationFrame(() => triggerRef.current?.focus())
    }
  }

  return (
    <header
      className="safe-pt sticky top-0 z-50 border-b border-[color:var(--border)] bg-[color:var(--bg)]/94 backdrop-blur-md"
      data-site-header
    >
      <div className="safe-px mx-auto flex min-h-15 max-w-6xl items-center justify-between gap-2 sm:min-h-16 sm:gap-4">
        <Link
          aria-label="Mohamed Abouelnasr — Home"
          className="inline-flex min-h-11 min-w-11 items-center gap-2.5 text-[color:var(--text)] transition-colors hover:text-[color:var(--accent)]"
          to="/"
        >
          <span className="grid size-8 shrink-0 place-items-center rounded-md bg-[color:var(--btn-primary-bg)] text-xs font-semibold tracking-wider text-[color:var(--btn-primary-text)]">
            MA
          </span>
          {isSubPage ? (
            <span className="hidden truncate text-sm font-semibold tracking-tight sm:inline">
              Mohamed Abouelnasr
            </span>
          ) : (
            <>
              <span className="hidden truncate text-sm font-semibold tracking-tight min-[360px]:inline">
                Mohamed Abouelnasr
              </span>
              <span className="truncate text-sm font-semibold tracking-tight min-[360px]:hidden">
                M. Abouelnasr
              </span>
            </>
          )}
        </Link>

        {isSubPage ? (
          <Link
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[color:var(--border-strong)] bg-[color:var(--surface)] px-3 py-2 text-xs font-medium text-[color:var(--text)] transition-colors hover:border-[color:var(--text)] sm:px-3.5 sm:text-sm"
            to={isProjectPage ? '/#work' : '/'}
          >
            <MoveLeft className="size-3.5 shrink-0" />
            <span className="hidden sm:inline">{isProjectPage ? 'Back to work' : 'Back to portfolio'}</span>
            <span className="sm:hidden">{isProjectPage ? 'Work' : 'Home'}</span>
          </Link>
        ) : (
          <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                aria-current={activeSection === item.id ? 'location' : undefined}
                className={cn(
                  'inline-flex min-h-11 items-center whitespace-nowrap rounded-md px-2.5 text-sm font-medium transition-colors',
                  activeSection === item.id
                    ? 'bg-[color:var(--surface-muted)] text-[color:var(--text)]'
                    : 'text-[color:var(--text-muted)] hover:text-[color:var(--text)]',
                )}
                href={`#${item.id}`}
              >
                {item.label}
              </a>
            ))}
            <Link
              className="inline-flex min-h-11 items-center whitespace-nowrap rounded-md px-2.5 text-sm font-medium text-[color:var(--text-muted)] transition-colors hover:text-[color:var(--accent)]"
              to="/off-the-clock"
            >
              Off the clock
            </Link>
          </nav>
        )}

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            aria-label={mood === 'after-hours' ? 'Switch to Studio daylight mood' : 'Switch to After Hours evening mood'}
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[color:var(--border-strong)] bg-[color:var(--surface)] px-2.5 text-xs font-medium text-[color:var(--text-muted)] transition-colors hover:border-[color:var(--text)] hover:text-[color:var(--text)]"
            onClick={toggleMood}
            title={mood === 'after-hours' ? 'After Hours mood — switch to Studio' : 'Studio mood — switch to After Hours'}
            type="button"
          >
            {mood === 'after-hours' ? (
              <Sun className="size-4 shrink-0 text-[color:var(--accent)]" />
            ) : (
              <Moon className="size-4 shrink-0 text-[color:var(--accent)]" />
            )}
            <span className="hidden xl:inline">{mood === 'after-hours' ? 'After hours' : 'Studio'}</span>
          </button>

          <button
            aria-label="Open command menu (Cmd+K)"
            className="hidden min-h-11 items-center gap-2 whitespace-nowrap rounded-lg border border-[color:var(--border-strong)] bg-[color:var(--surface)] px-3 text-xs font-medium text-[color:var(--text-muted)] transition-colors hover:border-[color:var(--text)] hover:text-[color:var(--text)] md:inline-flex"
            onClick={openCommandPalette}
            type="button"
          >
            <Search className="size-3.5 shrink-0" />
            <kbd className="font-mono text-[11px] text-[color:var(--text-dim)]">⌘K</kbd>
          </button>

          <a
            className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[color:var(--border-strong)] bg-[color:var(--surface)] px-3 py-2 text-xs font-medium text-[color:var(--text)] transition-colors hover:border-[color:var(--text)] sm:px-3.5 sm:text-sm"
            download
            href={resumeUrl}
          >
            <Download className="size-3.5 shrink-0" />
            <span>Resume</span>
          </a>

          <a
            aria-label="Email Mohamed Abouelnasr"
            className={cn(
              'grid size-11 shrink-0 place-items-center rounded-lg bg-[color:var(--btn-primary-bg)] text-[color:var(--btn-primary-text)] transition-colors hover:bg-[color:var(--accent)]',
              !isSubPage && 'hidden sm:grid',
            )}
            href={`mailto:${portfolioData.contact.email}?subject=Senior%20Frontend%20Engineer%20Opportunity`}
          >
            <Mail className="size-4" />
          </a>

          {!isSubPage ? (
            <button
              ref={triggerRef}
              aria-controls="mobile-nav-drawer"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="grid size-11 shrink-0 place-items-center rounded-lg border border-[color:var(--border-strong)] bg-[color:var(--surface)] text-[color:var(--text)] transition-colors hover:border-[color:var(--text)] lg:hidden"
              onClick={() => setMenuOpen((open) => !open)}
              type="button"
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          ) : null}
        </div>
      </div>

      {!isSubPage && menuOpen ? (
        <div className="lg:hidden" id="mobile-nav-drawer">
          <div
            aria-hidden="true"
            className="motion-backdrop fixed inset-x-0 top-15 bottom-0 z-40 bg-[color:var(--text)]/30 backdrop-blur-[2px] sm:top-16"
            onClick={() => closeMenu(true)}
          />
          <div
            aria-label="Mobile navigation"
            aria-modal="true"
            className="motion-drawer safe-px fixed inset-x-0 top-15 z-50 max-h-[calc(100dvh-3.75rem)] overflow-y-auto border-b border-[color:var(--border-strong)] bg-[color:var(--bg)] py-4 shadow-lg sm:top-16 sm:max-h-[calc(100dvh-4rem)]"
            role="dialog"
          >
            <div className="mx-auto max-w-6xl">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold tracking-[0.14em] text-[color:var(--text-dim)] uppercase">
                  Navigate
                </span>
                <button
                  ref={closeRef}
                  aria-label="Close navigation menu"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-xs font-medium text-[color:var(--text-muted)] hover:bg-[color:var(--surface-muted)] hover:text-[color:var(--text)]"
                  onClick={() => closeMenu(true)}
                  type="button"
                >
                  <span>Close</span>
                  <X className="size-4" />
                </button>
              </div>

              <nav aria-label="Mobile section navigation" className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    aria-current={activeSection === item.id ? 'location' : undefined}
                    className={cn(
                      'flex min-h-12 items-center justify-between rounded-xl px-4 text-base font-medium transition-colors',
                      activeSection === item.id
                        ? 'bg-[color:var(--btn-primary-bg)] text-[color:var(--btn-primary-text)]'
                        : 'text-[color:var(--text)] hover:bg-[color:var(--surface-muted)]',
                    )}
                    href={`#${item.id}`}
                    onClick={() => closeMenu(false)}
                  >
                    <span>{item.label}</span>
                    {activeSection === item.id ? (
                      <span className="text-xs font-normal opacity-80">Current</span>
                    ) : null}
                  </a>
                ))}
                <Link
                  className="flex min-h-12 items-center justify-between rounded-xl px-4 text-base font-medium text-[color:var(--accent)] transition-colors hover:bg-[color:var(--accent-soft)]"
                  onClick={() => closeMenu(false)}
                  to="/off-the-clock"
                >
                  <span>Off the clock</span>
                  <span className="text-xs font-normal text-[color:var(--text-dim)]">Hobbies &amp; side craft</span>
                </Link>
              </nav>

              <div className="mt-4 grid grid-cols-1 gap-2 border-t border-[color:var(--border)] pt-4 min-[380px]:grid-cols-2">
                <button
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[color:var(--border-strong)] bg-[color:var(--surface)] px-4 text-sm font-medium text-[color:var(--text)] transition-colors hover:border-[color:var(--text)] min-[380px]:col-span-2"
                  onClick={() => {
                    closeMenu(false)
                    openCommandPalette()
                  }}
                  type="button"
                >
                  <Search className="size-4" />
                  <span>Quick command search</span>
                </button>
                <a
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[color:var(--btn-primary-bg)] px-4 text-sm font-medium text-[color:var(--btn-primary-text)] transition-colors hover:bg-[color:var(--accent)]"
                  href={`mailto:${portfolioData.contact.email}?subject=Senior%20Frontend%20Engineer%20Opportunity`}
                  onClick={() => closeMenu(false)}
                >
                  <Mail className="size-4" />
                  <span>Email me</span>
                </a>
                <a
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[color:var(--border-strong)] bg-[color:var(--surface)] px-4 text-sm font-medium text-[color:var(--text)] transition-colors hover:border-[color:var(--text)]"
                  download
                  href={resumeUrl}
                  onClick={() => closeMenu(false)}
                >
                  <Download className="size-4" />
                  <span>Download resume</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  )
}
