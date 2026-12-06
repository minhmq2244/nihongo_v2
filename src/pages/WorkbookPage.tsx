import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BookOpenCheck,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  Headphones,
  Play,
  Repeat,
  Search,
  Square,
  Volume2,
} from 'lucide-react'
import {
  WORKBOOK_SETS,
  findTrackByCode,
  getWorkbookStats,
  groupQuestionsByPart,
  type WorkbookQuestion,
  type WorkbookTrack,
} from '../lib/workbook/index'
import { computeTurnGapMs, speak, stopSpeaking, ttsSupported } from '../lib/speech'
import { Jp } from '../components/Jp'
import { Button, Card, Chip, SpeakButton, cx } from '../components/ui'

type LoopMode = 'off' | 'line' | 'track'

function FormattedJp({ text, speakable }: { text: string; speakable?: boolean }) {
  const parts = text.split(/(<u>.*?<\/u>)/g)
  return (
    <span>
      {parts.map((part, idx) => {
        if (part.startsWith('<u>') && part.endsWith('</u>')) {
          return (
            <u key={idx} className="font-bold text-accent decoration-2 underline-offset-4">
              <Jp text={part.slice(3, -4)} speakable={speakable} />
            </u>
          )
        }
        return (
          <Fragment key={idx}>
            <Jp text={part} speakable={speakable} />
          </Fragment>
        )
      })}
    </span>
  )
}

function trackKindLabel(kind: WorkbookTrack['kind']): string {
  switch (kind) {
    case 'cloze':
      return 'Khu A · Nghe điền từ'
    case 'dictation':
      return 'Khu A · Chép chính tả'
    case 'jlpt-task':
      return 'JLPT 問題1 · 課題理解'
    case 'jlpt-point':
      return 'JLPT 問題2 · ポイント理解'
    case 'jlpt-summary':
      return 'JLPT 問題3 · 概要理解'
    case 'jlpt-utterance':
      return 'JLPT 問題4 · 発話表現'
    case 'jlpt-response':
      return 'JLPT 問題5 · 即時応答'
  }
}

