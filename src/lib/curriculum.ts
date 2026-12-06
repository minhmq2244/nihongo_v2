import type { UnitMeta } from '../types'

export type CurriculumPhase = 'foundation' | 'school' | 'daily-life' | 'n4'

export interface CurriculumTopic {
  id: string
  unitId: string
  phase: CurriculumPhase
  topic: string
  situation: string
  outcome: string
  tags: string[]
}

export const CURRICULUM_TOPICS: readonly CurriculumTopic[] = [
  { id: 't01', unitId: 'b01', phase: 'foundation', topic: 'Trường học và lớp học', situation: 'Học tập, hỏi bài và giao tiếp trong lớp', outcome: 'Xử lý các trao đổi cơ bản với giáo viên và bạn cùng lớp.', tags: ['N5', 'trường học', 'hội thoại'] },
  { id: 't02', unitId: 'b02', phase: 'foundation', topic: 'Mua sắm và ăn uống', situation: 'Hỏi giá, chọn món và thanh toán', outcome: 'Mua đồ và nói sở thích đơn giản.', tags: ['N5', 'đời sống'] },
  { id: 't03', unitId: 'b03', phase: 'foundation', topic: 'Một ngày của tôi', situation: 'Nói về giờ giấc và lịch sinh hoạt', outcome: 'Kể lịch trình trong ngày bằng câu ngắn.', tags: ['N5', 'thời gian'] },
  { id: 't04', unitId: 'b04', phase: 'foundation', topic: 'Quê hương và thành phố', situation: 'Mô tả nơi mình sống', outcome: 'So sánh và mô tả địa điểm quen thuộc.', tags: ['N5', 'mô tả'] },
  { id: 't05', unitId: 'b05', phase: 'foundation', topic: 'Ngày nghỉ và trải nghiệm', situation: 'Kể việc đã làm cuối tuần', outcome: 'Kể lại trải nghiệm và cảm tưởng.', tags: ['N5', 'quá khứ'] },
  { id: 't06', unitId: 'b06', phase: 'foundation', topic: 'Rủ bạn đi cùng', situation: 'Hẹn gặp và thống nhất kế hoạch', outcome: 'Rủ rê, xác nhận và đổi lịch hẹn.', tags: ['N5', 'thể thường'] },
  { id: 't07', unitId: 'b07', phase: 'foundation', topic: 'Ở nhà bạn', situation: 'Đến chơi, nhờ vả và trò chuyện', outcome: 'Dùng câu yêu cầu và phép lịch sự thân mật.', tags: ['N5', 'thể て'] },
  { id: 't08', unitId: 'b08', phase: 'foundation', topic: 'Gia đình và quà tặng', situation: 'Nói về người thân và tặng quà', outcome: 'Mô tả quan hệ và diễn đạt cho–nhận.', tags: ['N5', 'cho–nhận'] },
  { id: 't09', unitId: 'b09', phase: 'foundation', topic: 'Sở thích và khả năng', situation: 'Nói điều mình thích và làm được', outcome: 'Nói về sở thích, năng lực và cuối tuần.', tags: ['N5', 'khả năng'] },
  { id: 't10', unitId: 'b10', phase: 'foundation', topic: 'Đi lại và chỉ đường', situation: 'Đi xe buýt, hỏi đường và xem bản đồ', outcome: 'Hiểu chỉ dẫn và xử lý lạc đường.', tags: ['N5', 'định hướng'] },
  { id: 't11', unitId: 'b11', phase: 'foundation', topic: 'Cuộc sống hiện tại', situation: 'So sánh cuộc sống trước đây và bây giờ', outcome: 'Nói về thay đổi và thói quen.', tags: ['N5', 'so sánh'] },
  { id: 't12', unitId: 'b12', phase: 'foundation', topic: 'Thời tiết và dự đoán', situation: 'Nói về mùa, thời tiết và kế hoạch', outcome: 'Dùng thể thường để dự đoán và nêu ý kiến.', tags: ['N5+', 'thể thường'] },
  { id: 't13', unitId: 'b13', phase: 'foundation', topic: 'Quy định và nghĩa vụ', situation: 'Hiểu nội quy trường/lớp và trình tự', outcome: 'Nói điều phải làm, được phép và không cần làm.', tags: ['N5+', 'quy tắc'] },
  { id: 't14', unitId: 'b14', phase: 'foundation', topic: 'Mô tả và so sánh nâng cao', situation: 'Mô tả người, vật và lựa chọn', outcome: 'Dùng định ngữ và so sánh trong câu dài hơn.', tags: ['N5+', 'định ngữ'] },
  { id: 't15', unitId: 'b15', phase: 'foundation', topic: 'Ý kiến và thông tin', situation: 'Nói lại lời người khác và nêu quan điểm', outcome: 'Trình bày ý kiến, trích dẫn và giải thích.', tags: ['N5+', 'trích dẫn'] },
  { id: 't16', unitId: 'cd01', phase: 'school', topic: 'Trường học và thầy cô', situation: 'Hỏi bài, xin phép, nộp bài và liên lạc', outcome: 'Xử lý các cuộc trao đổi quan trọng ở trường.', tags: ['N4', 'ưu tiên'] },
  { id: 't17', unitId: 'cd02', phase: 'daily-life', topic: 'Konbini và dịch vụ', situation: 'Mua hàng, thanh toán, đổi trả', outcome: 'Nghe câu hỏi dịch vụ và phản hồi nhanh.', tags: ['N4', 'ưu tiên'] },
  { id: 't18', unitId: 'cd03', phase: 'daily-life', topic: 'Tàu điện và sự cố', situation: 'Đổi tuyến, hỏi đường, báo trễ', outcome: 'Xử lý việc đi lại trong tình huống thật.', tags: ['N4', 'di chuyển'] },
  { id: 't19', unitId: 'cd04', phase: 'daily-life', topic: 'Nhà ở và nội quy', situation: 'Rác, tiếng ồn, sửa chữa và thủ tục', outcome: 'Hiểu quy định và chuẩn bị việc cần làm.', tags: ['N4', 'sinh hoạt'] },
  { id: 't20', unitId: 'cd05', phase: 'daily-life', topic: 'Bệnh viện và sức khỏe', situation: 'Mô tả triệu chứng và nghe lời khuyên', outcome: 'Giao tiếp an toàn khi đi khám và mua thuốc.', tags: ['N4', 'sức khỏe'] },
  { id: 't21', unitId: 'cd06', phase: 'n4', topic: 'Làm thêm và nơi làm việc', situation: 'Phỏng vấn, ca làm và giao tiếp công việc', outcome: 'Nói về kinh nghiệm và yêu cầu trong công việc.', tags: ['N4+', 'công việc'] },
  { id: 't22', unitId: 'cd07', phase: 'n4', topic: 'Bạn bè và vấn đề cá nhân', situation: 'Xin lỗi, giải thích và chia sẻ cảm xúc', outcome: 'Xử lý hiểu lầm và nói về cảm xúc tự nhiên.', tags: ['N4+', 'thể thường'] },
  { id: 't23', unitId: 'cd08', phase: 'n4', topic: 'Kế hoạch và tương lai', situation: 'Đặt lịch, du lịch và nói ước mơ', outcome: 'Nói dự định, mục đích và kế hoạch.', tags: ['N4+', 'kế hoạch'] },
  { id: 't24', unitId: 'cd09', phase: 'n4', topic: 'Nhờ vả và tri ân', situation: 'Nhờ giúp, cảm ơn và viết lời nhắn', outcome: 'Dùng cho–nhận và cách nói lịch sự phù hợp.', tags: ['N4+', 'lịch sự'] },
]

const byUnitId = new Map(CURRICULUM_TOPICS.map((topic) => [topic.unitId, topic]))

export function topicOfUnit(unitId: string): CurriculumTopic | undefined {
  return byUnitId.get(unitId)
}

export function topicUnits<T extends Pick<UnitMeta, 'id'>>(units: readonly T[]): Array<{ topic: CurriculumTopic; unit: T }> {
  return CURRICULUM_TOPICS.flatMap((topic) => {
    const unit = units.find((item) => item.id === topic.unitId)
    return unit ? [{ topic, unit }] : []
  })
}
