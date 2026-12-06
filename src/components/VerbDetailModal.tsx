import { useState } from 'react'
import { Link } from 'react-router-dom'
import { HelpCircle, MessageCircle, X } from 'lucide-react'
import type { VerbDetail } from '../types'
import { Jp } from './Jp'
import { Button, SpeakButton } from './ui'

interface VerbDetailModalProps {
  verb: VerbDetail
  unitId?: string
  hasVerbTab?: boolean
  onClose: () => void
}

function JpExampleBlock({
  jp,
  romaji,
  vn,
}: {
  jp: string
  romaji?: string
  vn: string
}) {
  return (
    <div className="flex items-start justify-between gap-2.5 min-w-0 flex-1">
      <div className="min-w-0 space-y-0.5">
        <p className="text-sm sm:text-base font-bold text-ink leading-relaxed">
          <Jp text={jp} speakable />
        </p>
        {romaji && <p className="text-xs font-mono text-accent/90">{romaji}</p>}
        {vn && <p className="text-xs sm:text-sm text-sub">{vn}</p>}
      </div>
      <SpeakButton text={jp} className="shrink-0" />
    </div>
  )
}

/** Unified, step-by-step pedagogical modal for any Japanese verb (kana + romaji + Vietnamese). */
export function VerbDetailModal({
  verb,
  unitId,
  hasVerbTab = false,
  onClose,
}: VerbDetailModalProps) {
  const [showDialogue, setShowDialogue] = useState(false)

  const hasNewFormat =
    Boolean(verb.formula) ||
    Boolean(verb.particleRows?.length) ||
    Boolean(verb.buildSteps?.length)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Chi tiết động từ ${verb.dict}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-line bg-surface p-5 sm:p-6 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-line pb-3.5">
          <div>
            <span className="inline-block rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-bold text-accent">
              {verb.type || 'Động từ'}
            </span>
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <h3 className="text-xl sm:text-2xl font-extrabold text-ink">
                <Jp text={verb.dict} speakable />
              </h3>
              {verb.masu && (
                <span className="text-base font-bold text-sub">
                  · <Jp text={verb.masu} speakable />
                </span>
              )}
              <SpeakButton text={verb.dict} />
            </div>
            <p className="mt-1 text-sm sm:text-base font-medium text-ink">{verb.meaning}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="rounded-full p-1.5 text-sub hover:bg-muted hover:text-ink transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 1 & 2. Công thức chung & Một dòng giải nghĩa */}
        {(verb.formula || verb.summaryLine) && (
          <div className="rounded-xl border border-accent/30 bg-accent-soft/35 p-3.5 sm:p-4 space-y-2">
            {verb.formula && (
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-accent">
                  1. Công thức chung
                </h4>
                <p className="mt-1 text-base font-bold text-ink">{verb.formula}</p>
              </div>
            )}
            {verb.summaryLine && (
              <div className="border-t border-accent/20 pt-2">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-accent">
                  2. Hiểu nhanh trong 1 dòng
                </h4>
                <p className="mt-0.5 text-sm text-ink leading-relaxed">{verb.summaryLine}</p>
              </div>
            )}
          </div>
        )}

        {/* 3. Bảng 3 cột: Trợ từ | Trả lời câu hỏi | Ví dụ */}
        {verb.particleRows && verb.particleRows.length > 0 ? (
          <div className="space-y-1.5">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-accent">
              3. Bảng trợ từ đi kèm
            </h4>
            <div className="overflow-x-auto rounded-xl border border-line">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-muted/70 text-xs uppercase text-sub">
                  <tr>
                    <th className="px-3 py-2 font-bold w-20">Trợ từ</th>
                    <th className="px-3 py-2 font-bold w-40">Trả lời câu hỏi</th>
                    <th className="px-3 py-2 font-bold">Ví dụ (Kana · Romaji · Nghĩa)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {verb.particleRows.map((row, i) => (
                    <tr key={i} className="align-top">
                      <td className="px-3 py-2.5">
                        <span className="inline-flex min-w-[2rem] items-center justify-center rounded-lg border border-accent/30 bg-accent-soft px-2 py-0.5 font-bold text-accent">
                          {row.particle}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-xs sm:text-sm font-semibold text-ink">
                        {row.question}
                      </td>
                      <td className="px-3 py-2.5">
                        <JpExampleBlock jp={row.jp} romaji={row.romaji} vn={row.vn} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          verb.particles.length > 0 && (
            <div className="rounded-xl border border-warn/40 bg-warn-soft/60 p-3.5 space-y-1.5">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-warn">
                Trợ từ đi kèm (に・を・が…)
              </h4>
              <ul className="space-y-1 text-sm text-ink">
                {verb.particles.map((p, i) => (
                  <li key={i}>
                    • <Jp text={p} />
                  </li>
                ))}
              </ul>
            </div>
          )
        )}

        {/* 4. Một câu đầy đủ */}
        {verb.fullSentence && (
          <div className="rounded-xl border border-ok/40 bg-ok-soft/35 p-3.5 space-y-1.5">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-ok">
              4. Một câu đầy đủ mẫu
            </h4>
            <JpExampleBlock
              jp={verb.fullSentence.jp}
              romaji={verb.fullSentence.romaji}
              vn={verb.fullSentence.vn}
            />
          </div>
        )}

        {/* 5. Ghép từ ngắn đến dài */}
        {verb.buildSteps && verb.buildSteps.length > 0 && (
          <div className="space-y-1.5">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-accent">
              5. Ghép từ ngắn đến dài (mỗi bước thêm 1 phần)
            </h4>
            <div className="space-y-1.5 rounded-xl border border-line bg-muted/25 p-3">
              {verb.buildSteps.map((step, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2.5 rounded-lg bg-surface px-3 py-2 border border-line/70"
                >
                  <span className="mt-0.5 shrink-0 rounded-full bg-accent/15 px-2 py-0.5 text-[11px] font-extrabold text-accent">
                    B{i + 1}
                  </span>
                  <JpExampleBlock jp={step.jp} romaji={step.romaji} vn={step.vn} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. Lỗi hay gặp & Mẹo nhớ */}
        {(verb.mistakeRows?.length || verb.tip || (!hasNewFormat && verb.mistakes.length > 0)) && (
          <div className="rounded-xl border border-bad/40 bg-bad-soft/40 p-3.5 space-y-2.5">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-bad">
              6. Lưu ý lỗi hay gặp &amp; Mẹo nhớ
            </h4>
            {verb.mistakeRows && verb.mistakeRows.length > 0 ? (
              <div className="space-y-2">
                {verb.mistakeRows.map((m, i) => (
                  <div
                    key={i}
                    className="rounded-lg bg-surface/90 border border-bad/25 p-2.5 space-y-1.5 text-sm"
                  >
                    <div className="flex flex-wrap items-baseline gap-2 text-bad">
                      <span className="font-extrabold shrink-0">❌ Sai:</span>
                      <span className="font-semibold line-through decoration-bad/60">{m.wrongJp}</span>
                      {m.wrongRomaji && (
                        <span className="text-xs font-mono text-bad/80">({m.wrongRomaji})</span>
                      )}
                    </div>
                    <div className="flex items-start justify-between gap-2 text-ok">
                      <div className="space-y-0.5">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="font-extrabold shrink-0">✅ Đúng:</span>
                          <span className="font-bold text-ink">
                            <Jp text={m.rightJp} speakable />
                          </span>
                          {m.rightRomaji && (
                            <span className="text-xs font-mono text-accent">{m.rightRomaji}</span>
                          )}
                        </div>
                        {m.vn && <p className="text-xs text-sub">{m.vn}</p>}
                        {m.note && <p className="text-xs font-medium text-ink">→ {m.note}</p>}
                      </div>
                      <SpeakButton text={m.rightJp} className="shrink-0" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <ul className="space-y-1 text-sm text-ink">
                {verb.mistakes.map((m, i) => (
                  <li key={i}>
                    <Jp text={m} />
                  </li>
                ))}
              </ul>
            )}
            {verb.tip && (
              <div className="rounded-lg border border-warn/40 bg-warn-soft/60 px-3 py-2 text-xs sm:text-sm font-medium text-ink">
                💡 <strong>Mẹo nhớ:</strong> {verb.tip}
              </div>
            )}
          </div>
        )}

        {/* So sánh hai từ */}
        {verb.compareRows && verb.compareRows.length > 0 ? (
          <div className="space-y-1.5">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-violet">
              So sánh hai từ dễ nhầm
            </h4>
            <div className="overflow-x-auto rounded-xl border border-line">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-muted/70 text-xs uppercase text-sub">
                  <tr>
                    <th className="px-3 py-2 font-bold">Từ</th>
                    <th className="px-3 py-2 font-bold">Nghĩa</th>
                    <th className="px-3 py-2 font-bold">Khi nào dùng &amp; Ngữ cảnh cụ thể</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {verb.compareRows.map((c, i) => (
                    <tr key={i} className="align-top">
                      <td className="px-3 py-2.5 font-bold text-ink whitespace-nowrap">{c.word}</td>
                      <td className="px-3 py-2.5 text-ink font-medium">{c.meaning}</td>
                      <td className="px-3 py-2.5 space-y-1.5">
                        <p className="text-xs sm:text-sm text-ink">{c.when}</p>
                        {c.contextJp && c.contextVn && (
                          <div className="rounded-lg bg-muted/35 px-2.5 py-1.5 border border-line/70">
                            <JpExampleBlock
                              jp={c.contextJp}
                              romaji={c.contextRomaji}
                              vn={c.contextVn}
                            />
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          !hasNewFormat &&
          verb.compare.length > 0 && (
            <div className="rounded-xl border border-line bg-surface p-3.5 space-y-1.5">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-violet">
                Phân biệt từ dễ nhầm
              </h4>
              <ul className="space-y-1 text-sm text-ink">
                {verb.compare.map((c, i) => (
                  <li key={i}>
                    • <Jp text={c} />
                  </li>
                ))}
              </ul>
            </div>
          )
        )}

        {/* Ví dụ bổ sung */}
        {verb.examples.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-accent">
              Ví dụ đời sống ngắn (bấm nghe phát âm)
            </h4>
            <div className="space-y-2">
              {verb.examples.map((ex, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-line bg-muted/30 p-3"
                >
                  <JpExampleBlock jp={ex.jp} romaji={ex.romaji} vn={ex.vn} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Khi người học chưa hiểu: tình huống hội thoại thực tế */}
        {verb.dialogue && verb.dialogue.lines.length > 0 && (
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => setShowDialogue((v) => !v)}
              aria-expanded={showDialogue}
              className="w-full flex items-center justify-between gap-2 rounded-xl border border-accent/40 bg-accent-soft/45 px-4 py-2.5 text-sm font-bold text-accent hover:bg-accent-soft/75 transition cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <HelpCircle className="w-4 h-4 shrink-0" />
                <span>🤔 Vẫn chưa rõ cách dùng? Bấm xem hội thoại thực tế</span>
              </span>
              <span className="text-xs">{showDialogue ? 'Thu gọn ▲' : 'Mở xem ▼'}</span>
            </button>

            {showDialogue && (
              <div className="rounded-xl border border-line bg-muted/25 p-3.5 space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-ok">
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Tình huống: {verb.dialogue.title}</span>
                </div>
                <div className="space-y-2">
                  {verb.dialogue.lines.map((line, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-line bg-surface p-2.5 flex items-start gap-2.5"
                    >
                      <span className="mt-0.5 shrink-0 rounded-lg bg-accent/15 px-2 py-0.5 text-xs font-bold text-accent">
                        {line.speaker}
                      </span>
                      <JpExampleBlock jp={line.jp} romaji={line.romaji} vn={line.vn} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Footer actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
          {hasVerbTab && unitId ? (
            <Link
              to={`/u/${unitId}/dong-tu`}
              onClick={onClose}
              className="text-sm font-bold text-accent hover:underline"
            >
              Chuyển sang luyện chia thể &amp; trợ từ bài này →
            </Link>
          ) : (
            <span />
          )}
          <Button variant="primary" size="sm" onClick={onClose}>
            Đóng
          </Button>
        </div>
      </div>
    </div>
  )
}
