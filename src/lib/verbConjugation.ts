import { toBase, toReading } from './furigana'

export type VerbGroup = 'I' | 'II' | 'III'

export type VerbFormKey =
  | 'masu'
  | 'masuNeg'
  | 'masuPast'
  | 'masuPastNeg'
  | 'dict'
  | 'te'
  | 'ta'
  | 'nai'
  | 'tai'
  | 'volitionalMasu'
  | 'teKudasai'
  | 'teIru'
  | 'potential'
  | 'volitional'
  | 'conditionalBa'
  | 'imperative'
  | 'prohibitive'
  | 'passive'
  | 'causative'
  | 'causativePassive'

export interface VerbFormInfo {
  key: VerbFormKey
  label: string
  shortLabel: string
  text: string // Furigana notation, e.g. "会（あ）います"
  plainText: string // Plain text, e.g. "会います"
  desc: string // Explanatory nuance
}

export const FORM_METADATA: Record<VerbFormKey, { label: string; shortLabel: string; desc: string }> = {
  masu: { label: 'Thể Masu (〜ます)', shortLabel: '〜ます', desc: 'Hiện tại / tương lai lịch sự' },
  masuNeg: { label: 'Thể Masu phủ định (〜ません)', shortLabel: '〜ません', desc: 'Phủ định lịch sự' },
  masuPast: { label: 'Thể Quá khứ (〜ました)', shortLabel: '〜ました', desc: 'Quá khứ lịch sự' },
  masuPastNeg: { label: 'Thể Quá khứ phủ định (〜ませんでした)', shortLabel: '〜ませんでした', desc: 'Quá khứ phủ định lịch sự' },
  dict: { label: 'Thể Từ điển (辞書形)', shortLabel: 'Thể ngắn', desc: 'Nguyên dạng / thể thông thường' },
  te: { label: 'Thể Te (〜て)', shortLabel: '〜て', desc: 'Nối tiếp hành động / liên kết câu' },
  ta: { label: 'Thể Ta (〜た)', shortLabel: '〜た', desc: 'Quá khứ thông thường (thể ngắn)' },
  nai: { label: 'Thể Nai (〜ない)', shortLabel: '〜ない', desc: 'Phủ định thông thường (thể ngắn)' },
  tai: { label: 'Thể Mong muốn (〜たい)', shortLabel: '〜たい', desc: 'Diễn tả mong muốn làm gì' },
  volitionalMasu: { label: 'Thể Rủ rê (〜ましょう)', shortLabel: '〜ましょう', desc: 'Rủ rê, đề nghị cùng làm' },
  teKudasai: { label: 'Thể Xin hãy (〜てください)', shortLabel: '〜てください', desc: 'Yêu cầu, đề nghị lịch sự' },
  teIru: { label: 'Thể Tiếp diễn (〜ています)', shortLabel: '〜ています', desc: 'Đang diễn ra hoặc kết quả hành động' },
  potential: { label: 'Thể Khả năng (可能形)', shortLabel: 'Khả năng', desc: 'N4 · Có thể làm được (〜られる／〜える)' },
  volitional: { label: 'Thể Ý chí (意向形)', shortLabel: 'Ý chí', desc: 'N4 · Cùng làm nhé / Dự định (〜よう／〜おう)' },
  conditionalBa: { label: 'Thể Điều kiện (〜ば)', shortLabel: 'Điều kiện ば', desc: 'N4 · Nếu ~ thì... (〜れば／〜えば)' },
  imperative: { label: 'Thể Mệnh lệnh (命令形)', shortLabel: 'Mệnh lệnh', desc: 'N4 · Mệnh lệnh khẩn cấp/ngắn gọn (〜ろ／〜え)' },
  prohibitive: { label: 'Thể Cấm đoán (禁止形)', shortLabel: 'Cấm đoán', desc: 'N4 · Cấm không được làm (V-るな)' },
  passive: { label: 'Thể Bị động (受身形)', shortLabel: 'Bị động', desc: 'N4 · Bị / Được ai đó tác động (〜られる／〜あれる)' },
  causative: { label: 'Thể Sai khiến (使役形)', shortLabel: 'Sai khiến', desc: 'N4 · Bắt / Cho phép ai làm (〜させる／〜あせる)' },
  causativePassive: { label: 'Sai khiến bị động (使役受身)', shortLabel: 'Sai khiến BĐ', desc: 'N4 · Bị ép phải làm (〜させられる／〜あされる)' },
}

export interface KeigoEntry {
  plain: string
  sonkeigo: string
  kenjougo: string
  meaning: string
}

