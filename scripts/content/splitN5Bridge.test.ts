import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import type { ContentIndex, Unit } from '../../src/types'

const ROOT = process.cwd()

describe('N5 bridge split (b12..b15)', () => {
  it('replaces cd00 with 4 independent lessons b12..b15 in index.json', () => {
    const idx = JSON.parse(readFileSync(join(ROOT, 'public', 'data', 'index.json'), 'utf8')) as ContentIndex
    const ids = idx.units.map((u) => u.id)
    expect(ids).not.toContain('cd00')
    expect(ids).toEqual(expect.arrayContaining(['b12', 'b13', 'b14', 'b15']))
    expect(idx.units.filter((u) => u.vol === 4 && u.num > 0)).toHaveLength(9)
  })

  for (const id of ['b12', 'b13', 'b14', 'b15'] as const) {
    it(`${id} has complete independent tabs (vocab, kanji, grammar, readings, listenings, dialogues, speaking, practice)`, () => {
      const u = JSON.parse(readFileSync(join(ROOT, 'public', 'data', 'unit', `${id}.json`), 'utf8')) as Unit
      expect(u.meta.kind).toBe('bai')
      expect(u.meta.vol).toBe(3)
      expect(u.vocab.length).toBeGreaterThanOrEqual(10)
      expect(u.kanji.length).toBeGreaterThanOrEqual(4)
      expect(u.grammarPoints.length).toBe(2)
      expect(u.generated.grammar.length).toBe(2)
      expect(u.generated.readings.length).toBeGreaterThanOrEqual(2)
      expect(u.generated.listenings.length).toBeGreaterThanOrEqual(2)
      expect(u.generated.dialogues.length).toBeGreaterThanOrEqual(2)
      expect(u.speaking?.sets.length).toBe(2)
      expect(u.practice.listen.words.length).toBeGreaterThan(0)
    })
  }
})
