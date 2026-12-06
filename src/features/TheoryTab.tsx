import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Unit, VerbDetail } from '../types'
import { Html } from '../components/Jp'
import { KanjiReadingPractice } from '../components/KanjiReadingPractice'
import { VerbDetailModal } from '../components/VerbDetailModal'
import { VocabStorySection } from '../components/VocabStorySection'
import { Card, Chip, cx } from '../components/ui'
import { useProgress } from '../store/progress'
import { useSettings } from '../store/settings'
import { setKey } from '../lib/progressInfo'
import { hasVocabStory } from '../lib/vocabStoryData'

export function TheoryTab({ unit }: { unit: Unit }) {
  const hideMean = useSettings((s) => s.hideMean)
  const hideWord = useSettings((s) => s.hideWord)
  const setSettings = useSettings((s) => s.set)
  const [activeVerb, setActiveVerb] = useState<VerbDetail | null>(null)
  const saveSet = useProgress((s) => s.saveSet)
  useEffect(() => saveSet(setKey(unit.meta.id, 'ly-thuyet', 'seen'), 1, 1), [unit.meta.id, saveSet])

  const verbLookup = useMemo(() => {
    const map = new Map<string, VerbDetail>()
    for (const v of unit.theoryVerbs ?? unit.verbs ?? []) {
      map.set(v.dict, v)
    }
    return map
  }, [unit.theoryVerbs, unit.verbs])

  return (
    <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
      <aside className="no-print hidden lg:block">
        <div className="sticky top-32 space-y-1.5 text-base">
          {unit.theory.map((s) => {
            const isVocabSec = s.id === '2' || /từ vựng/i.test(s.title)
            const isKanjiSec = s.id === '3' || /kanji|chữ hán/i.test(s.title)
            return (
              <div key={s.id} className="space-y-1">
                <a
                  href={`#sec-${s.id}`}
                  onClick={(e) => scrollTo(e, s.id)}
                  className="block rounded-lg px-3 py-1.5 text-sub hover:bg-muted hover:text-ink font-medium transition"
                >
                  {s.title}
                </a>
                {isVocabSec && hasVocabStory(unit.meta.id) && (
                  <a
                    href="#sec-vocab-story"
                    onClick={(e) => scrollTo(e, 'vocab-story')}
                    className="ml-3 flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:bg-emerald-600 hover:text-white transition"
                  >
                    <span>📖 Đoạn văn Từ vựng</span>
                  </a>
                )}
                {isKanjiSec && unit.kanji && unit.kanji.length > 0 && (
                  <a
                    href="#sec-kanji-readings"
                    onClick={(e) => scrollTo(e, 'kanji-readings')}
                    className="ml-3 flex items-center gap-1.5 rounded-lg bg-accent-soft/60 px-2.5 py-1 text-xs font-bold text-accent hover:bg-accent hover:text-white transition"
                  >
                    <span>📖 3 Đoạn văn Kanji</span>
                  </a>
                )}
              </div>
            )
          })}
        </div>
      </aside>
      <div className="min-w-0 space-y-6">
        <Card className="p-6">
          <Html html={unit.info} className="text-base text-sub leading-relaxed" />
          <p className="mt-3 text-sm font-medium text-sub">💡 Mẹo: bấm vào từ tiếng Nhật trong bảng từ vựng để nghe phát âm.</p>
        </Card>
        {unit.verbs && unit.verbs.length > 0 && (
          <Card className="border-2 border-accent/40 bg-gradient-to-r from-accent-soft/40 to-surface p-5 flex flex-wrap items-center justify-between gap-4 shadow-xs">
            <div>
              <span className="inline-block rounded-full bg-accent text-white text-xs font-bold px-2.5 py-0.5 mb-1.5">
                Ôn tập chuyên sâu
              </span>
              <h3 className="text-lg font-extrabold text-ink">
                Luyện Trợ Từ & Biến Đổi Thể Động Từ ({unit.verbs.length} động từ)
              </h3>
              <p className="text-sm text-sub mt-0.5">
                Tạo câu hỏi điền trợ từ, cơ chế che/hiện nghĩa và thực hành chọn thể của động từ.
              </p>
            </div>
            <Link
              to={`/u/${unit.meta.id}/dong-tu`}
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-white shadow-xs hover:brightness-110 transition cursor-pointer"
            >
              Vào ôn tập động từ ngay →
            </Link>
          </Card>
        )}
        {unit.theory.map((s) => {
          const isVocabSec = s.id === '2' || /từ vựng/i.test(s.title)
          const isKanjiSec = s.id === '3' || /kanji|chữ hán/i.test(s.title)
          return (
            <div key={s.id} className="space-y-6">
              <Card className="scroll-mt-32 p-6 sm:p-7">
                <div id={`sec-${s.id}`} className="scroll-mt-32" />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-2xl font-bold text-ink">{s.title}</h2>
                  {s.id === '2' && (
                    <div className="no-print flex gap-2">
                      <Chip active={hideMean} onClick={() => setSettings({ hideMean: !hideMean })}>
                        Che nghĩa
                      </Chip>
                      <Chip active={hideWord} onClick={() => setSettings({ hideWord: !hideWord })}>
                        Che từ
                      </Chip>
                    </div>
                  )}
                </div>
                {s.id === '2' && (hideMean || hideWord) && <p className="mt-2 text-sm text-sub">Bấm vào ô bị che để xem đáp án.</p>}
                <Html
                  html={s.html}
                  className={cx('mt-4', s.id === '2' && hideMean && 'hide-mean', s.id === '2' && hideWord && 'hide-word')}
                  onVerbDetail={(dict) => {
                    const hit = verbLookup.get(dict)
                    if (hit) setActiveVerb(hit)
                  }}
                />
              </Card>

              {/* ĐOẠN VĂN NGỮ CẢNH KẾT NỐI TOÀN BỘ TỪ VỰNG NGAY SAU PHẦN TỪ VỰNG */}
              {isVocabSec && hasVocabStory(unit.meta.id) && (
                <div id="sec-vocab-story" className="scroll-mt-32">
                  <VocabStorySection unit={unit} />
                </div>
              )}

              {/* 3 ĐOẠN VĂN LUYỆN ĐỌC KANJI NGAY SAU PHẦN HỌC KANJI */}
              {isKanjiSec && unit.kanji && unit.kanji.length > 0 && (
                <div id="sec-kanji-readings" className="scroll-mt-32">
                  <KanjiReadingPractice unit={unit} />
                </div>
              )}
            </div>
          )
        })}
      </div>

      {activeVerb && (
        <VerbDetailModal
          key={activeVerb.dict}
          verb={activeVerb}
          unitId={unit.meta.id}
          hasVerbTab={!!unit.verbs?.length}
          onClose={() => setActiveVerb(null)}
        />
      )}
    </div>
  )
}

function scrollTo(e: React.MouseEvent, id: string) {
  e.preventDefault()
  document.getElementById(`sec-${id}`)?.scrollIntoView({ behavior: 'smooth' })
}
