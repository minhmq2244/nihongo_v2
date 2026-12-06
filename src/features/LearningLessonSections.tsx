import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { BookOpen, Check, ChevronDown, Headphones, Play, RotateCcw, Volume2 } from 'lucide-react'
import type { Dialogue, Line, Unit } from '../types'
import { lessonProgressKey } from '../lib/learningLesson'
import { classifyDialogue } from '../lib/dialogueCoverage'
import { computeTurnGapMs, stopSpeaking } from '../lib/speech'
import { findVocabInLine, indexUnitVocab } from '../lib/vocabLookup'
import { useProgress } from '../store/progress'
import { useSettings } from '../store/settings'
import { DrillRunner, type Question } from '../components/Drill'
import { FloatingPlayer, PlayerControls, usePlaylist } from '../components/AudioPlayer'
import { Html, Jp } from '../components/Jp'
import { SpeedControl } from '../components/SpeedControl'
import { Button, Card, Chip, Empty, SpeakButton, cx } from '../components/ui'
import { VoicePicker } from '../components/VoicePicker'

const clean = (text: string) => text.replace(/［|］/g, '')
const roleOf = (speaker: string): 'A' | 'B' => (speaker === 'B' ? 'B' : 'A')
const markKey = (unitId: string, section: 'vocab' | 'kanji' | 'foundation-review' | 'shadowing', id: string) => `${lessonProgressKey(unitId, section)}:${id}`

function SectionIntro({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">{eyebrow}</p>
        <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{title}</h2>
        <p className="mt-1.5 text-base leading-relaxed text-sub">{description}</p>
      </div>
      {children}
    </div>
  )
}

