import { describe, expect, it } from 'vitest'
import type { Dialogue, VocabItem } from '../types'
import { classifyDialogue, sortDialoguesByCoverage } from './dialogueCoverage'

const vocab: VocabItem[] = [
  { id: 'v1', jp: '学校（がっこう）', meaning: 'trường học', group: 'test' },
  { id: 'v2', jp: '学生（がくせい）', meaning: 'sinh viên', group: 'test' },
]

const dialogue = (id: string, lines: string[], extra?: { jp: string; meaning: string }[]): Dialogue => ({
  id,
  title: id,
  roles: { A: 'A', B: 'B' },
  lines: lines.map((jp) => ({ speaker: 'A', jp, vn: '' })),
  vocab: extra,
})

describe('dialogue coverage', () => {
  it('counts unit vocabulary and explicit extra vocabulary separately', () => {
    const result = classifyDialogue(dialogue('d1', ['学校（がっこう）で 学生（がくせい）です。'], [{ jp: '先生（せんせい）', meaning: 'giáo viên' }]), vocab)
    expect(result.coreCount).toBe(2)
    expect(result.extraCount).toBe(1)
    expect(result.level).toBe('mixed')
  })

  it('ranks dialogues with more unit vocabulary first', () => {
    const sorted = sortDialoguesByCoverage([dialogue('extra', ['先生です。']), dialogue('core', ['学校です。'])], vocab)
    expect(sorted.map((d) => d.id)).toEqual(['core', 'extra'])
  })
})
