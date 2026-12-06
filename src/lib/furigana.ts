// Furigana in the source books is written inline as 漢字（かな）.
// This module turns that notation into segments usable for <ruby>, speech and answer checking.

export type Seg = { t: string; r?: string }

const KANJI = /[㐀-䶿一-鿿豈-﫿々〆ヶ0-9０-９]/
const READING = /^[ぁ-ゖァ-ヺー・／]+$/
const TOKEN_CHAR = /[㐀-䶿一-鿿豈-﫿々〆ヶ0-9０-９ぁ-ゖァ-ヺーA-Za-zＡ-Ｚａ-ｚ〜～]/
const MAX_TOKEN = 16

export function toHiragana(s: string): string {
  return s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Split `base` into kanji/kana runs and map each kanji run to its part of `reading`. */
function align(base: string, reading: string): Seg[] | null {
  const runs: { k: boolean; s: string }[] = []
  for (const ch of base) {
    const k = KANJI.test(ch)
    const last = runs[runs.length - 1]
    if (last && last.k === k) last.s += ch
    else runs.push({ k, s: ch })
  }
  if (!runs.some((r) => r.k)) return null
  const re = new RegExp('^' + runs.map((r) => (r.k ? '(.+?)' : escapeRe(toHiragana(r.s)))).join('') + '$', 'd')
  const m = re.exec(toHiragana(reading))
  if (!m || !m.indices) return null
  const out: Seg[] = []
  let g = 1
  for (const r of runs) {
    if (r.k) {
      const [a, b] = m.indices[g++]!
      out.push({ t: r.s, r: reading.slice(a, b) })
    } else out.push({ t: r.s })
  }
  return out
}

function pushPlain(out: Seg[], t: string) {
  if (!t) return
  const last = out[out.length - 1]
  if (last && last.r === undefined) last.t += t
  else out.push({ t })
}

export function parseFurigana(text: string): Seg[] {
  const out: Seg[] = []
  const re = /（([^（）]+)）/g
  let cursor = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(text))) {
    const inner = m[1]!
    if (!READING.test(inner)) continue
    const pre = text.slice(cursor, m.index)
    let start = pre.length
    while (start > 0 && pre.length - start < MAX_TOKEN && TOKEN_CHAR.test(pre[start - 1]!)) start--
    const token = pre.slice(start)
    let segs: Seg[] | null = null
    let i = 0
    for (; i < token.length; i++) {
      if (!KANJI.test(token[i]!)) continue
      segs = align(token.slice(i), inner)
      if (segs) break
    }
    if (!segs) continue
    pushPlain(out, pre.slice(0, start + i))
    for (const s of segs) {
      if (s.r === undefined) pushPlain(out, s.t)
      else out.push(s)
    }
    cursor = m.index + m[0].length
  }
  pushPlain(out, text.slice(cursor))
  return out
}

export const toBase = (text: string) => parseFurigana(text).map((s) => s.t).join('')
export const toReading = (text: string) => parseFurigana(text).map((s) => s.r ?? s.t).join('')

// Irregular numeric+counter readings where the reading replaces BOTH digits and counter cleanly.
const IRREGULAR_NUM_READINGS =
  /^(ひとり|ふたり|よにん|はたち|はつか|ついたち|ふつか|みっか|よっか|いつか|むいか|なのか|ようか|ここのか|とおか|じゅうよっか|にじゅうよっか|ひとつ|ふたつ|みっつ|よっつ|いつつ|むっつ|ななつ|やっつ|ここのつ|とお|よじ|しちじ|くじ|しがつ|しちがつ|くがつ|いちにち|にわりびき|さんわりびき|よんわりびき)$/

// Context-sensitive / multi-reading Kanji bases where using explicit furigana prevents TTS misreads
// while keeping standard Kanji intact so the TTS engine preserves natural pitch accent.
const AMBIGUOUS_KANJI_BASE = new Set([
  '何', '明日', '今日', '昨日', '一昨日', '今年', '方', '誰', '私', '僕', '彼', '彼女', '今',
  '一人', '二人', '一日', '二十歳', '二十才', '日本', '上手', '下手', '十分', '大人', '子供',
  '大変', '大切', '一番', '本当', '辛', '空', '開', '閉', '止', '下', '上', '入', '出',
  '行', '来', '通', '角', '表', '裏', '間', '中', '外', '家', '町', '街', '店', '風',
  '人気', '橋', '箸', '雨', '飴', '生', '生物', '大家', '都合', '具合', '工夫', '返事',
  '言葉', '声', '音', '体', '頭', '顔', '目', '手', '足', '首', '背', '歯', '力',
  '夢', '歌', '絵', '字', '名前', '苗字', '人', '月', '日', '才', '歳',
])

