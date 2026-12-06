export type SchoolSectionKind = 'situation' | 'phrases' | 'vocabulary' | 'kanji' | 'grammar' | 'listening' | 'conversation' | 'shadowing' | 'review'

export interface SchoolSection { id: SchoolSectionKind; kind: SchoolSectionKind; title: string; summary: string }
export interface SchoolConversationLine { speaker: 'teacher' | 'student'; jp: string; reading: string; vi: string }
export interface SchoolConversation { id: string; title: string; situation: string; lines: SchoolConversationLine[] }
export interface SchoolGrammarRow { type: string; present: string; past: string }
export interface SchoolGrammarMistake { wrong: string; right: string; note: string }
export interface SchoolGrammarPoint { title: string; structure: string; result: string; meaning: string; rows: SchoolGrammarRow[]; negatives: string[]; mistakes: SchoolGrammarMistake[]; polite: { jp: string; romaji: string; vi: string }[] }
export interface SchoolLesson {
  id: string
  title: string
  subtitle: string
  stage: string
  outcome: string
  referenceLessonIds: string[]
  sections: SchoolSection[]
  phrases: { jp: string; reading: string; vi: string; use: string }[]
  vocabulary: { jp: string; reading: string; vi: string; example: string }[]
  kanji: { char: string; reading: string; vi: string; compounds: string[]; example: string }[]
  grammar: SchoolGrammarPoint[]
  conversations: SchoolConversation[]
  shadowing: { id: string; title: string; lines: SchoolConversationLine[] }[]
}

const sections: SchoolSection[] = [
  { id: 'situation', kind: 'situation', title: 'Bối cảnh', summary: 'Bạn bước vào trường tiếng Nhật vào ngày đầu tiên.' },
  { id: 'phrases', kind: 'phrases', title: 'Câu dùng ngay', summary: 'Những câu giúp bạn mở lời, xác nhận và hỏi lại.' },
  { id: 'vocabulary', kind: 'vocabulary', title: 'Từ vựng hiện trường', summary: 'Từ cần nhìn thấy và nghe thấy trong trường.' },
  { id: 'kanji', kind: 'kanji', title: 'Kanji hiện trường', summary: 'Những chữ bạn sẽ gặp trên bảng tên, biển phòng và thông báo.' },
  { id: 'grammar', kind: 'grammar', title: 'Mẫu câu để hành động', summary: 'Học theo việc bạn muốn làm, không học theo danh sách rời.' },
  { id: 'listening', kind: 'listening', title: 'Nghe bắt ý', summary: 'Nghe câu ngắn trước khi nhìn transcript.' },
  { id: 'conversation', kind: 'conversation', title: 'Đối thoại', summary: 'Đi qua một cuộc nói chuyện trọn vẹn với giáo viên.' },
  { id: 'shadowing', kind: 'shadowing', title: 'Nói theo nhịp', summary: 'Nghe một lượt, nói đuổi theo, rồi đổi thông tin.' },
  { id: 'review', kind: 'review', title: 'Tham chiếu học lại', summary: 'Kiến thức cũ xuất hiện đúng chỗ để hỗ trợ bài mới.' },
]

const conversationLines = ([
  ['teacher', 'おはようございます。きょうから このクラスですか。', 'Ohayou gozaimasu. Kyou kara kono kurasu desu ka.', 'Chào buổi sáng. Em học lớp này từ hôm nay phải không?'],
  ['student', 'はい、そうです。グエン・ミンです。', 'Hai, sou desu. Guen Min desu.', 'Vâng ạ. Em là Nguyễn Minh.'],
  ['teacher', 'ミンさん、よろしく おねがいします。', 'Min-san, yoroshiku onegaishimasu.', 'Minh, cô mong em giúp đỡ nhé.'],
  ['student', 'こちらこそ、よろしく おねがいします。', 'Kochira koso, yoroshiku onegaishimasu.', 'Em cũng mong cô giúp đỡ ạ.'],
  ['student', 'すみません。教室は どこですか。', 'Sumimasen. Kyoushitsu wa doko desu ka.', 'Em xin lỗi, phòng học ở đâu ạ?'],
  ['teacher', '二階の 205教室です。', 'Nikai no ni-maru-go kyoushitsu desu.', 'Phòng 205 ở tầng hai.'],
  ['student', '二階ですね。ありがとうございます。', 'Nikai desu ne. Arigatou gozaimasu.', 'Tầng hai ạ. Em cảm ơn cô.'],
  ['teacher', 'はい。エレベーターの となりです。', 'Hai. Ereebeetaa no tonari desu.', 'Ừ. Phòng ở cạnh thang máy.'],
  ['student', '授業は 何時からですか。', 'Jugyou wa nanji kara desu ka.', 'Tiết học bắt đầu từ mấy giờ ạ?'],
  ['teacher', '九時からです。八時五十分までに 来てください。', 'Kuji kara desu. Hachiji gojuppun made ni kite kudasai.', 'Từ 9 giờ. Em hãy đến trước 8 giờ 50 nhé.'],
  ['student', 'わかりました。', 'Wakarimashita.', 'Em hiểu rồi ạ.'],
  ['student', '先生、もう一度 おねがいします。', 'Sensei, mou ichido onegaishimasu.', 'Thưa cô, cô nói lại một lần nữa giúp em ạ.'],
  ['teacher', '八時五十分までに 来てください。', 'Hachiji gojuppun made ni kite kudasai.', 'Hãy đến trước 8 giờ 50.'],
  ['student', 'はい、わかりました。ありがとうございます。', 'Hai, wakarimashita. Arigatou gozaimasu.', 'Vâng, em hiểu rồi. Em cảm ơn cô.'],
  ['teacher', 'では、教室で 待っています。', 'Dewa, kyoushitsu de matte imasu.', 'Vậy cô sẽ đợi em trong phòng học.'],
] as const).map(([speaker, jp, reading, vi]) => ({ speaker, jp, reading, vi }))

