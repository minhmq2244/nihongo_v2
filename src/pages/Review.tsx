import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { BookOpen, ClipboardCheck, Clock, Repeat } from 'lucide-react'
import type { Unit } from '../types'
import { VOL_NAMES, load, shuffle, unitLabel, useIndex } from '../lib/data'
import { allQuestions, unitOfItem } from '../lib/questions'
import { getDueItemIds, NON_SRS_KEY_RE } from '../lib/srs'
import { useProgress } from '../store/progress'
import { DrillRunner, type Question } from '../components/Drill'
import { UnitCard } from '../components/UnitCard'
import { Button, Card, Chip, Empty, Loading } from '../components/ui'

const isWeak = (s: { ok: number; bad: number }) => s.bad > 0 && s.bad >= s.ok && true

/** Review hub: (1) N5 Bài 1–15 lessons, (2) wrong-answer drill, (3) SRS due review queue. */
export function Review() {
  const { data: index } = useIndex()
  const [searchParams, setSearchParams] = useSearchParams()
  const rawTab = searchParams.get('tab')
  const tab: 'lessons' | 'weak' | 'srs' = rawTab === 'weak' ? 'weak' : rawTab === 'srs' ? 'srs' : 'lessons'
  const lastId = useProgress((s) => s.lastPlace?.unitId)
  const items = useProgress((s) => s.items)
  const [weakIds] = useState(() =>
    Object.entries(items)
      .filter(([id, s]) => !NON_SRS_KEY_RE.test(id) && isWeak(s))
      .map(([id]) => id),
  )
  const [dueIds] = useState(() => getDueItemIds(items))
  const activeIds = tab === 'srs' ? dueIds : weakIds
  const unitIds = useMemo(() => [...new Set(activeIds.map(unitOfItem).filter((x): x is string => !!x))], [activeIds])
  const [unitsMap, setUnitsMap] = useState<Record<string, Unit>>({})
  const [filter, setFilter] = useState<string>('all')

  useEffect(() => {
    const missing = unitIds.filter((id) => !unitsMap[id])
    if (!missing.length) return
    let alive = true
    Promise.all(missing.map((id) => load<Unit>(`unit/${id}.json`).then((u) => [id, u] as const))).then((pairs) => {
      if (!alive) return
      setUnitsMap((prev) => {
        const next = { ...prev }
        for (const [id, u] of pairs) next[id] = u
        return next
      })
    })
    return () => {
      alive = false
    }
  }, [unitIds, unitsMap])

  const byUnit = useMemo(() => {
    const set = new Set(activeIds)
    return unitIds
      .map((id) => unitsMap[id])
      .filter((u): u is Unit => !!u)
      .map((u) => ({ unit: u, questions: allQuestions(u).filter((q) => set.has(q.id)) }))
      .filter((x) => x.questions.length)
  }, [unitIds, unitsMap, activeIds])

  const questions = useMemo<Question[]>(
    () => shuffle(byUnit.filter((x) => filter === 'all' || x.unit.meta.id === filter).flatMap((x) => x.questions)).slice(0, 40),
    [byUnit, filter],
  )

  const unitsLoading = (tab === 'weak' || tab === 'srs') && unitIds.some((id) => !unitsMap[id])
  if (!index || unitsLoading) return <Loading />

  const setTab = (next: 'lessons' | 'weak' | 'srs') => {
    setFilter('all')
    setSearchParams(next === 'lessons' ? {} : { tab: next }, { replace: true })
  }

  const b12To15 = index.units.filter((u) => u.vol === 3 && u.num >= 12)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="flex items-center gap-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
          <Repeat size={30} className="text-accent" /> Ôn tập
        </h1>
        <p className="mt-2 text-base sm:text-lg text-sub font-medium">
          Ôn dứt điểm nền tảng N5 (Bài 1–15), luyện lại các câu từng làm sai hoặc ôn theo lịch nhắc Spaced Repetition (SRS).
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Chip active={tab === 'lessons'} onClick={() => setTab('lessons')}>
          <span className="inline-flex items-center gap-1.5">
            <BookOpen size={15} /> Ôn tập N5 (Bài 1–15)
          </span>
        </Chip>
        <Chip active={tab === 'srs'} onClick={() => setTab('srs')}>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={15} /> Đến hạn ôn SRS ({dueIds.length})
          </span>
        </Chip>
        <Chip active={tab === 'weak'} onClick={() => setTab('weak')}>
          <span className="inline-flex items-center gap-1.5">
            <Repeat size={15} /> Ôn câu sai ({weakIds.length})
          </span>
        </Chip>
      </div>

      {tab === 'lessons' ? (
        <div className="space-y-10">
          {([1, 2, 3] as const).map((vol) => {
            const exam = index.exams.find((e) => e.vol === vol)
            const volUnits = index.units.filter((u) => u.vol === vol && u.num <= 11)
            return (
              <section key={vol}>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-2xl font-bold text-ink">{VOL_NAMES[vol]}</h2>
                  {exam && (
                    <Link to={`/exams/${exam.id}`}>
                      <Button size="sm" variant="primary">
                        <ClipboardCheck size={16} /> Đề tổng hợp · {exam.questionCount} câu
                      </Button>
                    </Link>
                  )}
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {volUnits.map((u) => (
                    <UnitCard key={u.id} u={u} current={u.id === lastId} />
                  ))}
                </div>
              </section>
            )
          })}

          {b12To15.length > 0 && (
            <section>
              <div className="mb-4">
                <h2 className="text-2xl font-bold text-ink">Hoàn tất N5 · Bài 12–15</h2>
                <p className="mt-1 text-sm text-sub">
                  Tách riêng 4 bài chuyển tiếp từ Bài 11 lên N4: Thể thông thường (普通形), Nghĩa vụ, Định ngữ và Ý kiến/Trích dẫn.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {b12To15.map((u) => (
                  <UnitCard key={u.id} u={u} current={u.id === lastId} />
                ))}
              </div>
            </section>
          )}
        </div>
      ) : !byUnit.length ? (
        <Empty title={tab === 'srs' ? 'Hôm nay chưa có câu/từ nào đến hạn ôn SRS 🎉' : 'Chưa có câu sai nào cần ôn 🎉'}>
          Hãy luyện ở các bài —{' '}
          <Link className="text-accent underline" to="/units">
            vào Học theo bài
          </Link>
          .
        </Empty>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            <Chip active={filter === 'all'} onClick={() => setFilter('all')}>
              Tất cả ({byUnit.reduce((s, x) => s + x.questions.length, 0)})
            </Chip>
            {byUnit.map((x) => (
              <Chip key={x.unit.meta.id} active={filter === x.unit.meta.id} onClick={() => setFilter(x.unit.meta.id)}>
                {unitLabel(x.unit.meta)} ({x.questions.length})
              </Chip>
            ))}
          </div>
          <Card>
            <DrillRunner
              key={`${tab}-${filter}`}
              setId={`${tab}:${filter}`}
              questions={questions}
              title={tab === 'srs' ? 'Ôn tập đến hạn (Spaced Repetition)' : 'Ôn tập câu sai'}
            />
          </Card>
        </div>
      )}

      <Card className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-indigo-200/80 dark:border-indigo-900/70 bg-indigo-50/40 dark:bg-indigo-950/15">
        <div>
          <p className="text-sm font-semibold text-ink">Luyện thêm trên giấy &amp; nghe chép theo mã bài?</p>
          <p className="text-xs text-ink-muted">
            Tải bộ tài liệu in A4 564+ câu (N5 ôn nhanh + N4 thực chiến + đủ 16 Mondai JLPT) và tra đáp án, script trên web.
          </p>
        </div>
        <Link
          to="/exams/workbook"
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shrink-0"
        >
          Mở Bộ Tài Liệu PDF 564+ Câu &amp; Nghe Mã Bài →
        </Link>
      </Card>
    </div>
  )
}