const VIET_PARENS_RE =
  /[（(][^（）()]*[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđÀÁẢÃẠĂẰẮẲẴẶÂẦẤẨẪẬÈÉẺẼẸÊỀẾỂỄỆÌÍỈĨỊÒÓỎÕỌÔỒỐỔỖỘƠỜỚỞỠỢÙÚỦŨỤƯỪỨỬỮỰỲÝỶỸỴĐ][^（）()]*[）)]/g

/**
 * Convert annotated textbook text into natural Japanese for TTS:
 * preserves most Kanji for accurate pitch accent, guards numeric counters from losing digits,
 * resolves context-sensitive multi-reading Kanji with their reading, and strips annotations.
 */
export function toSpeechForm(text: string): string {
  const preCleaned = text
    .replace(/<[^>]+>/g, '')
    .replace(/［|］|〔|〕|\*\*/g, '')
    // Speaker stage tags like 【山田先生）】 or 【山田先生】
    .replace(/【([^】]*?)】/g, (_, inner: string) => inner.replace(/[（()）]+$/, '') + '。')
    // Vietnamese stage notes in parens e.g. （cầm một cái ví）
    .replace(VIET_PARENS_RE, '')
    // Honorific prefix in parens before a kanji (not after a kanji) e.g. （お）茶
    .replace(/(^|[^㐀-䶿一-鿿々〆ヶ0-9０-９])[（(]([おご])[）)](?=[㐀-䶿一-鿿々〆ヶ])/g, '$1$2')
    // Small kana annotation e.g. あ（っ）
    .replace(/([ぁ-ゖァ-ヺー])[（(]([っッぁぃぅぇぉゃゅょァィゥェォャュョ])[）)]/g, '$1$2')
    // Kana followed by kanji hint in parens e.g. くに（国）
    .replace(/([ぁ-ゖァ-ヺー]+)[（(]([㐀-䶿一-鿿々〆ヶ]+)[）)]/g, '$1')
    // Percentage + reading e.g. 25%（にじゅうごパーセント）
    .replace(/([0-9０-９.,]+[%％])（([ぁ-ゖァ-ヺー]+)）/g, '$2')
    // Latin abbreviation/word + katakana reading e.g. Tシャツ（ティーシャツ）, ATM（エーティーエム）
    .replace(/([A-Za-z][A-Za-z0-9]*[ァ-ヺー]*)（([ぁ-ゖァ-ヺー]+)）/g, '$2')
    // Comma-separated numbers + unit + reading e.g. 5,240円（ごせんにひゃくよんじゅうえん） -> 5,240円
    .replace(/([0-9０-９]{1,3}(?:,[0-9０-９]{3})+[㐀-䶿一-鿿々〆ヶ]+)（[ぁ-ゖァ-ヺー・／]+）/g, '$1')

  return parseFurigana(preCleaned)
    .map((s) => {
      if (!s.r) return s.t
      const cleanR = s.r.replace(/[・／].*$/, '')
      if (/^[0-9０-９]/.test(s.t)) {
        return IRREGULAR_NUM_READINGS.test(cleanR) ? cleanR : s.t
      }
      if (AMBIGUOUS_KANJI_BASE.has(s.t) || s.t.includes('何') || /[ァ-ヺ]/.test(cleanR)) {
        return cleanR
      }
      return s.t
    })
    .join('')
    // Strip outer explanatory parens around full Japanese clauses e.g. 。（何をしないで…） -> 。何をしないで…
    .replace(/[（(]([^（）()]+)[）)]/g, '$1')
}

export function segsToHtml(segs: Seg[]): string {
  return segs.map((s) => (s.r === undefined ? s.t : `<ruby>${s.t}<rt>${s.r}</rt></ruby>`)).join('')
}

/** Apply furigana to the text nodes of an HTML string (tags are left untouched). */
export function furiganaHtml(html: string): string {
  return html
    .split(/(<[^>]+>)/)
    .map((part) => (part.startsWith('<') ? part : segsToHtml(parseFurigana(part))))
    .join('')
}
