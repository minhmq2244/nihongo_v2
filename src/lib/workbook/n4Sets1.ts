import type { WorkbookSet } from './types'
import { clozeQ, conjQ, dictQ, jlptQ, readPracQ, transQ } from './helpers'

export const N4_SETS_1: WorkbookSet[] = [
  // =====================================================================
  // WB-CD01 · N4 CHỦ ĐỀ 1: TRƯỜNG HỌC & KÍNH NGỮ (46 câu)
  // =====================================================================
  {
    id: 'wb-cd01',
    group: 'n4-topic',
    level: 'N4',
    badge: 'N4 Chủ đề 1 · Ưu tiên',
    title: 'N4 Chủ đề 1 · Trường học, Thầy cô & Kính ngữ',
    subtitle: '尊敬語・謙譲語, 使役形-ていただけませんか, 〜ので, 〜んです, 〜かどうか, 〜と言っていました',
    unitRefs: ['cd01'],
    estimatedMinutes: 50,
    tracks: [
      {
        code: 'WB-CD01-L01',
        title: 'Gặp thầy tại phòng nghiên cứu xin phép & hỏi bài (Cloze)',
        kind: 'cloze',
        questionNumbers: [1, 2, 3, 4, 5],
        introVi: 'Nghe hội thoại lịch sự giữa sinh viên và giáo sư, điền 5 cụm kính ngữ/ngữ pháp còn thiếu.',
        clozeLines: [
          { role: 'B', name: 'ミン', jpWithBlanks: '先生（せんせい）、お忙（いそが）しいところ すみません。今（いま）、少（すこ）し お時間（じかん） ［ 1 ］。', vi: 'Thưa thầy, xin lỗi lúc thầy bận. Bây giờ thầy có chút thời gian không ạ?' },
          { role: 'A', name: '先生', jpWithBlanks: 'ええ、いいですよ。どう しましたか。', vi: 'Ừ, được chứ. Có chuyện gì thế?' },
          { role: 'B', name: 'ミン', jpWithBlanks: '明日（あした） ビザの 手続き（てつづき）が ある ［ 2 ］、1限（いちげん）目（め）を 休（やす）ませて ［ 3 ］。', vi: 'Vì ngày mai em có thủ tục visa nên xin phép thầy cho em nghỉ tiết 1 được không ạ?' },
          { role: 'A', name: '先生', jpWithBlanks: 'わかりました。木曜日（もくようび）の 朝（あさ）、職員室（しょくいんしつ）へ プリントを 取（と）りに ［ 4 ］。', vi: 'Thầy hiểu rồi. Sáng thứ Năm hãy tới phòng giáo viên lấy tài liệu nhé.' },
          { role: 'B', name: 'ミン', jpWithBlanks: 'はい、9時（くじ）ごろ ［ 5 ］。ありがとう ございます。', vi: 'Vâng ạ, tầm 9 giờ em xin phép ghé qua ạ. Em cảm ơn thầy.' },
        ],
        lines: [
          { role: 'B', name: 'ミン', jp: '先生（せんせい）、お忙（いそが）しいところ すみません。今（いま）、少（すこ）し お時間（じかん） よろしいでしょうか。', vi: 'Thưa thầy, xin lỗi lúc thầy bận. Bây giờ thầy có chút thời gian không ạ?' },
          { role: 'A', name: '先生', jp: 'ええ、いいですよ。どう しましたか。', vi: 'Ừ, được chứ. Có chuyện gì thế?' },
          { role: 'B', name: 'ミン', jp: '明日（あした） ビザの 手続き（てつづき）が ある ので、1限（いちげん）目（め）を 休（やす）ませて いただけませんか。', vi: 'Vì ngày mai em có thủ tục visa nên xin phép thầy cho em nghỉ tiết 1 được không ạ?' },
          { role: 'A', name: '先生', jp: 'わかりました。木曜日（もくようび）の 朝（あさ）、職員室（しょくいんしつ）へ プリントを 取（と）りに 来（き）て ください。', vi: 'Thầy hiểu rồi. Sáng thứ Năm hãy tới phòng giáo viên lấy tài liệu nhé.' },
          { role: 'B', name: 'ミン', jp: 'はい、9時（くじ）ごろ 伺（うかが）います。ありがとう ございます。', vi: 'Vâng ạ, tầm 9 giờ em xin phép ghé qua ạ. Em cảm ơn thầy.' },
        ],
      },
      {
        code: 'WB-CD01-L02',
        title: 'Nghe chép chính tả 5 câu kính ngữ & giao tiếp lớp học',
        kind: 'dictation',
        questionNumbers: [6, 7, 8, 9, 10],
        introVi: 'Nghe và chép nguyên văn 5 câu giao tiếp chuẩn trường học Nhật Bản.',
        lines: [
          { role: 'B', name: 'Câu 1', jp: '田中（たなか）先生（せんせい）は 今（いま）、教室（きょうしつ）へ いらっしゃいました。', vi: 'Thầy Tanaka bây giờ đã sang lớp học rồi ạ.' },
          { role: 'A', name: 'Câu 2', jp: '来週（らいしゅう）の テストが どこまでか 教（おし）えて いただけませんか。', vi: 'Thầy cho em hỏi phạm vi bài thi tuần sau tới đâu được không ạ?' },
          { role: 'B', name: 'Câu 3', jp: '熱（ねつ）が ある ので、今日（きょう）は 早退（そうたい）させて ください。', vi: 'Vì em bị sốt nên cho phép em về sớm hôm nay ạ.' },
          { role: 'A', name: 'Câu 4', jp: 'メールで レポートを 提出（ていしゅつ）する ように と 先生（せんせい）が おっしゃいました。', vi: 'Thầy giáo đã dặn hãy nộp báo cáo qua email ạ.' },
          { role: 'B', name: 'Câu 5', jp: '明日（あした） 奨学金（しょうがくきん）の 書類（しょるい）を 事務室（じむしつ）へ 持（も）って 参（まい）ります。', vi: 'Ngày mai em sẽ mang hồ sơ học bổng tới văn phòng ạ.' },
        ],
      },
      {
        code: 'WB-CD01-L03',
        title: 'JLPT 問題1 課題理解 · Nộp bài tập & Lịch họp',
        kind: 'jlpt-task',
        questionNumbers: [37, 38],
        introVi: 'Nghe thầy giáo hướng dẫn nộp bài và đổi phòng học.',
        lines: [
          { role: 'A', name: '先生', jp: '今週（こんしゅう）の 作文（さくぶん）は 金曜日（きんようび）の 午後（ごご）5時（ごじ）までに 出（だ）して ください。紙（かみ）ではなく、メールに 名前（なまえ）を 書（か）いて 送（おく）る ように して ください。', vi: 'Bài văn tuần này hãy nộp trước 5 giờ chiều thứ Sáu. Không nộp bản giấy mà hãy ghi tên gửi qua email nhé.' },
          { role: 'B', name: '学生', jp: 'はい、わかりました。', vi: 'Vâng em rõ rồi ạ.' },
          { role: 'A', name: '職員', jp: '2年（にねん）A組（くみ）の 皆（みな）さん、今日（きょう）の 漢字（かんじ）の 授業（じゅぎょう）は 302教室（きょうしつ）ではなく、2階（にかい）の 図書館（としょかん）の 横（よこ）の 会議室（かいぎしつ）で 行（おこな）います。', vi: 'Các bạn lớp 2A chú ý, tiết Kanji hôm nay không học ở phòng 302 mà học ở phòng họp cạnh thư viện tầng 2.' },
        ],
      },
      {
        code: 'WB-CD01-L04',
        title: 'JLPT 問題2 ポイント理解 · Lý do vắng & Kết quả thi',
        kind: 'jlpt-point',
        questionNumbers: [39, 40],
        introVi: 'Nghe để nắm đúng lý do và điều kiện được nêu.',
        lines: [
          { role: 'B', name: 'ミン', jp: 'もしもし、ミンです。今朝（けさ）、電車（でんしゃ）が 事故（じこ）で 止（と）まった ので、15分（じゅうごふん）ほど 遅刻（ちこく）しそうなんです。遅延（ちえん）証明書（しょうめいしょ）は 駅（えき）で もらいました。', vi: 'Alo em Minh đây ạ. Sáng nay tàu dừng vì tai nạn nên chắc em trễ khoảng 15 phút ạ. Em đã lấy giấy xác nhận trễ tàu ở ga rồi ạ.' },
          { role: 'A', name: '先生', jp: 'わかりました。気（き）をつけて 来（き）て ください。', vi: 'Thầy hiểu rồi. Em đi cẩn thận tới lớp nhé.' },
          { role: 'A', name: '女', jp: '先輩（せんぱい）、奨学金（しょうがくきん）の 面接（めんせつ）、どう でしたか。', vi: 'Anh ơi, buổi phỏng vấn học bổng thế nào ạ?' },
          { role: 'B', name: '男', jp: '出席率（しゅっせきりつ）が 95パーセント 以上（いじょう） あった おかげで、無事（ぶじ）に 合格（ごうかく） できたよ。', vi: 'Nhờ tỷ lệ chuyên cần trên 95% nên anh đỗ suôn sẻ rồi.' },
        ],
      },
      {
        code: 'WB-CD01-L05',
        title: 'JLPT 問題3 概要理解 · Thông báo cuối giờ & Khảo sát',
        kind: 'jlpt-summary',
        questionNumbers: [41, 42],
        introVi: 'Nghe toàn đoạn thông báo của giáo viên và nắm ý chính.',
        lines: [
          { role: 'A', name: '先生', jp: '来週（らいしゅう）の 火曜日（かようび）に 漢字（かんじ）テストが あります。範囲（はんい）は 12ページから 40ページまでです。当日（とうじつ）は 辞書（じしょ）や スマホを 使（つか）っては いけません。', vi: 'Thứ Ba tuần sau có kiểm tra Kanji. Phạm vi trang 12 đến 40. Hôm thi không được dùng từ điển hay điện thoại.' },
          { role: 'B', name: '先生', jp: '単位（たんい）を 取（と）る ためには、出席率（しゅっせきりつ）が 80パーセント 以上（いじょう） 必要（ひつよう）です。病気（びょうき）で 休（やす）む ときも、朝（あさ） 必（かなら）ず 連絡（れんらく）して ください。', vi: 'Để lấy được tín chỉ cần chuyên cần từ 80% trở lên. Khi ốm nghỉ buổi sáng cũng nhất định phải báo.' },
        ],
        questionJp: '41番：先生（せんせい）は 何（なに）に ついて 注意（ちゅうい）して いますか。／ 42番：一番（いちばん） 大事（だいじ）な ことは 何（なん）ですか。',
        questionVi: 'Câu 41: Thầy nhắc nhở về việc gì? / Câu 42: Điều quan trọng nhất để lấy tín chỉ là gì?',
      },
      {
        code: 'WB-CD01-L06',
        title: 'JLPT 問題4 発話表現 · Kính ngữ với Thầy cô',
        kind: 'jlpt-utterance',
        questionNumbers: [43, 44],
        introVi: 'Nghe 3 lựa chọn (1, 2, 3) cho mỗi tình huống giao tiếp với thầy cô.',
        lines: [
          { role: 'A', name: 'Câu 43', jp: '1: 先生（せんせい）、お忙（いそが）しいところ すみませんが、この 問題（もんだい）を 教（おし）えて いただけませんか。 2: 先生（せんせい）、教（おし）えて あげましょうか。 3: 教（おし）えて くれない？', vi: '1: Thưa thầy xin lỗi lúc thầy bận, thầy chỉ giúp em câu này được không ạ? / 2: Em dạy thầy nhé? / 3: Chỉ tớ với?' },
          { role: 'B', name: 'Câu 44', jp: '1: 佐藤（さとう）先生（せんせい）、ご指導（しどう） ありがとう ございました。失礼（しつれい）いたします。 2: また あした バイバイ。 3: よく わかりませんでした、さようなら。', vi: '1: Cô Sato, cảm ơn cô đã chỉ bảo ạ. Em xin phép về ạ. / 2: Mai gặp nhé bye bye. / 3: Không hiểu gì hết, tạm biệt.' },
        ],
      },
      {
        code: 'WB-CD01-L07',
        title: 'JLPT 問題5 即時応答 · Phản xạ kính ngữ trường học',
        kind: 'jlpt-response',
        questionNumbers: [45, 46],
        introVi: 'Nghe câu nói của thầy giáo và chọn câu đáp tự nhiên nhất.',
        lines: [
          { role: 'A', name: 'Câu 45', jp: 'ミンさん、明日（あした）の 発表会（はっぴょうかい）の 準備（じゅんび）は もう できまし たか。… 1: はい、先（さき）ほど 終（お）わりました。 2: いいえ、発表（はっぴょう）しませんでした。 3: はい、いらっしゃいました。', vi: 'Minh đã chuẩn bị xong cho buổi thuyết trình mai chưa? (1. Vâng vừa mới xong ạ / 2. Không đã không thuyết trình / 3. Vâng thầy đã đến)' },
          { role: 'B', name: 'Câu 46', jp: '田中（たなか）先生（せんせい）は 研究室（けんきゅうしつ）に いらっしゃいますか。… 1: いいえ、ただいま 授業（じゅぎょう）へ 参（まい）りました。 2: いいえ、さきほど 教室（きょうしつ）へ いらっしゃいました。 3: はい、私（わたし）が いらっしゃいます。', vi: 'Thầy Tanaka có ở phòng nghiên cứu không? (1. Dùng khiêm nhường ngữ cho thầy là sai / 2. Không, thầy vừa sang lớp rồi ạ / 3. Dùng tôn kính cho mình là sai)' },
        ],
      },
    ],
    questions: [
      clozeQ('wb-cd01', 1, 'WB-CD01-L01', '1', 'よろしいでしょうか', 'Hỏi xem đối phương có tiện không một cách trang trọng: よろしいでしょうか.'),
      clozeQ('wb-cd01', 2, 'WB-CD01-L01', '2', 'ので', '［普通形］＋ ので: nêu lý do lịch sự.'),
      clozeQ('wb-cd01', 3, 'WB-CD01-L01', '3', 'いただけませんか', '使役形 (休ませる) + ていただけませんか: xin phép được nghỉ.'),
      clozeQ('wb-cd01', 4, 'WB-CD01-L01', '4', '来（き）て ください', 'V-て ください: lời dặn của thầy.', ['きてください']),
      clozeQ('wb-cd01', 5, 'WB-CD01-L01', '5', '伺（うかが）います', 'Khiêm nhường ngữ của 行く/来る là 伺います hoặc 参ります.', ['うかがいます', '参（まい）ります']),
      dictQ('wb-cd01', 6, 'WB-CD01-L02', '1', '田中（たなか）先生（せんせい）は 今（いま）、教室（きょうしつ）へ いらっしゃいました。', 'Tôn kính ngữ của 行く/来る/いる là いらっしゃる.'),
      dictQ('wb-cd01', 7, 'WB-CD01-L02', '2', '来週（らいしゅう）の テストが どこまでか 教（おし）えて いただけませんか。', 'Câu hỏi lồng với từ để hỏi: ［〜か］教えていただけませんか.'),
      dictQ('wb-cd01', 8, 'WB-CD01-L02', '3', '熱（ねつ）が ある ので、今日（きょう）は 早退（そうたい）させて ください。', 'Xin phép về sớm: 早退させてください.'),
      dictQ('wb-cd01', 9, 'WB-CD01-L02', '4', 'メールで レポートを 提出（ていしゅつ）する ように と 先生（せんせい）が おっしゃいました。', 'Truyền đạt mệnh lệnh gián tiếp: V-るように と おっしゃいました.'),
      dictQ('wb-cd01', 10, 'WB-CD01-L02', '5', '明日（あした） 奨学金（しょうがくきん）の 書類（しょるい）を 事務室（じむしつ）へ 持（も）って 参（まい）ります。', 'Khiêm nhường ngữ mang đến: 持って参ります.'),
      conjQ('wb-cd01', 11, '行（い）きます / 来（き）ます / います', 'Viết Tôn kính ngữ (尊敬語) & Khiêm nhường ngữ (謙譲語)', '尊敬: いらっしゃる ／ 謙譲: 参（まい）る・伺（うかが）う・おる', 'Cặp kính ngữ đặc biệt bắt buộc thuộc ở N4.'),
      conjQ('wb-cd01', 12, '言（い）います / 見（み）ます', 'Viết Tôn kính ngữ (尊敬語) & Khiêm nhường ngữ (謙譲語)', '言います→おっしゃる・申す ／ 見ます→ご覧になる・拝見する', 'Thầy nói = おっしゃいます; em xin xem = 拝見します.'),
      conjQ('wb-cd01', 13, '休（やす）みます / 帰（かえ）ります', 'Chia sang Thể sai khiến xin phép (〜させていただけませんか)', '休（やす）ませて いただけませんか ／ 帰（かえ）らせて いただけませんか', 'Nhóm I đuôi む→ま+せる, る→ら+せる.'),
      conjQ('wb-cd01', 14, '静（しず）か(な) / 休み（N）', 'Kết hợp đúng với 「〜ので」', '静か な ので ／ 休み な ので', 'Lưu ý: trước ので nếu là な-Adj hoặc Danh từ phải giữ な.'),
      transQ('wb-cd01', 15, 'Thưa thầy, vì hôm nay em có việc ở tòa thị chính nên cho em xin nghỉ tiết 2 được không ạ?', '先生（せんせい）、今日（きょう）は 市役所（しやくしょ）の 用事（ようじ）が ある ので、2限（にげん）目（め）を 休（やす）ませて いただけませんか。', 'Kết hợp 〜ので và 使役形-ていただけませんか.'),
      transQ('wb-cd01', 16, 'Em không biết bài kiểm tra ngày mai có khó hay không.', '明日（あした）の 試験（しけん）が 難（むずか）しいか どうか わかりません。', 'Câu hỏi nghi vấn Có/Không lồng: 〜か どうか.'),
      transQ('wb-cd01', 17, 'Thầy Yamada bảo rằng thứ Sáu nhất định đừng quên viết tên vào báo cáo.', '山田（やまだ）先生（せんせい）は 金曜日（きんようび）の レポートに 名前（なまえ）を 書（か）き忘（わす）れない ように と おっしゃいました。', 'Truyền đạt nhắc nhở không làm: V-ないように 言いました / おっしゃいました.'),
      transQ('wb-cd01', 18, 'Xin lỗi lúc thầy đang bận, thầy kiểm tra giúp em bài phát biểu này được không ạ?', 'お忙（いそが）しいところ すみません。この スピーチを 見（み）て いただけませんか。', 'Câu mở đầu nhờ thầy cô chuẩn mực.'),
      readPracQ(
        'wb-cd01',
        19,
        'Nếu sinh viên bị ốm và muốn nghỉ tiết học buổi sáng thứ Hai thì cần liên lạc bằng cách nào và chậm nhất mấy giờ?',
        '午前（ごぜん）9時（くじ）までに 学校（がっこう）の 事務所（じむしょ）へ 電話（でんわ）または メールで 連絡（れんらく）する',
        'Trong quy định trường học ghi rõ: nếu nghỉ đột xuất phải gọi hoặc nhắn qua hệ thống trường trước 9:00 sáng.',
        {
          title: 'Thông báo thực tế · Quy định xin nghỉ phép & nộp bài tập tại Trường Nhật ngữ',
          bodyJp:
            '学生（がくせい）のみなさんへ\n新（あたら）しい 学期（がっき）が 始（はじ）まりました。出席率（しゅっせきりつ）を 保（たも）つ ため、次（つぎ）の ルールを 確認（かくにん）して ください。\n1. 病気（びょうき）や 電車（でんしゃ）の 遅延（ちえん）で 授業（じゅぎょう）に 遅刻（ちこく）したり 欠席（けっせき）したり する とき、午前（ごぜん） 9時（くじ）までに 学校（がっこう）の 事務所（じむしょ）へ 電話（でんわ）または メールで 連絡（れんらく）して ください。\n2. 電車（でんしゃ）が 遅（おく）れた 場合（ばあい）は、駅（えき）で 遅延（ちえん）証明書（しょうめいしょ）を もらって、事務室（じむしつ）へ 提出（ていしゅつ）すれば 遅刻（ちこく）に なりません。\n3. 病気（びょうき）で 3日（みっか） 以上（いじょう） 休（やす）む とき、病院（びょういん）の 領収書（りょうしゅうしょ）を 見（み）せて ください。',
          bodyVi:
            'Gửi các bạn sinh viên: Học kỳ mới đã bắt đầu. Để đảm bảo tỷ lệ chuyên cần, hãy xác nhận các quy định sau: (1) Khi đến muộn hoặc nghỉ học do ốm hay trễ tàu, hãy gọi điện hoặc gửi email báo cho văn phòng trường trước 9 giờ sáng. (2) Nếu tàu bị trễ, xin giấy xác nhận trễ tàu ở ga và nộp cho văn phòng thì sẽ không bị tính đi muộn. (3) Khi nghỉ ốm từ 3 ngày trở lên, vui lòng xuất trình hóa đơn bệnh viện.',
        },
        ['9時までに 電話か メールで 連絡する'],
      ),
      readPracQ(
        'wb-cd01',
        20,
        'Khi đi học muộn vì tàu điện dừng đột xuất, sinh viên cần nộp giấy gì để KHÔNG bị tính là đi muộn?',
        '駅（えき）で もらった 遅延（ちえん）証明書（しょうめいしょ）',
        'Mục 2 ghi rõ: xin 遅延証明書 (giấy xác nhận trễ tàu) tại nhà ga rồi nộp cho văn phòng trường.',
        {
          title: 'Thông báo thực tế · Quy định xin nghỉ phép & nộp bài tập tại Trường Nhật ngữ',
          bodyJp:
            '学生（がくせい）のみなさんへ\n新（あたら）しい 学期（がっき）が 始（はじ）まりました。出席率（しゅっせきりつ）を 保（たも）つ ため、次（つぎ）の ルールを 確認（かくにん）して ください。\n1. 病気（びょうき）や 電車（でんしゃ）の 遅延（ちえん）で 授業（じゅぎょう）に 遅刻（ちこく）したり 欠席（けっせき）したり する とき、午前（ごぜん） 9時（くじ）までに 学校（がっこう）の 事務所（じむしょ）へ 電話（でんわ）または メールで 連絡（れんらく）して ください。\n2. 電車（でんしゃ）が 遅（おく）れた 場合（ばあい）は、駅（えき）で 遅延（ちえん）証明書（しょうめいしょ）を もらって、事務室（じむしつ）へ 提出（ていしゅつ）すれば 遅刻（ちこく）に なりません。\n3. 病気（びょうき）で 3日（みっか） 以上（いじょう） 休（やす）む とき、病院（びょういん）の 領収書（りょうしゅうしょ）を 見（み）せて ください。',
          bodyVi:
            'Gửi các bạn sinh viên: Học kỳ mới đã bắt đầu. Để đảm bảo tỷ lệ chuyên cần, hãy xác nhận các quy định sau: (1) Khi đến muộn hoặc nghỉ học do ốm hay trễ tàu, hãy gọi điện hoặc gửi email báo cho văn phòng trường trước 9 giờ sáng. (2) Nếu tàu bị trễ, xin giấy xác nhận trễ tàu ở ga và nộp cho văn phòng thì sẽ không bị tính đi muộn. (3) Khi nghỉ ốm từ 3 ngày trở lên, vui lòng xuất trình hóa đơn bệnh viện.',
        },
        ['遅延証明書'],
      ),
      // Khu B · 16 Mondai JLPT (21..46)
      jlptQ('wb-cd01', 21, 'jlpt-kanji-read', 'Khu B · 文字・語彙 問題1 漢字読み', '来週（らいしゅう）の 金曜日（きんようび）までに レポートを <u>提出</u>して ください。', ['ていしゅつ', 'でいしゅつ', 'ていじゅつ', 'だいしゅつ'], 0, '提出 đọc là ていしゅつ (nộp bài/tài liệu).'),
      jlptQ('wb-cd01', 22, 'jlpt-kanji-write', 'Khu B · 文字・語彙 問題2 表記', '風邪（かぜ）で <u>けっせき</u>の 連絡（れんらく）を しました。', ['欠席', '決席', '欠昔', '結席'], 0, 'けっせき = 欠席 (vắng mặt).'),
      jlptQ('wb-cd01', 23, 'jlpt-vocab-context', 'Khu B · 文字・語彙 問題3 文脈規定', '大切（たいせつ）な お知らせは 廊下（ろうか）の （　　）に 貼（は）って あります。', ['けいじばん', 'たいいくかん', 'じしょ', 'しめきり'], 0, '掲示板（けいじばん）= bảng thông báo.'),
      jlptQ('wb-cd01', 24, 'jlpt-synonym', 'Khu B · 文字・語彙 問題4 言い換え類義', '<u>さきほど</u> 先生（せんせい）が 教室（きょうしつ）へ いらっしゃいました。', ['もうすぐ', 'すこし まえに', 'らいしゅう', 'ときどき'], 1, 'さきほど (khi nãy, lúc nãy) gần nghĩa với すこし まえに (cách đây một chút).'),
      jlptQ('wb-cd01', 25, 'jlpt-usage', 'Khu B · 文字・語彙 問題5 用法', 'Chọn câu dùng ĐÚNG từ 「予習（よしゅう）」:', [
        '授業（じゅぎょう）の 前（まえ）に 新（あたら）しい 単語（たんご）を 予習（よしゅう）して おきました。',
        '昨日（きのう）の テストを 予習（よしゅう）しました。',
        '予習（よしゅう）の 値段（ねだん）は 500円（えん）です。',
        '電車（でんしゃ）で 学校（がっこう）へ 予習（よしゅう）します。',
      ], 0, '予習 là chuẩn bị bài trước giờ học (khác với 復習 là ôn lại sau bài).'),
      jlptQ('wb-cd01', 26, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', '社長（しゃちょう）、明日（あした）の 会議（かいぎ）の 資料（しりょう）を （　　）か。', ['拝見（はいけん）しました', 'ご覧（らん）に なりました', 'お目（め）に かかりました', '伺（うかが）いました'], 1, 'Hỏi hành động xem của sếp (người trên) dùng tôn kính ngữ ご覧になりましたか.'),
      jlptQ('wb-cd01', 27, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', '先生（せんせい）、私（わたし）の 作文（さくぶん）を 直（なお）して （　　）ませんか。', ['くださり', 'いただき', 'いただけ', 'さしあげ'], 2, 'Nhờ vả lịch sự: V-て いただけませんか.'),
      jlptQ('wb-cd01', 28, 'jlpt-grammar-star', 'Khu B · 文法 問題2 文の文法2 (★)', '明日（あした） ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ 知（し）って いますか。', ['が', 'ある', 'テスト', 'か どうか'], 1, 'Thứ tự: [テスト] [が] [★ ある] [かどうか] 知っていますか.'),
      jlptQ('wb-cd01', 29, 'jlpt-grammar-star', 'Khu B · 文法 問題2 文の文法2 (★)', '駅（えき）で ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ 休（やす）みました。', ['ので', '事故（じこ）が', '学校（がっこう）を', 'あった'], 0, 'Thứ tự: [事故が] [あった] [★ ので] [学校を] 休みました.'),
      jlptQ('wb-cd01', 30, 'jlpt-grammar-passage', 'Khu B · 文法 問題3 文章の文法', 'Điền ô ( 30 ) trong đoạn email:', ['まいる', 'うかがう', 'いらっしゃる', 'おる'], 1, 'Xin phép đến phòng thầy dùng khiêm nhường ngữ うかがう (lên thăm/hỏi).', {
        passage: {
          title: 'Email · Hẹn gặp thầy giáo',
          bodyJp: '山田（やまだ）先生（せんせい）、2年（にねん）の ミンと （ 31 ）。来週（らいしゅう）の テストに ついて 相談（そうだん）したい ことが ある ので、今日（きょう）の 午後（ごご） 研究室（けんきゅうしつ）へ （ 30 ） つもりです。よろしく お願（ねが）いいたします。',
          bodyVi: 'Thưa thầy Yamada, em tên là Minh năm 2. Em có chuyện muốn trao đổi về bài thi tuần sau nên chiều nay em định ghé phòng nghiên cứu của thầy ạ.',
        },
      }),
      jlptQ('wb-cd01', 31, 'jlpt-grammar-passage', 'Khu B · 文法 問題3 文章の文法', 'Điền ô ( 31 ) trong đoạn email ở trên:', ['おっしゃいます', '申（もう）します', '言（い）います', '話（はな）します'], 1, 'Xưng tên mình trang trọng: 〜と 申（もう）します.'),
      jlptQ('wb-cd01', 32, 'jlpt-read-short', 'Khu B · 読解 問題4 内容理解（短文）', '学生（がくせい）が 奨学金（しょうがくきん）を もらう ために 必要（ひつよう）な ことは 何（なん）ですか。', ['アルバイトを やめる こと', '出席率（しゅっせきりつ）が 90%以上（いじょう）で、締（し）め切（き）りまでに 書類（しょるい）を 出（だ）す こと', '先生（せんせい）に お土産（みやげ）を 買（か）う こと', 'テストで 100点（てん）を 取（と）る こと'], 1, 'Thông báo ghi rõ cần chuyên cần từ 90% trở lên và nộp đủ hồ sơ trước hạn.', {
        passage: {
          title: 'Bài đọc ngắn 1 · Thông báo đăng ký học bổng kỳ mới',
          bodyJp:
            '今年度（こんねんど）の 留学生（りゅうがくせい） 奨学金（しょうがくきん）に 申（もう）し込（こ）む 学生（がくせい）は、来週（らいしゅう）の 水曜日（すいようび） 午後（ごご） 5時（ごじ）までに 1階（いっかい）の 事務室（じむしつ）へ 申請書（しんせいしょ）と 在学（ざいがく）証明書（しょうめいしょ）を 提出（ていしゅつ）して ください。\nただし、前（まえ）の 学期（がっき）の 出席率（しゅっせきりつ）が 90パーセント 以上（いじょう） なければ なりません。遅刻（ちこく） 3回（さんかい）で 欠席（けっせき） 1回（いっかい）と 数（かぞ）えますので、気（き）を つけて ください。',
          bodyVi:
            'Sinh viên đăng ký học bổng du học sinh năm nay hãy nộp đơn đăng ký và giấy xác nhận đang theo học tới văn phòng tầng 1 trước 5 giờ chiều thứ Tư tuần sau. Tuy nhiên, tỷ lệ chuyên cần kỳ trước phải đạt từ 90% trở lên. Chú ý 3 lần đi muộn bị tính thành 1 buổi vắng.',
        },
      }),
      jlptQ('wb-cd01', 33, 'jlpt-read-short', 'Khu B · 読解 問題4 内容理解（短文）', '来週（らいしゅう）の 金曜日（きんようび）、学生（がくせい）は 授業（じゅぎょう）の 代（か）わりに 何（なに）を しますか。', ['201号室（ごうしつ）で 映画（えいが）を 見（み）ます', '教室（きょうしつ）が 変（か）わらないで、テストを 受（う）けます', '午前（ごぜん） 9時（くじ）から 日本（にほん）の 工場（こうじょう）へ 見学（けんがく）に 行（い）きます', '学校（がっこう）が 休（やす）みに なります'], 2, 'Thứ Sáu tuần sau lớp không học tại phòng 201 mà đi tham quan thực tế nhà máy Nhật Bản từ 9:00.', {
        passage: {
          title: 'Bài đọc ngắn 2 · Thông báo đổi lịch học ngoại khóa',
          bodyJp:
            '2年Bクラスのみなさんへ\n来週（らいしゅう）の 金曜日（きんようび）の 授業（じゅぎょう）は 201号室（ごうしつ）では 行（おこな）いません。午前（ごぜん） 9時（くじ）に 学校（がっこう）の 正門（せいもん）へ 集（あつ）まって、みんなと バスで 自動車（じどうしゃ）の 工場（こうじょう）へ 見学（けんがく）に 行（い）きます。\n昼（ひる）ごはんは 工場（こうじょう）の 食堂（しょくどう）で 用意（ようい）されますので、お弁当（べんとう）は いりません。ただ、メモ帳（ちょう）と ペンは 必（かなら）ず 持（も）って 来（き）て ください。',
          bodyVi:
            'Gửi các bạn lớp 2B: Tiết học thứ Sáu tuần sau sẽ không học ở phòng 201. 9 giờ sáng tập trung tại cổng chính trường để cùng đi xe buýt tới tham quan nhà máy ô tô. Bữa trưa sẽ được chuẩn bị tại căng-tin nhà máy nên không cần mang bento, nhưng nhất định mang sổ ghi chép và bút.',
        },
      }),
      jlptQ('wb-cd01', 34, 'jlpt-read-mid', 'Khu B · 読解 問題5 内容理解（中文）', 'ミンさんは どうして 昨日（きのう）の 午後（ごご） 山田（やまだ）先生（せんせい）に 会（あ）えませんでしたか。', ['ミンさんが 風邪（かぜ）で 休（やす）んだ から', '山田（やまだ）先生（せんせい）が 会議（かいぎ）へ 行（い）かれた から', '研究室（けんきゅうしつ）の 場所（ばしょ）を 間違（まちが）えた から', '電車（でんしゃ）が 止（と）まった から'], 1, 'Nhân viên văn phòng cho biết thầy vừa đi dự họp bên tòa nhà chính nên chưa gặp được.', {
        passage: {
          title: 'Bài đọc trung bình · Lời nhắn ở phòng giáo viên & Chuẩn bị phỏng vấn',
          bodyJp:
            '来月（らいげつ） 大学（だいがく）の 入学（にゅうがく）試験（しけん）と 面接（めんせつ）が ある ので、志望（しぼう）理由書（りゆうしょ）を 見（み）て いただきたかった のです。昨日（きのう）の 午後（ごご） 3時（さんじ）ごろ、山田（やまだ）先生（せんせい）の 研究室（けんきゅうしつ）へ 伺（うかが）いました。\nしかし、ドアが 閉（し）まって いました。隣（となり）の 事務室（じむしつ）の 方（かた）に 聞（き）いたら、「山田（やまだ）先生（せんせい）は さきほど 本館（ほんかん）の 会議（かいぎ）へ いらっしゃいました。夕方（ゆうがた） 5時（ごじ）まで 戻（もど）られませんよ」と おっしゃいました。\nしかたが ない ので、用意（ようい）して いった 書類（しょるい）の 下書（したが）きを 封筒（ふうとう）に 入（い）れて、ドアの ポストへ 投函（とうかん）しました。そして、メモに 「明日（あした）の 午前（ごぜん） 10時（じゅうじ）に また 参（まい）ります。お忙（いそが）しいところ よろしく お願（ねが）いいたします」と 書（か）いて 帰（かえ）りました。その 夜（よる）、先生（せんせい）から 「明日（あした） 10時（じゅうじ）で 大丈夫（だいじょうぶ）です」と 返信（へんしん）メールが 届（とど）いて 安心（あんしん）しました。',
          bodyVi:
            'Tháng sau có kỳ thi đại học và phỏng vấn nên tôi muốn nhờ thầy xem bản nháp lý do ứng tuyển. Khoảng 3 giờ chiều qua tôi ghé phòng nghiên cứu của thầy Yamada nhưng cửa đóng. Hỏi nhân viên văn phòng bên cạnh thì được biết thầy vừa sang tòa nhà chính họp, đến 5 giờ chiều mới quay lại. Đành vậy, tôi cho bản nháp vào phong bì bỏ vào hòm thư trước cửa và viết giấy nhắn: "Sáng mai 10 giờ em xin phép quay lại, mong thầy giúp đỡ". Tối đó thầy gửi email phản hồi hẹn đúng 10 giờ nên tôi thở phào nhẹ nhõm.',
        },
      }),
      jlptQ('wb-cd01', 35, 'jlpt-read-mid', 'Khu B · 読解 問題5 内容理解（中文）', 'ミンさんは 先生（せんせい）に 会（あ）えなかった あと、何（なに）を しましたか。', ['5時（ごじ）まで 廊下（ろうか）で ずっと 待（ま）ちました', '書類（しょるい）を ポストに 入（い）れて、明日（あした）の 予定（よてい）の メモを 残（のこ）しました', '大学（だいがく）へ 受（う）ける のを やめました', '他（ほか）の 先生（せんせい）に 全部（ぜんぶ） 頼（たの）みました'], 1, 'Min đã bỏ tài liệu nháp vào hộp thư trước cửa cùng mẩu giấy hẹn quay lại vào 10 giờ sáng hôm sau.'),
      jlptQ('wb-cd01', 36, 'jlpt-read-info', 'Khu B · 読解 問題6 情報検索', 'Minh là sinh viên năm 2 muốn hỏi thầy Tanaka trực tiếp về học bổng trong 20 phút vào thứ Năm lúc 13:30. Có gặp được không và cần làm gì trước?', ['Thứ Năm 13:00–15:00 tại Phòng 204, nhưng phải gửi email đặt lịch trước 1 ngày', 'Tới thẳng Văn phòng Tầng 1 vào thứ Hai lúc 13:30', 'Thứ Tư 14:00–16:00 nhưng chỉ dành cho sinh viên năm 1', 'Không cần đặt lịch trước vì thứ Năm thầy rảnh cả ngày'], 0, 'Tra bảng: Thứ Năm 13:00–15:00 thầy trực tại Phòng nghiên cứu 204, nhưng mục ※ Lưu ý ghi rõ phải email đặt lịch từ hôm trước.', {
        passage: {
          title: 'Thông báo · Lịch tư vấn Sinh viên (Office Hours)',
          bodyJp: '田中（たなか）先生（せんせい） 相談（そうだん）時間（じかん） ご案内（あんない）',
          bodyVi: 'Lịch trực tư vấn của thầy Tanaka.',
          tableRows: [
            ['月曜日 (Thứ 2)', '10:00 〜 12:00 · Văn phòng T1 (Hồ sơ hành chính)'],
            ['火曜日 (Thứ 3)', 'Không tiếp (Giờ dạy liên tiếp cả ngày)'],
            ['水曜日 (Thứ 4)', '14:00 〜 16:00 · Phòng 204 (Chỉ ưu tiên sinh viên năm 1 mới nhập học)'],
            ['木曜日 (Thứ 5)', '13:00 〜 15:00 · Phòng nghiên cứu 204 (Tư vấn học bổng & tiến học)'],
            ['金曜日 (Thứ 6)', 'Không tiếp (Họp hội đồng trường)'],
            ['※ Lưu ý bắt buộc', 'Mỗi lượt tối đa 20 phút; sinh viên phải gửi email đặt lịch trước ít nhất 1 ngày.'],
          ],
        },
      }),
      jlptQ('wb-cd01', 37, 'jlpt-listen-task', 'Khu B · 聴解 問題1 課題理解', '学生（がくせい）は 今週（こんしゅう）の 作文（さくぶん）を どうやって 出（だ）しますか。', ['紙（かみ）で 事務室（じむしつ）へ 出（だ）します', 'メールに 名前（なまえ）を 書（か）いて 送（おく）ります', '来週（らいしゅう） 教室（きょうしつ）で 出（だ）します', '郵便（ゆうびん）で 送（おく）ります'], 1, 'Không nộp bản giấy mà ghi tên gửi qua email trước 5h thứ Sáu.', { trackCode: 'WB-CD01-L03' }),
      jlptQ('wb-cd01', 38, 'jlpt-listen-task', 'Khu B · 聴解 問題1 課題理解', '今日（きょう）の 漢字（かんじ）の 授業（じゅぎょう）は どこで しますか。', ['302教室（きょうしつ）', '図書館（としょかん）の 中（なか）', '図書館（としょかん）の 横（よこ）の 会議室（かいぎしつ）', '体育館（たいいくかん）'], 2, 'Đổi sang phòng họp cạnh thư viện tầng 2.', { trackCode: 'WB-CD01-L03' }),
      jlptQ('wb-cd01', 39, 'jlpt-listen-point', 'Khu B · 聴解 問題2 ポイント理解', 'ミンさんは どうして 遅刻（ちこく）しますか。', ['朝（あさ） 寝坊（ねぼう）した から', '電車（でんしゃ）が 事故（じこ）で 止（と）まった から', '道（みち）に 迷（まよ）った から', '風邪（かぜ）を ひいた から'], 1, 'Vì tàu dừng do sự cố.', { trackCode: 'WB-CD01-L04' }),
      jlptQ('wb-cd01', 40, 'jlpt-listen-point', 'Khu B · 聴解 問題2 ポイント理解', '先輩（せんぱい）は どうして 奨学金（しょうがくきん）に 合格（ごうかく） できましたか。', ['テストが 100点（てん）だった から', '出席率（しゅっせきりつ）が 95%以上（いじょう） あった から', '友達（ともだち）が 手伝（てつだ）って くれた から', '日本語（にほんご）の 本（ほん）を 書（か）いた から'], 1, 'Nhờ chuyên cần trên 95%.', { trackCode: 'WB-CD01-L04' }),
      jlptQ('wb-cd01', 41, 'jlpt-listen-summary', 'Khu B · 聴解 問題3 概要理解', 'Nghe thông báo và chọn ý đúng nhất.', ['来週（らいしゅう）の 漢字（かんじ）テストの 範囲（はんい）と ルール', '明日（あした）の 遠足（えんそく）の 持ち物（もちもの）', '図書館（としょかん）の 休（やす）み', 'アルバイトの 募集（ぼしゅう）'], 0, 'Thầy dặn phạm vi thi (trang 12–40) và quy tắc cấm dùng từ điển/điện thoại.', { trackCode: 'WB-CD01-L05', hidePromptOnPdf: true }),
      jlptQ('wb-cd01', 42, 'jlpt-listen-summary', 'Khu B · 聴解 問題3 概要理解', 'Nghe điều kiện qua môn và chọn đáp án đúng.', ['毎日（まいにち） 8時間（はちじかん） 寝（ね）る こと', '出席率（しゅっせきりつ） 80%以上（いじょう）と 休（やす）む ときの 朝（あさ）の 連絡（れんらく）', '毎週（まいしゅう） スピーチする こと', '漢字（かんじ）を 1,000字（じ） 書（か）く こと'], 1, 'Cần chuyên cần >= 80% và báo vào buổi sáng nếu ốm nghỉ.', { trackCode: 'WB-CD01-L05', hidePromptOnPdf: true }),
      jlptQ('wb-cd01', 43, 'jlpt-listen-utterance', 'Khu B · 聴解 問題4 発話表現', 'Tình huống: Bạn lên bàn giáo viên nhờ thầy đang làm việc giải thích giúp 1 bài tập. [➔ Bạn]', ['1. お忙しいところ すみませんが…', '2. 教えてあげましょうか。', '3. 教えてくれない？'], 0, 'Dùng お忙しいところ すみません + V-ていただけませんか.', { trackCode: 'WB-CD01-L06', hideOptionsOnPdf: true, subPrompt: 'Phòng giáo viên · ➔ Bạn muốn nhờ thầy đang bận chỉ bài' }),
      jlptQ('wb-cd01', 44, 'jlpt-listen-utterance', 'Khu B · 聴解 問題4 発話表現', 'Tình huống: Sau khi được cô Sato hướng dẫn kỹ lưỡng, bạn chào cô ra về. [➔ Bạn]', ['1. ご指導 ありがとうございました。失礼いたします。', '2. またあしたバイバイ。', '3. よくわかりませんでした。'], 0, 'Câu chào tạm biệt trang trọng với cô giáo: ご指導ありがとうございました.', { trackCode: 'WB-CD01-L06', hideOptionsOnPdf: true, subPrompt: 'Cuối buổi tư vấn · ➔ Bạn chào cô giáo ra về' }),
      jlptQ('wb-cd01', 45, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', 'ミンさん、明日の発表会の準備は もうできましたか。', ['1. はい、先ほど終わりました。', '2. いいえ、発表しませんでした。', '3. はい、いらっしゃいました。'], 0, 'Xác nhận vừa làm xong: はい、先ほど終わりました.', { trackCode: 'WB-CD01-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
      jlptQ('wb-cd01', 46, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', '田中先生は 研究室にいらっしゃいますか。', ['1. いいえ、ただいま授業へ参りました。', '2. いいえ、さきほど教室へいらっしゃいました。', '3. はい、私がいらっしゃいます。'], 1, 'Nói về hành động của thầy phải giữ nguyên tôn kính ngữ いらっしゃいました.', { trackCode: 'WB-CD01-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
    ],
  },

  // =====================================================================
  // WB-CD02 · N4 CHỦ ĐỀ 2: KONBINI & MUA SẮM (46 câu)
  // =====================================================================
  {
    id: 'wb-cd02',
    group: 'n4-topic',
    level: 'N4',
    badge: 'N4 Chủ đề 2 · Ưu tiên',
    title: 'N4 Chủ đề 2 · Konbini, Mua sắm & Đổi trả hàng',
    subtitle: '可能形, Kính ngữ cửa hàng, 〜でしょうか, 〜すぎます, 〜やすい/にくい, 〜てみます, Nなら, 〜し〜し',
    unitRefs: ['cd02'],
    estimatedMinutes: 50,
    tracks: [
      {
        code: 'WB-CD02-L01',
        title: 'Thanh toán ở Konbini & Xin đổi size áo tại bách hóa (Cloze)',
        kind: 'cloze',
        questionNumbers: [1, 2, 3, 4, 5],
        introVi: 'Nghe hội thoại ở quầy thu ngân Konbini và cửa hàng quần áo, điền 5 cụm còn thiếu.',
        clozeLines: [
          { role: 'A', name: '店員', jpWithBlanks: 'いらっしゃいませ。こちらのお弁当（べんとう）は ［ 1 ］。', vi: 'Xin chào quý khách. Cơm hộp này có hâm nóng không ạ?' },
          { role: 'B', name: 'ミン', jpWithBlanks: 'はい、お願（ねが）いします。レジ袋（ぶくろ）は 持（も）って いますから ［ 2 ］。', vi: 'Vâng nhờ anh ạ. Túi thì tôi mang theo rồi nên không cần đâu ạ.' },
          { role: 'A', name: '店員', jpWithBlanks: 'かしこまりました。お支払（しはら）いは カードで ［ 3 ］。', vi: 'Vâng ạ. Quý khách thanh toán bằng thẻ được chứ ạ?' },
          { role: 'B', name: 'ミン', jpWithBlanks: 'はい、すみません、昨日（きのう） 買（か）った シャツが 大（おお）き［ 4 ］ ので 交換（こうかん）できますか。', vi: 'Vâng, xin lỗi chiếc áo hôm qua mua hơi rộng quá nên có đổi được không ạ?' },
          { role: 'A', name: '店員', jpWithBlanks: 'レシートを ［ 5 ］、新（あたら）しい サイズと 交換（こうかん） させて いただきます。', vi: 'Nếu quý khách mang theo hóa đơn, chúng tôi xin phép đổi sang cỡ mới ạ.' },
        ],
        lines: [
          { role: 'A', name: '店員', jp: 'いらっしゃいませ。こちらのお弁当（べんとう）は 温（あたた）めますか。', vi: 'Xin chào quý khách. Cơm hộp này có hâm nóng không ạ?' },
          { role: 'B', name: 'ミン', jp: 'はい、お願（ねが）いします。レジ袋（ぶくろ）は 持（も）って いますから 大丈夫（だいじょうぶ）です。', vi: 'Vâng nhờ anh ạ. Túi thì tôi mang theo rồi nên không cần đâu ạ.' },
          { role: 'A', name: '店員', jp: 'かしこまりました。お支払（しはら）いは カードで よろしいでしょうか。', vi: 'Vâng ạ. Quý khách thanh toán bằng thẻ được chứ ạ?' },
          { role: 'B', name: 'ミン', jp: 'はい、すみません、昨日（きのう） 買（か）った シャツが 大（おお）き すぎた ので 交換（こうかん）できますか。', vi: 'Vâng, xin lỗi chiếc áo hôm qua mua hơi rộng quá nên có đổi được không ạ?' },
          { role: 'A', name: '店員', jp: 'レシートを お持（も）ちでしたら、新（あたら）しい サイズと 交換（こうかん） させて いただきます。', vi: 'Nếu quý khách mang theo hóa đơn, chúng tôi xin phép đổi sang cỡ mới ạ.' },
        ],
      },
      {
        code: 'WB-CD02-L02',
        title: 'Nghe chép chính tả 5 câu mua sắm đời sống',
        kind: 'dictation',
        questionNumbers: [6, 7, 8, 9, 10],
        introVi: 'Nghe 5 câu nói cực kỳ hay gặp tại cửa hàng Nhật và chép ra giấy.',
        lines: [
          { role: 'B', name: 'Câu 1', jp: 'すみません、この 靴（くつ）を 履（は）いて みても いいですか。', vi: 'Xin lỗi, tôi đi thử đôi giày này có được không ạ?' },
          { role: 'A', name: 'Câu 2', jp: 'この バッグは 軽（かる）くて ポケットも 多（おお）い ので 使（つか）いやすいです。', vi: 'Cái túi này vừa nhẹ vừa nhiều ngăn nên rất dễ dùng.' },
          { role: 'B', name: 'Câu 3', jp: '昨日（きのう） 買（か）った コートは 袖（そで）が 長（なが）すぎました。', vi: 'Chiếc áo khoác mua hôm qua tay áo dài quá mất rồi.' },
          { role: 'A', name: 'Câu 4', jp: 'ポイントカードと 領収書（りょうしゅうしょ）を お願（ねが）いいたします。', vi: 'Cho tôi tích điểm và xuất hóa đơn đỏ với ạ.' },
          { role: 'B', name: 'Câu 5', jp: '安（やす）い カメラを 買（か）う なら、新宿（しんじゅく）の 店（みせ）が おすすめですよ。', vi: 'Nếu mua máy ảnh rẻ thì cửa hàng ở Shinjuku đáng thử đấy.' },
        ],
      },
      {
        code: 'WB-CD02-L03',
        title: 'JLPT 問題1 課題理解 · Chọn đồ ở cửa hàng & Đổi trả',
        kind: 'jlpt-task',
        questionNumbers: [37, 38],
        introVi: 'Nghe nhân viên tư vấn kích cỡ/hàng tồn và hành động của khách.',
        lines: [
          { role: 'B', name: '客', jp: 'すみません、この 白（しろ）い ジャケットの Mサイズは ありますか。', vi: 'Xin lỗi, áo khoác trắng này có cỡ M không ạ?' },
          { role: 'A', name: '店員', jp: '白（しろ）は 先（さき）ほど 売（う）り切（き）れて しまいました。黒（くろ）と 青（あお）なら 在庫（ざいこ）が ございますが。', vi: 'Màu trắng vừa hết hàng mất rồi ạ. Màu đen và xanh thì vẫn còn tồn kho ạ.' },
          { role: 'B', name: '客', jp: 'そうですか。じゃあ 黒（くろ）の Mを 試着（しちゃく）して みます。', vi: 'Thế ạ. Vậy tôi mặc thử chiếc cỡ M màu đen xem.' },
          { role: 'A', name: '店員', jp: 'お会計（かいけい）は 税（ぜい）込（こ）み 3,300円（えん）です。バーコード決済（けっさい）も ご利用（りよう） いただけます。', vi: 'Tổng thanh toán gồm thuế là 3.300 yên ạ. Quý khách có thể dùng thanh toán mã vạch ạ.' },
          { role: 'B', name: '客', jp: '現金（げんきん）は 少（すこ）ししか ないので、スマホの バーコードで 払（はら）います。', vi: 'Tiền mặt tôi còn ít nên trả bằng mã vạch điện thoại nhé.' },
        ],
      },
      {
        code: 'WB-CD02-L04',
        title: 'JLPT 問題2 ポイント理解 · Lý do chọn mua sản phẩm',
        kind: 'jlpt-point',
        questionNumbers: [39, 40],
        introVi: 'Nghe để nắm đúng lý do chọn mua/trả hàng.',
        lines: [
          { role: 'A', name: '女', jp: 'わあ、その 新（あたら）しい 電子（でんし）辞書（じしょ）、高（たか）かったでしょう？', vi: 'Oa, chiếc kim từ điển mới kia chắc đắt lắm nhỉ?' },
          { role: 'B', name: '男', jp: 'ううん、半額（はんがく）セールだったんだ。しかも 軽（かる）いし、画面（がめん）も 大（おお）きくて 見（み）やすいから 即決（そっけつ）したよ。', vi: 'Không đâu, đợt giảm nửa giá đấy. Đã thế vừa nhẹ vừa màn hình to dễ nhìn nên tớ chốt luôn.' },
          { role: 'A', name: '女', jp: 'どうして その 傘（かさ）は 買（か）わなかったんですか。色（いろ）が 嫌（きら）いでしたか。', vi: 'Sao cậu lại không mua chiếc ô đó thế? Không thích màu à?' },
          { role: 'B', name: '男', jp: '色（いろ）は すてきだったんだけど、開（ひら）きにくかった んだよね。', vi: 'Màu đẹp lắm nhưng khó bật mở quá ấy.' },
        ],
      },
      {
        code: 'WB-CD02-L05',
        title: 'JLPT 問題3 概要理解 · Thông báo giảm giá siêu thị',
        kind: 'jlpt-summary',
        questionNumbers: [41, 42],
        introVi: 'Nghe khái quát thông báo cửa hàng để nắm ý chính.',
        lines: [
          { role: 'A', name: '店員', jp: 'ただいま タイムセールを 行（おこな）って おります。お弁当（べんとう）と パンは すべて 30パーセント 割引（わりびき）です。レジ袋（ぶくろ）は 有料（ゆうりょう）ですので、マイバッグを ご持参（じさん） ください。', vi: 'Hiện cửa hàng đang có chương trình giảm giá theo khung giờ. Toàn bộ cơm hộp và bánh mì được giảm 30%. Túi ni-lông tính phí nên vui lòng mang túi cá nhân.' },
          { role: 'B', name: '友', jp: '駅（えき）の 前（まえ）の 新（あたら）しい スーパー、品物（しなもの）が 新鮮（しんせん）だし、夜（よる） 11時（じゅういちじ）まで 開（あ）いて いるし、学校（がっこう）の 帰（かえ）りに 寄（よ）りやすくて とても 助（たす）かって いるよ。', vi: 'Siêu thị mới trước ga vừa tươi ngon lại mở tới 11 giờ đêm, rất tiện ghé trên đường đi học về.' },
        ],
        questionJp: '41番：スーパーは 何（なに）を お知（し）らせして いますか。／ 42番：新（あたら）しい スーパーの いい ところは 何（なん）ですか。',
        questionVi: 'Câu 41: Siêu thị đang thông báo việc gì? / Câu 42: Điểm tốt của siêu thị mới là gì?',
      },
      {
        code: 'WB-CD02-L06',
        title: 'JLPT 問題4 発話表現 · Giao tiếp Konbini & Thử đồ',
        kind: 'jlpt-utterance',
        questionNumbers: [43, 44],
        introVi: 'Nghe 3 lựa chọn (1, 2, 3) cho mỗi tình huống mua sắm.',
        lines: [
          { role: 'A', name: 'Câu 43', jp: '1: すみません、これ、試着（しちゃく）して みても いいですか。 2: 試着室（しちゃくしつ）を 買（か）います。 3: 着（き）て あげます。', vi: '1: Xin lỗi, cái này tôi mặc thử xem được không ạ? / 2: Tôi mua phòng thử đồ. / 3: Tôi mặc giúp cho.' },
          { role: 'B', name: 'Câu 44', jp: '1: おはしを 一膳（いちぜん） お願（ねが）いします。 2: おはしを 温（あたた）めて ください。 3: 袋（ふくろ）を 食（た）べます。', vi: '1: Cho tôi xin một đôi đũa ạ. / 2: Hâm nóng đôi đũa giúp tôi. / 3: Tôi ăn cái túi.' },
        ],
      },
      {
        code: 'WB-CD02-L07',
        title: 'JLPT 問題5 即時応答 · Phản xạ tại quầy thu ngân',
        kind: 'jlpt-response',
        questionNumbers: [45, 46],
        introVi: 'Nghe câu hỏi của nhân viên thu ngân và chọn câu trả lời đúng.',
        lines: [
          { role: 'A', name: 'Câu 45', jp: 'ポイントカードは お持（も）ち でしょうか。… 1: いいえ、持（も）って おりません。 2: はい、500円（えん）です。 3: いいえ、袋（ふくろ）は いります。', vi: 'Quý khách có mang thẻ tích điểm không ạ? (1. Không, tôi không có ạ / 2. Vâng 500 yên / 3. Không cần túi)' },
          { role: 'B', name: 'Câu 46', jp: 'こちらの ケーキ、フォークを お付（つ）け しますか。… 1: はい、2本（にほん） お願（ねが）いします。 2: はい、温（あたた）めます。 3: おつりは 100円（えん）です。', vi: 'Bánh kem này có cần kèm dĩa ăn không ạ? (1. Vâng cho 2 cái ạ / 2. Vâng hâm nóng / 3. Tiền thừa 100 yên)' },
        ],
      },
    ],
    questions: [
      clozeQ('wb-cd02', 1, 'WB-CD02-L01', '1', '温（あたた）めますか', 'Nhân viên Konbini hỏi hâm nóng cơm hộp.', ['あたためますか']),
      clozeQ('wb-cd02', 2, 'WB-CD02-L01', '2', '大丈夫（だいじょうぶ）です', 'Từ chối túi ni-lông lịch sự: 大丈夫です / 結構です.', ['結構（けっこう）です']),
      clozeQ('wb-cd02', 3, 'WB-CD02-L01', '3', 'よろしいでしょうか', 'Hỏi thanh toán thẻ lịch sự.'),
      clozeQ('wb-cd02', 4, 'WB-CD02-L01', '4', 'すぎた', 'い-Adj bỏ い + すぎる (quá mức).'),
      clozeQ('wb-cd02', 5, 'WB-CD02-L01', '5', 'お持（も）ちでしたら', 'Tôn kính ngữ của 持っている là お持ちです.', ['おもちでしたら']),
      dictQ('wb-cd02', 6, 'WB-CD02-L02', '1', 'すみません、この 靴（くつ）を 履（は）いて みても いいですか。', 'V-てみる + てもいいですか: thử làm gì được không?'),
      dictQ('wb-cd02', 7, 'WB-CD02-L02', '2', 'この バッグは 軽（かる）くて ポケットも 多（おお）い ので 使（つか）いやすいです。', 'V(bỏ ます) + やすい: dễ làm gì.'),
      dictQ('wb-cd02', 8, 'WB-CD02-L02', '3', '昨日（きのう） 買（か）った コートは 袖（そで）が 長（なが）すぎました。', '長い → 長すぎました.'),
      dictQ('wb-cd02', 9, 'WB-CD02-L02', '4', 'ポイントカードと 領収書（りょうしゅうしょ）を お願（ねが）いいたします。', 'Yêu cầu ở quầy thu ngân.'),
      dictQ('wb-cd02', 10, 'WB-CD02-L02', '5', '安（やす）い カメラを 買（か）う なら、新宿（しんじゅく）の 店（みせ）が おすすめですよ。', 'N / 普通形 + なら: nếu nói về chuyện ~ thì gợi ý ~.'),
      conjQ('wb-cd02', 11, '買（か）います / 払（はら）います / 使（つか）います', 'Chia sang Thể khả năng (可能形 · dạng ます)', '買（か）えます ／ 払（はら）えます ／ 使（つか）えます', 'Nhóm I đổi cột い sang cột え + ます.'),
      conjQ('wb-cd02', 12, '見（み）ます / 着（き）ます / 交換（こうかん）します', 'Chia sang Thể khả năng (可能形 · dạng ます)', '見（み）られます ／ 着（き）られます ／ 交換（こうかん）できます', 'Nhóm II bỏ ます + られます; します → できます.'),
      conjQ('wb-cd02', 13, '飲（の）みます / 分（わ）かります', 'Chia sang "Dễ ~ / Khó ~" (〜やすい / 〜にくい)', '飲（の）みやすい・飲（の）みにくい ／ 分（わ）かりやすい・分（わ）かりにくい', 'V(bỏ ます) + やすい / にくい.'),
      conjQ('wb-cd02', 14, '高（たか）い / 複雑（ふくざつ）(な)', 'Chia với 「〜すぎます」 (Quá mức)', '高（たか）すぎます ／ 複雑（ふくざつ）すぎます', 'い-Adj bỏ い + すぎる; な-Adj bỏ な + すぎる.'),
      transQ('wb-cd02', 15, 'Cơm hộp này hâm nóng cho tôi một chút được không ạ? Với cho thêm 1 ống hút nữa.', 'この お弁当（べんとう）を 少（すこ）し 温（あたた）めて いただけませんか。あと、ストローも 1本（いっぽん） お願（ねが）いします。', 'Cụm cửa hàng tiện lợi thiết thực hàng ngày.'),
      transQ('wb-cd02', 16, 'Áo sơ mi này vừa rẻ vừa dễ giặt lại mặc rất thoải mái nữa.', 'この シャツは 安（やす）いし、洗（あら）いやすいし、とても 着（き）やすいです。', 'Dùng 〜し、〜し liệt kê ưu điểm.'),
      transQ('wb-cd02', 17, 'Cái máy này màn hình hơi tối quá nên buổi tối hơi khó nhìn.', 'この 機械（きかい）は 画面（がめん）が 少（すこ）し 暗（くら）すぎる ので、夜（よる）は 見（み）にくいです。', 'Kết hợp 〜すぎる và V-にくい.'),
      transQ('wb-cd02', 18, 'Nếu mua quà lưu niệm Nhật Bản thì trung tâm thương mại trước ga Shinjuku rất tiện.', '日本（にほん）の お土産（みやげ）を 買（か）う なら、新宿（しんじゅく）駅（えき）の 前（まえ）の デパートが とても 便利（べんり）ですよ。', 'Câu gợi ý bằng なら.'),
      readPracQ(
        'wb-cd02',
        19,
        'Tại cửa hàng giảm giá cuối ngày, món cơm hộp nào giảm nửa giá (半額) và từ mấy giờ tối trở đi?',
        'お弁当（べんとう）と おにぎり · 夜（よる） 8時（はちじ）から',
        'Trong thông báo ghi rõ từ 8 giờ tối trở đi toàn bộ Bento và Onigiri có dán tem đỏ sẽ giảm 50% (半額).',
        {
          title: 'Thông báo thực tế · Bảng giảm giá buổi tối tại Siêu thị Konbini/Mini',
          bodyJp:
            'お買（か）い得（どく）の お知らせ\n毎日（まいにち） 夜（よる） 8時（はちじ）から、当日（とうじつ）の お弁当（べんとう）と おにぎりを 半額（はんがく）で 販売（はんばい）いたします。商品（しょうひん）に 貼（は）って ある 赤（あか）い シールを ご確認（かくにん） ください。\nなお、パンや 飲（の）み物（もの）は 割引（わりびき）に なりません。また、環境（かんきょう）の ため レジ袋（ぶくろ）は 1枚（いちまい） 5円（えん）です。温（あたた）めたい 方（かた）は お会計（かいけい）の とき 店員（てんいん）に お伝（つた）え ください。',
          bodyVi:
            'Thông báo khuyến mãi: Từ 8 giờ tối hằng ngày, cơm hộp và cơm nắm trong ngày được giảm một nửa giá (50%). Vui lòng kiểm tra tem đỏ dán trên sản phẩm. Lưu ý bánh mì và đồ uống không áp dụng giảm giá. Túi ni-lông giá 5 yên/chiếc; nếu muốn hâm nóng xin báo nhân viên lúc thanh toán.',
        },
        ['夜8時から お弁当と おにぎり'],
      ),
      readPracQ(
        'wb-cd02',
        20,
        'Bánh mì và đồ uống có được giảm giá cùng khung giờ trên không? Nếu cần túi ni-lông thì tốn thêm bao nhiêu yên?',
        'いいえ、割引（わりびき）に なりません · レジ袋（ぶくろ）は 1枚（いちまい） 5円（えん）',
        'Đoạn 2 ghi rõ: bánh mì và đồ uống không giảm giá; túi ni-lông 5 yên/cái.',
        {
          title: 'Thông báo thực tế · Bảng giảm giá buổi tối tại Siêu thị Konbini/Mini',
          bodyJp:
            'お買（か）い得（どく）の お知らせ\n毎日（まいにち） 夜（よる） 8時（はちじ）から、当日（とうじつ）の お弁当（べんとう）と おにぎりを 半額（はんがく）で 販売（はんばい）いたします。商品（しょうひん）に 貼（は）って ある 赤（あか）い シールを ご確認（かくにん） ください。\nなお、パンや 飲（の）み物（もの）は 割引（わりびき）に なりません。また、環境（かんきょう）の ため レジ袋（ぶくろ）は 1枚（いちまい） 5円（えん）です。温（あたた）めたい 方（かた）は お会計（かいけい）の とき 店員（てんいん）に お伝（つた）え ください。',
          bodyVi:
            'Thông báo khuyến mãi: Từ 8 giờ tối hằng ngày, cơm hộp và cơm nắm trong ngày được giảm một nửa giá (50%). Vui lòng kiểm tra tem đỏ dán trên sản phẩm. Lưu ý bánh mì và đồ uống không áp dụng giảm giá. Túi ni-lông giá 5 yên/chiếc; nếu muốn hâm nóng xin báo nhân viên lúc thanh toán.',
        },
        ['パン・飲み物は対象外 / レジ袋5円'],
      ),
      // Khu B · 16 Mondai JLPT (21..46)
      jlptQ('wb-cd02', 21, 'jlpt-kanji-read', 'Khu B · 文字・語彙 問題1 漢字読み', '仕事（しごと）で 必要（ひつよう）なので、<u>領収書</u>を お願（ねが）いします。', ['りょうしゅうしょ', 'りょうしゅしょ', 'ろうしゅうしょ', 'りょしゅうしょ'], 0, '領収書 đọc là りょうしゅうしょ (hóa đơn đỏ / biên lai).'),
      jlptQ('wb-cd02', 22, 'jlpt-kanji-write', 'Khu B · 文字・語彙 問題2 表記', '駅（えき）の 前（まえ）の 店（みせ）の ほうが 値段（ねだん）が <u>やすい</u>です。', ['高い', '安い', '早い', '暗い'], 1, 'やすい = 安い (rẻ).'),
      jlptQ('wb-cd02', 23, 'jlpt-vocab-context', 'Khu B · 文字・語彙 問題3 文脈規定', 'この くつは 人気（にんき）が あって、Mサイズは もう （　　）です。', ['うりきれ', 'わりびき', 'ぜいこみ', 'げんきん'], 0, '売り切れ（うりきれ）= bán hết hàng rồi.'),
      jlptQ('wb-cd02', 24, 'jlpt-synonym', 'Khu B · 文字・語彙 問題4 言い換え類義', 'この アプリを 使（つか）えば <u>ただで</u> 日本語（にほんご）が 勉強（べんきょう）できます。', ['はんがくで', 'むりょうで', 'げんきんで', 'さいごまで'], 1, 'ただで = 無料（むりょう）で (miễn phí).'),
      jlptQ('wb-cd02', 25, 'jlpt-usage', 'Khu B · 文字・語彙 問題5 用法', 'Chọn câu dùng ĐÚNG từ 「在庫（ざいこ）」:', [
        '店（みせ）に まだ 白（しろ）い シャツの 在庫（ざいこ）が 残（のこ）って います。',
        '昨日（きのう） 在庫（ざいこ）の おつりを もらいました。',
        'おべんとうを 在庫（ざいこ）して ください。',
        'この カバンは 在庫（ざいこ） 1,000円（えん）です。',
      ], 0, '在庫 (tồn kho): hàng vẫn còn trong kho của cửa hàng.'),
      jlptQ('wb-cd02', 26, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', 'この パソコンは 重（おも）すぎて、片手（かたて）では （　　）。', ['持（も）ちます', '持（も）てません', '持（も）たれます', '持（も）てます'], 1, 'Quá nặng nên bằng một tay không thể cầm được (可能形 phủ định: 持てません).'),
      jlptQ('wb-cd02', 27, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', 'お名前（なまえ）を こちらに ご記入（きにゅう） （　　）でしょうか。', ['いただき', 'いただけ', 'ください', 'に なられ'], 1, 'Cấu trúc kính ngữ nhẹ: ご〜いただけ + でしょうか.'),
      jlptQ('wb-cd02', 28, 'jlpt-grammar-star', 'Khu B · 文法 問題2 文の文法2 (★)', 'この 靴（くつ）は ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ 好（す）きです。', ['とても', 'デザインも', '歩（ある）きやすいし', 'いいし'], 1, 'Thứ tự: [歩きやすいし] [★ デザインも] [とても] [いいし] 好きです.'),
      jlptQ('wb-cd02', 29, 'jlpt-grammar-star', 'Khu B · 文法 問題2 文の文法2 (★)', 'カメラを ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ いいですよ。', ['買（か）う', '秋葉原（あきはばら）へ', 'なら', '行（い）くと'], 2, 'Thứ tự: [買う] [★ なら] [秋葉原へ] [行くと] いいですよ.'),
      jlptQ('wb-cd02', 30, 'jlpt-grammar-passage', 'Khu B · 文法 問題3 文章の文法', 'Điền ô ( 30 ) trong đoạn văn:', ['着（き）て みます', '着（き）て みました', '着（き）すぎます', '着（き）にくいです'], 1, 'Hành động mặc thử xem thế nào trong quá khứ: 着てみました.', {
        passage: {
          title: 'Đoạn văn · Đi mua áo khoác',
          bodyJp: '昨日（きのう） デパートで コートを （ 30 ）。色（いろ）は すてきでしたが、サイズが少し 大（おお）き （ 31 ） ので、Mサイズに 換（か）えて もらいました。',
          bodyVi: 'Hôm qua tôi mặc thử áo khoác ở trung tâm thương mại. Màu sắc đẹp nhưng cỡ hơi to quá nên tôi nhờ đổi sang cỡ M.',
        },
      }),
      jlptQ('wb-cd02', 31, 'jlpt-grammar-passage', 'Khu B · 文法 問題3 文章の文法', 'Điền ô ( 31 ) trong đoạn văn ở trên:', ['やすかった', 'すぎた', 'にくかった', 'みた'], 1, 'い-Adj bỏ い + すぎた = hơi to quá.'),
      jlptQ('wb-cd02', 32, 'jlpt-read-short', 'Khu B · 読解 問題4 内容理解（短文）', 'エコバッグを 持（も）って いくと、どう なりますか。', ['レジ袋（ぶくろ）代（だい）が 5円（えん） かかります', 'お会計（かいけい）から 5円（えん） 安（やす）く なります', 'ポイントが 5倍（ばい） 減（へ）ります', 'お弁当（べんとう）が 半額（はんがく）に なります'], 1, 'Thông báo nói mang túi cá nhân sẽ được giảm 5 yên trực tiếp trên tổng hóa đơn.', {
        passage: {
          title: 'Bài đọc ngắn 1 · Bảng thông báo ở quầy siêu thị',
          bodyJp:
            '当（とう）店（てん）では 環境（かんきょう）の ため、レジ袋（ぶくろ）は 1枚（いちまい） 5円（えん） いただいて おります。\nマイバッグを お持（も）ちの お客（きゃく）さまは、お会計（かいけい）の 前（まえ）に 店員（てんいん）へ お見（み）せ ください。1回（いっかい）の お買（か）い物（もの）に つき 5円（えん） 割引（わりびき）いたします。ただし、セルフレジでは 割引（わりびき）が できません ので ご注意（ちゅうい） ください。',
          bodyVi:
            'Vì môi trường, cửa hàng thu 5 yên mỗi túi ni-lông. Quý khách mang theo túi cá nhân vui lòng đưa cho nhân viên trước khi tính tiền để được giảm 5 yên cho mỗi lượt mua. Tuy nhiên lưu ý không áp dụng giảm ở quầy tự thanh toán.',
        },
      }),
      jlptQ('wb-cd02', 33, 'jlpt-read-short', 'Khu B · 読解 問題4 内容理解（短文）', '最近（さいきん）の 日本（にほん）の コンビニが 人気（にんき）の 理由（りゆう）として、文（ぶん）に 書（か）いて ある のは どれですか。', ['お弁当（べんとう）が 全部（ぜんぶ） 100円（えん） だ から', '食べ物（たべもの）を 買（か）う だけでなく、ATMや 公共（こうきょう）料金（りょうきん）の 支払（しはら）いも できる から', '24時間（じかん） 店員（てんいん）が いない から', '電車（でんしゃ）の 切符（きっぷ）を 売（う）って いない から'], 1, 'Konbini không chỉ bán đồ ăn 24/24 mà còn rút tiền ATM, đóng tiền điện nước và nhận bưu kiện.', {
        passage: {
          title: 'Bài đọc ngắn 2 · Văn hóa Konbini ở Nhật',
          bodyJp:
            '日本（にほん）の コンビニは 本当（ほんとう）に 便利（べんり）です。24時間（じかん） 開（あ）いて いて、おにぎりや 温かい（あたたかい） コーヒーを 買（か）う ことが できます。\nそれだけでなく、銀行（ぎんこう）の ATMで お金（かね）を 下（お）ろしたり、電気代（でんきだい）や 水道代（すいどうだい）を 払（はら）ったり、ネットショッピングの 荷物（にもつ）を 受（う）け取（と）ったり する ことも できます。日本（にほん）へ 来（き）た ばかりの 留学生（りゅうがくせい）に とって 欠（か）かせない 場所（ばしょ）です。',
          bodyVi:
            'Konbini ở Nhật thực sự rất tiện lợi. Mở cửa 24 giờ, có thể mua cơm nắm hay cà phê nóng. Không chỉ vậy, bạn còn rút tiền ở ATM, đóng tiền điện nước hay nhận bưu kiện mua online. Với du học sinh mới sang Nhật đây là nơi không thể thiếu.',
        },
      }),
      jlptQ('wb-cd02', 34, 'jlpt-read-mid', 'Khu B · 読解 問題5 内容理解（中文）', 'リンさんは どうして 昨日（きのう） 買（か）った バッグを 交換（こうかん）して もらいましたか。', ['色（いろ）が 思（おも）ったのと 違（ちが）った から', '値段（ねだん）が 高（たか）すぎた から', 'チャックが 故障（こしょう）して いて 開（あ）けにくかった から', 'レシートを なくした から'], 2, 'Về nhà xem kỹ mới phát hiện khóa kéo bị trục trặc khó mở.', {
        passage: {
          title: 'Bài đọc trung bình · Đổi trả chiếc túi bị lỗi khóa kéo',
          bodyJp:
            '先週（せんしゅう）の 土曜日（どようび）、友（とも）だちと 新宿（しんじゅく）の 駅（えき）ビルで 黒（くろ）い ビジネスバッグを 買（か）いました。軽（かる）くて パソコンも 入（い）れやすい ので、店（みせ）で 見（み）た 瞬間（しゅんかん） とても 気（き）に 入（い）ったんです。\nしかし、家（いえ）に 帰（かえ）って 荷物（にもつ）を 入（い）れよう と したら、前（まえ）の ポケットの チャックが 途中（とちゅう）で 引っ掛（ひっか）かって とても 開（あ）けにくかったんです。無理（むり）に 引（ひ）っぱると 壊（こわ）れそう でした。\n今日（きょう）、レシートと タグが ついたままの バッグを 持（も）って お店（みせ）へ 行（い）きました。店員（てんいん）さんに 説明（せつめい）すると、「申（もう）し訳（わけ） ございません」と すぐ 倉庫（そうこ）から 新（あたら）しい ものを 持（も）って 来（き）て 交換（こうかん）して くださいました。その 上（うえ）、お詫（わ）びに クーポン券（けん）まで くれて、日本の お店（みせ）の 対応（たいおう）に 感心（かんしん）しました。',
          bodyVi:
            'Thứ Bảy tuần trước tôi cùng bạn mua một chiếc cặp đen ở tòa nhà ga Shinjuku. Vì nhẹ và dễ bỏ vừa laptop nên vừa nhìn ở quán tôi đã ưng ngay. Tuy nhiên về nhà định bỏ đồ vào thì khóa kéo ngăn trước bị mắc giữa chừng rất khó mở, kéo mạnh sợ hỏng mất. Hôm nay tôi mang hóa đơn và chiếc cặp còn nguyên mác ra cửa hàng. Nghe giải thích, nhân viên lập tức xin lỗi và lấy chiếc mới trong kho ra đổi cho tôi, thậm chí còn tặng thêm phiếu giảm giá làm tôi rất ấn tượng với cách phục vụ tại Nhật.',
        },
      }),
      jlptQ('wb-cd02', 35, 'jlpt-read-mid', 'Khu B · 読解 問題5 内容理解（中文）', 'お店（みせ）の 店員（てんいん）さんの 対応（たいおう）に ついて 正（ただ）しい ものは どれですか。', ['レシートが あっても 交換（こうかん）を 断（ことわ）りました', '修理代（しゅうりだい）を 3,000円（えん） 請求（せいきゅう）しました', '新（あたら）しい バッグと 交換（こうかん）した 上（うえ）に、クーポン券（けん）も くれました', '来年（らいねん）まで 待（ま）つ ように 言（い）いました'], 2, 'Cuối đoạn văn nêu rõ: nhân viên đổi ngay túi mới và còn tặng kèm coupon.'),
      jlptQ('wb-cd02', 36, 'jlpt-read-info', 'Khu B · 読解 問題6 情報検索', 'Bạn muốn đổi trả áo vừa mua 3 ngày trước ở giá gốc, còn hóa đơn nhưng đã lỡ cắt tem mác (タグ) khỏi áo. Cửa hàng có đổi không?', ['Đổi được bình thường vì trong vòng 7 ngày', 'Không đổi được vì đã cắt tem mác (タグ)', 'Đổi được nếu trả thêm 500 yên phí xử lý', 'Chỉ đổi sang màu khác chứ không hoàn tiền'], 1, 'Điều kiện mục 2 ghi rõ: phải chưa giặt và còn nguyên tem mác (タグ) chưa cắt.', {
        passage: {
          title: 'Quy định Đổi trả hàng (返品・交換のご案内)',
          bodyJp: '商品（しょうひん）の 交換（こうかん）· 返品（へんぴん）ルール',
          bodyVi: 'Điều kiện đổi trả sản phẩm tại cửa hàng quần áo.',
          tableRows: [
            ['1. Thời hạn', 'Trong vòng 7 ngày tính từ ngày trên hóa đơn'],
            ['2. Tình trạng áo', 'Chưa mặc ra ngoài, chưa giặt và còn nguyên tem mác (タグ)'],
            ['3. Chứng từ', 'Bắt buộc mang theo レシート (Hóa đơn giấy gốc)'],
            ['4. Hàng lỗi từ NSX', 'Được đổi mới hoặc hoàn tiền kể cả khi đã cắt mác trong 14 ngày'],
            ['※ Ngoại lệ', 'Hàng khuyến mãi giảm giá (セール品) và đồ lót không áp dụng đổi trả nếu không bị lỗi.'],
          ],
        },
      }),
      jlptQ('wb-cd02', 37, 'jlpt-listen-task', 'Khu B · 聴解 問題1 課題理解', 'お客（きゃく）さんは 何色（なにいろ）の ジャケットを 試着（しちゃく）しますか。', ['白（しろ）', '黒（くろ）', '青（あお）', '赤（あか）'], 1, 'Màu trắng hết hàng, khách chọn thử chiếc cỡ M màu đen.', { trackCode: 'WB-CD02-L03' }),
      jlptQ('wb-cd02', 38, 'jlpt-listen-task', 'Khu B · 聴解 問題1 課題理解', 'お客（きゃく）さんは 何（なに）で 払（はら）いますか。', ['現金（げんきん）', 'クレジットカード', 'バーコード決済（けっさい）', '交通系（こうつうけい）ICカード'], 2, 'Khách trả bằng mã vạch trên điện thoại (スマホのバーコード).', { trackCode: 'WB-CD02-L03' }),
      jlptQ('wb-cd02', 39, 'jlpt-listen-point', 'Khu B · 聴解 問題2 ポイント理解', '男（おとこ）の 人（ひと）は どうして その 電子（でんし）辞書（じしょ）を 買（か）いましたか。', ['とても 高（たか）かった から', '半額（はんがく）で 軽（かる）くて 見（み）やすい から', '友達（ともだち）に もらった から', '色（いろ）が 黒（くろ）かった から'], 1, 'Giá nửa tiền, lại nhẹ và màn hình to dễ nhìn.', { trackCode: 'WB-CD02-L04' }),
      jlptQ('wb-cd02', 40, 'jlpt-listen-point', 'Khu B · 聴解 問題2 ポイント理解', 'どうして その 傘（かさ）を 買（か）いませんでしたか。', ['色（いろ）が 嫌（きら）いだった から', '高（たか）すぎた から', '開（ひら）きにくかった から', '重（おも）かった から'], 2, 'Khó bật mở (開きにくかった).', { trackCode: 'WB-CD02-L04' }),
      jlptQ('wb-cd02', 41, 'jlpt-listen-summary', 'Khu B · 聴解 問題3 概要理解', 'Nghe thông báo siêu thị và chọn đáp án đúng.', ['お弁当（べんとう）と パンの 30%割引（わりびき）と エコバッグの お願（ねが）い', '店（みせ）が 休（やす）みに なる お知らせ', 'クレジットカードが 使（つか）えない 案内（あんない）', 'アルバイト募集（ぼしゅう）'], 0, 'Thông báo giờ giảm giá 30% và nhắc mang túi cá nhân.', { trackCode: 'WB-CD02-L05', hidePromptOnPdf: true }),
      jlptQ('wb-cd02', 42, 'jlpt-listen-summary', 'Khu B · 聴解 問題3 概要理解', 'Nghe nhận xét về siêu thị mới và chọn ý đúng.', ['遠（とお）くて 不便（ふべん）だが 安（やす）い', '新鮮（しんせん）で 夜（よる） 11時（じゅういちじ）まで 開（あ）いて いて 寄（よ）りやすい', '品物（しなもの）が 少（すく）ない', '5時（ごじ）に 閉（し）まる'], 1, 'Tươi ngon, mở khuya tới 11h nên dễ ghé.', { trackCode: 'WB-CD02-L05', hidePromptOnPdf: true }),
      jlptQ('wb-cd02', 43, 'jlpt-listen-utterance', 'Khu B · 聴解 問題4 発話表現', 'Tình huống: Bạn cầm chiếc áo định vào phòng thử đồ ở shop. [➔ Bạn]', ['1. すみません、試着してみてもいいですか。', '2. 試着室を買います。', '3. 着てあげます。'], 0, 'Xin phép mặc thử: 試着してみてもいいですか.', { trackCode: 'WB-CD02-L06', hideOptionsOnPdf: true, subPrompt: 'Cửa hàng quần áo · ➔ Bạn xin phép mặc thử đồ' }),
      jlptQ('wb-cd02', 44, 'jlpt-listen-utterance', 'Khu B · 聴解 問題4 発話表現', 'Tình huống: Mua cơm hộp ở Konbini, bạn muốn xin thêm 1 đôi đũa. [➔ Bạn]', ['1. おはしを一膳お願いします。', '2. おはしを温めてください。', '3. 袋を食べます。'], 0, 'Số đếm đũa là 一膳（いちぜん）.', { trackCode: 'WB-CD02-L06', hideOptionsOnPdf: true, subPrompt: 'Quầy Konbini · ➔ Bạn xin thêm đũa' }),
      jlptQ('wb-cd02', 45, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', 'ポイントカードはお持ちでしょうか。', ['1. いいえ、持っておりません。', '2. はい、500円です。', '3. いいえ、袋はいります。'], 0, 'Không có thẻ dùng khiêm nhường 持っておりません.', { trackCode: 'WB-CD02-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
      jlptQ('wb-cd02', 46, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', 'こちらのケーキ、フォークをお付けしますか。', ['1. はい、2本お願いします。', '2. はい、温めます。', '3. おつりは100円です。'], 0, 'Xin số lượng dĩa kèm theo bánh.', { trackCode: 'WB-CD02-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
    ],
  },

  // =====================================================================
  // WB-CD03 · N4 CHỦ ĐỀ 3: TÀU ĐIỆN, XE BUÝT & CHỈ ĐƯỜNG (46 câu)
  // =====================================================================
  {
    id: 'wb-cd03',
    group: 'n4-topic',
    level: 'N4',
    badge: 'N4 Chủ đề 3 · Ưu tiên',
    title: 'N4 Chủ đề 3 · Tàu điện, Xe buýt, Hỏi đường & Sự cố',
    subtitle: 'V1とV2, 〜ば・どうすればいいですか, 〜たら, 〜ても, 〜ところです, 〜たばかり, はずです',
    unitRefs: ['cd03'],
    estimatedMinutes: 50,
    tracks: [
      {
        code: 'WB-CD03-L01',
        title: 'Hỏi nhân viên ga khi kẹt cổng soát vé & nhầm tàu (Cloze)',
        kind: 'cloze',
        questionNumbers: [1, 2, 3, 4, 5],
        introVi: 'Nghe hội thoại tại ga Shinjuku và điền 5 cụm còn thiếu.',
        clozeLines: [
          { role: 'B', name: 'ミン', jpWithBlanks: 'すみません、ICカードで 出（で）られないんですが、どう ［ 1 ］。', vi: 'Xin lỗi, thẻ IC không quẹt ra được, tôi phải làm sao ạ?' },
          { role: 'A', name: '駅員', jpWithBlanks: '残高（ざんだか）が 足（た）りない ようですね。あそこの 精算機（せいさんき）で ［ 2 ］ 通（とお）れますよ。', vi: 'Có vẻ thiếu số dư rồi. Bạn nạp tiền ở máy tính bù kia là đi qua được nhé.' },
          { role: 'B', name: 'ミン', jpWithBlanks: 'わかりました。それと、2番線（ばんせん）の ［ 3 ］ に 乗（の）れば 高田馬場（たかだのばば）へ 行（い）けますか。', vi: 'Vâng. Với lại lên tàu tốc hành ở sân ga 2 thì có tới Takadanobaba không ạ?' },
          { role: 'A', name: '駅員', jpWithBlanks: '急行（きゅうこう）は 止（と）まりませんよ。4番線（ばんせん）の ［ 4 ］ に 乗（の）って ください。', vi: 'Tàu tốc hành không dừng đâu. Hãy đi tàu thường ở sân ga số 4 nhé.' },
          { role: 'B', name: 'ミン', jpWithBlanks: '危（あぶ）ない！今（いま）、間違（まちが）えて 乗（の）る ［ 5 ］。ありがとう ございます。', vi: 'Nguy quá! Vừa nãy tôi suýt nữa định lên nhầm tàu. Cảm ơn anh ạ.' },
        ],
        lines: [
          { role: 'B', name: 'ミン', jp: 'すみません、ICカードで 出（で）られないんですが、どう すれば いいですか。', vi: 'Xin lỗi, thẻ IC không quẹt ra được, tôi phải làm sao ạ?' },
          { role: 'A', name: '駅員', jp: '残高（ざんだか）が 足（た）りない ようですね。あそこの 精算機（せいさんき）で チャージすれば 通（とお）れますよ。', vi: 'Có vẻ thiếu số dư rồi. Bạn nạp tiền ở máy tính bù kia là đi qua được nhé.' },
          { role: 'B', name: 'ミン', jp: 'わかりました。それと、2番線（ばんせん）の 急行（きゅうこう） に 乗（の）れば 高田馬場（たかだのばば）へ 行（い）けますか。', vi: 'Vâng. Với lại lên tàu tốc hành ở sân ga 2 thì có tới Takadanobaba không ạ?' },
          { role: 'A', name: '駅員', jp: '急行（きゅうこう）は 止（と）まりませんよ。4番線（ばんせん）の 普通（ふつう）電車（でんしゃ） に 乗（の）って ください。', vi: 'Tàu tốc hành không dừng đâu. Hãy đi tàu thường ở sân ga số 4 nhé.' },
          { role: 'B', name: 'ミン', jp: '危（あぶ）ない！今（いま）、間違（まちが）えて 乗（の）る ところでした。ありがとう ございます。', vi: 'Nguy quá! Vừa nãy tôi suýt nữa định lên nhầm tàu. Cảm ơn anh ạ.' },
        ],
      },
      {
        code: 'WB-CD03-L02',
        title: 'Nghe chép chính tả 5 câu chỉ đường & thời điểm tàu xe',
        kind: 'dictation',
        questionNumbers: [6, 7, 8, 9, 10],
        introVi: 'Nghe và chép chính xác 5 câu giao thông hay dùng nhất.',
        lines: [
          { role: 'B', name: 'Câu 1', jp: 'この 信号（しんごう）を 右（みぎ）へ 曲（ま）がると、橋（はし）の 反対（はんたい）側（がわ）に バス停（てい）が あります。', vi: 'Rẽ phải ở đèn tín hiệu này là có trạm xe buýt phía đối diện cầu.' },
          { role: 'A', name: 'Câu 2', jp: '電車（でんしゃ）が 遅（おく）れたら、駅（えき）の 窓口（まどぐち）で 遅延（ちえん）証明書（しょうめいしょ）を もらえます。', vi: 'Nếu tàu trễ, ở quầy ga có thể lấy giấy xác nhận trễ tàu.' },
          { role: 'B', name: 'Câu 3', jp: 'さっき 新宿（しんじゅく）駅（えき）の 改札口（かいさつぐち）を 出（で）た ばかりです。', vi: 'Tôi vừa mới ra khỏi cổng soát vé ga Shinjuku lúc nãy thôi.' },
          { role: 'A', name: 'Câu 4', jp: '急行（きゅうこう）に 乗（の）れば 15分（じゅうごふん）で 着（つ）く はずですよ。', vi: 'Nếu đi tàu tốc hành chắc chắn 15 phút là tới nơi đấy.' },
          { role: 'B', name: 'Câu 5', jp: '今（いま）から 友達（ともだち）と 駅前（えきまえ）の 交差点（こうさてん）で 会（あ）う ところです。', vi: 'Bây giờ tôi chuẩn bị gặp bạn ở ngã tư trước ga.' },
        ],
      },
      {
        code: 'WB-CD03-L03',
        title: 'JLPT 問題1 課題理解 · Hướng đi & Đổi tuyến',
        kind: 'jlpt-task',
        questionNumbers: [37, 38],
        introVi: 'Nghe hướng dẫn đường đi bưu điện và đổi sang tuyến thay thế.',
        lines: [
          { role: 'B', name: '女', jp: 'すみません、郵便局（ゆうびんきょく）へ 行（い）きたいんですが。', vi: 'Xin lỗi, tôi muốn đến bưu điện ạ.' },
          { role: 'A', name: '男', jp: 'この 歩道橋（ほどうきょう）を 渡（わた）って まっすぐ 行（い）き、2つ目（ふたつめ）の 角（かど）を 左（ひだり）へ 曲（ま）がると 右側（みぎがわ）に ありますよ。踏切（ふみきり）まで 行（い）かないで くださいね。', vi: 'Qua cầu đi bộ này đi thẳng, rẽ trái ở góc thứ hai là thấy bên phải. Đừng đi tới tận đường ray tàu nhé.' },
          { role: 'A', name: '駅員', jp: '中央線（ちゅうおうせん）は ただいま 運転（うんてん）を 見合（みあ）わせて います。定期券（ていきけん）を お持（も）ちの 方（かた）は、北口（きたぐち）で 見（み）せて 地下鉄（ちかてつ）に 乗（の）り換（か）えて ください。', vi: 'Tuyến Chuo hiện tạm dừng. Quý khách có vé tháng hãy trình vé ở cửa Bắc và chuyển sang tàu điện ngầm.' },
        ],
      },
      {
        code: 'WB-CD03-L04',
        title: 'JLPT 問題2 ポイント理解 · Đến muộn & Quên ô',
        kind: 'jlpt-point',
        questionNumbers: [39, 40],
        introVi: 'Nghe nguyên nhân trễ hẹn và nơi lấy lại đồ đánh rơi.',
        lines: [
          { role: 'A', name: '女', jp: 'ケンさん、遅（おそ）かったね。バスが 込（こ）んで いたの？', vi: 'Ken ơi muộn thế. Xe buýt bị kẹt à?' },
          { role: 'B', name: '男', jp: 'ううん、最初（さいしょ） バスに 乗（の）る つもりだったんだけど、間違（まちが）えて 急行（きゅうこう）に 乗（の）って 乗り過（のりす）ごしちゃったんだ。', vi: 'Không, lúc đầu định đi buýt nhưng chuyển sang tàu lại lên nhầm tàu tốc hành nên đi quá mất 2 ga.' },
          { role: 'A', name: '駅員', jp: '黒（くろ）い 傘（かさ）ですね。終点（しゅうてん）の 駅（えき）に 届（とど）いて いますから、今日（きょう）の 夕方（ゆうがた） 6時（ろくじ）までに 身分（みぶん）証明書（しょうめいしょ）を 持（も）って 取（と）りに 行（い）って ください。', vi: 'Ô đen đúng không. Đã về tới ga cuối rồi nên trước 6h tối nay bạn mang giấy tờ tùy thân tới nhận nhé.' },
        ],
      },
      {
        code: 'WB-CD03-L05',
        title: 'JLPT 問題3 概要理解 · Thông báo trên sân ga',
        kind: 'jlpt-summary',
        questionNumbers: [41, 42],
        introVi: 'Nghe thông báo toàn bộ tình huống ở nhà ga.',
        lines: [
          { role: 'A', name: 'アナウンス', jp: 'まもなく 1番線（ばんせん）に 急行（きゅうこう）が 参（まい）ります。白（しろ）い 線（せん）の 内側（うちがわ）まで 下（さ）がって お待（ま）ち ください。なお、後ろ（うしろ）の 2両（にりょう）は 女性（じょせい）専用（せんよう）車両（しゃりょう）と なって おります。', vi: 'Sắp có tàu tốc hành tiến vào sân ga số 1. Quý khách vui lòng đứng lùi sau vạch trắng. Hai toa cuối là toa dành riêng cho phụ nữ.' },
          { role: 'B', name: 'アナウンス', jp: '駅（えき）の エレベーターは ただいま 工事（こうじ）中（ちゅう）のため、木曜日（もくようび）まで 使（つか）えません。大（おお）きい 荷物（にもつ）を お持（も）ちの 方（かた）は、南口（みなみぐち）の エスカレーターを ご利用（りよう） ください。', vi: 'Thang máy nhà ga đang bảo trì nên không dùng được tới thứ Năm. Quý khách mang hành lý lớn vui lòng dùng thang cuốn cửa Nam.' },
        ],
        questionJp: '41番：1番線（ばんせん）の アナウンスで 気（き）を つける ことは 何（なん）ですか。／ 42番：大（おお）きい 荷物（にもつ）の 人（ひと）は どう しますか。',
        questionVi: 'Câu 41: Cần chú ý điều gì trên sân ga số 1? / Câu 42: Người có hành lý lớn đi lối nào?',
      },
      {
        code: 'WB-CD03-L06',
        title: 'JLPT 問題4 発話表現 · Xử lý ở nhà ga',
        kind: 'jlpt-utterance',
        questionNumbers: [43, 44],
        introVi: 'Nghe 3 lựa chọn (1, 2, 3) cho mỗi tình huống ở nhà ga.',
        lines: [
          { role: 'A', name: 'Câu 43', jp: '1: 改札（かいさつ）を 出（で）られないんですが、どう すれば いいですか。 2: 電車（でんしゃ）を 買（か）います。 3: こちらへ どうぞ。', vi: '1: Tôi không ra cổng soát vé được, phải làm sao ạ? / 2: Tôi mua tàu điện. / 3: Mời đi lối này.' },
          { role: 'B', name: 'Câu 44', jp: '1: すみません、この 電車（でんしゃ）は 新宿（しんじゅく）に 止（と）まりますか。 2: 新宿（しんじゅく）から 来（き）ました。 3: はい、終電（しゅうでん）です。', vi: '1: Xin lỗi tàu này có dừng ở Shinjuku không ạ? / 2: Tôi từ Shinjuku tới. / 3: Vâng là chuyến cuối.' },
        ],
      },
      {
        code: 'WB-CD03-L07',
        title: 'JLPT 問題5 即時応答 · Phản xạ giao thông',
        kind: 'jlpt-response',
        questionNumbers: [45, 46],
        introVi: 'Nghe câu hỏi và 3 đáp án 1, 2, 3.',
        lines: [
          { role: 'A', name: 'Câu 45', jp: '田中（たなか）さんは もう 駅（えき）に 着（つ）きましたか。… 1: はい、今（いま） 改札（かいさつ）を 出（で）た ばかりです。 2: はい、これから 乗（の）る ところです。 3: いいえ、昨日（きのう） 帰（かえ）りました。', vi: 'Anh Tanaka tới ga chưa? (1. Rồi, vừa mới ra cổng soát vé xong / 2. Sắp lên tàu / 3. Hôm qua về rồi)' },
          { role: 'B', name: 'Câu 46', jp: 'もし 終電（しゅうでん）に 遅（おく）れたら、どう しますか。… 1: タクシー乗（の）り場（ば）から タクシーで 帰（かえ）ります。 2: 始発（しはつ）で 来（き）ました。 3: いいえ、遅（おく）れません。', vi: 'Nếu lỡ chuyến tàu cuối thì làm sao? (1. Bắt taxi ở bến taxi về / 2. Tới bằng chuyến đầu / 3. Không trễ đâu)' },
        ],
      },
    ],
    questions: [
      clozeQ('wb-cd03', 1, 'WB-CD03-L01', '1', 'すれば いいですか', 'Hỏi cách xử lý: どう すれば いいですか.'),
      clozeQ('wb-cd03', 2, 'WB-CD03-L01', '2', 'チャージすれば', 'Nếu nạp tiền (チャージする) → Chia thể điều kiện ば: チャージすれば.'),
      clozeQ('wb-cd03', 3, 'WB-CD03-L01', '3', '急行（きゅうこう）', 'Tàu tốc hành không dừng mọi ga.', ['きゅうこう']),
      clozeQ('wb-cd03', 4, 'WB-CD03-L01', '4', '普通（ふつう）電車（でんしゃ）', 'Tàu thường dừng mọi ga (各駅停車).', ['ふつうでんしゃ']),
      clozeQ('wb-cd03', 5, 'WB-CD03-L01', '5', 'ところでした', 'Suýt chút nữa thì làm gì: V(từ điển) + ところでした.'),
      dictQ('wb-cd03', 6, 'WB-CD03-L02', '1', 'この 信号（しんごう）を 右（みぎ）へ 曲（ま）がると、橋（はし）の 反対（はんたい）側（がわ）に バス停（てい）が あります。', 'Cấu trúc chỉ đường V1 と V2.'),
      dictQ('wb-cd03', 7, 'WB-CD03-L02', '2', '電車（でんしゃ）が 遅（おく）れたら、駅（えき）の 窓口（まどぐち）で 遅延（ちえん）証明書（しょうめいしょ）を もらえます。', 'Điều kiện 〜たら + 可能形 もらえます.'),
      dictQ('wb-cd03', 8, 'WB-CD03-L02', '3', 'さっき 新宿（しんじゅく）駅（えき）の 改札口（かいさつぐち）を 出（で）た ばかりです。', 'V-たばかりです: vừa mới (cảm nhận chủ quan còn mới).'),
      dictQ('wb-cd03', 9, 'WB-CD03-L02', '4', '急行（きゅうこう）に 乗（の）れば 15分（じゅうごふん）で 着（つ）く はずですよ。', 'Suy đoán có căn cứ chắc chắn: はずです.'),
      dictQ('wb-cd03', 10, 'WB-CD03-L02', '5', '今（いま）から 友達（ともだち）と 駅前（えきまえ）の 交差点（こうさてん）で 会（あ）う ところです。', 'V(từ điển) + ところです: đúng lúc sắp sửa làm.'),
      conjQ('wb-cd03', 11, '乗（の）ります / 降（お）ります / 来（き）ます', 'Chia sang Thể điều kiện ば (仮定形)', '乗（の）れば ／ 降（お）りれば ／ 来（く）れば', 'I: cột う→え+ば; II: bỏ る+れば; 来る→来れば.'),
      conjQ('wb-cd03', 12, '安（やす）い / 便利（べんり）(な) / 雨（あめ）', 'Chia sang điều kiện 「〜たら」', '安（やす）かったら ／ 便利（べんり）だったら ／ 雨（あめ）だったら', 'い-Adj→かったら; な-Adj & N → だったら.'),
      conjQ('wb-cd03', 13, '出発（しゅっぱつ）します', 'Điền 3 mốc: Sắp sửa / Đang ngay lúc / Vừa mới xong', '出発するところ ／ 出発しているところ ／ 出発したところ', 'Phân biệt rõ 3 thời điểm của ところです.'),
      conjQ('wb-cd03', 14, '遅（おそ）い / 走（はし）ります', 'Kết hợp với 「〜ても」 (Dù... cũng)', '遅（おそ）くても ／ 走（はし）っても', 'い-Adj→くても; V-て+も.'),
      transQ('wb-cd03', 15, 'Qua vạch sang đường, rẽ phải ở ngã tư thứ 2 là có trạm đón taxi.', '横断歩道（おうだんほどう）を 渡（わた）って、2つ目（ふたつめ）の 交差点（こうさてん）を 右（みぎ）へ 曲（ま）がると タクシー乗（の）り場（ば）が あります。', 'Dùng 〜と chỉ kết quả tất yếu khi đi đường.'),
      transQ('wb-cd03', 16, 'Nếu lỡ đánh rơi thẻ tháng trên tàu thì nên làm thế nào ạ?', 'もし 電車（でんしゃ）の 中（なか）に 定期券（ていきけん）を 落（お）としたら、どう すれば いいですか。', 'Kết hợp 〜たら + どうすればいいですか.'),
      transQ('wb-cd03', 17, 'Dù trời có mưa lớn đi nữa thì tàu điện ngầm vẫn chạy nên không sao đâu.', 'たとえ 大雨（おおあめ）が 降（ふ）っても、地下（ちか）鉄（てつ）は 動（うご）いて いる ので 大丈夫（だいじょうぶ）です。', 'Dùng 〜ても (nhượng bộ).'),
      transQ('wb-cd03', 18, 'Tôi vừa mới nạp tiền hôm qua nên chắc chắn trong thẻ vẫn còn 2,000 yên.', '昨日（きのう） チャージした ばかり なので、カードに まだ 2,000円（えん） 残（のこ）って いる はずです。', 'Kết hợp 〜たばかり và はずです.'),
      readPracQ(
        'wb-cd03',
        19,
        'Tại sao chuyến tàu tuyến Sakura phải tạm dừng sáng hôm nay, và đoạn nào bị dừng hoạt động?',
        '台風（たいふう）と 強風（きょうふう）の ため · A駅（えき）から B駅（えき）まで',
        'Thông báo khẩn tại nhà ga cho biết do gió bão mạnh nên tạm dừng chạy tàu đoạn giữa ga A và ga B.',
        {
          title: 'Thông báo thực tế · Bảng thông báo sự cố tại Nhà ga',
          bodyJp:
            'おきゃくさまへ 運転（うんてん）見合（みあ）わせの お知らせ\nただいま 強風（きょうふう）と 大雨（おおあめ）の ため、さくら線（せん）の A駅（えき）から B駅（えき）までの 間（あいだ）で 電車（でんしゃ）が 止（と）まって おります。運転（うんてん）再開（さいかい）は 午前（ごぜん） 10時（じゅうじ）30分（さんじゅっぷん）ごろを 予定（よてい）して おります。\nお急（いそ）ぎの 方（かた）は、改札（かいさつ）で 駅員（えきいん）に 定期券（ていきけん）を 見（み）せて、地下（ちか）鉄（てつ）の 振替（ふりかえ）輸送（ゆそう）を ご利用（りよう） ください。また、遅延（ちえん）証明書（しょうめいしょ）は 南口（みなみぐち）の 窓口（まどぐち）で お渡（わた）しして います。',
          bodyVi:
            'Thông báo tạm dừng chạy tàu: Hiện do gió mạnh và mưa lớn, tàu tuyến Sakura đoạn từ ga A đến ga B đang ngừng chạy. Dự kiến hoạt động lại khoảng 10:30 sáng. Hành khách có việc gấp hãy trình vé tháng cho nhân viên ở cổng soát vé để đi tàu điện ngầm chuyển tuyến miễn phí. Giấy xác nhận trễ tàu được phát tại quầy cửa Nam.',
        },
        ['強風と大雨のため · A駅からB駅まで'],
      ),
      readPracQ(
        'wb-cd03',
        20,
        'Nếu hành khách cần lấy giấy xác nhận trễ tàu để nộp cho trường/công ty thì đến đâu nhận?',
        '南口（みなみぐち）の 窓口（まどぐち）',
        'Câu cuối thông báo chỉ rõ: giấy xác nhận trễ tàu phát tại quầy cửa Nam (南口の窓口).',
        {
          title: 'Thông báo thực tế · Bảng thông báo sự cố tại Nhà ga',
          bodyJp:
            'おきゃくさまへ 運転（うんてん）見合（みあ）わせの お知らせ\nただいま 強風（きょうふう）と 大雨（おおあめ）の ため、さくら線（せん）の A駅（えき）から B駅（えき）までの 間（あいだ）で 電車（でんしゃ）が 止（と）まって おります。運転（うんてん）再開（さいかい）は 午前（ごぜん） 10時（じゅうじ）30分（さんじゅっぷん）ごろを 予定（よてい）して おります。\nお急（いそ）ぎの 方（かた）は、改札（かいさつ）で 駅員（えきいん）に 定期券（ていきけん）を 見（み）せて、地下（ちか）鉄（てつ）の 振替（ふりかえ）輸送（ゆそう）を ご利用（りよう） ください。また、遅延（ちえん）証明書（しょうめいしょ）は 南口（みなみぐち）の 窓口（まどぐち）で お渡（わた）しして います。',
          bodyVi:
            'Thông báo tạm dừng chạy tàu: Hiện do gió mạnh và mưa lớn, tàu tuyến Sakura đoạn từ ga A đến ga B đang ngừng chạy. Dự kiến hoạt động lại khoảng 10:30 sáng. Hành khách có việc gấp hãy trình vé tháng cho nhân viên ở cổng soát vé để đi tàu điện ngầm chuyển tuyến miễn phí. Giấy xác nhận trễ tàu được phát tại quầy cửa Nam.',
        },
        ['南口の窓口'],
      ),
      // Khu B · 16 Mondai JLPT (21..46)
      jlptQ('wb-cd03', 21, 'jlpt-kanji-read', 'Khu B · 文字・語彙 問題1 漢字読み', '電車（でんしゃ）が 遅（おく）れるから、<u>踏切</u>の 前（まえ）で 待（ま）って います。', ['ふみきり', 'ふみぎり', 'とみきり', 'あみきり'], 0, '踏切 đọc là ふみきり (đoạn đường ray có rào chắn).'),
      jlptQ('wb-cd03', 22, 'jlpt-kanji-write', 'Khu B · 文字・語彙 問題2 表記', '駅（えき）の <u>はんたいがわ</u>に 銀行（ぎんこう）が あります。', ['反対側', '反体側', '半対側', '返対側'], 0, 'はんたいがわ = 反対側 (phía đối diện).'),
      jlptQ('wb-cd03', 23, 'jlpt-vocab-context', 'Khu B · 文字・語彙 問題3 文脈規定', '12時（じゅうにじ）を 過（す）ぎると （　　）が なくなるので、急（いそ）いで 駅（えき）へ 行（い）きました。', ['始発（しはつ）', '終電（しゅうでん）', '時刻表（じこくひょう）', '歩道橋（ほどうきょう）'], 1, '終電（しゅうでん）= chuyến tàu cuối trong ngày.'),
      jlptQ('wb-cd03', 24, 'jlpt-synonym', 'Khu B · 文字・語彙 問題4 言い換え類義', 'お金（かね）が ないので、<u>チャージしました</u>。', ['きっぷを 捨（す）てました', 'ICカードに お金（かね）を 入（い）れました', '電車（でんしゃ）を 降（お）りました', '自転車（じてんしゃ）に 乗（の）りました'], 1, 'チャージする = nạp tiền vào thẻ IC.'),
      jlptQ('wb-cd03', 25, 'jlpt-usage', 'Khu B · 文字・語彙 問題5 用法', 'Chọn câu dùng ĐÚNG từ 「乗（の）り換（か）える」:', [
        '新宿（しんじゅく）で 山手線（やまのてせん）から 中央線（ちゅうおうせん）に 乗（の）り換（か）えました。',
        '駅員（えきいん）さんに 切符（きっぷ）を 乗（の）り換（か）えました。',
        'この 自転車（じてんしゃ）は とても 乗（の）り換（か）えやすい。',
        '明日（あした）の 天気（てんき）が 乗（の）り換（か）えます。',
      ], 0, 'AからBに乗り換える = chuyển từ tuyến tàu A sang tuyến tàu B.'),
      jlptQ('wb-cd03', 26, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', 'もし 明日（あした） 雨（あめ）が （　　）、ピクニックは 中止（ちゅうし）に します。', ['降（ふ）るなら', '降（ふ）ったら', '降（ふ）ると', '降（ふ）っても'], 1, 'Nếu ngày mai trời mưa (sự việc tương lai có thể xảy ra + quyết định của người nói): 降ったら.'),
      jlptQ('wb-cd03', 27, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', '田中（たなか）さんは もう 帰（かえ）った （　　）ですが、電灯（でんとう）が ついて いますよ。', ['ところ', 'ばかり', 'はず', 'ため'], 2, 'Theo lẽ thường đáng lẽ phải về rồi (はず) nhưng đèn vẫn sáng.'),
      jlptQ('wb-cd03', 28, 'jlpt-grammar-star', 'Khu B · 文法 問題2 文の文法2 (★)', 'わたしは ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ ところ なのです。', ['今（いま）', '家（いえ）を', '出（で）る', 'ちょうど'], 1, 'Thứ tự: [今] [ちょうど] [★ 家を] [出る] ところなのです (Đúng lúc bây giờ sắp ra khỏi nhà).'),
      jlptQ('wb-cd03', 29, 'jlpt-grammar-star', 'Khu B · 文法 問題2 文の文法2 (★)', 'この 地図（ちず）を ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ はずです。', ['行（い）けば', '見（み）て', '迷（まよ）わない', 'まっすぐ'], 0, 'Thứ tự đúng: [見て] [まっすぐ] [★ 行けば] [迷わない] はずです (Nếu nhìn bản đồ này đi thẳng thì chắc chắn không bị lạc đâu).'),
      jlptQ('wb-cd03', 30, 'jlpt-grammar-passage', 'Khu B · 文法 問題3 文章の文法', 'Điền ô ( 30 ) trong đoạn văn:', ['歩（ある）いて', '歩（ある）くと', '歩（ある）いたら', '歩（ある）いても'], 1, 'Chỉ đường cố định bất biến: V(từ điển) + と.', {
        passage: {
          title: 'Đoạn văn · Chỉ đường ra Thư viện',
          bodyJp: '駅（えき）を 出（で）て まっすぐ 5分（ごふん） （ 30 ）、大（おお）きい 交差点（こうさてん）が 見（み）えます。そこを 左（ひだり）へ 曲（ま）がれば、図書館（としょかん）が すぐ わかる （ 31 ）。',
          bodyVi: 'Ra khỏi ga đi thẳng 5 phút là thấy ngã tư lớn. Rẽ trái ở đó chắc chắn sẽ nhận ra thư viện ngay.',
        },
      }),
      jlptQ('wb-cd03', 31, 'jlpt-grammar-passage', 'Khu B · 文法 問題3 文章の文法', 'Điền ô ( 31 ) trong đoạn văn ở trên:', ['はずです', 'ところです', 'ばかりです', 'ようです'], 0, 'Chỉ dẫn chắc chắn: わかるはずです.'),
      jlptQ('wb-cd03', 32, 'jlpt-read-short', 'Khu B · 読解 問題4 内容理解（短文）', '台風（たいふう）の とき、振替（ふりかえ）輸送（ゆそう）は 誰（だれ）が 無料（むりょう）で 使（つか）えますか。', ['定期券（ていきけん）か きっぷを 持（も）って いる 人（ひと）', '自転車（じてんしゃ）の 人（ひと）だけ', 'ICカードに お金（かね）が ない 人（ひと）', '車（くるま）を 運転（うんてん）する 人（ひと）'], 0, 'Chỉ khách có vé lẻ hoặc vé tháng của tuyến bị dừng được chuyển sang tàu điện ngầm miễn phí.', {
        passage: {
          title: 'Bài đọc ngắn 1 · Thông báo chuyển tuyến tại Nhà ga',
          bodyJp:
            'ただいま 台風（たいふう）のため、JR線（せん）が 全線（ぜんせん）で 運転（うんてん）を 止（と）めて おります。\nJRの きっぷや 定期券（ていきけん）を お持（も）ちの お客（きゃく）さまは、改札（かいさつ）で 駅員（えきいん）に 見（み）せれば、無料（むりょう）で 地下（ちか）鉄（てつ）の 振替（ふりかえ）輸送（ゆそう）を ご利用（りよう） いただけます。なお、Suicaや PASMOの チャージだけで 乗（の）る 場合（ばあい）は 振替（ふりかえ）の 対象（たいしょう）に なりません ので ご注意（ちゅうい） ください。',
          bodyVi:
            'Hiện do bão, toàn tuyến JR đang ngừng vận hành. Quý khách có vé lẻ hoặc vé tháng JR chỉ cần trình cho nhân viên ở cổng soát vé là được đi tàu điện ngầm thay thế miễn phí. Lưu ý nếu chỉ quẹt tiền nạp Suica/PASMO sẽ không thuộc đối tượng chuyển tuyến miễn phí.',
        },
      }),
      jlptQ('wb-cd03', 33, 'jlpt-read-short', 'Khu B · 読解 問題4 内容理解（短文）', '自転車（じてんしゃ）を 駅（えき）の 前（まえ）に 置（お）いたままに すると、どう なりますか。', ['1時間（いちじかん） 100円（えん） もらえます', '撤去（てっきょ）されて、受（う）け取（と）る ときに お金（かね）を 払（はら）わなければ なりません', '駅員（えきいん）さんが きれいにして くれます', '電車（でんしゃ）に 無料（むりょう）で 乗（の）れます'], 1, 'Biển báo cảnh báo khu vực cấm đỗ xe đạp; nếu đỗ bừa bãi sẽ bị cẩu đi và tốn phí lấy lại.', {
        passage: {
          title: 'Bài đọc ngắn 2 · Biển báo khu vực Cấm đỗ xe đạp trước ga',
          bodyJp:
            'この 歩道（ほどう）は 自転車（じてんしゃ） 放置（ほうち）禁止（きんし） 区域（くいき）です。\n駅（えき）の 前（まえ）や 歩道橋（ほどうきょう）の 下（した）に 自転車（じてんしゃ）を 止（と）めないで ください。歩（ある）く 人（ひと）の 邪魔（じゃま）に なり、危（あぶ）ないです。もし ここに 置（お）いた 場合（ばあい）、市役所（しやくしょ）が 自転車（じてんしゃ）を 移動（いどう）させます。返（かえ）して もらう とき 2,500円（えん）の 費用（ひよう）が かかりますので、必（かなら）ず 有料（ゆうりょう） 駐輪場（ちゅうりんじょう）を 利用（りよう）して ください。',
          bodyVi:
            'Vỉa hè này là khu vực cấm đỗ xe đạp bừa bãi. Xin đừng đỗ xe đạp trước ga hoặc dưới chân cầu đi bộ vì gây cản trở và nguy hiểm cho người đi bộ. Nếu đỗ ở đây, ủy ban thành phố sẽ cẩu xe đi; lúc nhận lại sẽ mất phí 2.500 yên nên nhất định hãy dùng bãi gửi xe có phí.',
        },
      }),
      jlptQ('wb-cd03', 34, 'jlpt-read-mid', 'Khu B · 読解 問題5 内容理解（中文）', '筆者（ひっしゃ）が 先週（せんしゅう） 家（いえ）を 出（で）てから 会社（かいしゃ）へ 着（つ）くまで、何（なに）が 一番（いちばん） 大変（たいへん）でしたか。', ['傘（かさ）を 網棚（あみだな）に 忘（わす）れた 上（うえ）に、普通（ふつう）電車（でんしゃ）しか 来（こ）なくて 手続き（てつづき）も 必要（ひつよう）だった こと', '自転車（じてんしゃ）が 壊（こわ）れた こと', 'タクシー乗（の）り場（ば）が 見（み）つからなかった こと', '始発（しはつ）に 乗（の）れなかった こと'], 0, 'Vừa gặp mưa đột ngột, tàu tốc hành ngừng chạy chỉ có tàu thường nên đợi lâu, lại để quên ô trên giá hành lý và phải làm 2 thủ tục ở quầy ga.', {
        passage: {
          title: 'Bài đọc trung bình · Buổi sáng mưa bão & Quên đồ trên tàu',
          bodyJp:
            '先週（せんしゅう）の 月曜日（げつようび）、家（いえ）を 出（で）る ときは まだ 曇（くも）って いる だけ で、雨（あめ）は 降（ふ）って いませんでした。天気予報（てんきよほう）を 見（み）ないで 出（で）かけた のが いけなかった のです。\n電車（でんしゃ）に 乗（の）った ばかりなのに、窓（まど）の 外（そと）が 急（きゅう）に 暗（くら）く なって 大雨（おおあめ）と 強風（きょうふう）に なりました。しかも 途中（とちゅう）の 駅（えき）で 急行（きゅうこう）が 止（と）まって しまい、各駅（かくえき）停車（ていしゃ）しか 動（うご）いて いなかった ので、乗（の）り換（か）えの ホームで 20分（じゅっぷん）も 待（ま）ちました。\nようやく 会社（かいしゃ）の 近く（ちかく）の 駅（えき）に 着（つ）いて 慌（あわ）てて 降（お）りた とき、傘（かさ）を 網棚（あみだな）に 忘（わす）れて しまいました。改札（かいさつ）の 窓口（まどぐち）で 会社（かいしゃ）に 出（だ）す 遅延（ちえん）証明書（しょうめいしょ）を もらいながら、忘れ物（わすれもの）の 手続き（てつづき）も する のが 本当（ほんとう）に 大変（たいへん）でした。今度（こんど）から 網棚（あみだな）には 荷物（にもつ）を 置（お）かない ように しよう と 思（おも）います。',
          bodyVi:
            'Thứ Hai tuần trước lúc ra khỏi nhà trời mới chỉ âm u chứ chưa mưa, tại tôi chủ quan không xem dự báo thời tiết. Vừa mới lên tàu thì bên ngoài đột ngột tối sầm, mưa to gió lớn. Đã thế giữa chừng tàu tốc hành lại ngừng chạy, chỉ còn tàu thường hoạt động nên tôi phải đợi 20 phút ở sân ga chuyển tuyến. Cuối cùng khi tới ga gần công ty, lúc vội vã bước xuống tôi lại quên mất cái ô trên giá hành lý. Vừa xin giấy xác nhận trễ tàu ở quầy cửa soát vé để nộp công ty vừa làm thủ tục tìm đồ thất lạc thật sự vất vả. Từ lần sau tôi tự nhủ sẽ không để đồ lên giá hành lý trên cao nữa.',
        },
      }),
      jlptQ('wb-cd03', 35, 'jlpt-read-mid', 'Khu B · 読解 問題5 内容理解（中文）', '筆者（ひっしゃ）は この 経験（けいけん）の あと、何（なに）に 気（き）を つけよう と 思（おも）いましたか。', ['毎日（まいにち） タクシーで 会社（かいしゃ）へ 行（い）く こと', '網棚（あみだな）に 荷物（にもつ）を 置（お）かない ように する こと', '急行（きゅうこう）電車（でんしゃ）に 絶対（ぜったい） 乗（の）らない こと', '会社（かいしゃ）を 毎日（まいにち） 休（やす）む こと'], 1, 'Câu cuối ghi rõ: Từ lần sau tôi sẽ cố gắng không để đồ lên giá hành lý trên cao (網棚に 荷物を 置かないように しよう).'),
      jlptQ('wb-cd03', 36, 'jlpt-read-info', 'Khu B · 読解 問題6 情報検索', 'Bây giờ là 08:12 sáng, bạn muốn đến ga Shinjuku trước 08:40 và chỉ cầm vé tàu thường (không muốn trả phụ phí vé Express/chỗ ngồi riêng). Chọn chuyến nào?', ['08:05 Tàu thường (Đã chạy qua rồi)', '08:15 Tàu tốc hành 急行 · Tới 08:33 (Không cần phụ phí)', '08:20 Tàu thường · Tới 08:48', '08:25 Tàu đặc biệt Express · Tới 08:38 (Cần mua thêm vé phụ phí 500 yên)'], 1, '08:15 Tàu tốc hành 急行 vừa đúng giờ sau 08:12, tới trước 08:40 (08:33) và không cần mua thêm phụ phí.', {
        passage: {
          title: '時刻表（じこくひょう）· Bảng giờ tàu sáng đi Shinjuku',
          bodyJp: '新宿（しんじゅく）方面（ほうめん） 朝（あさ）の 時刻表（じこくひょう）',
          bodyVi: 'Giờ xuất phát, loại tàu và điều kiện vé đi ga Shinjuku.',
          tableRows: [
            ['08:05 Tàu thường (普通)', 'Tới Shinjuku lúc 08:32 · Vé thường'],
            ['08:15 Tàu tốc hành (急行)', 'Tới Shinjuku lúc 08:33 · Vé thường (Không phụ phí)'],
            ['08:20 Tàu thường (普通)', 'Tới Shinjuku lúc 08:48 · Vé thường'],
            ['08:25 Đặc biệt (特急 Express)', 'Tới Shinjuku lúc 08:38 · Phải mua thêm vé chỉ định chỗ 500 yên'],
            ['08:30 Tàu tốc hành (急行)', 'Tới Shinjuku lúc 08:48 · Vé thường'],
            ['※ Ghi chú sân ga', 'Tàu tốc hành 急行 đỗ ở Sân ga số 2; tàu thường đỗ ở Sân ga số 1.'],
          ],
        },
      }),
      jlptQ('wb-cd03', 37, 'jlpt-listen-task', 'Khu B · 聴解 問題1 課題理解', '郵便局（ゆうびんきょく）へ 行（い）く には、2つ目（ふたつめ）の 角（かど）で どう しますか。', ['右（みぎ）へ 曲（ま）がります', '左（ひだり）へ 曲（ま）がります', '踏切（ふみきり）を 渡（わた）ります', '戻（もど）ります'], 1, 'Qua cầu đi bộ đi thẳng rồi rẽ trái ở góc thứ hai.', { trackCode: 'WB-CD03-L03' }),
      jlptQ('wb-cd03', 38, 'jlpt-listen-task', 'Khu B · 聴解 問題1 課題理解', '定期券（ていきけん）を 持（も）って いる 人（ひと）は、どこで 見（み）せて 地下鉄（ちかてつ）に 乗（の）りますか。', ['南口（みなみぐち）', '西口（にしぐち）', '北口（きたぐち）', '東口（ひがしぐち）'], 2, 'Xuất trình vé tháng tại cửa Bắc (北口).', { trackCode: 'WB-CD03-L03' }),
      jlptQ('wb-cd03', 39, 'jlpt-listen-point', 'Khu B · 聴解 問題2 ポイント理解', 'ケンさんは どうして 遅（おそ）く なりましたか。', ['バスが 込（こ）んで いた から', '急行（きゅうこう）に 乗（の）って 乗り過（のりす）ごした から', '家（いえ）を 遅（おそ）く 出（で）た から', '傘（かさ）を 買（か）って いた から'], 1, 'Lên nhầm tàu tốc hành đi quá trạm.', { trackCode: 'WB-CD03-L04' }),
      jlptQ('wb-cd03', 40, 'jlpt-listen-point', 'Khu B · 聴解 問題2 ポイント理解', '傘（かさ）を 取り（とり）に 行（い）く とき、何（なに）が 必要（ひつよう）ですか。', ['定期券（ていきけん）だけ', '身分（みぶん）証明書（しょうめいしょ）', '500円（えん）', '電車（でんしゃ）の きっぷ'], 1, 'Mang giấy tờ tùy thân (身分証明書) trước 6h tối.', { trackCode: 'WB-CD03-L04' }),
      jlptQ('wb-cd03', 41, 'jlpt-listen-summary', 'Khu B · 聴解 問題3 概要理解', 'Nghe thông báo sân ga số 1 và chọn ý đúng.', ['白（しろ）い 線（せん）の 内側（うちがわ）で 待（ま）つ ことと 女性（じょせい）専用（せんよう）車両（しゃりょう）の 案内（あんない）', '電車（でんしゃ）が 30分（さんじゅっぷん） 遅（おく）れる こと', '忘れ物（わすれもの）の 連絡（れんらく）', 'きっぷの 値上（ねあ）げ'], 0, 'Nhắc đứng sau vạch trắng và báo 2 toa cuối dành riêng cho nữ.', { trackCode: 'WB-CD03-L05', hidePromptOnPdf: true }),
      jlptQ('wb-cd03', 42, 'jlpt-listen-summary', 'Khu B · 聴解 問題3 概要理解', 'Nghe thông báo thang máy và chọn hành động đúng.', ['北口（きたぐち）の エレベーターを 使（つか）う', '南口（みなみぐち）の エスカレーターを 使（つか）う', '金曜日（きんようび）まで 駅（えき）は 休（やす）み', '荷物（にもつ）を 駅（えき）に 預（あず）ける'], 1, 'Thang máy bảo trì tới thứ Năm nên dùng thang cuốn cửa Nam.', { trackCode: 'WB-CD03-L05', hidePromptOnPdf: true }),
      jlptQ('wb-cd03', 43, 'jlpt-listen-utterance', 'Khu B · 聴解 問題4 発話表現', 'Tình huống: Thẻ IC của bạn báo lỗi không mở được cổng soát vé. [➔ Bạn]', ['1. 改札を出られないんですが、どうすればいいですか。', '2. 電車を買います。', '3. こちらへどうぞ。'], 0, 'Trình bày sự cố bằng 〜んですが và hỏi どうすればいいですか.', { trackCode: 'WB-CD03-L06', hideOptionsOnPdf: true, subPrompt: 'Cổng soát vé nhà ga · ➔ Bạn hỏi nhân viên xử lý lỗi thẻ' }),
      jlptQ('wb-cd03', 44, 'jlpt-listen-utterance', 'Khu B · 聴解 問題4 発話表現', 'Tình huống: Đứng trên sân ga, bạn hỏi nhân viên xem tàu này có dừng ở Shinjuku không. [➔ Bạn]', ['1. すみません、この電車は新宿に止まりますか。', '2. 新宿から来ました。', '3. はい、終電です。'], 0, 'Hỏi tàu có dừng ở ga nào: 〜に 止まりますか.', { trackCode: 'WB-CD03-L06', hideOptionsOnPdf: true, subPrompt: 'Trên sân ga · ➔ Bạn hỏi điểm dừng của tàu' }),
      jlptQ('wb-cd03', 45, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', '田中さんは もう 駅に着きましたか。', ['1. はい、今 改札を出たばかりです。', '2. はい、これから乗るところです。', '3. いいえ、昨日帰りました。'], 0, 'Đã tới rồi nên dùng 〜たばかりです.', { trackCode: 'WB-CD03-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
      jlptQ('wb-cd03', 46, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', 'もし 終電に遅れたら、どうしますか。', ['1. タクシー乗り場からタクシーで帰ります。', '2. 始発で来ました。', '3. いいえ、遅れません。'], 0, 'Phương án dự phòng nếu trễ chuyến tàu cuối.', { trackCode: 'WB-CD03-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
    ],
  },
]
