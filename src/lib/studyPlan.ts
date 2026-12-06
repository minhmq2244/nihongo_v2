export type StudyBlockKind = 'review' | 'new' | 'speaking' | 'jlpt' | 'light' | 'break'

export interface DailyBlock {
  time: string
  title: string
  detail: string
  kind: StudyBlockKind
}

export interface StudyDay {
  day: number
  title: string
  review: string
  newLesson: string
  conversation: string
  checkpoint: string
}

export interface WeekPlan {
  week: number
  title: string
  focus: string
  outcome: string
  days: StudyDay[]
}

export const DAILY_BLOCKS: DailyBlock[] = [
  { time: '08:00–09:15', title: 'Ôn chủ động', detail: 'Ôn từ, động từ và mẫu câu cũ bằng nghe → nói → trả lời.', kind: 'review' },
  { time: '09:30–11:00', title: 'Bài học chính', detail: 'Học nội dung mới theo thứ tự lộ trình, không mở bài lan man.', kind: 'new' },
  { time: '14:00–15:15', title: 'Nghe – nói theo bài', detail: 'Nghe mù, mở script, nhại lại và tự trả lời.', kind: 'speaking' },
  { time: '15:30–16:30', title: 'Hội thoại ngữ cảnh', detail: 'Dùng lại từ của bài trong tình huống trường học hoặc konbini.', kind: 'speaking' },
  { time: '19:00–20:15', title: 'JLPT N4 · Nghe phản xạ', detail: 'Làm 2–3 track nghe theo chuẩn JLPT, chữa transcript và ghi lại dạng bẫy.', kind: 'jlpt' },
  { time: '20:30–22:00', title: 'Ôn nhẹ & nghe lại', detail: 'Làm lại câu yếu, nghe lại hội thoại và chốt tiến độ ngày.', kind: 'light' },
]

const day = (dayNumber: number, title: string, review: string, newLesson: string, conversation: string, checkpoint: string): StudyDay => ({
  day: dayNumber,
  title,
  review,
  newLesson,
  conversation,
  checkpoint,
})

