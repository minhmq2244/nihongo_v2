import { ArrowRight, BookOpen, CheckCircle2, ClipboardCheck, Clock3, MessageCircle, Repeat, Target } from 'lucide-react'
import { useIndex } from '../lib/data'
import { currentStage, LEARNING_STAGES, stageExists, stageProgress, type LearningStage } from '../lib/learningPath'
import { useProgress } from '../store/progress'
import { Card, Loading, ProgressBar, cx } from '../components/ui'

const icons = { review: Repeat, bridge: BookOpen, context: MessageCircle, exam: ClipboardCheck }

const WEEK_PLAN = [
  ['Kiến thức mới', 'Từ vựng · Kanji · ngữ pháp theo cụm', '90 phút'],
  ['Nghe chủ động', 'Nghe có transcript rồi ẩn transcript', '90 phút'],
  ['Hội thoại & shadowing', 'Nhập vai, bắt nhịp, nói đuổi theo', '90 phút'],
  ['Tham chiếu học lại', 'Ôn từ, Kanji, ngữ pháp và câu cũ trong ngữ cảnh mới', '60 phút'],
  ['Chốt phiên', 'Xem lại ghi chú và chọn phần cần quay lại', '30 phút'],
] as const

function StageCard({ stage, progress }: { stage: LearningStage; progress: ReturnType<typeof stageProgress> }) {
  const Icon = icons[stage.kind]
  return (
    <Card className={cx('h-full p-5 sm:p-6', stage.kind === 'context' && 'border-accent/35 bg-accent-soft/20')}>
      <div className="flex items-start justify-between gap-3">
        <span className={cx('rounded-xl p-2.5', stage.kind === 'context' ? 'bg-accent text-white' : 'bg-muted text-accent')}><Icon size={20} /></span>
        <span className="text-xs font-bold uppercase tracking-wider text-sub">{stage.kind === 'review' ? 'Ôn chọn lọc' : stage.kind === 'bridge' ? 'Cầu nối N5' : stage.kind === 'context' ? 'Học theo ngữ cảnh' : 'Checkpoint'}</span>
      </div>
      <h2 className="mt-4 text-xl font-extrabold text-ink">{stage.title}</h2>
      <p className="mt-1 text-sm leading-relaxed text-sub">{stage.subtitle}</p>
      <p className="mt-3 text-sm font-semibold text-ink">Đầu ra: {stage.outcome}</p>
      {stage.unitIds.length > 0 && <><ProgressBar value={progress} className="mt-4 h-2.5" /><p className="mt-1 text-xs font-medium text-sub">{Math.round(progress * 100)}% đã chạm nội dung</p></>}
      <div className="mt-4 flex flex-wrap gap-2">
        {stage.links.map((link) => <a key={link.to} href={`#${link.to}`} className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-3 py-1.5 text-sm font-semibold text-accent hover:border-accent"><span>{link.label}</span><ArrowRight size={14} /></a>)}
      </div>
    </Card>
  )
}

export function LearningPath() {
  const { data: index } = useIndex()
  const sets = useProgress((state) => state.sets)
  const visited = useProgress((state) => state.visited)
  const progress = { sets, visited } as const
  if (!index) return <Loading />
  const next = currentStage(progress)
  const available = LEARNING_STAGES.filter((stage) => stageExists(index, stage) || stage.kind === 'exam')

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-[1.75rem] border border-accent/25 bg-surface p-6 shadow-[0_18px_50px_-36px_rgba(49,87,199,0.8)] sm:p-9">
        <div className="absolute -right-12 -top-20 text-[14rem] font-black leading-none text-accent/[0.045]" lang="ja">道</div>
        <div className="relative max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-accent"><Target size={14} /> Lộ trình học chính</span>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-ink sm:text-5xl">Học theo tình huống. Nhớ bằng phản xạ.</h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-sub sm:text-lg">Bạn sẽ đi từ nền tảng N5 đến N4 qua những cảnh thật ở trường, konbini và đời sống. Mỗi chặng kết hợp học mới, ôn cũ, nghe và nói — không biến việc học thành một danh sách rời rạc.</p>
          <div className="mt-6 flex flex-wrap gap-2 text-sm font-semibold text-sub"><span className="rounded-lg bg-muted px-3 py-1.5">N5 → N4+</span><span className="rounded-lg bg-muted px-3 py-1.5">Nghe · nói · đọc</span><span className="rounded-lg bg-muted px-3 py-1.5">Học không khóa bài</span></div>
        </div>
      </section>

      <Card className="border-accent/35 bg-accent-soft/35 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4"><div className="flex items-start gap-3"><span className="rounded-xl bg-accent p-2.5 text-white"><ArrowRight size={20} /></span><div><p className="text-xs font-bold uppercase tracking-[0.12em] text-accent">Nên học tiếp</p><h2 className="mt-1 text-2xl font-black text-ink">{next.title}</h2><p className="mt-1 text-sm text-sub">{next.subtitle}</p></div></div><a href={`#${next.links[0]?.to ?? '/review'}`} className="inline-flex items-center gap-2 rounded-xl bg-cta px-4 py-2.5 text-sm font-bold text-on-cta shadow-sm transition hover:-translate-y-0.5">Bắt đầu chặng này <ArrowRight size={16} /></a></div>
      </Card>

      <section className="grid gap-4 lg:grid-cols-[1.15fr_.85fr]">
        <Card className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3"><div><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-accent"><Clock3 size={14} /> Lịch học 42 giờ/tuần</p><h2 className="mt-1 text-xl font-black text-ink">Mỗi ngày 6 giờ, học theo nhịp</h2><p className="mt-1 text-sm leading-relaxed text-sub">Đây là lịch gợi ý, không khóa bài và không biến tiến độ thành điểm số.</p></div><span className="rounded-xl bg-muted px-3 py-2 text-sm font-black text-accent">6h × 7 ngày</span></div>
          <div className="mt-4 space-y-2">{WEEK_PLAN.map(([title, detail, duration], index) => <div key={title} className="flex items-center gap-3 rounded-xl border border-line bg-muted/30 px-3 py-2.5"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent text-xs font-black text-white">{index + 1}</span><div className="min-w-0 flex-1"><p className="font-bold text-ink">{title}</p><p className="truncate text-xs text-sub">{detail}</p></div><span className="shrink-0 text-xs font-bold text-accent">{duration}</span></div>)}</div>
        </Card>
        <Card className="p-5 sm:p-6">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-accent">Timeline mục tiêu</p><h2 className="mt-1 text-xl font-black text-ink">Trường học → Konbini → N4+</h2>
          <div className="mt-4 space-y-0">{[['01', 'Bài 1–3', 'Ôn nền trong ngữ cảnh trường học', 'Đang mở'], ['02', 'Bài 4–10', 'Giao tiếp giáo viên và bạn cùng lớp', 'Tiếp theo'], ['03', 'Bài 11–16', 'Vào konbini và mua sắm theo quy trình', 'Sau trường học'], ['04', 'Bài 17+', 'Củng cố N4 và mở rộng tình huống', 'Về đích']].map(([step, title, detail, status], index, items) => <div key={title} className="relative flex gap-3 pb-4 last:pb-0"><div className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-black text-white">{step}</div>{index < items.length - 1 && <span className="absolute left-3.5 top-7 h-full w-px bg-accent/25" />}<div><p className="font-bold text-ink">{title} <span className="ml-1 rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-bold text-accent">{status}</span></p><p className="mt-0.5 text-xs text-sub">{detail}</p></div></div>)}</div>
        </Card>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        {available.map((stage, index) => <div key={stage.id} className="relative"><span className="absolute -left-3 top-6 z-10 hidden h-6 w-6 items-center justify-center rounded-full border-4 border-bg bg-accent text-[10px] font-black text-white lg:flex">{index + 1}</span><StageCard stage={stage} progress={stageProgress(stage, progress)} /></div>)}
      </div>

      <Card className="p-5 sm:p-6"><div className="flex items-start gap-3"><CheckCircle2 className="mt-0.5 shrink-0 text-ok" size={20} /><div><h2 className="font-bold text-ink">Cách học mỗi chặng</h2><p className="mt-1 text-sm leading-relaxed text-sub">Mở Lý thuyết để hiểu → Luyện nghe để nhận ra → Luyện nói để bật câu → Hội thoại để nhập vai → Kiểm tra để biết lỗ hổng. Từ mới ngoài bài chỉ xem ở lớp mở rộng, không biến thành danh sách bắt buộc.</p></div></div></Card>
    </div>
  )
}
