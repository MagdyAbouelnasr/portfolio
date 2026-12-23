import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  Award,
  Briefcase,
  Check,
  Compass,
  Copy,
  Download,
  FileText,
  Github,
  Linkedin,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { usePortfolioUI } from '@/context/PortfolioUIContext'
import { navigationItems, portfolioData } from '@/data/portfolio'
import { cn } from '@/utils/cn'

type CommandPaletteProps = {
  open: boolean
  onClose: () => void
  onOpenRecruiterBrief: () => void
}

type CommandItem = {
  id: string
  group: 'Quick actions' | 'Case studies' | 'Navigate'
  label: string
  hint: string
  keywords: string
  icon: 'brief' | 'copy' | 'download' | 'recommend' | 'github' | 'linkedin' | 'project' | 'nav' | 'offclock'
  run: () => void
}

function renderIcon(icon: CommandItem['icon'], copied: boolean) {
  if (icon === 'copy') {
    return copied ? <Check className="size-4 text-[color:var(--accent)]" /> : <Copy className="size-4" />
  }
  switch (icon) {
    case 'brief':
      return <Sparkles className="size-4 text-[color:var(--accent)]" />
    case 'download':
      return <Download className="size-4" />
    case 'recommend':
      return <Award className="size-4" />
    case 'github':
      return <Github className="size-4" />
    case 'linkedin':
      return <Linkedin className="size-4" />
    case 'project':
      return <FileText className="size-4" />
    case 'offclock':
      return <Compass className="size-4" />
    default:
      return <Briefcase className="size-4" />
  }
}

