import { useEffect, useMemo } from 'react'
import { ArrowLeft, ArrowRight, Check, Circle, Home, Map, Sparkles } from 'lucide-react'
import { Link, NavLink, useParams } from 'react-router-dom'
import { useUnit } from '../lib/data'
import { topicOfUnit } from '../lib/curriculum'
import { lessonPath, lessonProgressKey, lessonSection, lessonSections, type LessonSectionId } from '../lib/learningLesson'
import { useProgress } from '../store/progress'
import { Loading, ProgressBar, cx } from '../components/ui'
import { LessonDialogue, LessonFinalReview, LessonFoundationReview, LessonGrammar, LessonKanji, LessonOverview, LessonReading, LessonShadowing, LessonVocab } from '../features/LearningLessonSections'
import { VoicePicker } from '../components/VoicePicker'
import type { Unit } from '../types'
import { B01Section } from '../features/B01LessonSections'
import { B01_LESSON_MANIFEST } from '../lib/b01Lesson'

function normalizeSection(unitId: string, raw?: string): LessonSectionId {
  const validSections = new Set<LessonSectionId>(lessonSections(unitId).map((section) => section.id))
  return raw && validSections.has(raw as LessonSectionId) ? raw as LessonSectionId : 'overview'
}
function countDone(unitId: string, section: LessonSectionId, marks: Record<string, number>, sets: Record<string, unknown>) {
  const key = lessonProgressKey(unitId, section)
  const item = lessonSection(unitId, section)
  const marked = Object.keys(marks).filter((candidate) => candidate.startsWith(`${key}:`)).length
  return { done: Math.min(item.total, Math.max(marked > 0 ? 1 : 0, sets[key] ? 1 : 0)), total: item.total }
}
function Content({ section, unit }: { section: LessonSectionId; unit: Unit }) {
  if (unit.meta.id === 'b01' && ['overview', 'communication-map', 'foundation-questions', 'vocab', 'kanji', 'grammar', 'plain-form', 'dialogues', 'shadowing', 'reading', 'review'].includes(section)) {
    return <B01Section section={section as Parameters<typeof B01Section>[0]['section']} unit={unit} />
  }
  switch (section) {
    case 'overview': return <LessonOverview unit={unit} />
    case 'vocab': return <LessonVocab unit={unit} />
    case 'kanji': return <LessonKanji unit={unit} />
    case 'grammar': return <LessonGrammar unit={unit} />
    case 'dialogue': return <LessonDialogue unit={unit} />
    case 'shadowing': return <LessonShadowing unit={unit} />
    case 'reading': return <LessonReading unit={unit} />
    case 'foundation-review': return <LessonFoundationReview unit={unit} />
    case 'final-review': return <LessonFinalReview unit={unit} />
  }
}
function Status({ unitId, section, marks, sets }: { unitId: string; section: LessonSectionId; marks: Record<string, number>; sets: Record<string, unknown> }) {
  const { done, total } = countDone(unitId, section, marks, sets)
  if (!done) return <span className="text-sub"><Circle size={14} /></span>
  if (done >= total) return <span className="text-ok"><Check size={16} /></span>
  return <span className="text-accent text-xs font-bold">{done}/{total}</span>
}