export const STUDY_PLAN: WeekPlan[] = [
  {
    week: 1,
    title: 'Chẩn đoán và nối lại nền tảng',
    focus: 'Nền tảng giao tiếp · Bài 1–11',
    outcome: 'Biết chính xác lỗ hổng, không học lại toàn bộ từ đầu.',
    days: [
      day(1, 'Chẩn đoán nền', 'Bài 1–3: nghe và nói câu cốt lõi', 'Bài 11: câu hỏi – đáp về cuộc sống', 'Giới thiệu bản thân trong lớp', 'Đề chẩn đoán ngắn'),
      day(2, 'Động từ nền', 'Bài 3–5: động từ và thời gian', 'Bài 11: 〜たり・〜とき', 'Nói lịch học và hoạt động hằng ngày', 'Nghe điền + nói 5 câu'),
      day(3, 'Mẫu nối câu', 'Bài 4–6: tính từ, lý do, rủ rê', 'Bài 11: thể thân mật có kiểm soát', 'Trò chuyện với bạn cùng lớp', 'Bài tập ngữ pháp chọn lọc'),
      day(4, 'Thể て', 'Bài 7: てください・てもいい', 'Ôn kết nối Bài 8–9', 'Xin phép và nhờ giúp trong lớp', 'Nói phản xạ 8 câu'),
      day(5, 'Khả năng và chỉ đường', 'Bài 9–10: できます・chỉ đường', 'Ôn Bài 11 theo nghe', 'Hỏi phòng học và đường đi', 'Mini JLPT nghe'),
      day(6, 'Tổng hợp nền', 'Bài 1–7 theo câu yếu', 'Không mở mẫu mới', 'Hội thoại tổng hợp cấp độ nền', 'Đề tuần 1'),
      day(7, 'Ôn nhẹ', 'Nghe lại các câu sai', 'Không học mới', 'Nghe thụ động và nói lại 10 câu', 'Chốt danh sách yếu'),
    ],
  },
  {
    week: 2,
    title: 'Hoàn tất cầu nối N5',
    focus: 'Cầu nối N5 → N4',
    outcome: 'Dùng được thể thường và các mẫu nối quan trọng trước N4.',
    days: Array.from({ length: 7 }, (_, i) => day(i + 1, ['Thể thường', 'Nghĩa vụ', 'Trước – sau', 'Phỏng đoán', 'Ý kiến', 'Định ngữ', 'Đề tuần 2'][i]!, 'Ôn câu yếu tuần 1', 'CD00: mẫu trọng tâm theo ngày', 'Hội thoại học tập dùng thể thường', 'Bài tập + nói + nghe theo mẫu')),
  },
  {
    week: 3,
    title: 'Trường học: nghe giáo viên và phản hồi',
    focus: 'Trường học · CD01',
    outcome: 'Xử lý được các câu hỏi và tình huống cơ bản với giáo viên.',
    days: Array.from({ length: 7 }, (_, i) => day(i + 1, ['Hỏi lại', 'Xin giải thích', 'Xin phép', 'Báo đi muộn', 'Nộp bài', 'Ôn hội thoại', 'Đề tuần 3'][i]!, 'Ôn lại từ và mẫu câu yếu theo chủ đề', 'CD01: câu cứu nguy và kính ngữ cần dùng', 'Giáo viên hỏi – bạn trả lời', 'Nghe mù + nhập vai')),
  },
  {
    week: 4,
    title: 'Konbini và dịch vụ',
    focus: 'Konbini · CD02',
    outcome: 'Nghe được câu nhân viên hỏi và phản hồi nhanh.',
    days: Array.from({ length: 7 }, (_, i) => day(i + 1, ['Quầy thu ngân', 'Túi và đũa', 'Hâm nóng', 'Hỏi hàng', 'Đổi size', 'Đổi trả', 'Đề tuần 4'][i]!, 'Ôn CD01 và nền tảng yếu', 'CD02: khả năng, thử, quá mức, dễ/khó', 'Đóng vai khách – nhân viên', 'Nghe phản hồi nhanh')),
  },
  {
    week: 5,
    title: 'Giao thông, nhà ở và sức khỏe',
    focus: 'N4 thực dụng · CD03–CD05',
    outcome: 'Mở rộng giao tiếp sinh tồn và củng cố mẫu điều kiện/suy đoán.',
    days: Array.from({ length: 7 }, (_, i) => day(i + 1, ['Tàu điện', 'Hỏi đường', 'Nhà ở', 'Nội quy', 'Bệnh viện', 'Ôn tổng hợp', 'Đề tuần 5'][i]!, 'Ôn trường học – konbini', 'CD03–CD05 theo tình huống', 'Hỏi đường, báo sự cố, mô tả triệu chứng', 'JLPT nghe – đọc')),
  },
  {
    week: 6,
    title: 'N4 ngữ pháp và phản xạ',
    focus: 'CD06–CD09',
    outcome: 'Phủ các nhóm ngữ pháp N4 còn lại qua tình huống nói.',
    days: Array.from({ length: 7 }, (_, i) => day(i + 1, ['Kinh nghiệm', 'Sai khiến', 'Bị động', 'Kế hoạch', 'Cho – nhận', 'Tổng hợp', 'Đề tuần 6'][i]!, 'Ôn luân phiên CD01–05', 'CD06–CD09: mỗi ngày một nhóm', 'Nói tự do có cấu trúc', 'Bài tập N4 theo chủ điểm')),
  },
  {
    week: 7,
    title: 'Tăng tốc JLPT N4',
    focus: 'N4 theo dạng đề',
    outcome: 'Làm đề có thời gian và biết phần nào cần vá.',
    days: Array.from({ length: 7 }, (_, i) => day(i + 1, ['Từ vựng – Kanji', 'Ngữ pháp câu', 'Đọc ngắn', 'Đọc trung bình', 'Nghe nhiệm vụ', 'Đề thử 1', 'Chữa đề'][i]!, 'Ôn SRS và câu sai', 'Không mở bài mới', 'Nghe lại phần sai bằng hội thoại', 'Ghi lỗi theo dạng')),
  },
  {
    week: 8,
    title: 'Tổng ôn và mô phỏng N4',
    focus: 'N4 và giao tiếp thực tế',
    outcome: 'Hoàn thành đề tổng hợp và giữ phản xạ trường học/konbini.',
    days: Array.from({ length: 7 }, (_, i) => day(i + 1, ['Nền tảng', 'Trường học', 'Konbini', 'Đọc – ngữ pháp', 'Nghe', 'Đề tổng hợp', 'Tổng kết'][i]!, 'Ôn đúng lỗi cá nhân', 'Ôn theo điểm yếu, không nhồi thêm', 'Nhập vai không script', 'Đề mô phỏng + kế hoạch tiếp')),
  },
]

export const getWeekPlan = (week: number) => STUDY_PLAN.find((item) => item.week === week) ?? STUDY_PLAN[0]!