export function CommandPalette({ open, onClose, onOpenRecruiterBrief }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const location = useLocation()
  const { mood, toggleMood } = usePortfolioUI()

  const goToSection = (id: string) => {
    onClose()
    if (location.pathname !== '/') {
      navigate(`/#${id}`)
      return
    }
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const commands = useMemo<CommandItem[]>(() => {
    const quick: CommandItem[] = [
      {
        id: 'action-recruiter-brief',
        group: 'Quick actions',
        label: 'Open 10-second Recruiter Brief',
        hint: 'Summary & proof',
        keywords: 'recruiter summary quick view pitch stats hiring',
        icon: 'brief',
        run: () => {
          onClose()
          onOpenRecruiterBrief()
        },
      },
      {
        id: 'action-toggle-mood',
        group: 'Quick actions',
        label: mood === 'after-hours' ? 'Switch mood to Studio (Daylight)' : 'Switch mood to After Hours (Acoustic Evening)',
        hint: mood === 'after-hours' ? 'Light studio' : 'Evening mode',
        keywords: 'theme dark light mood studio after hours evening guitar',
        icon: 'brief',
        run: () => {
          toggleMood()
          onClose()
        },
      },
      {
        id: 'action-copy-email',
        group: 'Quick actions',
        label: copiedEmail ? 'Email copied to clipboard' : `Copy email (${portfolioData.contact.email})`,
        hint: 'Clipboard',
        keywords: 'copy email contact mail address',
        icon: 'copy',
        run: () => {
          navigator.clipboard?.writeText(portfolioData.contact.email).catch(() => {})
          setCopiedEmail(true)
          window.setTimeout(() => {
            setCopiedEmail(false)
            onClose()
          }, 700)
        },
      },
      {
        id: 'action-resume',
        group: 'Quick actions',
        label: 'Download 1-page ATS Resume (PDF)',
        hint: 'PDF',
        keywords: 'resume cv pdf download',
        icon: 'download',
        run: () => {
          const link = document.createElement('a')
          link.href = portfolioData.resume.downloadHref
          link.download = 'mohamed-abouelnasr-resume.pdf'
          link.click()
          onClose()
        },
      },
      {
        id: 'action-recommend',
        group: 'Quick actions',
        label: 'Leave a recommendation on LinkedIn',
        hint: 'LinkedIn',
        keywords: 'recommendation linkedin endorse review',
        icon: 'recommend',
        run: () => {
          window.open(portfolioData.contact.recommendationUrl, '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
      {
        id: 'action-github',
        group: 'Quick actions',
        label: 'Open GitHub profile',
        hint: 'MagdyAbouelnasr',
        keywords: 'github code repos open source',
        icon: 'github',
        run: () => {
          window.open(portfolioData.contact.github, '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
      {
        id: 'action-linkedin',
        group: 'Quick actions',
        label: 'Open LinkedIn profile',
        hint: 'mohamed-abouelnasr',
        keywords: 'linkedin profile network',
        icon: 'linkedin',
        run: () => {
          window.open(portfolioData.contact.linkedin, '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
    ]

    const projects: CommandItem[] = portfolioData.projects.map((p) => ({
      id: `project-${p.slug}`,
      group: 'Case studies',
      label: p.name,
      hint: p.proofNote,
      keywords: `${p.name} ${p.stack.join(' ')} ${p.role} ${p.status}`.toLowerCase(),
      icon: 'project',
      run: () => {
        onClose()
        navigate(`/projects/${p.slug}`)
      },
    }))

    const nav: CommandItem[] = [
      ...navigationItems.map((item) => ({
        id: `nav-${item.id}`,
        group: 'Navigate' as const,
        label: `Go to ${item.label}`,
        hint: `#${item.id}`,
        keywords: `${item.label} section jump`,
        icon: 'nav' as const,
        run: () => goToSection(item.id),
      })),
      {
        id: 'nav-off-the-clock',
        group: 'Navigate',
        label: 'Off the clock (Music, AI & Side Craft)',
        hint: '/off-the-clock',
        keywords: 'hobbies music guitar video editing ai personal off the clock',
        icon: 'offclock',
        run: () => {
          onClose()
          navigate('/off-the-clock')
        },
      },
    ]

    return [...quick, ...projects, ...nav]
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [copiedEmail, location.pathname, navigate, onClose, onOpenRecruiterBrief])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) {
      return commands
    }
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.includes(q),
    )
  }, [commands, query])

  useEffect(() => {
    setActiveIndex(0)
  }, [query, open])

  useEffect(() => {
    if (!open) {
      setQuery('')
      setCopiedEmail(false)
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    requestAnimationFrame(() => inputRef.current?.focus())

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      } else if (event.key === 'ArrowDown') {
        event.preventDefault()
        setActiveIndex((idx) => (filtered.length ? (idx + 1) % filtered.length : 0))
      } else if (event.key === 'ArrowUp') {
        event.preventDefault()
        setActiveIndex((idx) => (filtered.length ? (idx - 1 + filtered.length) % filtered.length : 0))
      } else if (event.key === 'Enter' && filtered[activeIndex]) {
        event.preventDefault()
        filtered[activeIndex].run()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeIndex, filtered, onClose, open])

  if (!open) {
    return null
  }

  const groups: Array<CommandItem['group']> = ['Quick actions', 'Case studies', 'Navigate']

  return (
    <div
      aria-label="Command menu"
      aria-modal="true"
      className="fixed inset-0 z-[70] flex items-start justify-center p-3 pt-[max(3.5rem,10vh)] sm:p-6 sm:pt-[12vh]"
      role="dialog"
    >
      <div
        aria-hidden="true"
        className="motion-backdrop fixed inset-0 bg-[color:var(--text)]/35 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="motion-drawer relative z-10 flex max-h-[min(560px,78dvh)] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[color:var(--border-strong)] bg-[color:var(--surface)] shadow-2xl">
        <div className="flex items-center gap-2.5 border-b border-[color:var(--border)] px-3.5 py-2.5 sm:px-4">
          <Search aria-hidden="true" className="size-4 shrink-0 text-[color:var(--text-dim)]" />
          <input
            ref={inputRef}
            aria-label="Search commands, projects, and actions"
            className="min-h-11 w-full bg-transparent text-base text-[color:var(--text)] placeholder:text-[color:var(--text-dim)] focus:outline-none sm:text-sm"
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a project, copy email, open recruiter brief…"
            type="search"
            value={query}
          />
          <button
            aria-label="Close command menu"
            className="grid size-11 shrink-0 place-items-center rounded-lg text-[color:var(--text-muted)] transition-colors hover:bg-[color:var(--surface-muted)] hover:text-[color:var(--text)]"
            onClick={onClose}
            type="button"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-2" role="listbox">
          {filtered.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-[color:var(--text-muted)]">
              No matching commands for “{query}”. Try “resume”, “Tagdeer”, or “recruiter”.
            </div>
          ) : (
            groups.map((group) => {
              const items = filtered.filter((item) => item.group === group)
              if (!items.length) {
                return null
              }
              return (
                <div className="mb-2 last:mb-0" key={group}>
                  <p className="px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[color:var(--text-dim)] uppercase">
                    {group}
                  </p>
                  <div className="space-y-0.5">
                    {items.map((item) => {
                      const flatIndex = filtered.findIndex((f) => f.id === item.id)
                      const isActive = flatIndex === activeIndex
                      return (
                        <button
                          aria-selected={isActive}
                          className={cn(
                            'flex min-h-11 w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm transition-colors',
                            isActive
                              ? 'bg-[color:var(--surface-muted)] text-[color:var(--text)]'
                              : 'text-[color:var(--text)] hover:bg-[color:var(--bg)]',
                          )}
                          key={item.id}
                          onClick={item.run}
                          onMouseEnter={() => setActiveIndex(flatIndex)}
                          role="option"
                          type="button"
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <span className="grid size-7 shrink-0 place-items-center rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--text-muted)]">
                              {renderIcon(item.icon, copiedEmail)}
                            </span>
                            <span className="truncate font-medium">{item.label}</span>
                          </span>
                          <span className="flex shrink-0 items-center gap-1.5 text-xs text-[color:var(--text-dim)]">
                            <span className="hidden sm:inline">{item.hint}</span>
                            {isActive ? <ArrowRight className="size-3.5 text-[color:var(--accent)]" /> : null}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )
            })
          )}
        </div>

        <div className="hidden items-center justify-between border-t border-[color:var(--border)] bg-[color:var(--bg)] px-4 py-2 text-[11px] text-[color:var(--text-dim)] sm:flex">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="rounded border border-[color:var(--border-strong)] bg-[color:var(--surface)] px-1.5 py-0.5 font-mono text-[10px]">
                ↑↓
              </kbd>{' '}
              navigate
            </span>
            <span>
              <kbd className="rounded border border-[color:var(--border-strong)] bg-[color:var(--surface)] px-1.5 py-0.5 font-mono text-[10px]">
                ↵
              </kbd>{' '}
              run
            </span>
            <span>
              <kbd className="rounded border border-[color:var(--border-strong)] bg-[color:var(--surface)] px-1.5 py-0.5 font-mono text-[10px]">
                Esc
              </kbd>{' '}
              close
            </span>
          </div>
          <span>Mohamed Abouelnasr · Quick Navigation</span>
        </div>
      </div>
    </div>
  )
}
