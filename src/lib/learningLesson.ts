import type { ProgressData } from '../store/progress'
import { b01LessonSections } from './b01Lesson'

export type LessonSectionId = 'overview' | 'communication-map' | 'foundation-questions' | 'vocab' | 'kanji' | 'grammar' | 'plain-form' | 'dialogues' | 'shadowing' | 'reading' | 'review' | 'dialogue' | 'foundation-review' | 'final-review'
export type B01LessonSectionId = LessonSectionId
export type LessonSectionKind = LessonSectionId
export type B01LessonSectionKind = LessonSectionKind

export interface LessonSection {
  id: LessonSectionId
  label: string
  shortLabel: string
  description: string
  kind: LessonSectionKind
  href: string
  progressKey: string
  total: number
  contentIds?: readonly string[]
  priorUnitId?: string
  honestFallback?: boolean
}
export type B01LessonSection = LessonSection

const SECTION_DEFS: readonly Omit<LessonSection, 'href' | 'progressKey'>[] = [
  { id: 'overview', label: 'Tổng quan', shortLabel: 'Bắt đầu', description: 'Mục tiêu, tình huống và bản đồ học của bài.', kind: 'overview', total: 1 },
  { id: 'vocab', label: 'Từ vựng mới', shortLabel: 'Từ vựng', description: 'Học các cách dùng quan trọng trong đúng tình huống của bài.', kind: 'vocab', total: 1 },
  { id: 'kanji', label: 'Kanji mới', shortLabel: 'Kanji', description: 'Nhận diện, đọc và gặp lại Kanji trong câu thực tế.', kind: 'kanji', total: 1 },
  { id: 'grammar', label: 'Ngữ pháp mới', shortLabel: 'Ngữ pháp', description: 'Hiểu mẫu câu, sắc thái và luyện dùng chủ động.', kind: 'grammar', total: 1 },
  { id: 'dialogue', label: 'Hội thoại thực tế', shortLabel: 'Hội thoại', description: 'Nghe người thật nói trong bối cảnh của bài.', kind: 'dialogue', total: 1 },
  { id: 'shadowing', label: 'Shadowing', shortLabel: 'Shadowing', description: 'Nghe mẫu, bắt nhịp và nói đuổi theo từng câu.', kind: 'shadowing', total: 1 },
  { id: 'reading', label: 'Đọc hiểu', shortLabel: 'Đọc hiểu', description: 'Đọc đoạn ngắn và kiểm tra khả năng nắm thông tin.', kind: 'reading', total: 1 },
  { id: 'foundation-review', label: 'Ôn lại kiến thức cũ', shortLabel: 'Ôn cũ', description: 'Gặp lại từ, Kanji và mẫu câu cũ trong ngữ cảnh mới.', kind: 'foundation-review', total: 1, honestFallback: true },
  { id: 'final-review', label: 'Tổng ôn bài', shortLabel: 'Tổng ôn', description: 'Chốt bài bằng bài luyện ngắn và biết phần cần quay lại.', kind: 'final-review', total: 1 },
]

export function lessonSections(unitId: string): readonly LessonSection[] {
  const defs = unitId === 'b01'
    ? b01LessonSections().map((item) => ({ ...item, kind: item.id, shortLabel: item.label, total: 1 }))
    : SECTION_DEFS
  return defs.map((item) => ({ ...item, href: `/learning-path/${unitId}/${item.id}`, progressKey: `${unitId}:learning-path:${item.id}` }))
}

export function lessonPath(unitId: string, id: LessonSectionId = 'overview'): string {
  return lessonSections(unitId).find((item) => item.id === id)?.href ?? `/learning-path/${unitId}/overview`
}

export function lessonProgressKey(unitId: string, id: LessonSectionId): string {
  return `${unitId}:learning-path:${id}`
}

export function lessonSection(unitId: string, id: LessonSectionId): LessonSection {
  return lessonSections(unitId).find((item) => item.id === id) ?? lessonSections(unitId)[0]!
}

export interface LessonSectionProgress { done: number; total: number; ratio: number }
export function lessonSectionProgress(unitId: string, id: LessonSectionId, progress: Pick<ProgressData, 'marks' | 'sets'>): LessonSectionProgress
export function lessonSectionProgress(id: LessonSectionId, progress: Pick<ProgressData, 'marks' | 'sets'>): LessonSectionProgress
export function lessonSectionProgress(unitIdOrId: string, idOrProgress: LessonSectionId | Pick<ProgressData, 'marks' | 'sets'>, maybeProgress?: Pick<ProgressData, 'marks' | 'sets'>): LessonSectionProgress {
  const unitId = maybeProgress ? unitIdOrId : 'b01'
  const id = (maybeProgress ? idOrProgress : unitIdOrId) as LessonSectionId
  const progress = maybeProgress ?? idOrProgress as Pick<ProgressData, 'marks' | 'sets'>
  const item = lessonSection(unitId, id)
  const key = lessonProgressKey(unitId, id)
  const saved = progress.sets[key]
  const marked = Object.keys(progress.marks ?? {}).some((candidate) => candidate.startsWith(`${key}:`))
  const done = saved || marked ? 1 : 0
  return { done, total: item.total, ratio: done / Math.max(1, item.total) }
}

// Compatibility aliases for the original Bài 1 manifest API.
export const B01_LESSON_SECTIONS = lessonSections('b01')
export const b01LessonPath = (id: B01LessonSectionId = 'overview') => lessonPath('b01', id)
export const b01ProgressKey = (id: B01LessonSectionId) => lessonProgressKey('b01', id)
export const b01Section = (id: B01LessonSectionId) => lessonSection('b01', id)
export const lessonSectionProgressLegacy = (id: B01LessonSectionId, progress: Pick<ProgressData, 'marks' | 'sets'>) => lessonSectionProgress('b01', id, progress)
