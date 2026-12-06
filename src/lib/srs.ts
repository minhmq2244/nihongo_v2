// Simple, deterministic Spaced Repetition System (SRS) over existing ItemStat records.
import type { ItemStat } from '../store/progress'

export const SRS_INTERVAL_DAYS = [1, 3, 7, 14, 30] as const
const MS_PER_DAY = 86_400_000

/** Non-replayable aggregate progress keys that should not enter the individual SRS queue. */
export const NON_SRS_KEY_RE = /:(card|learn|mc|rmc|hv|test)$/

/** Compute current mastery box (0..4) from ok/bad counts. */
export function computeSrsBox(stat: Pick<ItemStat, 'ok' | 'bad'>): number {
  const net = stat.ok - stat.bad * 2
  return Math.max(0, Math.min(SRS_INTERVAL_DAYS.length - 1, net))
}

/** Timestamp (ms) when an item becomes due for review again. */
export function getSrsNextDue(stat: ItemStat): number {
  if (!stat.last) return 0
  if (stat.bad > stat.ok) return stat.last
  const box = computeSrsBox(stat)
  return stat.last + SRS_INTERVAL_DAYS[box]! * MS_PER_DAY
}

/** True if item has been reviewed at least once and is now due for SRS review. */
export function isItemDue(stat: ItemStat, now = Date.now()): boolean {
  if (stat.ok + stat.bad === 0) return false
  if (stat.bad > stat.ok) return true
  return now >= getSrsNextDue(stat)
}

/** Return sorted item IDs currently due for SRS review (most overdue or weakest first). */
export function getDueItemIds(items: Record<string, ItemStat>, now = Date.now()): string[] {
  return Object.entries(items)
    .filter(([id, stat]) => !NON_SRS_KEY_RE.test(id) && isItemDue(stat, now))
    .sort(([, a], [, b]) => {
      const aWeak = a.bad - a.ok
      const bWeak = b.bad - b.ok
      if (aWeak !== bWeak) return bWeak - aWeak
      return getSrsNextDue(a) - getSrsNextDue(b)
    })
    .map(([id]) => id)
}
