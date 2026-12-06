// Splits the combined cd00 (Bài 12–15) bridge unit into 4 independent lessons: b12, b13, b14, b15.
import type { DrillSet, KaiwaTopic, Speaking, Unit, VocabItem } from '../../src/types'
import { buildPractice } from './practice'

interface LessonSpec {
  id: 'b12' | 'b13' | 'b14' | 'b15'
  num: 12 | 13 | 14 | 15
  title: string
  subtitle: string
  grammarIds: string[]
  kanjiChars: string[]
  exerciseIds: string[]
  translationPrefix: string[]
  writingIds: string[]
  readingIds: string[]
  listeningIds: string[]
  dialogueIds: string[]
  verbDicts: string[]
}

const SPECS: LessonSpec[] = [
  {
    id: 'b12',
    num: 12,
    title: '天気（てんき）・普通形（ふつうけい）',
    subtitle: 'Thời tiết, Bốn mùa & Dự đoán (普通形・知っています・でしょう)',
    grammarIds: ['5.1', '5.4'],
    kanjiChars: ['天', '気', '雨', '雪', '風', '空'],
    exerciseIds: ['A1', 'A3', 'A14'],
    translationPrefix: ['Nhóm 1', 'Nhóm 3'],
    writingIds: ['C4'],
    readingIds: ['cd00-r01', 'cd00-r04', 'cd00-r12'],
    listeningIds: ['cd00-l01', 'cd00-l03', 'cd00-l08', 'cd00-l13', 'cd00-l14', 'cd00-l17'],
    dialogueIds: ['kcd00-k01', 'kcd00-k03', 'kcd00-k07'],
    verbDicts: ['降', '吹', '咲', '晴', '曇', '知'],
  },
  {
    id: 'b13',
    num: 13,
    title: '規則（きそく）・義務（ぎむ）・順序（じゅんじょ）',
    subtitle: 'Nghĩa vụ, Quy định & Trình tự (〜なければならない・〜なくてもいい・〜前に／後で)',
    grammarIds: ['5.2', '5.3'],
    kanjiChars: ['春', '夏', '秋', '冬'],
    exerciseIds: ['A5', 'A6', 'A12'],
    translationPrefix: ['Nhóm 1', 'Nhóm 2'],
    writingIds: ['C1', 'C5'],
    readingIds: ['cd00-r02', 'cd00-r08', 'cd00-r09', 'cd00-r11'],
    listeningIds: ['cd00-l02', 'cd00-l07', 'cd00-l15', 'cd00-l16', 'cd00-l18'],
    dialogueIds: ['kcd00-k02', 'kcd00-k05', 'kcd00-k09'],
    verbDicts: ['準備', '注意', '守', '返'],
  },
  {
    id: 'b14',
    num: 14,
    title: '修飾節（しゅうしょくせつ）・比較（ひかく）',
    subtitle: 'Mệnh đề Định ngữ, Trang phục & So sánh (［普通形］＋ N・V1-るのと V2-るのと)',
    grammarIds: ['5.7', '5.8'],
    kanjiChars: ['北', '南', '西', '山'],
    exerciseIds: ['A9', 'A10', 'A13'],
    translationPrefix: ['Nhóm 4', 'Nhóm 5'],
    writingIds: ['C2', 'C3', 'C6'],
    readingIds: ['cd00-r07', 'cd00-r10', 'cd00-r13', 'cd00-r14'],
    listeningIds: ['cd00-l09', 'cd00-l11', 'cd00-l19', 'cd00-l21'],
    dialogueIds: ['kcd00-k04', 'kcd00-k08'],
    verbDicts: ['脱', '留学', '役'],
  },
  {
    id: 'b15',
    num: 15,
    title: '意見（いけん）・引用（いんよう）',
    subtitle: 'Bày tỏ Ý kiến & Trích dẫn (〜と思います・〜と言います・〜と書いてあります)',
    grammarIds: ['5.5', '5.6'],
    kanjiChars: ['思', '知', '考', '川'],
    exerciseIds: ['A2', 'A4', 'A7', 'A8', 'A11'],
    translationPrefix: ['Nhóm 3'],
    writingIds: ['C1', 'C5'],
    readingIds: ['cd00-r03', 'cd00-r05', 'cd00-r06', 'cd00-r15'],
    listeningIds: ['cd00-l04', 'cd00-l05', 'cd00-l06', 'cd00-l10', 'cd00-l12', 'cd00-l20'],
    dialogueIds: ['kcd00-k06', 'kcd00-k10'],
    verbDicts: ['質問', '約束', '思', '考'],
  },
]

