import { describe, expect, it } from 'vitest'
import { SCHOOL_LESSON_01, schoolLessonProgress } from './schoolCourse'

describe('School course lesson 01', () => {
  it('is an independent first lesson about the first day at school', () => {
    expect(SCHOOL_LESSON_01.id).toBe('school-01')
    expect(SCHOOL_LESSON_01.title).toBe('Ngày đầu ở trường tiếng Nhật')
    expect(SCHOOL_LESSON_01.referenceLessonIds).toEqual(expect.arrayContaining(['b01', 'b03', 'b07', 'b10']))
  })

  it('exposes every learning function as its own section', () => {
    expect(SCHOOL_LESSON_01.sections.map((section) => section.kind)).toEqual([
      'situation', 'phrases', 'vocabulary', 'kanji', 'grammar', 'listening', 'conversation', 'shadowing', 'review',
    ])
  })

  it('keeps old lesson content as references rather than primary sections', () => {
    expect(SCHOOL_LESSON_01.sections.some((section) => section.title.includes('はじめまして'))).toBe(false)
    expect(SCHOOL_LESSON_01.conversations[0]?.title).toBe('Vào lớp lần đầu')
    expect(SCHOOL_LESSON_01.conversations[0]?.lines).toHaveLength(15)
  })

  it('gives every vocabulary and kanji row an example sentence', () => {
    for (const item of SCHOOL_LESSON_01.vocabulary) {
      expect(item.example).toBeTruthy()
      expect(item.reading).toBeTruthy()
    }
    for (const item of SCHOOL_LESSON_01.kanji) {
      expect(item.example).toBeTruthy()
      expect(item.compounds.length).toBeGreaterThan(0)
    }
  })

  it('presents grammar as a full explanation sheet', () => {
    for (const point of SCHOOL_LESSON_01.grammar) {
      expect(point.structure).toBeTruthy()
      expect(point.result).toBeTruthy()
      expect(point.rows).toHaveLength(4)
      expect(point.rows.map((row) => row.type)).toEqual(['Động từ', 'Tính từ い', 'Tính từ な', 'Danh từ'])
      for (const row of point.rows) {
        expect(row.present).toBeTruthy()
        expect(row.past).toBeTruthy()
      }
      expect(point.negatives.length).toBeGreaterThan(0)
      expect(point.mistakes.length).toBeGreaterThan(0)
      expect(point.mistakes[0]?.wrong).toBeTruthy()
      expect(point.mistakes[0]?.right).toBeTruthy()
      expect(point.polite.length).toBeGreaterThan(0)
      expect(point.polite[0]?.romaji).toBeTruthy()
    }
  })

  it('calculates progress from completed lesson sections', () => {
    expect(schoolLessonProgress([])).toEqual({ done: 0, total: 9, ratio: 0 })
    expect(schoolLessonProgress(['situation', 'phrases', 'review'])).toEqual({ done: 3, total: 9, ratio: 1 / 3 })
  })
})