export const KEIGO_VERB_TABLE: KeigoEntry[] = [
  { plain: '行（い）く · 来（く）る · いる', sonkeigo: 'いらっしゃる · おいでになる', kenjougo: '参（まい）る · 伺（うかが）う（いく／くる）', meaning: 'Đi / Đến / Ở' },
  { plain: '食（た）べる · 飲（の）む', sonkeigo: '召（め）し上（あ）がる', kenjougo: 'いただく', meaning: 'Ăn / Uống' },
  { plain: '言（い）う', sonkeigo: 'おっしゃる', kenjougo: '申（もう）す · 申（もう）し上（あ）げる', meaning: 'Nói' },
  { plain: '見（み）る', sonkeigo: 'ご覧（らん）になる', kenjougo: '拝見（はいけん）する', meaning: 'Xem / Nhìn' },
  { plain: 'する', sonkeigo: 'なさる', kenjougo: 'いたす', meaning: 'Làm' },
  { plain: '知（し）っている', sonkeigo: 'ご存（ぞん）じだ', kenjougo: '存（ぞん）じている ／ 存（ぞん）じ上（あ）げる', meaning: 'Biết' },
  { plain: '聞く · 訪（たず）ねる', sonkeigo: 'お聞（き）きになる', kenjougo: '伺（うかが）う', meaning: 'Hỏi / Nghe / Thăm' },
  { plain: 'くれる · あげる · もらう', sonkeigo: 'くださる', kenjougo: '差（さ）し上（あ）げる · いただく', meaning: 'Cho / Tặng / Nhận' },
]

/** Determine verb group from type and dictionary / masu forms. */
export function getVerbGroup(verb: { dict: string; masu?: string; type?: string }): VerbGroup {
  const type = verb.type ?? ''
  const dictBase = toBase(verb.dict).replace(/\s+/g, '')

  if (type.includes('Nhóm III') || dictBase.endsWith('する') || dictBase.endsWith('くる') || dictBase.endsWith('来る')) {
    return 'III'
  }
  if (type.includes('Nhóm II')) {
    return 'II'
  }
  if (type.includes('Nhóm I')) {
    return 'I'
  }

  // Fallback heuristic if type is not specified:
  if (!dictBase.endsWith('る')) return 'I'
  // If ends in る, check masu stem if available
  if (verb.masu) {
    const masuStem = toBase(verb.masu).replace(/ます$/, '')
    if (dictBase === masuStem + 'る') return 'II'
  }
  return 'I'
}

/** Conjugates a verb into all key forms while preserving furigana notation. */
export function conjugateVerb(verb: { dict: string; masu: string; type?: string }): Record<VerbFormKey, VerbFormInfo> {
  const group = getVerbGroup(verb)
  const dictFuri = verb.dict.trim()
  const masuFuri = verb.masu.trim()
  const dictBase = toBase(dictFuri).replace(/\s+/g, '')

  // masuStem is masu without "ます"
  const masuStem = masuFuri.replace(/ます$/, '')

  const f: Record<VerbFormKey, string> = {
    masu: masuStem + 'ます',
    masuNeg: masuStem + 'ません',
    masuPast: masuStem + 'ました',
    masuPastNeg: masuStem + 'ませんでした',
    tai: masuStem + 'たい',
    volitionalMasu: masuStem + 'ましょう',
    dict: dictFuri,
    te: '',
    ta: '',
    nai: '',
    teKudasai: '',
    teIru: '',
    potential: '',
    volitional: '',
    conditionalBa: '',
    imperative: '',
    prohibitive: dictFuri + 'な',
    passive: '',
    causative: '',
    causativePassive: '',
  }

  if (group === 'III') {
    if (dictBase.endsWith('来る') || dictBase.endsWith('くる')) {
      f.te = '来（き）て'
      f.ta = '来（き）た'
      f.nai = '来（こ）ない'
      f.potential = '来（こ）られる'
      f.volitional = '来（こ）よう'
      f.conditionalBa = '来（く）れば'
      f.imperative = '来（こ）い'
      f.passive = '来（こ）られる'
      f.causative = '来（こ）させる'
      f.causativePassive = '来（こ）させられる'
    } else {
      // e.g. 勉強（べんきょう）する -> prefix is 勉強（べんきょう）
      const prefix = dictFuri.replace(/する$/, '')
      f.te = prefix + 'して'
      f.ta = prefix + 'した'
      f.nai = prefix + 'しない'
      f.potential = prefix + 'できる'
      f.volitional = prefix + 'しよう'
      f.conditionalBa = prefix + 'すれば'
      f.imperative = prefix + 'しろ'
      f.passive = prefix + 'される'
      f.causative = prefix + 'させる'
      f.causativePassive = prefix + 'させられる'
    }
  } else if (group === 'II') {
    f.te = masuStem + 'て'
    f.ta = masuStem + 'た'
    f.nai = masuStem + 'ない'
    f.potential = masuStem + 'られる'
    f.volitional = masuStem + 'よう'
    f.conditionalBa = masuStem + 'れば'
    f.imperative = masuStem + 'ろ'
    f.passive = masuStem + 'られる'
    f.causative = masuStem + 'させる'
    f.causativePassive = masuStem + 'させられる'
  } else {
    // Group I (Godan)
    const root = dictFuri.slice(0, -1)
    const last = dictBase.slice(-1)

    // te & ta
    if (dictBase.endsWith('行く') || dictBase === 'いく') {
      f.te = root + 'って'
      f.ta = root + 'った'
    } else if ('うつる'.includes(last)) {
      f.te = root + 'って'
      f.ta = root + 'った'
    } else if ('むぶぬ'.includes(last)) {
      f.te = root + 'んで'
      f.ta = root + 'んだ'
    } else if (last === 'く') {
      f.te = root + 'いて'
      f.ta = root + 'いた'
    } else if (last === 'ぐ') {
      f.te = root + 'いで'
      f.ta = root + 'いだ'
    } else if (last === 'す') {
      f.te = root + 'して'
      f.ta = root + 'した'
    } else {
      f.te = root + 'って'
      f.ta = root + 'った'
    }

    const aRow: Record<string, string> = { う: 'わ', つ: 'た', る: 'ら', く: 'か', ぐ: 'が', す: 'さ', む: 'ま', ぶ: 'ば', ぬ: 'な' }
    const eRow: Record<string, string> = { う: 'え', つ: 'て', る: 'れ', く: 'け', ぐ: 'げ', す: 'せ', む: 'め', ぶ: 'べ', ぬ: 'ね' }
    const oRow: Record<string, string> = { う: 'お', つ: 'と', る: 'ろ', く: 'こ', ぐ: 'ご', す: 'そ', む: 'も', ぶ: 'ぼ', ぬ: 'の' }

    const aStem = root + (aRow[last] ?? 'か')
    const eStem = root + (eRow[last] ?? 'け')
    const oStem = root + (oRow[last] ?? 'こ')

    // nai
    f.nai = dictBase === 'ある' ? 'ない' : aStem + 'ない'
    f.potential = dictBase === 'ある' ? 'ありえる' : eStem + 'る'
    f.volitional = oStem + 'う'
    f.conditionalBa = eStem + 'ば'
    f.imperative = eStem
    f.passive = aStem + 'れる'
    f.causative = aStem + 'せる'
    f.causativePassive = last === 'す' ? aStem + 'せられる' : aStem + 'される'
  }

  f.teKudasai = f.te + ' ください'
  f.teIru = f.te + ' います'

  const result = {} as Record<VerbFormKey, VerbFormInfo>
  for (const k of Object.keys(FORM_METADATA) as VerbFormKey[]) {
    result[k] = {
      key: k,
      label: FORM_METADATA[k].label,
      shortLabel: FORM_METADATA[k].shortLabel,
      text: f[k],
      plainText: toBase(f[k]),
      desc: FORM_METADATA[k].desc,
    }
  }
  return result
}

