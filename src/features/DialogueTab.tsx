import { useMemo, useState } from 'react'
import type { Dialogue, Unit } from '../types'
import { setKey } from '../lib/progressInfo'
import { classifyDialogue, sortDialoguesByCoverage } from '../lib/dialogueCoverage'
import { useProgress } from '../store/progress'
import { useKaiwa } from '../lib/data'
import { DialoguePractice } from '../components/DialoguePractice'
import { Button, Card, Empty } from '../components/ui'

export function DialogueList({ dialogues, onPick, doneOf, unitVocab = [] }: { dialogues: Dialogue[]; onPick: (i: number) => void; doneOf: (d: Dialogue) => number[]; unitVocab?: Unit['vocab'] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {dialogues.map((d, i) => {
        const done = doneOf(d)
        const coverage = classifyDialogue(d, unitVocab)
        return (
          <button key={d.id} type="button" onClick={() => onPick(i)} className="text-left">
            <Card className="h-full transition hover:border-accent">
              <div className="flex items-center justify-between gap-2 text-xs text-sub">
                <span>{d.id.split('-').pop()?.toUpperCase()} · {d.lines.length} lượt</span>
                <span className={coverage.level === 'core' ? 'font-bold text-ok' : coverage.level === 'mixed' ? 'font-bold text-warn' : 'font-bold text-sub'}>
                  {coverage.level === 'core' ? 'Lõi bài' : coverage.level === 'mixed' ? 'Có mở rộng' : 'Nghe thêm'}
                </span>
              </div>
              <p className="mt-1 font-semibold">{d.title}</p>
              {d.scene && <p className="line-clamp-2 text-sm text-sub">{d.scene}</p>}
              <p className="mt-2 text-xs font-medium text-sub">Từ của bài: {coverage.coreCount} · Từ mở rộng: {coverage.extraCount}</p>
              <div className="mt-2 flex gap-1">
                {[1, 2, 3, 4].map((s) => (
                  <span key={s} className={`h-1.5 flex-1 rounded-full ${done.includes(s) ? 'bg-ok' : 'bg-muted'}`} />
                ))}
              </div>
            </Card>
          </button>
        )
      })}
    </div>
  )
}

function DialogueCoverageNote({ dialogue, unitVocab }: { dialogue: Dialogue; unitVocab: Unit['vocab'] }) {
  const coverage = classifyDialogue(dialogue, unitVocab)
  return <p className="rounded-xl bg-accent-soft px-3 py-2 text-sm text-sub">Hội thoại này có <b className="text-accent">{coverage.coreCount} từ của bài</b> và <b className="text-warn">{coverage.extraCount} từ mở rộng</b>. Hãy nghe lớp lõi trước, phần mở rộng chỉ cần nhận diện.</p>
}

export function DialogueTab({ unit }: { unit: Unit }) {
  const [sel, setSel] = useState<number | null>(null)
  const dialogues = useProgress((s) => s.dialogues)
  const saveSet = useProgress((s) => s.saveSet)
  // Topic units (CD00–09) merge unit dialogues (priority/upgraded) with Kaiwa topic dialogues.
  const { data: topic } = useKaiwa(unit.meta.kind === 'cd' ? unit.meta.id : undefined)
  const list = useMemo(() => {
    const seen = new Set(unit.generated.dialogues.map((d) => d.id))
    return sortDialoguesByCoverage([...unit.generated.dialogues, ...(topic?.dialogues ?? []).filter((d) => !seen.has(d.id))], unit.vocab)
  }, [unit.generated.dialogues, topic])
  if (!list.length) return <Empty title="Hội thoại của bài này đang được bổ sung." />
  if (sel !== null) {
    const d = list[sel]!
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Button size="sm" variant="ghost" onClick={() => setSel(null)}>
            ← Danh sách hội thoại
          </Button>
          <span className="flex-1" />
          {sel + 1 < list.length && (
            <Button size="sm" onClick={() => setSel(sel + 1)}>
              Hội thoại tiếp →
            </Button>
          )}
        </div>
        <Card>
          <h2 className="mb-3 text-xl font-bold">{d.title}</h2>
          <DialogueCoverageNote dialogue={d} unitVocab={unit.vocab} />
          <div className="mt-3"><DialoguePractice key={d.id} d={d} unitVocab={unit.vocab} /></div>
        </Card>
      </div>
    )
  }
  return (
    <DialogueList
      dialogues={list}
      onPick={(i) => {
        setSel(i)
        saveSet(setKey(unit.meta.id, 'hoi-thoai', list[i]!.id), 1, 1)
      }}
      doneOf={(d) => dialogues[d.id] ?? []}
      unitVocab={unit.vocab}
    />
  )
}
