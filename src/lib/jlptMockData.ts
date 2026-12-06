// Mock JLPT N4 exams (3 timed sections + TTS listening + official 180-point scoring)

export type JlptSectionKey = 'vocab' | 'grammarReading' | 'listening'

export interface JlptAudioLine {
  role: 'A' | 'B'
  name: string
  jp: string
  vi: string
}

export interface JlptQuestion {
  id: string
  section: JlptSectionKey
  mondai: string
  prompt: string
  passage?: {
    title: string
    bodyJp: string
    bodyVi: string
  }
  audio?: {
    introVi: string
    lines: JlptAudioLine[]
    questionJp: string
    questionVi: string
  }
  options: [string, string, string, string]
  answerIndex: 0 | 1 | 2 | 3
  explainVi: string
}

export interface JlptSectionMeta {
  key: JlptSectionKey
  title: string
  subtitle: string
  durationMinutes: number
}

export interface JlptMockExam {
  id: string
  title: string
  subtitle: string
  level: 'N4'
  sections: JlptSectionMeta[]
  questions: JlptQuestion[]
}

export interface JlptSectionScore {
  key: JlptSectionKey
  title: string
  correct: number
  total: number
  rawPct: number
}

export interface JlptMockScore {
  totalCorrect: number
  totalQuestions: number
  langKnowledgeReadingScore: number // out of 120 (pass >= 38)
  listeningScore: number // out of 60 (pass >= 19)
  totalScore: number // out of 180 (pass >= 90)
  passedOverall: boolean
  passedLangSection: boolean
  passedListeningSection: boolean
  passed: boolean
  bySection: JlptSectionScore[]
}

const DEFAULT_SECTIONS: JlptSectionMeta[] = [
  {
    key: 'vocab',
    title: 'Phần 1 · Từ vựng & Chữ Hán (文字・語彙)',
    subtitle: 'Mondai 1–5: Đọc Kanji, Viết Kanji, Điền từ, Đồng nghĩa & Cách dùng từ',
    durationMinutes: 25,
  },
  {
    key: 'grammarReading',
    title: 'Phần 2 · Ngữ pháp & Đọc hiểu (文法・読解)',
    subtitle: 'Ngữ pháp N4, Ghép câu ★, Đọc hiểu thông báo/bài ngắn & trung bình',
    durationMinutes: 55,
  },
  {
    key: 'listening',
    title: 'Phần 3 · Nghe hiểu Audio TTS (聴解)',
    subtitle: 'Nghe hội thoại tự nhiên A/B chuẩn Mondai 1–4 và trả lời câu hỏi',
    durationMinutes: 35,
  },
]

export function scoreJlptMock(exam: JlptMockExam, answers: Record<string, number>): JlptMockScore {
  const buckets: Record<JlptSectionKey, { correct: number; total: number }> = {
    vocab: { correct: 0, total: 0 },
    grammarReading: { correct: 0, total: 0 },
    listening: { correct: 0, total: 0 },
  }

  for (const q of exam.questions) {
    buckets[q.section].total += 1
    if (answers[q.id] === q.answerIndex) {
      buckets[q.section].correct += 1
    }
  }

  const bySection: JlptSectionScore[] = exam.sections.map((s) => {
    const b = buckets[s.key]
    return {
      key: s.key,
      title: s.title,
      correct: b.correct,
      total: b.total,
      rawPct: b.total > 0 ? Math.round((b.correct / b.total) * 100) : 0,
    }
  })

  const langCorrect = buckets.vocab.correct + buckets.grammarReading.correct
  const langTotal = buckets.vocab.total + buckets.grammarReading.total
  const listenCorrect = buckets.listening.correct
  const listenTotal = buckets.listening.total

  const langKnowledgeReadingScore = langTotal > 0 ? Math.round((langCorrect / langTotal) * 120) : 0
  const listeningScore = listenTotal > 0 ? Math.round((listenCorrect / listenTotal) * 60) : 0
  const totalScore = langKnowledgeReadingScore + listeningScore

  const passedOverall = totalScore >= 90
  const passedLangSection = langKnowledgeReadingScore >= 38
  const passedListeningSection = listeningScore >= 19

  return {
    totalCorrect: langCorrect + listenCorrect,
    totalQuestions: exam.questions.length,
    langKnowledgeReadingScore,
    listeningScore,
    totalScore,
    passedOverall,
    passedLangSection,
    passedListeningSection,
    passed: passedOverall && passedLangSection && passedListeningSection,
    bySection,
  }
}

