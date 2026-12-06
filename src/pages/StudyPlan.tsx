import { useMemo, useState, type ComponentType } from 'react'
import { CalendarDays, CheckCircle2, Clock3, Headphones, MessageCircle, Target, type LucideProps } from 'lucide-react'
import { DAILY_BLOCKS, getWeekPlan, type StudyBlockKind } from '../lib/studyPlan'
import { Button, Card, Chip, cx } from '../components/ui'

const BLOCK_STYLES: Record<StudyBlockKind, string> = {
  review: 'border-amber-300/70 bg-amber-50/70 dark:border-amber-800 dark:bg-amber-950/20',
  new: 'border-accent/30 bg-accent-soft/40',
  speaking: 'border-emerald-300/70 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/20',
  jlpt: 'border-violet-300/70 bg-violet-50/70 dark:border-violet-800 dark:bg-violet-950/20',
  light: 'border-sky-300/70 bg-sky-50/70 dark:border-sky-800 dark:bg-sky-950/20',
  break: 'border-line bg-muted',
}

const BLOCK_ICONS: Record<StudyBlockKind, ComponentType<LucideProps>> = {
  review: RepeatIcon,
  new: Target,
  speaking: MessageCircle,
  jlpt: CheckCircle2,
  light: Headphones,
  break: Clock3,
}

function RepeatIcon(props: LucideProps) {
  return <Clock3 {...props} />
}

export function StudyPlan() {
  const [week, setWeek] = useState(1)
  const [day, setDay] = useState(1)
  const plan = getWeekPlan(week)
  const selectedDay = plan.days[day - 1] ?? plan.days[0]!
  const progress = useMemo(() => ((week - 1) * 7 + day) / 56, [week, day])

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-accent/25 bg-gradient-to-br from-accent-soft via-surface to-cta/10 p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              <CalendarDays size={14} /> Lộ trình tăng tốc 8 tuần
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Học mới, ôn cũ, nói được mỗi ngày</h1>
            <p className="mt-2 max-w-3xl text-base font-medium leading-relaxed text-sub sm:text-lg">
              Mỗi ngày có ôn nền theo chủ đề, bài học mới theo thứ tự, nghe–nói theo ngữ cảnh và luyện JLPT. Trường học đi trước, konbini theo sau.
            </p>
          </div>
          <div className="min-w-44 rounded-2xl border border-line bg-surface/80 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-sub">Tiến độ kế hoạch</p>
            <p className="mt-1 text-3xl font-extrabold text-accent">Tuần {week}/8</p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-accent" style={{ width: `${progress * 100}%` }} /></div>
            <p className="mt-2 text-sm font-medium text-sub">Ngày {day}/7 · 5–6 giờ học thực sự</p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <Card className="h-fit p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-sub"><Target size={17} className="text-accent" /> Chọn chặng học</div>
          <div className="space-y-1.5">
            {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => {
              const item = getWeekPlan(n)
              return <button key={n} type="button" onClick={() => { setWeek(n); setDay(1) }} className={cx('w-full rounded-xl px-3 py-2.5 text-left transition', week === n ? 'bg-accent text-white' : 'text-ink hover:bg-muted')}>
                <span className="block text-xs font-bold opacity-75">TUẦN {n}</span><span className="font-semibold">{item.title}</span>
              </button>
            })}
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div><p className="text-sm font-bold uppercase tracking-wider text-accent">Tuần {week} · {plan.focus}</p><h2 className="mt-1 text-2xl font-extrabold text-ink">{plan.title}</h2><p className="mt-1 text-sub">Đầu ra: {plan.outcome}</p></div>
              <div className="flex gap-1.5">{plan.days.map((d) => <Chip key={d.day} active={day === d.day} onClick={() => setDay(d.day)} className="px-3 py-1.5 text-sm">Ngày {d.day}</Chip>)}</div>
            </div>
          </Card>

          <Card className="p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4"><div><p className="text-sm font-bold uppercase tracking-wider text-accent">Ngày {selectedDay.day}</p><h2 className="text-xl font-extrabold text-ink">{selectedDay.title}</h2></div><Button size="sm" variant="ok"><CheckCircle2 size={15} /> Đánh dấu ngày học</Button></div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {DAILY_BLOCKS.map((block) => { const Icon = BLOCK_ICONS[block.kind]; return <div key={block.time} className={cx('rounded-2xl border p-4', BLOCK_STYLES[block.kind])}><div className="flex items-start gap-3"><div className="rounded-xl bg-surface/80 p-2 text-accent"><Icon size={18} /></div><div><p className="text-xs font-bold uppercase tracking-wider text-sub">{block.time}</p><h3 className="mt-1 font-bold text-ink">{block.title}</h3><p className="mt-1 text-sm leading-relaxed text-sub">{block.detail}</p></div></div></div> })}
            </div>
          </Card>

          <Card className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
            <div><p className="text-sm font-bold uppercase tracking-wider text-amber-600">Ôn nền hôm nay</p><p className="mt-1 text-base font-semibold text-ink">{selectedDay.review}</p></div>
            <div><p className="text-sm font-bold uppercase tracking-wider text-accent">Bài học chính</p><p className="mt-1 text-base font-semibold text-ink">{selectedDay.newLesson}</p></div>
            <div><p className="text-sm font-bold uppercase tracking-wider text-emerald-600">Nghe – nói ngữ cảnh</p><p className="mt-1 text-base font-semibold text-ink">{selectedDay.conversation}</p></div>
            <div><p className="text-sm font-bold uppercase tracking-wider text-violet-600">Điểm kiểm tra</p><p className="mt-1 text-base font-semibold text-ink">{selectedDay.checkpoint}</p></div>
          </Card>
        </div>
      </section>
    </div>
  )
}
