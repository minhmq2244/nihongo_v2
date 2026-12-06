import { N5_WORKBOOK_SETS } from './n5Sets'
import { N4_SETS_1 } from './n4Sets1'
import { N4_SETS_2 } from './n4Sets2'
import { N4_SETS_3 } from './n4Sets3'
import type { WorkbookQuestion, WorkbookSet, WorkbookTrack } from './types'

export * from './types'

export const WORKBOOK_SETS: WorkbookSet[] = [
  ...N5_WORKBOOK_SETS,
  ...N4_SETS_1,
  ...N4_SETS_2,
  ...N4_SETS_3,
]

export function findSetById(id: string): WorkbookSet | undefined {
  return WORKBOOK_SETS.find((s) => s.id === id)
}

export function findTrackByCode(code: string): { set: WorkbookSet; track: WorkbookTrack } | undefined {
  const norm = code.trim().toUpperCase()
  for (const set of WORKBOOK_SETS) {
    const track = set.tracks.find((t) => t.code.toUpperCase() === norm)
    if (track) return { set, track }
  }
  return undefined
}

export function getWorkbookStats() {
  let totalQuestions = 0
  let totalTracks = 0
  let practicalCount = 0
  let jlptCount = 0

  for (const s of WORKBOOK_SETS) {
    totalQuestions += s.questions.length
    totalTracks += s.tracks.length
    for (const q of s.questions) {
      if (q.section === 'practical') practicalCount += 1
      else jlptCount += 1
    }
  }

  return {
    setCount: WORKBOOK_SETS.length,
    totalQuestions,
    totalTracks,
    practicalCount,
    jlptCount,
  }
}

export function groupQuestionsByPart(questions: WorkbookQuestion[]): Array<{ label: string; items: WorkbookQuestion[] }> {
  const groups: Array<{ label: string; items: WorkbookQuestion[] }> = []
  for (const q of questions) {
    const last = groups[groups.length - 1]
    if (last && last.label === q.partLabel) {
      last.items.push(q)
    } else {
      groups.push({ label: q.partLabel, items: [q] })
    }
  }
  return groups
}
