import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { load } from '../lib/data'
import { Jp } from './Jp'
import { Chip, SpeakButton, cx } from './ui'

export interface SearchEntry {
  t: 'v' | 'k' | 'g'
  u: string
  ul: string
  jp: string
  base: string
  read: string
  mean: string
}

const stripAccents = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()

const TYPE_META = {
  v: { label: 'Từ vựng', tab: 'the', badge: 'bg-accent-soft text-accent' },
  k: { label: 'Kanji', tab: 'the', badge: 'bg-warn-soft text-warn' },
  g: { label: 'Ngữ pháp', tab: 'ngu-phap', badge: 'bg-violet-soft text-violet' },
} as const

export function GlobalSearchButton() {
  const [open, setOpen] = useState(false)
  const [entries, setEntries] = useState<SearchEntry[] | null>(null)
  const [query, setQuery] = useState('')
  const [kind, setKind] = useState<'all' | 'v' | 'k' | 'g'>('all')
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((v) => !v)
      } else if (e.key === 'Escape') {
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!open) return
    setTimeout(() => inputRef.current?.focus(), 30)
    if (!entries) {
      void load<SearchEntry[]>('search-index.json').then(setEntries).catch(() => setEntries([]))
    }
  }, [open, entries])

  const results = useMemo(() => {
    if (!entries) return []
    const q = query.trim()
    if (!q) return entries.slice(0, 24)
    const qNorm = stripAccents(q)
    return entries
      .filter((item) => {
        if (kind !== 'all' && item.t !== kind) return false
        return (
          item.base.toLowerCase().includes(q.toLowerCase()) ||
          item.read.toLowerCase().includes(q.toLowerCase()) ||
          stripAccents(item.mean).includes(qNorm) ||
          stripAccents(item.ul).includes(qNorm)
        )
      })
      .slice(0, 40)
  }, [entries, query, kind])

  const jump = (item: SearchEntry) => {
    setOpen(false)
    navigate(`/u/${item.u}/${TYPE_META[item.t].tab}`)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-full border border-line bg-muted/60 px-3 py-1.5 text-sm font-medium text-sub hover:border-accent/40 hover:text-ink transition cursor-pointer"
        title="Tra cứu nhanh Từ vựng · Kanji · Ngữ pháp (Ctrl+K)"
        aria-label="Tra cứu nhanh"
      >
        <Search size={15} />
        <span className="hidden sm:inline">Tra cứu nhanh</span>
        <kbd className="hidden lg:inline rounded bg-surface px-1.5 py-0.5 text-[11px] font-bold text-sub border border-line">
          Ctrl K
        </kbd>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Tra cứu nhanh toàn giáo trình"
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 backdrop-blur-xs p-4 pt-16 sm:pt-20"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3">
              <Search size={18} className="shrink-0 text-accent" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Gõ tiếng Việt, Kana, Kanji hoặc Romaji/Hán Việt..."
                className="w-full bg-transparent text-base text-ink placeholder:text-sub focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="rounded-lg p-1 text-sub hover:bg-muted hover:text-ink cursor-pointer"
                  aria-label="Xoá từ khoá"
                >
                  <X size={16} />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg border border-line px-2 py-0.5 text-xs font-semibold text-sub hover:text-ink cursor-pointer"
              >
                ESC
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 border-b border-line bg-muted/30 px-4 py-2">
              {(['all', 'v', 'k', 'g'] as const).map((k) => (
                <Chip key={k} active={kind === k} onClick={() => setKind(k)} className="px-2.5 py-1 text-xs">
                  {k === 'all' ? 'Tất cả' : TYPE_META[k].label}
                </Chip>
              ))}
              <span className="ml-auto text-xs text-sub">
                {entries ? `${results.length} kết quả` : 'Đang tải dữ liệu...'}
              </span>
            </div>

            <div className="max-h-[60vh] overflow-y-auto divide-y divide-line/60">
              {entries && results.length === 0 ? (
                <p className="p-8 text-center text-sm text-sub">Không tìm thấy kết quả phù hợp cho “{query}”.</p>
              ) : (
                results.map((item, idx) => {
                  const meta = TYPE_META[item.t]
                  return (
                    <div
                      key={`${item.u}-${item.t}-${idx}`}
                      className="flex items-start justify-between gap-3 px-4 py-3 hover:bg-muted/40 transition"
                    >
                      <button
                        type="button"
                        onClick={() => jump(item)}
                        className="min-w-0 flex-1 text-left cursor-pointer"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={cx('rounded px-1.5 py-0.5 text-[11px] font-bold', meta.badge)}>
                            {meta.label}
                          </span>
                          <span className="rounded bg-muted px-1.5 py-0.5 text-[11px] font-semibold text-sub">
                            {item.ul}
                          </span>
                          {item.t === 'k' && item.read && (
                            <span className="text-xs font-bold text-ink">{item.read}</span>
                          )}
                        </div>
                        <p className="mt-1 text-base font-bold text-ink">
                          <Jp text={item.jp} />
                        </p>
                        {item.t !== 'g' && (
                          <p className="mt-0.5 text-sm text-sub line-clamp-2">{item.mean}</p>
                        )}
                      </button>
                      <SpeakButton text={item.base} className="h-8 w-8 shrink-0 mt-1" />
                    </div>
                  )
                })
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
