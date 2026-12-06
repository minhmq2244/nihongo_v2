import type { VocabItem } from '../types'

const READING_PAREN = /（([^（）]+)）/g
const SEP = /↔|／|\/|・|─+▶/

/** Plain written Japanese without furigana parentheses or brackets. */
export const cleanJpText = (s: string) =>
  s
    .replace(READING_PAREN, '')
    .replace(/［[^］]*］/g, '')
    .replace(/[（(](?:I|II|III)[）)]/g, '')
    .replace(/^\*?\([^)]*\)\*?/, '')
    .trim()

/** Spoken kana reading of a VocabItem. */
export const vocabReading = (s: string) =>
  s
    .replace(/[\u4e00-\u9fff々〆]+（([^（）]+)）/g, '$1')
    .replace(READING_PAREN, '')
    .replace(/［[^］]*］/g, '')
    .replace(/[（(](?:I|II|III)[）)]/g, '')
    .trim()

function extractStems(raw: string): string[] {
  const out: string[] = []
  const clean = raw.replace(/[\s　〜~*。、！？!?…「」『』［］.,（）()]/g, '').replace(/します$/, '')
  if (!clean) return out
  if (clean.length >= 2) out.push(clean)
  const masu = clean.match(/^(.+)ます$/)
  if (masu) {
    const st = masu[1]!
    if (st.length >= 2) out.push(st)
    const root = st.slice(0, -1)
    if (root.length >= 2) out.push(root)
  }
  if (/^.+[い]$/.test(clean) && clean.length >= 3) out.push(clean.slice(0, -1))
  return out
}

function buildKeys(jp: string): string[] {
  const out = new Set<string>()
  const dictMatch = jp.match(/［([^］]*)］/)?.[1]
  const sources = [
    ...cleanJpText(jp).split(SEP),
    ...vocabReading(jp).split(SEP),
    ...(dictMatch ? [cleanJpText(dictMatch), vocabReading(dictMatch)] : []),
  ]
  for (const part of sources) {
    for (const k of extractStems(part)) out.add(k)
  }
  return [...out]
}

export interface LookupEntry {
  item: VocabItem
  keys: string[]
}

export function indexUnitVocab(vocab: VocabItem[]): LookupEntry[] {
  return vocab.map((item) => ({
    item,
    keys: [
      ...new Set([
        ...buildKeys(item.jp),
        ...(item.rawJp ? buildKeys(item.rawJp) : []),
      ]),
    ],
  }))
}

/** Find all unit VocabItems appearing in a dialogue/listening Japanese line. */
export function findVocabInLine(lineJp: string, entries: LookupEntry[]): VocabItem[] {
  const stripSp = (s: string) => s.replace(/[\s　、，。,.!?！？「」『』［］]/g, '')
  const plain = stripSp(cleanJpText(lineJp.replace(/［|］/g, '')))
  const read = stripSp(vocabReading(lineJp.replace(/［|］/g, '')))
  const hits: { item: VocabItem; pos: number; len: number }[] = []

  for (const e of entries) {
    let bestPos = Number.POSITIVE_INFINITY
    let bestLen = 0
    for (const k of e.keys) {
      const p1 = plain.indexOf(k)
      const p2 = read.indexOf(k)
      const pos = p1 >= 0 ? p1 : p2
      if (pos >= 0 && (pos < bestPos || (pos === bestPos && k.length > bestLen))) {
        bestPos = pos
        bestLen = k.length
      }
    }
    if (bestLen > 0) hits.push({ item: e.item, pos: bestPos, len: bestLen })
  }

  hits.sort((a, b) => a.pos - b.pos || b.len - a.len)
  return hits.map((h) => h.item)
}
