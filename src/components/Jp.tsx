import { memo, type MouseEvent } from 'react'
import { parseFurigana, type Seg } from '../lib/furigana'
import { speak } from '../lib/speech'
import { useFuriBlockStore } from '../store/furiBlock'

/** Japanese text written with 漢字（かな） notation, rendered as ruby. */
export const Jp = memo(function Jp({
  text,
  className,
  speakable,
  onRubyClick,
}: {
  text: string
  className?: string
  speakable?: boolean
  onRubyClick?: (seg: Seg, e: MouseEvent) => void
}) {
  const isBlocked = useFuriBlockStore((s) => s.isBlocked)
  const segs = parseFurigana(text.replace(/［|］|〔|〕/g, ''))
  const onClick = speakable
    ? (e: MouseEvent) => {
        e.stopPropagation()
        void speak(text)
      }
    : undefined
  return (
    <span lang="ja" className={(speakable ? 'cursor-pointer hover:text-accent ' : '') + (className ?? '')} onClick={onClick}>
      {segs.map((s, i) => {
        if (s.r === undefined) {
          return <span key={i}>{s.t}</span>
        }
        const blocked = isBlocked(s.t)
        return (
          <ruby
            key={i}
            className={(blocked ? 'keep-furi ' : '') + (onRubyClick ? 'ruby-interactive ' : '')}
            onClick={
              onRubyClick
                ? (e) => {
                    e.stopPropagation()
                    onRubyClick(s, e)
                  }
                : undefined
            }
          >
            {s.t}
            <rt className={blocked ? 'keep-furi' : undefined}>{s.r}</rt>
          </ruby>
        )
      })}
    </span>
  )
})

/** Pre-rendered textbook HTML. Elements with data-speak are read aloud on click. */
export function Html({
  html,
  className,
  onVerbDetail,
}: {
  html: string
  className?: string
  onVerbDetail?: (dict: string) => void
}) {
  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    const t = e.target as HTMLElement
    const inHideWord = !!t.closest('.hide-word')
    const inHideMean = !!t.closest('.hide-mean')

    // Handle self-test masking/reveal before triggers inside hidden areas
    if (inHideWord) {
      const wordTd = t.closest('td.vw, td.vf') as HTMLElement | null
      if (wordTd && !wordTd.classList.contains('reveal-word')) {
        wordTd.classList.add('reveal-word')
        return
      }
      const exJp = t.closest('.vex-jp') as HTMLElement | null
      const exTd = t.closest('td.vex') as HTMLElement | null
      if ((exJp || (exTd && !t.closest('.vex-vn'))) && exTd && !exTd.classList.contains('reveal-word')) {
        exTd.classList.add('reveal-word')
        return
      }
    }

    if (inHideMean) {
      const meanTd = t.closest('td.vm') as HTMLElement | null
      if (meanTd && !meanTd.classList.contains('reveal-mean')) {
        meanTd.classList.add('reveal-mean')
        return
      }
      const exVn = t.closest('.vex-vn') as HTMLElement | null
      const exTd = t.closest('td.vex') as HTMLElement | null
      if (exVn && exTd && !exTd.classList.contains('reveal-mean')) {
        exTd.classList.add('reveal-mean')
        return
      }
    }

    const verbBtn = t.closest('[data-verb-detail]') as HTMLElement | null
    if (verbBtn?.dataset.verbDetail && onVerbDetail) {
      e.stopPropagation()
      onVerbDetail(verbBtn.dataset.verbDetail)
      return
    }

    // Allow re-hiding an already revealed cell when clicking non-button empty background
    if (inHideWord && !t.closest('[data-speak], button')) {
      const wordTd = t.closest('td.vw, td.vf') as HTMLElement | null
      if (wordTd?.classList.contains('reveal-word')) {
        wordTd.classList.remove('reveal-word')
        return
      }
    }
    if (inHideMean && !t.closest('[data-speak], button')) {
      const meanTd = t.closest('td.vm') as HTMLElement | null
      if (meanTd?.classList.contains('reveal-mean')) {
        meanTd.classList.remove('reveal-mean')
        return
      }
    }

    const el = t.closest('[data-speak]') as HTMLElement | null
    if (el?.dataset.speak) void speak(el.dataset.speak)
  }
  return <div lang="ja" className={'prose-jp ' + (className ?? '')} onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />
}
