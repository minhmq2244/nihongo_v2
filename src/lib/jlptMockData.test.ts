import { describe, expect, it } from 'vitest'
import { JLPT_N4_MOCKS, scoreJlptMock } from './jlptMockData'

describe('JLPT N4 Mock Exams', () => {
  it('provides 2 complete 3-section exams with valid options and answer indices', () => {
    expect(JLPT_N4_MOCKS.length).toBe(2)

    for (const exam of JLPT_N4_MOCKS) {
      expect(exam.level).toBe('N4')
      expect(exam.sections.map((s) => s.key)).toEqual(['vocab', 'grammarReading', 'listening'])
      expect(exam.questions.length).toBe(36)

      const vocabQs = exam.questions.filter((q) => q.section === 'vocab')
      const grammarQs = exam.questions.filter((q) => q.section === 'grammarReading')
      const listeningQs = exam.questions.filter((q) => q.section === 'listening')

      expect(vocabQs.length).toBe(12)
      expect(grammarQs.length).toBe(12)
      expect(listeningQs.length).toBe(12)

      for (const q of exam.questions) {
        expect(q.options.length).toBe(4)
        expect(q.answerIndex).toBeGreaterThanOrEqual(0)
        expect(q.answerIndex).toBeLessThanOrEqual(3)
        expect(q.explainVi.length).toBeGreaterThan(0)
        if (q.section === 'listening') {
          expect(q.audio).toBeDefined()
          expect(q.audio!.lines.length).toBeGreaterThan(0)
        }
      }
    }
  })

  it('scores full marks as 180/180 and passes overall + sectional thresholds', () => {
    const exam = JLPT_N4_MOCKS[0]!
    const allCorrect = Object.fromEntries(exam.questions.map((q) => [q.id, q.answerIndex]))
    const res = scoreJlptMock(exam, allCorrect)

    expect(res.totalCorrect).toBe(36)
    expect(res.langKnowledgeReadingScore).toBe(120)
    expect(res.listeningScore).toBe(60)
    expect(res.totalScore).toBe(180)
    expect(res.passed).toBe(true)
  })

  it('fails if listening falls below 19/60 even when overall score exceeds 90', () => {
    const exam = JLPT_N4_MOCKS[0]!
    const answers: Record<string, number> = {}
    for (const q of exam.questions) {
      // Answer 100% on vocab + grammar/reading (120/120), 0% on listening (0/60)
      answers[q.id] = q.section === 'listening' ? (q.answerIndex + 1) % 4 : q.answerIndex
    }
    const res = scoreJlptMock(exam, answers)

    expect(res.totalScore).toBe(120)
    expect(res.passedOverall).toBe(true)
    expect(res.passedLangSection).toBe(true)
    expect(res.passedListeningSection).toBe(false)
    expect(res.passed).toBe(false)
  })
})