export const JLPT_N4_MOCKS: JlptMockExam[] = [
  {
    id: 'jlpt-n4-01',
    title: 'Đề thi thử JLPT N4 · Số 01',
    subtitle: 'Chuẩn cấu trúc 3 phần: Từ vựng/Kanji · Ngữ pháp/Đọc hiểu · Nghe hiểu TTS (36 câu trọng tâm N4)',
    level: 'N4',
    sections: DEFAULT_SECTIONS,
    questions: [
      // --- PHẦN 1: TỪ VỰNG & KANJI (12 câu) ---
      {
        id: 'n4-01-q01',
        section: 'vocab',
        mondai: 'Mondai 1 · Cách đọc Kanji',
        prompt: '電車（でんしゃ）が 遅（おく）れた ので、<u>急行</u>に 乗（の）り換（か）えました。',
        options: ['きゅうこう', 'きゅこう', 'きゅうごう', 'くうこう'],
        answerIndex: 0,
        explainVi: '急行 đọc là きゅうこう (tàu tốc hành).',
      },
      {
        id: 'n4-01-q02',
        section: 'vocab',
        mondai: 'Mondai 1 · Cách đọc Kanji',
        prompt: '市役所（しやくしょ）で 住民票（じゅうみんひょう）の <u>手続き</u>を しました。',
        options: ['てづき', 'てつづき', 'しゅつづき', 'てつぎ'],
        answerIndex: 1,
        explainVi: '手続き (thủ tục) đọc là てつづき.',
      },
      {
        id: 'n4-01-q03',
        section: 'vocab',
        mondai: 'Mondai 1 · Cách đọc Kanji',
        prompt: '先生（せんせい）の <u>研究室</u>へ レポートを 出（だ）しに 行（い）きました。',
        options: ['けんきゅしつ', 'けんきょうしつ', 'けんきゅうしつ', 'げんきゅうしつ'],
        answerIndex: 2,
        explainVi: '研究室 đọc là けんきゅうしつ (phòng nghiên cứu).',
      },
      {
        id: 'n4-01-q04',
        section: 'vocab',
        mondai: 'Mondai 2 · Chọn Kanji đúng',
        prompt: '熱（ねつ）が あるので、<u>びょういん</u>の 内科（ないか）で 診（み）て もらいました。',
        options: ['病員', '病院', '美容院', '病陰'],
        answerIndex: 1,
        explainVi: '病院 (bệnh viện); 美容院 (tiệm làm tóc).',
      },
      {
        id: 'n4-01-q05',
        section: 'vocab',
        mondai: 'Mondai 2 · Chọn Kanji đúng',
        prompt: '駅（えき）の 前（まえ）の <u>こうさてん</u>を 右（みぎ）に 曲（ま）がって ください。',
        options: ['交差転', '校差点', '交差点', '公差点'],
        answerIndex: 2,
        explainVi: '交差点 (giao lộ / ngã tư).',
      },
      {
        id: 'n4-01-q06',
        section: 'vocab',
        mondai: 'Mondai 3 · Điền từ theo ngữ cảnh',
        prompt: 'バスに 乗（の）る 前（まえ）に、ICカードに お金（かね）を （　　）して おきました。',
        options: ['キャンセル', 'チャージ', 'コピー', 'チェックアウト'],
        answerIndex: 1,
        explainVi: 'チャージします: nạp tiền vào thẻ IC.',
      },
      {
        id: 'n4-01-q07',
        section: 'vocab',
        mondai: 'Mondai 3 · Điền từ theo ngữ cảnh',
        prompt: 'ゴミ置（お）き場（ば）では、ペットボトルと 燃（も）える ごみを きちんと （　　）しなければ なりません。',
        options: ['分別', '予約', '面接', '欠席'],
        answerIndex: 0,
        explainVi: '分別します (ぶんべつ): phân loại rác.',
      },
      {
        id: 'n4-01-q08',
        section: 'vocab',
        mondai: 'Mondai 3 · Điền từ theo ngữ cảnh',
        prompt: '薬局（やっきょく）で お薬（くすり）を もらう とき、病院（びょういん）の （　　）を 出（だ）します。',
        options: ['問診票', '処方箋', '領収書', '履歴書'],
        answerIndex: 1,
        explainVi: '処方箋 (しょほうせん): đơn thuốc bác sĩ kê để ra hiệu thuốc lấy.',
      },
      {
        id: 'n4-01-q09',
        section: 'vocab',
        mondai: 'Mondai 4 · Từ đồng nghĩa gần nhất',
        prompt: 'この 部屋（へや）は <u>家賃（やちん）</u>が 安（やす）いので 人気（にんき）が あります。',
        options: [
          '毎月（まいつき） 払（はら）う 電気代（でんきだい）',
          'アパートを 借（か）りる ために 毎月（まいつき） 払（はら）う お金（かね）',
          'ホテルに 泊（と）まる ときの 食事代（しょくじだい）',
          '引（ひ）っ越（こ）しの ときに 1回（いっかい）だけ 払（はら）う 礼金（れいきん）',
        ],
        answerIndex: 1,
        explainVi: '家賃 (tiền thuê nhà hàng tháng) = tiền trả mỗi tháng để thuê căn hộ.',
      },
      {
        id: 'n4-01-q10',
        section: 'vocab',
        mondai: 'Mondai 4 · Từ đồng nghĩa gần nhất',
        prompt: '<u>うっかり</u> 電車（でんしゃ）の 中（なか）に 傘（かさ）を 忘（わす）れて しまいました。',
        options: ['わざと', '気（き）をつけないで 間違（まちが）えて', '一生懸命（いっしょうけんめい）', 'すぐ'],
        answerIndex: 1,
        explainVi: 'うっかり = sơ ý, lơ đễnh dẫn tới nhầm lẫn/quên.',
      },
      {
        id: 'n4-01-q11',
        section: 'vocab',
        mondai: 'Mondai 5 · Cách dùng từ đúng',
        prompt: 'Từ nào dùng ĐÚNG cho 「しっかり」?',
        options: [
          '風邪（かぜ）を ひかない ように、手洗（てあら）いと うがいを しっかり して います。',
          '今日（きょう）の 映画（えいが）は しっかり 1時間（いちじかん） おもしろかったです。',
          'この バッグは しっかり 5,000円（えん）だけ でした。',
          'しっかり 駅（えき）へ 歩（ある）いて 10分（じゅっぷん） です。',
        ],
        answerIndex: 0,
        explainVi: 'しっかり + động từ = thực hiện kỹ lưỡng, chắc chắn, cẩn thận.',
      },
      {
        id: 'n4-01-q12',
        section: 'vocab',
        mondai: 'Mondai 5 · Cách dùng từ đúng',
        prompt: 'Từ nào dùng ĐÚNG cho 「割（わ）れる」?',
        options: [
          '私（わたし）は うっかり お皿（さら）を 割（わ）れました。',
          '昨日（きのう）の 地震（じしん）で 窓（まど）の ガラスが 割（わ）れました。',
          '先生（せんせい）が 黒板（こくばん）に 漢字（かんじ）を 割（わ）れました。',
          '駅（えき）まで 走（はし）ったら 足（あし）が 割（わ）れました。',
        ],
        answerIndex: 1,
        explainVi: '割れる là tự động từ (N が 割れる: kính bị vỡ), còn người làm vỡ dùng tha động từ 割る.',
      },

      // --- PHẦN 2: NGỮ PHÁP & ĐỌC HIỂU (12 câu) ---
      {
        id: 'n4-01-q13',
        section: 'grammarReading',
        mondai: 'Mondai 1 · Ngữ pháp câu',
        prompt: '明日（あした） 友達（ともだち）が 遊（あそ）びに 来（く）る ので、今日（きょう）の うちに 部屋（へや）を 掃除（そうじ）して （　　）。',
        options: ['あります', 'おきます', 'しまいます', 'みます'],
        answerIndex: 1,
        explainVi: 'V-ておきます: làm sẵn trước để chuẩn bị cho việc sắp tới.',
      },
      {
        id: 'n4-01-q14',
        section: 'grammarReading',
        mondai: 'Mondai 1 · Ngữ pháp câu',
        prompt: '先生（せんせい）、明日（あした）の 発表（はっぴょう）の 順番（じゅんばん）を 教（おし）えて （　　）ませんか。',
        options: ['いただき', 'いただけ', 'ください', 'くれ'],
        answerIndex: 1,
        explainVi: 'V-ていただけませんか: nhờ ai đó làm giúp một cách trang trọng.',
      },
      {
        id: 'n4-01-q15',
        section: 'grammarReading',
        mondai: 'Mondai 1 · Ngữ pháp câu',
        prompt: '今朝（けさ）は 38度（ど）も 熱（ねつ）が ある （　　）、学校（がっこう）を 休（やす）む ことに しました。',
        options: ['のに', 'ので', 'ても', 'ながら'],
        answerIndex: 1,
        explainVi: '〜ので: nêu nguyên nhân khách quan/lịch sự ("Vì sáng nay sốt tận 38 độ nên...").',
      },
      {
        id: 'n4-01-q16',
        section: 'grammarReading',
        mondai: 'Mondai 1 · Ngữ pháp câu',
        prompt: '私（わたし）は 国（くに）の 喫茶店（きっさてん）で 半年（はんとし） アルバイトを （　　） ことが あります。',
        options: ['する', 'して', 'した', 'しよう'],
        answerIndex: 2,
        explainVi: 'V-た ことが あります: diễn tả trải nghiệm đã từng làm trong quá khứ.',
      },
      {
        id: 'n4-01-q17',
        section: 'grammarReading',
        mondai: 'Mondai 1 · Ngữ pháp câu',
        prompt: '急（いそ）いで 家（いえ）を 出（で）た （　　）、電車（でんしゃ）に 間（ま）に 合（あ）いませんでした。',
        options: ['から', 'のに', 'ために', 'ように'],
        answerIndex: 1,
        explainVi: '〜のに: "Rõ ràng đã ra khỏi nhà vội thế mà vẫn không kịp tàu" (trái kỳ vọng).',
      },
      {
        id: 'n4-01-q18',
        section: 'grammarReading',
        mondai: 'Mondai 1 · Ngữ pháp câu',
        prompt: '来月（らいげつ） 日本（にほん）の 大学（だいがく）へ 進学（しんがく）する （　　）、今（いま） 毎日（まいにち） 漢字（かんじ）を 勉強（べんきょう）して います。',
        options: ['ために', 'ように', 'うちに', 'あいだに'],
        answerIndex: 0,
        explainVi: 'V(từ điển) + ために: chỉ mục đích chủ động hướng tới kết quả cụ thể.',
      },
      {
        id: 'n4-01-q19',
        section: 'grammarReading',
        mondai: 'Mondai 2 · Sắp xếp từ thành câu (Tìm vị trí ★)',
        prompt: '日本語（にほんご）の 歌（うた）を ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ に なりました。',
        options: ['意味（いみ）が', '毎日（まいにち） 聞（き）く うちに', 'わかる', 'ように'],
        answerIndex: 2,
        explainVi: 'Thứ tự đúng: [毎日聞くうちに] → [意味が] → [★ わかる] → [ように] なりました.',
      },
      {
        id: 'n4-01-q20',
        section: 'grammarReading',
        mondai: 'Mondai 2 · Sắp xếp từ thành câu (Tìm vị trí ★)',
        prompt: '先生（せんせい）が ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ こと に なりました。',
        options: ['スピーチ大会（たいかい）に', '出（で）る', 'くださった', '推薦（すいせん）して'],
        answerIndex: 0,
        explainVi: 'Thứ tự đúng: [推薦して] → [くださった] → [★ スピーチ大会に] → [出る] ことになりました (Nhờ thầy tiến cử nên tôi được tham gia đại hội hùng biện).',
      },
      {
        id: 'n4-01-q21',
        section: 'grammarReading',
        mondai: 'Mondai 3 · Đọc hiểu đoạn văn ngắn',
        prompt: 'なぜ ミンさんは 金曜日（きんようび）の 午後（ごご） アルバイトを 休（やす）みますか。',
        passage: {
          title: 'メモ · Liên lạc đổi ca làm thêm',
          bodyJp:
            '店長（てんちょう）へ。来週（らいしゅう）の 金曜日（きんようび）ですが、大学（だいがく）の 奨学金（しょうがくきん）の 面接（めんせつ）が 入（はい）って しまった ため、夕方（ゆうがた）の シフトを 休（やす）ませて いただけないでしょうか。代（か）わりに 土曜日（どようび）の 朝（あさ）に 入（はい）る ことは できます。よろしく お願（ねが）いいたします。',
          bodyVi:
            'Gửi quản lý. Thứ Sáu tuần sau em bị trùng lịch phỏng vấn học bổng ở trường đại học nên cho em xin phép nghỉ ca chiều tối được không ạ? Thay vào đó em có thể làm bù vào sáng thứ Bảy ạ.',
        },
        options: [
          '風邪（かぜ）を ひいて 熱（ねつ）が ある から',
          '大学（だいがく）の 奨学金（しょうがくきん）の 面接（めんせつ）が ある から',
          '土曜日（どようび）に 旅行（りょこう）へ 行（い）く から',
          'アルバイトを やめる つもりだ から',
        ],
        answerIndex: 1,
        explainVi: 'Trong lời nhắn ghi rõ lý do là trùng lịch phỏng vấn học bổng đại học (奨学金の面接).',
      },
      {
        id: 'n4-01-q22',
        section: 'grammarReading',
        mondai: 'Mondai 3 · Đọc hiểu đoạn văn ngắn',
        prompt: 'この お知らせに ついて 正（ただ）しい ものは どれですか。',
        passage: {
          title: 'お知らせ · Thông báo bãi rác khu chung cư',
          bodyJp:
            '来月（らいげつ） 1日（ついたち）から、ペットボトルは 毎週（まいしゅう） 水曜日（すいようび）の 朝（あさ） 8時（はちじ）までに 出（だ）す ことに なりました。出（だ）す 前（まえ）に 必（かなら）ず 中（なか）を 水（みず）で 洗（あら）って、ラベルを はがして ください。夜（よる）のうちに 置（お）いて おく ことは 禁止（きんし）です。',
          bodyVi:
            'Từ ngày 1 tháng sau, chai nhựa PET quy định mang ra trước 8 giờ sáng thứ Tư hàng tuần. Trước khi đổ nhất định rửa sạch bên trong bằng nước và bóc nhãn mác. Cấm đặt rác từ đêm hôm trước.',
        },
        options: [
          '火曜日（かようび）の 夜（よる）のうちに ペットボトルを 出（だ）して おきます。',
          'ラベルを 貼（は）った まま 水曜日（すいようび）の 朝（あさ）に 出（だ）します。',
          '中（なか）を 水（みず）で 洗（あら）い、ラベルを はがして 水曜日（すいようび）の 朝（あさ） 8時（はちじ）までに 出（だ）します。',
          '来月（らいげつ）からは 毎日（まいにち） いつでも ペットボトルを 出（だ）せます。',
        ],
        answerIndex: 2,
        explainVi: 'Phải rửa bên trong bằng nước, bóc nhãn và mang ra trước 8h sáng thứ Tư.',
      },
      {
        id: 'n4-01-q23',
        section: 'grammarReading',
        mondai: 'Mondai 3 · Đọc hiểu đoạn văn trung bình',
        prompt: '筆者（ひっしゃ）は どうして 最近（さいきん） あまり 風邪（かぜ）を ひかなく なりましたか。',
        passage: {
          title: '作文 · Thói quen sống khỏe tại Nhật',
          bodyJp:
            '私（わたし）は 去年（きょねん） 日本（にほん）へ 来（き）た ばかりの ころ、アルバイトが 忙（いそが）しくて よく カップラーメンばかり 食（た）べて いました。それで 11月（じゅういちがつ）に 強（つよ）い 風邪（かぜ）を ひいて 3日（みっか）も 休（やす）んで しまいました。それ から 生活（せいかつ）を 変（か）える ことに して、毎晩（まいばん） 野菜（やさい）スープを 作（つく）り、夜（よる） 11時（じゅういちじ）までに 寝（ね）る ように しました。その おかげで、今年（ことし）は 一度（いちど）も 病院（びょういん）へ 行（い）かない ほど 元気（げんき）に なりました。',
          bodyVi:
            'Năm ngoái lúc mới sang Nhật, vì làm thêm bận nên tôi toàn ăn mì ly và bị cảm nặng nghỉ mất 3 ngày. Từ đó tôi quyết định đổi lối sống, tối nào cũng nấu súp rau và đi ngủ trước 11 giờ. Nhờ vậy năm nay tôi khỏe tới mức chưa phải đi bệnh viện lần nào.',
        },
        options: [
          'アルバイトを 全部（ぜんぶ） やめた から',
          '病院（びょういん）の 薬（くすり）を 毎日（まいにち） 飲（の）んで いる から',
          '野菜（やさい）を 食（た）べて、夜（よる） 11時（じゅういちじ）までに 寝（ね）る ように した から',
          'カップラーメンを 温（あたた）めて 食（た）べる ように した から',
        ],
        answerIndex: 2,
        explainVi: 'Từ khi ăn súp rau và đi ngủ trước 11h, tác giả không bị ốm nữa.',
      },
      {
        id: 'n4-01-q24',
        section: 'grammarReading',
        mondai: 'Mondai 3 · Đọc hiểu đoạn văn trung bình',
        prompt: '文章（ぶんしょう）の 内容（ないよう）と 合（あ）って いる ものは どれですか。',
        passage: {
          title: 'メール · Hẹn lịch gặp thầy giáo',
          bodyJp:
            '山田（やまだ）先生（せんせい）、お世話（せわ）に なって おります。2年（にねん）の ミンです。明日（あした）の 午後（ごご） 3時（さんじ）に 研究室（けんきゅうしつ）へ 伺（うかが）う 約束（やくそく）でしたが、電車（でんしゃ）の 遅延（ちえん）ではなく、市役所（しやくしょ）の 手続き（てつづき）が 予定（よてい）より 長（なが）く かかって しまいそうです。4時（よじ）に 変更（へんこう）して いただいても よろしいでしょうか。',
          bodyVi:
            'Thưa thầy Yamada, em là Minh năm 2. Em có hẹn ghé phòng nghiên cứu lúc 3 giờ chiều mai, nhưng thủ tục ở tòa thị chính có vẻ kéo dài hơn dự kiến. Xin thầy cho em đổi sang 4 giờ được không ạ?',
        },
        options: [
          'ミンさんは 電車（でんしゃ）が 遅（おく）れる ので 4時（よじ）に 変（か）えたいです。',
          'ミンさんは 明日（あした）の 4時（よじ）に 先生（せんせい）の 部屋（へや）へ 行（い）きたいと お願（ねが）いして います。',
          '山田（やまだ）先生（せんせい）は 市役所（しやくしょ）へ 行（い）く つもりです。',
          'ミンさんは 明日（あした） 授業（じゅぎょう）を 全部（ぜんぶ） 休（やす）みます。',
        ],
        answerIndex: 1,
        explainVi: 'Min xin đổi lịch hẹn ở phòng thầy sang 4 giờ chiều mai do thủ tục tòa thị chính kéo dài.',
      },

      // --- PHẦN 3: NGHE HIỂU AUDIO TTS (12 câu) ---
      {
        id: 'n4-01-q25',
        section: 'listening',
        mondai: 'Mondai 1 · 課題理解 (Nghe tìm việc cần làm)',
        prompt: '男（おとこ）の 学生（がくせい）は この あと まず 何（なに）を しなければ なりませんか。',
        audio: {
          introVi: 'Nghe hội thoại giữa cô giáo và nam sinh viên về bài nộp báo cáo.',
          lines: [
            { role: 'A', name: '先生', jp: 'ミンさん、さっき 出（だ）して くれた レポートを 見（み）ましたよ。', vi: 'Minh ơi, cô xem báo cáo em vừa nộp rồi đấy.' },
            { role: 'B', name: '学生', jp: 'ありがとう ございます。どう でしたか。', vi: 'Em cảm ơn cô ạ. Thế nào ạ cô?' },
            { role: 'A', name: '先生', jp: '内容（ないよう）は とても いいですが、3ページの 漢字（かんじ）が 2つ 間違（まちが）って いますね。', vi: 'Nội dung rất tốt nhưng có 2 chữ Kanji ở trang 3 bị sai đấy.' },
            { role: 'B', name: '学生', jp: 'あっ、本当（ほんとう）ですか！すぐ 直（なお）して、もう 一度（いちど） 印刷（いんさつ）しますか。', vi: 'Á thật ạ! Em sửa ngay rồi in lại một bản nhé?' },
            { role: 'A', name: '先生', jp: 'いいえ、紙（かみ）で 出（だ）さなくて いいですよ。今日（きょう）の 5時（ごじ）までに 直（なお）して、メールで 送（おく）って ください。', vi: 'Không cần nộp bản giấy đâu. Sửa rồi gửi qua email trước 5 giờ hôm nay cho cô nhé.' },
          ],
          questionJp: '男（おとこ）の 学生（がくせい）は この あと 何（なに）を しますか。',
          questionVi: 'Nam sinh viên sẽ làm gì sau đây?',
        },
        options: [
          'レポートを もう 一度（いちど） 印刷（いんさつ）して 紙（かみ）で 出（だ）します',
          '間違（まちが）えた 漢字（かんじ）を 直（なお）して、メールで 送（おく）ります',
          '明日（あした）の 朝（あさ）、研究室（けんきゅうしつ）へ 持（も）って 行（い）きます',
          '何（なに）も しなくて いいです',
        ],
        answerIndex: 1,
        explainVi: 'Cô giáo nói không cần in giấy, hãy sửa lại chữ Kanji sai và gửi qua email trước 5 giờ.',
      },
      {
        id: 'n4-01-q26',
        section: 'listening',
        mondai: 'Mondai 1 · 課題理解 (Nghe tìm việc cần làm)',
        prompt: '女（おんな）の 人（ひと）は 郵便局（ゆうびんきょく）へ どう 行（い）きますか。',
        audio: {
          introVi: 'Nghe người phụ nữ hỏi đường nhân viên nhà ga.',
          lines: [
            { role: 'B', name: '女の人', jp: 'すみません、この 近く（ちかく）に 郵便局（ゆうびんきょく）は ありますか。', vi: 'Xin lỗi, gần đây có bưu điện không ạ?' },
            { role: 'A', name: '駅員', jp: 'はい。この 東口（ひがしぐち）を 出（で）て、まっすぐ 行（い）くと 大（おお）きい 交差点（こうさてん）が あります。', vi: 'Có ạ. Ra cửa Đông này đi thẳng sẽ tới một ngã tư lớn.' },
            { role: 'B', name: '女の人', jp: '交差点（こうさてん）を 右（みぎ）に 曲（ま）がるんですか。', vi: 'Rẽ phải ở ngã tư đó phải không ạ?' },
            { role: 'A', name: '駅員', jp: 'いいえ、信号（しんごう）を 渡（わた）ってから 左（ひだり）の 角（かど）を 曲（ま）がって ください。すぐ 橋（はし）の 手前（てまえ）に ありますよ。', vi: 'Không, qua đèn tín hiệu rồi rẽ góc bên trái nhé. Ở ngay trước cây cầu đấy ạ.' },
          ],
          questionJp: '女（おんな）の 人（ひと）は 交差点（こうさてん）で どう しますか。',
          questionVi: 'Người phụ nữ làm gì ở ngã tư?',
        },
        options: [
          '交差点（こうさてん）を 右（みぎ）に 曲（ま）がります',
          '信号（しんごう）を 渡（わた）って 左（ひだり）に 曲（ま）がります',
          '橋（はし）を 渡（わた）って まっすぐ 行（い）きます',
          '西口（にしぐち）へ 戻（もど）ります',
        ],
        answerIndex: 1,
        explainVi: 'Nhân viên chỉ rõ: Băng qua đèn tín hiệu rồi rẽ góc bên trái (trước cây cầu).',
      },
      {
        id: 'n4-01-q27',
        section: 'listening',
        mondai: 'Mondai 1 · 課題理解 (Nghe tìm việc cần làm)',
        prompt: '男（おとこ）の 人（ひと）は 薬（くすり）を 飲（の）んだ あと、何（なに）を しませんか。',
        audio: {
          introVi: 'Nghe dược sĩ dặn bệnh nhân tại hiệu thuốc.',
          lines: [
            { role: 'A', name: '薬剤師', jp: 'この 白（しろ）い 薬（くすり）は、朝（あさ）と 夜（よる）の ご飯（はん）の 後（あと）に 飲（の）んで ください。', vi: 'Thuốc trắng này hãy uống sau bữa sáng và bữa tối nhé.' },
            { role: 'B', name: '男の人', jp: 'はい、わかりました。今日（きょう）は お風呂（ふろ）に 入（はい）っても 大丈夫（だいじょうぶ）ですか。', vi: 'Vâng em hiểu rồi. Hôm nay tắm bồn có sao không ạ?' },
            { role: 'A', name: '薬剤師', jp: 'シャワーだけなら 構（かま）いませんが、飲（の）むと 眠（ねむ）く なりますから 車（くるま）の 運転（うんてん）は しないで ください。', vi: 'Chỉ tắm vòi sen thì được, nhưng thuốc gây buồn ngủ nên đừng lái xe nhé.' },
          ],
          questionJp: '薬（くすり）を 飲（の）んだ あと、して は いけない ことは 何（なん）ですか。',
          questionVi: 'Sau khi uống thuốc không được làm gì?',
        },
        options: [
          'ご飯（はん）を 食（た）べる こと',
          '水（みず）を たくさん 飲（の）む こと',
          '車（くるま）を 運転（うんてん）する こと',
          'シャワーを 浴（あ）びる こと',
        ],
        answerIndex: 2,
        explainVi: 'Thuốc gây buồn ngủ nên cấm lái xe (車の運転はしないでください).',
      },
      {
        id: 'n4-01-q28',
        section: 'listening',
        mondai: 'Mondai 2 · ポイント理解 (Nghe nắm ý chính)',
        prompt: '女（おんな）の 学生（がくせい）は どうして アルバイトの 時間（じかん）を 減（へ）らしたいですか。',
        audio: {
          introVi: 'Nghe hai bạn sinh viên nói về lịch làm thêm tháng tới.',
          lines: [
            { role: 'A', name: '男', jp: 'アキさん、来月（らいげつ）から シフトを 週（しゅう）2回（にかい）に 減（へ）らすんだって？', vi: 'Aki ơi, nghe bảo tháng sau cậu giảm ca xuống còn tuần 2 buổi à?' },
            { role: 'B', name: '女', jp: 'うん。お店（みせ）の 人（ひと）も 優（やさ）しいし 時給（じきゅう）も いいんだけど、来月（らいげつ） N3の 試験（しけん）が ある から 勉強（べんきょう）の 時間（じかん）を 増（ふ）やしたいんだ。', vi: 'Ừ. Mọi người ở quán tốt bụng mà lương cũng cao, nhưng tháng sau có kỳ thi N3 nên tớ muốn tăng thời gian học.' },
            { role: 'A', name: '男', jp: 'そっか、応援（おうえん）してるよ！', vi: 'Ra vậy à, tớ cổ vũ cậu nhé!' },
          ],
          questionJp: 'どうして シフトを 減（へ）らしますか。',
          questionVi: 'Tại sao bạn nữ giảm ca làm thêm?',
        },
        options: [
          '時給（じきゅう）が 安（やす）すぎる から',
          '店長（てんちょう）に 叱（しか）られた から',
          'N3の 試験（しけん）の 勉強（べんきょう）を したい から',
          '大学（だいがく）を 卒業（そつぎょう）する から',
        ],
        answerIndex: 2,
        explainVi: 'Bạn nữ muốn tăng thời gian ôn thi JLPT N3 vào tháng sau.',
      },
      {
        id: 'n4-01-q29',
        section: 'listening',
        mondai: 'Mondai 2 · ポイント理解 (Nghe nắm ý chính)',
        prompt: '男（おとこ）の 人（ひと）は 京都（きょうと）へ 行（い）く とき、何（なに）で 行（い）きますか。',
        audio: {
          introVi: 'Nghe hai bạn chọn phương tiện du lịch Kyoto.',
          lines: [
            { role: 'B', name: '女', jp: '京都（きょうと）旅行（りょこう）、新幹線（しんかんせん）に する？それとも 飛行機（ひこうき）？', vi: 'Chuyến đi Kyoto mình đi Shinkansen hay máy bay?' },
            { role: 'A', name: '男', jp: '新幹線（しんかんせん）は 速（はや）いけど 料金（りょうきん）が 高（たか）いから、夜行（やこう）バスで 行（い）く つもりだよ。寝（ね）て いる 間（あいだ）に 着（つ）くしね。', vi: 'Shinkansen nhanh nhưng giá cao nên tớ định đi xe buýt đêm. Ngủ một giấc là tới nơi.' },
          ],
          questionJp: '男（おとこ）の 人（ひと）は どの 乗（の）り物（もの）で 行（い）く つもりですか。',
          questionVi: 'Bạn nam dự định đi bằng phương tiện gì?',
        },
        options: ['新幹線（しんかんせん）', '飛行機（ひこうき）', '夜行（やこう）バス', '普通（ふつう）電車（でんしゃ）'],
        answerIndex: 2,
        explainVi: 'Bạn nam nói rõ sẽ đi bằng xe buýt đêm (夜行バス) để tiết kiệm chi phí.',
      },
      {
        id: 'n4-01-q30',
        section: 'listening',
        mondai: 'Mondai 2 · ポイント理解 (Nghe nắm ý chính)',
        prompt: '男（おとこ）の 人（ひと）は 今（いま）、どんな 気持（きも）ちですか。',
        audio: {
          introVi: 'Nghe bạn nam kể về việc tìm lại chiếc ví đánh rơi.',
          lines: [
            { role: 'A', name: '男', jp: '昨日（きのう） 駅（えき）の ベンチに 財布（さいふ）を 忘（わす）れちゃって、すごく 心配（しんぱい）したんだ。', vi: 'Hôm qua tớ lỡ để quên ví ở ghế băng nhà ga, lo muốn chết luôn.' },
            { role: 'B', name: '女', jp: 'ええっ、見（み）つかったの？', vi: 'Ối, tìm lại được chưa?' },
            { role: 'A', name: '男', jp: 'うん！親切（しんせつ）な 人（ひと）が 駅員（えきいん）さんに 届（とど）けて くれて、お金（かね）も カードも 全部（ぜんぶ） そのまま 戻（もど）って 来（き）て 本当（ほんとう）に 安心（あんしん）したよ。', vi: 'Ừ! Có người tốt bụng nhặt nộp cho nhân viên ga, tiền và thẻ còn nguyên hết làm tớ yên tâm quá chừng.' },
          ],
          questionJp: '男（おとこ）の 人（ひと）は 今（いま） どう 思（おも）って いますか。',
          questionVi: 'Hiện giờ bạn nam cảm thấy thế nào?',
        },
        options: ['がっかりして います', '怒（おこ）って います', '安心（あんしん）して います', 'うらやましがって います'],
        answerIndex: 2,
        explainVi: 'Vì ví đã được trả lại nguyên vẹn nên anh ấy rất yên tâm (安心しました).',
      },
      {
        id: 'n4-01-q31',
        section: 'listening',
        mondai: 'Mondai 3 · 概要理解 (Nghe khái quát thông báo)',
        prompt: 'この 館内（かんない）アナウンスは 何（なに）に ついて 話（はな）して いますか。',
        audio: {
          introVi: 'Nghe thông báo tại siêu thị/cửa hàng.',
          lines: [
            { role: 'A', name: '店員', jp: 'お客（きゃく）さまに ご案内（あんない）いたします。ただいま 地下（ちか）1階（いっかい）の 食品（しょくひん）売（う）り場（ば）では、おべんとうと パンが 全品（ぜんぴん） 半額（はんがく）に なって おります。', vi: 'Xin thông báo tới quý khách. Hiện tại ở khu thực phẩm tầng hầm 1, toàn bộ cơm hộp và bánh mì đang được giảm một nửa giá.' },
            { role: 'A', name: '店員', jp: 'レジ袋（ぶくろ）は 有料（ゆうりょう）ですので、お持（も）ちの エコバッグを ご利用（りよう） ください。', vi: 'Túi ni-lông tính phí nên quý khách vui lòng dùng túi cá nhân mang theo.' },
          ],
          questionJp: '何（なに）を お知（し）らせして いますか。',
          questionVi: 'Thông báo này nói về việc gì?',
        },
        options: [
          'お店（みせ）の 閉店（へいてん）時間（じかん）が 変（か）わった こと',
          '地下（ちか）1階（いっかい）で おべんとうと パンが 半額（はんがく）に なって いる こと',
          'レジが 故障（こしょう）して いる こと',
          'エコバッグを 無料（むりょう）で 配（くば）って いる こと',
        ],
        answerIndex: 1,
        explainVi: 'Thông báo về việc cơm hộp và bánh mì tại tầng hầm 1 đang giảm giá 50%.',
      },
      {
        id: 'n4-01-q32',
        section: 'listening',
        mondai: 'Mondai 3 · 概要理解 (Nghe khái quát thông báo)',
        prompt: 'アパートの 管理人（かんりにん）さんは 住民（じゅうみん）に 何（なに）を 注意（ちゅうい）して いますか。',
        audio: {
          introVi: 'Nghe lời nhắc của quản lý tòa nhà.',
          lines: [
            { role: 'A', name: '管理人', jp: '皆（みな）さんに お願（ねが）いです。最近（さいきん）、ベランダや 廊下（ろうか）に 自転車（じてんしゃ）や 荷物（にもつ）を 置（お）いた ままに する 人（ひと）が います。', vi: 'Xin nhắc nhở mọi người. Gần đây có người để nguyên xe đạp và hành lý ở ban công hoặc hành lang.' },
            { role: 'A', name: '管理人', jp: '火事（かじ）や 地震（じしん）の とき 避難（ひなん）の 邪魔（じゃま）に なりますから、廊下（ろうか）には 何（なに）も 置（お）かない ように して ください。', vi: 'Khi cháy nổ hay động đất sẽ cản trở đường thoát hiểm, nên xin đừng để bất cứ thứ gì ở hành lang.' },
          ],
          questionJp: '管理人（かんりにん）さんが 一番（いちばん） 言（い）いたい ことは 何（なん）ですか。',
          questionVi: 'Điều quản lý muốn nhắc nhất là gì?',
        },
        options: [
          '夜（よる） 10時（じゅうじ）すぎに 洗濯機（せんたくき）を 使（つか）わないで ください',
          '廊下（ろうか）に 荷物（にもつ）や 自転車（じてんしゃ）を 置（お）かないで ください',
          'ごみを 毎日（まいにち） 出（だ）して ください',
          '部屋（へや）の エアコンを つけっぱなしに して ください',
        ],
        answerIndex: 1,
        explainVi: 'Quản lý nhắc không để đồ đạc/xe đạp ngoài hành lang vì cản trở thoát hiểm.',
      },
      {
        id: 'n4-01-q33',
        section: 'listening',
        mondai: 'Mondai 4 · 即時応答 (Phản xạ câu đáp đúng)',
        prompt: 'Nghe câu nói của đối phương và chọn câu đáp lại tự nhiên, đúng kính ngữ nhất.',
        audio: {
          introVi: 'Tình huống: Bạn lên bàn giáo viên nhờ thầy kiểm tra bài tập.',
          lines: [
            { role: 'B', name: 'あなた', jp: '先生（せんせい）、お忙（いそが）しいところ すみません。この 作文（さくぶん）を 見（み）て いただけませんか。', vi: 'Thưa thầy, xin lỗi lúc thầy đang bận. Thầy xem giúp em bài văn này được không ạ?' },
          ],
          questionJp: '先生（せんせい）は 何（なん）と 答（こた）えますか。',
          questionVi: 'Thầy giáo sẽ trả lời thế nào?',
        },
        options: [
          'ええ、いいですよ。そこに 置（お）いて おいて ください。',
          'いいえ、見（み）て さしあげます。',
          'こちらこそ、お元気（げんき）で いらっしゃいます。',
          'すみません、ごちそうさまでした。',
        ],
        answerIndex: 0,
        explainVi: 'Câu đáp nhận lời tự nhiên: "Được chứ, em cứ đặt sẵn ở đó nhé." (てさしあげます không dùng với học trò; 2 câu còn lại sai ngữ cảnh).',
      },
      {
        id: 'n4-01-q34',
        section: 'listening',
        mondai: 'Mondai 4 · 即時応答 (Phản xạ câu đáp đúng)',
        prompt: 'Nghe câu hỏi của nhân viên cửa hàng và chọn cách trả lời phù hợp.',
        audio: {
          introVi: 'Tình huống: Tại quầy thu ngân cửa hàng tiện lợi.',
          lines: [
            { role: 'A', name: '店員', jp: 'こちら、おべんとうは 温（あたた）めますか。', vi: 'Phần cơm hộp này quý khách có hâm nóng không ạ?' },
          ],
          questionJp: 'お客（きゃく）さんは 何（なん）と 言（い）いますか。',
          questionVi: 'Khách hàng nói thế nào?',
        },
        options: [
          'はい、お願（ねが）いします。あと お箸（はし）も 一膳（いちぜん） ください。',
          'はい、あたたかくて よかったですね。',
          'いいえ、温（あたた）めて あげましょう。',
          'いいえ、おつりを お願（ねが）いします。',
        ],
        answerIndex: 0,
        explainVi: '"Vâng, nhờ anh hâm giúp ạ. Cho em thêm 1 đôi đũa nữa nhé."',
      },
      {
        id: 'n4-01-q35',
        section: 'listening',
        mondai: 'Mondai 4 · 即時応答 (Phản xạ câu đáp đúng)',
        prompt: 'Nghe câu nói của bạn thân và chọn câu phản hồi đúng ngữ cảnh.',
        audio: {
          introVi: 'Tình huống: Bạn học quên vở bài tập.',
          lines: [
            { role: 'A', name: 'ケン', jp: 'あっ、しまった！今日（きょう）の プリント、家（いえ）に 忘（わす）れちゃったよ。', vi: 'Á chết rồi! Tờ tài liệu hôm nay tớ quên ở nhà mất tiêu rồi.' },
          ],
          questionJp: '友達（ともだち）は 何（なん）と 言（い）いますか。',
          questionVi: 'Bạn sẽ đáp lại thế nào?',
        },
        options: [
          'そっか、大変（たいへん）だね。今日（きょう）は 僕（ぼく）のを 一緒（いっしょ）に 見（み）ようか。',
          'それは おめでとう ございます！',
          'はい、お預（あず）かり いたします。',
          'もう 忘（わす）れて しまいましたね、すみません。',
        ],
        answerIndex: 0,
        explainVi: '"Ra vậy à, gay nhỉ. Hôm nay xem chung với tớ nhé" là phản xạ bạn bè chuẩn nhất.',
      },
      {
        id: 'n4-01-q36',
        section: 'listening',
        mondai: 'Mondai 4 · 即時応答 (Phản xạ câu đáp đúng)',
        prompt: 'Nghe lời cảm ơn của đàn anh và chọn câu khiêm tốn đáp lại đúng chuẩn.',
        audio: {
          introVi: 'Tình huống: Đàn anh nhận món quà cảm ơn của bạn.',
          lines: [
            { role: 'A', name: '先輩', jp: 'わあ、ミンさん、こんな すてきな お菓子（かし）を ありがとう！', vi: 'Oa Minh ơi, cảm ơn em món bánh ngon thế này nhé!' },
          ],
          questionJp: 'ミンさんは 何（なん）と 答（こた）えますか。',
          questionVi: 'Minh sẽ đáp lại thế nào?',
        },
        options: [
          'いえいえ、いつも お世話（せわ）に なって いますから。どうぞ 召（め）し上（あ）がって ください。',
          'はい、とても おいしそうですね！いただきます！',
          'こちらこそ、さしあげて ありがとう ございます。',
          'いいえ、気（き）に しないで お大事（だいじ）に。',
        ],
        answerIndex: 0,
        explainVi: 'Đáp lại khi tặng quà người trên: "Dạ không có gì, em luôn được anh giúp đỡ ạ. Xin anh dùng thử ạ."',
      },
    ],
  },
  {
    id: 'jlpt-n4-02',
    title: 'Đề thi thử JLPT N4 · Số 02',
    subtitle: 'Trọng tâm N4 Thực chiến: Công việc làm thêm, Du lịch, Kính ngữ & Đọc-Nghe ứng dụng (36 câu)',
    level: 'N4',
    sections: DEFAULT_SECTIONS,
    questions: [
      // --- PHẦN 1: TỪ VỰNG & KANJI (12 câu) ---
      {
        id: 'n4-02-q01',
        section: 'vocab',
        mondai: 'Mondai 1 · Cách đọc Kanji',
        prompt: 'アルバイトの <u>面接</u>の ときに、履歴書（りれきしょ）を 持（も）って 行（い）きました。',
        options: ['めんせつ', 'めいせつ', 'めんぜつ', 'まんせつ'],
        answerIndex: 0,
        explainVi: '面接 (phỏng vấn) đọc là めんせつ.',
      },
      {
        id: 'n4-02-q02',
        section: 'vocab',
        mondai: 'Mondai 1 · Cách đọc Kanji',
        prompt: '来月（らいげつ）の 旅行（りょこう）で、<u>旅館</u>に 1泊（いっぱく）する 予定（よてい）です。',
        options: ['りょうかん', 'りょかん', 'ろかん', 'りょがん'],
        answerIndex: 1,
        explainVi: '旅館 (lữ quán truyền thống) đọc là りょかん (lưu ý âm ngắn りょ).',
      },
      {
        id: 'n4-02-q03',
        section: 'vocab',
        mondai: 'Mondai 1 · Cách đọc Kanji',
        prompt: '卒業式（そつぎょうしき）で、先生（せんせい）に <u>感謝</u>の 気持（きも）ちを 伝（つた）えました。',
        options: ['かんじゃ', 'がんしゃ', 'かんしゃ', 'けんしゃ'],
        answerIndex: 2,
        explainVi: '感謝 (lòng biết ơn) đọc là かんしゃ.',
      },
      {
        id: 'n4-02-q04',
        section: 'vocab',
        mondai: 'Mondai 2 · Chọn Kanji đúng',
        prompt: '先輩（せんぱい）に 仕事（しごと）の やり方（かた）を <u>てつだって</u> もらいました。',
        options: ['手伝って', '手立って', '取伝って', '持伝って'],
        answerIndex: 0,
        explainVi: '手伝う (てつだう): giúp đỡ.',
      },
      {
        id: 'n4-02-q05',
        section: 'vocab',
        mondai: 'Mondai 2 · Chọn Kanji đúng',
        prompt: '大学（だいがく）へ <u>しんがく</u>する ために 毎日（まいにち） 勉強（べんきょう）して います。',
        options: ['新学', '深学', '進学', '真学'],
        answerIndex: 2,
        explainVi: '進学 (しんがく): học lên bậc cao hơn.',
      },
      {
        id: 'n4-02-q06',
        section: 'vocab',
        mondai: 'Mondai 3 · Điền từ theo ngữ cảnh',
        prompt: '京都（きょうと）へ 行（い）ったら、駅（えき）で 友達（ともだち）への （　　）を 買（か）う つもりです。',
        options: ['お土産', 'お見舞い', 'お歳暮', '領収書'],
        answerIndex: 0,
        explainVi: 'お土産 (おみやげ): quà đặc sản mua khi đi du lịch.',
      },
      {
        id: 'n4-02-q07',
        section: 'vocab',
        mondai: 'Mondai 3 · Điền từ theo ngữ cảnh',
        prompt: 'この 店（みせ）は （　　）が 1,250円（えん）で、交通費（こうつうひ）も 出（で）ます。',
        options: ['時給', '家賃', '敷金', '料金'],
        answerIndex: 0,
        explainVi: '時給 (じきゅう): lương theo giờ (khi đi làm thêm).',
      },
      {
        id: 'n4-02-q08',
        section: 'vocab',
        mondai: 'Mondai 3 · Điền từ theo ngữ cảnh',
        prompt: '昨日（きのう） 親友（しんゆう）と けんかして しまいましたが、今朝（けさ） 無事（ぶじ）に （　　）しました。',
        options: ['相談', '仲直り', '安心', '挨拶'],
        answerIndex: 1,
        explainVi: '仲直りします (なかなおり): làm lành sau khi cãi vã.',
      },
      {
        id: 'n4-02-q09',
        section: 'vocab',
        mondai: 'Mondai 4 · Từ đồng nghĩa gần nhất',
        prompt: '昨日（きのう）の テストは 難（むずか）しくて、点（てん）が 悪（わる）くて <u>がっかりしました</u>。',
        options: ['とても 安心（あんしん）しました', '残念（ざんねん）な 気持（きも）ちに なりました', 'すごく 驚（おどろ）きました', '恥ず（はず）かしく なりました'],
        answerIndex: 1,
        explainVi: 'がっかりする = thất vọng, thấy đáng tiếc (残念な気持ちになる).',
      },
      {
        id: 'n4-02-q10',
        section: 'vocab',
        mondai: 'Mondai 4 · Từ đồng nghĩa gần nhất',
        prompt: 'ホテルの チェックインに 間（ま）に 合（あ）わなければ、電話（でんわ）で <u>キャンセル</u>する ことに なります。',
        options: ['予約（よやく）を とりやめる', '部屋（へや）を 掃除（そうじ）する', 'お金（かね）を 払（はら）う', '延長（えんちょう）する'],
        answerIndex: 0,
        explainVi: 'キャンセル = hủy bỏ đặt chỗ/kế hoạch (とりやめる).',
      },
      {
        id: 'n4-02-q11',
        section: 'vocab',
        mondai: 'Mondai 5 · Cách dùng từ đúng',
        prompt: 'Từ nào dùng ĐÚNG cho 「おかげ」?',
        options: [
          '雨（あめ）の おかげで、運動会（うんどうかい）が 中止（ちゅうし）に なりました。',
          '先生（せんせい）の おかげで、無事（ぶじ）に N4に 合格（ごうかく） できました。',
          '電車（でんしゃ）に 遅（おく）れた おかげで、店長（てんちょう）に 叱（しか）られました。',
          'スマホを 落（お）とした おかげで、壊（こわ）れて しまいました。',
        ],
        answerIndex: 1,
        explainVi: 'おかげで chỉ dùng cho kết quả TÍCH CỰC, biết ơn (kết quả xấu dùng せいで).',
      },
      {
        id: 'n4-02-q12',
        section: 'vocab',
        mondai: 'Mondai 5 · Cách dùng từ đúng',
        prompt: 'Từ nào dùng ĐÚNG cho 「優（やさ）しさ」?',
        options: [
          'その 荷物（にもつ）の 優（やさ）しさは 5キロ あります。',
          '困（こま）って いる とき、クラスメートの 優（やさ）しさに 助（たす）けられました。',
          'この 問題（もんだい）は とても 優（やさ）しさ です。',
          '明日（あした）は 優（やさ）しさ 天気（てんき）に なります。',
        ],
        answerIndex: 1,
        explainVi: '優しさ là danh từ hóa tính từ "sự dịu dàng, tốt bụng".',
      },

      // --- PHẦN 2: NGỮ PHÁP & ĐỌC HIỂU (12 câu) ---
      {
        id: 'n4-02-q13',
        section: 'grammarReading',
        mondai: 'Mondai 1 · Ngữ pháp câu',
        prompt: '社長（しゃちょう）、どちらへ （　　）か。',
        options: ['参（まい）ります', 'いらっしゃいます', '伺（うかが）います', 'おります'],
        answerIndex: 1,
        explainVi: 'Hỏi người trên đi đâu dùng tôn kính ngữ いらっしゃいます (参ります/伺います/おります là khiêm nhường ngữ cho mình).',
      },
      {
        id: 'n4-02-q14',
        section: 'grammarReading',
        mondai: 'Mondai 1 · Ngữ pháp câu',
        prompt: '弟（おとうと）が 大事（だいじ）な カメラを 壊（こわ）した ので、母（はは）に （　　）ました。',
        options: ['叱（しか）られ', '叱（しか）らせ', '叱（しか）って', '叱（しか）り'],
        answerIndex: 0,
        explainVi: 'Thể bị động: em trai bị mẹ mắng (母に叱られました).',
      },
      {
        id: 'n4-02-q15',
        section: 'grammarReading',
        mondai: 'Mondai 1 · Ngữ pháp câu',
        prompt: '天気（てんき）予報（よほう）に よると、今年（ことし）の 冬（ふゆ）は 例年（れいねん）より 寒（さむ）く （　　）そうです。',
        options: ['なる', 'なり', 'なった', 'なって'],
        answerIndex: 0,
        explainVi: '[Thể thông thường] + そうです = nghe nói (truyền đạt thông tin từ dự báo).',
      },
      {
        id: 'n4-02-q16',
        section: 'grammarReading',
        mondai: 'Mondai 1 · Ngữ pháp câu',
        prompt: '言葉（ことば）は 使（つか）えば （　　） ほど、自然（しぜん）に 覚（おぼ）えられる ように なります。',
        options: ['使（つか）う', '使（つか）った', '使（つか）って', '使（つか）おう'],
        answerIndex: 0,
        explainVi: 'Cấu trúc V-ば V(từ điển) + ほど: càng dùng nhiều lại càng nhớ tự nhiên.',
      },
      {
        id: 'n4-02-q17',
        section: 'grammarReading',
        mondai: 'Mondai 1 · Ngữ pháp câu',
        prompt: 'テレビを つけ （　　）、寝（ね）て しまいました。',
        options: ['ながら', 'たまま', 'つつ', 'てばかり'],
        answerIndex: 1,
        explainVi: 'つけたまま = cứ để nguyên trạng thái đang bật mà ngủ quên (lưu ý động từ bỏ ます vs V-た + まま: つける → つけたまま).',
      },
      {
        id: 'n4-02-q18',
        section: 'grammarReading',
        mondai: 'Mondai 1 · Ngữ pháp câu',
        prompt: '誕生（たんじょう）日（び）に 佐藤（さとう）先生（せんせい）が きれい な 万年筆（まんねんひつ）を （　　）。',
        options: ['さしあげました', 'いただきました', 'くださいました', 'あげました'],
        answerIndex: 2,
        explainVi: 'Thầy cô (chủ ngữ 先生 が) tặng cho mình → くださいました.',
      },
      {
        id: 'n4-02-q19',
        section: 'grammarReading',
        mondai: 'Mondai 2 · Sắp xếp từ thành câu (Tìm vị trí ★)',
        prompt: '毎日（まいにち） ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ ように なりました。',
        options: ['日本語（にほんご）が', '話（はな）せる', '練習（れんしゅう）する', 'うちに'],
        answerIndex: 0,
        explainVi: 'Thứ tự đúng: [練習する] → [うちに] → [★ 日本語が] → [話せる] ようになりました (Càng luyện tập mỗi ngày thì dần nói được tiếng Nhật).',
      },
      {
        id: 'n4-02-q20',
        section: 'grammarReading',
        mondai: 'Mondai 2 · Sắp xếp từ thành câu (Tìm vị trí ★)',
        prompt: '今朝（けさ）は ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ て います。',
        options: [
          '家（いえ）を',
          '出（で）た',
          '朝（あさ）ご飯（はん）を 食（た）べずに',
          'ので、お腹（なか）が すい',
        ],
        answerIndex: 1,
        explainVi: 'Thứ tự đúng: [朝ご飯を食べずに] → [家を] → [★ 出た] → [ので、お腹がすい] ています (Sáng nay không ăn sáng mà ra khỏi nhà nên đang đói).',
      },
      {
        id: 'n4-02-q21',
        section: 'grammarReading',
        mondai: 'Mondai 3 · Đọc hiểu đoạn văn ngắn',
        prompt: '店員（てんいん）さんの メモに よると、お客（きゃく）さまは 何（なに）を したいですか。',
        passage: {
          title: '伝言（でんごん）メモ · Tin nhắn của nhân viên cửa hàng',
          bodyJp:
            '店長（てんちょう）へ。さきほど 電話（でんわ）が あった 田中（たなか）さまは、昨日（きのう） 買（か）った 白（しろ）い セーターが 少（すこ）し 大（おお）き すぎた ので、Mサイズに 交換（こうかん）したいと おっしゃって いました。レシートも お持（も）ち だそうです。今日（きょう）の 夕方（ゆうがた） 5時（ごじ）ごろ 来店（らいてん）なさいます。',
          bodyVi:
            'Gửi quản lý. Khách Tanaka vừa gọi điện bảo chiếc áo len trắng mua hôm qua hơi rộng quá nên muốn đổi sang cỡ M. Nghe nói khách vẫn giữ hóa đơn và sẽ ghé cửa hàng tầm 5 giờ chiều nay.',
        },
        options: [
          '新（あたら）しい 白（しろ）い シャツを 買（か）いたい',
          '昨日（きのう） 買（か）った セーターを 別（べつ）の サイズと 交換（こうかん）したい',
          'レシートを 店（みせ）に 忘（わす）れたので 取（と）りに 行（い）きたい',
          'お金（かね）を チャージしたい',
        ],
        answerIndex: 1,
        explainVi: 'Khách muốn đổi chiếc áo len trắng hôm qua mua sang cỡ M vì hơi rộng.',
      },
      {
        id: 'n4-02-q22',
        section: 'grammarReading',
        mondai: 'Mondai 3 · Đọc hiểu đoạn văn ngắn',
        prompt: '「それ」とは 何（なに）を 指（さ）しますか。',
        passage: {
          title: '文化（ぶんか）ノート · Quà biếu Oseibo và Ochuugen',
          bodyJp:
            '日本（にほん）には 一年（いちねん）の 間（あいだ） お世話（せわ）に なった 上司（じょうし）や 先生（せんせい）に 感謝（かんしゃ）の 気持（きも）ちを 贈（おく）る 習慣（しゅうかん）が あります。7月（しちがつ）ごろ 贈（おく）る のは 「お中元（ちゅうげん）」で、12月（じゅうにがつ）ごろ 贈（おく）る のは 「お歳暮（せいぼ）」と いいます。<u>それ</u>は 相手（あいて）の 家（いえ）を 訪（たず）ねて 渡（わた）す ことも ありますが、最近（さいきん）は デパートから 直接（ちょくせつ） 送（おく）る 人（ひと）が 多（おお）いです。',
          bodyVi:
            'Ở Nhật có phong tục tặng quà tri ân cấp trên hoặc thầy cô đã giúp đỡ suốt năm. Tặng vào tháng 7 gọi là Ochuugen, tháng 12 gọi là Oseibo. Món quà đó đôi khi mang tới tận nhà trao, nhưng gần đây nhiều người gửi thẳng từ trung tâm thương mại.',
        },
        options: [
          'デパートの アルバイト',
          'お世話（せわ）に なった 人（ひと）へ 贈（おく）る お中元（ちゅうげん）や お歳暮（せいぼ）',
          '友達（ともだち）の 結婚（けっこん）の お祝い（おいわい）',
          '誕生日（たんじょうび）の 手紙（てがみ）',
        ],
        answerIndex: 1,
        explainVi: 'それ thay thế cho món quà Ochuugen và Oseibo tặng người đã giúp đỡ mình.',
      },
      {
        id: 'n4-02-q23',
        section: 'grammarReading',
        mondai: 'Mondai 3 · Đọc hiểu đoạn văn trung bình',
        prompt: 'ケンさんが 最初（さいしょ） 心配（しんぱい）して いた ことは 何（なん）ですか。',
        passage: {
          title: '体験（たいけん）談（だん） · Ngày đầu đi làm thêm',
          bodyJp:
            '日本（にほん）で 初（はじ）めて コンビニの アルバイトを 始（はじ）める 前（まえ）、日本語（にほんご）で お客（きゃく）さまの 話（はなし）が 聞（き）き取（と）れるか どうか とても 心配（しんぱい）でした。しかし 研修（けんしゅう）の 1週間（いっしゅうかん）、先輩（せんぱい）が 大切（たいせつ）な フレーズを ノートに 書（か）いて おいて くれました。さらに 「失敗（しっぱい）しても すぐ 謝（あやま）れば 大丈夫（だいじょうぶ）だよ」と 励（はげ）まして くれた ので、自信（じしん）を 持（も）って 働（はたら）ける ように なりました。',
          bodyVi:
            'Trước khi bắt đầu làm thêm tại cửa hàng tiện lợi lần đầu ở Nhật, tôi rất lo không biết có nghe hiểu lời khách hàng nói bằng tiếng Nhật hay không. Nhưng trong tuần đào tạo, anh chị đi trước đã viết sẵn các mẫu câu quan trọng ra vở giúp tôi và động viên nên tôi đã tự tin làm việc.',
        },
        options: [
          '時給（じきゅう）が 安（やす）い こと',
          'お客（きゃく）さまの 日本語（にほんご）が 聞（き）き取（と）れるか どうか',
          '交通費（こうつうひ）が 出（で）ない こと',
          '朝（あさ） 早（はや）く 起（お）きられない こと',
        ],
        answerIndex: 1,
        explainVi: 'Lo lắng ban đầu là không biết có nghe hiểu tiếng Nhật của khách hàng không (聞き取れるかどうか).',
      },
      {
        id: 'n4-02-q24',
        section: 'grammarReading',
        mondai: 'Mondai 3 · Đọc hiểu đoạn văn trung bình',
        prompt: '筆者（ひっしゃ）の 将来（しょうらい）の 計画（けいかく）として 正（ただ）しい ものは どれですか。',
        passage: {
          title: '将来（しょうらい）の 目標（もくひょう）',
          bodyJp:
            '私（わたし）は 今（いま）、大学（だいがく）へ 進学（しんがく）する ために 毎日（まいにち） 2時間（にじかん） 過去問（かこもん）を 解（と）いて います。両親（りょうしん）に あまり 負担（ふたん）を かけたく ない ので、学費（がくひ）の ために アルバイトを しながら 毎月（まいつき） 貯金（ちょきん）も して います。大学（だいがく）を 卒業（そつぎょう）したら、海外（かいがい）出張（しゅっちょう）が ある 貿易（ぼうえき）の 会社（かいしゃ）で 働（はたら）こうと 思って います。',
          bodyVi:
            'Hiện tại để học lên đại học tôi giải đề mỗi ngày 2 tiếng. Không muốn tạo gánh nặng nhiều cho bố mẹ nên tôi vừa làm thêm vừa tiết kiệm mỗi tháng để đóng học phí. Tốt nghiệp đại học xong tôi định làm ở công ty thương mại có đi công tác nước ngoài.',
        },
        options: [
          'すぐ 国（くに）へ 帰（かえ）って 親（おや）の 会社（かいしゃ）で 働（はたら）く',
          'アルバイトを 辞（や）めて、両親（りょうしん）に 学費（がくひ）を 全部（ぜんぶ） 払（はら）って もらう',
          '大学（だいがく）を 卒業（そつぎょう）したら、海外（かいがい）出張（しゅっちょう）の ある 貿易（ぼうえき）会社（がいしゃ）で 働（はたら）く',
          '専門学校（せんもんがっこう）の あと、すぐ 病院（びょういん）で 働（はたら）く',
        ],
        answerIndex: 2,
        explainVi: 'Cuối đoạn nêu rõ sau tốt nghiệp đại học dự định làm ở công ty thương mại có công tác nước ngoài.',
      },

      // --- PHẦN 3: NGHE HIỂU AUDIO TTS (12 câu) ---
      {
        id: 'n4-02-q25',
        section: 'listening',
        mondai: 'Mondai 1 · 課題理解 (Nghe tìm việc cần làm)',
        prompt: '男（おとこ）の 学生（がくせい）は 市役所（しやくしょ）へ 何（なに）を 持（も）って 行（い）きますか。',
        audio: {
          introVi: 'Nghe nhân viên hướng dẫn giấy tờ cần mang đến tòa thị chính.',
          lines: [
            { role: 'A', name: '店員', jp: '市役所（しやくしょ）で 転入届（てんにゅうとどけ）を 出（だ）す ときは、在留（ざいりゅう）カードと 前の（まえの） 市（し）の 転出（てんしゅつ）証明書（しょうめいしょ）が 必要（ひつよう）です。', vi: 'Khi nộp giấy chuyển đến ở tòa thị chính cần thẻ cư trú và giấy chuyển đi của thành phố cũ.' },
            { role: 'B', name: '学生', jp: 'あのう、印鑑（いんかん）も 持（も）って 行（い）った ほうが いいですか。', vi: 'À có nên mang theo con dấu không ạ?' },
            { role: 'A', name: '店員', jp: 'いいえ、外国人（がいこくじん）の 方（かた）は サインだけで 大丈夫（だいじょうぶ）なので 印鑑（いんかん）は いりませんよ。', vi: 'Không, người nước ngoài chỉ cần ký tên là được nên không cần con dấu đâu.' },
          ],
          questionJp: '男（おとこ）の 学生（がくせい）は 何（なに）と 何（なに）を 持（も）って 行（い）きますか。',
          questionVi: 'Nam sinh viên cần mang những gì?',
        },
        options: [
          '在留（ざいりゅう）カードと 印鑑（いんかん）',
          '在留（ざいりゅう）カードと 転出（てんしゅつ）証明書（しょうめいしょ）',
          '保険証（ほけんしょう）と 履歴書（りれきしょ）',
          'パスポートと 住民票（じゅうみんひょう）',
        ],
        answerIndex: 1,
        explainVi: 'Chỉ cần mang thẻ cư trú (在留カード) và giấy chuyển đi (転出証明書), không cần con dấu.',
      },
      {
        id: 'n4-02-q26',
        section: 'listening',
        mondai: 'Mondai 1 · 課題理解 (Nghe tìm việc cần làm)',
        prompt: '女（おんな）の 学生（がくせい）は パーティーの 前（まえ）に 何（なに）を 準備（じゅんび）しますか。',
        audio: {
          introVi: 'Nghe hai người bạn phân công chuẩn bị tiệc.',
          lines: [
            { role: 'A', name: 'ケン', jp: '明日（あした）の 歓迎（かんげい）パーティー、飲（の）み物（もの）は もう 僕（ぼく）が 買（か）って 冷蔵庫（れいぞうこ）に 入（い）れて おいたよ。', vi: 'Tiệc chào mừng ngày mai, đồ uống tớ mua sẵn bỏ vào tủ lạnh rồi đấy.' },
            { role: 'B', name: 'ミキ', jp: 'ありがとう！じゃあ 私（わたし）は ピザと お寿司（すし）を 頼（たの）んで おくね。ケーキは？', vi: 'Cảm ơn nhé! Vậy để tớ đặt sẵn pizza và sushi. Thế bánh kem thì sao?' },
            { role: 'A', name: 'ケン', jp: 'ケーキは リンさんが 作（つく）って 持（も）って 来（く）れる ことに なって いるよ。', vi: 'Bánh kem theo kế hoạch Linh sẽ tự làm mang tới nhé.' },
          ],
          questionJp: 'ミキさんは 何（なに）を 頼（たの）んで おきますか。',
          questionVi: 'Miki sẽ đặt sẵn món gì?',
        },
        options: [
          '飲（の）み物（もの）を 買（か）います',
          'ケーキを 作（つく）ります',
          'ピザと お寿司（すし）を 頼（たの）んで おきます',
          '部屋（へや）を 掃除（そうじ）します',
        ],
        answerIndex: 2,
        explainVi: 'Ken đã mua đồ uống, Linh làm bánh kem, còn Miki đặt pizza và sushi.',
      },
      {
        id: 'n4-02-q27',
        section: 'listening',
        mondai: 'Mondai 1 · 課題理解 (Nghe tìm việc cần làm)',
        prompt: '店員（てんいん）さんは お客（きゃく）さまに 何（なに）を お願（ねが）いしましたか。',
        audio: {
          introVi: 'Nghe cuộc gọi đặt phòng lữ quán.',
          lines: [
            { role: 'B', name: '客', jp: 'もしもし、来月（らいげつ） 15日（じゅうごにち）から 1泊（いっぱく）、予約（よやく）したいんですが。', vi: 'Alo, em muốn đặt 1 đêm từ ngày 15 tháng sau ạ.' },
            { role: 'A', name: 'フロント', jp: 'かしこまりました。夕食（ゆうしょく）が 6時（ろくじ）から 始（はじ）まりますので、午後（ごご） 5時（ごじ）までに チェックインを お願（ねが）いいたします。', vi: 'Vâng ạ. Vì bữa tối bắt đầu từ 6 giờ nên quý khách vui lòng nhận phòng trước 5 giờ chiều ạ.' },
          ],
          questionJp: 'お客（きゃく）さまは 何時（なんじ）までに チェックインしますか。',
          questionVi: 'Khách phải check-in trước mấy giờ?',
        },
        options: ['午後（ごご） 3時（さんじ）', '午後（ごご） 5時（ごじ）', '午後（ごご） 6時（ろくじ）', '翌日（よくじつ）の 午前（ごぜん） 10時（じゅうじ）'],
        answerIndex: 1,
        explainVi: 'Nhân viên lễ tân yêu cầu check-in trước 5 giờ chiều (午後5時まで).',
      },
      {
        id: 'n4-02-q28',
        section: 'listening',
        mondai: 'Mondai 2 · ポイント理解 (Nghe nắm ý chính)',
        prompt: '男（おとこ）の 人（ひと）は どうして ホテルではなく 旅館（りょかん）を 選（えら）びましたか。',
        audio: {
          introVi: 'Nghe lý do chọn lữ quán ở Hakone.',
          lines: [
            { role: 'B', name: '女', jp: '箱根（はこね）の 宿（やど）、ホテルより 旅館（りょかん）の ほうが ちょっと 高（たか）いんじゃない？', vi: 'Chỗ nghỉ ở Hakone, lữ quán không phải đắt hơn khách sạn một chút à?' },
            { role: 'A', name: '男', jp: 'ううん、たしかに 料金（りょうきん）は 高（たか）いけど、おいしい 和食（わしょく）と 露天風呂（ろてんぶろ）が 楽（たの）しめるから こっちに したんだ。', vi: 'Không, đúng là giá cao hơn thật nhưng được thưởng thức đồ ăn Nhật ngon và tắm suối lộ thiên nên tớ mới chọn chỗ này đấy.' },
          ],
          questionJp: '旅館（りょかん）を 選（えら）んだ 一番（いちばん）の 理由（りゆう）は 何（なん）ですか。',
          questionVi: 'Lý do chính chọn lữ quán là gì?',
        },
        options: [
          'ホテルより 料金（りょうきん）が 安（やす）い から',
          'おいしい 和食（わしょく）と 露天風呂（ろてんぶろ）が 楽（たの）しめる から',
          '駅（えき）の すぐ 前（まえ）に ある から',
          '友達（ともだち）が そこ で アルバイトして いる から',
        ],
        answerIndex: 1,
        explainVi: 'Anh ấy chọn lữ quán vì muốn tận hưởng món Nhật ngon và bồn tắm lộ thiên (露天風呂).',
      },
      {
        id: 'n4-02-q29',
        section: 'listening',
        mondai: 'Mondai 2 · ポイント理解 (Nghe nắm ý chính)',
        prompt: '女（おんな）の 人（ひと）が 店（みせ）の 募集（ぼしゅう）を 選（えら）んだ 理由（りゆう）は 何（なん）ですか。',
        audio: {
          introVi: 'Nghe buổi phỏng vấn xin việc làm thêm.',
          lines: [
            { role: 'A', name: '店長', jp: 'どうして うちの カフェで 働（はたら）きたいと 思（おも）いましたか。', vi: 'Tại sao bạn lại muốn làm việc ở quán cà phê của chúng tôi?' },
            { role: 'B', name: '応募者', jp: 'はい、大学（だいがく）から 歩（ある）いて 5分（ごふん）で 通（かよ）いやすいですし、お客（きゃく）さまと 日本語（にほんご）で たくさん 話（はな）せる と 思（おも）った からです。', vi: 'Vâng, vì đi bộ từ trường đại học chỉ mất 5 phút rất tiện đi lại, và em nghĩ có thể nói chuyện nhiều bằng tiếng Nhật với khách ạ.' },
          ],
          questionJp: '理由（りゆう）として 正（ただ）しい ものは どれですか。',
          questionVi: 'Lý do bạn nữ chọn quán là gì?',
        },
        options: [
          '家賃（やちん）が 安（やす）い から',
          '通（かよ）いやすく、お客（きゃく）さまと 日本語（にほんご）を 話（はな）せる から',
          '制服（せいふく）が きれい だから',
          '夜勤（やきん）が たくさん ある から',
        ],
        answerIndex: 1,
        explainVi: 'Quán gần trường đại học tiện đi lại và giúp giao tiếp tiếng Nhật nhiều với khách.',
      },
      {
        id: 'n4-02-q30',
        section: 'listening',
        mondai: 'Mondai 2 · ポイント理解 (Nghe nắm ý chính)',
        prompt: '先輩（せんぱい）は 後輩（こうはい）に 何（なに）を 伝（つた）えて いますか。',
        audio: {
          introVi: 'Nghe lời khuyên của đàn anh trong giờ làm thêm.',
          lines: [
            { role: 'A', name: '先輩', jp: 'ミンさん、忙（いそが）しい ときほど、注文（ちゅうもん）を 聞（き）きながら 必（かなら）ず メモを 取（と）って ね。焦（あせ）ると ミスしちゃうから。', vi: 'Minh ơi, càng lúc đông khách càng phải vừa nghe gọi món vừa ghi chú lại nhé. Vội là dễ sai lắm.' },
            { role: 'B', name: '後輩', jp: 'はい、気（き）をつけます！', vi: 'Vâng em sẽ chú ý ạ!' },
          ],
          questionJp: '先輩（せんぱい）の アドバイスは 何（なん）ですか。',
          questionVi: 'Lời khuyên của đàn anh là gì?',
        },
        options: [
          '忙（いそが）しい ときは 早（はや）く 走（はし）る こと',
          '注文（ちゅうもん）を 聞（き）きながら メモを 取（と）る こと',
          'お客（きゃく）さまに メニューを 読（よ）んで もらう こと',
          '休（やす）みの 日（ひ）も シフトに 入（はい）る こと',
        ],
        answerIndex: 1,
        explainVi: 'Đàn anh dặn vừa nghe gọi món vừa ghi chép (聞きながらメモを取ること).',
      },
      {
        id: 'n4-02-q31',
        section: 'listening',
        mondai: 'Mondai 3 · 概要理解 (Nghe khái quát bài giảng)',
        prompt: '先生（せんせい）は 授業（じゅぎょう）の 終（お）わりに 何（なに）を 説明（せつめい）して いますか。',
        audio: {
          introVi: 'Nghe thầy giáo dặn dò cuối tiết học.',
          lines: [
            { role: 'A', name: '先生', jp: '来週（らいしゅう）の 火曜日（かようび）に 漢字（かんじ）の テストを します。範囲（はんい）は 教科書（きょうかしょ）の 12ページから 40ページまでです。', vi: 'Thứ Ba tuần sau lớp sẽ có bài kiểm tra Kanji. Phạm vi từ trang 12 đến trang 40.' },
            { role: 'A', name: '先生', jp: '試験（しけん）の 日（ひ）は 辞書（じしょ）や スマホを 使（つか）っては いけませんから、しっかり 復習（ふくしゅう）して おいて ください。', vi: 'Ngày thi không được dùng từ điển hay điện thoại nên hãy ôn tập sẵn ở nhà nhé.' },
          ],
          questionJp: '先生（せんせい）の 話（はなし）の 中心（ちゅうしん）は 何（なん）ですか。',
          questionVi: 'Nội dung chính thầy dặn là gì?',
        },
        options: [
          '来週（らいしゅう） 運動会（うんどうかい）が ある こと',
          '来週（らいしゅう）の 漢字（かんじ）テストの 範囲（はんい）と 注意（ちゅうい）',
          '新しい（あたらしい） 教科書（きょうかしょ）を 買（か）う 場所（ばしょ）',
          'スマホの アプリの 使（つか）い方（かた）',
        ],
        answerIndex: 1,
        explainVi: 'Thầy thông báo phạm vi ôn thi và quy định cấm dùng từ điển/điện thoại ngày thi Kanji.',
      },
      {
        id: 'n4-02-q32',
        section: 'listening',
        mondai: 'Mondai 3 · 概要理解 (Nghe khái quát thông báo ga)',
        prompt: 'この 駅（えき）の アナウンスに 合（あ）って いる ものは どれですか。',
        audio: {
          introVi: 'Nghe thông báo sự cố tại nhà ga.',
          lines: [
            { role: 'A', name: '駅員', jp: 'ただいま 大雨（おおあめ）のため、中央（ちゅうおう）線（せん）は 運転（うんてん）を 止（と）めて おります。お急（いそ）ぎの 方（かた）は、東口（ひがしぐち）を 出（で）た バスの 振替（ふりかえ）輸送（ゆそう）を ご利用（りよう）ください。', vi: 'Hiện do mưa lớn tuyến Chuo đang tạm dừng chạy. Quý khách đang vội vui lòng đi xe buýt chuyển tuyến ở cửa Đông.' },
          ],
          questionJp: 'アナウンスの 内容（ないよう）は どれですか。',
          questionVi: 'Nội dung thông báo nói về điều gì?',
        },
        options: [
          '電車（でんしゃ）が 遅（おく）れて いる ので 東口（ひがしぐち）の バスを 使（つか）う 案内（あんない）',
          '新幹線（しんかんせん）の 切符（きっぷ）が 半額（はんがく）に なる お知らせ',
          '忘れ物（わすれもの）を 探（さが）す 方法（ほうほう）',
          '新しい（あたらしい） 駅（えき）が できた こと',
        ],
        answerIndex: 0,
        explainVi: 'Tàu dừng vì mưa lớn, hướng dẫn chuyển sang xe buýt ở cửa Đông.',
      },
      {
        id: 'n4-02-q33',
        section: 'listening',
        mondai: 'Mondai 4 · 即時応答 (Phản xạ câu đáp đúng)',
        prompt: 'Nghe câu nói của bạn thân khi thấy bạn có vẻ mệt và chọn câu đáp đúng.',
        audio: {
          introVi: 'Tình huống: Bạn thấy bạn cùng lớp mặt xanh xao.',
          lines: [
            { role: 'A', name: '友', jp: 'ねえ、顔色（かおいろ）が 悪（わる）いよ。熱（ねつ）でも あるの？', vi: 'Này, sắc mặt cậu tệ lắm đấy. Có bị sốt không đấy?' },
          ],
          questionJp: '相手（あいて）は 何（なん）と 答（こた）えますか。',
          questionVi: 'Bạn kia đáp lại sao cho tự nhiên?',
        },
        options: [
          'うん、昨日（きのう）から のどが 痛（いた）くて 寒気（さむけ）も するんだ。早（はや）めに 病院（びょういん）へ 行（い）くよ。',
          'うん、とても うらやましい 気持（きも）ち です。',
          'はい、お見舞（みま）いに 来（き）て ください。',
          'いいえ、お大事（だいじ）に なさってください。',
        ],
        answerIndex: 0,
        explainVi: '"Ừ, từ hôm qua họng đau lại ớn lạnh nữa. Tớ đi bệnh viện sớm đây."',
      },
      {
        id: 'n4-02-q34',
        section: 'listening',
        mondai: 'Mondai 4 · 即時応答 (Phản xạ câu đáp đúng)',
        prompt: 'Nghe lời xin phép vào cửa hàng hoặc đổi ca làm thêm.',
        audio: {
          introVi: 'Tình huống: Sinh viên xin quản lý nghỉ 1 buổi vì kỳ thi.',
          lines: [
            { role: 'B', name: '店員', jp: '店長（てんちょう）、来週（らいしゅう）の 木曜日（もくようび）に 学校（がっこう）の テストが あるので、休（やす）ませて いただけませんか。', vi: 'Anh quản lý ơi, thứ Năm tuần sau em có kỳ thi ở trường nên cho em xin nghỉ được không ạ?' },
          ],
          questionJp: '店長（てんちょう）は 何（なん）と 答（こた）えますか。',
          questionVi: 'Quản lý đáp lại thế nào?',
        },
        options: [
          'いいよ、テスト 頑張（がんば）って ね。代（か）わりに 金曜日（きんようび）に 入（はい）れるかな。',
          'いいえ、テストを 休（やす）ませて さしあげます。',
          'はい、おやすみなさい。',
          'どういたしまして、ごちそうさまでした。',
        ],
        answerIndex: 0,
        explainVi: 'Quản lý đồng ý khích lệ thi tốt và hỏi sang thứ Sáu có làm bù được không.',
      },
      {
        id: 'n4-02-q35',
        section: 'listening',
        mondai: 'Mondai 4 · 即時応答 (Phản xạ câu đáp đúng)',
        prompt: 'Nghe lời nhờ giúp đỡ của đồng nghiệp và chọn câu đáp đúng.',
        audio: {
          introVi: 'Tình huống: Bạn học muốn mượn bút hoặc nhờ khiêng đồ.',
          lines: [
            { role: 'A', name: 'ケン', jp: 'すみません、この 重（おも）い 箱（はこ）、一緒（いっしょ）に 運（はこ）ぶ のを 手伝（てつだ）って もらえますか。', vi: 'Xin lỗi, cái thùng nặng này bạn khiêng phụ tớ một tay được không?' },
          ],
          questionJp: '何（なん）と 答（こた）えますか。',
          questionVi: 'Đáp lại lời nhờ giúp đỡ thế nào?',
        },
        options: [
          'いいですよ！こっち側（がわ）を 持（も）ちますね。',
          'いいえ、手伝（てつだ）って あげません。',
          'はい、貸（か）して ください。',
          'ありがとう ございました、さようなら。',
        ],
        answerIndex: 0,
        explainVi: '"Được chứ ạ! Để em/tớ cầm bên này cho nhé."',
      },
      {
        id: 'n4-02-q36',
        section: 'listening',
        mondai: 'Mondai 4 · 即時応答 (Phản xạ câu đáp đúng)',
        prompt: 'Nghe câu hỏi của nhân viên khách sạn và chọn câu trả lời hợp lý.',
        audio: {
          introVi: 'Tình huống: Nhận phòng ở lữ quán.',
          lines: [
            { role: 'A', name: 'フロント', jp: 'お食事（しょくじ）は 夜（よる）の 6時（ろくじ）と 7時（しちじ）、どちらが よろしいでしょうか。', vi: 'Bữa tối quý khách muốn chọn 6 giờ hay 7 giờ tối ạ?' },
          ],
          questionJp: '何（なん）と 答（こた）えますか。',
          questionVi: 'Chọn cách trả lời tự nhiên nhất.',
        },
        options: [
          'では、7時（しちじ）で お願（ねが）いいたします。',
          'はい、とても おいしい そうです。',
          '7時（しちじ）に チェックアウトします。',
          'いいえ、ごちそうさまでした。',
        ],
        answerIndex: 0,
        explainVi: 'Chọn giờ ăn tối lịch sự: "Vậy cho tôi vào lúc 7 giờ ạ."',
      },
    ],
  },
]