export function WorkbookPage() {
  const stats = useMemo(() => getWorkbookStats(), [])
  const [selectedSetId, setSelectedSetId] = useState<string>(WORKBOOK_SETS[0]!.id)
  const [tab, setTab] = useState<'audio' | 'answers'>('audio')
  const [codeQuery, setCodeQuery] = useState('')
  const [sectionFilter, setSectionFilter] = useState<'all' | 'practical' | 'jlpt'>('all')
  const [revealAll, setRevealAll] = useState(false)
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({})
  const [visibleScripts, setVisibleScripts] = useState<Record<string, boolean>>({})

  // Audio playback controls
  const [rate, setRate] = useState<number>(1)
  const [loopMode, setLoopMode] = useState<LoopMode>('off')
  const [playingCode, setPlayingCode] = useState<string | null>(null)
  const [playingLineIdx, setPlayingLineIdx] = useState<number | null>(null)

  const rateRef = useRef(rate)
  const loopRef = useRef(loopMode)
  const tokenRef = useRef<{ cancelled: boolean }>({ cancelled: true })

  useEffect(() => {
    rateRef.current = rate
  }, [rate])
  useEffect(() => {
    loopRef.current = loopMode
  }, [loopMode])

  const stopPlayback = () => {
    tokenRef.current.cancelled = true
    stopSpeaking()
    setPlayingCode(null)
    setPlayingLineIdx(null)
  }

  useEffect(() => () => stopPlayback(), [])

  const currentSet = useMemo(
    () => WORKBOOK_SETS.find((s) => s.id === selectedSetId) ?? WORKBOOK_SETS[0]!,
    [selectedSetId],
  )

  const trackMap = useMemo(() => new Map(currentSet.tracks.map((t) => [t.code, t])), [currentSet])

  const matchedTracks = useMemo(() => {
    const q = codeQuery.trim().toUpperCase()
    if (!q) return []
    const hits: Array<{ setId: string; setTitle: string; track: WorkbookTrack }> = []
    for (const s of WORKBOOK_SETS) {
      for (const t of s.tracks) {
        if (t.code.toUpperCase().includes(q) || t.title.toUpperCase().includes(q)) {
          hits.push({ setId: s.id, setTitle: s.title, track: t })
        }
      }
    }
    return hits.slice(0, 8)
  }, [codeQuery])

  const playTrack = async (track: WorkbookTrack, startIdx = 0) => {
    if (playingCode === track.code && startIdx === 0 && playingLineIdx !== null) {
      stopPlayback()
      return
    }
    stopPlayback()
    const token = { cancelled: false }
    tokenRef.current = token
    setPlayingCode(track.code)

    const items = [
      ...track.lines.map((l) => ({ text: l.jp, role: l.role })),
      ...(track.questionJp ? [{ text: track.questionJp, role: 'A' as const }] : []),
    ]

    let idx = startIdx
    while (!token.cancelled && idx < items.length) {
      setPlayingLineIdx(idx)
      const item = items[idx]!
      await speak(item.text, { role: item.role, rate: rateRef.current })
      if (token.cancelled) break

      if (loopRef.current === 'line') {
        await new Promise((r) => setTimeout(r, 900))
        continue
      }

      if (idx + 1 < items.length) {
        const next = items[idx + 1]!
        const gap = computeTurnGapMs(item.text, next.text, item.role === next.role)
        if (gap > 0) await new Promise((r) => setTimeout(r, gap))
        idx += 1
      } else if (loopRef.current === 'track') {
        await new Promise((r) => setTimeout(r, 1200))
        idx = 0
      } else {
        break
      }
    }

    if (!token.cancelled) {
      setPlayingCode(null)
      setPlayingLineIdx(null)
    }
  }

  const jumpToTrack = (setId: string, track: WorkbookTrack) => {
    setSelectedSetId(setId)
    setTab('audio')
    setCodeQuery('')
    void playTrack(track, 0)
  }

  const toggleCardReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const filteredQuestions = useMemo(() => {
    if (sectionFilter === 'all') return currentSet.questions
    return currentSet.questions.filter((q) => q.section === sectionFilter)
  }, [currentSet, sectionFilter])

  const groupedParts = useMemo(() => groupQuestionsByPart(filteredQuestions), [filteredQuestions])

  const n5Sets = WORKBOOK_SETS.filter((s) => s.group === 'n5-review')
  const n4Sets = WORKBOOK_SETS.filter((s) => s.group === 'n4-topic')
  const pdfUrl = `${import.meta.env.BASE_URL}downloads/nihon-app-workbook-500.pdf`

  const cycleLoop = () => {
    setLoopMode((m) => (m === 'off' ? 'line' : m === 'line' ? 'track' : 'off'))
  }

  return (
    <div className="space-y-6 pb-12">
      <Link to="/exams" className="inline-flex items-center gap-1 text-base font-semibold text-sub hover:text-accent">
        ← Về trang Kiểm tra
      </Link>

      {/* Hero Header + PDF Download */}
      <Card className="p-5 sm:p-7 border-accent/30 bg-gradient-to-br from-accent-soft/45 via-card to-surface">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-0.5 text-xs font-extrabold uppercase tracking-wider text-white">
              <BookOpenCheck className="w-3.5 h-3.5" />
              Kho Bài Tập Lớn · {stats.totalQuestions} Câu · 16 Mondai JLPT
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-ink">
              Tài Liệu PDF 564+ Câu & Nghe Mã Bài · Đối Chiếu Đáp Án
            </h1>
            <p className="text-sm sm:text-base text-sub">
              Tải bản PDF in trên giấy A4 (đủ dòng kẻ viết tay &amp; bài đọc hiểu dài chuẩn thực tế, 0 lộ đáp án). Khi gặp huy hiệu{' '}
              <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-bold text-accent">🔊 WB-...</code> trên PDF, bấm nghe trực tiếp tại đây và đối chiếu đáp án + script sau khi làm xong.
            </p>
          </div>

          <a
            href={pdfUrl}
            download="nihon-app-workbook-500.pdf"
            className="inline-flex items-center gap-2 rounded-2xl bg-accent px-5 py-3 text-sm sm:text-base font-extrabold text-white shadow-md hover:opacity-95 transition shrink-0"
          >
            <Download className="w-4 h-4" />
            Tải PDF A4 ({stats.totalQuestions} câu)
          </a>
        </div>

        {/* Audio Code Quick Lookup */}
        <div className="mt-5 pt-4 border-t border-line/70 space-y-2.5">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-sub absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={codeQuery}
              onChange={(e) => setCodeQuery(e.target.value)}
              placeholder="Nhập nhanh Mã bài nghe trên PDF (VD: WB-CD01-L03, CD02-L01)..."
              className="w-full rounded-xl border border-line bg-card pl-10 pr-4 py-2 text-sm text-ink focus:border-accent focus:outline-none"
            />
          </div>
          {matchedTracks.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {matchedTracks.map(({ setId, track }) => (
                <button
                  key={track.code}
                  type="button"
                  onClick={() => jumpToTrack(setId, track)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-accent/40 bg-card px-3 py-1.5 text-xs font-bold text-ink hover:bg-accent-soft transition cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5 text-accent" />
                  <span className="text-accent">{track.code}</span>
                  <span className="text-sub">· {track.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </Card>

      {/* 12-Set Selector */}
      <div className="space-y-3">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-sub mb-2">
            Phần 1 · Tổng ôn nhanh N5 (Bài 1–15)
          </p>
          <div className="flex flex-wrap gap-2">
            {n5Sets.map((s) => (
              <Chip
                key={s.id}
                active={s.id === currentSet.id}
                onClick={() => {
                  stopPlayback()
                  setSelectedSetId(s.id)
                  setRevealAll(false)
                  setRevealedIds({})
                }}
              >
                {s.badge.replace('Bộ đề Ôn ', '')} · {s.unitRefs.join('–').toUpperCase()} ({s.questions.length}c)
              </Chip>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-sub mb-2">
            Phần 2 · Thực chiến Đời sống & N4 (Chủ đề 1–9)
          </p>
          <div className="flex flex-wrap gap-2">
            {n4Sets.map((s, idx) => (
              <Chip
                key={s.id}
                active={s.id === currentSet.id}
                onClick={() => {
                  stopPlayback()
                  setSelectedSetId(s.id)
                  setRevealAll(false)
                  setRevealedIds({})
                }}
              >
                CĐ {idx + 1} · {s.title.split('·')[1]?.trim() ?? s.title}
              </Chip>
            ))}
          </div>
        </div>
      </div>

      {/* Selected Set Banner & Mode Switcher */}
      <Card className="p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-accent">{currentSet.badge}</span>
            <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-ink">{currentSet.title}</h2>
            <p className="text-sm text-sub mt-0.5">{currentSet.subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Chip active={tab === 'audio'} onClick={() => setTab('audio')}>
              <span className="inline-flex items-center gap-1.5">
                <Headphones className="w-4 h-4" /> Nghe theo Mã bài ({currentSet.tracks.length})
              </span>
            </Chip>
            <Chip
              active={tab === 'answers'}
              onClick={() => {
                stopPlayback()
                setTab('answers')
              }}
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Đáp án, Giải thích & Script ({currentSet.questions.length})
              </span>
            </Chip>
          </div>
        </div>

        {/* Speed & Loop Controls for Audio Tab */}
        {tab === 'audio' && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
              <span className="font-bold text-sub">Tốc độ đọc:</span>
              {[0.75, 0.9, 1, 1.15].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRate(r)}
                  className={cx(
                    'rounded-lg px-2.5 py-1 text-xs font-bold transition cursor-pointer',
                    rate === r ? 'bg-accent text-white' : 'bg-card text-sub hover:text-ink border border-line',
                  )}
                >
                  {r}x
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <Button size="sm" onClick={cycleLoop} className="inline-flex items-center gap-1.5">
                <Repeat className="w-3.5 h-3.5" />
                {loopMode === 'off' ? 'Lặp: Tắt' : loopMode === 'line' ? 'Lặp: 1 câu' : 'Lặp: Cả bài'}
              </Button>
              {playingCode && (
                <Button size="sm" variant="ghost" onClick={stopPlayback}>
                  Dừng phát
                </Button>
              )}
            </div>
          </div>
        )}
      </Card>

      {/* TAB 1: AUDIO CODE PLAYER */}
      {tab === 'audio' && (
        <div className="space-y-3">
          {!ttsSupported() && (
            <Card className="p-4 border-warn bg-warn-soft/30 text-sm text-ink">
              Trình duyệt hiện tại chưa hỗ trợ phát giọng nói Web Speech API. Hãy mở bằng Microsoft Edge hoặc Chrome để nghe audio tiếng Nhật tự nhiên nhất.
            </Card>
          )}
          {currentSet.tracks.map((track) => {
            const isPlaying = playingCode === track.code
            const scriptOpen = Boolean(visibleScripts[track.code])
            return (
              <Card
                key={track.code}
                className={cx('p-5 transition', isPlaying && 'border-accent ring-1 ring-accent bg-accent-soft/15')}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-accent px-2.5 py-0.5 font-mono text-xs font-extrabold text-white">
                        {track.code}
                      </span>
                      <span className="rounded-lg bg-muted px-2.5 py-0.5 text-xs font-bold text-sub">
                        {trackKindLabel(track.kind)}
                      </span>
                      <span className="text-xs font-semibold text-sub">
                        · Câu {track.questionNumbers.join(', ')} trên PDF
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-ink">{track.title}</h3>
                    <p className="text-sm text-sub">{track.introVi}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <Button
                      size="sm"
                      onClick={() =>
                        setVisibleScripts((prev) => ({ ...prev, [track.code]: !prev[track.code] }))
                      }
                      className="inline-flex items-center gap-1.5"
                    >
                      {scriptOpen ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      {scriptOpen ? 'Ẩn Script' : 'Xem Script'}
                    </Button>
                    <Button
                      variant={isPlaying ? 'default' : 'primary'}
                      disabled={!ttsSupported()}
                      onClick={() => void playTrack(track, 0)}
                      className="inline-flex items-center gap-2"
                    >
                      {isPlaying ? (
                        <>
                          <Square className="w-4 h-4 fill-current" /> Dừng
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 fill-current" /> Nghe bài
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                {isPlaying && playingLineIdx !== null && (
                  <p className="mt-2 text-xs font-bold text-accent">
                    🔊 Đang đọc lượt {playingLineIdx + 1}/{track.lines.length + (track.questionJp ? 1 : 0)} (Tốc độ {rate}x)
                  </p>
                )}

                {scriptOpen && (
                  <div className="mt-4 space-y-2 border-t border-line pt-3">
                    {track.lines.map((line, li) => (
                      <div
                        key={li}
                        className={cx(
                          'flex items-start gap-2 rounded-xl px-3 py-2 text-sm',
                          isPlaying && playingLineIdx === li ? 'bg-accent-soft border border-accent/40' : 'bg-surface',
                        )}
                      >
                        <button
                          type="button"
                          onClick={() => void playTrack(track, li)}
                          title="Phát từ dòng này"
                          className="mt-0.5 text-accent hover:opacity-80 cursor-pointer shrink-0"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                        <div className="flex-1">
                          <p className="font-semibold text-ink">
                            <span className="text-accent mr-1.5">{line.name}:</span>
                            <Jp text={line.jp} speakable />
                          </p>
                          <p className="text-xs text-sub mt-0.5">{line.vi}</p>
                        </div>
                      </div>
                    ))}
                    {track.questionJp && (
                      <div className="rounded-xl bg-violet-soft/40 px-3 py-2 text-sm">
                        <p className="font-bold text-ink">
                          <span className="text-violet mr-1.5">Câu hỏi băng:</span>
                          <Jp text={track.questionJp} speakable />
                        </p>
                        {track.questionVi && <p className="text-xs text-sub mt-0.5">{track.questionVi}</p>}
                      </div>
                    )}
                  </div>
                )}
              </Card>
            )
          })}
        </div>
      )}

      {/* TAB 2: ANSWERS, EXPLANATIONS & SCRIPTS */}
      {tab === 'answers' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <Chip active={sectionFilter === 'all'} onClick={() => setSectionFilter('all')}>
                Tất cả ({currentSet.questions.length})
              </Chip>
              <Chip active={sectionFilter === 'practical'} onClick={() => setSectionFilter('practical')}>
                Khu A · Nghe, Viết &amp; Đọc ({currentSet.questions.filter((q) => q.section === 'practical').length})
              </Chip>
              <Chip active={sectionFilter === 'jlpt'} onClick={() => setSectionFilter('jlpt')}>
                Khu B · 16 Mondai JLPT ({currentSet.questions.filter((q) => q.section === 'jlpt').length})
              </Chip>
            </div>

            <Button
              size="sm"
              onClick={() => setRevealAll((v) => !v)}
              className="inline-flex items-center gap-1.5"
            >
              {revealAll ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              {revealAll ? 'Ẩn tất cả đáp án' : 'Hiện tất cả đáp án'}
            </Button>
          </div>

          {groupedParts.map((part) => (
            <div key={part.label} className="space-y-3">
              <div className="rounded-xl bg-muted/70 border-l-4 border-accent px-4 py-2">
                <h3 className="text-sm sm:text-base font-extrabold text-ink">{part.label}</h3>
              </div>

              {part.items.map((q: WorkbookQuestion) => {
                const open = revealAll || Boolean(revealedIds[q.id])
                const track = q.trackCode ? trackMap.get(q.trackCode) : undefined
                return (
                  <Card key={q.id} className="p-4 sm:p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-lg bg-accent-soft px-2.5 py-0.5 text-xs font-extrabold text-accent">
                          Câu {q.num}
                        </span>
                        {q.trackCode && (
                          <button
                            type="button"
                            onClick={() => {
                              const found = findTrackByCode(q.trackCode!)
                              if (found) void playTrack(found.track, 0)
                            }}
                            className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-2.5 py-0.5 font-mono text-xs font-bold text-ink hover:border-accent cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5 text-accent" />
                            {q.trackCode}
                          </button>
                        )}
                      </div>

                      <Button size="sm" variant="ghost" onClick={() => toggleCardReveal(q.id)}>
                        {open ? 'Ẩn đáp án' : 'Xem đáp án & giải thích'}
                      </Button>
                    </div>

                    {q.subPrompt && <p className="text-xs font-semibold text-warn">📌 {q.subPrompt}</p>}

                    <div className="text-base sm:text-lg font-semibold text-ink">
                      <FormattedJp text={q.prompt} />
                    </div>

                    {q.passage && (
                      <details
                        open={q.kind === 'read-practical' ? true : undefined}
                        className="rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm"
                      >
                        <summary className="cursor-pointer font-bold text-accent">
                          📄 Xem bài đọc / bảng thông tin: {q.passage.title}
                        </summary>
                        <div className="mt-2 space-y-2">
                          <div className="space-y-1.5 leading-relaxed text-ink">
                            {q.passage.bodyJp
                              .split(/\n+/)
                              .filter((p) => p.trim().length > 0)
                              .map((p, pi) => (
                                <p key={pi}>
                                  <Jp text={p} speakable />
                                </p>
                              ))}
                          </div>
                          {q.passage.tableRows && (
                            <div className="grid gap-1 text-xs">
                              {q.passage.tableRows.map(([c1, c2], ri) => (
                                <div key={ri} className="flex justify-between gap-3 rounded bg-card px-2.5 py-1.5 border border-line">
                                  <span className="font-bold">{c1}</span>
                                  <span className="text-sub text-right">{c2}</span>
                                </div>
                              ))}
                            </div>
                          )}
                          <div className="space-y-1 text-xs text-sub border-t border-line pt-1.5">
                            {q.passage.bodyVi
                              .split(/\n+/)
                              .filter((p) => p.trim().length > 0)
                              .map((p, pi) => (
                                <p key={pi}>{p}</p>
                              ))}
                          </div>
                        </div>
                      </details>
                    )}

                    {open && (
                      <div className="space-y-2.5 rounded-xl border border-ok/40 bg-ok-soft/25 p-3.5 text-sm">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-xs font-extrabold uppercase tracking-wider text-ok block">
                              Đáp án chuẩn
                            </span>
                            <p className="mt-0.5 text-base sm:text-lg font-bold text-ink">
                              <Jp text={q.answer} speakable />
                            </p>
                          </div>
                          <SpeakButton text={q.answer} />
                        </div>

                        {q.altAnswers && q.altAnswers.length > 0 && (
                          <p className="text-xs text-sub">
                            <strong>Cách viết / đọc khác hợp lệ:</strong>{' '}
                            {q.altAnswers.map((a, ai) => (
                              <span key={ai} className="mr-2">
                                <Jp text={a} speakable />
                              </span>
                            ))}
                          </p>
                        )}

                        {q.options && q.options.length > 0 && (
                          <div className="grid gap-1.5 sm:grid-cols-2 pt-1">
                            {q.options.map((opt, oi) => (
                              <div
                                key={oi}
                                className={cx(
                                  'rounded-lg px-2.5 py-1.5 text-xs sm:text-sm border',
                                  q.answerIndex === oi
                                    ? 'border-ok bg-ok-soft/60 font-bold text-ink'
                                    : 'border-line bg-card/70 text-sub',
                                )}
                              >
                                <span className="font-bold mr-1.5">{oi + 1}.</span>
                                <Jp text={opt} speakable />
                              </div>
                            ))}
                          </div>
                        )}

                        <p className="text-sm text-ink pt-1 border-t border-ok/20">
                          <span className="font-bold text-accent">Giải thích: </span>
                          {q.explainVi}
                        </p>

                        {track && (
                          <details className="rounded-lg border border-line bg-card/85 px-3 py-2 text-xs sm:text-sm">
                            <summary className="cursor-pointer font-bold text-accent">
                              🎧 Đối chiếu Script Nhật – Việt ({track.code})
                            </summary>
                            <div className="mt-2 space-y-1.5">
                              {track.lines.map((l, li) => (
                                <div key={li} className="rounded bg-surface px-2.5 py-1.5">
                                  <p className="font-medium text-ink">
                                    <span className="font-bold text-accent mr-1">{l.name}:</span>
                                    <Jp text={l.jp} speakable />
                                  </p>
                                  <p className="text-xs text-sub">{l.vi}</p>
                                </div>
                              ))}
                              {track.questionJp && (
                                <div className="rounded bg-accent-soft/40 px-2.5 py-1.5">
                                  <p className="font-semibold text-ink">
                                    <span className="font-bold text-accent mr-1">Câu hỏi:</span>
                                    <Jp text={track.questionJp} speakable />
                                  </p>
                                  {track.questionVi && <p className="text-xs text-sub">{track.questionVi}</p>}
                                </div>
                              )}
                            </div>
                          </details>
                        )}
                      </div>
                    )}
                  </Card>
                )
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
