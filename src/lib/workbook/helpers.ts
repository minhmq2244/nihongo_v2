import type { WorkbookPassage, WorkbookQuestion, WorkbookQuestionKind } from './types'

export function clozeQ(
  setId: string,
  num: number,
  trackCode: string,
  blankLabel: string,
  answer: string,
  explainVi: string,
  altAnswers?: string[],
): WorkbookQuestion {
  return {
    id: `${setId}-q${num}`,
    num,
    section: 'practical',
    partLabel: 'Khu A · A1 Nghe điền từ vào hội thoại (Cloze)',
    kind: 'listen-cloze',
    trackCode,
    prompt: `Điền từ nghe được vào ô [ ${blankLabel} ] trong đoạn thoại ${trackCode}`,
    answer,
    ...(altAnswers ? { altAnswers } : {}),
    explainVi,
  }
}

export function dictQ(
  setId: string,
  num: number,
  trackCode: string,
  sentenceIndexLabel: string,
  answer: string,
  explainVi: string,
  altAnswers?: string[],
): WorkbookQuestion {
  return {
    id: `${setId}-q${num}`,
    num,
    section: 'practical',
    partLabel: 'Khu A · A2 Nghe chép chính tả (Dictation)',
    kind: 'listen-dictation',
    trackCode,
    prompt: `Nghe và chép nguyên văn câu ${sentenceIndexLabel} (${trackCode})`,
    answer,
    ...(altAnswers ? { altAnswers } : {}),
    explainVi,
  }
}

export function conjQ(
  setId: string,
  num: number,
  prompt: string,
  subPrompt: string,
  answer: string,
  explainVi: string,
  altAnswers?: string[],
): WorkbookQuestion {
  return {
    id: `${setId}-q${num}`,
    num,
    section: 'practical',
    partLabel: 'Khu A · A3 Chia thể Động từ / Kính ngữ',
    kind: 'write-conjugate',
    prompt,
    subPrompt,
    answer,
    ...(altAnswers ? { altAnswers } : {}),
    explainVi,
  }
}

export function transQ(
  setId: string,
  num: number,
  vietPrompt: string,
  answer: string,
  explainVi: string,
  altAnswers?: string[],
): WorkbookQuestion {
  return {
    id: `${setId}-q${num}`,
    num,
    section: 'practical',
    partLabel: 'Khu A · A4 Dịch giao tiếp thực tế (Việt → Nhật)',
    kind: 'write-translate',
    prompt: vietPrompt,
    answer,
    ...(altAnswers ? { altAnswers } : {}),
    explainVi,
  }
}

export function readPracQ(
  setId: string,
  num: number,
  prompt: string,
  answer: string,
  explainVi: string,
  passage: WorkbookPassage,
  altAnswers?: string[],
): WorkbookQuestion {
  return {
    id: `${setId}-q${num}`,
    num,
    section: 'practical',
    partLabel: 'Khu A · A5 Đọc hiểu thông báo & Viết câu trả lời thực tế',
    kind: 'read-practical',
    prompt,
    passage,
    answer,
    ...(altAnswers ? { altAnswers } : {}),
    explainVi,
  }
}

export function jlptQ(
  setId: string,
  num: number,
  kind: Exclude<
    WorkbookQuestionKind,
    'listen-cloze' | 'listen-dictation' | 'write-conjugate' | 'write-translate' | 'read-practical'
  >,
  partLabel: string,
  prompt: string,
  options: string[],
  answerIndex: number,
  explainVi: string,
  extra?: {
    trackCode?: string
    subPrompt?: string
    passage?: WorkbookPassage
    hidePromptOnPdf?: boolean
    hideOptionsOnPdf?: boolean
  },
): WorkbookQuestion {
  return {
    id: `${setId}-q${num}`,
    num,
    section: 'jlpt',
    partLabel,
    kind,
    prompt,
    options,
    answerIndex,
    answer: options[answerIndex] ?? '',
    explainVi,
    ...extra,
  }
}