/** Get list of all N5 & N4 forms for display in cheat sheet or selection menus. */
export function getFormList(verb: { dict: string; masu: string; type?: string }, level: 'all' | 'n5' | 'n4' = 'all'): VerbFormInfo[] {
  const record = conjugateVerb(verb)
  const n5Order: VerbFormKey[] = ['masu', 'masuPast', 'masuNeg', 'masuPastNeg', 'dict', 'te', 'ta', 'nai', 'tai', 'volitionalMasu', 'teKudasai', 'teIru']
  const n4Order: VerbFormKey[] = ['potential', 'volitional', 'conditionalBa', 'imperative', 'prohibitive', 'passive', 'causative', 'causativePassive']
  const order = level === 'n5' ? n5Order : level === 'n4' ? n4Order : [...n5Order, ...n4Order]
  return order.map((k) => record[k])
}

/** Identify which form of a verb appears in a given sentence. */
export function identifyVerbForm(
  sentence: string,
  verb: { dict: string; masu: string; type?: string },
): { key: VerbFormKey; info: VerbFormInfo; matchIndex: number; matchText: string } | null {
  const forms = conjugateVerb(verb)
  const baseSentence = toBase(sentence)

  // Prioritize longer forms first to avoid partial prefix collisions (support both kanji & kana-only sentences)
  const candidates = (Object.keys(forms) as VerbFormKey[])
    .flatMap((k) => {
      const plain = forms[k].plainText
      const kana = toReading(forms[k].text).replace(/\s+/g, '')
      const out = [{ key: k, info: forms[k], needle: plain }]
      if (kana && kana !== plain) out.push({ key: k, info: forms[k], needle: kana })
      return out
    })
    .sort((a, b) => b.needle.length - a.needle.length)

  for (const c of candidates) {
    const idx = baseSentence.indexOf(c.needle)
    if (idx !== -1) {
      return {
        key: c.key,
        info: c.info,
        matchIndex: idx,
        matchText: c.needle,
      }
    }
  }

  // Also check polite 〜たいです in both kanji and kana
  for (const taiNeedle of [forms.tai.plainText, toReading(forms.tai.text).replace(/\s+/g, '')]) {
    if (taiNeedle && baseSentence.includes(taiNeedle + 'です')) {
      return {
        key: 'tai',
        info: forms.tai,
        matchIndex: baseSentence.indexOf(taiNeedle),
        matchText: taiNeedle + 'です',
      }
    }
  }

  return null
}