function distributeVocab(vocab: VocabItem[]): Record<LessonSpec['id'], VocabItem[]> {
  const buckets: Record<LessonSpec['id'], VocabItem[]> = { b12: [], b13: [], b14: [], b15: [] }
  const rest: VocabItem[] = []
  for (const v of vocab) {
    if (v.group.startsWith('2.1')) buckets.b12.push(v)
    else if (v.group.startsWith('2.2')) buckets.b14.push(v)
    else rest.push(v)
  }
  const order: LessonSpec['id'][] = ['b13', 'b15', 'b12', 'b14']
  rest.forEach((v, i) => {
    const target = /思|言|考|質問|約束|意味|意見/.test(v.jp + v.meaning)
      ? 'b15'
      : /規|守|注意|準備|必要|返/.test(v.jp + v.meaning)
        ? 'b13'
        : order[i % order.length]!
    buckets[target].push(v)
  })
  return buckets
}

function splitDrillSets(sets: DrillSet[], unitId: LessonSpec['id'], slotIdx: number): DrillSet[] {
  return sets
    .map((s) => {
      const slice = s.items.filter((_, idx) => idx % 4 === slotIdx)
      return slice.length ? { ...s, id: s.id.replace('cd00', unitId), items: slice } : null
    })
    .filter((x): x is DrillSet => x !== null)
}

function splitSpeaking(sp: Speaking | undefined, spec: LessonSpec, idx: number): Speaking | undefined {
  if (!sp) return undefined
  const reflexSlice = sp.reflex.length >= 8 ? sp.reflex.slice(idx * 2, idx * 2 + 2) : sp.reflex
  const talksSlice = sp.talks.length >= 4 ? [sp.talks[idx]].filter((t): t is NonNullable<typeof t> => Boolean(t)) : sp.talks
  return {
    sets: sp.sets.filter((s) => spec.grammarIds.includes(s.code)).map((s) => ({ ...s, id: s.id.replace('cd00', spec.id) })),
    reflex: reflexSlice.length ? reflexSlice : sp.reflex,
    chains: sp.chains,
    dialogues: sp.dialogues,
    talks: talksSlice,
    build: sp.build.filter((b) => spec.grammarIds.includes(b.code) || b.code === 'MIX'),
  }
}

export function splitCd00IntoB12To15(cd00: Unit, kaiwa: KaiwaTopic | undefined): Unit[] {
  const vocabBuckets = distributeVocab(cd00.vocab)
  const allDialogues = [...cd00.generated.dialogues, ...(kaiwa?.dialogues ?? [])]

  return SPECS.map((spec, idx) => {
    const vocab = vocabBuckets[spec.id]
    const kanji = cd00.kanji.filter((k) => spec.kanjiChars.includes(k.char))
    const grammarPoints = cd00.grammarPoints.filter((g) => spec.grammarIds.includes(g.id))
    const exercises = cd00.exercises.filter((e) => spec.exerciseIds.includes(e.id))
    const translations = cd00.translations.filter((t) => spec.translationPrefix.some((p) => t.group.startsWith(p)))
    const writingTasks = cd00.writingTasks.filter((w) => spec.writingIds.includes(w.id))
    const verbs = (cd00.verbs ?? []).filter((v) => spec.verbDicts.some((k) => v.dict.includes(k)))

    const generated = {
      vocabCloze: splitDrillSets(cd00.generated.vocabCloze, spec.id, idx),
      kanji: splitDrillSets(cd00.generated.kanji, spec.id, idx),
      grammar: cd00.generated.grammar.filter((g) => spec.grammarIds.includes(g.id)),
      writing: splitDrillSets(cd00.generated.writing, spec.id, idx),
      readings: cd00.generated.readings.filter((r) => spec.readingIds.includes(r.id)),
      listenings: cd00.generated.listenings.filter((l) => spec.listeningIds.includes(l.id)),
      dialogues: allDialogues.filter((d) => spec.dialogueIds.includes(d.id)),
    }

    const speaking = splitSpeaking(cd00.speaking, spec, idx)
    const theorySections = cd00.theory.filter((s) => ['1', '2', '3', '5', '6', '7', '8', '9'].includes(s.id) || (spec.id === 'b12' && s.id === '4'))

    return {
      meta: {
        id: spec.id,
        vol: 3,
        kind: 'bai',
        num: spec.num,
        title: spec.title,
        subtitle: spec.subtitle,
        hasGenerated: true,
      },
      info: `<p>Hoàn tất N5 · <strong>Bài ${spec.num}</strong> (tách riêng từ phần chuyển tiếp Bài 12–15): ${spec.subtitle}.</p>`,
      theory: theorySections,
      grammarPoints,
      vocab,
      kanji,
      confuse: idx === 0 ? cd00.confuse : [],
      exercises,
      translations,
      writingTasks,
      rubricHtml: cd00.rubricHtml,
      generated,
      ...(verbs.length ? { verbs } : {}),
      ...(cd00.theoryVerbs?.length ? { theoryVerbs: cd00.theoryVerbs } : {}),
      ...(speaking ? { speaking } : {}),
      practice: buildPractice(vocab, generated, speaking),
    }
  })
}
