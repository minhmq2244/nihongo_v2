import { describe, expect, it } from 'vitest'
import { B01_LESSON_MANIFEST, b01DialogueSets, b01Grammar, b01Kanji, b01LessonSections, b01ShadowingTracks, b01Vocabulary } from './b01Lesson'

describe('Bài 1 integrated communication manifest', () => {
  it('is identified as Trường học và lớp học, not a generic introduction lesson', () => {
    expect(B01_LESSON_MANIFEST.title).toBe('Trường học và lớp học')
    expect(B01_LESSON_MANIFEST.dialogues.some((dialogue) => dialogue.title.includes('lịch học'))).toBe(true)
    expect(B01_LESSON_MANIFEST.dialogues.some((dialogue) => dialogue.title.includes('Hỏi lại'))).toBe(true)
  })

  it('keeps introduction as one classroom situation rather than the lesson identity', () => {
    expect(B01_LESSON_MANIFEST.dialogues[0]?.title).not.toBe('Làm quen với bạn cùng lớp')
    expect(B01_LESSON_MANIFEST.shadowing[0]?.title).not.toContain('làm quen')
  })

  it('defines the communication-first section order', () => {
    expect(b01LessonSections().map((section) => section.id)).toEqual([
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
  })

  it('covers the questions a learner needs for first introductions', () => {
    expect(B01_LESSON_MANIFEST.questionPatterns.map((item) => item.intent)).toEqual(expect.arrayContaining([
      'name', 'nationality', 'occupation', 'school', 'age', 'residence', 'time', 'birthday',
    ]))
  })

  it('provides long dialogues with old and new knowledge', () => {
    const dialogues = b01DialogueSets()
    expect(dialogues.length).toBeGreaterThanOrEqual(6)
    expect(dialogues.some((dialogue) => dialogue.focus === 'old')).toBe(true)
    expect(dialogues.some((dialogue) => dialogue.focus === 'new')).toBe(true)
    expect(dialogues.some((dialogue) => dialogue.focus === 'mixed')).toBe(true)
    const longDialogue = dialogues.find((dialogue) => dialogue.lines.length >= 18)
    expect(longDialogue).toBeDefined()
    expect(new Set(longDialogue!.lines.map((line) => line.speaker))).toEqual(new Set(['A', 'B']))
    expect(longDialogue!.lines.filter((line) => line.speaker === 'A').length).toBeGreaterThanOrEqual(8)
    expect(longDialogue!.lines.filter((line) => line.speaker === 'B').length).toBeGreaterThanOrEqual(8)
  })

  it('teaches plain form before reusing it in a dialogue', () => {
    expect(B01_LESSON_MANIFEST.plainForm.length).toBeGreaterThanOrEqual(4)
    expect(b01DialogueSets().some((dialogue) => dialogue.usesPlainForm)).toBe(true)
  })

  it('keeps shadowing focused on vocabulary, structures, and verbs', () => {
    const tracks = b01ShadowingTracks()
    expect(new Set(tracks.map((track) => track.kind))).toEqual(new Set(['vocab', 'structure', 'verb']))
    expect(tracks.filter((track) => track.kind !== 'vocab').every((track) => track.items.length >= 3)).toBe(true)
  })

  it('provides separate tables for vocabulary, kanji, and highlighted grammar', () => {
    expect(b01Vocabulary().length).toBeGreaterThanOrEqual(6)
    expect(b01Kanji().length).toBeGreaterThanOrEqual(4)
    expect(b01Grammar().some((point) => point.status === 'new')).toBe(true)
    expect(b01Grammar().some((point) => point.status === 'review')).toBe(true)
  })
})
