// Strongly-typed schema for the 564-question Print PDF Workbook + Web Companion (/exams/workbook)

export type WorkbookQuestionKind =
  // Khu A · Thực chiến Nghe & Viết tay
  | 'listen-cloze'
  | 'listen-dictation'
  | 'write-conjugate'
  | 'write-translate'
  | 'read-practical'
  // Khu B · Đủ 16 Mondai Chuẩn JLPT N5/N4
  | 'jlpt-kanji-read'
  | 'jlpt-kanji-write'
  | 'jlpt-vocab-context'
  | 'jlpt-synonym'
  | 'jlpt-usage'
  | 'jlpt-grammar-sent'
  | 'jlpt-grammar-star'
  | 'jlpt-grammar-passage'
  | 'jlpt-read-short'
  | 'jlpt-read-mid'
  | 'jlpt-read-info'
  | 'jlpt-listen-task'
  | 'jlpt-listen-point'
  | 'jlpt-listen-summary'
  | 'jlpt-listen-utterance'
  | 'jlpt-listen-response'

export type WorkbookTrackKind =
  | 'cloze'
  | 'dictation'
  | 'jlpt-task'
  | 'jlpt-point'
  | 'jlpt-summary'
  | 'jlpt-utterance'
  | 'jlpt-response'

export interface WorkbookAudioLine {
  role: 'A' | 'B'
  name: string
  jp: string
  vi: string
}

export interface WorkbookClozeLine {
  role: 'A' | 'B'
  name: string
  /** Dialogue line with numbered blanks like "［ 1 ］" rendered on PDF */
  jpWithBlanks: string
  vi: string
}

export interface WorkbookTrack {
  /** Audio code printed verbatim on PDF (e.g. WB-CD01-L01) */
  code: string
  title: string
  kind: WorkbookTrackKind
  questionNumbers: number[]
  introVi: string
  lines: WorkbookAudioLine[]
  /** Optional spoken question appended at the end of JLPT listening tracks */
  questionJp?: string
  questionVi?: string
  /** Optional script with numbered blanks for PDF Cloze exercises */
  clozeLines?: WorkbookClozeLine[]
}

export interface WorkbookPassage {
  title: string
  bodyJp: string
  bodyVi: string
  tableRows?: [string, string][]
}

export interface WorkbookQuestion {
  id: string
  /** Question number inside its WorkbookSet (1..50 or 1..46) */
  num: number
  section: 'practical' | 'jlpt'
  partLabel: string
  kind: WorkbookQuestionKind
  trackCode?: string
  prompt: string
  subPrompt?: string
  passage?: WorkbookPassage
  options?: string[]
  answerIndex?: number
  answer: string
  altAnswers?: string[]
  explainVi: string
  /** True for JLPT Mondai 3 (Summary) & Mondai 5 (Response) where PDF hides prompt text */
  hidePromptOnPdf?: boolean
  /** True for JLPT Mondai 4 (Utterance) & Mondai 5 (Response) where options 1/2/3 are spoken */
  hideOptionsOnPdf?: boolean
}

export interface WorkbookSet {
  id: string
  group: 'n5-review' | 'n4-topic'
  level: 'N5' | 'N4'
  badge: string
  title: string
  subtitle: string
  unitRefs: string[]
  estimatedMinutes: number
  tracks: WorkbookTrack[]
  questions: WorkbookQuestion[]
}