export function LearningLesson() {
  const { unitId = 'b01', section: rawSection } = useParams()
  const section = normalizeSection(unitId, rawSection)
  const { data: unit, error } = useUnit(unitId)
  const marks = useProgress((state) => state.marks ?? {})
  const sets = useProgress((state) => state.sets)
  const visit = useProgress((state) => state.visit)
  const sections = lessonSections(unitId)
  const currentIndex = sections.findIndex((item) => item.id === section)
  const current = lessonSection(unitId, section)
  const topic = topicOfUnit(unitId)
  const overall = useMemo(() => {
    const total = sections.reduce((sum, item) => sum + item.total, 0)
    const done = sections.reduce((sum, item) => sum + countDone(unitId, item.id, marks, sets).done, 0)
    return total ? done / total : 0
  }, [unitId, marks, sets, sections])
  useEffect(() => { if (unit) visit(unitId) }, [unit, unitId, visit])
  if (error) return <p className="text-bad">{error}</p>
  if (!unit) return <Loading />
  const previous = sections[currentIndex - 1]
  const next = sections[currentIndex + 1]
  return <div className="mx-auto max-w-[1180px] space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3"><Link to="/learning-path" className="inline-flex items-center gap-1.5 text-sm font-bold text-sub transition hover:text-accent"><ArrowLeft size={16} /> Quay lại lộ trình</Link><div className="flex items-center gap-2"><VoicePicker /><Link to={`/u/${unitId}/ly-thuyet`} className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface px-3 py-2 text-sm font-semibold text-sub transition hover:border-accent hover:text-accent"><Home size={15} /> Bài đầy đủ</Link></div></div>
    <header className="relative overflow-hidden rounded-[1.75rem] border border-accent/25 bg-surface p-5 shadow-[0_18px_50px_-36px_rgba(49,87,199,0.8)] sm:p-8"><div className="absolute -right-8 -top-12 text-[10rem] font-black leading-none text-accent/[0.045]" lang="ja">学</div><div className="relative flex flex-wrap items-start justify-between gap-6"><div className="max-w-3xl"><div className="flex flex-wrap items-center gap-2"><span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-white"><Sparkles size={14} /> Bài học theo ngữ cảnh</span><span className="rounded-lg bg-muted px-3 py-1 text-xs font-bold text-sub">{sections.length} module · mở tự do</span></div><h1 className="mt-4 text-3xl font-black tracking-tight text-ink sm:text-5xl"><span className="mr-2 text-accent">Bài {unit.meta.num}</span><span lang="ja">{unit.meta.id === 'b01' ? B01_LESSON_MANIFEST.title : unit.meta.title}</span></h1><p className="mt-2 text-base font-semibold text-sub sm:text-lg">{topic?.situation ?? unit.meta.subtitle} — học mới, ôn nền, nghe, shadowing và đọc hiểu trong một nhịp liền mạch.</p></div><div className="min-w-48 rounded-2xl border border-accent/20 bg-accent-soft/55 p-4"><div className="flex items-center justify-between gap-2 text-xs font-bold text-accent"><span>Tiến độ bài</span><span>{Math.round(overall * 100)}%</span></div><ProgressBar value={overall} className="mt-3 h-2.5" /><p className="mt-2 text-xs text-sub">Bạn có thể mở mọi module bất cứ lúc nào.</p></div></div></header>
    <nav aria-label={`Các phần của ${unit.meta.id === 'b01' ? B01_LESSON_MANIFEST.title : unit.meta.title}`} className="no-print sticky top-16 z-10 -mx-2 overflow-hidden rounded-2xl border border-line bg-bg/95 p-2 backdrop-blur-md sm:-mx-1"><div className="flex gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none]">{sections.map((item, index) => <NavLink key={item.id} to={lessonPath(unitId, item.id)} aria-current={item.id === section ? 'page' : undefined} className={cx('flex min-w-[108px] shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-left transition sm:min-w-0 sm:flex-1', item.id === section ? 'bg-accent text-white shadow-sm' : 'bg-surface text-sub hover:bg-accent-soft hover:text-accent')}><span className={cx('flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-black', item.id === section ? 'bg-white/20 text-white' : 'bg-muted text-sub')}>{index + 1}</span><span className="min-w-0"><span className={cx('block truncate text-xs font-bold', item.id === section ? 'text-white' : 'text-ink')}>{item.shortLabel}</span><span className={cx('mt-0.5 block truncate text-[10px]', item.id === section ? 'text-white/75' : 'text-sub')}><Status unitId={unitId} section={item.id} marks={marks} sets={sets} /></span></span></NavLink>)}</div></nav>
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_220px]"><main className="min-w-0"><Content section={section} unit={unit} /></main><aside className="no-print hidden lg:block"><div className="sticky top-36 space-y-3"><div className="rounded-2xl border border-line bg-surface p-4"><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent"><Map size={14} /> Bạn đang ở</p><p className="mt-2 font-bold text-ink">{current.label}</p><p className="mt-1 text-sm leading-relaxed text-sub">{current.description}</p><div className="mt-3 flex items-center justify-between text-xs font-semibold text-sub"><span>Module {currentIndex + 1}/{sections.length}</span><span>{countDone(unitId, section, marks, sets).done}/{current.total}</span></div><ProgressBar value={countDone(unitId, section, marks, sets).done / Math.max(1, current.total)} className="mt-1.5 h-1.5" /></div></div></aside></div>
    <div className="no-print flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4"><div>{previous && <Link to={lessonPath(unitId, previous.id)} className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface px-3.5 py-2 text-sm font-semibold text-sub transition hover:border-accent hover:text-accent"><ArrowLeft size={15} /> {previous.shortLabel}</Link>}</div><div>{next && <Link to={lessonPath(unitId, next.id)} className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-3.5 py-2 text-sm font-bold text-white transition hover:brightness-110">{next.shortLabel} <ArrowRight size={15} /></Link>}</div></div>
  </div>
}
