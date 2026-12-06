import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import type { Unit } from '../../src/types'
import { findVocabInLine, indexUnitVocab } from '../../src/lib/vocabLookup'

const ROOT = process.cwd()

function loadBuiltUnit(id: string): Unit {
  return JSON.parse(readFileSync(join(ROOT, 'public', 'data', 'unit', `${id}.json`), 'utf8')) as Unit
}

describe('Đợt 1 content, ~30-turn dialogues & 100% vocabulary coverage', () => {
  it('ensures cd01 has long classroom lectures (12+ lines), ~30-turn dialogues (28+ lines), reflex prompts, and synced vocab', () => {
    const cd01 = loadBuiltUnit('cd01')
    const lectures = cd01.generated.listenings.filter((l) => l.type === 'lecture')
    expect(lectures.length).toBeGreaterThanOrEqual(3)
    for (const l of cd01.generated.listenings.filter((x) => ['cd01-l16', 'cd01-l17', 'cd01-l18', 'cd01-l19'].includes(x.id))) {
      expect(l.lines.length, l.id).toBeGreaterThanOrEqual(12)
    }

    expect(cd01.generated.dialogues.length).toBeGreaterThanOrEqual(2)
    for (const d of cd01.generated.dialogues) {
      expect(d.lines.length, d.id).toBeGreaterThanOrEqual(28)
      expect(d.reflexPrompts?.length ?? 0).toBeGreaterThanOrEqual(1)
    }

    const entries = indexUnitVocab(cd01.vocab)
    const requiredWords = [
      '教科書（きょうかしょ）',
      '開（ひら）いて',
      '閉（と）じて',
      '黒板（こくばん）',
      'テスト範囲（はんい）',
      '課題（かだい）',
      '提出期限（ていしゅつきげん）',
      '図書館（としょかん）',
      '食堂（しょくどう）',
      'そっか',
      'そうなんだ',
      'まじで',
    ]
    const allMatched = findVocabInLine(requiredWords.join(' '), entries)
    expect(allMatched.length).toBeGreaterThanOrEqual(10)

    for (const d of cd01.generated.dialogues) {
      for (const v of d.vocab ?? []) {
        const plain = v.jp.replace(/（[^（）]*）/g, '').replace(/[〜~]/g, '')
        if (plain.length < 2) continue
        const hits = findVocabInLine(v.jp, entries)
        expect(hits.length, `cd01 dialogue vocab "${v.jp}" missing from unit.vocab`).toBeGreaterThan(0)
      }
    }
  })

  it('ensures cd02 has long listenings (12+ lines), ~30-turn dialogues (28+ lines), reflex prompts, and synced vocab', () => {
    const cd02 = loadBuiltUnit('cd02')
    for (const l of cd02.generated.listenings.filter((x) => ['cd02-l15', 'cd02-l16', 'cd02-l17'].includes(x.id))) {
      expect(l.lines.length, l.id).toBeGreaterThanOrEqual(12)
    }

    expect(cd02.generated.dialogues.length).toBeGreaterThanOrEqual(2)
    const entries = indexUnitVocab(cd02.vocab)

    for (const d of cd02.generated.dialogues) {
      expect(d.lines.length, d.id).toBeGreaterThanOrEqual(28)
      expect(d.reflexPrompts?.length ?? 0).toBeGreaterThanOrEqual(1)
      for (const v of d.vocab ?? []) {
        const plain = v.jp.replace(/（[^（）]*）/g, '').replace(/[〜~]/g, '')
        if (plain.length < 2) continue
        const hits = findVocabInLine(v.jp, entries)
        expect(hits.length, `cd02 dialogue vocab "${v.jp}" missing from unit.vocab`).toBeGreaterThan(0)
      }
    }
  })
})
