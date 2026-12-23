import { useEffect, useRef } from 'react'
import { Award, CheckCircle2, Download, Mail, Sparkles, X } from 'lucide-react'
import { ButtonAnchor } from '@/components/Button'
import { CopyEmailButton } from '@/components/CopyEmailButton'
import { TimezoneOverlapCard } from '@/components/TimezoneOverlapCard'
import { portfolioData } from '@/data/portfolio'

type RecruiterBriefDrawerProps = {
  open: boolean
  onClose: () => void
}

const verifiedStackSnapshot = [
  'Angular v14–v22',
  'Standalone & Signals',
  'Zoneless / OnPush',
  'TypeScript (Strict / TS 6)',
  'NgRx & RxJS',
  'Vitest & Playwright',
  'WCAG AA (axe)',
  'Arabic/English RTL/LTR',
  'OpenAPI / REST',
  'OpenTelemetry / SigNoz',
]

export function RecruiterBriefDrawer({ open, onClose }: RecruiterBriefDrawerProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) {
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    requestAnimationFrame(() => closeRef.current?.focus())

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose, open])

  if (!open) {
    return null
  }

  return (
    <div
      aria-label="Recruiter 10-second brief"
      aria-modal="true"
      className="fixed inset-0 z-[70] flex justify-end"
      role="dialog"
    >
      <div
        aria-hidden="true"
        className="motion-backdrop fixed inset-0 bg-[color:var(--text)]/35 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <aside className="motion-sheet relative z-10 flex h-dvh w-full max-w-lg flex-col border-l border-[color:var(--border-strong)] bg-[color:var(--surface)] shadow-2xl">
        <div className="safe-pt flex items-center justify-between gap-3 border-b border-[color:var(--border)] px-5 py-3.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <Sparkles aria-hidden="true" className="size-4 shrink-0 text-[color:var(--accent)]" />
            <span className="truncate text-sm font-semibold text-[color:var(--text)]">
              Recruiter 10-Second Brief
            </span>
          </div>
          <button
            ref={closeRef}
            aria-label="Close recruiter brief"
            className="grid size-11 shrink-0 place-items-center rounded-lg text-[color:var(--text-muted)] transition-colors hover:bg-[color:var(--surface-muted)] hover:text-[color:var(--text)]"
            onClick={onClose}
            type="button"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
          <div className="flex items-center gap-3.5">
            <img
              alt="Mohamed Abouelnasr"
              className="size-14 shrink-0 rounded-2xl border border-[color:var(--border)] object-cover object-top"
              height={56}
              src={portfolioData.hero.portraitImage}
              width={56}
            />
            <div className="min-w-0">
              <p className="text-base font-bold text-[color:var(--text)]">{portfolioData.hero.name}</p>
              <p className="text-xs font-medium text-[color:var(--accent)]">
                Senior Frontend Engineer · Angular (v14–v22), Signals &amp; NgRx
              </p>
              <p className="mt-0.5 text-xs text-[color:var(--text-dim)]">
                Remote (Gulf, EU &amp; US overlap) or relocation · Immediate/short notice discussion
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-3">
            {portfolioData.hero.signals.map((signal) => (
              <div
                className="rounded-xl border border-[color:var(--border)] bg-[color:var(--bg)] p-3.5"
                key={signal.label}
              >
                <dt className="text-[11px] font-medium text-[color:var(--text-dim)]">{signal.label}</dt>
                <dd className="mt-1 text-base font-bold tabular-nums text-[color:var(--text)]">
                  {signal.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--bg)] p-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[color:var(--accent)] uppercase">
              Headline proof (git-verified)
            </p>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-[color:var(--text)]">
              <li className="flex gap-2">
                <CheckCircle2 className="mt-1 size-4 shrink-0 text-[color:var(--accent)]" />
                <span>Solo FE developer on Tagdeer (~150,000 daily users) &amp; Tahkeem (5+ NgRx arbitration modules).</span>
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="mt-1 size-4 shrink-0 text-[color:var(--accent)]" />
                <span>Executed 24 major Angular upgrades (v14→v22, Standalone, Signals, Zoneless) cutting initial bundles up to 86%.</span>
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="mt-1 size-4 shrink-0 text-[color:var(--accent)]" />
                <span>Shipped 724 &amp; 702+ Vitest tests, 142 &amp; 108 Playwright checks, 34/34 WCAG AA axe checks, and public npm library ngx-hyperpay.</span>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[color:var(--text-dim)] uppercase">
              Verified production stack
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {verifiedStackSnapshot.map((item) => (
                <span
                  className="rounded-md bg-[color:var(--surface-muted)] px-2.5 py-1 text-xs font-medium text-[color:var(--text)]"
                  key={item}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <TimezoneOverlapCard compact />
        </div>

        <div className="safe-pb border-t border-[color:var(--border)] bg-[color:var(--bg)] px-5 pt-4 sm:px-6">
          <div className="grid grid-cols-1 gap-2 min-[380px]:grid-cols-2">
            <ButtonAnchor
              download
              href={portfolioData.resume.downloadHref}
              icon="download"
              variant="primary"
            >
              ATS Resume (PDF)
            </ButtonAnchor>
            <CopyEmailButton email={portfolioData.contact.email} />
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
            <a
              className="inline-flex min-h-11 items-center gap-1.5 text-[color:var(--text-muted)] hover:text-[color:var(--text)]"
              href={`mailto:${portfolioData.contact.email}?subject=Senior%20Frontend%20Engineer%20Opportunity`}
            >
              <Mail className="size-3.5" />
              <span>Direct email</span>
            </a>
            <a
              className="inline-flex min-h-11 items-center gap-1.5 text-[color:var(--accent)] hover:text-[color:var(--accent-hover)]"
              href={portfolioData.contact.recommendationUrl}
              rel="noreferrer"
              target="_blank"
            >
              <Award className="size-3.5" />
              <span>LinkedIn recommendations</span>
            </a>
            <a
              className="inline-flex min-h-11 items-center gap-1.5 text-[color:var(--text-muted)] hover:text-[color:var(--text)]"
              download
              href={portfolioData.resume.downloadHref}
            >
              <Download className="size-3.5" />
              <span>1-page PDF</span>
            </a>
          </div>
        </div>
      </aside>
    </div>
  )
}
