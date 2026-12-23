export const MY_TZ = 'Africa/Cairo'
export const MY_START_HOUR = 9
export const MY_END_HOUR = 20

export function getHourMinuteInZone(
  date: Date,
  timeZone: string,
): { hour: number; minute: number; formatted: string } {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(date)
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 12)
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0)
    const formatted = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(date)
    return { hour, minute, formatted }
  } catch {
    return { hour: 12, minute: 0, formatted: '12:00 PM' }
  }
}

export function getOffsetMinutes(date: Date, timeZone: string): number {
  try {
    const utcStr = date.toLocaleString('en-US', { timeZone: 'UTC' })
    const tzStr = date.toLocaleString('en-US', { timeZone })
    return Math.round((new Date(tzStr).getTime() - new Date(utcStr).getTime()) / 60000)
  } catch {
    return 0
  }
}

export function getLiveCairoStatus(now: Date) {
  const cairo = getHourMinuteInZone(now, MY_TZ)
  const isOnline = cairo.hour >= MY_START_HOUR && cairo.hour < MY_END_HOUR
  return {
    formatted: cairo.formatted,
    hour: cairo.hour,
    isOnline,
    statusLabel: isOnline ? 'In working hours' : 'Replies next morning',
  }
}
