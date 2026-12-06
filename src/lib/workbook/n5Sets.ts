import type { WorkbookSet } from './types'
import { clozeQ, conjQ, dictQ, jlptQ, readPracQ, transQ } from './helpers'

export const N5_WORKBOOK_SETS: WorkbookSet[] = [
  // =====================================================================
  // WB-01 · N5 ÔN NHANH BÀI 1–3 (50 câu)
  // =====================================================================
  {
    id: 'wb-01',
    group: 'n5-review',
    level: 'N5',
    badge: 'Bộ đề Ôn N5 · 01',
    title: 'Rà nhanh N5 · Bài 1–3 (Chào hỏi, Giá cả, Lịch trình)',
    subtitle: 'Trợ từ は/の/も/と/に/へ/で, chỉ từ これ・それ, số đếm tiền yên & giờ giấc',
    unitRefs: ['b01', 'b02', 'b03'],
    estimatedMinutes: 45,
    tracks: [
      {
        code: 'WB-01-L01',
        title: 'Hội thoại tại quầy hàng & hỏi giờ mở cửa (Cloze)',
        kind: 'cloze',
        questionNumbers: [1, 2, 3, 4, 5],
        introVi: 'Nghe hội thoại giữa Minh và nhân viên cửa hàng, điền 5 từ còn thiếu.',
        clozeLines: [
          { role: 'B', name: 'ミン', jpWithBlanks: 'すみません、［ 1 ］の ペンは いくらですか。', vi: 'Xin lỗi, cây bút kia giá bao nhiêu ạ?' },
          { role: 'A', name: '店員', jpWithBlanks: 'それは 1本（いっぽん） ［ 2 ］ です。', vi: 'Cái đó 150 yên một cây ạ.' },
          { role: 'B', name: 'ミン', jpWithBlanks: 'じゃあ、この ノートと ［ 3 ］を ください。', vi: 'Vậy cho tôi cuốn vở và cái này ạ.' },
          { role: 'A', name: '店員', jpWithBlanks: '全部（ぜんぶ）で 400円（えん）です。お店（みせ）は 毎日（まいにち） 9時（くじ）［ 4 ］ 8時（はちじ）まで です。', vi: 'Tổng cộng 400 yên ạ. Cửa hàng mở từ 9 giờ đến 8 giờ hằng ngày.' },
          { role: 'B', name: 'ミン', jpWithBlanks: 'わかりました。明日（あした）の 午後（ごご） また ［ 5 ］。', vi: 'Tôi hiểu rồi. Chiều mai tôi lại ghé ạ.' },
        ],
        lines: [
          { role: 'B', name: 'ミン', jp: 'すみません、あの ペンは いくらですか。', vi: 'Xin lỗi, cây bút kia giá bao nhiêu ạ?' },
          { role: 'A', name: '店員', jp: 'それは 1本（いっぽん） 150円（ひゃくごじゅうえん） です。', vi: 'Cái đó 150 yên một cây ạ.' },
          { role: 'B', name: 'ミン', jp: 'じゃあ、この ノートと これを ください。', vi: 'Vậy cho tôi cuốn vở này và cái này ạ.' },
          { role: 'A', name: '店員', jp: '全部（ぜんぶ）で 400円（えん）です。お店（みせ）は 毎日（まいにち） 9時（くじ）から 8時（はちじ）まで です。', vi: 'Tổng cộng 400 yên ạ. Cửa hàng mở từ 9 giờ đến 8 giờ hằng ngày.' },
          { role: 'B', name: 'ミン', jp: 'わかりました。明日（あした）の 午後（ごご） また 来（き）ます。', vi: 'Tôi hiểu rồi. Chiều mai tôi lại ghé ạ.' },
        ],
      },
      {
        code: 'WB-01-L02',
        title: 'Nghe chép chính tả 5 câu nền tảng Bài 1–3',
        kind: 'dictation',
        questionNumbers: [6, 7, 8, 9, 10],
        introVi: 'Nghe từng câu chậm và chép đầy đủ bằng chữ Nhật ra dòng kẻ.',
        lines: [
          { role: 'B', name: 'Câu 1', jp: '私（わたし）は ベトナムから 来（き）た 学生（がくせい）です。', vi: 'Tôi là sinh viên đến từ Việt Nam.' },
          { role: 'A', name: 'Câu 2', jp: 'これは 日本語（にほんご）の 辞書（じしょ）では ありません。', vi: 'Đây không phải từ điển tiếng Nhật.' },
          { role: 'B', name: 'Câu 3', jp: 'その 時計（とけい）は 3,800円（さんぜんはっぴゃくえん）です。', vi: 'Chiếc đồng hồ đó giá 3.800 yên.' },
          { role: 'A', name: 'Câu 4', jp: '毎朝（まいあさ） 7時（しちじ）半（はん）に 大学（だいがく）へ 行（い）きます。', vi: 'Sáng nào tôi cũng đi tới trường đại học lúc 7 giờ rưỡi.' },
          { role: 'B', name: 'Câu 5', jp: '図書館（としょかん）で 友達（ともだち）と 勉強（べんきょう）します。', vi: 'Tôi học bài cùng bạn ở thư viện.' },
        ],
      },
      {
        code: 'WB-01-L03',
        title: 'JLPT 問題1 課題理解 · Lịch học & Giờ hẹn',
        kind: 'jlpt-task',
        questionNumbers: [38, 39],
        introVi: 'Nghe 2 đoạn hỏi đáp về thời gian học và chọn phương án đúng.',
        lines: [
          { role: 'A', name: '先生', jp: '明日（あした）の 日本語（にほんご）の テストは 午後（ごご） 1時（いちじ）からです。でも、12時（じゅうにじ）50分（ごじゅっぷん）までに 教室（きょうしつ）へ 来（き）て ください。', vi: 'Bài kiểm tra tiếng Nhật ngày mai bắt đầu từ 1 giờ chiều. Nhưng hãy tới lớp trước 12 giờ 50 nhé.' },
          { role: 'B', name: '学生', jp: 'はい、わかりました。', vi: 'Vâng, em hiểu rồi ạ.' },
          { role: 'A', name: '女', jp: '田中（たなか）さん、図書館（としょかん）は 何曜日（なんようび）に 休（やす）みますか。', vi: 'Anh Tanaka ơi, thư viện nghỉ vào thứ mấy thế?' },
          { role: 'B', name: '男', jp: '月曜日（げつようび）が 休（やす）みです。火曜日（かようび）から 日曜日（にちようび）まで 開（あ）いて いますよ。', vi: 'Nghỉ thứ Hai đấy. Mở cửa từ thứ Ba đến Chủ Nhật nhé.' },
        ],
      },
      {
        code: 'WB-01-L04',
        title: 'JLPT 問題2 ポイント理解 · Giá tiền & Phương tiện',
        kind: 'jlpt-point',
        questionNumbers: [40, 41],
        introVi: 'Nghe để nắm thông tin chính về giá sản phẩm và nơi học.',
        lines: [
          { role: 'B', name: '客', jp: 'すみません、この りんごは ひとつ いくらですか。', vi: 'Xin lỗi, quả táo này 1 quả bao nhiêu ạ?' },
          { role: 'A', name: '店員', jp: '1つ（ひとつ） 200円（えん）ですが、3つ（みっつ）なら 500円（えん）ですよ。', vi: '1 quả 200 yên, nhưng 3 quả thì 500 yên ạ.' },
          { role: 'B', name: '客', jp: 'じゃあ 3つ（みっつ） お願（ねが）いします。', vi: 'Vậy lấy cho tôi 3 quả ạ.' },
          { role: 'A', name: '女', jp: 'ミンさんは 昨日（きのう）の 夜（よる）、どこで 勉強（べんきょう）しましたか。', vi: 'Tối qua Minh học ở đâu thế?' },
          { role: 'B', name: '男', jp: 'いつもは 図書館（としょかん）ですが、昨日（きのう）は 8時（はちじ）まで だった ので、部屋（へや）で 勉強（べんきょう）しました。', vi: 'Thường là ở thư viện, nhưng hôm qua chỉ mở đến 8 giờ nên tớ học ở phòng.' },
        ],
      },
      {
        code: 'WB-01-L05',
        title: 'JLPT 問題3 概要理解 · Thông báo trường học',
        kind: 'jlpt-summary',
        questionNumbers: [42, 43],
        introVi: 'Nghe khái quát thông báo (trên PDF không in câu hỏi trước).',
        lines: [
          { role: 'A', name: '職員', jp: '学生（がくせい）の 皆（みな）さん、来週（らいしゅう）の 月曜日（げつようび）から 金曜日（きんようび）まで、事務室（じむしつ）は 9時（くじ）から 4時（よじ）までです。土曜日（どようび）は 休（やす）みです。', vi: 'Các bạn sinh viên chú ý, từ thứ Hai đến thứ Sáu tuần sau, văn phòng làm việc từ 9 giờ đến 4 giờ. Thứ Bảy nghỉ.' },
          { role: 'B', name: '店員', jp: '今日（きょう）は デパートの セールです。3階（さんがい）の 靴（くつ）と 4階（よんかい）の カバンが 20パーセント 安（やす）く なって います。ぜひ お越（こ）し ください。', vi: 'Hôm nay là ngày giảm giá của trung tâm thương mại. Giày ở tầng 3 và cặp ở tầng 4 đang giảm 20%. Xin kính mời quý khách.' },
        ],
        questionJp: '1番（いちばん）：何（なに）に ついて 話（はな）して いますか。／ 2番（にばん）：安（やす）い のは どれですか。',
        questionVi: 'Câu 42: Đang nói về việc gì? / Câu 43: Thứ nào đang giảm giá?',
      },
      {
        code: 'WB-01-L06',
        title: 'JLPT 問題4 発話表現 · Mở lời ở trường & cửa hàng',
        kind: 'jlpt-utterance',
        questionNumbers: [44, 45],
        introVi: 'Nghe 3 lựa chọn (1, 2, 3) cho mỗi tình huống mở lời.',
        lines: [
          { role: 'A', name: 'Câu 44', jp: '1: いくらですか。 2: 何時（なんじ）ですか。 3: おはようございます。', vi: '1: Giá bao nhiêu ạ? / 2: Mấy giờ rồi ạ? / 3: Chào buổi sáng.' },
          { role: 'B', name: 'Câu 45', jp: '1: これは 誰（だれ）の ですか。 2: それは 何（なん）の 本（ほん）ですか。 3: こちらへ どうぞ。', vi: '1: Đây là của ai? / 2: Đó là sách về gì? / 3: Mời đi lối này.' },
        ],
      },
      {
        code: 'WB-01-L07',
        title: 'JLPT 問題5 即時応答 · Phản xạ nhanh Bài 1–3',
        kind: 'jlpt-response',
        questionNumbers: [46, 47, 48, 49, 50],
        introVi: 'Nghe câu hỏi và 3 đáp án 1, 2, 3 rồi chọn câu đáp đúng ngay.',
        lines: [
          { role: 'A', name: 'Câu 46', jp: 'お国（くに）は どちらですか。… 1: ベトナムです。 2: 20歳（はたち）です。 3: はい、そうです。', vi: 'Quê bạn ở đâu? (1. Việt Nam / 2. 20 tuổi / 3. Vâng, đúng rồi)' },
          { role: 'B', name: 'Câu 47', jp: '今（いま） 何時（なんじ）ですか。… 1: 月曜日（げつようび）です。 2: 9時（くじ）15分（じゅうごふん）です。 3: 3時間（さんじかん）です。', vi: 'Bây giờ mấy giờ rồi? (1. Thứ Hai / 2. 9 giờ 15 / 3. 3 tiếng)' },
          { role: 'A', name: 'Câu 48', jp: 'この カバンは 誰（だれ）の ですか。… 1: 田中（たなか）さんの です。 2: 3,000円（えん）です。 3: あそこです。', vi: 'Cái cặp này của ai? (1. Của anh Tanaka / 2. 3000 yên / 3. Ở đằng kia)' },
          { role: 'B', name: 'Câu 49', jp: '朝（あさ）、何時（なんじ）に 起（お）きますか。… 1: 会社（かいしゃ）で 起（お）きます。 2: 6時（ろくじ）に 起（お）きます。 3: 6時（ろくじ）まで です。', vi: 'Sáng dậy lúc mấy giờ? (1. Ở công ty / 2. 6 giờ / 3. Đến 6 giờ)' },
          { role: 'A', name: 'Câu 50', jp: 'すみません、トイレは どこですか。… 1: 100円（えん）です。 2: あちらです。 3: 午後（ごご）です。', vi: 'Xin lỗi nhà vệ sinh ở đâu ạ? (1. 100 yên / 2. Ở phía kia ạ / 3. Buổi chiều)' },
        ],
      },
    ],
    questions: [
      clozeQ('wb-01', 1, 'WB-01-L01', '1', 'あの', 'Cây bút ở xa cả 2 người → dùng chỉ từ あの + Danh từ.'),
      clozeQ('wb-01', 2, 'WB-01-L01', '2', '150円（ひゃくごじゅうえん）', 'Số đếm 150 yên.', ['150円', 'ひゃくごじゅうえん']),
      clozeQ('wb-01', 3, 'WB-01-L01', '3', 'これ', 'Chỉ vật gần người nói → これ.'),
      clozeQ('wb-01', 4, 'WB-01-L01', '4', 'から', 'Mẫu giờ mở cửa N は Thời gian から Thời gian まで です.'),
      clozeQ('wb-01', 5, 'WB-01-L01', '5', '来（き）ます', 'Động từ thể ます của 来る là 来ます (sẽ đến).', ['きます', '来ます']),
      dictQ('wb-01', 6, 'WB-01-L02', '1', '私（わたし）は ベトナムから 来（き）た 学生（がくせい）です。', 'Cấu trúc giới thiệu xuất xứ với から.'),
      dictQ('wb-01', 7, 'WB-01-L02', '2', 'これは 日本語（にほんご）の 辞書（じしょ）では ありません。', 'Phủ định danh từ ではありません / じゃありません.'),
      dictQ('wb-01', 8, 'WB-01-L02', '3', 'その 時計（とけい）は 3,800円（さんぜんはっぴゃくえん）です。', 'Lưu ý đọc 3,800 là さんぜんはっぴゃく.'),
      dictQ('wb-01', 9, 'WB-01-L02', '4', '毎朝（まいあさ） 7時（しちじ）半（はん）に 大学（だいがく）へ 行（い）きます。', 'Thời điểm dùng trợ từ に, hướng đi dùng へ.'),
      dictQ('wb-01', 10, 'WB-01-L02', '5', '図書館（としょかん）で 友達（ともだち）と 勉強（べんきょう）します。', 'Nơi diễn ra hành động dùng で, làm cùng ai dùng と.'),
      conjQ('wb-01', 11, '行（い）きます', 'Chuyển sang phủ định (〜ません) và quá khứ (〜ました)', '行きません ／ 行きました', 'Động từ nhóm I kết thúc bằng ます đổi đuôi tương ứng.'),
      conjQ('wb-01', 12, '起（お）きます', 'Chuyển sang phủ định quá khứ (〜ませんでした)', '起きませんでした', 'Phủ định quá khứ lịch sự luôn dùng ませんでした.'),
      conjQ('wb-01', 13, '食（た）べます', 'Chuyển sang rủ rê (〜ましょう / 〜ませんか)', '食べましょう ／ 食べませんか', 'Đổi ます thành ましょう hoặc ませんか.'),
      conjQ('wb-01', 14, '帰（かえ）ります', 'Chuyển sang dạng hiện tại phủ định', '帰りません', 'Chú ý động từ nhóm I kết thúc ます → ません.'),
      transQ('wb-01', 15, 'Tôi không phải là giáo viên, tôi là sinh viên năm nhất.', '私（わたし）は 先生（せんせい）じゃ ありません。一年生（いちねんせい）です。', 'Phủ định danh từ dùng じゃありません hoặc ではありません.', ['わたしはせんせいではありません。いちねんせいです。']),
      transQ('wb-01', 16, 'Quyển sách này của anh Tanaka phải không? — Không, của tôi.', 'この 本（ほん）は 田中（たなか）さんの ですか。— いいえ、私（わたし）の です。', 'Trợ từ の thay cho danh từ đã biết để chỉ sở hữu.'),
      transQ('wb-01', 17, 'Ngân hàng làm việc từ 9 giờ sáng đến 3 giờ chiều thứ Sáu.', '銀行（ぎんこう）は 午前（ごぜん） 9時（くじ）から 金曜日（きんようび）の 午後（ごご） 3時（さんじ）まで です。', 'Mốc bắt đầu から và kết thúc まで.'),
      transQ('wb-01', 18, 'Ngày mai tôi sẽ đi siêu thị cùng mẹ lúc 10 giờ.', '明日（あした）、10時（じゅうじ）に 母（はは）と スーパーへ 行（い）きます。', 'Thời điểm cố định dùng に; đi cùng ai dùng と; đi đâu dùng へ.'),
      readPracQ(
        'wb-01',
        19,
        'Tại trường Sakura hôm nay, sinh viên mới họp định hướng ở phòng nào và bắt đầu lúc mấy giờ?',
        '103号室（ごうしつ） · 午前（ごぜん）9時（くじ）30分（さんじゅっぷん）から',
        'Trong thông báo ghi rõ: sáng 9:30 tập trung hướng dẫn tại phòng 103 tầng 1.',
        {
          title: 'Thông báo thực tế · Lịch định hướng tân sinh viên Trường Nhật ngữ Sakura',
          bodyJp:
            '新入生（しんにゅうせい）のみなさんへ\n今日（きょう）は 木曜日（もくようび）です。午前（ごぜん） 9時（くじ）30分（さんじゅっぷん）から 1階（いっかい）の 103号室（ごうしつ）で 学校（がっこう）の オリエンテーションが あります。学生証（がくせいしょう）の しゃしんと ペンを 持（も）って 来（き）て ください。\n昼休（ひるやす）みは 12時（じゅうにじ）15分（じゅうごふん）から 1時（いちじ）15分（じゅうごふん）まで です。午後（ごご）は 2時（にじ）から 図書館（としょかん）の 見学会（けんがくかい）が あります。103号室（ごうしつ）の まえに 集（あつ）まって ください。',
          bodyVi:
            'Gửi các bạn tân sinh viên: Hôm nay là thứ Năm. Từ 9:30 sáng có buổi định hướng tại phòng 103 tầng 1. Hãy mang theo ảnh thẻ sinh viên và bút. Giờ nghỉ trưa từ 12:15 đến 1:15 chiều. Buổi chiều từ 2:00 có buổi tham quan thư viện, tập trung trước phòng 103.',
        },
        ['1階 103号室、9時30分から'],
      ),
      readPracQ(
        'wb-01',
        20,
        'Sinh viên cần mang theo hai món đồ gì vào buổi sáng, và buổi chiều mấy giờ tập trung đi tham quan thư viện?',
        '学生証（がくせいしょう）の しゃしんと ペン · 午後（ごご）2時（にじ）',
        'Đoạn 1 dặn mang ảnh thẻ sinh viên và bút; đoạn 2 ghi 2 giờ chiều tham quan thư viện.',
        {
          title: 'Thông báo thực tế · Lịch định hướng tân sinh viên Trường Nhật ngữ Sakura',
          bodyJp:
            '新入生（しんにゅうせい）のみなさんへ\n今日（きょう）は 木曜日（もくようび）です。午前（ごぜん） 9時（くじ）30分（さんじゅっぷん）から 1階（いっかい）の 103号室（ごうしつ）で 学校（がっこう）の オリエンテーションが あります。学生証（がくせいしょう）の しゃしんと ペンを 持（も）って 来（き）て ください。\n昼休（ひるやす）みは 12時（じゅうにじ）15分（じゅうごふん）から 1時（いちじ）15分（じゅうごふん）まで です。午後（ごご）は 2時（にじ）から 図書館（としょかん）の 見学会（けんがくかい）が あります。103号室（ごうしつ）の まえに 集（あつ）まって ください。',
          bodyVi:
            'Gửi các bạn tân sinh viên: Hôm nay là thứ Năm. Từ 9:30 sáng có buổi định hướng tại phòng 103 tầng 1. Hãy mang theo ảnh thẻ sinh viên và bút. Giờ nghỉ trưa từ 12:15 đến 1:15 chiều. Buổi chiều từ 2:00 có buổi tham quan thư viện, tập trung trước phòng 103.',
        },
        ['しゃしんとペン · 2時'],
      ),
      // Khu B: 16 Mondai JLPT (21..50)
      jlptQ('wb-01', 21, 'jlpt-kanji-read', 'Khu B · 文字・語彙 問題1 漢字読み', 'あした <u>大学</u>へ 行（い）きます。', ['だいがく', 'たいがく', 'だいかく', 'おおがく'], 0, '大学 đọc là だいがく (đại học).'),
      jlptQ('wb-01', 22, 'jlpt-kanji-write', 'Khu B · 文字・語彙 問題2 表記', 'この かばんは <u>せんえん</u> です。', ['百円', '千円', '万円', '十円'], 1, 'せんえん = 千円 (1.000 yên).'),
      jlptQ('wb-01', 23, 'jlpt-vocab-context', 'Khu B · 文字・語彙 問題3 文脈規定', '「（　　）は どちらですか。」「アメリカです。」', ['おなまえ', 'おくに', 'おしごと', 'なんじ'], 1, 'Trả lời tên quốc gia → hỏi お国（くに）は どちらですか.'),
      jlptQ('wb-01', 24, 'jlpt-synonym', 'Khu B · 文字・語彙 問題4 言い換え類義', 'わたしは 毎日（まいにち） <u>6時（ろくじ）に</u> 会社（かいしゃ）へ 行（い）きます。', ['あさ 6時ごろ', 'ごご 6時', 'まいにち', 'よる 6時'], 0, 'Trong 4 phương án, あさ 6時ごろ gần khung giờ đi làm buổi sáng nhất.'),
      jlptQ('wb-01', 25, 'jlpt-usage', 'Khu B · 文字・語彙 問題5 用法', 'Chọn câu dùng ĐÚNG từ 「おなじ」:', [
        'わたしと ミンさんは おなじ 大学（だいがく）です。',
        'この ほんは とても おなじ です。',
        'おなじ 9時（くじ）に 帰（かえ）りますか。',
        'おなじ カバンを いくら ですか。',
      ], 0, 'おなじ + N = giống nhau / cùng một (cùng trường đại học).'),
      jlptQ('wb-01', 26, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', 'わたし （　　） 会社員（かいしゃいん）です。田中（たなか）さん （　　） 会社員（かいしゃいん）です。', ['は ／ と', 'は ／ も', 'も ／ は', 'の ／ も'], 1, 'Chủ đề đầu dùng は, câu thứ hai mang nghĩa "cũng" dùng も.'),
      jlptQ('wb-01', 27, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', '毎日（まいにち） 何時（なんじ）（　　） 何時（なんじ）まで 勉強（べんきょう）しますか。', ['に', 'で', 'から', 'へ'], 2, 'Cặp đi với まで luôn là から (từ ~ đến ~).'),
      jlptQ('wb-01', 28, 'jlpt-grammar-star', 'Khu B · 文法 問題2 文の文法2 (★)', 'これは ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ ですか。', ['わたし', 'の', '日本語（にほんご）の', '本（ほん）'], 2, 'Thứ tự đúng: [わたし] [の] [★ 日本語の] [本] ですか (Đây có phải sách tiếng Nhật của tôi không?).'),
      jlptQ('wb-01', 29, 'jlpt-grammar-star', 'Khu B · 文法 問題2 文の文法2 (★)', 'わたしは ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ 行（い）きます。', ['まいあさ', '7時（しちじ）に', 'へ', 'がっこう'], 3, 'Thứ tự đúng: [まいあさ] [7時に] [★ がっこう] [へ] 行きます.'),
      jlptQ('wb-01', 30, 'jlpt-grammar-passage', 'Khu B · 文法 問題3 文章の文法', 'Điền ô ( 30 ) trong đoạn văn: 「土曜日（どようび）に デパート （ 30 ） 行（い）きました。」', ['へ', 'が', 'を', 'の'], 0, 'Đi tới địa điểm dùng trợ từ chỉ hướng へ.', {
        passage: {
          title: 'Đoạn văn · Cuối tuần của Nam',
          bodyJp: 'わたしは ナムです。ベトナムの 大学（だいがく）の 学生（がくせい）です。土曜日（どようび）に デパート （ 30 ） 行（い）きました。そこ （ 31 ） 日本語（にほんご）の ノートを 買（か）いました。',
          bodyVi: 'Tôi là Nam, sinh viên đại học Việt Nam. Thứ Bảy tôi đã đi bách hóa và mua vở tiếng Nhật ở đó.',
        },
      }),
      jlptQ('wb-01', 31, 'jlpt-grammar-passage', 'Khu B · 文法 問題3 文章の文法', 'Điền ô ( 31 ) trong đoạn văn ở trên:', ['に', 'で', 'へ', 'から'], 1, 'Mua sắm (hành động) tại địa điểm đó dùng trợ từ で.'),
      jlptQ('wb-01', 32, 'jlpt-read-short', 'Khu B · 読解 問題4 内容理解（短文）', '田中（たなか）さんは 会社（かいしゃ）の 休（やす）みの 日（ひ）に よく 何（なに）を しますか。', ['毎日（まいにち） 8時（はちじ）まで 会社（かいしゃ）で 働（はたら）きます', '図書館（としょかん）で 日本語（にほんご）や 歴史（れきし）の 本（ほん）を 読（よ）んだり します', '9時（くじ）から 5時（ごじ）まで スーパーで アルバイトします', '朝（あさ） 5時（ごじ）に 会社（かいしゃ）へ 行（い）きます'], 1, 'Thứ 2–6 làm 9:00–17:00, nghỉ thứ 7 & CN để nghỉ ngơi và đọc sách ở thư viện.', {
        passage: {
          title: 'Bài đọc ngắn 1 · Một tuần làm việc của Tanaka',
          bodyJp:
            '田中（たなか）さんは 東京（とうきょう）の 会社（かいしゃ）の 社員（しゃいん）です。月曜日（げつようび）から 金曜日（きんようび）まで 朝（あさ） 9時（くじ）から 夕方（ゆうがた） 5時（ごじ）まで 働（はたら）きます。家（いえ）から 会社（かいしゃ）まで 電車（でんしゃ）で 40分（よんじゅっぷん）ぐらい かかります。土曜日（どようび）と 日曜日（にちようび）は 会社（かいしゃ）が 休（やす）みですから、よく 図書館（としょかん）へ 行（い）って 本（ほん）を 読（よ）みます。',
          bodyVi:
            'Anh Tanaka là nhân viên một công ty ở Tokyo. Từ thứ Hai đến thứ Sáu anh làm việc từ 9 giờ sáng đến 5 giờ chiều. Từ nhà đến công ty đi tàu mất khoảng 40 phút. Thứ Bảy và Chủ Nhật công ty nghỉ nên anh hay đến thư viện đọc sách.',
        },
      }),
      jlptQ('wb-01', 33, 'jlpt-read-short', 'Khu B · 読解 問題4 内容理解（短文）', 'ナムさんの カバンと 傘（かさ）は いくら でしたか。', ['カバンは 1,800円（えん）で、傘（かさ）は 500円（えん）でした', 'カバンは 2,500円（えん）で、傘（かさ）は 800円（えん）でした', 'カバンは 3,000円（えん）で、傘（かさ）は 無料（むりょう）でした', 'ぜんぶで 5,000円（えん）でした'], 1, 'Trong bài ghi rõ ba lô 2,500 yên và ô 800 yên.', {
        passage: {
          title: 'Bài đọc ngắn 2 · Mua đồ chuẩn bị nhập học',
          bodyJp:
            'きのう、ナムさんは 駅前（えきまえ）の スーパーへ 買（か）い物（もの）に 行（い）きました。黒（くろ）い カバンは 2,500円（にせんごひゃくえん）で、青（あお）い 傘（かさ）は 800円（はっぴゃくえん）でした。日本（にほん）の ノートは 1冊（いっさつ） 150円（ひゃくごじゅうえん）でしたから、3冊（さんさつ） 買（か）いました。レジの 人（ひと）は とても 親切（しんせつ）でした。',
          bodyVi:
            'Hôm qua Nam đi mua sắm ở siêu thị trước ga. Cái cặp đen giá 2.500 yên, cái ô xanh giá 800 yên. Vở Nhật 150 yên/quyển nên Nam mua 3 quyển. Nhân viên thu ngân rất thân thiện.',
        },
      }),
      jlptQ('wb-01', 34, 'jlpt-read-mid', 'Khu B · 読解 問題5 内容理解（中文）', 'ミンさんと リンさんは 今日（きょう）の 午後（ごご）、何時（なんじ）から 何時（なんじ）まで どこで 勉強（べんきょう）しますか。', ['午後（ごご） 1時（いちじ）から 3時（さんじ）まで 食堂（しょくどう）', '午後（ごご） 2時（にじ）から 4時（よじ）まで 図書館（としょかん）', '午前（ごぜん） 9時（くじ）から 12時（じゅうにじ）まで 駅（えき）', '午後（ごご） 4時（よじ）から 6時（ろくじ）まで 銀行（ぎんこう）'], 1, 'Linh hẹn 12:15 ăn trưa ở căng-tin và 14:00–16:00 cùng học tại thư viện.', {
        passage: {
          title: 'Bài đọc trung bình · Tin nhắn kế hoạch ngày thứ Tư',
          bodyJp:
            'ミンさん、こんにちは。リンです。今日（きょう）は 水曜日（すいようび）ですね。\n午前（ごぜん）は 2階（にかい）の 教室（きょうしつ）で 日本語（にほんご）の 授業（じゅぎょう）が あります。授業（じゅぎょう）は 12時（じゅうにじ）に 終（お）わりますから、12時（じゅうにじ）15分（じゅうごふん）に 1階（いっかい）の 食堂（しょくどう）で 一緒（いっしょ）に お昼（ひる）を 食（た）べましょう。そこは 安（やす）くて おいしいですよ。\n午後（ごご） 2時（にじ）から 4時（よじ）まで 図書館（としょかん）の 3階（さんがい）で 宿題（しゅくだい）を しましょう。4時（よじ）の あと、わたしは 銀行（ぎんこう）へ 行（い）って お金（かね）を 下（お）ろします。ノートと ペンを 忘（わす）れないで くださいね。',
          bodyVi:
            'Chào Minh, mình là Linh. Hôm nay là thứ Tư nhỉ. Buổi sáng có tiết tiếng Nhật ở phòng tầng 2. Tiết học kết thúc lúc 12:00 nên 12:15 mình cùng ăn trưa ở căng-tin tầng 1 nhé, ở đó rẻ và ngon lắm. Từ 2:00 đến 4:00 chiều mình làm bài tập ở tầng 3 thư viện. Sau 4:00 mình qua ngân hàng rút tiền. Đừng quên vở và bút nhé.',
        },
      }),
      jlptQ('wb-01', 35, 'jlpt-read-mid', 'Khu B · 読解 問題5 内容理解（中文）', '4時（よじ）の あとで、リンさんは 何（なに）を しますか。', ['食堂（しょくどう）で お昼（ひる）を 食（た）べます', '銀行（ぎんこう）へ 行（い）きます', '教室（きょうしつ）へ 戻（もど）ります', '駅（えき）で 友（とも）だちと 会（あ）います'], 1, 'Cuối đoạn thư ghi rõ: "Sau 4 giờ mình đến ngân hàng rút tiền".'),
      jlptQ('wb-01', 36, 'jlpt-read-info', 'Khu B · 読解 問題6 情報検索', 'Hôm nay là Thứ Ba lúc 11:00 sáng, bạn muốn ghé hiệu sách Sakura mua sách ngoại văn. Có mua được không?', ['Có, tầng 1 và tầng 2 đều mở từ 10:00 sáng', 'Không, Thứ Ba là ngày nghỉ định kỳ toàn cửa hàng', 'Có, chỉ đóng cửa vào Thứ Tư', 'Chỉ mua được sách ở tầng 1'], 1, 'Trong bảng ghi rõ Ngày nghỉ định kỳ (定休日) là Thứ Ba hàng tuần (毎週 火曜日).', {
        passage: {
          title: 'Thông báo · Giờ mở cửa Hiệu sách Sakura (さくら本屋)',
          bodyJp: 'さくら本屋（ほんや） ご案内（あんない） · 駅前（えきまえ）ビル 1〜2階（かい）',
          bodyVi: 'Bảng thông tin giờ mở cửa và tầng sách tại hiệu sách Sakura.',
          tableRows: [
            ['月・水・木・金 (T2, T4, T5, T6)', '9:30 〜 21:00 (Tầng 1: Sách phổ thông / Tầng 2: Sách học ngoại ngữ)'],
            ['土・日・祝 (T7, CN, Ngày lễ)', '10:00 〜 19:30'],
            ['定休日 (Ngày nghỉ định kỳ)', '毎週 火曜日 (Nghỉ toàn bộ thứ Ba hàng tuần)'],
            ['学生割引 (Giảm giá sinh viên)', 'Giảm 10% sách ngoại ngữ khi xuất trình 学生証 (trừ tạp chí)'],
            ['※ Lưu ý', 'Tầng 2 đóng quầy thu ngân sớm hơn tầng 1 là 30 phút (20:30 ngày thường).'],
          ],
        },
      }),
      jlptQ('wb-01', 37, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', 'その カメラは いくら （　　）。', ['どれ', 'ですか', 'どこ', 'だれ'], 1, 'Hỏi giá dùng 〜は いくらですか.'),
      jlptQ('wb-01', 38, 'jlpt-listen-task', 'Khu B · 聴解 問題1 課題理解', '学生（がくせい）は 明日（あした）、何時（なんじ）までに 教室（きょうしつ）へ 来（き）ますか。', ['12時（じゅうにじ）', '12時（じゅうにじ）50分（ごじゅっぷん）', '1時（いちじ）', '1時（いちじ）10分（じゅっぷん）'], 1, 'Thầy dặn có mặt trước 12:50 (12時50分まで).', { trackCode: 'WB-01-L03' }),
      jlptQ('wb-01', 39, 'jlpt-listen-task', 'Khu B · 聴解 問題1 課題理解', '図書館（としょかん）は 何曜日（なんようび）が 休（やす）みですか。', ['月曜日（げつようび）', '火曜日（かようび）', '土曜日（どようび）', '日曜日（にちようび）'], 0, 'Nghỉ thứ Hai hàng tuần (月曜日).', { trackCode: 'WB-01-L03' }),
      jlptQ('wb-01', 40, 'jlpt-listen-point', 'Khu B · 聴解 問題2 ポイント理解', '客（きゃく）は りんご 3つで いくら 払（はら）いますか。', ['200円（えん）', '400円（えん）', '500円（えん）', '600円（えん）'], 2, 'Mua 3 quả được giá ưu đãi 500 yên.', { trackCode: 'WB-01-L04' }),
      jlptQ('wb-01', 41, 'jlpt-listen-point', 'Khu B · 聴解 問題2 ポイント理解', 'ミンさんは 昨日（きのう）の 夜（よる）、どこで 勉強（べんきょう）しましたか。', ['図書館（としょかん）', '部屋（へや）', '教室（きょうしつ）', '喫茶店（きっさてん）'], 1, 'Thư viện đóng lúc 8h nên tối qua Minh học ở phòng.', { trackCode: 'WB-01-L04' }),
      jlptQ('wb-01', 42, 'jlpt-listen-summary', 'Khu B · 聴解 問題3 概要理解', 'Nghe thông báo và chọn ý đúng nhất.', ['事務室（じむしつ）の 開（あ）いて いる 時間（じかん）', 'テストの 日（ひ）', '図書館（としょかん）の 本（ほん）', 'バス停（てい）の 場所（ばしょ）'], 0, 'Thông báo về giờ làm việc của phòng giáo vụ (事務室).', { trackCode: 'WB-01-L05', hidePromptOnPdf: true }),
      jlptQ('wb-01', 43, 'jlpt-listen-summary', 'Khu B · 聴解 問題3 概要理解', 'Nghe thông báo khuyến mãi và chọn ý đúng.', ['1階（いっかい）の 食べ物（たべもの）', '2階（にかい）の 服（ふく）', '3階（さんがい）の 靴（くつ）と 4階（よんかい）の カバン', '5階（ごかい）の 本（ほん）'], 2, 'Giày tầng 3 và cặp tầng 4 giảm 20%.', { trackCode: 'WB-01-L05', hidePromptOnPdf: true }),
      jlptQ('wb-01', 44, 'jlpt-listen-utterance', 'Khu B · 聴解 問題4 発話表現', 'Tình huống: Bạn cầm 1 chiếc đồng hồ ở cửa hàng muốn hỏi giá tiền. [➔ Bạn]', ['1. いくらですか。', '2. 何時（なんじ）ですか。', '3. おはようございます。'], 0, 'Hỏi giá món đồ: いくらですか.', { trackCode: 'WB-01-L06', hideOptionsOnPdf: true, subPrompt: 'Tình huống ở quầy bán hàng · ➔ Bạn muốn hỏi giá tiền' }),
      jlptQ('wb-01', 45, 'jlpt-listen-utterance', 'Khu B · 聴解 問題4 発話表現', 'Tình huống: Thấy bạn cùng lớp đang cầm 1 quyển sách tiếng Nhật, bạn hỏi đó là sách gì. [➔ Bạn]', ['1. これは だれの ですか。', '2. それは 何（なん）の 本（ほん）ですか。', '3. こちらへ どうぞ。'], 1, 'Đồ ở gần người nghe dùng それ: それは 何の本ですか.', { trackCode: 'WB-01-L06', hideOptionsOnPdf: true, subPrompt: 'Tình huống trong lớp · ➔ Bạn hỏi cuốn sách trên tay bạn học' }),
      jlptQ('wb-01', 46, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', 'お国（くに）は どちらですか。', ['1. ベトナムです。', '2. 20歳（はたち）です。', '3. はい、そうです。'], 0, 'Hỏi tên đất nước → trả lời Việt Nam.', { trackCode: 'WB-01-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
      jlptQ('wb-01', 47, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', '今（いま） 何時（なんじ）ですか。', ['1. 月曜日（げつようび）です。', '2. 9時（くじ）15分（じゅうごふん）です。', '3. 3時間（さんじかん）です。'], 1, 'Hỏi mấy giờ → trả lời 9:15.', { trackCode: 'WB-01-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
      jlptQ('wb-01', 48, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', 'この カバンは 誰（だれ）の ですか。', ['1. 田中（たなか）さんの です。', '2. 3,000円（えん）です。', '3. あそこです。'], 0, 'Hỏi của ai → Tanaka-san no desu.', { trackCode: 'WB-01-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
      jlptQ('wb-01', 49, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', '朝（あさ）、何時（なんじ）に 起（お）きますか。', ['1. 会社（かいしゃ）で 起（お）きます。', '2. 6時（ろくじ）に 起（お）きます。', '3. 6時（ろくじ）まで です。'], 1, '6時に起きます (Dậy lúc 6 giờ).', { trackCode: 'WB-01-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
      jlptQ('wb-01', 50, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', 'すみません、トイレは どこですか。', ['1. 100円（えん）です。', '2. あちらです。', '3. 午後（ごご）です。'], 1, 'Chỉ hướng lịch sự: あちらです (Ở đằng kia ạ).', { trackCode: 'WB-01-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
    ],
  },

  // =====================================================================
  // WB-02 · N5 ÔN NHANH BÀI 4–7 (50 câu)
  // =====================================================================
  {
    id: 'wb-02',
    group: 'n5-review',
    level: 'N5',
    badge: 'Bộ đề Ôn N5 · 02',
    title: 'Rà nhanh N5 · Bài 4–7 (Tính từ, Quá khứ, Thể て, Xin phép)',
    subtitle: 'Tính từ い/な quá khứ, so sánh より/いちばん, thể て (てください・てもいい), vị trí います/あります',
    unitRefs: ['b04', 'b05', 'b06', 'b07'],
    estimatedMinutes: 45,
    tracks: [
      {
        code: 'WB-02-L01',
        title: 'Hội thoại rủ cuối tuần & kể chuyện ngày nghỉ (Cloze)',
        kind: 'cloze',
        questionNumbers: [1, 2, 3, 4, 5],
        introVi: 'Nghe Mai và Ken nói chuyện về cuối tuần vừa rồi và điền từ còn thiếu.',
        clozeLines: [
          { role: 'A', name: 'ケン', jpWithBlanks: 'マイさん、先週（せんしゅう）の 土曜日（どようび）は どこへ ［ 1 ］。', vi: 'Mai ơi, thứ Bảy tuần trước cậu đã đi đâu thế?' },
          { role: 'B', name: 'マイ', jpWithBlanks: '友達（ともだち）と 公園（こうえん）へ 行（い）きました。天気（てんき）が とても ［ 2 ］。', vi: 'Tớ đi công viên cùng bạn. Thời tiết đẹp lắm.' },
          { role: 'A', name: 'ケン', jpWithBlanks: 'いいですね。写真（しゃしん）を 見（み）せて ［ 3 ］。', vi: 'Thích nhỉ. Cho tớ xem ảnh với.' },
          { role: 'B', name: 'マイ', jpWithBlanks: 'ええ、いいですよ。あ、今週（こんしゅう）末（まつ） 一緒（いっしょ）に 映画（えいが）を ［ 4 ］。', vi: 'Ừ được chứ. À cuối tuần này cùng đi xem phim không?' },
          { role: 'A', name: 'ケン', jpWithBlanks: 'ごめん、土曜日（どようび）は アルバイトが あります［ 5 ］、日曜日（にちようび）に しましょう。', vi: 'Xin lỗi, thứ Bảy tớ đi làm thêm nên mình chuyển sang Chủ Nhật nhé.' },
        ],
        lines: [
          { role: 'A', name: 'ケン', jp: 'マイさん、先週（せんしゅう）の 土曜日（どようび）は どこへ 行（い）きましたか。', vi: 'Mai ơi, thứ Bảy tuần trước cậu đã đi đâu thế?' },
          { role: 'B', name: 'マイ', jp: '友達（ともだち）と 公園（こうえん）へ 行（い）きました。天気（てんき）が とても よかったです。', vi: 'Tớ đi công viên cùng bạn. Thời tiết đẹp lắm.' },
          { role: 'A', name: 'ケン', jp: 'いいですね。写真（しゃしん）を 見（み）せて ください。', vi: 'Thích nhỉ. Cho tớ xem ảnh với.' },
          { role: 'B', name: 'マイ', jp: 'ええ、いいですよ。あ、今週（こんしゅう）末（まつ） 一緒（いっしょ）に 映画（えいが）を 見（み）ませんか。', vi: 'Ừ được chứ. À cuối tuần này cùng đi xem phim không?' },
          { role: 'A', name: 'ケン', jp: 'ごめん、土曜日（どようび）は アルバイトが ありますから、日曜日（にちようび）に しましょう。', vi: 'Xin lỗi, thứ Bảy tớ đi làm thêm nên mình chuyển sang Chủ Nhật nhé.' },
        ],
      },
      {
        code: 'WB-02-L02',
        title: 'Nghe chép chính tả 5 câu Bài 4–7',
        kind: 'dictation',
        questionNumbers: [6, 7, 8, 9, 10],
        introVi: 'Nghe kỹ từng câu quá khứ và mẫu thể て rồi chép chính xác.',
        lines: [
          { role: 'B', name: 'Câu 1', jp: '昨日（きのう）の テストは あまり 難（むずか）しく なかったです。', vi: 'Bài kiểm tra hôm qua không khó lắm.' },
          { role: 'A', name: 'Câu 2', jp: '日本（にほん）の 料理（りょうり）の 中（なか）で すしが いちばん 好（す）きです。', vi: 'Trong các món Nhật tôi thích sushi nhất.' },
          { role: 'B', name: 'Câu 3', jp: '机（つくえ）の 上（うえ）に 本（ほん）と ペンが あります。', vi: 'Trên bàn có sách và bút.' },
          { role: 'A', name: 'Câu 4', jp: 'すみません、ここに 名前（なまえ）を 書（か）いて ください。', vi: 'Xin lỗi, hãy viết tên vào đây giúp tôi.' },
          { role: 'B', name: 'Câu 5', jp: '手（て）を 洗（あら）って から、晩（ばん）ご飯（はん）を 食（た）べます。', vi: 'Sau khi rửa tay xong tôi ăn cơm tối.' },
        ],
      },
      {
        code: 'WB-02-L03',
        title: 'JLPT 問題1 課題理解 · Làm món ăn & Sắp xếp phòng',
        kind: 'jlpt-task',
        questionNumbers: [38, 39],
        introVi: 'Nghe trình tự việc cần làm với てから và vị trí đồ vật.',
        lines: [
          { role: 'A', name: '母', jp: 'ケンちゃん、まず 野菜（やさい）を 切（き）って ください。それから お肉（にく）を 洗（あら）って ね。', vi: 'Ken ơi, trước hết thái rau đi nhé. Sau đó rửa thịt.' },
          { role: 'B', name: 'ケン', jp: 'わかった。野菜（やさい）を 切（き）ってから、お肉（にく）だね。', vi: 'Con hiểu rồi. Thái rau xong rồi rửa thịt nhỉ.' },
          { role: 'A', name: '先生', jp: '辞書（じしょ）は かばんの 中（なか）に しまわないで、机（つくえ）の 右（みぎ）に 置（お）いて ください。', vi: 'Đừng cất từ điển vào cặp, hãy đặt ở bên phải bàn nhé.' },
          { role: 'B', name: '学生', jp: 'はい、机（つくえ）の 右（みぎ）ですね。', vi: 'Vâng, bên phải bàn ạ.' },
        ],
      },
      {
        code: 'WB-02-L04',
        title: 'JLPT 問題2 ポイント理解 · So sánh & Lý do',
        kind: 'jlpt-point',
        questionNumbers: [40, 41],
        introVi: 'Nghe để nắm lựa chọn ưu thích và lý do.',
        lines: [
          { role: 'A', name: '女', jp: '夏（なつ）と 冬（ふゆ）と どちらが 好（す）きですか。', vi: 'Mùa hè và mùa đông bạn thích mùa nào hơn?' },
          { role: 'B', name: '男', jp: '夏（なつ）は 暑（あつ）くて 大変（たいへん）ですから、冬（ふゆ）の ほうが 好（す）きです。スキーも できますし。', vi: 'Mùa hè nóng nực mệt lắm nên tớ thích mùa đông hơn. Lại còn trượt tuyết được nữa.' },
          { role: 'A', name: '男', jp: '昨日（きのう）、どうして パーティーへ 来（き）ませんでしたか。', vi: 'Hôm qua sao cậu không tới bữa tiệc thế?' },
          { role: 'B', name: '女', jp: '熱（ねつ）は なかったんですが、頭（あたま）が 痛（いた）かった からです。', vi: 'Tớ không bị sốt nhưng tại bị đau đầu đấy.' },
        ],
      },
      {
        code: 'WB-02-L05',
        title: 'JLPT 問題3 概要理解 · Giới thiệu quê hương & Quán ăn',
        kind: 'jlpt-summary',
        questionNumbers: [42, 43],
        introVi: 'Nghe toàn đoạn mô tả thành phố và quán ăn.',
        lines: [
          { role: 'A', name: 'リン', jp: 'わたし の 町（まち）は 海（うみ）の 近く（ちかく）に あります。静（しず）かで、食べ物（たべもの）が 安（やす）くて おいしいです。でも、電車（でんしゃ）が 少（すく）ない ので ちょっと 不便（ふべん）です。', vi: 'Thị trấn của tôi ở gần biển. Yên tĩnh và đồ ăn rẻ ngon. Nhưng ít tàu điện nên hơi bất tiện chút.' },
          { role: 'B', name: 'ケン', jp: '昨日（きのう） 駅（えき）の 前（まえ）の 新（あたら）しい 店（みせ）で ランチを 食（た）べました。500円（えん）で とても おいしかったですよ。また 行（い）きたいです。', vi: 'Hôm qua tôi ăn trưa ở quán mới trước ga. Giá 500 yên mà rất ngon. Tôi muốn đi lại nữa.' },
        ],
        questionJp: '42番：リンさんの 町（まち）は どう ですか。／ 43番：ケンさんは きのうの 店（みせ）を どう 思（おも）いましたか。',
        questionVi: 'Câu 42: Thị trấn của Linh thế nào? / Câu 43: Ken thấy quán hôm qua ra sao?',
      },
      {
        code: 'WB-02-L06',
        title: 'JLPT 問題4 発話表現 · Xin phép & Nhờ vả với て',
        kind: 'jlpt-utterance',
        questionNumbers: [44, 45],
        introVi: 'Nghe 3 lựa chọn (1, 2, 3) cho mỗi tình huống giao tiếp.',
        lines: [
          { role: 'A', name: 'Câu 44', jp: '1: ここに 座（すわ）っても いいですか。 2: ここに 座（すわ）って ください。 3: ここへ 行（い）きましょうか。', vi: '1: Tôi ngồi đây có được không ạ? / 2: Hãy ngồi vào đây. / 3: Mình đi ra đây nhé?' },
          { role: 'B', name: 'Câu 45', jp: '1: もう 一度（いちど） ゆっくり 言（い）って ください。 2: もう 一度（いちど） 来（き）ました。 3: 言（い）っても いいです。', vi: '1: Xin hãy nói lại chậm một lần nữa ạ. / 2: Tôi đã đến lần nữa. / 3: Nói cũng được.' },
        ],
      },
      {
        code: 'WB-02-L07',
        title: 'JLPT 問題5 即時応答 · Phản xạ nhanh Bài 4–7',
        kind: 'jlpt-response',
        questionNumbers: [46, 47, 48, 49, 50],
        introVi: 'Nghe câu hỏi và 3 đáp án 1, 2, 3.',
        lines: [
          { role: 'A', name: 'Câu 46', jp: '日本（にほん）の 生活（せいかつ）は どうですか。… 1: とても 楽（たの）しいです。 2: 来年（らいねん）です。 3: はい、生活（せいかつ）です。', vi: 'Cuộc sống ở Nhật thế nào? (1. Rất vui / 2. Năm sau / 3. Vâng, cuộc sống)' },
          { role: 'B', name: 'Câu 47', jp: '週末（しゅうまつ）、映画（えいが）を 見（み）に 行（い）きませんか。… 1: 映画（えいが）が ありました。 2: ええ、行（い）きましょう。 3: いいえ、見（み）ませんでした。', vi: 'Cuối tuần đi xem phim không? (1. Có phim / 2. Vâng đi thôi / 3. Không, đã không xem)' },
          { role: 'A', name: 'Câu 48', jp: 'りんご と みかんと どちらが 好（す）きですか。… 1: りんごの ほうが 好（す）きです。 2: はい、みかんです。 3: 3つ あります。', vi: 'Táo và quýt bạn thích loại nào hơn? (1. Thích táo hơn / 2. Vâng quýt / 3. Có 3 quả)' },
          { role: 'B', name: 'Câu 49', jp: 'ここで 写真（しゃしん）を 撮（と）っても いいですか。… 1: はい、どうぞ。 2: 写真（しゃしん）を 撮（と）りました。 3: カメラが あります。', vi: 'Chụp ảnh ở đây được không ạ? (1. Vâng, xin mời / 2. Đã chụp ảnh / 3. Có máy ảnh)' },
          { role: 'A', name: 'Câu 50', jp: '冷蔵庫（れいぞうこ）の 中（なか）に 何（なに）が ありますか。… 1: 姉（あね）が います。 2: 牛乳（ぎゅうにゅう）と 卵（たまご）が あります。 3: 台所（だいどころ）に あります。', vi: 'Trong tủ lạnh có gì? (1. Có chị gái / 2. Có sữa và trứng / 3. Ở nhà bếp)' },
        ],
      },
    ],
    questions: [
      clozeQ('wb-02', 1, 'WB-02-L01', '1', '行（い）きましたか', 'Câu hỏi quá khứ: đã đi đâu thế?', ['いきましたか']),
      clozeQ('wb-02', 2, 'WB-02-L01', '2', 'よかったです', 'Quá khứ của いい là よかったです (lưu ý không chia いくなかった/いかったです).'),
      clozeQ('wb-02', 3, 'WB-02-L01', '3', 'ください', 'V-て ください: hãy làm giúp tôi.'),
      clozeQ('wb-02', 4, 'WB-02-L01', '4', '見（み）ませんか', 'Mẫu rủ rê lịch sự: V-ませんか.', ['みませんか']),
      clozeQ('wb-02', 5, 'WB-02-L01', '5', 'から', 'S1 から、S2: Nêu lý do bận làm thêm.'),
      dictQ('wb-02', 6, 'WB-02-L02', '1', '昨日（きのう）の テストは あまり 難（むずか）しく なかったです。', 'Phủ định quá khứ tính từ い: 〜く なかったです.'),
      dictQ('wb-02', 7, 'WB-02-L02', '2', '日本（にほん）の 料理（りょうり）の 中（なか）で すしが いちばん 好（す）きです。', 'So sánh bậc nhất: Phạm vi で N が いちばん ~.'),
      dictQ('wb-02', 8, 'WB-02-L02', '3', '机（つくえ）の 上（うえ）に 本（ほん）と ペンが あります。', 'Đồ vật bất động dùng あります.'),
      dictQ('wb-02', 9, 'WB-02-L02', '4', 'すみません、ここに 名前（なまえ）を 書（か）いて ください。', 'Động từ く → い + て (書いて).'),
      dictQ('wb-02', 10, 'WB-02-L02', '5', '手（て）を 洗（あら）って から、晩（ばん）ご飯（はん）を 食（た）べます。', 'V1-てから、V2: Sau khi làm V1 rồi làm V2.'),
      conjQ('wb-02', 11, '書（か）きます / 飲（の）みます / 買（か）います', 'Chia cả 3 động từ sang Thể て (て形)', '書いて ／ 飲んで ／ 買って', 'く→いて; む→んで; い→って.'),
      conjQ('wb-02', 12, '寒（さむ）い / 静（しず）か(な)', 'Chia sang Quá khứ khẳng định & phủ định', '寒かった(です)・寒くなかった(です) ／ 静かだった・静かじゃなかった', 'い-Adj bỏ い + かった; な-Adj + だった / じゃなかった.'),
      conjQ('wb-02', 13, '読（よ）みます', 'Chuyển sang dạng "Cách đọc" (V-方)', '読（よ）み方（かた）', 'V(bỏ ます) + 方（かた） = cách làm gì.'),
      conjQ('wb-02', 14, '急（いそ）ぎます / 待（ま）ちます', 'Chia sang Thể て + ください', '急（いそ）いで ください ／ 待（ま）って ください', 'ぎ→いで (đục âm); ち→って.'),
      transQ('wb-02', 15, 'Tuần trước tôi đi Kyoto bằng tàu Shinkansen, mất khoảng 2 tiếng.', '先週（せんしゅう）、新幹線（しんかんせん）で 京都（きょうと）へ 行（い）きました。2時間（にじかん）ぐらい かかりました。', 'Phương tiện dùng で; thời gian mất dùng かかりました.'),
      transQ('wb-02', 16, 'Giữa cà phê và trà xanh, bạn thích loại nào hơn? — Tôi thích trà xanh hơn.', 'コーヒーと お茶（ちゃ）と どちらが 好（す）きですか。— お茶（ちゃ）の ほうが 好（す）きです。', 'Mẫu so sánh 2 đối tượng N1 と N2 と どちらが.'),
      transQ('wb-02', 17, 'Chú mèo đang ngủ ở dưới cái bàn kia.', 'あの 机（つくえ）の 下（した）に 猫（ねこ）が います。', 'Động vật dùng います (không dùng あります).'),
      transQ('wb-02', 18, 'Tôi chụp ảnh ở trong bảo tàng có được không? — Xin lỗi, không được đâu.', '美術館（びじゅつかん）の 中（なか）で 写真（しゃしん）を 撮（と）っても いいですか。— すみません、ちょっと…。', 'Xin phép: V-てもいいですか; từ chối khéo: すみません、ちょっと….'),
      readPracQ(
        'wb-02',
        19,
        'Nhân viên cửa hàng đang ghi chú món gì bị hết hàng hôm nay, và ngày mai mấy giờ có hàng lại?',
        '牛乳（ぎゅうにゅう）と たまご · 明日（あした）の 午前（ごぜん）10時（じゅうじ）ごろ',
        'Trong tờ ghi chú ghi rõ: hôm nay sữa bò và trứng hết hàng sớm; sáng mai khoảng 10 giờ xe giao hàng sẽ chở tới.',
        {
          title: 'Ghi chú thực tế · Bảng báo hết hàng tại Siêu thị Midori',
          bodyJp:
            'おきゃくさまへ\nいつも みどりスーパーを ご利用（りよう）いただき、ありがとうございます。今日（きょう）は 天気（てんき）が とても よかった ので、たくさん おきゃくさまが 来（き）ました。そのため、牛乳（ぎゅうにゅう）と たまごは 午後（ごご） 3時（さんじ）に ぜんぶ 売（う）り切（き）れました。\n明日（あした）の 午前（ごぜん） 10時（じゅうじ）ごろ 新（あたら）しい 牛乳（ぎゅうにゅう）と たまごが 店（みせ）に 届（とど）きます。また、パンは 1階（いっかい）の 入口（いりぐち）の 横（よこ）に まだ たくさん あります。よろしく お願（ねが）いします。',
          bodyVi:
            'Kính gửi quý khách: Cảm ơn quý khách đã luôn sử dụng Siêu thị Midori. Hôm nay thời tiết rất đẹp nên có nhiều khách đến, vì vậy sữa bò và trứng đã bán hết sạch vào 3 giờ chiều. Khoảng 10 giờ sáng mai sữa và trứng mới sẽ giao tới cửa hàng. Ngoài ra bánh mì vẫn còn rất nhiều ở cạnh lối vào tầng 1.',
        },
        ['ぎゅうにゅうとたまご · 10じごろ'],
      ),
      readPracQ(
        'wb-02',
        20,
        'Nếu bây giờ khách vẫn muốn mua bánh mì ở siêu thị này thì tìm ở đâu?',
        '1階（いっかい）の 入口（いりぐち）の 横（よこ）',
        'Câu cuối ghi rõ bánh mì còn nhiều ở cạnh lối vào tầng 1 (1階の 入口の 横).',
        {
          title: 'Ghi chú thực tế · Bảng báo hết hàng tại Siêu thị Midori',
          bodyJp:
            'おきゃくさまへ\nいつも みどりスーパーを ご利用（りよう）いただき、ありがとうございます。今日（きょう）は 天気（てんき）が とても よかった ので、たくさん おきゃくさまが 来（き）ました。そのため、牛乳（ぎゅうにゅう）と たまごは 午後（ごご） 3時（さんじ）に ぜんぶ 売（う）り切（き）れました。\n明日（あした）の 午前（ごぜん） 10時（じゅうじ）ごろ 新（あたら）しい 牛乳（ぎゅうにゅう）と たまごが 店（みせ）に 届（とど）きます。また、パンは 1階（いっかい）の 入口（いりぐち）の 横（よこ）に まだ たくさん あります。よろしく お願（ねが）いします。',
          bodyVi:
            'Kính gửi quý khách: Cảm ơn quý khách đã luôn sử dụng Siêu thị Midori. Hôm nay thời tiết rất đẹp nên có nhiều khách đến, vì vậy sữa bò và trứng đã bán hết sạch vào 3 giờ chiều. Khoảng 10 giờ sáng mai sữa và trứng mới sẽ giao tới cửa hàng. Ngoài ra bánh mì vẫn còn rất nhiều ở cạnh lối vào tầng 1.',
        },
        ['1かいの いりぐちの よこ'],
      ),
      // Khu B: 16 Mondai JLPT (21..50)
      jlptQ('wb-02', 21, 'jlpt-kanji-read', 'Khu B · 文字・語彙 問題1 漢字読み', 'あしたの 朝（あさ）、<u>肉</u>と さかなを 買（か）います。', ['にく', 'さかな', 'やさい', 'たまご'], 0, '肉 đọc là にく (thịt).'),
      jlptQ('wb-02', 22, 'jlpt-kanji-write', 'Khu B · 文字・語彙 問題2 表記', '駅（えき）の <u>にしぐち</u>で 会（あ）いましょう。', ['東口', '西口', '南口', '北口'], 1, 'にし = 西 (hướng Tây).'),
      jlptQ('wb-02', 23, 'jlpt-vocab-context', 'Khu B · 文字・語彙 問題3 文脈規定', 'きょうは （　　）が ありますから、遊（あそ）びに 行（い）けません。', ['ようじ', 'きっさてん', 'てんき', 'きっぷ'], 0, '用事（ようじ）があります = có việc bận.'),
      jlptQ('wb-02', 24, 'jlpt-synonym', 'Khu B · 文字・語彙 問題4 言い換え類義', 'この りんごは <u>あまり おいしく ないです</u>。', ['とても おいしいです', 'すこし まずいです', 'ぜんぜん おいしいです', 'いちばん おいしいです'], 1, 'あまり〜ない = không ~ lắm (gần nghĩa với hơi không ngon).'),
      jlptQ('wb-02', 25, 'jlpt-usage', 'Khu B · 文字・語彙 問題5 用法', 'Chọn câu dùng ĐÚNG từ 「いろいろ」:', [
        'スーパーで いろいろな やさいを 買（か）いました。',
        'この やさいは とても いろいろ です。',
        'きょうは いろいろ 6時（ろくじ）に 起（お）きます。',
        'わたしは コーヒーが いろいろ 好（す）きです。',
      ], 0, 'いろいろな + N = nhiều loại ~ đa dạng.'),
      jlptQ('wb-02', 26, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', 'わたしは あたらしい パソコン（　　） ほしいです。', ['を', 'が', 'に', 'で'], 1, 'Cấu trúc sở hữu mong muốn: N が ほしいです.'),
      jlptQ('wb-02', 27, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', 'あした 公園（こうえん）（　　） お祭（まつ）り（　　） あります。', ['に ／ が', 'で ／ が', 'へ ／ を', 'で ／ を'], 1, 'Sự kiện diễn ra tại đâu dùng で + N が あります.'),
      jlptQ('wb-02', 28, 'jlpt-grammar-star', 'Khu B · 文法 問題2 文の文法2 (★)', 'きのう ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ 買（か）いました。', ['スーパー', 'で', 'おいしい', 'すしを'], 2, 'Thứ tự đúng: [スーパー] [で] [★ おいしい] [すしを] 買いました (Hôm qua tôi đã mua sushi ngon ở siêu thị).'),
      jlptQ('wb-02', 29, 'jlpt-grammar-star', 'Khu B · 文法 問題2 文の文法2 (★)', 'わたしは ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ 寝（ね）ます。', ['を', 'テレビ', '見（み）て', 'から'], 3, 'Thứ tự đúng: [テレビ] [を] [見て] [★ から] 寝ます (Xem TV xong rồi ngủ).'),
      jlptQ('wb-02', 30, 'jlpt-grammar-passage', 'Khu B · 文法 問題3 文章の文法', 'Điền ô ( 30 ) trong đoạn văn: 「とても にぎやか（ 30 ） おいしい 店（みせ）でした。」', ['な', 'で', 'い', 'に'], 1, 'Nối 2 tính từ na + い: な-Adj bỏ な + で (にぎやかで).', {
        passage: {
          title: 'Đoạn văn · Bữa tối cùng bạn',
          bodyJp: 'きのうの 夜（よる）、友（とも）だちと レストランへ 行（い）きました。とても にぎやか （ 30 ） おいしい 店（みせ）でした。わたしは 日本（にほん）の 料理（りょうり） （ 31 ） てんぷらが いちばん 好（す）きです。',
          bodyVi: 'Tối qua tôi đi nhà hàng với bạn. Đó là quán rất náo nhiệt và ngon. Trong các món Nhật tôi thích tempura nhất.',
        },
      }),
      jlptQ('wb-02', 31, 'jlpt-grammar-passage', 'Khu B · 文法 問題3 文章の文法', 'Điền ô ( 31 ) trong đoạn văn ở trên:', ['で', 'の 中（なか）で', 'より', 'から'], 1, 'Chọn cái nhất trong nhóm dùng N の 中（なか）で.'),
      jlptQ('wb-02', 32, 'jlpt-read-short', 'Khu B · 読解 問題4 内容理解（短文）', '昨日（きのう）の 天気（てんき）と お祭（まつ）りは どう でしたか。', ['雨（あめ）でしたが、お祭（まつ）りは 楽（たの）しかったです', '晴（は）れでしたが、お祭（まつ）りは あまり 楽（たの）しくなかったです', '雨（あめ）で、お祭（まつ）りは ありませんでした', '寒（さむ）くて、とても 静（しず）かでした'], 0, 'Dù sáng có mưa nhưng lễ hội vẫn đông vui, náo nhiệt.', {
        passage: {
          title: 'Bài đọc ngắn 1 · Nhật ký ngày Chủ Nhật',
          bodyJp:
            'きのうは 日曜日（にちようび）でした。朝から 少（すこ）し 冷（つめ）たい 雨（あめ）が 降（ふ）って いました。でも 午後（ごご）に なると、公園（こうえん）で 毎年（まいとし） 開催（かいさい）される 大（おお）きい お祭（まつ）りが 始（はじ）まりました。町（まち）の 人（ひと）や 外国（がいこく）の 留学生（りゅうがくせい）も たくさん 集（あつ）まって、お好み焼き（おこのみやき）や たこ焼（や）きの 屋台（やたい）が 並（なら）んで、とても にぎやかで 楽（たの）しかったです。',
          bodyVi:
            'Hôm qua là Chủ Nhật. Từ sáng trời có mưa hơi lạnh, nhưng sang chiều ở công viên đã diễn ra lễ hội lớn tổ chức hằng năm. Người dân khu phố và rất nhiều du học sinh nước ngoài tụ tập đông đúc, các sạp hàng okonomiyaki, takoyaki xếp hàng dài, vô cùng náo nhiệt và vui.',
        },
      }),
      jlptQ('wb-02', 33, 'jlpt-read-short', 'Khu B · 読解 問題4 内容理解（短文）', 'ケンさんは 先週（せんしゅう）の 土曜日（どようび）、なぜ 疲（つか）れましたか。', ['電車（でんしゃ）が 3時間（さんじかん） 止（と）まった から', '朝（あさ）から 夕方（ゆうがた）まで ずっと 歩（ある）いて 山（やま）に 登（のぼ）った から', '会社（かいしゃ）の 仕事（しごと）が 夜（よる）遅（おそ）くまで あった から', '友（とも）だちと 喧嘩（けんか）した から'], 1, 'Trong bài nêu lý do leo núi đi bộ từ sáng tới chiều nên khá mệt nhưng cảnh rất đẹp.', {
        passage: {
          title: 'Bài đọc ngắn 2 · Chuyến leo núi cuối tuần',
          bodyJp:
            '先週（せんしゅう）の 土曜日（どようび）、ケンさんは クラスメート 4人（よにん）と 電車（でんしゃ）で 高尾山（たかおさん）へ 行（い）きました。駅（えき）から 朝（あさ） 9時（くじ）に 出発（しゅっぱつ）して、夕方（ゆうがた） 4時（よじ）まで ずっと 山道（やまみち）を 歩（ある）きました。足（あし）が とても 痛（いた）くて 疲（つか）れましたが、山頂（さんちょう）から 見（み）た 富士山（ふじさん）と 紅葉（こうよう）は 忘（わす）れられない ほど きれい でした。',
          bodyVi:
            'Thứ Bảy tuần trước Ken cùng 4 bạn cùng lớp đi tàu đến núi Takao. Xuất phát từ ga lúc 9 giờ sáng và đi bộ đường núi suốt tới 4 giờ chiều. Chân rất đau và mệt nhưng núi Phú Sĩ cùng lá đỏ nhìn từ đỉnh đẹp đến mức không thể nào quên.',
        },
      }),
      jlptQ('wb-02', 34, 'jlpt-read-mid', 'Khu B · 読解 問題5 内容理解（中文）', 'リンさんは 今日（きょう）の 午後（ごご）、どう やって ホアさんの 家（いえ）へ 行（い）きますか。', ['自転車（じてんしゃ）で まっすぐ 行（い）きます', 'バスで 「みどり公園（こうえん）」まで 行（い）って、花屋（はなや）の 角（かど）を 左（ひだり）へ 曲（ま）がります', '電車（でんしゃ）で 行（い）って、郵便局（ゆうびんきょく）の 右（みぎ）へ 行（い）きます', '駅（えき）から 歩（ある）いて 1時間（いちじかん） かかります'], 1, 'Đi xe buýt đến công viên Midori, xuống xe rẽ trái góc tiệm hoa rồi đi 3 phút.', {
        passage: {
          title: 'Bài đọc trung bình · Thư chỉ đường & chuẩn bị bữa tối',
          bodyJp:
            'リンさんへ。\nきょうは 試験（しけん）が 終（お）わりましたから、うちで 一緒（いっしょ）に 晩（ばん）ご飯（はん）を 作（つく）って お祝（いわ）いしましょう。午後（ごご） 5時（ごじ）ごろ 来（き）て くださいね。\n来（く）るとき、北駅（きたえき）の 2番（にばん）の バス停（てい）から バスに 乗（の）って、「みどり公園（こうえん）」で 降（お）りて ください。バスを 降（お）りて から、すぐ 前（まえ）の 交差点（こうさてん）に 小（ちい）さい 花屋（はなや）が あります。その 花屋（はなや）の 角（かど）を 左（ひだり）へ 曲（ま）がって、まっすぐ 3分（さんぷん） 歩（ある）いて ください。郵便局（ゆうびんきょく）の 隣（となり）の 白（しろ）い アパート、202号室（にごうしつ）が わたしの 部屋（へや）です。\nお肉（にく）と 野菜（やさい）と ジュースは もう スーパーで 買（か）って 冷蔵庫（れいぞうこ）に 入（い）れましたから、お土産（みやげ）や 食べ物（たべもの）は 何（なに）も 買（か）わなくても いいですよ。では、夕方（ゆうがた） 待（ま）って いますね。\nホア',
          bodyVi:
            'Gửi Linh. Hôm nay thi xong rồi nên cùng qua nhà mình nấu cơm tối ăn mừng nhé. Khoảng 5 giờ chiều bạn tới nha. Lúc đi thì lên xe buýt ở trạm số 2 ga Bắc và xuống tại "Công viên Midori". Xuống xe ngay ngã tư phía trước có tiệm hoa nhỏ. Rẽ trái ở góc tiệm hoa đó, đi thẳng 3 phút là thấy khu căn hộ trắng cạnh bưu điện, phòng 202 là phòng mình. Thịt, rau và nước ép mình mua sẵn bỏ tủ lạnh rồi nên bạn không cần mua đồ ăn hay quà gì đâu nhé. Hẹn chiều gặp bạn. Hoa.',
        },
      }),
      jlptQ('wb-02', 35, 'jlpt-read-mid', 'Khu B · 読解 問題5 内容理解（中文）', 'リンさんは ホアさんの 家（いえ）へ 行（い）く 前（まえ）に、スーパーで 何（なに）を 買（か）わなければ なりませんか。', ['お肉（にく）と 野菜（やさい）を 買（か）います', 'ジュースと お菓子（かし）を 買（か）います', '何（なに）も 買（か）わなくても いいです', 'お土産（みやげ）を 2つ 買（か）います'], 2, 'Cuối thư Hoa viết rõ đã mua hết thịt, rau, nước ép bỏ tủ lạnh nên không cần mua bất cứ thứ gì (何（なに）も 買（か）わなくても いいです).'),
      jlptQ('wb-02', 36, 'jlpt-read-info', 'Khu B · 読解 問題6 情報検索', 'Nhóm bạn 3 người muốn đi công viên Sakura thật nhanh (mất dưới 35 phút) và ngân sách tối đa 1,500 yên/người cho cả lượt đi và về (khứ hồi). Chọn tuyến nào?', ['Chuyến A (Xe buýt nhanh)', 'Chuyến B (Tàu điện thường)', 'Chuyến C (Tàu tốc hành)', 'Chuyến D (Taxi chia 3)'], 2, 'Lượt đi + về tuyến C dùng vé khứ hồi 1,500 yên (<= 1,500 yên) và chỉ mất 20 phút (< 35 phút)!', {
        passage: {
          title: 'Bảng so sánh tuyến đi công viên Sakura (Giá 1 chiều / Khứ hồi)',
          bodyJp: '駅（えき）から さくら公園（こうえん）までの 交通（こうつう）案内（あんない）',
          bodyVi: 'Thông tin tuyến xe từ ga tới công viên Sakura.',
          tableRows: [
            ['Chuyến A · Xe buýt thành phố', '50 phút/chiều · 400 yên (Khứ hồi 800 yên)'],
            ['Chuyến B · Tàu điện thường', '38 phút/chiều · 600 yên (Khứ hồi 1,100 yên)'],
            ['Chuyến C · Tàu tốc hành (特急)', '20 phút/chiều · 900 yên (Vé khứ hồi ưu đãi: 1,500 yên)'],
            ['Chuyến D · Taxi nhóm 3 người', '25 phút/chiều · 3,600 yên/xe (Khứ hồi 7,200 yên/xe ≈ 2,400 yên/người)'],
            ['※ Lưu ý giờ tàu', 'Chuyến C chạy 30 phút/chuyến, không dừng ở ga giữa đường.'],
          ],
        },
      }),
      jlptQ('wb-02', 37, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', '教室（きょうしつ）の 中（なか）に だれ（　　） いません。', ['が', 'を', 'も', 'に'], 2, 'Từ để hỏi + も + phủ định = hoàn toàn không ai (だれもいません).'),
      jlptQ('wb-02', 38, 'jlpt-listen-task', 'Khu B · 聴解 問題1 課題理解', 'ケンさんは 最初（さいしょ）に 何（なに）を しますか。', ['お肉（にく）を 洗（あら）います', '野菜（やさい）を 切（き）ります', 'ご飯（はん）を 食（た）べます', '皿（さら）を 洗（あら）います'], 1, 'Mẹ dặn thái rau trước tiên (まず野菜を切って).', { trackCode: 'WB-02-L03' }),
      jlptQ('wb-02', 39, 'jlpt-listen-task', 'Khu B · 聴解 問題1 課題理解', '学生（がくせい）は 辞書（じしょ）を どこに 置（お）きますか。', ['かばんの 中（なか）', '机（つくえ）の 下（した）', '机（つくえ）の 右（みぎ）', 'いすの 上（うえ）'], 2, 'Đặt ở bên phải bàn (机の右).', { trackCode: 'WB-02-L03' }),
      jlptQ('wb-02', 40, 'jlpt-listen-point', 'Khu B · 聴解 問題2 ポイント理解', '男（おとこ）の 人（ひと）は どうして 冬（ふゆ）が 好（す）きですか。', ['涼（すず）しい から', 'スキーが できて、夏（なつ）より いい から', 'お休（やす）みが 長（なが）い から', '海（うみ）へ 行（い）ける から'], 1, 'Vì hè nóng mệt, mùa đông lại trượt tuyết được.', { trackCode: 'WB-02-L04' }),
      jlptQ('wb-02', 41, 'jlpt-listen-point', 'Khu B · 聴解 問題2 ポイント理解', '女（おんな）の 人（ひと）は 昨日（きのう）、どう して パーティーへ 行（い）きませんでしたか。', ['熱（ねつ）が あった から', '仕事（しごと）が あった から', '頭（あたま）が 痛（いた）かった から', '雨（あめ）が 降（ふ）った から'], 2, 'Không sốt nhưng bị đau đầu (頭が痛かった).', { trackCode: 'WB-02-L04' }),
      jlptQ('wb-02', 42, 'jlpt-listen-summary', 'Khu B · 聴解 問題3 概要理解', 'Nghe Linh kể về thị trấn và chọn nhận xét đúng.', ['静（しず）かで おいしいが、電車（でんしゃ）が 少（すく）ない', 'にぎやかで 電車（でんしゃ）が たくさん ある', '山（やま）の 中（なか）で 食べ物（たべもの）が 高（たか）い', '海（うみ）から 遠（とお）い'], 0, 'Thị trấn gần biển, yên tĩnh, đồ ăn rẻ ngon nhưng ít tàu.', { trackCode: 'WB-02-L05', hidePromptOnPdf: true }),
      jlptQ('wb-02', 43, 'jlpt-listen-summary', 'Khu B · 聴解 問題3 概要理解', 'Nghe Ken kể về quán mới và chọn đáp án đúng.', ['高（たか）くて まずかった', '安（やす）くて おいしかった', '遠（とお）くて 行（い）きたく ない', '休（やす）み でした'], 1, 'Giá 500 yên và rất ngon, muốn đi tiếp.', { trackCode: 'WB-02-L05', hidePromptOnPdf: true }),
      jlptQ('wb-02', 44, 'jlpt-listen-utterance', 'Khu B · 聴解 問題4 発話表現', 'Tình huống: Lên tàu thấy ghế trống bên cạnh 1 người, bạn xin phép ngồi. [➔ Bạn]', ['1. ここに 座（すわ）っても いいですか。', '2. ここに 座（すわ）って ください。', '3. ここへ 行（い）きましょうか。'], 0, 'Xin phép lịch sự: 〜てもいいですか.', { trackCode: 'WB-02-L06', hideOptionsOnPdf: true, subPrompt: 'Trên tàu điện · ➔ Bạn muốn xin phép ngồi vào ghế trống' }),
      jlptQ('wb-02', 45, 'jlpt-listen-utterance', 'Khu B · 聴解 問題4 発話表現', 'Tình huống: Thầy giáo nói nhanh bạn nghe chưa rõ, nhờ thầy nói lại chậm hơn. [➔ Bạn]', ['1. もう 一度（いちど） ゆっくり 言（い）って ください。', '2. もう 一度（いちど） 来（き）ました。', '3. 言（い）っても いいです。'], 0, 'Nhờ ai làm gì: V-てください.', { trackCode: 'WB-02-L06', hideOptionsOnPdf: true, subPrompt: 'Trong lớp học · ➔ Bạn nghe không kịp lời thầy' }),
      jlptQ('wb-02', 46, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', '日本（にほん）の 生活（せいかつ）は どうですか。', ['1. とても 楽（たの）しいです。', '2. 来年（らいねん）です。', '3. はい、生活（せいかつ）です。'], 0, 'Hỏi cảm nhận dùng tính từ mô tả.', { trackCode: 'WB-02-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
      jlptQ('wb-02', 47, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', '週末（しゅうまつ）、映画（えいが）を 見（み）に 行（い）きませんか。', ['1. 映画（えいが）が ありました。', '2. ええ、行（い）きましょう。', '3. いいえ、見（み）ませんでした。'], 1, 'Nhận lời rủ 〜ませんか → ええ、〜ましょう.', { trackCode: 'WB-02-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
      jlptQ('wb-02', 48, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', 'りんご と みかんと どちらが 好（す）きですか。', ['1. りんごの ほうが 好（す）きです。', '2. はい、みかんです。', '3. 3つ あります。'], 0, 'N1 のほうが 好（す）きです.', { trackCode: 'WB-02-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
      jlptQ('wb-02', 49, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', 'ここで 写真（しゃしん）を 撮（と）っても いいですか。', ['1. はい、どうぞ。', '2. 写真（しゃしん）を 撮（と）りました。', '3. カメラが あります。'], 0, 'Đồng ý lời xin phép: はい、どうぞ / はい、いいですよ.', { trackCode: 'WB-02-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
      jlptQ('wb-02', 50, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', '冷蔵庫（れいぞうこ）の 中（なか）に 何（なに）が ありますか。', ['1. 姉（あね）が います。', '2. 牛乳（ぎゅうにゅう）と 卵（たまご）が あります。', '3. 台所（だいどころ）に あります。'], 1, 'Trả lời đồ vật bên trong tủ lạnh.', { trackCode: 'WB-02-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
    ],
  },

  // =====================================================================
  // WB-03 · N5 ÔN NHANH BÀI 8–15 (50 câu)
  // =====================================================================
  {
    id: 'wb-03',
    group: 'n5-review',
    level: 'N5',
    badge: 'Bộ đề Ôn N5 · 03',
    title: 'Rà nhanh N5 · Bài 8–15 (Sở thích, Thói quen, Nghĩa vụ, Ý kiến)',
    subtitle: '〜ことができます, 〜ないでください, 〜たり〜たり, 普通形, 〜なければなりません, 定語 [普通形]+N, 〜と思います',
    unitRefs: ['b08', 'b09', 'b10', 'b11', 'b12', 'b13', 'b14', 'b15'],
    estimatedMinutes: 50,
    tracks: [
      {
        code: 'WB-03-L01',
        title: 'Nói chuyện về thói quen & quy định ký túc xá (Cloze)',
        kind: 'cloze',
        questionNumbers: [1, 2, 3, 4, 5],
        introVi: 'Nghe hội thoại về cuộc sống hàng ngày và quy định ở ký túc xá.',
        clozeLines: [
          { role: 'A', name: 'ケン', jpWithBlanks: 'ミンさんは 休（やす）みの 日（ひ）、たいてい 何（なに）を ［ 1 ］。', vi: 'Minh ơi, ngày nghỉ cậu thường làm gì thế?' },
          { role: 'B', name: 'ミン', jpWithBlanks: '部屋（へや）を 掃除（そうじ）［ 2 ］、音楽（おんがく）を 聞（き）いたり します。', vi: 'Tớ dọn dẹp phòng, nghe nhạc này nọ.' },
          { role: 'A', name: 'ケン', jpWithBlanks: 'いいですね。寮（りょう）では 夜（よる） 何時（なんじ）までに 帰（かえ）ら［ 3 ］。', vi: 'Thích nhỉ. Ở ký túc xá tối phải về trước mấy giờ?' },
          { role: 'B', name: 'ミン', jpWithBlanks: '11時（じゅういちじ）までに 帰（かえ）らなければ なりません。でも、土曜日（どようび）は 早（はや）く 起（お）き［ 4 ］。', vi: 'Phải về trước 11 giờ. Nhưng thứ Bảy không cần dậy sớm.' },
          { role: 'A', name: 'ケン', jpWithBlanks: 'そうなんですね。日本（にほん）の 生活（せいかつ）は どう ［ 5 ］。', vi: 'Ra thế. Cậu nghĩ cuộc sống ở Nhật thế nào?' },
        ],
        lines: [
          { role: 'A', name: 'ケン', jp: 'ミンさんは 休（やす）みの 日（ひ）、たいてい 何（なに）を して いますか。', vi: 'Minh ơi, ngày nghỉ cậu thường làm gì thế?' },
          { role: 'B', name: 'ミン', jp: '部屋（へや）を 掃除（そうじ）したり、音楽（おんがく）を 聞（き）いたり します。', vi: 'Tớ dọn dẹp phòng, nghe nhạc này nọ.' },
          { role: 'A', name: 'ケン', jp: 'いいですね。寮（りょう）では 夜（よる） 何時（なんじ）までに 帰（かえ）らなければ なりませんか。', vi: 'Thích nhỉ. Ở ký túc xá tối phải về trước mấy giờ?' },
          { role: 'B', name: 'ミン', jp: '11時（じゅういちじ）までに 帰（かえ）らなければ なりません。でも、土曜日（どようび）は 早（はや）く 起（お）きなくても いいです。', vi: 'Phải về trước 11 giờ. Nhưng thứ Bảy không cần dậy sớm.' },
          { role: 'A', name: 'ケン', jp: 'そうなんですね。日本（にほん）の 生活（せいかつ）は どう 思（おも）いますか。', vi: 'Ra thế. Cậu nghĩ cuộc sống ở Nhật thế nào?' },
        ],
      },
      {
        code: 'WB-03-L02',
        title: 'Nghe chép chính tả 5 câu Bài 8–15',
        kind: 'dictation',
        questionNumbers: [6, 7, 8, 9, 10],
        introVi: 'Nghe kỹ từng câu với 普通形, định ngữ và trích dẫn rồi chép ra giấy.',
        lines: [
          { role: 'B', name: 'Câu 1', jp: '私（わたし）の 趣味（しゅみ）は 映画（えいが）を 見（み）る ことです。', vi: 'Sở thích của tôi là xem phim.' },
          { role: 'A', name: 'Câu 2', jp: '美術館（びじゅつかん）の 中（なか）で フラッシュを 使（つか）わないで ください。', vi: 'Trong bảo tàng xin đừng dùng đèn flash.' },
          { role: 'B', name: 'Câu 3', jp: '熱（ねつ）が ある とき、早（はや）く 薬（くすり）を 飲（の）みます。', vi: 'Khi bị sốt tôi uống thuốc sớm.' },
          { role: 'A', name: 'Câu 4', jp: '明日（あした）の 午後（ごご）から 雨（あめ）が 降（ふ）る でしょう。', vi: 'Từ chiều mai chắc trời sẽ mưa đấy.' },
          { role: 'B', name: 'Câu 5', jp: 'これは 昨日（きのう） 友達（ともだち）に もらった 時計（とけい）です。', vi: 'Đây là chiếc đồng hồ hôm qua tôi được bạn tặng.' },
        ],
      },
      {
        code: 'WB-03-L03',
        title: 'JLPT 問題1 課題理解 · Nộp hồ sơ & Quy tắc thư viện',
        kind: 'jlpt-task',
        questionNumbers: [38, 39],
        introVi: 'Nghe hướng dẫn thời hạn và những việc cần làm trước/sau.',
        lines: [
          { role: 'A', name: '職員', jp: '図書館（としょかん）の 本（ほん）は 2週間（にしゅうかん） 以内（いない）に 返（かえ）さなければ なりません。でも、借（か）りる 前（まえ）に 必（かなら）ず 学生証（がくせいしょう）を 見（み）せて ください。', vi: 'Sách thư viện phải trả trong vòng 2 tuần. Nhưng trước khi mượn nhất định phải xuất trình thẻ sinh viên nhé.' },
          { role: 'B', name: '学生', jp: 'はい、わかりました。', vi: 'Vâng, em hiểu rồi ạ.' },
          { role: 'A', name: '先生', jp: '明日（あした）は 9時（くじ）に 試験（しけん）を 始（はじ）めます。部屋（へや）に 入（はい）る 前（まえ）に、スマホの 電源（でんげん）を 切（き）って ください。', vi: 'Ngày mai 9 giờ bắt đầu thi. Trước khi vào phòng hãy tắt nguồn điện thoại nhé.' },
          { role: 'B', name: '学生', jp: 'はい、切（き）ります。', vi: 'Vâng em tắt ạ.' },
        ],
      },
      {
        code: 'WB-03-L04',
        title: 'JLPT 問題2 ポイント理解 · Thay đổi thói quen & So sánh',
        kind: 'jlpt-point',
        questionNumbers: [40, 41],
        introVi: 'Nghe lý do chọn phương tiện và sự thay đổi trước đây – bây giờ.',
        lines: [
          { role: 'A', name: '女', jp: '電車（でんしゃ）と 自転車（じてんしゃ）と どちらで 通（かよ）って いますか。', vi: 'Cậu đi học bằng tàu điện hay xe đạp?' },
          { role: 'B', name: '男', jp: '前（まえ）は 電車（でんしゃ）でしたが、今（いま）は お金（かね）が 安（やす）いし 運動（うんどう）にも なる ので 自転車（じてんしゃ）の ほうが いいと 思（おも）って 毎日（まいにち） 乗（の）って います。', vi: 'Trước tớ đi tàu điện, nhưng nay thấy xe đạp vừa rẻ vừa tập thể dục nên ngày nào cũng đạp xe.' },
          { role: 'A', name: '男', jp: 'ミンさんは カラオケや 料理（りょうり）が 上手（じょうず）ですね。', vi: 'Minh giỏi karaoke với nấu ăn nhỉ.' },
          { role: 'B', name: '女', jp: 'いいえ、料理（りょうり）は できますが、歌（うた）を 歌（うた）う のは あまり 上手（じょうず）じゃ ありません。', vi: 'Không đâu, nấu ăn thì biết chứ hát hò không giỏi lắm đâu.' },
        ],
      },
      {
        code: 'WB-03-L05',
        title: 'JLPT 問題3 概要理解 · Dự báo thời tiết & Ý kiến cá nhân',
        kind: 'jlpt-summary',
        questionNumbers: [42, 43],
        introVi: 'Nghe toàn đoạn tin tức và cảm nghĩ để nắm ý chính.',
        lines: [
          { role: 'A', name: 'アナウンサー', jp: '明日（あした）は 朝（あさ）から 晴（は）れて、暖（あたた）かく なる でしょう。午後（ごご）から 風（かぜ）が 少（すこ）し 強（つよ）く なりますが、夜（よる）まで 雨（あめ）は 降（ふ）らない でしょう。', vi: 'Ngày mai trời nắng từ sáng và sẽ ấm lên. Từ chiều gió hơi mạnh chút nhưng tới tối chắc sẽ không mưa đâu.' },
          { role: 'B', name: 'ミン', jp: '日本（にほん）へ 来（き）た とき、漢字（かんじ）が ぜんぜん わかりませんでした。でも 毎日（まいにち） 少（すこ）しずつ 練習（れんしゅう）したので、だんだん 読（よ）める ように なりました。', vi: 'Hồi mới sang Nhật tôi hoàn toàn không biết Kanji. Nhưng mỗi ngày luyện một ít nên dần dần đã đọc được.' },
        ],
        questionJp: '42番：明日（あした）の 天気（てんき）は どう ですか。／ 43番：ミンさんの 漢字（かんじ）は どう なりましたか。',
        questionVi: 'Câu 42: Thời tiết ngày mai ra sao? / Câu 43: Việc đọc Kanji của Minh thế nào?',
      },
      {
        code: 'WB-03-L06',
        title: 'JLPT 問題4 発話表現 · Nhắc quy định & Dự định',
        kind: 'jlpt-utterance',
        questionNumbers: [44, 45],
        introVi: 'Nghe 3 lựa chọn (1, 2, 3) cho mỗi tình huống.',
        lines: [
          { role: 'A', name: 'Câu 44', jp: '1: ここで タバコを 吸（す）わないで ください。 2: タバコを 吸（す）っても いいですか。 3: タバコを 買（か）いましょう。', vi: '1: Xin đừng hút thuốc ở đây. / 2: Tôi hút thuốc được không? / 3: Mua thuốc lá nhé.' },
          { role: 'B', name: 'Câu 45', jp: '1: 試験（しけん）は 難（むずか）しい と 思（おも）います。 2: 来週（らいしゅう） 試験（しけん）が あります。 3: 試験（しけん）を 忘（わす）れました。', vi: '1: Tôi nghĩ kỳ thi khó. / 2: Tuần sau có kỳ thi. / 3: Quên kỳ thi rồi.' },
        ],
      },
      {
        code: 'WB-03-L07',
        title: 'JLPT 問題5 即時応答 · Phản xạ nhanh Bài 8–15',
        kind: 'jlpt-response',
        questionNumbers: [46, 47, 48, 49, 50],
        introVi: 'Nghe câu hỏi và 3 phương án 1, 2, 3.',
        lines: [
          { role: 'A', name: 'Câu 46', jp: '趣味（しゅみ）は 何（なん）ですか。… 1: 自転車（じてんしゃ）です。 2: 音楽（おんがく）を 聞（き）く ことです。 3: 聞（き）いて います。', vi: 'Sở thích là gì? (1. Xe đạp / 2. Là nghe nhạc / 3. Đang nghe)' },
          { role: 'B', name: 'Câu 47', jp: 'パスポートを 持（も）って 行（い）かなければ なりませんか。… 1: はい、忘（わす）れないで ください。 2: いいえ、持（も）って きました。 3: はい、知（し）りません。', vi: 'Có phải mang hộ chiếu theo không? (1. Vâng đừng quên / 2. Không, đã mang tới / 3. Vâng không biết)' },
          { role: 'A', name: 'Câu 48', jp: 'あの 黒（くろ）い 服（ふく）を 着（き）て いる 人（ひと）は 誰（だれ）ですか。… 1: 山田（やまだ）さんです。 2: 黒（くろ）い 服（ふく）です。 3: 着（き）て います。', vi: 'Người mặc đồ đen kia là ai? (1. Anh Yamada / 2. Đồ đen / 3. Đang mặc)' },
          { role: 'B', name: 'Câu 49', jp: '日本（にほん）の 電車（でんしゃ）に ついて どう 思（おも）いますか。… 1: 便利（べんり）だ と 思（おも）います。 2: 電車（でんしゃ）で 来（き）ます。 3: 乗（の）った ことが あります。', vi: 'Bạn nghĩ sao về tàu điện Nhật? (1. Tôi nghĩ là tiện lợi / 2. Đến bằng tàu / 3. Đã từng đi)' },
          { role: 'A', name: 'Câu 50', jp: '明日（あした）、試験（しけん）が ある ことを 知（し）って いますか。… 1: はい、知（し）って います。 2: はい、知（し）りません。 3: いいえ、知（し）って います。', vi: 'Có biết mai có thi không? (1. Vâng biết / 2. Vâng không biết / 3. Không biết)' },
        ],
      },
    ],
    questions: [
      clozeQ('wb-03', 1, 'WB-03-L01', '1', 'して いますか', 'Hỏi thói quen hiện tại dùng V-て いますか.'),
      clozeQ('wb-03', 2, 'WB-03-L01', '2', 'したり', 'Liệt kê hành động tiêu biểu: V1-たり、V2-たり します.'),
      clozeQ('wb-03', 3, 'WB-03-L01', '3', 'なければ なりませんか', 'V(bỏ ない) + なければ なりませんか: có phải ~ không?'),
      clozeQ('wb-03', 4, 'WB-03-L01', '4', 'なくても いいです', 'V(bỏ ない) + なくても いいです: không cần ~ cũng được.'),
      clozeQ('wb-03', 5, 'WB-03-L01', '5', '思（おも）いますか', 'どう 思いますか: bạn nghĩ thế nào?'),
      dictQ('wb-03', 6, 'WB-03-L02', '1', '私（わたし）の 趣味（しゅみ）は 映画（えいが）を 見（み）る ことです。', 'N は V(từ điển) + ことです.'),
      dictQ('wb-03', 7, 'WB-03-L02', '2', '美術館（びじゅつかん）の 中（なか）で フラッシュを 使（つか）わないで ください。', 'V-ないで ください: xin đừng làm gì.'),
      dictQ('wb-03', 8, 'WB-03-L02', '3', '熱（ねつ）が ある とき、早（はや）く 薬（くすり）を 飲（の）みます。', 'Câu liên kết với とき.'),
      dictQ('wb-03', 9, 'WB-03-L02', '4', '明日（あした）の 午後（ごご）から 雨（あめ）が 降（ふ）る でしょう。', '［普通形］＋ でしょう (dự đoán).'),
      dictQ('wb-03', 10, 'WB-03-L02', '5', 'これは 昨日（きのう） 友達（ともだち）に もらった 時計（とけい）です。', 'Mệnh đề định ngữ bổ nghĩa đứng trước danh từ 時計.'),
      conjQ('wb-03', 11, '言（い）います / 知（し）ります / 書（か）きます', 'Chia sang Thể thông thường khẳng định (辞書形 & た形)', '言う・言った ／ 知る・知った ／ 書く・書いた', 'Lưu ý cả 3 đều nhóm I.'),
      conjQ('wb-03', 12, '高（たか）い / 便利（べんり）(な) / 雨（あめ）', 'Chia sang Thể thông thường khẳng định quá khứ', '高かった ／ 便利だった ／ 雨だった', 'い-Adj bỏ い+かった; な-Adj & N + だった.'),
      conjQ('wb-03', 13, '持（も）ちます / 忘（わす）れます', 'Chia sang dạng "Phải làm" (〜なければなりません)', '持たなければなりません ／ 忘れなければなりません', 'Lấy từ Thể ない bỏ い + なければなりません.'),
      conjQ('wb-03', 14, '急（いそ）ぎます', 'Chia sang dạng "Không cần làm" (〜なくてもいいです)', '急がなくてもいいです', 'ない形 của 急ぐ là 急がない → 急がなくてもいいです.'),
      transQ('wb-03', 15, 'Người đang nói chuyện với thầy giáo ở kia là anh Tanaka.', 'あそこで 先生（せんせい）と 話（はな）して いる 人（ひと）は 田中（たなか）さんです。', 'Mệnh đề định ngữ [V-ている] + 人.'),
      transQ('wb-03', 16, 'Trước khi ăn cơm tôi rửa tay, sau khi học xong tôi chơi thể thao.', 'ご飯（はん）を 食（た）べる 前（まえ）に 手（て）を 洗（あら）います。勉強（べんきょう）した 後（あと）で スポーツを します。', 'V(từ điển) + 前に vs V(た) + 後で.'),
      transQ('wb-03', 17, 'Đi tàu điện và đi xe đạp, cách nào tiện hơn? — Xe đạp rẻ hơn.', '電車（でんしゃ）で 行（い）く のと 自転車（じてんしゃ）で 行（い）く のと、どちらが 便利（べんり）ですか。— 自転車（じてんしゃ）の ほうが 安（やす）いです。', 'Danh từ hóa V(từ điển) + の.'),
      transQ('wb-03', 18, 'Trên biển báo có viết "Cấm chụp ảnh ở đây".', '看板（かんばん）に 「ここで 写真（しゃしん）を 撮（と）るな」と 書（か）いて あります。', 'Trích dẫn quy định tĩnh dùng 〜と書いてあります.'),
      readPracQ(
        'wb-03',
        19,
        'Trong khu nhà trọ Sakura, người ở có thể bỏ rác đốt được (もえるゴミ) vào những thứ nào trong tuần và trước mấy giờ sáng?',
        '火曜日（かようび）と 金曜日（きんようび）の 朝（あさ） 8時（はちじ）30分（さんじゅっぷん）まで',
        'Bảng quy định ghi rõ rác đốt được thu gom vào thứ Ba và thứ Sáu hàng tuần, phải mang ra trước 8:30 sáng.',
        {
          title: 'Nội quy thực tế · Quy định phân loại rác & sinh hoạt Ký túc xá Sakura',
          bodyJp:
            'さくら寮（りょう）の ルールについて\nみなさん、毎日（まいにち） 元気（げんき）に 勉強（べんきょう）して いますか。寮（りょう）の 中（なか）で みんなが 気持（きも）ちよく 暮（く）らす ために、ルールを 守（まも）らなければ なりません。\n1. もえる ゴミは 火曜日（かようび）と 金曜日（きんようび）の 朝（あさ） 8時（はちじ）30分（さんじゅっぷん）までに 1階（いっかい）の ゴミ置（お）き場（ば）へ 出（だ）して ください。夜（よる）の うちは 出（だ）さないで ください。\n2. 夜（よる） 10時（じゅうじ）を 過（す）ぎたら、テレビや 音楽（おんがく）の 音（おと）を 小（ちい）さく して ください。\n3. 友（とも）だちを 部屋（へや）に 呼（よ）ぶ とき、午後（ごご） 9時（くじ）までに 帰（かえ）って もらって ください。',
          bodyVi:
            'Về nội quy ký túc xá Sakura: Để mọi người sống thoải mái cần tuân thủ quy định: (1) Rác đốt được mang ra khu để rác tầng 1 trước 8:30 sáng thứ Ba & thứ Sáu, không vứt từ tối hôm trước. (2) Sau 10 giờ tối phải vặn nhỏ TV và nhạc. (3) Khi mời bạn tới phòng, bạn phải về trước 9 giờ tối.',
        },
        ['火・金 8:30まで'],
      ),
      readPracQ(
        'wb-03',
        20,
        'Buổi tối nếu có bạn đến chơi phòng thì chậm nhất mấy giờ bạn phải ra về, và sau 10 giờ tối cần chú ý điều gì?',
        '午後（ごご）9時（くじ）までに 帰（かえ）る · テレビや 音楽（おんがく）の 音（おと）を 小（ちい）さく する',
        'Mục 2 và 3 quy định: khách đến chơi phải về trước 9 giờ tối; sau 10 giờ tối giảm âm lượng TV và nhạc.',
        {
          title: 'Nội quy thực tế · Quy định phân loại rác & sinh hoạt Ký túc xá Sakura',
          bodyJp:
            'さくら寮（りょう）の ルールについて\nみなさん、毎日（まいにち） 元気（げんき）に 勉強（べんきょう）して いますか。寮（りょう）の 中（なか）で みんなが 気持（きも）ちよく 暮（く）らす ために、ルールを 守（まも）らなければ なりません。\n1. もえる ゴミは 火曜日（かようび）と 金曜日（きんようび）の 朝（あさ） 8時（はちじ）30分（さんじゅっぷん）までに 1階（いっかい）の ゴミ置（お）き場（ば）へ 出（だ）して ください。夜（よる）の うちは 出（だ）さないで ください。\n2. 夜（よる） 10時（じゅうじ）を 過（す）ぎたら、テレビや 音楽（おんがく）の 音（おと）を 小（ちい）さく して ください。\n3. 友（とも）だちを 部屋（へや）に 呼（よ）ぶ とき、午後（ごご） 9時（くじ）までに 帰（かえ）って もらって ください。',
          bodyVi:
            'Về nội quy ký túc xá Sakura: Để mọi người sống thoải mái cần tuân thủ quy định: (1) Rác đốt được mang ra khu để rác tầng 1 trước 8:30 sáng thứ Ba & thứ Sáu, không vứt từ tối hôm trước. (2) Sau 10 giờ tối phải vặn nhỏ TV và nhạc. (3) Khi mời bạn tới phòng, bạn phải về trước 9 giờ tối.',
        },
        ['9時まで · 音を小さくする'],
      ),
      // Khu B: 16 Mondai JLPT (21..50)
      jlptQ('wb-03', 21, 'jlpt-kanji-read', 'Khu B · 文字・語彙 問題1 漢字読み', 'あしたは <u>天気</u>が いい でしょう。', ['でんき', 'てんき', 'げんき', 'てんぎ'], 1, '天気 đọc là てんき (thời tiết); 電気 mới là でんき.'),
      jlptQ('wb-03', 22, 'jlpt-kanji-write', 'Khu B · 文字・語彙 問題2 表記', '夏休（なつやす）みに <u>りょこう</u>に 行（い）きます。', ['旅校', '旅行', '旅高', '旅交'], 1, 'りょこう = 旅行 (du lịch).'),
      jlptQ('wb-03', 23, 'jlpt-vocab-context', 'Khu B · 文字・語彙 問題3 文脈規定', 'この 辞書（じしょ）は 日本語（にほんご）の 勉強（べんきょう）に とても （　　）。', ['役（やく）に 立（た）ちます', '知（し）りません', '歩（ある）きます', '脱（ぬ）ぎます'], 0, '役に立ちます = có ích / giúp ích cho việc gì.'),
      jlptQ('wb-03', 24, 'jlpt-synonym', 'Khu B · 文字・語彙 問題4 言い換え類義', 'わたしは 日本語（にほんご）が <u>だんだん</u> 上手（じょうず）に なりました。', ['すこしずつ', 'ぜんぜん', 'ときどき', 'きゅうに'], 0, 'だんだん = dần dần, từng chút một (すこしずつ).'),
      jlptQ('wb-03', 25, 'jlpt-usage', 'Khu B · 文字・語彙 問題5 用法', 'Chọn câu dùng ĐÚNG từ 「なかなか」:', [
        '漢字（かんじ）は むずかしくて、なかなか 覚（おぼ）えられません。',
        'きのう なかなか 10時（じゅうじ）に 寝（ね）ました。',
        'この りんごは なかなか 100円（えん）です。',
        'あした なかなか 学校（がっこう）へ 行（い）きます。',
      ], 0, 'なかなか + Phủ định = mãi vẫn không thể ~.'),
      jlptQ('wb-03', 26, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', '部屋（へや）に 入（はい）る （　　）、靴（くつ）を 脱（ぬ）がなければ なりません。', ['あとで', 'まえに', 'ながら', 'から'], 1, 'V(từ điển) + 前に: trước khi làm gì.'),
      jlptQ('wb-03', 27, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', '田中（たなか）さんは 明日（あした） 東京（とうきょう）へ 行（い）く （　　） 言（い）って いました。', ['の', 'を', 'と', 'が'], 2, 'Trích dẫn gián tiếp lời nói dùng trợ từ と.'),
      jlptQ('wb-03', 28, 'jlpt-grammar-star', 'Khu B · 文法 問題2 文の文法2 (★)', 'きのう ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ 読（よ）んで います。', ['買（か）った', 'デパートで', '本（ほん）を', 'わたしが'], 0, 'Thứ tự: [わたしが] [デパートで] [★ 買った] [本を] 読んでいます (Đang đọc cuốn sách mà tôi đã mua ở bách hóa hôm qua).'),
      jlptQ('wb-03', 29, 'jlpt-grammar-star', 'Khu B · 文法 問題2 文の文法2 (★)', 'わたしは ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ 思（おも）います。', ['とても', '便利（べんり）だ', '日本（にほん）の 生活（せいかつ）は', 'と'], 1, 'Thứ tự đúng: [日本の生活は] [とても] [★ 便利だ] [と] 思います (Tôi nghĩ cuộc sống ở Nhật rất tiện lợi).'),
      jlptQ('wb-03', 30, 'jlpt-grammar-passage', 'Khu B · 文法 問題3 文章の文法', 'Điền ô ( 30 ) trong đoạn văn: 「毎日（まいにち） （ 30 ） 練習（れんしゅう）する のが 大切（たいせつ）だ と 思（おも）います。」', ['休（やす）む', '休（やす）まないで', '休（やす）んで', '休（やす）んだ'], 1, 'Luyện tập mỗi ngày mà không nghỉ: V-ないで.', {
        passage: {
          title: 'Đoạn văn · Kinh nghiệm học tiếng Nhật',
          bodyJp: '日本（にほん）へ 来（き）た ばかりの とき、わたしは 日本語（にほんご）が わかりませんでした。でも 毎日（まいにち） （ 30 ） 練習（れんしゅう）する のが 大切（たいせつ）だ （ 31 ） 思（おも）います。',
          bodyVi: 'Hồi mới sang Nhật tôi không hiểu tiếng Nhật. Nhưng tôi nghĩ việc luyện tập mỗi ngày không nghỉ rất quan trọng.',
        },
      }),
      jlptQ('wb-03', 31, 'jlpt-grammar-passage', 'Khu B · 文法 問題3 文章の文法', 'Điền ô ( 31 ) trong đoạn văn ở trên:', ['を', 'が', 'と', 'に'], 2, 'Cụm nêu ý kiến cá nhân luôn dùng 〜と思います.'),
      jlptQ('wb-03', 32, 'jlpt-read-short', 'Khu B · 読解 問題4 内容理解（短文）', '美術館（びじゅつかん）の 中（なか）で 何（なに）を しては いけませんか。', ['靴（くつ）を 脱（ぬ）ぐ こと', '絵（え）を ゆっくり 見（み）る こと', '大（おお）きい 声（こえ）で 話（はな）したり 写真（しゃしん）を 撮（と）ったり する こと', '静（しず）かに 歩（ある）く こと'], 2, 'Biển báo ghi không nói lớn tiếng, không chụp ảnh bằng flash hay điện thoại, không chạm vào tranh.', {
        passage: {
          title: 'Bài đọc ngắn 1 · Biển báo tại Bảo tàng Mỹ thuật',
          bodyJp:
            '美術館（びじゅつかん）の 入口（いりぐち）の 大（おお）きい 看板（かんばん）には 「大（おお）きい 声（こえ）で 話（はな）すな。カメラや スマホで 写真（しゃしん）を 撮（と）らないで ください。また、絵（え）に 触（さわ）っては いけません」と 書（か）いて あります。みんなが 静（しず）かに 作品（さくひん）を 楽（たの）しむ ための 大切（たいせつ）な ルールです。入口（いりぐち）で 大きい 荷（に）物（もつ）を 預（あず）けて から 入（はい）って ください。',
          bodyVi:
            'Biển báo lớn trước cổng bảo tàng viết: "Không nói lớn tiếng. Xin đừng chụp ảnh bằng máy ảnh hay điện thoại. Ngoài ra không được chạm vào tranh." Đây là quy định quan trọng để mọi người yên tĩnh thưởng thức tác phẩm. Hãy gửi hành lý lớn ở cổng trước khi vào.',
        },
      }),
      jlptQ('wb-03', 33, 'jlpt-read-short', 'Khu B · 読解 問題4 内容理解（短文）', 'ミンさんは どうして 今週（こんしゅう）の アルバイトを 休（やす）みますか。', ['風邪（かぜ）を 引（ひ）いて 熱（ねつ）が ある から', '土曜日（どようび）に 国（くに）の 家族（かぞく）が 日本（にほん）へ 遊（あそ）びに 来（く）る から', '日本語（にほんご）の 試験（しけん）に 落（お）ちた から', '自転車（じてんしゃ）が 壊（こわ）れた から'], 1, 'Trong email gửi quản lý cửa hàng, Minh xin nghỉ thứ Bảy vì gia đình từ Việt Nam sang chơi.', {
        passage: {
          title: 'Bài đọc ngắn 2 · Tin nhắn xin nghỉ làm thêm',
          bodyJp:
            '店長（てんちょう）、お疲れ様（おつかれさま）です。ミンです。\n今週（こんしゅう）の 土曜日（どようび）、ベトナムから 両親（りょうしん）が 日本（にほん）へ 来（き）ます。空港（くうこう）まで 迎（むか）えに 行（い）って、一緒（いっしょ）に 浅草（あさくさ）を 案内（あんない）したいと 思（おも）います。ですから、土曜日（どようび）の 午後（ごご）の アルバイトを 休（やす）ませて いただけませんか。日曜日（にちようび）は 朝（あさ）から 働（はたら）けます。よろしく お願（ねが）いします。',
          bodyVi:
            'Chào anh quản lý, em là Minh. Thứ Bảy tuần này bố mẹ em từ Việt Nam sang Nhật. Em muốn ra sân bay đón và dẫn bố mẹ đi tham quan Asakusa, nên anh cho phép em xin nghỉ ca chiều thứ Bảy được không ạ? Chủ Nhật em có thể làm từ sáng ạ.',
        },
      }),
      jlptQ('wb-03', 34, 'jlpt-read-mid', 'Khu B · 読解 問題5 内容理解（中文）', '筆者（ひっしゃ）は 日本（にほん）へ 来（き）て から、生活（せいかつ）が どう 変（か）わりましたか。', ['朝（あさ） 8時（はちじ）に 起（お）きて、車（くるま）で 通学（つうがく）する ように なりました', '毎朝（まいあさ） 早（はや）く 起（お）きて、運動（うんどう）したり ニュースを 聞（き）いたり する ように なりました', '全然（ぜんぜん） 運動（うんどう）しなく なりました', 'テレビを 見（み）ながら 朝（あさ）ごはんを 毎日（まいにち） 2時間（にじかん） 食（た）べます'], 1, 'Hiện tại mỗi sáng 6h dậy chạy bộ công viên và nghe tin tức tiếng Nhật.', {
        passage: {
          title: 'Bài đọc trung bình · Sự thay đổi thói quen sau khi sang Nhật',
          bodyJp:
            'ベトナムに いた とき、わたしは 朝（あさ） 8時（はちじ）ごろ 起（お）きて、あまり 運動（うんどう）しませんでした。大学（だいがく）へも 毎日（まいにち） バイクで 通（かよ）って いましたから、歩（ある）く 時間（じかん）は ほとんど ありませんでした。\nでも 日本（にほん）へ 来（き）て から、生活（せいかつ）が 大（おお）きく 変（か）わりました。今（いま）は 毎朝（まいあさ） 6時（ろくじ）に 起（お）きて、近く（ちかく）の 公園（こうえん）を 30分（さんじゅっぷん） 走（はし）ったり、スマホで 日本語（にほんご）の ニュースを 聞（き）いたり して います。学校（がっこう）まで 駅（えき）から 歩（ある）いて 15分（じゅうごふん） かかりますが、最初（さいしょ）は 疲（つか）れました。今（いま）は 毎日（まいにち） よく 歩（ある）く ので、体（からだ）が 前（まえ）より 丈夫（じょうぶ）に なりました。\nこれからも 健康（けんこう）の ために、この よい 習慣（しゅうかん）を 続（つづ）けたい と 思（おも）います。',
          bodyVi:
            'Khi còn ở Việt Nam, tôi thường dậy khoảng 8 giờ sáng và ít vận động. Đến trường đại học cũng chạy xe máy mỗi ngày nên hầu như chẳng có thời gian đi bộ. Nhưng sau khi sang Nhật, cuộc sống thay đổi hẳn: hiện tại sáng nào tôi cũng dậy lúc 6 giờ, chạy bộ 30 phút ở công viên gần nhà và nghe tin tức tiếng Nhật. Từ ga đi bộ tới trường mất 15 phút, lúc đầu cũng mệt nhưng giờ đi bộ quen nên người khỏe hơn trước nhiều. Tôi muốn tiếp tục duy trì thói quen tốt này vì sức khỏe.',
        },
      }),
      jlptQ('wb-03', 35, 'jlpt-read-mid', 'Khu B · 読解 問題5 内容理解（中文）', '筆者（ひっしゃ）の 体（からだ）が 今（いま） 前（まえ）より 丈夫（じょうぶ）に なった 一番（いちばん）の 理由（りゆう）は 何（なん）ですか。', ['日本（にほん）で バイクを 買（か）った から', '毎日（まいにち） 走（はし）ったり 学校（がっこう）まで よく 歩（ある）いたり して いる から', '薬（くすり）を たくさん 飲（の）んで いる から', '朝（あさ） 遅（おそ）くまで 寝（ね）て いる から'], 1, 'Đoạn 2 giải thích rõ: do mỗi ngày chạy bộ và đi bộ nhiều từ ga tới trường nên cơ thể khỏe hơn trước.'),
      jlptQ('wb-03', 36, 'jlpt-read-info', 'Khu B · 読解 問題6 情報検索', 'Bạn muốn đi tour núi Phú Sĩ vào Chủ Nhật, cần giá dưới 8,000 yên và bao gồm bữa trưa. Chọn tour nào?', ['Tour A (Thứ Bảy)', 'Tour B (Chủ Nhật · 7,500 yên · Có bữa trưa)', 'Tour C (Chủ Nhật · 6,000 yên · Không bữa trưa)', 'Tour E (Chủ Nhật · 7,200 yên · Chỉ đi tàu, bữa trưa tự túc)'], 1, 'Tour B đi Chủ Nhật, giá 7,500 yên (< 8,000) và bao gồm bữa trưa Bento núi Phú Sĩ.', {
        passage: {
          title: 'Tờ rơi · Bus Tour cuối tuần Núi Phú Sĩ',
          bodyJp: '週末（しゅうまつ） 富士山（ふじさん） バスツアー ご案内（あんない）',
          bodyVi: 'Bảng thông tin các gói tour du lịch cuối tuần.',
          tableRows: [
            ['Tour A · Thứ 7 (08:00–18:00)', '7,000 yên · Có bữa trưa · Đón tại ga Shinjuku'],
            ['Tour B · Chủ Nhật (08:00–18:00)', '7,500 yên · Có bữa trưa Bento · Đón tại ga Tokyo'],
            ['Tour C · Chủ Nhật (09:00–17:30)', '6,000 yên · Không có bữa trưa'],
            ['Tour D · Thứ 6 (08:00–18:00)', '8,500 yên · Có bữa trưa · Tặng vé tắm suối nước nóng'],
            ['Tour E · Chủ Nhật (10:00–19:00)', '7,200 yên · Không bữa trưa · Ghé trung tâm mua sắm Outlet'],
            ['※ Lưu ý đặt vé', 'Trẻ em giảm 2,000 yên. Trời mưa vẫn khởi hành bình thường.'],
          ],
        },
      }),
      jlptQ('wb-03', 37, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', 'わたしの 家族（かぞく）は みんな 東京（とうきょう）（　　） 住（す）んで います。', ['を', 'で', 'に', 'へ'], 2, 'Động từ 住んでいます luôn đi với trợ từ chỉ địa điểm cư trú に.'),
      jlptQ('wb-03', 38, 'jlpt-listen-task', 'Khu B · 聴解 問題1 課題理解', '本（ほん）を 借（か）りる 前（まえ）に、何（なに）を しますか。', ['2週間（にしゅうかん） 待（ま）ちます', '学生証（がくせいしょう）を 見（み）せます', '名前（なまえ）を 書（か）きません', '電源（でんげん）を 切（き）ります'], 1, 'Trước khi mượn sách phải xuất trình thẻ sinh viên (学生証を見せます).', { trackCode: 'WB-03-L03' }),
      jlptQ('wb-03', 39, 'jlpt-listen-task', 'Khu B · 聴解 問題1 課題理解', '明日（あした） 教室（きょうしつ）へ 入（はい）る 前（まえ）に、何（なに）を しますか。', ['電話（でんわ）を します', 'スマホの 電源（でんげん）を 切（き）ります', '9時（くじ）まで 外（そと）で 待（ま）ちます', '本（ほん）を 閉（と）じます'], 1, 'Tắt nguồn điện thoại trước khi vào phòng thi (スマホの電源を切ります).', { trackCode: 'WB-03-L03' }),
      jlptQ('wb-03', 40, 'jlpt-listen-point', 'Khu B · 聴解 問題2 ポイント理解', '男（おとこ）の 人（ひと）は 今（いま）、何（なに）で 通（かよ）って いますか。', ['電車（でんしゃ）', 'バス', '自転車（じてんしゃ）', '歩（ある）いて'], 2, 'Hiện nay đi bằng xe đạp vì rẻ và rèn luyện sức khỏe.', { trackCode: 'WB-03-L04' }),
      jlptQ('wb-03', 41, 'jlpt-listen-point', 'Khu B · 聴解 問題2 ポイント理解', 'ミンさんは 何（なに）が できますか。', ['料理（りょうり）', '歌（うた）を とても 上手（じょうず）に 歌（うた）う こと', 'スキー', 'ピアノ'], 0, 'Minh nấu ăn được, còn hát không giỏi lắm.', { trackCode: 'WB-03-L04' }),
      jlptQ('wb-03', 42, 'jlpt-listen-summary', 'Khu B · 聴解 問題3 概要理解', 'Nghe dự báo thời tiết và chọn đáp án đúng.', ['一日中（いちにちじゅう） 雨（あめ）が 降（ふ）る でしょう', '晴（は）れて 暖（あたた）かく なり、夜（よる）まで 雨（あめ）は 降（ふ）りません', '午後（ごご）から 雪（ゆき）が 降（ふ）ります', 'とても 寒（さむ）く なります'], 1, 'Sáng nắng ấm, chiều gió hơi mạnh nhưng tối không mưa.', { trackCode: 'WB-03-L05', hidePromptOnPdf: true }),
      jlptQ('wb-03', 43, 'jlpt-listen-summary', 'Khu B · 聴解 問題3 概要理解', 'Nghe trải nghiệm của Minh và chọn đáp án đúng.', ['まだ 全然（ぜんぜん） 読（よ）めません', '毎日（まいにち） 練習（れんしゅう）して、だんだん 読（よ）める ように なりました', '漢字（かんじ）の 練習（れんしゅう）を やめました', '前（まえ）から ずっと 上手（じょうず）でした'], 1, 'Luyện mỗi ngày nên dần dần đọc được Kanji.', { trackCode: 'WB-03-L05', hidePromptOnPdf: true }),
      jlptQ('wb-03', 44, 'jlpt-listen-utterance', 'Khu B · 聴解 問題4 発話表現', 'Tình huống: Thấy có người định hút thuốc trong khu vực cấm hút thuốc ở ga. [➔ Nhân viên]', ['1. ここで タバコを 吸（す）わないで ください。', '2. タバコを 吸（す）っても いいですか。', '3. タバコを 買（か）いましょう。'], 0, 'Nhắc người khác đừng làm gì: V-ないでください.', { trackCode: 'WB-03-L06', hideOptionsOnPdf: true, subPrompt: 'Khu vực cấm hút thuốc · ➔ Nhân viên nhắc nhở' }),
      jlptQ('wb-03', 45, 'jlpt-listen-utterance', 'Khu B · 聴解 問題4 発話表現', 'Tình huống: Bạn nêu suy nghĩ cá nhân rằng bài thi hôm nay khó. [➔ Bạn]', ['1. 試験（しけん）は 難（むずか）しい と 思（おも）います。', '2. 来週（らいしゅう） 試験（しけん）が あります。', '3. 試験（しけん）を 忘（わす）れました。'], 0, 'Nêu quan điểm: ［普通形］＋ と思います.', { trackCode: 'WB-03-L06', hideOptionsOnPdf: true, subPrompt: 'Sau giờ thi · ➔ Bạn bày tỏ suy nghĩ về đề thi' }),
      jlptQ('wb-03', 46, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', '趣味（しゅみ）は 何（なん）ですか。', ['1. 自転車（じてんしゃ）です。', '2. 音楽（おんがく）を 聞（き）く ことです。', '3. 聞（き）いて います。'], 1, '趣味は V-ることです.', { trackCode: 'WB-03-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
      jlptQ('wb-03', 47, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', 'パスポートを 持（も）って 行（い）かなければ なりませんか。', ['1. はい、忘（わす）れないで ください。', '2. いいえ、持（も）って きました。', '3. はい、知（し）りません。'], 0, 'Xác nhận mang theo và nhắc đừng quên.', { trackCode: 'WB-03-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
      jlptQ('wb-03', 48, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', 'あの 黒（くろ）い 服（ふく）を 着（き）て いる 人（ひと）は 誰（だれ）ですか。', ['1. 山田（やまだ）さんです。', '2. 黒（くろ）い 服（ふく）です。', '3. 着（き）て います。'], 0, 'Hỏi danh tính người → trả lời tên người.', { trackCode: 'WB-03-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
      jlptQ('wb-03', 49, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', '日本（にほん）の 電車（でんしゃ）に ついて どう 思（おも）いますか。', ['1. 便利（べんり）だ と 思（おも）います。', '2. 電車（でんしゃ）で 来（き）ます。', '3. 乗（の）った ことが あります。'], 0, 'Trả lời ý kiến dùng な-Adj + だ + と思います.', { trackCode: 'WB-03-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
      jlptQ('wb-03', 50, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', '明日（あした）、試験（しけん）が ある ことを 知（し）って いますか。', ['1. はい、知（し）って います。', '2. はい、知（し）りません。', '3. いいえ、知（し）って います。'], 0, 'Chú ý: Phủ định phải là いいえ、知りません (không nói いいえ、知っています).', { trackCode: 'WB-03-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
    ],
  },
]
