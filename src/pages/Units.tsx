import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ClipboardCheck, Repeat } from 'lucide-react'
import { useIndex } from '../lib/data'
import { topicUnits } from '../lib/curriculum'
import { useProgress } from '../store/progress'
import { Html } from '../components/Jp'
import { UnitCard } from '../components/UnitCard'
import { Button, Card, Loading } from '../components/ui'

export function visibleLearningUnits<T extends { id: string }>(units: readonly T[]): T[] {
  return units.filter((unit) => unit.id === 'b01')
}

export function Units() {
  const { data: index } = useIndex()
  const lastId = useProgress((s) => s.lastPlace?.unitId)
  const [overview, setOverview] = useState(false)
  if (!index) return <Loading />

  const exam = index.exams.find((e) => e.vol === 4)
  const topicEntries = topicUnits(visibleLearningUnits(index.units))

  const visibleTopicCount = topicEntries.length
  const phaseLabels = { foundation: 'Nền tảng giao tiếp', school: 'Ưu tiên · Trường học', 'daily-life': 'Đời sống ở Nhật', n4: 'Vận dụng N4+' } as const

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-[1.75rem] border border-accent/25 bg-surface p-6 shadow-[0_18px_50px_-36px_rgba(49,87,199,0.8)] sm:p-9">
        <div className="absolute -right-10 -top-16 text-[12rem] font-black leading-none text-accent/[0.045]" lang="ja">学</div>
        <div className="relative max-w-3xl"><span className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-accent">{visibleTopicCount} bài đang hoàn thiện</span><h1 className="mt-4 text-3xl font-black tracking-tight text-ink sm:text-5xl">Học để dùng được ở Nhật</h1><p className="mt-3 text-base leading-relaxed text-sub sm:text-lg">Mỗi bài gắn kiến thức N5–N4 vào một cảnh thật. Học mới, gặp lại kiến thức cũ, nghe hội thoại và luyện phản xạ ngay trong cùng chủ đề.</p></div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[0.12em] text-accent">Lộ trình chủ đề</p><h2 className="mt-1 text-2xl font-black text-ink">Bài 1 · Giới thiệu bản thân</h2></div><div className="flex gap-2"><Link to="/review"><Button size="sm"><Repeat size={15} /> Ôn tập</Button></Link>{exam && <Link to={`/exams/${exam.id}`}><Button size="sm" variant="primary"><ClipboardCheck size={16} /> Đề tổng hợp</Button></Link>}</div></div>

      {(['foundation', 'school', 'daily-life', 'n4'] as const).map((phase) => {
        const entries = topicEntries.filter(({ topic }) => topic.phase === phase)
        if (!entries.length) return null
        return <section key={phase}><div className="mb-4 flex items-end justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[0.12em] text-accent">{phase === 'school' ? 'Ưu tiên số 1' : phase === 'daily-life' ? 'Đời sống' : phase === 'n4' ? 'Tăng tốc' : 'Xây nền'}</p><h2 className="mt-1 text-xl font-black text-ink sm:text-2xl">{phaseLabels[phase]}</h2></div><span className="text-sm font-semibold text-sub">{entries.length} bài</span></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{entries.map(({ unit }) => <UnitCard key={unit.id} u={unit} current={unit.id === lastId} />)}</div></section>
      })}

      <div className="flex justify-center"> <Button size="sm" onClick={() => setOverview(!overview)}>{overview ? 'Ẩn' : 'Xem'} bản đồ phủ kiến thức N5–N4</Button></div>
      {overview && <Card className="p-6"><Html html={index.overview.vol4Html} /></Card>}
    </div>
  )
}
