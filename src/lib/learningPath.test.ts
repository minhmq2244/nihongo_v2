import { describe, expect, it } from 'vitest'
import { currentStage, LEARNING_STAGES, stageProgress } from './learningPath'

const empty = { sets: {}, visited: {} }

describe('learning path', () => {
  it('starts with selective review and then the N5 bridge', () => {
    expect(LEARNING_STAGES[0]?.id).toBe('review-1-3')
    expect(LEARNING_STAGES.find((stage) => stage.id === 'bridge-12-15')?.primaryUnit).toBe('b12')
  })

  it('prioritizes school before konbini', () => {
    expect(LEARNING_STAGES.findIndex((stage) => stage.id === 'school-cd01')).toBeLessThan(LEARNING_STAGES.findIndex((stage) => stage.id === 'konbini-cd02'))
  })

  it('uses existing progress to select the next incomplete stage', () => {
    expect(currentStage(empty).id).toBe('review-1-3')
    const progressed = { sets: Object.fromEntries(['b01', 'b02', 'b03'].map((id) => [`${id}:ly-thuyet:seen`, { last: { correct: 1, total: 1, at: 1 }, best: 1 }])), visited: {} }
    expect(stageProgress(LEARNING_STAGES[0]!, progressed)).toBe(1)
    expect(currentStage(progressed).id).toBe('review-4-7')
  })
})
