import type { ContentIndex } from '../types'
import type { ProgressData } from '../store/progress'

export type LearningStageKind = 'review' | 'bridge' | 'context' | 'exam'

export interface LearningStage {
  id: string
  title: string
  subtitle: string
  kind: LearningStageKind
  unitIds: string[]
  primaryUnit?: string
  links: { label: string; to: string }[]
  outcome: string
}

export const LEARNING_STAGES: LearningStage[] = [
  {
    id: 'review-1-3',
    title: 'Làm quen và sinh hoạt cơ bản',
    subtitle: 'Tự giới thiệu, mua sắm, giờ giấc và động từ nền qua tình huống đời sống',
    kind: 'review',
    unitIds: ['b01', 'b02', 'b03'],
    links: [{ label: 'Mở ôn tập câu yếu', to: '/review?tab=weak' }, { label: 'Luyện nghe Bài 1', to: '/u/b01/luyen-nghe' }, { label: 'Luyện nói Bài 3', to: '/u/b03/luyen-noi' }],
    outcome: 'Nghe nhận ra câu nền và tự giới thiệu được.',
  },
  {
    id: 'review-4-7',
    title: 'Kết nối và trò chuyện tự nhiên',
    subtitle: 'Kể trải nghiệm, rủ bạn, xin phép và dùng thể て trong đời sống',
    kind: 'review',
    unitIds: ['b04', 'b05', 'b06', 'b07'],
    links: [{ label: 'Luyện nghe Bài 7', to: '/u/b07/luyen-nghe' }, { label: 'Luyện nói Bài 7', to: '/u/b07/luyen-noi' }, { label: 'Ôn SRS', to: '/review?tab=srs' }],
    outcome: 'Nói được yêu cầu, xin phép và mô tả hành động.',
  },
  {
    id: 'review-8-11',
    title: 'Đi lại, gia đình và cuộc sống',
    subtitle: 'Nói về người thân, khả năng, chỉ đường và thay đổi trong cuộc sống',
    kind: 'review',
    unitIds: ['b08', 'b09', 'b10', 'b11'],
    links: [{ label: 'Luyện nói Bài 11', to: '/u/b11/luyen-noi' }, { label: 'Hội thoại Bài 11', to: '/u/b11/hoi-thoai' }, { label: 'Ôn câu sai', to: '/review?tab=weak' }],
    outcome: 'Giữ phản xạ cũ trong khi học phần mới.',
  },
  {
    id: 'bridge-12-15',
    title: 'Cầu nối N5 → N4',
    subtitle: 'Thời tiết, quy định, định ngữ, ý kiến và thể thường trong hội thoại',
    kind: 'bridge',
    unitIds: ['b12', 'b13', 'b14', 'b15'],
    primaryUnit: 'b12',
    links: [{ label: 'Học Bài 12', to: '/u/b12/ly-thuyet' }, { label: 'Luyện nói Bài 12', to: '/u/b12/luyen-noi' }, { label: 'Kiểm tra Bài 12', to: '/u/b12/kiem-tra' }],
    outcome: 'Dùng được thể thường trước khi bước vào N4 thực dụng.',
  },
  {
    id: 'school-cd01',
    title: 'Ưu tiên 1 · Trường học',
    subtitle: 'Nghe giáo viên, hỏi lại, xin phép, nộp bài và xử lý tình huống lớp học',
    kind: 'context',
    unitIds: ['cd01'],
    primaryUnit: 'cd01',
    links: [{ label: 'Học CD01', to: '/u/cd01/ly-thuyet' }, { label: 'Nghe CD01', to: '/u/cd01/luyen-nghe' }, { label: 'Nói CD01', to: '/u/cd01/luyen-noi' }, { label: 'Hội thoại CD01', to: '/u/cd01/hoi-thoai' }],
    outcome: 'Hiểu câu hỏi của giáo viên và bật ra câu xử lý an toàn.',
  },
  {
    id: 'konbini-cd02',
    title: 'Ưu tiên 2 · Konbini',
    subtitle: 'Nghe câu nhân viên hỏi và phản hồi khi mua hàng, thanh toán, đổi trả',
    kind: 'context',
    unitIds: ['cd02'],
    primaryUnit: 'cd02',
    links: [{ label: 'Học CD02', to: '/u/cd02/ly-thuyet' }, { label: 'Nghe CD02', to: '/u/cd02/luyen-nghe' }, { label: 'Nói CD02', to: '/u/cd02/luyen-noi' }, { label: 'Hội thoại CD02', to: '/u/cd02/hoi-thoai' }],
    outcome: 'Nghe được keigo dịch vụ và trả lời nhanh.',
  },
  {
    id: 'n4-contexts',
    title: 'Đời sống Nhật Bản',
    subtitle: 'Tàu điện, nhà ở, sức khỏe và các tình huống cần xử lý ngay',
    kind: 'context',
    unitIds: ['cd03', 'cd04', 'cd05', 'cd06', 'cd07', 'cd08', 'cd09'],
    primaryUnit: 'cd03',
    links: [{ label: 'Bắt đầu CD03', to: '/u/cd03/ly-thuyet' }, { label: 'Ôn N4 câu yếu', to: '/review?tab=weak' }],
    outcome: 'Mở rộng vốn giao tiếp và phủ các mẫu N4 còn lại.',
  },
  {
    id: 'n4-checkpoints',
    title: 'Checkpoint và đề N4',
    subtitle: 'Đề tổng hợp theo chặng, workbook và mô phỏng JLPT N4',
    kind: 'exam',
    unitIds: [],
    links: [{ label: 'Đề tổng hợp', to: '/exams' }, { label: 'Đề JLPT N4 số 1', to: '/exams/jlpt-n4-01' }, { label: 'Workbook 564 câu', to: '/exams/workbook' }],
    outcome: 'Biết điểm yếu theo dạng đề và luyện đúng phần cần vá.',
  },
]

export function stageProgress(stage: LearningStage, progress: Pick<ProgressData, 'sets' | 'visited'>): number {
  if (!stage.unitIds.length) return 0
  const done = stage.unitIds.filter((id) => Object.keys(progress.sets).some((key) => key.startsWith(`${id}:`)) || progress.visited[id]).length
  return done / stage.unitIds.length
}

export function currentStage(progress: Pick<ProgressData, 'sets' | 'visited'>): LearningStage {
  return LEARNING_STAGES.find((stage) => stage.kind !== 'exam' && stageProgress(stage, progress) < 0.85) ?? LEARNING_STAGES.at(-1)!
}

export function stageExists(index: ContentIndex, stage: LearningStage): boolean {
  return stage.unitIds.every((id) => index.units.some((unit) => unit.id === id))
}
