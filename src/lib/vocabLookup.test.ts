import { describe, expect, it } from 'vitest'
import { findVocabInLine, indexUnitVocab } from './vocabLookup'
import type { VocabItem } from '../types'

describe('vocabLookup', () => {
  const sampleVocab: VocabItem[] = [
    { id: 'v1', jp: '教科書（きょうかしょ）', meaning: 'sách giáo khoa', group: '2.5' },
    { id: 'v2', jp: '開（ひら）きます［開く］（I）', meaning: 'mở sách', group: '2.5' },
    { id: 'v3', jp: 'そっか ／ そうなんだ', meaning: 'ra vậy à / thế à', group: '2.5' },
    { id: 'v4', jp: 'バーコード決済（けっさい）', meaning: 'thanh toán mã vạch', group: '2.5' },
  ]

  it('finds kanji, conjugated verbs, and casual spoken expressions in a line', () => {
    const entries = indexUnitVocab(sampleVocab)
    const found1 = findVocabInLine('教科書（きょうかしょ）の 32ページを 開（ひら）いて ください。', entries)
    expect(found1.map((x) => x.id)).toEqual(['v1', 'v2'])

    const found2 = findVocabInLine('そっか！そうなんだね。バーコード決済（けっさい）で お願（ねが）いします。', entries)
    expect(found2.map((x) => x.id)).toEqual(['v3', 'v4'])
  })
})