export function LessonOverview({ unit }: { unit: Unit }) {
  const goals = unit.meta.id === 'b01'
    ? [
      ['01', 'Vào lớp học', 'Chào giáo viên, xác nhận lớp và tìm phòng học.'],
      ['02', 'Hỏi bài', 'Nói chưa hiểu, xin nhắc lại và hỏi bạn cùng lớp.'],
      ['03', 'Lịch học', 'Hỏi ngày, giờ bắt đầu, giờ kết thúc và phòng học.'],
      ['04', 'Trao đổi trong lớp', 'Dùng lịch sự và thể thường đúng với giáo viên, bạn học.'],
    ]
    : [
      ['01', 'Hiểu tình huống', unit.meta.subtitle],
      ['02', 'Dùng kiến thức trong ngữ cảnh', 'Kết hợp từ vựng, Kanji và mẫu câu vào hội thoại của bài.'],
      ['03', 'Nghe rồi phản xạ', 'Nhận ra câu quan trọng và trả lời phù hợp với người đối diện.'],
      ['04', 'Tự kiểm tra', 'Biết phần nào đã nhớ và phần nào cần quay lại ôn.'],
    ] as const
  const grammarCount = unit.grammarPoints.length || unit.generated.grammar.length
  const kanjiCount = unit.kanji.length
  const title = unit.meta.id === 'b01' ? 'Sau bài này, bạn có thể bắt chuyện và giới thiệu bản thân' : `Sau bài này, bạn có thể xử lý tình huống: ${unit.meta.subtitle}`
  return (
    <div className="space-y-5">
      <section className="relative overflow-hidden rounded-[2rem] border border-accent/25 bg-gradient-to-br from-accent-soft via-surface to-cta/10 p-6 sm:p-8">
        <div className="absolute -right-12 -top-16 select-none text-[12rem] font-black leading-none text-accent/5" lang="ja">私</div>
        <div className="relative max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-white"><BookOpen size={14} /> Mẫu học hoàn chỉnh</span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-ink sm:text-5xl"><Jp text={unit.meta.title} /></h2>
          <p className="mt-2 text-lg font-semibold text-accent">{unit.meta.subtitle}</p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-sub sm:text-lg">Bài học được chia thành những module độc lập. Bạn có thể mở phần nào trước cũng được; tiến độ chỉ giúp bạn biết mình đã chạm tới đâu, không khóa phần tiếp theo.</p>
          <div className="mt-5 flex flex-wrap gap-2 text-sm font-semibold text-sub">
            <span className="rounded-full bg-surface/80 px-3 py-1.5">Từ vựng · Kanji · Ngữ pháp</span>
            <span className="rounded-full bg-surface/80 px-3 py-1.5">Hội thoại thực tế</span>
            <span className="rounded-full bg-surface/80 px-3 py-1.5">Shadowing nghe–nói</span>
            <span className="rounded-full bg-surface/80 px-3 py-1.5">Đọc hiểu · Tổng ôn</span>
          </div>
        </div>
      </section>

      <Card className="border-accent/20 bg-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-accent">Can-do của Bài {unit.meta.num}</p>
            <h3 className="mt-1 text-xl font-extrabold text-ink">{title}</h3>
          </div>
          <span className="rounded-xl bg-accent-soft px-3 py-1.5 text-sm font-bold text-accent">{grammarCount} nhóm ngữ pháp · {kanjiCount} Kanji</span>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {goals.map(([number, title, text]) => (
            <div key={number} className="flex gap-3 rounded-2xl border border-line bg-muted/35 p-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-accent text-sm font-black text-white">{number}</span>
              <div><p className="font-bold text-ink">{title}</p><p className="mt-0.5 text-sm leading-relaxed text-sub">{text}</p></div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="border-warn/30 bg-warn-soft/35 p-5 sm:p-6">
        <p className="flex items-center gap-2 font-bold text-warn"><RotateCcw size={17} /> Cách dùng lộ trình này</p>
        <p className="mt-1.5 text-sm leading-relaxed text-sub">Hãy học từ mới và mẫu câu khi cần, nghe hội thoại để hiểu bối cảnh, rồi dùng chính câu đó cho shadowing. Mục “Ôn cũ” sẽ đưa kiến thức đã học quay lại trong tình huống mới, không khóa tiến độ.</p>
      </Card>
    </div>
  )
}

export function LessonVocab({ unit }: { unit: Unit }) {
  const marks = useProgress((s) => s.marks ?? {})
  const mark = useProgress((s) => s.mark)
  const unmark = useProgress((s) => s.unmark)
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState('all')
  const groups = useMemo(() => [...new Set(unit.vocab.map((v) => v.group).filter(Boolean))], [unit.vocab])
  const filtered = useMemo(() => unit.vocab.filter((v) => {
    const haystack = `${v.jp} ${v.meaning} ${v.group}`.toLowerCase()
    return (!query.trim() || haystack.includes(query.trim().toLowerCase())) && (group === 'all' || v.group === group)
  }), [unit.vocab, query, group])
  const done = unit.vocab.filter((v) => marks[markKey(unit.meta.id, 'vocab', v.id)]).length
  return (
    <div>
      <SectionIntro eyebrow={`01 · Học kiến thức mới · Bài ${unit.meta.num}`} title={`Từ vựng · ${unit.meta.subtitle}`} description="Học theo nhóm tình huống, nghe từng từ và tự đánh dấu khi bạn đã nhận ra từ đó trong câu." >
        <span className="rounded-xl bg-ok-soft px-3 py-1.5 text-sm font-bold text-ok">{done}/{unit.vocab.length} đã quen</span>
      </SectionIntro>
      <div className="mb-4 flex flex-wrap gap-2">
        <input aria-label={`Tìm từ vựng Bài ${unit.meta.num}`} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Tìm từ hoặc nghĩa…" className="min-w-48 flex-1 rounded-xl border border-line bg-surface px-4 py-2.5 text-base outline-none focus:ring-2 focus:ring-accent/30" />
        <Chip active={group === 'all'} onClick={() => setGroup('all')}>Tất cả</Chip>
        {groups.slice(0, 5).map((g) => <Chip key={g} active={group === g} onClick={() => setGroup(g)}>{g}</Chip>)}
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((v) => {
          const key = markKey(unit.meta.id, 'vocab', v.id)
          const isDone = Boolean(marks[key])
          return (
            <Card key={v.id} className={cx('flex min-h-40 flex-col justify-between p-4 transition', isDone && 'border-ok/35 bg-ok-soft/20')}>
              <div>
                <div className="flex items-start justify-between gap-2">
                  <Jp text={v.jp} className="text-2xl font-extrabold text-ink" />
                  <SpeakButton text={v.jp} label={`Nghe ${v.jp}`} />
                </div>
                <p className="mt-1 text-base font-semibold text-sub">{v.meaning}</p>
                {v.note && <p className="mt-2 text-xs leading-relaxed text-sub">{v.note}</p>}
              </div>
              <Button size="sm" variant={isDone ? 'ok' : 'default'} className="mt-4 w-full" onClick={() => isDone ? unmark(key) : mark(key)}>
                {isDone ? <><Check size={15} /> Đã quen</> : 'Đánh dấu đã quen'}
              </Button>
            </Card>
          )
        })}
      </div>
      {!filtered.length && <Empty title="Không tìm thấy từ phù hợp." />}
    </div>
  )
}

export function LessonKanji({ unit }: { unit: Unit }) {
  const marks = useProgress((s) => s.marks ?? {})
  const mark = useProgress((s) => s.mark)
  const unmark = useProgress((s) => s.unmark)
  const done = unit.kanji.filter((k) => marks[markKey(unit.meta.id, 'kanji', k.id)]).length
  return (
    <div>
      <SectionIntro eyebrow="02 · Học kiến thức mới" title="Kanji cốt lõi" description="Mỗi chữ đi cùng âm đọc, Hán Việt, câu chuyện ghi nhớ và từ ghép mà bạn sẽ gặp lại trong bài đọc/hội thoại.">
        <span className="rounded-xl bg-ok-soft px-3 py-1.5 text-sm font-bold text-ok">{done}/{unit.kanji.length} đã quen</span>
      </SectionIntro>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {unit.kanji.map((k) => {
          const key = markKey(unit.meta.id, 'kanji', k.id)
          const isDone = Boolean(marks[key])
          return (
            <Card key={k.id} className={cx('p-4 transition', isDone && 'border-ok/35 bg-ok-soft/20')}>
              <div className="flex items-start gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-4xl font-black text-accent" lang="ja">{k.char}</div>
                <div className="min-w-0"><p className="font-bold text-ink">{k.hanviet}</p><p className="mt-0.5 text-sm text-sub">{k.onkun || 'Chưa có âm đọc'}</p><p className="mt-0.5 text-xs text-sub">{k.strokes} nét</p></div>
              </div>
              {k.story && <p className="mt-3 text-sm leading-relaxed text-sub">{k.story}</p>}
              {k.compounds.length > 0 && <div className="mt-3 flex flex-wrap gap-1.5">{k.compounds.slice(0, 3).map((c) => <span key={c.jp} className="rounded-lg bg-muted px-2 py-1 text-xs font-semibold text-ink"><Jp text={c.jp} /> · {c.meaning}</span>)}</div>}
              <div className="mt-4 flex items-center gap-2"><SpeakButton text={k.compounds[0]?.jp ?? k.char} label={`Nghe chữ ${k.char}`} /><Button size="sm" variant={isDone ? 'ok' : 'default'} className="flex-1" onClick={() => isDone ? unmark(key) : mark(key)}>{isDone ? 'Đã quen' : 'Đánh dấu đã quen'}</Button></div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

export function LessonGrammar({ unit }: { unit: Unit }) {
  const [open, setOpen] = useState('5.1')
  const questions = useMemo(() => unit.generated.grammar.flatMap((g) => g.sets.flatMap((s) => s.items)).slice(0, 18) as Question[], [unit.generated.grammar])
  return (
    <div>
      <SectionIntro eyebrow={`03 · Học kiến thức mới · Bài ${unit.meta.num}`} title={`Ngữ pháp · ${unit.meta.subtitle}`} description="Mở từng mẫu để đọc cách dùng, ví dụ và lỗi dễ nhầm; phần luyện tập bên dưới giúp bạn kiểm tra nhanh mà không cần rời lộ trình." />
      <div className="space-y-3">
        {unit.grammarPoints.map((point) => {
          const isOpen = open === point.id
          return <Card key={point.id} className={cx('p-0 overflow-hidden', isOpen && 'border-accent/35')}>
            <button type="button" onClick={() => setOpen(isOpen ? '' : point.id)} className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left hover:bg-muted/40">
              <span className="text-lg font-extrabold text-ink"><Html html={point.title} className="[&_p]:m-0" /></span><ChevronDown size={19} className={cx('shrink-0 text-sub transition', isOpen && 'rotate-180 text-accent')} />
            </button>
            {isOpen && <div className="border-t border-line px-5 pb-5 pt-4"><Html html={point.html} className="prose-jp max-w-none" /></div>}
          </Card>
        })}
      </div>
      {questions.length > 0 && <Card className="mt-5"><div className="mb-4 flex items-center gap-2"><span className="rounded-lg bg-accent-soft p-2 text-accent"><BookOpen size={17} /></span><div><h3 className="font-bold text-ink">Luyện nhanh {questions.length} câu</h3><p className="text-sm text-sub">Làm một lượt chọn lọc qua các mẫu của bài này.</p></div></div><DrillRunner setId={lessonProgressKey(unit.meta.id, 'grammar')} questions={questions} title={`Luyện nhanh ngữ pháp Bài ${unit.meta.num}`} shuffleItems /></Card>}
    </div>
  )
}

function DialogueBubble({ line, active, showVn, unitVocab, onPlay }: { line: Line; active: boolean; showVn: boolean; unitVocab: Unit['vocab']; onPlay: () => void }) {
  const entries = useMemo(() => indexUnitVocab(unitVocab), [unitVocab])
  const found = findVocabInLine(line.jp, entries)
  return <button type="button" onClick={onPlay} className={cx('group flex w-full text-left', line.speaker === 'B' ? 'justify-end' : 'justify-start')}>
    <div className={cx('max-w-[92%] rounded-2xl border px-4 py-3 transition sm:max-w-[80%] sm:px-5', line.speaker === 'B' ? 'rounded-br-sm border-accent/20 bg-accent-soft' : 'rounded-bl-sm border-line bg-surface', active && 'ring-2 ring-accent shadow-md')}>
      <div className="flex items-center justify-between gap-3"><span className="text-xs font-bold uppercase tracking-wider text-accent">{line.name ?? line.speaker}</span><Volume2 size={15} className="text-sub opacity-0 transition group-hover:opacity-100" /></div>
      <div className="mt-1 flex items-start gap-2"><Jp text={clean(line.jp)} className="text-xl font-medium leading-loose text-ink sm:text-2xl" /><SpeakButton text={clean(line.jp)} role={roleOf(line.speaker)} label="Nghe câu này" className="mt-1" /></div>
      {showVn && line.vn && <p className="mt-1 text-sm leading-relaxed text-sub">{line.vn}</p>}
      {found.length > 0 && <div className="mt-2 flex flex-wrap gap-1">{found.slice(0, 5).map((v) => <span key={v.id} className="rounded-full bg-surface/80 px-2 py-0.5 text-[11px] font-semibold text-accent">{v.meaning}</span>)}</div>}
    </div>
  </button>
}

function DialoguePlayer({ dialogue, unit, showVn, onToggleVn, onFinished }: { dialogue: Dialogue; unit: Unit; showVn: boolean; onToggleVn: () => void; onFinished?: () => void }) {
  const { rate, set } = useSettings()
  const p = usePlaylist(dialogue.lines.map((line) => ({ text: clean(line.jp), role: roleOf(line.speaker) })), { gapMs: (prev, next) => computeTurnGapMs(prev.text, next.text, prev.role === next.role), onEnd: onFinished })
  useEffect(() => () => stopSpeaking(), [dialogue.id])
  return <Card className="border-accent/25 bg-gradient-to-b from-surface to-accent-soft/15 p-4 sm:p-6"><FloatingPlayer p={p} title={dialogue.title} /><div className="flex flex-wrap items-center gap-2"><PlayerControls p={p} startLabel="Nghe cả đoạn" /><Chip active={showVn} onClick={onToggleVn}>{showVn ? 'Đang hiện nghĩa' : 'Đang ẩn nghĩa'}</Chip><SpeedControl rate={rate} onChange={(next) => set({ rate: next })} compact /></div><div className="mt-4 space-y-2"><p className="rounded-xl bg-muted/60 px-3 py-2 text-sm text-sub">Bấm vào một câu để nghe từ câu đó. Các từ của bài được gắn ngay dưới câu để bạn nhận diện trong ngữ cảnh.</p>{dialogue.lines.map((line, i) => <DialogueBubble key={`${dialogue.id}-${i}`} line={line} active={p.cur === i} showVn={showVn} unitVocab={unit.vocab} onPlay={() => p.playFrom(i)} />)}</div></Card>
}

export function LessonDialogue({ unit }: { unit: Unit }) {
  const dialogues = useMemo(() => unit.generated.dialogues.slice(0, 3), [unit.generated.dialogues])
  const [selected, setSelected] = useState(0)
  const [showVn, setShowVn] = useState(true)
  const saveSet = useProgress((s) => s.saveSet)
  if (!dialogues.length) return <Empty title={`Bài ${unit.meta.num} chưa có hội thoại phù hợp.`} />
  const dialogue = dialogues[Math.min(selected, dialogues.length - 1)]!
  const coverage = classifyDialogue(dialogue, unit.vocab)
  return <div><SectionIntro eyebrow="04 · Ngữ cảnh thực tế" title="Hội thoại để hiểu người thật nói gì" description="Nghe trước để bắt ý, sau đó mở nghĩa và tra những từ lặp lại trong bài. Shadowing sẽ dùng lại chính các đoạn này ở module kế tiếp." /><div className="mb-4 grid gap-3 md:grid-cols-3">{dialogues.map((d, i) => <button key={d.id} type="button" onClick={() => setSelected(i)} className="text-left"><Card className={cx('h-full p-4 transition hover:border-accent', selected === i && 'border-accent bg-accent-soft/35')}><div className="flex items-center justify-between gap-2 text-xs font-bold text-sub"><span>D0{i + 1} · {d.lines.length} lượt</span>{selected === i && <Check size={15} className="text-accent" />}</div><p className="mt-1 font-bold text-ink">{d.title}</p><p className="mt-1 line-clamp-2 text-sm text-sub">{d.scene}</p></Card></button>)}</div><div className="mb-3 flex flex-wrap items-center gap-2"><span className="rounded-full bg-ok-soft px-3 py-1.5 text-sm font-bold text-ok">{coverage.coreCount} từ lõi của bài</span><span className="rounded-full bg-warn-soft px-3 py-1.5 text-sm font-bold text-warn">{coverage.extraCount} từ mở rộng</span><Chip active={showVn} onClick={() => setShowVn((v) => !v)}>{showVn ? 'Ẩn nghĩa tiếng Việt' : 'Hiện nghĩa tiếng Việt'}</Chip></div><DialoguePlayer dialogue={dialogue} unit={unit} showVn={showVn} onToggleVn={() => setShowVn((value) => !value)} onFinished={() => saveSet(`${lessonProgressKey(unit.meta.id, 'dialogue')}:${dialogue.id}`, 1, 1)} /><Card className="mt-4 border-line bg-muted/30 p-4"><p className="text-sm font-bold text-ink">Ôn lại ngay trong hội thoại</p><p className="mt-1 text-sm leading-relaxed text-sub">Các lượt nói lặp lại những từ và mẫu câu cốt lõi của bài trong đúng bối cảnh. Bạn không cần học một danh sách mới trước khi nghe.</p></Card></div>
}

export function LessonShadowing({ unit }: { unit: Unit }) {
  const dialogues = useMemo(() => unit.generated.dialogues.slice(0, 3), [unit.generated.dialogues])
  const [selected, setSelected] = useState(0)
  const [showText, setShowText] = useState(true)
  const [ratings, setRatings] = useState<Record<number, 'new' | 'text' | 'free'>>({})
  const mark = useProgress((s) => s.mark)
  const unmark = useProgress((s) => s.unmark)
  const saveSet = useProgress((s) => s.saveSet)
  const { rate, set } = useSettings()
  const dialogue = dialogues[Math.min(selected, dialogues.length - 1)]
  const tracks = useMemo(() => dialogue?.lines.map((line) => ({ text: clean(line.jp), role: roleOf(line.speaker) })) ?? [], [dialogue])
  const p = usePlaylist(tracks, { gapMs: (prev, next) => computeTurnGapMs(prev.text, next.text, prev.role === next.role) })
  const base = lessonProgressKey(unit.meta.id, 'shadowing')
  useEffect(() => { p.stop(); setRatings({}) }, [selected])
  useEffect(() => { if (dialogue && dialogue.lines.length && Object.keys(ratings).length === dialogue.lines.length) saveSet(base, dialogue.lines.length, dialogue.lines.length) }, [ratings, dialogue, base, saveSet])
  useEffect(() => () => { p.stop(); stopSpeaking() }, [p])
  if (!dialogue) return <Empty title={`Bài ${unit.meta.num} chưa có đoạn shadowing.`} />
  const rateLine = (index: number, value: 'new' | 'text' | 'free') => {
    setRatings((current) => ({ ...current, [index]: value }))
    const key = `${base}:line-${index}`
    if (value === 'free') mark(key)
    else unmark(key)
  }
  return <div><SectionIntro eyebrow="05 · Nghe rồi nói đuổi theo" title={`Shadowing theo đúng kiến thức Bài ${unit.meta.num}`} description="Nghe mẫu, nói gần như ngay sau giọng đọc, rồi tự đánh giá mức độ quen thuộc. Không có điểm phát âm giả chính xác — mục tiêu là tạo phản xạ và nhịp nói." ><div className="flex items-center gap-2 rounded-xl bg-accent-soft px-3 py-2 text-sm font-bold text-accent"><Headphones size={16} /> Hai vai A/B</div></SectionIntro><div className="mb-4 grid gap-3 md:grid-cols-3">{dialogues.map((d, i) => <button key={d.id} type="button" onClick={() => setSelected(i)} className={cx('rounded-2xl border bg-surface p-4 text-left transition hover:border-accent', selected === i ? 'border-accent bg-accent-soft/35' : 'border-line')}><p className="text-xs font-bold uppercase tracking-wider text-sub">Đoạn {i + 1}</p><p className="mt-1 font-bold text-ink">{d.title}</p><p className="mt-1 text-sm text-sub">{d.lines.length} câu · nói theo bối cảnh</p></button>)}</div><Card className="border-accent/30 bg-gradient-to-br from-accent-soft/55 via-surface to-surface p-4 sm:p-6"><FloatingPlayer p={p} title={`Shadowing · ${dialogue.title}`} /><div className="flex flex-wrap items-center gap-2"><PlayerControls p={p} startLabel="Bắt đầu shadowing" /><Chip active={showText} onClick={() => setShowText((v) => !v)}>{showText ? 'Ẩn transcript' : 'Hiện transcript'}</Chip><SpeedControl rate={rate} onChange={(next) => set({ rate: next })} compact /></div><div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-sub"><span className="rounded-lg bg-surface px-2.5 py-1 font-semibold">Vai A: {dialogue.roles.A ?? 'Người nói A'}</span><span className="rounded-lg bg-surface px-2.5 py-1 font-semibold">Vai B: {dialogue.roles.B ?? 'Người nói B'}</span><VoicePicker /></div><div className="mt-4 space-y-2">{dialogue.lines.map((line, i) => { const rating = ratings[i]; return <div key={`${dialogue.id}-${i}`} className={cx('rounded-2xl border p-3 transition sm:p-4', p.cur === i ? 'border-accent bg-surface ring-2 ring-accent/25' : 'border-line bg-surface/75')}><div className="flex items-start gap-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-muted text-xs font-black text-sub">{i + 1}</span><div className="min-w-0 flex-1"><p className="text-xs font-bold uppercase tracking-wider text-accent">{line.name ?? line.speaker}</p>{showText ? <Jp text={clean(line.jp)} className="mt-0.5 text-xl font-semibold leading-loose text-ink" /> : <p className="mt-1 text-sm font-semibold text-sub">Câu {i + 1} · bấm nghe rồi nói theo</p>}<p className="mt-0.5 text-sm text-sub">{line.vn}</p><div className="mt-2 flex flex-wrap gap-2"><Button size="sm" onClick={() => p.playFrom(i)}><Play size={14} /> Nghe mẫu</Button><SpeakButton text={clean(line.jp)} role={roleOf(line.speaker)} label="Nghe lại câu mẫu" /><span className="self-center text-xs font-semibold text-sub">Tôi đã:</span>{([['new', 'Chưa quen'], ['text', 'Nói theo chữ'], ['free', 'Nói được']] as const).map(([value, label]) => <button key={value} type="button" onClick={() => rateLine(i, value)} className={cx('rounded-lg border px-2.5 py-1 text-xs font-semibold transition', rating === value ? value === 'free' ? 'border-ok bg-ok-soft text-ok' : 'border-accent bg-accent-soft text-accent' : 'border-line text-sub hover:border-accent')}>{label}</button>)}</div></div></div></div> })}</div></Card></div>
}

export function LessonReading({ unit }: { unit: Unit }) {
  const reading = unit.generated.readings[0] ?? unit.generated.readings.find((r) => r.id.endsWith('-r01'))
  const { rate, voiceA, set } = useSettings()
  const [showVn, setShowVn] = useState<'none' | 'tap' | 'all'>('tap')
  const [selected, setSelected] = useState<number | null>(null)
  const p = usePlaylist(reading?.lines.map((line) => ({ text: line.jp })) ?? [], { gapMs: 380, voiceURI: voiceA || undefined })
  useEffect(() => () => p.stop(), [reading?.id])
  if (!reading) return <Empty title={`Bài ${unit.meta.num} chưa có bài đọc.`} />
  const questions = reading.questions.flatMap((s) => s.items) as Question[]
  return <div><SectionIntro eyebrow="07 · Đọc và hiểu" title={`Đọc hiểu · ${unit.meta.subtitle}`} description="Đọc một bài dài hơn hội thoại, bấm từng câu để nghe lại và mở bản dịch khi thật sự cần." /><Card className="border-accent/25 bg-gradient-to-b from-surface to-accent-soft/15 p-4 sm:p-6"><FloatingPlayer p={p} title={`Đọc · ${reading.titleVn}`} /><div className="flex flex-wrap items-center gap-2"><PlayerControls p={p} startLabel="Đọc cả bài" /><Chip active={showVn === 'tap'} onClick={() => setShowVn('tap')}>Bấm câu để dịch</Chip><Chip active={showVn === 'all'} onClick={() => setShowVn('all')}>Hiện toàn bộ dịch</Chip><Chip active={showVn === 'none'} onClick={() => setShowVn('none')}>Ẩn dịch</Chip><SpeedControl rate={rate} onChange={(next) => set({ rate: next })} compact /></div><h3 className="mt-5 text-2xl font-black text-ink"><Jp text={reading.title} /></h3><p className="mt-0.5 text-sm font-semibold text-sub">{reading.titleVn}</p><div className="mt-5 space-y-2">{reading.lines.map((line, i) => <button type="button" key={i} onClick={() => { setSelected(selected === i ? null : i); p.playFrom(i) }} className={cx('block w-full rounded-xl px-3 py-2 text-left text-lg leading-loose transition', p.cur === i ? 'bg-accent-soft ring-1 ring-accent/40' : selected === i ? 'bg-cta/25' : 'hover:bg-muted')}><Jp text={line.jp} />{showVn === 'all' && <span className="mt-0.5 block text-sm leading-relaxed text-sub">{line.vn}</span>}{showVn === 'tap' && selected === i && <span className="mt-0.5 block text-sm leading-relaxed text-sub">{line.vn}</span>}</button>)}</div>{reading.gloss.length > 0 && <div className="mt-5 rounded-2xl bg-muted/70 p-4"><p className="font-bold text-ink">Từ cần chú ý</p><div className="mt-2 grid gap-2 sm:grid-cols-2">{reading.gloss.map((item) => <div key={item.jp} className="text-sm"><Jp text={item.jp} speakable className="font-semibold" /> <span className="text-sub">— {item.meaning}</span></div>)}</div></div>}</Card>{questions.length > 0 && <Card className="mt-4"><div className="mb-4"><h3 className="font-bold text-ink">Câu hỏi đọc hiểu</h3><p className="text-sm text-sub">Đọc hoặc nghe bài trước, sau đó trả lời để kiểm tra mình đã nắm thông tin.</p></div><DrillRunner setId={lessonProgressKey(unit.meta.id, 'reading')} questions={questions} title={`Đọc hiểu Bài ${unit.meta.num}`} /></Card>}</div>
}

export function LessonFoundationReview({ unit }: { unit: Unit }) {
  const checks = [
    ['vocab', 'Nhận ra từ khóa của bài', 'Nghe và nhận diện những từ quan trọng trong tình huống.'],
    ['grammar', 'Nhận ra mẫu câu chính', 'Hiểu mẫu câu khi nghe trong ngữ cảnh.'],
    ['dialogue', 'Theo được hội thoại', 'Nắm được ai nói gì và mục đích của lượt nói.'],
    ['response', 'Trả lời được câu cơ bản', 'Chọn hoặc nói câu phù hợp với tình huống.'],
  ] as const
  const marks = useProgress((s) => s.marks ?? {})
  const mark = useProgress((s) => s.mark)
  const unmark = useProgress((s) => s.unmark)
  const done = checks.filter(([id]) => marks[markKey(unit.meta.id, 'foundation-review', id)]).length
  return <div><SectionIntro eyebrow={`08 · Ôn kiến thức cũ · Bài ${unit.meta.num}`} title="Ôn lại kiến thức cũ" description="Gặp lại từ, Kanji và mẫu câu đã học trong tình huống mới của bài này." ><span className="rounded-xl bg-accent-soft px-3 py-1.5 text-sm font-bold text-accent">{done}/{checks.length} đã kiểm tra</span></SectionIntro><Card className="border-warn/30 bg-warn-soft/30 p-5"><p className="font-bold text-warn">Ôn theo ngữ cảnh, không học lại từ đầu</p><p className="mt-1 text-sm leading-relaxed text-sub">Nếu bạn chưa chắc một mục, cứ đánh dấu “cần xem lại” và quay lại bất cứ lúc nào. Phần ôn không chặn việc học bài mới.</p></Card><div className="mt-4 grid gap-3 sm:grid-cols-2">{checks.map(([id, title, text]) => { const key = markKey(unit.meta.id, 'foundation-review', id); const isDone = Boolean(marks[key]); return <Card key={id} className={cx('p-4', isDone && 'border-ok/35 bg-ok-soft/20')}><div className="flex items-start gap-3"><span className={cx('flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-sm font-black', isDone ? 'bg-ok text-white' : 'bg-muted text-sub')}>{isDone ? '✓' : '•'}</span><div className="flex-1"><p className="font-bold text-ink">{title}</p><p className="mt-1 text-sm leading-relaxed text-sub">{text}</p><Button size="sm" variant={isDone ? 'ok' : 'default'} className="mt-3" onClick={() => isDone ? unmark(key) : mark(key)}>{isDone ? 'Đã kiểm tra' : 'Tôi đã sẵn sàng'}</Button></div></div></Card>})}</div></div>
}

export function LessonFinalReview({ unit }: { unit: Unit }) {
  const questions = useMemo(() => {
    const vocab = unit.generated.vocabCloze.flatMap((set) => set.items).slice(0, 5)
    const kanji = unit.generated.kanji.flatMap((set) => set.items).slice(0, 4)
    const grammar = unit.generated.grammar.flatMap((point) => point.sets.flatMap((set) => set.items)).slice(0, 10)
    const reading = unit.generated.readings.find((r) => r.id.endsWith('-r01'))?.questions.flatMap((set) => set.items).slice(0, 3) ?? []
    return [...vocab, ...kanji, ...grammar, ...reading] as Question[]
  }, [unit])
  return <div><SectionIntro eyebrow={`09 · Chốt Bài ${unit.meta.num}`} title="Tổng ôn chọn lọc" description="Một lượt ngắn để kiểm tra những mảnh quan trọng nhất của bài. Kết quả chỉ để định hướng ôn lại, không khóa lộ trình." /><Card className="border-accent/25 bg-gradient-to-br from-accent-soft/40 via-surface to-surface p-4 sm:p-6"><div className="flex flex-wrap items-center gap-3"><div className="rounded-2xl bg-accent p-3 text-white"><Check size={24} /></div><div><h3 className="text-xl font-extrabold text-ink">Bài kiểm tra tổng hợp</h3><p className="text-sm text-sub">{questions.length} câu · từ vựng · Kanji · ngữ pháp · đọc hiểu</p></div></div>{questions.length > 0 ? <div className="mt-5"><DrillRunner setId={lessonProgressKey(unit.meta.id, 'final-review')} questions={questions} title={`Tổng ôn Bài ${unit.meta.num}`} shuffleItems /></div> : <Empty title="Chưa có câu hỏi tổng ôn." />}</Card></div>
}
