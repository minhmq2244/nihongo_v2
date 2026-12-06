import { useEffect, useMemo, useState } from 'react'
import type { Line, Listening, ListeningType, Unit, VocabItem } from '../types'
import { indexUnitVocab, findVocabInLine } from '../lib/vocabLookup'
import { setKey } from '../lib/progressInfo'
import { useProgress } from '../store/progress'
import { useSettings } from '../store/settings'
import { DrillItem, DrillRunner, type Question } from '../components/Drill'
import { Jp } from '../components/Jp'
import { SpeedControl } from '../components/SpeedControl'
import { FloatingPlayer, PlayerControls, usePlaylist } from '../components/AudioPlayer'
import { PassiveUnitBanner } from '../components/PassiveUnitBanner'
import { ReflexSection } from '../components/ReflexSection'
import { VocabChipsLookup } from '../components/VocabChipsLookup'
import { Button, Card, Chip, Empty, cx } from '../components/ui'

export const LISTEN_TYPES: Record<ListeningType, string> = {
  lecture: 'Bài giảng & Thông báo trên lớp',
  task: 'Nghe hiểu nhiệm vụ',
  point: 'Nghe điểm chính',
  response: 'Phản hồi nhanh',
  expression: 'Chọn câu nói',
  dictation: 'Chính tả',
  cloze: 'Nghe điền khuyết',
  numbers: 'Số · giờ · giá · ngày',
  tf: 'Đúng / Sai',
}

export const roleOf = (speaker: string): 'A' | 'B' => (speaker === 'B' || speaker === 'Y' || speaker === 'F' ? 'B' : 'A')

