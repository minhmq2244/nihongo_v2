import { describe, expect, it } from 'vitest'
import { computeSrsBox, getDueItemIds, getSrsNextDue, isItemDue, SRS_INTERVAL_DAYS } from './srs'

const DAY = 86_400_000

describe('srs — Spaced Repetition interval calculation', () => {
  it('computes mastery box bounded 0..4 with penalty for errors', () => {
    expect(computeSrsBox({ ok: 1, bad: 0 })).toBe(1)
    expect(computeSrsBox({ ok: 0, bad: 2 })).toBe(0)
    expect(computeSrsBox({ ok: 10, bad: 0 })).toBe(SRS_INTERVAL_DAYS.length - 1)
    expect(computeSrsBox({ ok: 5, bad: 2 })).toBe(1)
  })

  it('marks weak items (bad > ok) as immediately due', () => {
    const now = 1_700_000_000_000
    expect(isItemDue({ ok: 1, bad: 2, last: now - 1000 }, now)).toBe(true)
  })

  it('calculates future due dates based on mastery box and filters aggregate keys', () => {
    const now = 1_700_000_000_000
    const twoDaysAgo = now - 2 * DAY
    // box 1 -> 3 days interval -> not due yet after 2 days
    const statNotDue = { ok: 1, bad: 0, last: twoDaysAgo }
    expect(getSrsNextDue(statNotDue)).toBe(twoDaysAgo + 3 * DAY)
    expect(isItemDue(statNotDue, now)).toBe(false)

    // 4 days ago -> due!
    const dueIds = getDueItemIds(
      {
        'b01:v1': { ok: 1, bad: 0, last: now - 4 * DAY },
        'b01:v2': statNotDue,
        'b01:card': { ok: 0, bad: 3, last: now - 5 * DAY },
      },
      now,
    )
    expect(dueIds).toEqual(['b01:v1'])
  })
})
