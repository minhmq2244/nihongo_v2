import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { unitLabel } from '../lib/data'
import { topicOfUnit } from '../lib/curriculum'
import { useUnitProgress } from '../lib/progressInfo'
import type { UnitMeta } from '../types'
import { Jp } from './Jp'
import { ProgressBar, cx } from './ui'

export function UnitCard({ u, current }: { u: UnitMeta; current: boolean }) {
  const { ratio } = useUnitProgress(u.id)
  const topic = topicOfUnit(u.id)
  const status = ratio >= 0.85 ? 'done' : ratio > 0 || current ? 'doing' : 'todo'
  return (
    <Link to={`/learning-path/${u.id}`}>
      <div
        className={cx(
          'h-full rounded-2xl border bg-surface p-5 transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-18px_rgba(49,87,199,0.65)] sm:p-6',
          status === 'done' && 'border-ok/60',
          status === 'doing' && 'border-2 border-accent shadow-sm',
          status === 'todo' && 'border-line',
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-[0.12em] text-accent">{unitLabel(u)}</span>
          <span className={cx('rounded-lg px-2.5 py-1 text-xs font-bold', status === 'done' && 'bg-ok-soft text-ok', status === 'doing' && 'bg-accent-soft text-accent', status === 'todo' && 'bg-muted text-sub')}>
            {status === 'done' ? <span className="flex items-center gap-1.5"><CheckCircle2 size={13} /> Hoàn thành</span> : status === 'doing' ? 'Đang học' : 'Chưa học'}
          </span>
        </div>
        <p className="mt-3 text-xl font-black leading-snug text-ink sm:text-2xl">{topic?.topic ?? u.subtitle}</p>
        <p className="mt-1 text-sm font-medium text-sub"><Jp text={u.title} /> · {topic?.situation ?? u.subtitle}</p>
        {topic && <div className="mt-3 flex flex-wrap gap-1.5">{topic.tags.map((tag) => <span key={tag} className="rounded-md bg-muted px-2 py-0.5 text-[11px] font-bold text-sub">{tag}</span>)}</div>}
        <p className="mt-3 text-sm leading-relaxed text-sub">{topic?.outcome ?? 'Học từ vựng, Kanji, ngữ pháp và luyện theo ngữ cảnh.'}</p>
        <ProgressBar value={ratio} className="mt-4 h-2" />
      </div>
    </Link>
  )
}