export function ListeningTab({ unit }: { unit: Unit }) {
  const [sel, setSel] = useState<number | null>(null)
  const [filter, setFilter] = useState<ListeningType | 'all'>('all')
  const sets = useProgress((s) => s.sets)
  const list = unit.generated.listenings
  if (!list.length) return <Empty title="Bài nghe của bài này đang được bổ sung." />
  if (sel !== null)
    return <Player unit={unit} l={list[sel]!} onBack={() => setSel(null)} onNext={sel + 1 < list.length ? () => setSel(sel + 1) : undefined} />
  const types = [...new Set(list.map((l) => l.type))]
  return (
    <div className="space-y-4">
      <PassiveUnitBanner unitId={unit.meta.id} />
      <div className="flex flex-wrap gap-2">
        <Chip active={filter === 'all'} onClick={() => setFilter('all')}>
          Tất cả ({list.length})
        </Chip>
        {types.map((t) => (
          <Chip key={t} active={filter === t} onClick={() => setFilter(t)}>
            {LISTEN_TYPES[t] ?? t}
          </Chip>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {list.map((l, i) =>
          filter !== 'all' && l.type !== filter ? null : (
            <button key={l.id} type="button" onClick={() => setSel(i)} className="text-left">
              <Card className="h-full transition hover:border-accent">
                <p className="text-xs text-sub">
                  {l.id.split('-').pop()?.toUpperCase()} · {LISTEN_TYPES[l.type] ?? l.type}
                </p>
                <p className="mt-1 font-semibold">{l.title}</p>
                {sets[setKey(unit.meta.id, 'nghe', l.id)] && (
                  <p className="mt-1 text-sm text-ok">
                    ✓ {sets[setKey(unit.meta.id, 'nghe', l.id)]!.last.correct}/{sets[setKey(unit.meta.id, 'nghe', l.id)]!.last.total}
                  </p>
                )}
              </Card>
            </button>
          ),
        )}
      </div>
    </div>
  )
}

/** Audio controls for a script: play all, speed, auto-pause after each line, and 3 listening levels. */
export function ScriptPlayer({
  lines,
  showScript,
  scriptLevel,
  vocab,
  onLine,
  title,
}: {
  lines: Line[]
  showScript: boolean
  scriptLevel?: 0 | 1 | 2
  vocab?: VocabItem[]
  onLine?: (i: number | null) => void
  title?: string
}) {
  const { rate, set } = useSettings()
  const [autoPause, setAutoPause] = useState(false)
  const [showVn, setShowVn] = useState(true)
  const p = usePlaylist(
    lines.map((l) => ({ text: l.jp, role: roleOf(l.speaker) })),
    { gapMs: 300, single: autoPause },
  )
  const cur = p.cur
  useEffect(() => onLine?.(cur), [cur])

  const level = scriptLevel ?? (showScript ? 2 : 0)
  const vocabEntries = useMemo(() => (vocab?.length ? indexUnitVocab(vocab) : []), [vocab])

  return (
    <div className="space-y-3">
      <FloatingPlayer p={p} title={title ?? 'Bài nghe'} />
      <div className="flex flex-wrap items-center gap-2">
        <PlayerControls p={p} startLabel={autoPause ? 'Phát câu 1' : 'Phát cả bài'} />
        <span className="flex-1" />
        <SpeedControl rate={rate} onChange={(r) => set({ rate: r })} />
        <Chip
          active={autoPause}
          onClick={() => {
            p.stop()
            setAutoPause(!autoPause)
          }}
        >
          Tự dừng sau mỗi câu
        </Chip>
      </div>
      {level > 0 && (
        <div className="space-y-2 rounded-xl bg-muted p-3 sm:p-4">
          {level === 1 && (
            <div className="flex items-center justify-between pb-1">
              <span className="text-xs font-semibold text-sub">Nấc 2: Nghe nhận diện khẩu ngữ & mẫu câu</span>
              <Chip active={showVn} onClick={() => setShowVn((v) => !v)} className="px-3 py-1 text-xs">
                {showVn ? 'Ẩn nghĩa Việt' : 'Hiện nghĩa Việt'}
              </Chip>
            </div>
          )}
          {lines.map((l, i) => {
            const matched = level === 2 && vocabEntries.length ? findVocabInLine(l.jp, vocabEntries) : []
            return (
              <div
                key={i}
                onClick={() => p.playFrom(i)}
                className={cx('cursor-pointer rounded-xl px-3 py-2 transition', cur === i ? 'bg-warn-soft ring-1 ring-warn/40' : 'hover:bg-surface/70')}
              >
                <span className="mr-2 text-xs font-bold uppercase tracking-wider text-accent">{l.name ?? l.speaker}</span>
                <Jp text={l.jp} className="text-lg leading-relaxed" />
                {(level === 2 || showVn) && l.vn && <p className="mt-0.5 text-sm text-sub">{l.vn}</p>}
                {l.note && (
                  <p className="mt-1 rounded-lg bg-warn-soft/80 px-2.5 py-1 text-xs font-medium text-warn">
                    💡 {l.note}
                  </p>
                )}
                {l.polite && (
                  <p className="mt-1 text-xs text-sub">
                    <span className="font-semibold text-accent">Dạng lịch sự:</span> <Jp text={l.polite} />
                  </p>
                )}
                {matched.length > 0 && <VocabChipsLookup items={matched} />}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

function Player({ unit, l, onBack, onNext }: { unit: Unit; l: Listening; onBack: () => void; onNext?: () => void }) {
  const [stepLevel, setStepLevel] = useState<0 | 1 | 2>(0)
  const [results, setResults] = useState<Record<string, boolean>>({})
  const saveSet = useProgress((s) => s.saveSet)
  const sid = setKey(unit.meta.id, 'nghe', l.id)
  const questions = useMemo(() => l.questions.flatMap((s) => s.items) as Question[], [l])
  const lineQs = useMemo<Question[]>(() => {
    if (l.type === 'dictation') return l.lines.map((x, i) => ({ id: `${l.id}:d${i}`, type: 'SHORT', stem: '', audio: x.jp, answers: [x.jp.replace(/［|］/g, '')], hint: 'Nghe và gõ lại cả câu' }))
    if (l.type === 'cloze')
      return l.lines.filter((x) => /［/.test(x.jp)).map((x, i) => ({ id: `${l.id}:c${i}`, type: 'FILL', stem: x.jp, audio: x.jp, answers: [], hint: x.vn }))
    return []
  }, [l])

  useEffect(() => {
    setResults({})
    setStepLevel(0)
  }, [l])
  useEffect(() => {
    const n = Object.keys(results).length
    if (n && n === questions.length) saveSet(sid, Object.values(results).filter(Boolean).length, n)
  }, [results])

  const LEVELS: { id: 0 | 1 | 2; label: string }[] = [
    { id: 0, label: 'Nấc 1 · Nghe mù' },
    { id: 1, label: 'Nấc 2 · Khẩu ngữ & Điểm nhấn' },
    { id: 2, label: 'Nấc 3 · Đầy đủ & Tra từ' },
  ]

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Button size="sm" variant="ghost" onClick={onBack}>
          ← Danh sách bài nghe
        </Button>
      </div>
      <Card className="space-y-3">
        <p className="text-xs text-sub">{LISTEN_TYPES[l.type] ?? l.type}</p>
        <h2 className="text-xl font-bold">{l.title}</h2>
        {l.intro && <p className="rounded-lg bg-accent-soft px-3 py-2 text-sm">{l.intro}</p>}
        {lineQs.length === 0 && (
          <>
            <div className="flex flex-wrap gap-2">
              {LEVELS.map((lv) => (
                <Chip key={lv.id} active={stepLevel === lv.id} onClick={() => setStepLevel(lv.id)}>
                  {lv.label}
                </Chip>
              ))}
            </div>
            <ScriptPlayer lines={l.lines} showScript={stepLevel > 0} scriptLevel={stepLevel} vocab={unit.vocab} title={l.title} />
          </>
        )}
      </Card>
      {lineQs.length > 0 && (
        <Card>
          <DrillRunner setId={sid} questions={lineQs} title={l.title} />
        </Card>
      )}
      {lineQs.length === 0 && questions.length > 0 && (
        <Card className="space-y-6">
          <p className="font-semibold">
            Câu hỏi · {Object.values(results).filter(Boolean).length}/{questions.length} đúng
          </p>
          {questions.map((q, i) => (
            <div key={q.id} className="border-t border-line pt-4 first:border-0 first:pt-0">
              <p className="mb-1 text-sm text-sub">Câu {i + 1}</p>
              <DrillItem d={q} autoFocus={false} onAnswered={(ok) => setResults((x) => ({ ...x, [q.id]: ok }))} />
            </div>
          ))}
        </Card>
      )}
      {l.reflexPrompts && l.reflexPrompts.length > 0 && <ReflexSection prompts={l.reflexPrompts} />}
      {onNext && (
        <div className="flex justify-end">
          <Button variant="primary" onClick={onNext}>
            Bài nghe tiếp →
          </Button>
        </div>
      )}
    </div>
  )
}
