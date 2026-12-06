import { describe, expect, it } from 'vitest'
import { CURRICULUM_TOPICS, topicOfUnit, topicUnits } from './curriculum'

describe('curriculum topics', () => {
  it('covers the 24-topic learning path without duplicate unit ids', () => {
    expect(CURRICULUM_TOPICS).toHaveLength(24)
    expect(new Set(CURRICULUM_TOPICS.map((topic) => topic.unitId)).size).toBe(24)
  })

  it('keeps school and konbini as the first priority contexts', () => {
    expect(topicOfUnit('cd01')?.topic).toBe('Trường học và thầy cô')
    expect(topicOfUnit('cd02')?.topic).toBe('Konbini và dịch vụ')
    expect(CURRICULUM_TOPICS.findIndex((topic) => topic.unitId === 'cd01')).toBeLessThan(CURRICULUM_TOPICS.findIndex((topic) => topic.unitId === 'cd02'))
  })

  it('only returns topics whose unit exists in the supplied index', () => {
    expect(topicUnits([{ id: 'b01' }, { id: 'cd01' }])).toHaveLength(2)
  })
})
