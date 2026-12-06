import { describe, expect, it } from 'vitest'
import {
  WORKBOOK_SETS,
  findSetById,
  findTrackByCode,
  getWorkbookStats,
  groupQuestionsByPart,
} from './workbook'
import type { WorkbookQuestion, WorkbookQuestionKind } from './workbook/types'

const ALL_JLPT_MONDAI_KINDS: WorkbookQuestionKind[] = [
  'jlpt-kanji-read',
  'jlpt-kanji-write',
  'jlpt-vocab-context',
  'jlpt-synonym',
  'jlpt-usage',
  'jlpt-grammar-sent',
  'jlpt-grammar-star',
  'jlpt-grammar-passage',
  'jlpt-read-short',
  'jlpt-read-mid',
  'jlpt-read-info',
  'jlpt-listen-task',
  'jlpt-listen-point',
  'jlpt-listen-summary',
  'jlpt-listen-utterance',
  'jlpt-listen-response',
]

const ALL_PRACTICAL_KINDS: WorkbookQuestionKind[] = [
  'listen-cloze',
  'listen-dictation',
  'write-conjugate',
  'write-translate',
  'read-practical',
]

describe('Workbook 564+ data integrity', () => {
  it('covers 12 sets, 564 questions, and 84 audio tracks', () => {
    const stats = getWorkbookStats()
    expect(stats.setCount).toBe(12)
    expect(stats.totalQuestions).toBeGreaterThanOrEqual(500)
    expect(stats.totalQuestions).toBe(564)
    expect(stats.totalTracks).toBe(84)
    expect(stats.practicalCount).toBe(240)
    expect(stats.jlptCount).toBe(324)
  })

  it('has unique set IDs and lookup helpers resolve correctly', () => {
    const setIds = WORKBOOK_SETS.map((s) => s.id)
    expect(new Set(setIds).size).toBe(WORKBOOK_SETS.length)
    for (const s of WORKBOOK_SETS) {
      expect(findSetById(s.id)?.id).toBe(s.id)
      expect(s.unitRefs.length).toBeGreaterThan(0)
      expect(s.estimatedMinutes).toBeGreaterThan(0)
    }
    expect(findSetById('non-existent')).toBeUndefined()
    expect(findTrackByCode('non-existent')).toBeUndefined()
  })

  it('ensures unique question IDs, contiguous numbers 1..N, and valid answers/explanations', () => {
    const allQuestionIds = new Set<string>()
    for (const s of WORKBOOK_SETS) {
      expect(s.questions.length).toBeGreaterThanOrEqual(46)
      const qNums = new Set(s.questions.map((q) => q.num))
      for (let i = 0; i < s.questions.length; i++) {
        const q = s.questions[i]
        expect(q.num).toBe(i + 1)
        expect(allQuestionIds.has(q.id)).toBe(false)
        allQuestionIds.add(q.id)
        expect(q.prompt.trim().length).toBeGreaterThan(0)
        expect(q.answer.trim().length).toBeGreaterThan(0)
        expect(q.explainVi.trim().length).toBeGreaterThan(0)

        if (q.options) {
          expect(q.options.length).toBeGreaterThanOrEqual(3)
          expect(q.answerIndex).toBeTypeOf('number')
          expect(q.answerIndex!).toBeGreaterThanOrEqual(0)
          expect(q.answerIndex!).toBeLessThan(q.options.length)
          expect(q.options[q.answerIndex!]).toBe(q.answer)
        }

        if (q.trackCode) {
          const resolved = findTrackByCode(q.trackCode)
          expect(resolved).toBeDefined()
          expect(resolved!.set.id).toBe(s.id)
          expect(resolved!.track.questionNumbers).toContain(q.num)
        }
      }
      expect(qNums.size).toBe(s.questions.length)
      expect(groupQuestionsByPart(s.questions).length).toBeGreaterThanOrEqual(10)
    }
  })

  it('has unique audio track codes, lines, and valid question references', () => {
    const allCodes = new Set<string>()
    for (const s of WORKBOOK_SETS) {
      expect(s.tracks.length).toBe(7)
      const validNums = new Set(s.questions.map((q) => q.num))
      for (const t of s.tracks) {
        expect(allCodes.has(t.code)).toBe(false)
        allCodes.add(t.code)
        expect(t.lines.length).toBeGreaterThan(0)
        expect(t.questionNumbers.length).toBeGreaterThan(0)
        for (const num of t.questionNumbers) {
          expect(validNums.has(num)).toBe(true)
        }
        const hit = findTrackByCode(t.code.toLowerCase())
        expect(hit?.track.code).toBe(t.code)
      }
    }
  })

  it('includes all 5 practical question kinds and all 16 JLPT Mondai kinds across every set', () => {
    const presentKinds = new Set<WorkbookQuestionKind>()
    for (const s of WORKBOOK_SETS) {
      const setKinds = new Set(s.questions.map((q) => q.kind))
      for (const kind of ALL_PRACTICAL_KINDS) {
        expect(setKinds.has(kind)).toBe(true)
        presentKinds.add(kind)
      }
      for (const kind of ALL_JLPT_MONDAI_KINDS) {
        expect(setKinds.has(kind)).toBe(true)
        presentKinds.add(kind)
      }
    }
    expect(presentKinds.size).toBe(ALL_PRACTICAL_KINDS.length + ALL_JLPT_MONDAI_KINDS.length)
  })

  it('provides 7 reading questions per set (84 total) with expanded passages and no kanji grids', () => {
    let totalReading = 0
    for (const s of WORKBOOK_SETS) {
      const counts = {
        prac: 0,
        short: 0,
        mid: 0,
        info: 0,
      }
      const midPassages: NonNullable<WorkbookQuestion['passage']>[] = []
      for (const q of s.questions) {
        expect((q.kind as string) === 'write-kanji').toBe(false)
        if (q.kind === 'read-practical') {
          counts.prac += 1
          expect(q.passage).toBeDefined()
          expect(q.passage!.bodyJp.length).toBeGreaterThanOrEqual(180)
          expect(q.passage!.bodyVi.trim().length).toBeGreaterThan(20)
        } else if (q.kind === 'jlpt-read-short') {
          counts.short += 1
          expect(q.passage).toBeDefined()
          expect(q.passage!.bodyJp.length).toBeGreaterThanOrEqual(150)
        } else if (q.kind === 'jlpt-read-mid') {
          counts.mid += 1
          if (q.passage) {
            midPassages.push(q.passage)
            expect(q.passage.bodyJp.length).toBeGreaterThanOrEqual(300)
            expect(q.passage.bodyJp).toContain('\n')
          }
        } else if (q.kind === 'jlpt-read-info') {
          counts.info += 1
          expect(q.passage).toBeDefined()
          expect(q.passage!.tableRows?.length ?? 0).toBeGreaterThanOrEqual(5)
        }
      }
      expect(midPassages.length).toBeGreaterThanOrEqual(1)
      expect(counts).toEqual({ prac: 2, short: 2, mid: 2, info: 1 })
      totalReading += counts.prac + counts.short + counts.mid + counts.info
    }
    expect(totalReading).toBe(84)
  })
})
