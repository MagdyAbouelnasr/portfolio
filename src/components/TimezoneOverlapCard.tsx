import { useEffect, useMemo, useState } from 'react'
import { Clock } from 'lucide-react'
import { cn } from '@/utils/cn'
import {
  getHourMinuteInZone,
  getLiveCairoStatus,
  getOffsetMinutes,
  MY_END_HOUR,
  MY_START_HOUR,
  MY_TZ,
} from '@/utils/timezone'

type ZonePreset = {
  id: string
  label: string
  shortLabel: string
  timeZone: string
}

export function TimezoneOverlapCard({ compact = false }: { compact?: boolean }) {
  const [now, setNow] = useState(() => new Date())
  const visitorTz = useMemo(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
    } catch {
      return 'UTC'
    }
  }, [])

  const presets = useMemo<ZonePreset[]>(
    () => [
      { id: 'local', label: 'Your time', shortLabel: 'Yours', timeZone: visitorTz },
      { id: 'gulf', label: 'Gulf (KSA/UAE)', shortLabel: 'Gulf', timeZone: 'Asia/Riyadh' },
      { id: 'eu', label: 'Europe (CET)', shortLabel: 'Europe', timeZone: 'Europe/Berlin' },
      { id: 'us', label: 'US East (ET)', shortLabel: 'US East', timeZone: 'America/New_York' },
    ],
    [visitorTz],
  )

  const [selectedId, setSelectedId] = useState<string>('local')

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30_000)
    return () => window.clearInterval(timer)
  }, [])

  const activePreset = presets.find((p) => p.id === selectedId) ?? presets[0]
  const cairo = getLiveCairoStatus(now)
  const target = getHourMinuteInZone(now, activePreset.timeZone)

  const diffHours =
    (getOffsetMinutes(now, activePreset.timeZone) - getOffsetMinutes(now, MY_TZ)) / 60

  const diffLabel =
    Math.abs(diffHours) < 0.1
      ? 'Same time zone'
      : diffHours > 0
        ? `${Number.isInteger(diffHours) ? diffHours : diffHours.toFixed(1)}h ahead of Alexandria`
        : `${Number.isInteger(Math.abs(diffHours)) ? Math.abs(diffHours) : Math.abs(diffHours).toFixed(1)}h behind Alexandria`

  // Compute overlap hours between my flexible window (09:00–20:00 Cairo) and target workday (09:00–18:00 target)
  const overlapSlots = useMemo(() => {
    const slots: Array<{ cairoHour: number; myActive: boolean; targetActive: boolean; overlap: boolean }> = []
    for (let h = 0; h < 24; h++) {
      const targetH = ((h + Math.round(diffHours)) % 24 + 24) % 24
      const myActive = h >= MY_START_HOUR && h < MY_END_HOUR
      const targetActive = targetH >= 9 && targetH < 18
      slots.push({
        cairoHour: h,
        myActive,
        targetActive,
        overlap: myActive && targetActive,
      })
    }
    return slots
  }, [diffHours])

  const overlapCount = overlapSlots.filter((s) => s.overlap).length

  return (
    <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--bg)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[color:var(--accent)] uppercase">
          <Clock className="size-3.5 shrink-0" />
          <span>Live timezone overlap</span>
        </p>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[color:var(--surface)] px-2.5 py-0.5 text-[11px] font-medium tabular-nums text-[color:var(--text-muted)] ring-1 ring-[color:var(--border)]">
          <span
            className={cn(
              'size-1.5 rounded-full',
              cairo.isOnline ? 'bg-[color:var(--accent)]' : 'bg-[color:var(--text-dim)]',
            )}
          />
          <span>{cairo.formatted} Cairo · {cairo.statusLabel}</span>
        </span>
      </div>

      {!compact ? (
        <div
          aria-label="Compare timezone overlap"
          className="mt-3 flex flex-wrap gap-1.5"
          role="tablist"
        >
          {presets.map((preset) => {
            const active = preset.id === activePreset.id
            return (
              <button
                aria-selected={active}
                className={cn(
                  'inline-flex min-h-11 items-center rounded-lg px-3 text-xs font-medium transition-colors',
                  active
                    ? 'bg-[color:var(--text)] text-white'
                    : 'border border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--text-muted)] hover:border-[color:var(--border-strong)] hover:text-[color:var(--text)]',
                )}
                key={preset.id}
                onClick={() => setSelectedId(preset.id)}
                role="tab"
                type="button"
              >
                <span className="hidden sm:inline">{preset.label}</span>
                <span className="sm:hidden">{preset.shortLabel}</span>
              </button>
            )
          })}
        </div>
      ) : null}

      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-sm">
        <span className="font-semibold tabular-nums text-[color:var(--text)]">
          {overlapCount}h daily overlap
        </span>
        <span className="text-xs tabular-nums text-[color:var(--text-muted)]">
          {target.formatted} ({activePreset.shortLabel}) · {diffLabel}
        </span>
      </div>

      <div
        aria-label={`24-hour schedule showing ${overlapCount} overlapping working hours`}
        className="mt-2.5 grid grid-cols-[repeat(24,minmax(0,1fr))] gap-0.5"
        role="img"
      >
        {overlapSlots.map((slot) => (
          <span
            className={cn(
              'h-2.5 rounded-[2px] transition-colors',
              slot.overlap
                ? 'bg-[color:var(--accent)]'
                : slot.myActive
                  ? 'bg-[color:var(--border-strong)]'
                  : 'bg-[color:var(--surface-muted)]',
              slot.cairoHour === cairo.hour && 'ring-1 ring-[color:var(--text)]',
            )}
            key={slot.cairoHour}
            title={`${String(slot.cairoHour).padStart(2, '0')}:00 Cairo${slot.overlap ? ' (Overlap)' : ''}`}
          />
        ))}
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[color:var(--text-dim)]">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2 rounded-[2px] bg-[color:var(--accent)]" />
          Shared sync window
        </span>
        <span className="tabular-nums">00:00 – 24:00 (Alexandria UTC+2)</span>
      </div>
    </div>
  )
}
