import { describe, expect, it } from 'vitest'
import {
  B01_LESSON_SECTIONS,
  b01LessonPath,
  b01ProgressKey,
  lessonPath,
  lessonProgressKey,
  lessonSectionProgress,
  lessonSections,
  type LessonSectionId,
} from './learningLesson'

describe('guided lesson manifest', () => {
  it('keeps the redesigned Bài 1 sections in communication-first order', () => {
    expect(B01_LESSON_SECTIONS.map((section) => section.id)).toEqual([
      'overview',
      'communication-map',
      'foundation-questions',
      'vocab',
      'kanji',
      'grammar',
      'plain-form',
      'dialogues',
      'shadowing',
      'reading',
      'review',
    ])
    expect(B01_LESSON_SECTIONS.every((section) => section.href.startsWith('/learning-path/b01/'))).toBe(true)
  })

  it('creates stable, namespaced paths and progress keys', () => {
    expect(b01LessonPath()).toBe('/learning-path/b01/overview')
    expect(b01LessonPath('shadowing')).toBe('/learning-path/b01/shadowing')
    expect(b01ProgressKey('grammar')).toBe('b01:learning-path:grammar')
    expect(b01ProgressKey('final-review')).toBe('b01:learning-path:final-review')
    expect(new Set(B01_LESSON_SECTIONS.map((section) => section.progressKey)).size).toBe(B01_LESSON_SECTIONS.length)
  })

  it('keeps the legacy section set for other units, scoped to that unit', () => {
    const cd02 = lessonSections('cd02')
    expect(cd02.map((section) => section.id)).toEqual(['overview', 'vocab', 'kanji', 'grammar', 'dialogue', 'shadowing', 'reading', 'foundation-review', 'final-review'])
    expect(lessonPath('cd02', 'dialogue')).toBe('/learning-path/cd02/dialogue')
    expect(lessonProgressKey('cd02', 'dialogue')).toBe('cd02:learning-path:dialogue')
    expect(new Set(cd02.map((section) => section.progressKey)).size).toBe(cd02.length)
  })

  it('keeps progress of different units independent', () => {
    const progress = { marks: {}, sets: { 'cd02:learning-path:shadowing': { last: { correct: 1, total: 1, at: 1 }, best: 1 } } }
    expect(lessonSectionProgress('cd02', 'shadowing', progress)).toEqual({ done: 1, total: 1, ratio: 1 })
    expect(lessonSectionProgress('b01', 'shadowing', progress)).toEqual({ done: 0, total: 1, ratio: 0 })
  })

  it('keeps Bài 1 foundation content inside its communication modules', () => {
    expect(B01_LESSON_SECTIONS.some((section) => section.id === 'foundation-questions')).toBe(true)
    expect(B01_LESSON_SECTIONS.some((section) => section.id === 'foundation-review')).toBe(false)
  })

  it('calculates section progress from marks and sets without requiring a gate', () => {
    const id: LessonSectionId = 'shadowing'
    expect(lessonSectionProgress(id, { marks: {}, sets: {} })).toEqual({ done: 0, total: 1, ratio: 0 })
    expect(lessonSectionProgress(id, { marks: {}, sets: { [b01ProgressKey(id)]: { last: { correct: 1, total: 1, at: 1 }, best: 1 } } })).toEqual({ done: 1, total: 1, ratio: 1 })
  })
})
