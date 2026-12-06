import { Fragment, useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Award, BookOpenCheck, CheckCircle2, Clock, Download, Headphones, Play, Square, XCircle } from 'lucide-react'
import { VOL_NAMES, useExam, useIndex } from '../lib/data'
import { JLPT_N4_MOCKS, scoreJlptMock, type JlptMockExam, type JlptSectionKey } from '../lib/jlptMockData'
import { computeTurnGapMs, playLines, stopSpeaking, ttsSupported } from '../lib/speech'
import { useProgress } from '../store/progress'
import { SourceExerciseView, computeResult } from '../components/SourceExercise'
import { Html, Jp } from '../components/Jp'
import { Button, Card, Loading, cx } from '../components/ui'

function PromptText({ text, className }: { text: string; className?: string }) {
  const parts = text.split(/(<u>.*?<\/u>)/g)
  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('<u>') && part.endsWith('</u>')) {
          const inner = part.slice(3, -4)
          return (
            <u key={idx} className="font-bold text-accent decoration-2 underline-offset-4">
              <Jp text={inner} />
            </u>
          )
        }
        return (
          <Fragment key={idx}>
            <Jp text={part} />
          </Fragment>
        )
      })}
    </span>
  )
}

function formatSec(sec: number): string {
  const s = Math.max(0, sec)
  const m = Math.floor(s / 60)
  const r = s % 60
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`
}

export function ExamList() {
  const { data: index } = useIndex()
  const tests = useProgress((s) => s.tests)
  if (!index) return <Loading />
  return (
    <div className="space-y-10">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">Đề kiểm tra tổng hợp</h1>
          <p className="mt-2 text-base sm:text-lg text-sub font-medium">
            Mỗi Tập có một đề tổng hợp. Kiểm tra cuối từng bài nằm trong tab “Kiểm tra cuối bài” của bài đó.
          </p>
        </div>

        <Card className="p-5 sm:p-6 bg-indigo-50/60 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-900">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-200">
                  <BookOpenCheck className="w-3.5 h-3.5" />
                  Tài liệu in A4 &amp; Nghe mã bài
                </span>
                <span className="text-xs font-medium text-ink-muted">12 bộ đề · 564 câu · 84 track nghe</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-ink">
                Bộ Tài Liệu Ôn Luyện Lớn (564 Câu) — PDF A4 + Đáp Án &amp; Script Trực Quan
              </h2>
              <p className="text-sm text-ink-muted max-w-2xl">
                Tập trung Nghe chép chính tả, Điền hội thoại thực chiến, Chia thể, Đọc hiểu thực chiến và đầy đủ 16 Mondai chuẩn JLPT N5–N4. In PDF để tự làm trên giấy, sau đó bấm nghe theo mã bài và đối chiếu đáp án trên web.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={`${import.meta.env.BASE_URL}downloads/nihon-app-workbook-500.pdf`}
                download="nihon-app-workbook-500.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-edge bg-surface text-ink hover:bg-surface-muted transition-colors"
              >
                <Download className="w-4 h-4" />
                Tải PDF A4 (564 câu)
              </a>
              <Link
                to="/exams/workbook"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
              >
                <Headphones className="w-4 h-4" />
                Mở Web Nghe &amp; Đáp án
              </Link>
            </div>
          </div>
        </Card>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {index.exams.map((e) => {
            const h = tests[e.id] ?? []
            return (
              <Link key={e.id} to={`/exams/${e.id}`}>
                <Card className="h-full p-5 sm:p-6 transition-all hover:-translate-y-1 hover:shadow-lg">
                  <p className="text-sm font-bold text-accent uppercase tracking-wider">{VOL_NAMES[e.vol]}</p>
                  <p className="mt-2 text-xl sm:text-2xl font-bold leading-snug text-ink">{e.title}</p>
                  <p className="mt-1 text-base text-sub">{e.questionCount} câu hỏi</p>
                  {h.length > 0 && (
                    <p className="mt-3 text-base font-bold text-ok">
                      Lần gần nhất: {h[h.length - 1]!.correct}/{h[h.length - 1]!.total}
                    </p>
                  )}
                </Card>
              </Link>
            )
          })}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-violet-soft px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-violet">
            JLPT N4 Mock Test
          </span>
          <h2 className="text-2xl font-extrabold tracking-tight text-ink">
            Đề thi thử JLPT N4 (Chuẩn 3 phần · 180 điểm)
          </h2>
        </div>
        <p className="text-sm sm:text-base text-sub">
          Mô phỏng đầy đủ 3 phần: Từ vựng & Kanji (25′) · Ngữ pháp & Đọc hiểu (55′) · Nghe hiểu Audio TTS (35′), chấm theo chuẩn đỗ ≥ 90/180 và không liệt phần nào.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {JLPT_N4_MOCKS.map((m) => {
            const h = tests[m.id] ?? []
            const last = h[h.length - 1]
            return (
              <Link key={m.id} to={`/exams/${m.id}`}>
                <Card className="h-full p-5 sm:p-6 border-violet/30 transition-all hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-violet">
                        {m.level} · 3 Phần · 115 phút
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-sub">
                        <Headphones className="w-3.5 h-3.5 text-violet" /> Có Nghe TTS
                      </span>
                    </div>
                    <p className="mt-2 text-xl font-extrabold text-ink">{m.title}</p>
                    <p className="mt-1 text-sm text-sub">{m.subtitle}</p>
                  </div>
                  <div className="flex items-center justify-between border-t border-line pt-3 text-sm">
                    <span className="font-semibold text-sub">{m.questions.length} câu hỏi</span>
                    {last ? (
                      <span className="font-bold text-ok">
                        Gần nhất: {last.correct}/{last.total} câu đúng
                      </span>
                    ) : (
                      <span className="font-semibold text-accent">Bắt đầu thi →</span>
                    )}
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function JlptMockRunner({ exam }: { exam: JlptMockExam }) {
  const saveTest = useProgress((s) => s.saveTest)
  const [section, setSection] = useState<JlptSectionKey>('vocab')
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [submitted, setSubmitted] = useState(false)
  const [elapsedSec, setElapsedSec] = useState(0)
  const [playingQid, setPlayingQid] = useState<string | null>(null)
  const [playingLineIdx, setPlayingLineIdx] = useState<number | null>(null)
  const stopAudioRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    if (submitted) return
    const t = setInterval(() => setElapsedSec((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [submitted])

  useEffect(() => {
    return () => {
      stopAudioRef.current?.()
      stopSpeaking()
    }
  }, [exam.id])

  const totalAnswered = exam.questions.filter((q) => answers[q.id] !== undefined).length
  const sectionMeta = exam.sections.find((s) => s.key === section)!
  const sectionQuestions = exam.questions.filter((q) => q.section === section)
  const score = submitted ? scoreJlptMock(exam, answers) : null

  const stopListening = () => {
    stopAudioRef.current?.()
    stopAudioRef.current = null
    setPlayingQid(null)
    setPlayingLineIdx(null)
  }

  const playQuestionAudio = (qid: string) => {
    const q = exam.questions.find((item) => item.id === qid)
    if (!q?.audio) return
    if (playingQid === qid) {
      stopListening()
      return
    }
    stopListening()
    setPlayingQid(qid)
    const lines = [
      ...q.audio.lines.map((l) => ({ text: l.jp, role: l.role })),
      { text: q.audio.questionJp, role: 'A' as const },
    ]
    stopAudioRef.current = playLines(lines, {
      onIndex: (idx) => {
        setPlayingLineIdx(idx)
        if (idx === null) {
          setPlayingQid(null)
        }
      },
      gapMs: (prev, next) => computeTurnGapMs(prev.text, next.text, prev.role === next.role),
    })
  }

  const handleSubmit = () => {
    stopListening()
    const s = scoreJlptMock(exam, answers)
    const wrong = exam.questions
      .map((q, idx) => (answers[q.id] === q.answerIndex ? null : idx + 1))
      .filter((n): n is number => n !== null)
    saveTest(exam.id, { correct: s.totalCorrect, total: s.totalQuestions, wrong })
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleReset = () => {
    stopListening()
    setAnswers({})
    setSubmitted(false)
    setElapsedSec(0)
    setSection('vocab')
  }

  return (
    <div className="space-y-6">
      <Link to="/exams" className="inline-flex items-center gap-1 text-base font-semibold text-sub hover:text-accent">
        ← Tất cả đề kiểm tra
      </Link>

      <Card className="p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-violet-soft px-3 py-0.5 text-xs font-extrabold uppercase text-violet">
              {exam.level} · Mock JLPT
            </span>
            <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-ink">{exam.title}</h1>
            <p className="mt-1 text-sm sm:text-base text-sub">{exam.subtitle}</p>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-bold">
            <Clock className="w-4 h-4 text-accent" />
            <span>Đã làm: {formatSec(elapsedSec)}</span>
            <span className="text-sub">·</span>
            <span className="text-accent">
              {totalAnswered}/{exam.questions.length} câu
            </span>
          </div>
        </div>
      </Card>

      {score && (
        <Card className={cx('p-6 border-2', score.passed ? 'border-ok bg-ok-soft/30' : 'border-bad bg-bad-soft/20')}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {score.passed ? (
                <Award className="w-10 h-10 text-ok shrink-0" />
              ) : (
                <XCircle className="w-10 h-10 text-bad shrink-0" />
              )}
              <div>
                <p className={cx('text-xl sm:text-2xl font-black', score.passed ? 'text-ok' : 'text-bad')}>
                  {score.passed ? '合格 · ĐẠT CHUẨN JLPT N4' : '不合格 · CHƯA ĐẠT CHUẨN JLPT N4'}
                </p>
                <p className="text-sm text-sub">
                  Chuẩn đỗ N4: Tổng ≥ 90/180 điểm, Từ vựng-Ngữ pháp-Đọc ≥ 38/120 và Nghe ≥ 19/60. Thời gian: {formatSec(elapsedSec)}.
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl sm:text-4xl font-black text-ink">
                {score.totalScore}
                <span className="text-lg text-sub font-bold">/180</span>
              </p>
              <p className="text-xs font-semibold text-sub">
                Đúng {score.totalCorrect}/{score.totalQuestions} câu
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-line bg-card p-3">
              <p className="text-xs font-bold text-sub">Kiến thức ngôn ngữ & Đọc</p>
              <p className={cx('mt-1 text-xl font-extrabold', score.passedLangSection ? 'text-ok' : 'text-bad')}>
                {score.langKnowledgeReadingScore}/120
              </p>
              <p className="text-[11px] text-sub">Tối thiểu 38 điểm</p>
            </div>
            <div className="rounded-xl border border-line bg-card p-3">
              <p className="text-xs font-bold text-sub">Nghe hiểu (Audio TTS)</p>
              <p className={cx('mt-1 text-xl font-extrabold', score.passedListeningSection ? 'text-ok' : 'text-bad')}>
                {score.listeningScore}/60
              </p>
              <p className="text-[11px] text-sub">Tối thiểu 19 điểm</p>
            </div>
            {score.bySection.map((s) => (
              <div key={s.key} className="rounded-xl border border-line bg-card p-3">
                <p className="text-xs font-bold text-sub truncate">{s.title.split('·')[0]}</p>
                <p className="mt-1 text-xl font-extrabold text-ink">
                  {s.correct}/{s.total} <span className="text-sm text-sub">({s.rawPct}%)</span>
                </p>
                <p className="text-[11px] text-sub">{s.rawPct >= 60 ? 'Tốt' : 'Cần ôn thêm'}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap justify-end gap-2">
            <Button onClick={handleReset}>Thi lại từ đầu</Button>
          </div>
        </Card>
      )}

      {/* Section tabs */}
      <div className="grid gap-2 sm:grid-cols-3">
        {exam.sections.map((s) => {
          const qs = exam.questions.filter((q) => q.section === s.key)
          const done = qs.filter((q) => answers[q.id] !== undefined).length
          const active = section === s.key
          return (
            <button
              key={s.key}
              type="button"
              onClick={() => {
                stopListening()
                setSection(s.key)
              }}
              className={cx(
                'rounded-2xl border p-3.5 text-left transition cursor-pointer',
                active
                  ? 'border-accent bg-accent-soft/60 shadow-sm'
                  : 'border-line bg-card hover:border-accent/40',
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={cx('text-sm font-extrabold', active ? 'text-accent' : 'text-ink')}>
                  {s.title.split('(')[0]!.trim()}
                </span>
                <span className="text-xs font-bold text-sub">
                  {done}/{qs.length}
                </span>
              </div>
              <p className="mt-1 text-xs text-sub">⏱ Thời lượng chuẩn: {s.durationMinutes} phút</p>
            </button>
          )
        })}
      </div>

      <Card className="p-4 sm:p-5 bg-surface/60">
        <p className="font-bold text-ink">{sectionMeta.title}</p>
        <p className="text-sm text-sub">{sectionMeta.subtitle}</p>
      </Card>

      <div className="space-y-4">
        {sectionQuestions.map((q, idx) => {
          const selected = answers[q.id]
          const isCorrect = submitted && selected === q.answerIndex
          const isPlaying = playingQid === q.id
          return (
            <Card key={q.id} className="p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-lg bg-surface px-2.5 py-1 text-xs font-bold text-accent">
                  Câu {idx + 1} · {q.mondai}
                </span>
                {submitted && (
                  <span
                    className={cx(
                      'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold',
                      isCorrect ? 'bg-ok-soft text-ok' : 'bg-bad-soft text-bad',
                    )}
                  >
                    {isCorrect ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                    {isCorrect ? 'Chính xác' : `Sai · Đáp án ${['A', 'B', 'C', 'D'][q.answerIndex]}`}
                  </span>
                )}
              </div>

              {q.passage && (
                <div className="rounded-xl border border-line bg-surface p-4 space-y-2">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-accent">{q.passage.title}</p>
                  <p className="text-base sm:text-lg leading-relaxed text-ink">
                    <PromptText text={q.passage.bodyJp} />
                  </p>
                  {submitted && <p className="pt-2 border-t border-line text-sm text-sub">{q.passage.bodyVi}</p>}
                </div>
              )}

              {q.audio && (
                <div className="rounded-xl border border-violet/30 bg-violet-soft/25 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-extrabold uppercase text-violet flex items-center gap-1.5">
                        <Headphones className="w-4 h-4" /> Audio Nghe hiểu JLPT
                      </p>
                      <p className="text-sm text-sub mt-0.5">{q.audio.introVi}</p>
                    </div>
                    <Button
                      variant={isPlaying ? 'default' : 'primary'}
                      disabled={!ttsSupported()}
                      onClick={() => playQuestionAudio(q.id)}
                      className="inline-flex items-center gap-2 shrink-0"
                    >
                      {isPlaying ? (
                        <>
                          <Square className="w-4 h-4 fill-current" /> Dừng phát
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 fill-current" /> Nghe hội thoại
                        </>
                      )}
                    </Button>
                  </div>
                  {isPlaying && playingLineIdx !== null && (
                    <p className="text-xs font-bold text-violet">
                      Đang phát lượt {playingLineIdx + 1}/{q.audio.lines.length + 1}...
                    </p>
                  )}
                  {submitted && (
                    <div className="space-y-1.5 border-t border-violet/20 pt-3 text-sm">
                      <p className="text-xs font-bold uppercase text-sub">Nội dung hội thoại (Script):</p>
                      {q.audio.lines.map((line, li) => (
                        <div key={li} className="rounded-lg bg-card/80 px-3 py-2">
                          <p className="font-medium text-ink">
                            <span className="font-bold text-accent mr-1.5">{line.name}:</span>
                            <Jp text={line.jp} speakable />
                          </p>
                          <p className="text-xs text-sub mt-0.5">{line.vi}</p>
                        </div>
                      ))}
                      <div className="rounded-lg bg-accent-soft/50 px-3 py-2">
                        <p className="font-semibold text-ink">
                          <span className="font-bold text-accent mr-1.5">Câu hỏi:</span>
                          <Jp text={q.audio.questionJp} speakable />
                        </p>
                        <p className="text-xs text-sub mt-0.5">{q.audio.questionVi}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              <p className="text-lg sm:text-xl font-semibold leading-relaxed text-ink">
                <PromptText text={q.prompt} />
              </p>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {q.options.map((opt, oi) => {
                  const chosen = selected === oi
                  const right = q.answerIndex === oi
                  let style = 'border-line bg-surface hover:border-accent/50'
                  if (submitted) {
                    if (right) style = 'border-ok bg-ok-soft text-ink font-bold'
                    else if (chosen) style = 'border-bad bg-bad-soft text-bad'
                  } else if (chosen) {
                    style = 'border-accent bg-accent-soft font-bold text-ink ring-1 ring-accent'
                  }
                  return (
                    <button
                      key={oi}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                      className={cx(
                        'rounded-xl border px-4 py-3 text-left text-base transition flex items-start gap-2.5 cursor-pointer disabled:cursor-default',
                        style,
                      )}
                    >
                      <span className="font-extrabold text-sm text-sub shrink-0 mt-0.5">{['A', 'B', 'C', 'D'][oi]}.</span>
                      <span className="flex-1">
                        <Jp text={opt} />
                      </span>
                    </button>
                  )
                })}
              </div>

              {submitted && (
                <div className="rounded-xl border border-line bg-surface/80 px-4 py-2.5 text-sm text-ink">
                  <span className="font-bold text-accent">Giải thích: </span>
                  {q.explainVi}
                </div>
              )}
            </Card>
          )
        })}
      </div>

      {!submitted && (
        <div className="sticky bottom-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface p-3 shadow-md">
          <div className="flex items-center gap-2 text-sm text-sub">
            <span className="font-semibold text-ink">
              Đã trả lời {totalAnswered}/{exam.questions.length} câu
            </span>
            <span>· ⏱ {formatSec(elapsedSec)}</span>
          </div>
          <div className="flex items-center gap-2">
            {section === 'vocab' && (
              <Button onClick={() => setSection('grammarReading')}>Qua Phần 2 →</Button>
            )}
            {section === 'grammarReading' && (
              <Button onClick={() => setSection('listening')}>Qua Phần 3 (Nghe) →</Button>
            )}
            <Button variant="primary" onClick={handleSubmit}>
              Nộp bài & Chấm điểm JLPT
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

export function ExamPage() {
  const { id = '' } = useParams()
  const jlptMock = id.startsWith('jlpt-n4-') ? JLPT_N4_MOCKS.find((m) => m.id === id) : undefined
  const { data: exam } = useExam(jlptMock ? '' : id)
  const saveTest = useProgress((s) => s.saveTest)
  const saveAnswers = useProgress((s) => s.saveAnswers)
  const answers = useProgress((s) => s.answers)
  const [checked, setChecked] = useState(false)
  const [round, setRound] = useState(0)
  const [start] = useState(Date.now())
  const [now, setNow] = useState(Date.now())
  const timer = useRef<ReturnType<typeof setInterval>>(undefined)
  useEffect(() => {
    timer.current = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer.current)
  }, [])
  if (jlptMock) return <JlptMockRunner exam={jlptMock} />
  if (!exam) return <Loading />

  const storeId = (pid: string) => `${id}:${pid}:${round}`
  const results = exam.parts.map((p) => computeResult(p, answers[storeId(p.id)] ?? {}))
  const correct = results.reduce((s, r) => s + r.correct, 0)
  const total = results.reduce((s, r) => s + r.total, 0)
  const wrong = results.flatMap((r) => r.wrong)
  const mins = Math.floor((now - start) / 60000)

  const submit = () => {
    setChecked(true)
    clearInterval(timer.current)
    saveTest(id, { correct, total: exam.meta.questionCount, wrong })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="space-y-6">
      <Link to="/exams" className="inline-flex items-center gap-1 text-base font-semibold text-sub hover:text-accent">
        ← Tất cả đề kiểm tra
      </Link>
      <Card className="p-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-ink">{exam.meta.title}</h1>
        <Html html={exam.introHtml} className="mt-2 text-base text-sub" />
      </Card>
      {checked && (
        <Card className="border-accent">
          <p className="text-center text-4xl font-bold">
            {correct}/{exam.meta.questionCount}
          </p>
          <p className="text-center text-sub">
            {total < exam.meta.questionCount && `${exam.meta.questionCount - total} câu tự luận chưa tự chấm · `}Thời gian: {mins} phút
          </p>
          {exam.diagnosis.length > 0 && (
            <div className="mt-4">
              <p className="font-semibold">Chẩn đoán: sai câu nào thì ôn lại phần nào?</p>
              <ul className="mt-2 space-y-1 text-sm">
                {exam.diagnosis.map((d, i) => {
                  const bad = d.questions.filter((q) => wrong.includes(q))
                  return (
                    <li key={i} className={cx('rounded-lg px-3 py-1.5', bad.length ? 'bg-bad-soft' : 'bg-ok-soft')}>
                      <span className="font-medium">Câu {d.questions.join(', ')}</span> — {d.topic}
                      <span className="block text-xs text-sub">{d.where}</span>
                      {bad.length > 0 && <span className="text-xs font-semibold text-bad">Sai: {bad.join(', ')} → nên ôn lại</span>}
                    </li>
                  )
                })}
              </ul>
            </div>
          )}
          <div className="mt-4 flex justify-center gap-2">
            <Button
              onClick={() => {
                for (const p of exam.parts) saveAnswers(storeId(p.id), {})
                setRound((r) => r + 1)
                setChecked(false)
              }}
            >
              Làm lại đề
            </Button>
          </div>
        </Card>
      )}
      {exam.parts.map((p) => (
        <Card key={p.id + round}>
          <h2 className="mb-3 text-lg font-bold">
            <Html html={p.title} className="[&_p]:m-0" />
          </h2>
          <SourceExerciseView ex={p} storeId={storeId(p.id)} checked={checked} />
        </Card>
      ))}
      {!checked && (
        <div className="sticky bottom-3 flex items-center justify-end gap-3 rounded-xl border border-line bg-surface p-3">
          <span className="text-sm text-sub">⏱ {mins} phút</span>
          <Button variant="primary" onClick={submit}>
            Nộp bài
          </Button>
        </div>
      )}
    </div>
  )
}
