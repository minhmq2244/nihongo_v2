import type { Dialogue, VocabItem } from '../types'
import { findVocabInLine, indexUnitVocab } from './vocabLookup'

export type DialogueCoverageLevel = 'core' | 'mixed' | 'extended'

export interface DialogueCoverage {
  coreCount: number
  extraCount: number
  totalLines: number
  ratio: number
  level: DialogueCoverageLevel
}

export function classifyDialogue(dialogue: Dialogue, unitVocab: VocabItem[]): DialogueCoverage {
  const entries = indexUnitVocab(unitVocab)
  const coreIds = new Set<string>()
  for (const line of dialogue.lines) for (const item of findVocabInLine(line.jp, entries)) coreIds.add(item.id)
  const explicitExtras = dialogue.vocab?.length ?? 0
  const total = coreIds.size + explicitExtras
  const ratio = total ? coreIds.size / total : 0
  return {
    coreCount: coreIds.size,
    extraCount: explicitExtras,
    totalLines: dialogue.lines.length,
    ratio,
    level: ratio >= 0.7 ? 'core' : ratio > 0 ? 'mixed' : 'extended',
  }
}

export function sortDialoguesByCoverage(dialogues: Dialogue[], unitVocab: VocabItem[]): Dialogue[] {
  const coverage = new Map(dialogues.map((d) => [d.id, classifyDialogue(d, unitVocab)]))
  return [...dialogues].sort((a, b) => {
    const ca = coverage.get(a.id)!
    const cb = coverage.get(b.id)!
    return cb.coreCount - ca.coreCount || cb.ratio - ca.ratio || a.id.localeCompare(b.id)
  })
}
