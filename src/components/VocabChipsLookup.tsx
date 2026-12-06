import { useState } from 'react'
import { BookOpen, X } from 'lucide-react'
import type { VocabItem } from '../types'
import { cleanJpText, vocabReading } from '../lib/vocabLookup'
import { Jp } from './Jp'
import { SpeakButton, cx } from './ui'

export function VocabChipsLookup({ items }: { items: VocabItem[] }) {
  const [selected, setSelected] = useState<VocabItem | null>(null)
  if (!items.length) return null

  return (
    <div className="mt-2 space-y-2">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-sub">
          <BookOpen size={12} /> Tra từ trong bài:
        </span>
        {items.map((v) => {
          const active = selected?.id === v.id
          return (
            <button
              key={v.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setSelected(active ? null : v)
              }}
              className={cx(
                'rounded-full border px-2.5 py-0.5 text-xs font-semibold transition cursor-pointer',
                active
                  ? 'border-accent bg-accent text-white'
                  : 'border-line bg-surface text-ink hover:border-accent hover:bg-accent-soft',
              )}
              lang="ja"
            >
              {cleanJpText(v.jp)}
            </button>
          )
        })}
      </div>

      {selected && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="flex items-start justify-between gap-3 rounded-xl border border-accent/40 bg-accent-soft/60 px-3.5 py-2.5 text-sm shadow-xs"
        >
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <Jp text={selected.jp} className="text-base font-bold text-ink" />
              <SpeakButton text={vocabReading(selected.jp)} className="h-7 w-7" />
            </div>
            <p className="font-semibold text-ink">{selected.meaning}</p>
            {selected.note && <p className="text-xs text-sub">{selected.note}</p>}
          </div>
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="rounded-full p-1 text-sub hover:bg-muted hover:text-ink cursor-pointer"
            aria-label="Đóng tra từ"
          >
            <X size={15} />
          </button>
        </div>
      )}
    </div>
  )
}
