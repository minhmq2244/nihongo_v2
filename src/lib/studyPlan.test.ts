import { describe, expect, it } from 'vitest'
import { DAILY_BLOCKS, STUDY_PLAN, getWeekPlan } from './studyPlan'

describe('accelerated N4 study plan', () => {
  it('contains eight weeks with seven study days each', () => {
    expect(STUDY_PLAN).toHaveLength(8)
    expect(STUDY_PLAN.every((week) => week.days.length === 7)).toBe(true)
  })

  it('keeps the requested progression from review to school and konbini', () => {
    expect(getWeekPlan(1).focus).toContain('Bài 1–11')
    expect(getWeekPlan(3).focus).toContain('Trường học')
    expect(getWeekPlan(4).focus).toContain('Konbini')
    expect(getWeekPlan(8).focus).toContain('N4')
  })

  it('uses a realistic six-block day between 8 and 22', () => {
    expect(DAILY_BLOCKS).toHaveLength(6)
    expect(DAILY_BLOCKS[0]?.time).toBe('08:00–09:15')
    expect(DAILY_BLOCKS.at(-1)?.time).toBe('20:30–22:00')
    expect(DAILY_BLOCKS.some((block) => block.detail.includes('nghe lại'))).toBe(true)
  })
})