export const SCHOOL_LESSON_01: SchoolLesson = {
  id: 'school-01',
  title: 'Ngày đầu ở trường tiếng Nhật',
  subtitle: 'Vào lớp, hỏi phòng học, hiểu lịch học và hỏi lại khi chưa rõ',
  stage: 'Chặng 01 · Trường học',
  outcome: 'Bạn có thể tự xử lý cuộc gặp đầu tiên với giáo viên mà không chỉ học thuộc một câu trả lời.',
  referenceLessonIds: ['b01', 'b03', 'b07', 'b10'],
  sections,
  phrases: [
    { jp: 'すみません。', reading: 'Sumimasen.', vi: 'Xin lỗi / cho em hỏi.', use: 'Mở lời với giáo viên hoặc nhân viên.' },
    { jp: 'もう一度 おねがいします。', reading: 'Mou ichido onegaishimasu.', vi: 'Cô/thầy nói lại một lần nữa giúp em ạ.', use: 'Dùng khi nghe chưa kịp.' },
    { jp: 'わかりました。', reading: 'Wakarimashita.', vi: 'Em hiểu rồi ạ.', use: 'Xác nhận sau khi được giải thích.' },
    { jp: '〜は どこですか。', reading: '... wa doko desu ka.', vi: '… ở đâu ạ?', use: 'Hỏi vị trí lớp, văn phòng, thư viện.' },
  ],
  vocabulary: [
    { jp: '教室', reading: 'きょうしつ · kyoushitsu', vi: 'phòng học' },
    { jp: '授業', reading: 'じゅぎょう · jugyou', vi: 'tiết học / giờ học' },
    { jp: '先生', reading: 'せんせい · sensei', vi: 'giáo viên' },
    { jp: 'クラス', reading: 'kurasu', vi: 'lớp học' },
    { jp: '二階', reading: 'にかい · nikai', vi: 'tầng hai' },
    { jp: 'となり', reading: 'tonari', vi: 'bên cạnh' },
  ],
  grammar: [
    { title: 'Hỏi vị trí trong trường', formula: 'N は どこですか。', meaning: 'Dùng để hỏi một nơi hoặc một vật ở đâu.', example: '教室は どこですか。', note: 'Bài cũ được tham chiếu ở đây; bài mới tập trung vào việc hỏi thật trong trường.' },
    { title: 'Nối địa điểm với danh từ', formula: 'N1 の N2', meaning: 'Nói phòng nào, tầng nào hoặc vị trí nào.', example: '二階の 205教室です。', note: 'N2 là thông tin chính; N1 bổ sung phạm vi.' },
    { title: 'Yêu cầu lịch sự', formula: 'V-て ください', meaning: 'Nhờ hoặc yêu cầu người khác làm một việc.', example: '八時五十分までに 来てください。', note: 'Với giáo viên, giữ ください để câu rõ và lịch sự.' },
  ],
  conversations: [{ id: 'school-01-arrival', title: 'Vào lớp lần đầu', situation: 'Bạn gặp giáo viên, tìm phòng học và xác nhận giờ đến.', lines: conversationLines }],
  shadowing: [{ id: 'school-01-shadow', title: 'Từ cửa trường đến phòng học', lines: conversationLines.slice(4, 15) }],
}

export function schoolLessonProgress(done: SchoolSectionKind[]) {
  const total = SCHOOL_LESSON_01.sections.length
  const unique = new Set(done).size
  return { done: unique, total, ratio: unique / total }
}
