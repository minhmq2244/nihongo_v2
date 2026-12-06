// Builds public/data/*.json from content/source (textbook) and content/generated (practice).
// Run: npx tsx scripts/build-content.ts
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { toBase, toReading } from '../src/lib/furigana'
import type { ContentIndex, Generated, KaiwaTopic, Speaking, Unit, UnitMeta, VerbDetail } from '../src/types'
import { parseExam, parsePractice, parseTheory, splitVolume } from './content/source'
import { DslError, parseGenerated, parseKaiwa } from './content/generated'
import { render, stripMd } from './content/markdown'
import { VerbBook, injectVerbDetails, parseUnitVerbs, parseVerbs } from './content/verbs'
import { missingKanji, missingVocab } from './content/coverage'
import { attachReadingQuestions, parseSpeaking } from './content/speaking'
import { buildPractice } from './content/practice'
import { splitCd00IntoB12To15 } from './content/splitN5Bridge'

const ROOT = process.cwd()
const OUT = join(ROOT, 'public', 'data')
const EMPTY: Generated = { vocabCloze: [], kanji: [], grammar: [], writing: [], readings: [], listenings: [], dialogues: [] }

function write(path: string, data: unknown) {
  writeFileSync(join(OUT, path), JSON.stringify(data))
}

export function buildContent(): { units: number; errors: string[]; gaps: string[] } {
  const errors: string[] = []
  // vocab of a unit that never shows up in its readings / listenings
  const gaps: string[] = []
  // kanji of Bài 1–7, which Bài 8–11 readings must all use
  const reviewKanji: string[] = []
  rmSync(OUT, { recursive: true, force: true })
  for (const d of ['unit', 'exam', 'kaiwa']) mkdirSync(join(OUT, d), { recursive: true })

  const index: ContentIndex = { units: [], exams: [], kaiwa: [], overview: { vol4Html: '' } }
  const cdTitles: Record<string, { title: string; subtitle: string }> = {}
  let cd00Unit: Unit | undefined
  let cd00Kaiwa: KaiwaTopic | undefined
  const searchItems: { t: 'v' | 'k' | 'g'; u: string; ul: string; jp: string; base: string; read: string; mean: string }[] = []
  const addSearchForUnit = (u: Unit) => {
    const ul = u.meta.kind === 'bai' ? `Bài ${u.meta.num}` : `N4 · Bài ${u.meta.num}`
    for (const v of u.vocab) {
      searchItems.push({ t: 'v', u: u.meta.id, ul, jp: v.jp, base: toBase(v.jp), read: toReading(v.jp), mean: v.meaning })
    }
    for (const k of u.kanji) {
      searchItems.push({ t: 'k', u: u.meta.id, ul, jp: k.char, base: k.char, read: `${k.hanviet} ${k.onkun}`, mean: k.story || k.compounds.map((c) => `${toBase(c.jp)}: ${c.meaning}`).join(' · ') })
    }
    for (const g of u.grammarPoints) {
      searchItems.push({ t: 'g', u: u.meta.id, ul, jp: stripMd(g.title), base: toBase(stripMd(g.title)), read: '', mean: stripMd(g.title) })
    }
  }
  const verbsDir = join(ROOT, 'content', 'generated', 'verbs')
  const verbs = existsSync(verbsDir)
    ? parseVerbs(
        readdirSync(verbsDir)
          .filter((f) => f.endsWith('.md'))
          .map((f) => readFileSync(join(verbsDir, f), 'utf8'))
          .join('\n\n'),
      )
    : new VerbBook()

  for (const vol of [1, 2, 3, 4] as const) {
    const md = readFileSync(join(ROOT, 'content', 'source', `tap${vol}.md`), 'utf8')
    const { units, exam, preface } = splitVolume(md, vol)
    if (vol === 4) index.overview.vol4Html = render(preface)
    for (const raw of units) {
      const theory = parseTheory(raw.theory, raw.id)
      const usedVerbs = new Set<VerbDetail>()
      const practice = parsePractice(raw.practice, raw.answers)
      const genPath = join(ROOT, 'content', 'generated', `${raw.id}.md`)
      let generated = EMPTY
      if (existsSync(genPath)) {
        try {
          generated = parseGenerated(readFileSync(genPath, 'utf8'), raw.id)
        } catch (e) {
          if (!(e instanceof DslError)) throw e
          errors.push(`${raw.id}.md: ${e.message}`)
        }
      }
      const askPath = join(ROOT, 'content', 'generated', 'reading-qa', `${raw.id}.md`)
      if (existsSync(askPath)) {
        try {
          generated = { ...generated, readings: attachReadingQuestions(readFileSync(askPath, 'utf8'), generated.readings, raw.id) }
        } catch (e) {
          if (!(e instanceof DslError)) throw e
          errors.push(`reading-qa/${raw.id}.md: ${e.message}`)
        }
      }
      const speakPath = join(ROOT, 'content', 'generated', 'speaking', `${raw.id}.md`)
      let speaking: Speaking | undefined
      if (existsSync(speakPath)) {
        try {
          speaking = parseSpeaking(readFileSync(speakPath, 'utf8'), raw.id)
        } catch (e) {
          if (!(e instanceof DslError)) throw e
          errors.push(`speaking/${raw.id}.md: ${e.message}`)
        }
      }
      const headerLines = raw.header.split(/\r?\n/)
      const subtitle = stripMd(headerLines.find((l) => /^\*\*.+\*\*$/.test(l.trim())) ?? '')
      const meta: UnitMeta = {
        id: raw.id,
        vol,
        kind: raw.kind,
        num: raw.num,
        title: raw.heading,
        subtitle,
        hasGenerated: generated !== EMPTY,
      }
      if (raw.kind === 'cd') cdTitles[raw.id] = { title: raw.heading, subtitle }
      const verbFile = join(ROOT, 'content', 'generated', 'verbs', `${raw.id}.md`)
      let unitVerbs: VerbDetail[] = []
      if (existsSync(verbFile)) {
        unitVerbs = parseUnitVerbs(readFileSync(verbFile, 'utf8'))
      }
      const renderedTheory = theory.sections.map((sec) =>
        sec.id === '2' ? { ...sec, html: injectVerbDetails(sec.html, verbs, usedVerbs) } : sec,
      )
      if (!existsSync(verbFile) && usedVerbs.size > 0) {
        unitVerbs = Array.from(usedVerbs)
      }
      // Ensure every verb referenced by Section 2 buttons is resolvable in TheoryTab
      const theoryVerbMap = new Map<string, VerbDetail>()
      for (const v of unitVerbs) theoryVerbMap.set(v.dict, v)
      for (const v of usedVerbs) if (!theoryVerbMap.has(v.dict)) theoryVerbMap.set(v.dict, v)
      const theoryVerbs = Array.from(theoryVerbMap.values())

      const unit: Unit = {
        meta,
        info: render(headerLines.filter((l) => !/^\*\*.+\*\*$/.test(l.trim()) && l.trim() !== '---').join('\n')),
        theory: renderedTheory,
        grammarPoints: theory.grammarPoints,
        vocab: theory.vocab,
        kanji: theory.kanji,
        confuse: theory.confuse,
        ...practice,
        generated,
        ...(unitVerbs.length ? { verbs: unitVerbs } : {}),
        ...(theoryVerbs.length ? { theoryVerbs } : {}),
        ...(speaking ? { speaking } : {}),
        practice: buildPractice(theory.vocab, generated, speaking),
      }
      if (generated !== EMPTY)
        for (const [part, items] of [['Đọc', generated.readings], ['Nghe', generated.listenings]] as const) {
          const miss = missingVocab(theory.vocab, items.flatMap((x) => x.lines))
          if (miss.length) gaps.push(`${raw.id} · ${part} thiếu ${miss.length}: ${miss.join(' ; ')}`)
        }
      // Tập 1–2 kanji are kept for review in Tập 3 (Bài 8–11) readings
      if (vol <= 2) reviewKanji.push(...theory.kanji.map((k) => k.char))
      else if (vol === 3 && generated !== EMPTY) {
        const miss = missingKanji(reviewKanji, generated.readings.flatMap((r) => r.lines))
        if (miss.length) gaps.push(`${raw.id} · Đọc thiếu ${miss.length} kanji Tập 1–2: ${miss.join(' ')}`)
      }
      if (raw.id === 'cd00') {
        cd00Unit = unit
      } else {
        index.units.push(meta)
        addSearchForUnit(unit)
        write(`unit/${raw.id}.json`, unit)
      }
    }
    if (exam) {
      const e = parseExam(exam)
      index.exams.push(e.meta)
      write(`exam/${e.meta.id}.json`, e)
    }
  }

  for (const [id, t] of Object.entries(cdTitles)) {
    const path = join(ROOT, 'content', 'generated', 'kaiwa', `${id}.md`)
    let topic: KaiwaTopic = { meta: { id, ...t, chunkCount: 0, dialogueCount: 0 }, chunks: [], frames: [], dialogues: [] }
    if (existsSync(path)) {
      try {
        topic = parseKaiwa(readFileSync(path, 'utf8'), id, t.title, t.subtitle)
      } catch (e) {
        if (!(e instanceof DslError)) throw e
        errors.push(`kaiwa/${id}.md: ${e.message}`)
      }
    }
    if (id === 'cd00') cd00Kaiwa = topic
    index.kaiwa.push(topic.meta)
    write(`kaiwa/${id}.json`, topic)
  }

  if (cd00Unit) {
    const splitUnits = splitCd00IntoB12To15(cd00Unit, cd00Kaiwa)
    const insertAt = index.units.findIndex((u) => u.vol === 4)
    const metas = splitUnits.map((u) => u.meta)
    if (insertAt >= 0) index.units.splice(insertAt, 0, ...metas)
    else index.units.push(...metas)
    for (const su of splitUnits) {
      addSearchForUnit(su)
      write(`unit/${su.meta.id}.json`, su)
    }
  }

  write('search-index.json', searchItems)
  write('index.json', index)
  return { units: index.units.length, errors, gaps }
}

if (process.argv[1]?.endsWith('build-content.ts')) {
  const t = Date.now()
  const { units, errors, gaps } = buildContent()
  for (const e of errors) console.error('  ✗ ' + e)
  for (const g of gaps) console.warn('  ⚠ ' + g)
  console.log(`content: ${units} units built in ${Date.now() - t}ms${errors.length ? `, ${errors.length} lỗi` : ''}`)
}
