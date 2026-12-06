import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { VerbBook, injectVerbDetails, parseVerbList, parseVerbs } from './verbs'
import { generateQuestionsForVerb } from '../../src/lib/verbQuestions'

describe('injectVerbDetails 4-column vocab transform', () => {
  it('splits paired 4-column tables into 1-item-per-row 4-column format without <tr class="verb-detail">', () => {
    const verbsMd = `
## 出席（しゅっせき）する · 出席（しゅっせき）します
@type: Nhóm III · Tự động từ
@particle: に — [Giờ học] に 出席（しゅっせき）する
@meaning: Có mặt, tham dự.
@pattern: [Buổi] に 出席（しゅっせき）します
- 明日（あした）の 会議（かいぎ）に 出席（しゅっせき）します。 || Tôi sẽ dự cuộc họp ngày mai.
`
    const book = parseVerbs(verbsMd)
    const used = new Set<ReturnType<VerbBook['values']> extends IterableIterator<infer T> ? T : never>()
    const rawHtml =
      '<div class="table-wrap"><table class="vocab"><thead><tr><th>Từ</th><th>Nghĩa</th><th>Từ</th><th>Nghĩa</th></tr></thead><tbody>' +
      '<tr><td class="vw" data-speak="しゅっせき">しゅっせき（します）</td><td class="vm">Việc có mặt, điểm danh (<code><ruby>授業<rt>じゅぎょう</rt></ruby>に <ruby>出席<rt>しゅっせき</rt></ruby>します</code>)</td>' +
      '<td class="vw" data-speak="りゆう"><ruby>理由<rt>りゆう</rt></ruby></td><td class="vm">Lý do</td></tr>' +
      '</tbody></table></div>'

    const out = injectVerbDetails(rawHtml, book, used)
    expect(out).not.toContain('class="verb-detail"')
    expect(out).toContain('class="vocab vocab-4col"')
    expect(out).toContain('<th>Từ đó</th>'.replace('<th>', '<th class="col-word">'))
    expect(out).toContain('data-verb-detail="出席（しゅっせき）する"')
    expect(out).toContain('data-p="に"')
    expect(out).toContain('Tôi sẽ dự cuộc họp ngày mai.')
    expect(used.size).toBe(1)
  })

  it('keeps comparison matrices (自動詞 / 他動詞) side-by-side with inline detail button', () => {
    const book = parseVerbs(`
## 開（あ）く · 開（あ）きます
@type: Nhóm I · Tự động từ
@particle: が — [Cửa] が 開（あ）く
@meaning: Mở (tự mở).
- ドアが 開（あ）きました。 || Cửa đã mở.
`)
    const used = new Set<ReturnType<VerbBook['values']> extends IterableIterator<infer T> ? T : never>()
    const rawHtml =
      '<table class="vocab"><thead><tr><th>自動詞</th><th>Nghĩa</th><th>他動詞</th><th>Nghĩa</th></tr></thead><tbody>' +
      '<tr><td class="vw"><ruby>開<rt>あ</rt></ruby>く</td><td class="vm">Mở</td><td><ruby>開<rt>あ</rt></ruby>ける</td><td>Mở ra</td></tr>' +
      '</tbody></table>'

    const out = injectVerbDetails(rawHtml, book, used)
    expect(out).toContain('vocab-matrix')
    expect(out).not.toContain('vocab-4col')
    expect(out).toContain('data-verb-detail="開（あ）く"')
  })

  it('enforces kana-only + romaji + full 6-step & dialogue format across all 276 verbs in 19 files', () => {
    const verbsDir = join(process.cwd(), 'content', 'generated', 'verbs')
    const files = readdirSync(verbsDir).filter((f) => f.endsWith('.md')).sort()
    expect(files.length).toBe(19)

    const kanjiRe = /[\u3400-\u4dbf\u4e00-\u9fff々]/
    let totalVerbs = 0

    for (const file of files) {
      const md = readFileSync(join(verbsDir, file), 'utf8')
      for (const line of md.split(/\r?\n/)) {
        const trimmed = line.trim()
        if (!trimmed || trimmed.startsWith('#') || trimmed.startsWith('@alias:')) continue
        expect(kanjiRe.test(trimmed), `${file} leaked Kanji: ${trimmed}`).toBe(false)
        expect(/（[^）]+）/.test(trimmed), `${file} leaked furigana parens: ${trimmed}`).toBe(false)
      }

      const parsed = parseVerbList(md)
      totalVerbs += parsed.length
      for (const { detail: v } of parsed) {
        expect(v.formula, `${file} ${v.dict} formula`).toBeTruthy()
        expect(v.summaryLine, `${file} ${v.dict} summaryLine`).toBeTruthy()
        expect(v.particleRows?.length ?? 0, `${file} ${v.dict} particleRows`).toBeGreaterThanOrEqual(1)
        expect(v.fullSentence?.jp && v.fullSentence.romaji && v.fullSentence.vn, `${file} ${v.dict} fullSentence`).toBeTruthy()
        expect(v.buildSteps?.length ?? 0, `${file} ${v.dict} buildSteps`).toBeGreaterThanOrEqual(3)
        expect(v.mistakeRows?.length ?? 0, `${file} ${v.dict} mistakeRows`).toBeGreaterThanOrEqual(1)
        expect(v.tip, `${file} ${v.dict} tip`).toBeTruthy()
        expect(v.compareRows?.length ?? 0, `${file} ${v.dict} compareRows`).toBeGreaterThanOrEqual(2)
        expect(v.dialogue?.lines.length ?? 0, `${file} ${v.dict} dialogue`).toBeGreaterThanOrEqual(2)
        expect(v.examples.length, `${file} ${v.dict} examples count`).toBeGreaterThanOrEqual(3)
        for (const ex of v.examples) {
          expect(ex.jp && ex.romaji && ex.vn, `${file} ${v.dict} example fields`).toBeTruthy()
        }
        expect(generateQuestionsForVerb(v, file.replace('.md', '')).length, `${file} ${v.dict} quiz`).toBeGreaterThanOrEqual(1)
      }
    }

    expect(totalVerbs).toBe(276)
  })
})
