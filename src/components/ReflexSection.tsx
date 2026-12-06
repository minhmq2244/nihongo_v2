import { useEffect, useState } from 'react'
import { Eye, Timer, Volume2 } from 'lucide-react'
import type { ReflexPrompt } from '../types'
import { speak, stopSpeaking } from '../lib/speech'
import { cleanJpText } from '../lib/vocabLookup'
import { Jp } from './Jp'
import { Button, Card, SpeakButton, cx } from './ui'

const REFLEX_SECONDS = 4

export function ReflexSection({ prompts }: { prompts: ReflexPrompt[] }) {
  const [idx, setIdx] = useState(0)
  const [countdown, setCountdown] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)

  const item = prompts[idx]

  useEffect(() => {
    setCountdown(null)
    setRevealed(false)
    return () => stopSpeaking()
  }, [idx, prompts])

  useEffect(() => {
    if (countdown === null) return
    if (countdown <= 0) {
      setCountdown(null)
      setRevealed(true)
      return
    }
    const t = setTimeout(() => setCountdown((c) => (c === null ? null : c - 1)), 1000)
    return () => clearTimeout(t)
  }, [countdown])

  if (!item) return null

  const startReflex = async () => {
    setRevealed(false)
    setCountdown(null)
    stopSpeaking()
    await speak(cleanJpText(item.promptJp), { role: 'A' })
    setCountdown(REFLEX_SECONDS)
  }

  return (
    <Card className="space-y-4 border-accent/35 bg-gradient-to-br from-accent-soft/40 via-surface to-surface">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-accent">
            Luyện phản xạ Nghe – Đáp ({idx + 1}/{prompts.length})
          </p>
          <p className="text-sm text-sub">Nghe câu bất ngờ và bật miệng đáp lại trong {REFLEX_SECONDS} giây trước khi xem gợi ý.</p>
        </div>
        {prompts.length > 1 && (
          <div className="flex gap-1.5">
            <Button size="sm" variant="ghost" disabled={idx === 0} onClick={() => setIdx((x) => x - 1)}>
              ← Câu trước
            </Button>
            <Button size="sm" variant="ghost" disabled={idx + 1 >= prompts.length} onClick={() => setIdx((x) => x + 1)}>
              Câu tiếp →
            </Button>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button variant="primary" onClick={() => void startReflex()}>
          <Volume2 size={17} /> Nghe & Bắt đầu đếm ({REFLEX_SECONDS}s)
        </Button>
        <Button variant="default" onClick={() => setRevealed((r) => !r)}>
          <Eye size={16} /> {revealed ? 'Ẩn gợi ý' : 'Hiện câu hỏi & đáp án'}
        </Button>
        {countdown !== null && (
          <span className={cx('inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-base font-extrabold', countdown <= 2 ? 'bg-bad-soft text-bad' : 'bg-warn-soft text-warn')}>
            <Timer size={16} /> {countdown}s — Nói đáp lại ngay!
          </span>
        )}
      </div>

      {revealed && (
        <div className="space-y-3 border-t border-line pt-3">
          <div className="rounded-xl bg-muted/70 p-3 space-y-1">
            <p className="text-xs font-bold text-sub">{item.speakerLabel ?? 'Câu nghe được'}</p>
            <div className="flex items-start justify-between gap-2">
              <Jp text={item.promptJp} className="text-base sm:text-lg font-semibold" />
              <SpeakButton text={cleanJpText(item.promptJp)} role="A" />
            </div>
            <p className="text-sm text-sub">{item.promptVn}</p>
          </div>

          <div className="rounded-xl border border-ok/40 bg-ok-soft/50 p-3 space-y-1">
            <p className="text-xs font-bold text-ok">Đáp án gợi ý phản xạ nhanh</p>
            <div className="flex items-start justify-between gap-2">
              <Jp text={item.sampleJp} className="text-base sm:text-lg font-bold text-ink" />
              <SpeakButton text={cleanJpText(item.sampleJp)} role="B" />
            </div>
            <p className="text-sm font-medium text-ink/90">{item.sampleVn}</p>
            {item.note && <p className="text-xs text-sub">💡 {item.note}</p>}
          </div>
        </div>
      )}
    </Card>
  )
}
