import { useState } from 'react'
import { cn } from '@/utils/cn'

type PortalBenchmark = {
  id: string
  label: string
  upgradePath: string
  beforeLabel: string
  afterLabel: string
  reductionPct: number
  afterRatio: number
  highlights: Array<{ label: string; value: string }>
}

const PORTAL_BENCHMARKS: PortalBenchmark[] = [
  {
    id: 'admin',
    label: 'Admin Portal',
    upgradePath: 'Angular 14 → 22 · Standalone, Signals & Zoneless',
    beforeLabel: '1.91 MB',
    afterLabel: '265 KB',
    reductionPct: 86,
    afterRatio: 0.14,
    highlights: [
      { label: 'Vitest unit tests', value: '724 passing' },
      { label: 'Playwright & WCAG AA', value: '142 E2E · 34/34 axe' },
      { label: 'Strict TypeScript', value: 'any 1,267 → 131' },
    ],
  },
  {
    id: 'users',
    label: 'Users Portal',
    upgradePath: 'Angular 21 → 22 · TS 6, Zoneless & Live i18n',
    beforeLabel: '1.01 MB',
    afterLabel: '210 KB',
    reductionPct: 79,
    afterRatio: 0.21,
    highlights: [
      { label: 'Vitest unit tests', value: '702+ passing (69.9%)' },
      { label: 'Playwright checks', value: '108 automated checks' },
      { label: 'Bilingual keys', value: '2,169 live AR/EN keys' },
    ],
  },
  {
    id: 'incubator',
    label: 'Incubator',
    upgradePath: 'Angular 14 → 21 · Full Standalone Modernization',
    beforeLabel: '711 KB',
    afterLabel: '401 KB',
    reductionPct: 44,
    afterRatio: 0.56,
    highlights: [
      { label: 'Upgrade span', value: '7 major versions' },
      { label: 'Architecture', value: 'Full Standalone' },
      { label: 'Scope', value: 'Security + bug fixes' },
    ],
  },
]

export function ModernizationProofWidget() {
  const [selectedId, setSelectedId] = useState<string>('admin')
  const portal = PORTAL_BENCHMARKS.find((item) => item.id === selectedId) ?? PORTAL_BENCHMARKS[0]

  return (
    <div className="min-w-0 rounded-xl border border-[color:var(--border)] bg-[color:var(--bg)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold tracking-[0.14em] text-[color:var(--accent)] uppercase">
          Verified bundle &amp; quality proof
        </p>
        <span className="rounded-md bg-[color:var(--accent-soft)] px-2 py-0.5 text-xs font-semibold tabular-nums text-[color:var(--accent)]">
          -{portal.reductionPct}% initial bundle
        </span>
      </div>

      <div
        aria-label="Select upgraded portal metrics"
        className="mt-3 flex flex-wrap gap-1.5"
        role="tablist"
      >
        {PORTAL_BENCHMARKS.map((item) => {
          const active = item.id === portal.id
          return (
            <button
              aria-selected={active}
              className={cn(
                'inline-flex min-h-11 items-center rounded-lg px-3 text-xs font-medium transition-colors',
                active
                  ? 'bg-[color:var(--btn-primary-bg)] text-[color:var(--btn-primary-text)]'
                  : 'border border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--text-muted)] hover:border-[color:var(--border-strong)] hover:text-[color:var(--text)]',
              )}
              key={item.id}
              onClick={() => setSelectedId(item.id)}
              role="tab"
              type="button"
            >
              {item.label}
            </button>
          )
        })}
      </div>

      <p className="mt-3 text-xs font-medium text-[color:var(--text-muted)]">{portal.upgradePath}</p>

      <div className="mt-3 space-y-2.5">
        <div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-[color:var(--text-dim)]">Before upgrade</span>
            <span className="font-mono font-semibold tabular-nums text-[color:var(--text-muted)]">
              {portal.beforeLabel}
            </span>
          </div>
          <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[color:var(--surface-muted)]">
            <div className="h-full w-full rounded-full bg-[color:var(--border-strong)]" />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[color:var(--text)]">After modernization</span>
            <span className="font-mono font-semibold tabular-nums text-[color:var(--accent)]">
              {portal.afterLabel}
            </span>
          </div>
          <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[color:var(--surface-muted)]">
            <div
              className="h-full origin-left rounded-full bg-[color:var(--accent)] transition-transform duration-300 ease-out"
              style={{ transform: `scaleX(${portal.afterRatio})` }}
            />
          </div>
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-1 gap-2 border-t border-[color:var(--border)] pt-3.5 sm:grid-cols-3">
        {portal.highlights.map((h) => (
          <div className="min-w-0" key={h.label}>
            <dt className="text-[11px] text-[color:var(--text-dim)]">{h.label}</dt>
            <dd className="mt-0.5 text-xs font-semibold tabular-nums text-[color:var(--text)]">
              {h.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
