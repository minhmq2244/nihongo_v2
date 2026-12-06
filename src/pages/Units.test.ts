import { describe, expect, it } from 'vitest'
import { visibleLearningUnits } from './Units'

describe('learning path visibility', () => {
  it('keeps only the redesigned Bài 1 visible', () => {
    const units = visibleLearningUnits([
      { id: 'b01', num: 1 },
      { id: 'b02', num: 2 },
      { id: 'b11', num: 11 },
      { id: 'cd01', num: 1 },
    ])

    expect(units.map((unit) => unit.id)).toEqual(['b01'])
  })
})
