import type { WorkbookSet } from './types'
import { clozeQ, conjQ, dictQ, jlptQ, readPracQ, transQ } from './helpers'

export const N4_SETS_3: WorkbookSet[] = [
  // =====================================================================
  // WB-CD07 · N4 CHỦ ĐỀ 7: BẠN BÈ, RẮC RỐI & CẢM XÚC (46 câu)
  // =====================================================================
  {
    id: 'wb-cd07',
    group: 'n4-topic',
    level: 'N4',
    badge: 'N4 Chủ đề 7',
    title: 'N4 Chủ đề 7 · Bạn bè, Sự cố & Cảm xúc',
    subtitle: 'Bị động trực tiếp & 迷惑の受身, 〜のに, の (danh từ hóa), 〜て/で (cảm xúc), 〜てもかまいません',
    unitRefs: ['cd07'],
    estimatedMinutes: 50,
    tracks: [
      {
        code: 'WB-CD07-L01',
        title: 'Tâm sự ngày xui xẻo & xin lỗi làm lành (Cloze)',
        kind: 'cloze',
        questionNumbers: [1, 2, 3, 4, 5],
        introVi: 'Nghe hai người bạn tâm sự về sự cố trên đường đi làm và điền 5 từ còn thiếu.',
        clozeLines: [
          { role: 'A', name: 'アキ', jpWithBlanks: 'あれ、元気（げんき）がないね。どう したの？', vi: 'Ủa, trông không vui nhỉ. Sao thế?' },
          { role: 'B', name: 'ミン', jpWithBlanks: '今朝（けさ）、傘（かさ）を 忘（わす）れて 雨（あめ）に ［ 1 ］ んだよ。', vi: 'Sáng nay quên ô nên tớ bị dính mưa ướt hết.' },
          { role: 'B', name: 'ミン', jpWithBlanks: 'しかも 一生懸命（いっしょうけんめい） 走（はし）った ［ 2 ］、アルバイトに 5分（ごふん） 遅刻（ちこく）して 店長（てんちょう）に ［ 3 ］。', vi: 'Đã thế chạy hết sức rồi thế mà vẫn trễ 5 phút nên bị quản lý mắng.' },
          { role: 'A', name: 'アキ', jpWithBlanks: 'それは 大変（たいへん）だったね。あ、この 部屋（へや）の 電気（でんき）を 消（け）しても ［ 4 ］。', vi: 'Thế thì khổ thân quá. À tắt đèn phòng này có sao không?' },
          { role: 'B', name: 'ミン', jpWithBlanks: 'うん、全然（ぜんぜん） かまわないよ。話（はなし）を 聞（き）いて もらえて ［ 5 ］。', vi: 'Ừ chẳng sao cả. Được cậu nghe tâm sự tớ thấy yên tâm hẳn.' },
        ],
        lines: [
          { role: 'A', name: 'アキ', jp: 'あれ、元気（げんき）がないね。どう したの？', vi: 'Ủa, trông không vui nhỉ. Sao thế?' },
          { role: 'B', name: 'ミン', jp: '今朝（けさ）、傘（かさ）を 忘（わす）れて 雨（あめ）に 降（ふ）られた んだよ。', vi: 'Sáng nay quên ô nên tớ bị dính mưa ướt hết.' },
          { role: 'B', name: 'ミン', jp: 'しかも 一生懸命（いっしょうけんめい） 走（はし）った のに、アルバイトに 5分（ごふん） 遅刻（ちこく）して 店長（てんちょう）に 叱（しか）られた。', vi: 'Đã thế chạy hết sức rồi thế mà vẫn trễ 5 phút nên bị quản lý mắng.' },
          { role: 'A', name: 'アキ', jp: 'それは 大変（たいへん）だったね。あ、この 部屋（へや）の 電気（でんき）を 消（け）しても かまいませんか。', vi: 'Thế thì khổ thân quá. À tắt đèn phòng này có sao không?' },
          { role: 'B', name: 'ミン', jp: 'うん、全然（ぜんぜん） かまわないよ。話（はなし）を 聞（き）いて もらえて 安心（あんしん）した。', vi: 'Ừ chẳng sao cả. Được cậu nghe tâm sự tớ thấy yên tâm hẳn.' },
        ],
      },
      {
        code: 'WB-CD07-L02',
        title: 'Nghe chép chính tả 5 câu bị động & cảm xúc',
        kind: 'dictation',
        questionNumbers: [6, 7, 8, 9, 10],
        introVi: 'Nghe và chép nguyên văn 5 câu trọng tâm Chủ đề 7.',
        lines: [
          { role: 'B', name: 'Câu 1', jp: '満員（まんいん）電車（でんしゃ）で 隣（となり）の 人（ひと）に 足（あし）を 踏（ふ）まれました。', vi: 'Trên tàu điện đông đúc tôi bị người bên cạnh dẫm lên chân.' },
          { role: 'A', name: 'Câu 2', jp: '毎日（まいにち） 復習（ふくしゅう）した のに、漢字（かんじ）の テストに 落（お）ちて がっかりしました。', vi: 'Rõ ràng ôn mỗi ngày thế mà trượt bài kiểm tra Kanji làm tôi thất vọng quá.' },
          { role: 'B', name: 'Câu 3', jp: 'うっかり 友達（ともだち）の マグカップを 落（お）として 割（わ）って しまいました。', vi: 'Tôi sơ ý làm rơi vỡ mất chiếc cốc của bạn.' },
          { role: 'A', name: 'Câu 4', jp: '日本語（にほんご）の 発音（はつおん）を 覚（おぼ）える のは とても 大切（たいせつ）だと 思（おも）います。', vi: 'Tôi nghĩ việc ghi nhớ phát âm tiếng Nhật rất quan trọng.' },
          { role: 'B', name: 'Câu 5', jp: '兄（あに）も ベトナムの 料理（りょうり）を 食（た）べたがって います。', vi: 'Anh trai tôi cũng đang rất muốn ăn món Việt Nam.' },
        ],
      },
      {
        code: 'WB-CD07-L03',
        title: 'JLPT 問題1 課題理解 · Chọn quà cưới & Sửa đồ hỏng',
        kind: 'jlpt-task',
        questionNumbers: [37, 38],
        introVi: 'Nghe hội thoại chọn quà cưới cho đồng nghiệp và sửa đồ.',
        lines: [
          { role: 'A', name: 'ケン', jp: '来月（らいげつ）の 鈴木（すずき）さんの 結婚（けっこん）パーティー、プレゼントは 何（なに）に する？カップは 割（わ）れやすいから 避（さ）けた ほうが いい かな。', vi: 'Tiệc cưới chị Suzuki tháng sau tặng gì nhỉ? Cốc dễ vỡ nên có lẽ nên tránh nhỉ.' },
          { role: 'B', name: 'ミン', jp: 'そうだね、鈴木（すずき）さんは 料理（りょうり）を 習（なら）いたがって いたから、きれい な フライパンか タオルに しようよ。今度（こんど）の 日曜日（にちようび）に デパートで 見（み）て みよう！', vi: 'Đúng đấy, chị ấy đang muốn học nấu ăn nên chọn chảo chống dính đẹp hoặc khăn tắm đi. Chủ Nhật này ra bách hóa xem thử nhé!' },
          { role: 'A', name: '女', jp: 'あ、コップが 落（お）ちて 割（わ）れちゃった。私（わたし） すぐ ほうきを 持（も）って 来（く）るから、ケンさんは 触（さわ）らないで 待（ま）って いて ね。', vi: 'Á, cái cốc rơi vỡ mất rồi. Để tớ lấy chổi ngay, Ken đừng chạm vào kẻo đứt tay nhé.' },
        ],
      },
      {
        code: 'WB-CD07-L04',
        title: 'JLPT 問題2 ポイント理解 · Nguyên nhân cãi nhau & Cảm xúc',
        kind: 'jlpt-point',
        questionNumbers: [39, 40],
        introVi: 'Nghe để nắm đúng nguyên nhân hiểu lầm giữa bạn bè.',
        lines: [
          { role: 'A', name: 'アキ', jp: '昨日（きのう） リンさんと けんかしたって 本当（ほんとう）？時間（じかん）に 遅（おく）れた から？', vi: 'Hôm qua nghe nói cậu cãi nhau với Linh thật à? Tại đến muộn giờ hẹn à?' },
          { role: 'B', name: 'ミン', jp: 'ううん、秘密（ひみつ）に して おいて ほしいと 言（い）われた ことを、うっかり ケンさんに 話（はな）しちゃった からなんだ。今朝（けさ） 謝（あやま）って 仲直（なかなお）り できたよ。', vi: 'Không, tại chuyện bạn ấy dặn giữ bí mật tớ lại lỡ kể cho Ken nghe mất tiêu. Sáng nay xin lỗi rồi làm lành được rồi.' },
          { role: 'A', name: '女', jp: 'わあ、ケンさん すごく うれしそうに 笑（わら）って いるね！', vi: 'Oa, Ken cười tươi trông vui thế kia!' },
          { role: 'B', name: '男', jp: '昨日（きのう） 駅（えき）に 忘（わす）れた 財布（さいふ）が、交番（こうばん）に 届（とど）けられて いて 無事（ぶじ）に 戻（もど）って 来（き）たんだって！', vi: 'Nghe bảo chiếc ví cậu ấy quên ở ga hôm qua được nộp đồn cảnh sát và lấy lại nguyên vẹn rồi đấy!' },
        ],
      },
      {
        code: 'WB-CD07-L05',
        title: 'JLPT 問題3 概要理解 · Chia sẻ về rắc rối hàng xóm & Bài học',
        kind: 'jlpt-summary',
        questionNumbers: [41, 42],
        introVi: 'Nghe câu chuyện tâm sự để nắm ý tổng quát.',
        lines: [
          { role: 'A', name: 'リン', jp: '昨日（きのう）、アルバイト先（さき）で 後輩（こうはい）が ミスを した のに、私（わたし）が 店長（てんちょう）に 叱（しか）られて 本当（ほんとう）に 悔（くや）しかったです。でも 帰（かえ）りに 後輩（こうはい）が 謝（あやま）って くれた ので 許（ゆる）しました。', vi: 'Hôm qua ở chỗ làm thêm rõ ràng đàn em làm sai thế mà tôi lại bị quản lý mắng oan ấm ức lắm. Nhưng lúc về bạn ấy xin lỗi chân thành nên tôi đã bỏ qua.' },
          { role: 'B', name: 'ケン', jp: '日本（にほん）へ 来（き）た とき、電車（でんしゃ）で 隣（となり）の 人（ひと）に 寝（ね）られて 肩（かた）が 重（おも）くなったり、雨（あめ）に 降（ふ）られたり 驚（おどろ）く ことが 多（おお）かったですが、今（いま）は 懐（なつ）かしい 思（おも）い出（で）です。', vi: 'Hồi mới sang Nhật hay gặp chuyện bị người ngồi cạnh ngủ gật tựa vai hay bị dính mưa nhưng giờ thành kỷ niệm đáng nhớ hết rồi.' },
        ],
        questionJp: '41番：リンさんの 気持（きも）ちは どう 変（か）わりましたか。／ 42番：ケンさんは 昔（むかし）の ことを どう 思（おも）って いますか。',
        questionVi: 'Câu 41: Tâm trạng Linh thay đổi thế nào? / Câu 42: Ken nghĩ gì về kỷ niệm cũ?',
      },
      {
        code: 'WB-CD07-L06',
        title: 'JLPT 問題4 発話表現 · Xin lỗi & Xin phép nhẹ nhàng',
        kind: 'jlpt-utterance',
        questionNumbers: [43, 44],
        introVi: 'Nghe 3 lựa chọn (1, 2, 3) cho mỗi tình huống giữa bạn bè.',
        lines: [
          { role: 'A', name: 'Câu 43', jp: '1: 大切（たいせつ）な カップを 割（わ）って しまって 本当（ほんとう）に ごめん。 2: カップを あげましょう。 3: カップが 割（わ）れて よかった。', vi: '1: Tớ lỡ làm vỡ mất chiếc cốc quý của cậu, thật sự xin lỗi nhé. / 2: Tặng bạn cốc nhé. / 3: May mà vỡ.' },
          { role: 'B', name: 'Câu 44', jp: '1: この ペンを 少（すこ）し 使（つか）っても かまいませんか。 2: ペンを 壊（こわ）して ください。 3: いいえ、ペンは だめです。', vi: '1: Tôi dùng cây bút này một chút có sao không ạ? / 2: Hãy làm hỏng bút. / 3: Không, bút hỏng rồi.' },
        ],
      },
      {
        code: 'WB-CD07-L07',
        title: 'JLPT 問題5 即時応答 · Phản xạ cảm xúc & bị động',
        kind: 'jlpt-response',
        questionNumbers: [45, 46],
        introVi: 'Nghe câu hỏi và 3 đáp án 1, 2, 3.',
        lines: [
          { role: 'A', name: 'Câu 45', jp: 'どう したんですか。とても 悲（かな）しそうな 顔（かお）ですね。… 1: 昨日（きのう） 自転車（じてんしゃ）を 盗（ぬす）まれて がっかりして いるんです。 2: はい、自転車（じてんしゃ）を あげました。 3: いいえ、かまいません。', vi: 'Sao thế, mặt buồn vậy? (1. Hôm qua bị trộm mất xe đạp nên đang buồn ạ / 2. Vâng đã tặng xe / 3. Không sao)' },
          { role: 'B', name: 'Câu 46', jp: 'エアコンを つけっぱなしに しても かまいませんか。… 1: ええ、全（まった）く かまいませんよ。 2: はい、叱（しか）られました。 3: いいえ、ついて います。', vi: 'Để điều hòa bật nguyên vậy có sao không? (1. Ừ chẳng sao cả đâu / 2. Bị mắng rồi / 3. Đang bật)' },
        ],
      },
    ],
    questions: [
      clozeQ('wb-cd07', 1, 'WB-CD07-L01', '1', '降（ふ）られた', 'Bị động chịu phiền (thời tiết): 雨に降られた.', ['ふられた']),
      clozeQ('wb-cd07', 2, 'WB-CD07-L01', '2', 'のに', 'Trái kỳ vọng ("Rõ ràng đã chạy hết sức thế mà"): 〜のに.'),
      clozeQ('wb-cd07', 3, 'WB-CD07-L01', '3', '叱（しか）られた', 'Bị quản lý mắng: 店長に 叱られた.', ['しかられた']),
      clozeQ('wb-cd07', 4, 'WB-CD07-L01', '4', 'かまいませんか', 'Xin phép lịch sự: 〜ても かまいませんか (có sao không?).'),
      clozeQ('wb-cd07', 5, 'WB-CD07-L01', '5', '安心（あんしん）した', 'Yên tâm: 安心した.', ['あんしんした']),
      dictQ('wb-cd07', 6, 'WB-CD07-L02', '1', '満員（まんいん）電車（でんしゃ）で 隣（となり）の 人（ひと）に 足（あし）を 踏（ふ）まれました。', '迷惑の受身: N に 部 phận を V-られ.'),
      dictQ('wb-cd07', 7, 'WB-CD07-L02', '2', '毎日（まいにち） 復習（ふくしゅう）した のに、漢字（かんじ）の テストに 落（お）ちて がっかりしました。', '〜のに + 〜て (nguyên nhân cảm xúc).'),
      dictQ('wb-cd07', 8, 'WB-CD07-L02', '3', 'うっかり 友達（ともだち）の マグカップを 落（お）として 割（わ）って しまいました。', 'Tha động từ 落とす・割る.'),
      dictQ('wb-cd07', 9, 'WB-CD07-L02', '4', '日本語（にほんご）の 発音（はつおん）を 覚（おぼ）える のは とても 大切（たいせつ）だと 思（おも）います。', 'Danh từ hóa động từ bằng の.'),
      dictQ('wb-cd07', 10, 'WB-CD07-L02', '5', '兄（あに）も ベトナムの 料理（りょうり）を 食（た）べたがって います。', 'Mong muốn của ngôi thứ 3: V(bỏ ます) + たがっています.'),
      conjQ('wb-cd07', 11, '褒（ほ）めます / 叱（しか）ります / 踏（ふ）みます', 'Chia sang Thể bị động (受身形 · dạng ます)', '褒（ほ）められます ／ 叱（しか）られます ／ 踏（ふ）まれます', 'II: bỏ る+られます; I: cột あ+れます.'),
      conjQ('wb-cd07', 12, '壊（こわ）れます vs 壊（こわ）します / 割（わ）れます vs 割（わ）ります', 'Điền đúng Tự / Tha động từ: コップが ___ ／ コップを ___', '割（わ）れます ／ 割（わ）ります', 'Tự động từ dùng với が (tự vỡ); Tha động từ dùng với を (ai làm vỡ).'),
      conjQ('wb-cd07', 13, '行（い）きたい / 飲（の）みたい (ngôi thứ 3)', 'Chuyển sang 「〜たがっています」 mô tả người khác', '行（い）きたがって います ／ 飲（の）みたがって います', 'Bỏ い ở たい + がっています.'),
      conjQ('wb-cd07', 14, '高（たか）い / 静（しず）か(な) / 雨（あめ）', 'Kết hợp chuẩn với 「〜のに」', '高（たか）い のに ／ 静（しず）かな のに ／ 雨（あめ）な のに', 'Chú ý: な-Adj và Danh từ giữ な trước のに.'),
      transQ('wb-cd07', 15, 'Trên tàu điện tôi đã bị dẫm chân, khi xuống ga lại còn bị mưa tạt ướt nữa.', '電車（でんしゃ）の 中（なか）で 足（あし）を 踏（ふ）まれた 上（うえ）に、駅（えき）を 降（お）りた とき 雨（あめ）に 降（ふ）られました。', 'Bị động chịu phiền 迷惑の受身.'),
      transQ('wb-cd07', 16, 'Rõ ràng đã hẹn gặp lúc 3 giờ mà anh Ken mãi vẫn chưa đến.', '3時（さんじ）に 会（あ）う 約束（やくそく）を した のに、ケンさんは まだ 来（き）ません。', 'Dùng 〜のに tỏ ý ngạc nhiên/trách nhẹ.'),
      transQ('wb-cd07', 17, 'Nghe tin bạn thân đỗ kỳ thi N4 tôi vui lắm.', '親友（しんゆう）が N4の 試験（しけん）に 合格（ごうかく）した と 聞（き）いて、とても うれしかったです。', 'Cảm xúc + nguyên nhân bằng thể て.'),
      transQ('wb-cd07', 18, 'Việc nhớ tất cả các quy định ở Nhật ban đầu khá vất vả đấy nhỉ.', '日本（にほん）の ルールを 全部（ぜんぶ） 覚（おぼ）える のは、最初（さいしょ） なかなか 大変（たいへん）ですね。', 'Danh từ hóa hành động bằng の.'),
      readPracQ(
        'wb-cd07',
        19,
        'Tại sao chị Hoa gửi tin nhắn xin lỗi bạn Ken hôm nay, và chị ấy muốn đổi lịch hẹn sang mấy giờ thứ Bảy?',
        'レポートを 書（か）き直（なお）す ため 急（きゅう）に 用事（ようじ）が できた から · 土曜日（どようび） 午後（ごご） 2時（にじ）',
        'Trong tin nhắn LINE, Hoa xin lỗi vì giảng viên yêu cầu sửa lại báo cáo gấp nên xin lùi hẹn ăn tối sang 2 giờ chiều thứ Bảy.',
        {
          title: 'Tin nhắn thực tế · Tin nhắn LINE dời lịch hẹn với bạn Nhật',
          bodyJp:
            'ケンさん、ごめんなさい！\n今日（きょう）の 夜（よる） 6時（ろくじ）に 駅（えき）の 前（まえ）で 会（あ）う 約束（やくそく）を して いた のに、急（きゅう）に 先生（せんせい）から 連絡（れんらく）が 来（き）て、明日（あした）までに 発表（はっぴょう）の レポートを 書（か）き直（なお）さなければ ならなく なりました。\n本当（ほんとう）に 悪（わる）いんですが、今日（きょう）の 晩（ばん）ご飯（はん）は 今週（こんしゅう）の 土曜日（どようび） 午後（ごご） 2時（にじ）に 変（か）えて もらえませんか。もし 都合（つごう）が 悪（わる）かったら、別（べつ）の 日（ひ）を 教（おし）えて くださいね。',
          bodyVi:
            'Ken ơi, xin lỗi cậu nhiều! Rõ ràng đã hẹn gặp trước ga lúc 6 giờ tối nay, vậy mà cô giáo vừa báo gấp rằng mình phải viết lại báo cáo thuyết trình trước ngày mai. Thật ngại quá, cậu đổi bữa tối hôm nay sang 2 giờ chiều thứ Bảy tuần này giúp mình được không? Nếu hôm đó không tiện thì báo lại ngày khác nhé.',
        },
        ['レポートを書き直すから · 土曜日 午後2時'],
      ),
      readPracQ(
        'wb-cd07',
        20,
        'Chị Hoa cần hoàn thành báo cáo trước lúc nào và nếu thứ Bảy bạn Ken bận thì chị đề nghị thế nào?',
        '明日（あした）まで · 別（べつ）の 日（ひ）を 教（おし）えて もらう',
        'Tin nhắn ghi hạn chót báo cáo là ngày mai (明日まで), và nếu thứ Bảy không tiện thì hãy báo lại một ngày khác.',
        {
          title: 'Tin nhắn thực tế · Tin nhắn LINE dời lịch hẹn với bạn Nhật',
          bodyJp:
            'ケンさん、ごめんなさい！\n今日（きょう）の 夜（よる） 6時（ろくじ）に 駅（えき）の 前（まえ）で 会（あ）う 約束（やくそく）を して いた のに、急（きゅう）に 先生（せんせい）から 連絡（れんらく）が 来（き）て、明日（あした）までに 発表（はっぴょう）の レポートを 書（か）き直（なお）さなければ ならなく なりました。\n本当（ほんとう）に 悪（わる）いんですが、今日（きょう）の 晩（ばん）ご飯（はん）は 今週（こんしゅう）の 土曜日（どようび） 午後（ごご） 2時（にじ）に 変（か）えて もらえませんか。もし 都合（つごう）が 悪（わる）かったら、別（べつ）の 日（ひ）を 教（おし）えて くださいね。',
          bodyVi:
            'Ken ơi, xin lỗi cậu nhiều! Rõ ràng đã hẹn gặp trước ga lúc 6 giờ tối nay, vậy mà cô giáo vừa báo gấp rằng mình phải viết lại báo cáo thuyết trình trước ngày mai. Thật ngại quá, cậu đổi bữa tối hôm nay sang 2 giờ chiều thứ Bảy tuần này giúp mình được không? Nếu hôm đó không tiện thì báo lại ngày khác nhé.',
        },
        ['明日まで · 別の日を教えてもらう'],
      ),
      // Khu B · 16 Mondai JLPT (21..46)
      jlptQ('wb-cd07', 21, 'jlpt-kanji-read', 'Khu B · 文字・語彙 問題1 漢字読み', '昨日（きのう） 親友（しんゆう）と <u>仲直り</u>して 安心（あんしん）しました。', ['なかなおり', 'ちゅうなおり', 'なかなおし', 'なかおり'], 0, '仲直り đọc là なかなおり (làm lành sau mâu thuẫn).'),
      jlptQ('wb-cd07', 22, 'jlpt-kanji-write', 'Khu B · 文字・語彙 問題2 表記', 'その ニュースを 聞（き）いて、とても <u>おどろき</u>ました。', ['驚き', '怒り', '泣き', '笑い'], 0, 'おどろく = 驚く (ngạc nhiên, giật mình).'),
      jlptQ('wb-cd07', 23, 'jlpt-vocab-context', 'Khu B · 文字・語彙 問題3 文脈規定', '誰（だれ）にも 言（い）わない で ほしいと 言（い）った のに、友達（ともだち）が 私（わたし）の （　　）を 話（はな）して しまいました。', ['秘密（ひみつ）', 'お土産（みやげ）', '予定（よてい）', '領収書（りょうしゅうしょ）'], 0, '秘密（ひみつ）= bí mật.'),
      jlptQ('wb-cd07', 24, 'jlpt-synonym', 'Khu B · 文字・語彙 問題4 言い換え類義', '突然（とつぜん）の 連絡（れんらく）で 本当（ほんとう）に <u>びっくりしました</u>。', ['安心（あんしん）しました', '驚（おどろ）きました', 'がっかりしました', '恥（は）ずかしく なりました'], 1, 'びっくりする = 驚く (bất ngờ, giật mình).'),
      jlptQ('wb-cd07', 25, 'jlpt-usage', 'Khu B · 文字・語彙 問題5 用法', 'Chọn câu dùng ĐÚNG từ 「うらやましい」:', [
        '留学（りゅうがく）の チャンスが ある 友達（ともだち）が 本当（ほんとう）に うらやましいです。',
        'この カバンは うらやましい 5,000円（えん）です。',
        '駅（えき）へ うらやましく 歩（ある）きます。',
        'お腹（なか）が 痛（いた）くて うらやましいです。',
      ], 0, 'うらやましい = ghen tị, ngưỡng mộ ai đó có điều tốt.'),
      jlptQ('wb-cd07', 26, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', '傘（かさ）を 持（も）って 出（で）かけなかった ので、帰り（かえり）に 雨（あめ）に （　　）。', ['降（ふ）りました', '降（ふ）らせました', '降（ふ）られました', '降（ふ）って ありました'], 2, 'Bị dính mưa khó chịu: 雨に降られました.'),
      jlptQ('wb-cd07', 27, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', '毎日（まいにち） 漢字（かんじ）を （　　） のが 大変（たいへん）です。', ['覚（おぼ）え', '覚（おぼ）える', '覚（おぼ）えて', '覚（おぼ）えよう'], 1, 'Trước danh từ hóa の dùng thể thông thường (đây là từ điển: 覚えるのが).'),
      jlptQ('wb-cd07', 28, 'jlpt-grammar-star', 'Khu B · 文法 問題2 文の文法2 (★)', 'この 仕事（しごと）は ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ て います。', ['とても', '簡単（かんたん）な', 'のに', 'みんな 嫌（いや）がっ'], 2, 'Thứ tự đúng: [とても] [簡単な] [★ のに] [みんな 嫌がっ] ています (Công việc này rõ ràng rất đơn giản thế mà mọi người đều ngại làm).'),
      jlptQ('wb-cd07', 29, 'jlpt-grammar-star', 'Khu B · 文法 問題2 文の文法2 (★)', '子どもは ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ 泣（な）いて いました。', ['壊（こわ）れて', 'おもちゃが', '大事（だいじ）な', '悲（かな）しくて'], 0, 'Thứ tự: [大事な] [おもちゃが] [★ 壊れて] [悲しくて] 泣いていました (Đứa bé buồn vì đồ chơi quý bị hỏng mà khóc).'),
      jlptQ('wb-cd07', 30, 'jlpt-grammar-passage', 'Khu B · 文法 問題3 文章の文法', 'Điền ô ( 30 ) trong đoạn văn:', ['笑（わら）った', '笑（わら）われ', '笑（わら）わせて', '笑（わら）われた'], 1, 'Bị mọi người cười vào mặt nên xấu hổ: 笑われて.', {
        passage: {
          title: 'Đoạn văn · Chuyện nhầm lẫn ở lớp',
          bodyJp: '昨日（きのう） 教室（きょうしつ）へ 来（く）る とき、左右（さゆう） 別（べつ）の 靴下（くつした）を 履（は）いて きて しまいました。友達（ともだち）に 見（み）つけられて （ 30 ）、とても 恥（は）ずかしかったです。でも 親切（しんせつ）な 友達（ともだち）が 「気に（きに）しなくて （ 31 ） よ」と 言って くれました。',
          bodyVi: 'Hôm qua lúc tới lớp tôi lỡ đi nhầm hai chiếc tất khác màu. Bị bạn phát hiện cười cho một trận, xấu hổ quá đi. Nhưng bạn tốt bụng bảo "Chẳng sao đâu".',
        },
      }),
      jlptQ('wb-cd07', 31, 'jlpt-grammar-passage', 'Khu B · 文法 問題3 文章の文法', 'Điền ô ( 31 ) trong đoạn văn ở trên:', ['かまいません', 'かまいます', 'いけません', 'なりません'], 0, '気にしなくて(も) かまいません / いいですよ: chẳng sao cả đâu.'),
      jlptQ('wb-cd07', 32, 'jlpt-read-short', 'Khu B · 読解 問題4 内容理解（短文）', 'ケンさんは どうして ほっと しましたか。', ['新（あたら）しい 自転車（じてんしゃ）を 安（やす）く 買（か）えた から', 'なくした と 思（おも）った カメラが 交番（こうばん）に 届（とど）けられて いて、無事（ぶじ） 戻（もど）った から', 'テストで 100点（てん）を 取（と）った から', '雨（あめ）が 急（きゅう）に やんだ から'], 1, 'Chiếc máy ảnh tưởng mất đã được người tốt nhặt nộp đồn cảnh sát gần công viên.', {
        passage: {
          title: 'Bài đọc ngắn 1 · Chuyện may mắn ở Nhật',
          bodyJp:
            '先週（せんしゅう）の 日曜日（にちようび）、駅（えき）の 近く（ちかく）の 公園（こうえん）で 友達（ともだち）と 写真（しゃしん）を 撮（と）った あと、うっかり ベンチに 大切（たいせつ）な カメラを 忘（わす）れて しまいました。\n家（いえ）に 帰（かえ）って 気（き）づいた ときは 本当（ほんとう）に 青（あお）く なりました。もう 戻（もど）らない だろう と 思（おも）って、だめもとで 公園（こうえん）の 横（よこ）の 交番（こうばん）へ 聞（き）きに 行（い）ったら、親切（しんせつ）な 人（ひと）が すぐ 届（とど）けて くれて いました。無事（ぶじ）に 戻（もど）って 来（き）て 心（こころ）から 安心（あんしん）しました。',
          bodyVi:
            'Chủ Nhật tuần trước sau khi chụp ảnh cùng bạn ở công viên gần ga, tôi lỡ quên chiếc máy ảnh quý trên ghế băng. Lúc về nhà mới phát hiện ra, mặt tái mét. Nghĩ chắc chẳng tìm lại được đâu nhưng vẫn thử ra đồn cảnh sát cạnh công viên hỏi thì hóa ra có người tốt nhặt được nộp ngay từ sớm rồi. Máy về tay bình an khiến tôi nhẹ nhõm từ tận đáy lòng.',
        },
      }),
      jlptQ('wb-cd07', 33, 'jlpt-read-short', 'Khu B · 読解 問題4 内容理解（短文）', '日本語（にほんご）で 「また 遊（あそ）びましょう」と 言（い）われた とき、注意（ちゅうい）した ほうが いい ことは 何（なん）ですか。', ['必（かなら）ず 明日（あした）の 午前（ごぜん） 9時（くじ）に 会（あ）う と いう 意味（いみ）だ', 'あいさつの 言葉（ことば）として 使（つか）われる ことも 多（おお）い ので、本当（ほんとう）に 会（あ）いたい ときは 具体的な（ぐたいてきな） 日時（にちじ）を 確認（かくにん）する のが いい', '怒（おこ）って いる ときの 表現（ひょうげん）だ', '目上（めうえ）の 先生（せんせい）に しか 使（つか）えない'], 1, 'Trong giao tiếp Nhật, câu chào tạm biệt mang tính xã giao; muốn hẹn thật cần hỏi lại ngày giờ cụ thể.', {
        passage: {
          title: 'Bài đọc ngắn 2 · Hiểu đúng câu nói lịch sự của bạn Nhật',
          bodyJp:
            '日本（にほん）の 友達（ともだち）と 別（わか）れる とき、「今度（こんど）、また ご飯（はん）に 行（い）きましょうね」と 言（い）われた ことが ありませんか。\n最初（さいしょ）、私（わたし）は 本当（ほんとう）に 約束（やくそく）した のだと 思（おも）って ずっと 連絡（れんらく）を 待（ま）って いました。でも 後（あと）で 先輩（せんぱい）に 聞（き）いたら、これは 「さようなら」と 同（おな）じ ような あいさつ の 言葉（ことば）と して 使（つか）う ことも 多（おお）い そうです。本当（ほんとう）に 会（あ）いたい ときは、自分（じぶん）から 「来週（らいしゅう）の 土曜日（どようび）はどうですか」と 聞（き）く ほうが いいと 分（わ）かりました。',
          bodyVi:
            'Khi chia tay bạn Nhật, bạn đã bao giờ nghe câu "Lần tới mình đi ăn cơm nhé" chưa? Ban đầu tôi tưởng hẹn thật nên cứ chờ mãi. Nhưng sau hỏi đàn anh mới biết đó thường chỉ là câu chào xã giao giống lời tạm biệt. Nếu thật sự muốn gặp, tự mình chủ động hỏi cụ thể "Thứ Bảy tuần sau thì sao?" sẽ hay hơn nhiều.',
        },
      }),
      jlptQ('wb-cd07', 34, 'jlpt-read-mid', 'Khu B · 読解 問題5 内容理解（中文）', '筆者（ひっしゃ）は 友達（ともだち）の マグカップを 割（わ）った とき、どう して 悲（かな）しく なりましたか。', ['すぐ 新（あたら）しいのを 買（か）った のに 怒（おこ）られた から', '最初（さいしょ） とっさに 嘘（うそ）を ついて しまい、後（あと）で 自分（じぶん）が 情（なさ）けなく なった から', '誰（だれ）も 助（たす）けて くれなかった から', '店長（てんちょう）に 叱（しか）られた から'], 1, 'Hoảng sợ lỡ buột miệng nói dối do mèo làm rơi, rồi về nhà tự thấy dằn vặt thất vọng về bản thân.', {
        passage: {
          title: 'Bài đọc trung bình · Giá trị của lời xin lỗi chân thành',
          bodyJp:
            '先月（せんげつ）の 週末（しゅうまつ）、仲（なか）のいい 友達（ともだち）の ミカさんの 部屋（へや）へ 遊（あそ）びに 行（い）きました。二人（ふたり）で 楽し（たのし）く おしゃべりしながら コーヒーを 飲（の）んで いた とき、私（わたし）は うっかり 手（て）が 滑（すべ）って、ミカさんが 大切（たいせつ）に して いた 白（しろ）い マグカップを 床（ゆか）に 落（お）として 割（わ）って しまいました。\nその カップは お母（かあ）さんからの 誕生日（たんじょうび） プレゼントだった ので、私（わたし）は 怒（おこ）られる のが 怖（こわ）く なりました。それで とっさに 「あ、テーブルの 猫（ねこ）が 落（お）とした みたい」と 嘘（うそ）を ついて しまった のです。\nでも 家（いえ）へ 帰（かえ）って から、大事（だいじ）な 友達（ともだち）に 嘘（うそ）を ついた 自分（じぶん）に とても がっかりして 悲（かな）しく なりました。次の（つぎの） 日（ひ）、街（まち）で 同（おな）じ 店（みせ）を 探（さが）して 新（あたら）しい カップを 買（か）い、勇気（ゆうき）を 出（だ）して 「昨日（きのう）は 本当（ほんとう）は 私（わたし）が 割（わ）った んです。ごめんなさい」と 正直（しょうじき）に 謝（あやま）りに 行（い）きました。ミカさんは 驚（おどろ）いた あと、優（やさ）しく 笑（わら）って 「正直（しょうじき）に 言（い）って くれて うれしい」と 許（ゆる）して くれ、無事（ぶじ）に 仲直（なかなお）り できて 心（こころ）から ほっと しました。',
          bodyVi:
            'Cuối tuần tháng trước tôi qua phòng cô bạn thân Mika chơi. Lúc hai đứa đang vui vẻ trò chuyện uống cà phê, tôi lỡ trượt tay làm rơi vỡ chiếc cốc trắng mà Mika rất quý. Vì đó là quà sinh nhật của mẹ Mika nên tôi hoảng sợ bị giận, buột miệng nói dối: "À hình như con mèo trên bàn làm rơi đấy". Nhưng về đến nhà, tôi rất thất vọng và buồn vì bản thân đã nói dối bạn thân. Hôm sau tôi tìm đúng cửa hàng mua lại chiếc cốc giống hệt, lấy hết can đảm sang nhận lỗi thẳng thắn. Mika thoáng ngạc nhiên rồi mỉm cười bảo "Mình rất vui vì cậu đã nói thật" và tha lỗi cho tôi, hai đứa làm lành khiến tôi nhẹ nhõm từ tận đáy lòng.',
        },
      }),
      jlptQ('wb-cd07', 35, 'jlpt-read-mid', 'Khu B · 読解 問題5 内容理解（中文）', 'ミカさんは 筆者（ひっしゃ）が 正直（しょうじき）に 謝（あやま）った とき、どう 反応（はんのう）しましたか。', ['怒（おこ）って 部屋（へや）から 追（お）い出（だ）しました', '「正直（しょうじき）に 言（い）って くれて うれしい」と 笑（わら）って 許（ゆる）して くれました', '1週間（いっしゅうかん） 口（くち）を ききませんでした', 'お金（かね）で 返（かえ）して ほしい と 言（い）いました'], 1, 'Cuối đoạn 3: Mika mỉm cười hiền lành nói vui vì bạn đã nói thật và tha thứ ngay.'),
      jlptQ('wb-cd07', 36, 'jlpt-read-info', 'Khu B · 読解 問題6 情報検索', 'Bốn người bạn muốn tặng chị Suzuki quà cưới không dễ vỡ, chị ấy thích tập nấu ăn và cả nhóm góp ngân sách tối đa 5,500 yên. Chọn quà nào?', ['A · Bộ tách cà phê sứ (4,500đ)', 'B · Chảo chống dính & Tạp dề vải (5,200đ)', 'C · Bình hoa thủy tinh thủ công (3,800đ)', 'E · Bộ dao nhà bếp & Thớt gỗ cao cấp (7,800đ)'], 1, 'Chảo & tạp dề giá 5,200 yên (<= 5,500), không lo vỡ, hợp nấu ăn (Quà E vượt ngân sách 5,500đ).', {
        passage: {
          title: 'Danh sách gợi ý quà tặng mừng cưới (お祝いリスト)',
          bodyJp: '結婚（けっこん） お祝（いわ）い プレゼント 候補（こうほ）',
          bodyVi: 'Danh sách các lựa chọn quà tặng kèm giá và đặc điểm.',
          tableRows: [
            ['A · Bộ tách cà phê gốm sứ', '4,500 yên · Đồ gốm dễ vỡ · Trang trí/Uống trà'],
            ['B · Chảo chống dính & Tạp dề vải', '5,200 yên · Không thể vỡ · Nấu ăn hàng ngày'],
            ['C · Bình hoa thủy tinh thủ công', '3,800 yên · Thủy tinh dễ vỡ · Cắm hoa'],
            ['D · Đồng hồ treo tường gỗ', '5,000 yên · Không vỡ · Trang trí phòng khách'],
            ['E · Bộ dao bếp & Thớt gỗ cao cấp', '7,800 yên · Không vỡ · Nấu ăn'],
            ['※ Ghi chú văn hóa', 'Quà mừng cưới ở Nhật thường tránh đồ gốm/thủy tinh dễ vỡ (割れる) vì kiêng mang ý chia lìa.'],
          ],
        },
      }),
      jlptQ('wb-cd07', 37, 'jlpt-listen-task', 'Khu B · 聴解 問題1 課題理解', '二人（ふたり）は 日曜日（にちようび）に デパートで 何（なに）を 見（み）て みますか。', ['コーヒーカップ', 'きれい な フライパンか タオル', '傘（かさ）', '時計（とけい）'], 1, 'Chị Suzuki thích học nấu ăn và tránh đồ dễ vỡ nên xem chảo hoặc khăn tắm.', { trackCode: 'WB-CD07-L03' }),
      jlptQ('wb-cd07', 38, 'jlpt-listen-task', 'Khu B · 聴解 問題1 課題理解', 'コップが 割（わ）れた とき、ケンさんは 何（なに）を しますか。', ['手（て）で ガラスを 拾（ひろ）います', '触（さわ）らないで 待（ま）って います', 'ほうきを 買（か）いに 行（い）きます', '部屋（へや）を 出（で）ます'], 1, 'Bạn nữ dặn không chạm vào (触らないで待っていて) để bạn đi lấy chổi.', { trackCode: 'WB-CD07-L03' }),
      jlptQ('wb-cd07', 39, 'jlpt-listen-point', 'Khu B · 聴解 問題2 ポイント理解', 'ミンさんと リンさんが けんかした 理由（りゆう）は 何（なん）ですか。', ['時間（じかん）に 遅（おく）れた から', '秘密（ひみつ）を ケンさんに 話（はな）してしまった から', 'お皿（さら）を 割（わ）った から', '電話（でんわ）に 出（で）なかった から'], 1, 'Lỡ kể bí mật của Linh cho Ken.', { trackCode: 'WB-CD07-L04' }),
      jlptQ('wb-cd07', 40, 'jlpt-listen-point', 'Khu B · 聴解 問題2 ポイント理解', 'ケンさんは どうして うれしそうに 笑（わら）って いますか。', ['試験（しけん）に 合格（ごうかく）した から', '駅（えき）に 忘（わす）れた 財布（さいふ）が 無事（ぶじ）に 戻（もど）って 来（き）た から', 'デートに 誘（さそ）われた から', 'プレゼントを もらった から'], 1, 'Tìm lại được ví đánh rơi từ đồn cảnh sát.', { trackCode: 'WB-CD07-L04' }),
      jlptQ('wb-cd07', 41, 'jlpt-listen-summary', 'Khu B · 聴解 問題3 概要理解', 'Nghe tâm sự của Linh và chọn đáp án đúng.', ['最初（さいしょ） 叱（しか）られて 悔（くや）しかったが、後輩（こうはい）が 謝（あやま）って くれて 許（ゆる）した', 'ずっと 怒（おこ）って 店長（てんちょう）と けんかした', 'アルバイトを やめた', '自分（じぶん）が お皿（さら）を 割（わ）った'], 0, 'Ban đầu ấm ức vì bị mắng oan, sau hậu bối xin lỗi nên tha thứ.', { trackCode: 'WB-CD07-L05', hidePromptOnPdf: true }),
      jlptQ('wb-cd07', 42, 'jlpt-listen-summary', 'Khu B · 聴解 問題3 概要理解', 'Nghe Ken kể chuyện cũ và chọn nhận xét đúng.', ['今（いま）も とても 嫌（いや）な 記憶（きおく）だ', '昔（むかし）の 驚（おどろ）いた ことも 今（いま）は 懐（なつ）かしい 思（おも）い出（で）だ', '電車（でんしゃ）に 二度（にど）と 乗（の）らない', '雨（あめ）が 好（す）きだ'], 1, 'Mọi sự cố ngày xưa giờ thành kỷ niệm đáng nhớ (懐かしい思い出).', { trackCode: 'WB-CD07-L05', hidePromptOnPdf: true }),
      jlptQ('wb-cd07', 43, 'jlpt-listen-utterance', 'Khu B · 聴解 問題4 発話表現', 'Tình huống: Bạn lỡ làm rơi vỡ chiếc cốc yêu thích của bạn thân và nói lời xin lỗi. [➔ Bạn]', ['1. 大切なカップを割ってしまって 本当にごめん。', '2. カップをあげましょう。', '3. カップが割れてよかった。'], 0, 'Nhận lỗi chân thành bằng 〜てしまってごめん.', { trackCode: 'WB-CD07-L06', hideOptionsOnPdf: true, subPrompt: 'Phòng bạn thân · ➔ Bạn xin lỗi vì làm vỡ cốc' }),
      jlptQ('wb-cd07', 44, 'jlpt-listen-utterance', 'Khu B · 聴解 問題4 発話表現', 'Tình huống: Bạn muốn mượn tạm cây bút trên bàn của người khác. [➔ Bạn]', ['1. このペンを少し使っても かまいませんか。', '2. ペンを壊してください。', '3. いいえ、ペンはだめです。'], 0, 'Xin phép lịch sự bằng 〜てもかまいませんか.', { trackCode: 'WB-CD07-L06', hideOptionsOnPdf: true, subPrompt: 'Tại bàn học · ➔ Bạn xin phép dùng nhờ bút' }),
      jlptQ('wb-cd07', 45, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', 'どうしたんですか。とても悲しそうな顔ですね。', ['1. 昨日 自転車を盗まれて がっかりしているんです。', '2. はい、自転車をあげました。', '3. いいえ、かまいません。'], 0, 'Trả lời lý do buồn bằng bị động chịu thiệt hại.', { trackCode: 'WB-CD07-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
      jlptQ('wb-cd07', 46, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', 'エアコンをつけっぱなしにしても かまいませんか。', ['1. ええ、全くかまいませんよ。', '2. はい、叱られました。', '3. いいえ、ついています。'], 0, 'Đáp lại đồng ý lời xin phép 〜てもかまいませんか.', { trackCode: 'WB-CD07-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
    ],
  },

  // =====================================================================
  // WB-CD08 · N4 CHỦ ĐỀ 8: DU LỊCH, KẾ HOẠCH & TƯƠNG LAI (46 câu)
  // =====================================================================
  {
    id: 'wb-cd08',
    group: 'n4-topic',
    level: 'N4',
    badge: 'N4 Chủ đề 8',
    title: 'N4 Chủ đề 8 · Du lịch, Đặt phòng & Dự định tương lai',
    subtitle: '意向形・〜ようと思う, 〜つもり, 〜予定, 〜ために, Vのに使う/便利, 〜ば〜ほど, 〜ほど〜ない',
    unitRefs: ['cd08'],
    estimatedMinutes: 50,
    tracks: [
      {
        code: 'WB-CD08-L01',
        title: 'Lên lịch đi Kyoto & trao đổi định hướng học lên đại học (Cloze)',
        kind: 'cloze',
        questionNumbers: [1, 2, 3, 4, 5],
        introVi: 'Nghe kế hoạch chuyến đi Kyoto và dự định tương lai, điền 5 cụm còn thiếu.',
        clozeLines: [
          { role: 'A', name: 'ケン', jpWithBlanks: '来月（らいげつ）の 連休（れんきゅう）、みんなで 京都（きょうと）へ ［ 1 ］ よ！', vi: 'Kỳ nghỉ tháng sau cả nhóm cùng đi Kyoto nhé!' },
          { role: 'B', name: 'ミン', jpWithBlanks: 'いいね！和室（わしつ）の 旅館（りょかん）に 泊（と）まろうと ［ 2 ］。', vi: 'Hay đấy! Tớ định nghỉ tại lữ quán phòng kiểu Nhật đấy.' },
          { role: 'A', name: 'ケン', jpWithBlanks: 'お金（かね）を 節約（せつやく）する ［ 3 ］、早（はや）めに 予約（よやく）する つもりだよ。', vi: 'Để tiết kiệm chi phí, tớ định đặt phòng từ sớm đấy.' },
          { role: 'B', name: 'ミン', jpWithBlanks: '早（はや）ければ 早（はや）い ［ 4 ］、料金（りょうきん）が 安（やす）く なるもんね。', vi: 'Càng sớm thì giá càng rẻ mà nhỉ.' },
          { role: 'A', name: 'ケン', jpWithBlanks: 'この ガイドブックは 観光（かんこう）ルートを 調（しら）べる ［ 5 ］ とても 便利（べんり）だよ。', vi: 'Cuốn sách hướng dẫn này rất tiện để tra tuyến tham quan đấy.' },
        ],
        lines: [
          { role: 'A', name: 'ケン', jp: '来月（らいげつ）の 連休（れんきゅう）、みんなで 京都（きょうと）へ 行（い）こう よ！', vi: 'Kỳ nghỉ tháng sau cả nhóm cùng đi Kyoto nhé!' },
          { role: 'B', name: 'ミン', jp: 'いいね！和室（わしつ）の 旅館（りょかん）に 泊（と）まろうと 思（おも）って いるんだ。', vi: 'Hay đấy! Tớ định nghỉ tại lữ quán phòng kiểu Nhật đấy.' },
          { role: 'A', name: 'ケン', jp: 'お金（かね）を 節約（せつやく）する ために、早（はや）めに 予約（よやく）する つもりだよ。', vi: 'Để tiết kiệm chi phí, tớ định đặt phòng từ sớm đấy.' },
          { role: 'B', name: 'ミン', jp: '早（はや）ければ 早（はや）い ほど、料金（りょうきん）が 安（やす）く なるもんね。', vi: 'Càng sớm thì giá càng rẻ mà nhỉ.' },
          { role: 'A', name: 'ケン', jp: 'この ガイドブックは 観光（かんこう）ルートを 調（しら）べる のに とても 便利（べんり）だよ。', vi: 'Cuốn sách hướng dẫn này rất tiện để tra tuyến tham quan đấy.' },
        ],
      },
      {
        code: 'WB-CD08-L02',
        title: 'Nghe chép chính tả 5 câu kế hoạch & ước mơ tương lai',
        kind: 'dictation',
        questionNumbers: [6, 7, 8, 9, 10],
        introVi: 'Nghe và chép chính xác 5 câu mục tiêu Chủ đề 8.',
        lines: [
          { role: 'B', name: 'Câu 1', jp: '来年（らいねん）の 夏（なつ）までに N3に 合格（ごうかく）しようと 思（おも）って います。', vi: 'Tôi dự định thi đỗ N3 trước mùa hè năm sau.' },
          { role: 'A', name: 'Câu 2', jp: '留学（りゅうがく）の 学費（がくひ）を 払（はら）う ために、毎月（まいつき） 貯金（ちょきん）して います。', vi: 'Để đóng học phí du học, mỗi tháng tôi đều tiết kiệm.' },
          { role: 'B', name: 'Câu 3', jp: '日本（にほん）の 大学（だいがく）へ 進学（しんがく）する つもりですが、まだ 大学（だいがく）は 決（き）めて いません。', vi: 'Tôi định học lên đại học Nhật nhưng chưa chốt trường nào.' },
          { role: 'A', name: 'Câu 4', jp: '言葉（ことば）は 毎日（まいにち） 話（はな）せば 話（はな）す ほど 上手（じょうず）に なります。', vi: 'Ngôn ngữ càng nói mỗi ngày lại càng giỏi lên.' },
          { role: 'B', name: 'Câu 5', jp: '駅（えき）から ホテルまで 歩（ある）く のに 10分（じゅっぷん） くらい かかります。', vi: 'Đi bộ từ ga đến khách sạn mất khoảng 10 phút.' },
        ],
      },
      {
        code: 'WB-CD08-L03',
        title: 'JLPT 問題1 課題理解 · Đặt phòng lữ quán & Hủy lịch',
        kind: 'jlpt-task',
        questionNumbers: [37, 38],
        introVi: 'Nghe nhân viên lữ quán dặn điều kiện nhận phòng & hủy phòng.',
        lines: [
          { role: 'A', name: 'スタッフ', jp: 'チェックインは 午後（ごご） 3時（さんじ）からですが、夕食（ゆうしょく）が 6時（ろくじ）なので 5時（ごじ）までに お越（こ）し ください。浴衣（ゆかた）は フロントで 好（す）きな 柄（がら）を 選（えら）べますよ。', vi: 'Check-in từ 3h chiều nhưng bữa tối lúc 6h nên hãy tới trước 5h nhé. Yukata có thể chọn hoa văn tùy thích tại lễ tân.' },
          { role: 'B', name: '客', jp: 'もし 予定（よてい）が 変（か）わって キャンセルしたい ときは、いつまでなら 無料（むりょう）ですか。', vi: 'Nếu đổi lịch muốn hủy phòng thì tới khi nào được miễn phí ạ?' },
          { role: 'A', name: 'スタッフ', jp: '宿泊（しゅくはく）の 3日（みっか）前（まえ）まで なら キャンセル料（りょう）は かかりません。それ 以降（いこう）は 料金（りょうきん）が かかりますから ご注意（ちゅうい）ください。', vi: 'Trước ngày ở 3 ngày thì không mất phí hủy. Sau mốc đó sẽ tính phí nên xin lưu ý.' },
        ],
      },
      {
        code: 'WB-CD08-L04',
        title: 'JLPT 問題2 ポイント理解 · Dự định việc làm & Ước mơ',
        kind: 'jlpt-point',
        questionNumbers: [39, 40],
        introVi: 'Nghe chia sẻ của sinh viên về ngành nghề tương lai & lý do tiết kiệm.',
        lines: [
          { role: 'A', name: '女', jp: 'ミンさんは 卒業（そつぎょう）したら すぐ ベトナムへ 帰（かえ）る つもり？', vi: 'Tốt nghiệp xong Minh định về Việt Nam luôn à?' },
          { role: 'B', name: '男', jp: 'ううん、すぐ 帰（かえ）らないで、日本（にほん）の 大学院（だいがくいん）へ 進（すす）んで、海外（かいがい）出張（しゅっちょう）の ある 貿易（ぼうえき）会社（がいしゃ）で 働（はたら）く のが 夢（ゆめ）なんだ。', vi: 'Không, không về ngay mà định học lên cao học ở Nhật rồi làm cho công ty thương mại có công tác nước ngoài.' },
          { role: 'A', name: '男', jp: 'わあ、この 電子（でんし）辞書（じしょ）、機能（きのう）が たくさん あって 高（たか）かったでしょう？', vi: 'Oa kim từ điển nhiều tính năng thế chắc đắt lắm?' },
          { role: 'B', name: '女', jp: 'うん、ちょっと 高（たか）かったけど、大学（だいがく）の 論文（ろんぶん）を 書（か）く のに 絶対（ぜったい） 必要（ひつよう）だった から 買（か）ったんだ。', vi: 'Ừ hơi đắt chút nhưng cực kỳ cần thiết để viết luận văn đại học nên tớ mua đấy.' },
        ],
      },
      {
        code: 'WB-CD08-L05',
        title: 'JLPT 問題3 概要理解 · Lịch trình tham quan 2 ngày 1 đêm',
        kind: 'jlpt-summary',
        questionNumbers: [41, 42],
        introVi: 'Nghe kế hoạch chuyến đi Kyoto để nắm ý chính.',
        lines: [
          { role: 'A', name: 'ケン', jp: '1日目（いちにちめ）は 夜行（やこう）バスで 京都（きょうと）へ 着（つ）いて から お寺（てら）と 美術館（びじゅつかん）を 見（み）ます。夜（よる）は 旅館（りょかん）の 露天風呂（ろてんぶろ）に 入（はい）って、2日目（ふつかめ）は デパートで お土産（みやげ）を 買（か）って 新幹線（しんかんせん）で 帰（かえ）る 予定（よてい）です。', vi: 'Ngày 1 tới Kyoto bằng xe buýt đêm rồi tham quan chùa và bảo tàng. Tối tắm suối nóng lộ thiên ở lữ quán, ngày 2 mua quà lưu niệm rồi về bằng Shinkansen.' },
          { role: 'B', name: '先生', jp: '留学（りゅうがく）の 準備（じゅんび）は、早（はや）めに 始（はじ）めれば 始（はじ）める ほど 安心（あんしん）できます。まず 志望（しぼう）校（こう）の リストを 作（つく）って、毎月（まいつき） 少しずつ 過去問（かこもん）を 解（と）く ように しましょう。', vi: 'Chuẩn bị du học càng bắt đầu sớm càng yên tâm. Trước hết lập danh sách trường nguyện vọng và mỗi tháng giải dần đề năm trước nhé.' },
        ],
        questionJp: '41番：京都（きょうと）旅行（りょこう）の 交通（こうつう）手段（しゅだん）は 何（なん）ですか。／ 42番：先生（せんせい）は 何（なに）を 勧（すす）めて いますか。',
        questionVi: 'Câu 41: Phương tiện đi và về Kyoto là gì? / Câu 42: Thầy khuyên gì để chuẩn bị học lên?',
      },
      {
        code: 'WB-CD08-L06',
        title: 'JLPT 問題4 発話表現 · Rủ bạn & Đặt phòng',
        kind: 'jlpt-utterance',
        questionNumbers: [43, 44],
        introVi: 'Nghe 3 lựa chọn (1, 2, 3) cho mỗi tình huống kế hoạch.',
        lines: [
          { role: 'A', name: 'Câu 43', jp: '1: 来月（らいげつ）の 連休（れんきゅう）に 温泉（おんせん）へ 行（い）こうよ！ 2: 温泉（おんせん）を キャンセルします。 3: 温泉（おんせん）を 買（か）いました。', vi: '1: Kỳ nghỉ tháng sau đi tắm suối nóng nhé! / 2: Hủy suối nóng. / 3: Đã mua suối nóng.' },
          { role: 'B', name: 'Câu 44', jp: '1: 1泊（いっぱく）2日（ふつか）で 2食（にしょく）付（つ）きの 和室（わしつ）を 予約（よやく）したいんですが。 2: 予約（よやく）を 忘（わす）れました。 3: チェックアウトは いりません。', vi: '1: Em muốn đặt phòng kiểu Nhật 2 ngày 1 đêm kèm 2 bữa ăn ạ. / 2: Quên đặt rồi. / 3: Không cần check-out.' },
        ],
      },
      {
        code: 'WB-CD08-L07',
        title: 'JLPT 問題5 即時応答 · Phản xạ kế hoạch & mức độ',
        kind: 'jlpt-response',
        questionNumbers: [45, 46],
        introVi: 'Nghe câu hỏi và 3 phương án trả lời.',
        lines: [
          { role: 'A', name: 'Câu 45', jp: '東京（とうきょう）より 大阪（おおさか）の ほうが 暑（あつ）いですか。… 1: いいえ、東京（とうきょう）ほど 暑（あつ）く ないですよ。 2: はい、大阪（おおさか）の つもりです。 3: はい、出張（しゅっちょう）しました。', vi: 'Osaka nóng hơn Tokyo không? (1. Không, không nóng bằng Tokyo đâu / 2. Vâng dự định Osaka / 3. Đã công tác)' },
          { role: 'B', name: 'Câu 46', jp: '来年（らいねん） 卒業（そつぎょう）したら どう する つもりですか。… 1: 貿易（ぼうえき）の 会社（かいしゃ）で 働（はたら）く つもりです。 2: はい、卒業（そつぎょう）しました。 3: 温泉（おんせん）に 泊（と）まります。', vi: 'Sang năm tốt nghiệp định làm gì? (1. Dự định làm ở công ty thương mại / 2. Vâng đã tốt nghiệp / 3. Nghỉ ở suối nóng)' },
        ],
      },
    ],
    questions: [
      clozeQ('wb-cd08', 1, 'WB-CD08-L01', '1', '行（い）こう', 'Thể ý chí rủ bạn bè thân mật: 行こう (行く → 行こう).', ['いこう']),
      clozeQ('wb-cd08', 2, 'WB-CD08-L01', '2', '思（おも）って いるんだ', 'V(ý chí) + と思っている: dự định kéo dài đã nghĩ sẵn.', ['おもっているんだ']),
      clozeQ('wb-cd08', 3, 'WB-CD08-L01', '3', 'ために', 'Mục đích chủ động: V(từ điển) + ために.'),
      clozeQ('wb-cd08', 4, 'WB-CD08-L01', '4', 'ほど', 'Càng ~ càng ~: 〜ば 〜ほど (い-Adj: 早ければ早いほど).'),
      clozeQ('wb-cd08', 5, 'WB-CD08-L01', '5', 'のに', 'Mục đích công dụng của danh từ/công cụ: V(từ điển) + のに + 便利.'),
      dictQ('wb-cd08', 6, 'WB-CD08-L02', '1', '来年（らいねん）の 夏（なつ）までに N3に 合格（ごうかく）しようと 思（おも）って います。', 'Thể ý chí của する là しよう.'),
      dictQ('wb-cd08', 7, 'WB-CD08-L02', '2', '留学（りゅうがく）の 学費（がくひ）を 払（はら）う ために、毎月（まいつき） 貯金（ちょきん）して います。', 'Mục đích với ために.'),
      dictQ('wb-cd08', 8, 'WB-CD08-L02', '3', '日本（にほん）の 大学（だいがく）へ 進学（しんがく）する つもりですが、まだ 大学（だいがく）は 決（き）めて いません。', 'Dự định bằng 〜つもりです.'),
      dictQ('wb-cd08', 9, 'WB-CD08-L02', '4', '言葉（ことば）は 毎日（まいにち） 話（はな）せば 話（はな）す ほど 上手（じょうず）に なります。', 'Lặp lại cùng 1 động từ với 〜ば〜ほど.'),
      dictQ('wb-cd08', 10, 'WB-CD08-L02', '5', '駅（えき）から ホテルまで 歩（ある）く のに 10分（じゅっぷん） くらい かかります。', 'Tốn thời gian làm gì: Vのに 〜かかります.'),
      conjQ('wb-cd08', 11, '行（い）きます / 泊（と）まります / 休（やす）みます', 'Chia sang Thể ý chí (意向形 · dạng ngắn)', '行（い）こう ／ 泊（と）まろう ／ 休（やす）もう', 'Nhóm I đổi cột い → cột お + う.'),
      conjQ('wb-cd08', 12, '見（み）ます / 来（き）ます / します', 'Chia sang Thể ý chí (意向形 · dạng ngắn)', '見（み）よう ／ 来（こ）よう ／ しよう', 'Nhóm II: bỏ る+よう; くる→こよう; する→しよう.'),
      conjQ('wb-cd08', 13, '読（よ）みます / 便利（べんり）(な) / 安（やす）い', 'Hoàn thành cấu trúc 「càng... càng...」 (〜ば 〜ほど)', '読めば読むほど ／ 便利なら便利なほど ／ 安ければ安いほど', 'Động từ ば + từ điển; い-Adj ければ + い; な-Adj なら + な.'),
      conjQ('wb-cd08', 14, '進学（しんがく）します / 旅行（りょこう）(N)', 'Kết hợp chuẩn với 「〜ために」', '進学（しんがく）する ために ／ 旅行（りょこう）の ために', 'Động từ giữ nguyên từ điển; Danh từ phải thêm の trước ために.'),
      transQ('wb-cd08', 15, 'Để tiết kiệm tiền, kỳ nghỉ tới tôi định đi Kyoto bằng xe buýt đêm.', 'お金（かね）を 節約（せつやく）する ために、今度（こんど）の 休（やす）みは 夜行（やこう）バスで 京都（きょうと）へ 行（い）く つもりです。', 'Kết hợp 〜ために và 〜つもりです.'),
      transQ('wb-cd08', 16, 'Ngôn ngữ càng sử dụng nhiều lại càng nhớ nhanh hơn.', '言葉（ことば）は 使（つか）えば 使（つか）う ほど 早（はや）く 覚（おぼ）えられます。', 'Dùng 〜ば 〜ほど.'),
      transQ('wb-cd08', 17, 'Chiếc cặp này nhẹ và rộng nên rất tiện cho việc đi du lịch.', 'この カバンは 軽（かる）くて 大（おお）きい ので、旅行（りょこう）する のに とても 便利（べんり）です。', 'Dùng Vのに + 便利.'),
      transQ('wb-cd08', 18, 'Mùa hè ở Nhật nóng lắm, nhưng không nóng bằng quê hương của tôi.', '日本（にほん）の 夏（なつ）は とても 暑（あつ）いですが、私（わたし）の 国（くに）ほど 暑（あつ）く ないです。', 'So sánh kém hơn: N ほど 〜ない.'),
      readPracQ(
        'wb-cd08',
        19,
        'Trong email xác nhận đặt phòng khách sạn Kyoto, khách nhận phòng (チェックイン) ngày mấy và muộn nhất mấy giờ phải báo nếu tới trễ?',
        '11月（じゅういちがつ） 10日（とおか） 午後（ごご） 3時（さんじ）から · 夜（よる） 8時（はちじ）を 過（す）ぎる とき',
        'Xác nhận ghi Check-in 10/11 từ 15:00; nếu đến sau 20:00 tối bắt buộc phải gọi báo trước.',
        {
          title: 'Email thực tế · Xác nhận Đặt phòng Lữ quán Kyoto (予約確認メール)',
          bodyJp:
            'ミン様（さま） ご予約（よやく） 確認（かくにん）\nこの 度（たび）は 京都（きょうと）さくら旅館（りょかん）を ご予約（よやく） いただき、誠に（まことに） ありがとうございます。\nチェックイン：11月（じゅういちがつ） 10日（とおか） 午後（ごご） 3時（さんじ）〜（夜（よる） 8時（はちじ）を 過（す）ぎる 場合（ばあい）は 必（かなら）ず お電話（でんわ） ください）\nプラン：和室（わしつ） · 朝（あさ） 夕（ゆう） 2食（にしょく）付（つ）き（1泊（いっぱく） 14,000円（えん））\nなお、チェックインの 3日（みっか）前（まえ）からの キャンセルは 宿泊料（しゅくはくりょう）の 50パーセントが かかります。では、お気（き）を つけて お越（こ）し ください。',
          bodyVi:
            'Xác nhận đặt phòng quý khách Minh: Cảm ơn quý khách đã đặt phòng tại Kyoto Sakura Ryokan. Check-in: 10/11 từ 15:00 (nếu quá 20:00 nhất định phải gọi điện báo). Gói phòng: Phòng kiểu Nhật + 2 bữa sáng tối (14,000 yên/đêm). Lưu ý: hủy phòng trong vòng 3 ngày trước ngày nhận phòng sẽ chịu phí 50% tiền phòng.',
        },
        ['11月10日 15時から · 20時を過ぎる場合'],
      ),
      readPracQ(
        'wb-cd08',
        20,
        'Nếu khách hủy phòng vào ngày mùng 9 tháng 11 (tức 1 ngày trước ngày nhận phòng) thì có mất phí hủy không, bao nhiêu phần trăm?',
        'はい、宿泊料（しゅくはくりょう）の 50パーセント かかります',
        'Quy định nêu rõ hủy trong vòng 3 ngày trước ngày Check-in chịu phí 50%.',
        {
          title: 'Email thực tế · Xác nhận Đặt phòng Lữ quán Kyoto (予約確認メール)',
          bodyJp:
            'ミン様（さま） ご予約（よやく） 確認（かくにん）\nこの 度（たび）は 京都（きょうと）さくら旅館（りょかん）を ご予約（よやく） いただき、誠に（まことに） ありがとうございます。\nチェックイン：11月（じゅういちがつ） 10日（とおか） 午後（ごご） 3時（さんじ）〜（夜（よる） 8時（はちじ）を 過（す）ぎる 場合（ばあい）は 必（かなら）ず お電話（でんわ） ください）\nプラン：和室（わしつ） · 朝（あさ） 夕（ゆう） 2食（にしょく）付（つ）き（1泊（いっぱく） 14,000円（えん））\nなお、チェックインの 3日（みっか）前（まえ）からの キャンセルは 宿泊料（しゅくはくりょう）の 50パーセントが かかります。では、お気（き）を つけて お越（こ）し ください。',
          bodyVi:
            'Xác nhận đặt phòng quý khách Minh: Cảm ơn quý khách đã đặt phòng tại Kyoto Sakura Ryokan. Check-in: 10/11 từ 15:00 (nếu quá 20:00 nhất định phải gọi điện báo). Gói phòng: Phòng kiểu Nhật + 2 bữa sáng tối (14,000 yên/đêm). Lưu ý: hủy phòng trong vòng 3 ngày trước ngày nhận phòng sẽ chịu phí 50% tiền phòng.',
        },
        ['50%かかります'],
      ),
      // Khu B · 16 Mondai JLPT (21..46)
      jlptQ('wb-cd08', 21, 'jlpt-kanji-read', 'Khu B · 文字・語彙 問題1 漢字読み', '来月（らいげつ） 京都（きょうと）の <u>旅館</u>に 泊（と）まります。', ['りょかん', 'りょうかん', 'ろかん', 'りょがん'], 0, '旅館 đọc là りょかん (âm ngắn りょ).'),
      jlptQ('wb-cd08', 22, 'jlpt-kanji-write', 'Khu B · 文字・語彙 問題2 表記', '海外（かいがい） <u>しゅっちょう</u>に 行（い）く 予定（よてい）です。', ['出長', '出張', '出帳', '手張'], 1, 'しゅっちょう = 出張 (đi công tác).'),
      jlptQ('wb-cd08', 23, 'jlpt-vocab-context', 'Khu B · 文字・語彙 問題3 文脈規定', '急（きゅう）に 仕事（しごと）が 入（はい）った ので、ホテルの 予約（よやく）を （　　）しなければ なりません。', ['キャンセル', 'チャージ', 'チェックイン', 'コピー'], 0, 'キャンセルします = hủy đặt phòng/lịch hẹn.'),
      jlptQ('wb-cd08', 24, 'jlpt-synonym', 'Khu B · 文字・語彙 問題4 言い換え類義', 'この アプリの 料金（りょうきん）は <u>無料（むりょう）</u>です。', ['0円（ゼロえん）', '半額（はんがく）', '2食（にしょく）付（つ）き', '予約（よやく）が 必要（ひつよう）'], 0, '無料 = 0円 (miễn phí).'),
      jlptQ('wb-cd08', 25, 'jlpt-usage', 'Khu B · 文字・語彙 問題5 用法', 'Chọn câu dùng ĐÚNG từ 「空（あ）いて いる」:', [
        '来週（らいしゅう）の 土曜日（どようび）はまだ 部屋（へや）が 空（あ）いて います。',
        'この 映画（えいが）は とても 空（あ）いて います。',
        'お土産（みやげ）を 空（あ）いて 買い（かい）ました。',
        '将来（しょうらい）の 夢（ゆめ）が 空（あ）いて います。',
      ], 0, '空いている = còn trống (chỗ, phòng, thời gian rảnh).'),
      jlptQ('wb-cd08', 26, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', '夏休（なつやす）みに 友達（ともだち）と 北海道（ほっかいどう）へ （　　）と 思って います。', ['行（い）くよう', '行（い）こう', '行（い）って', '行（い）き'], 1, 'Dự định của bản thân: Thể ý chí (行こう) + と思っています.'),
      jlptQ('wb-cd08', 27, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', '新しい（あたらしい） 会社（かいしゃ）の ルールは 前（まえ）の 会社（かいしゃ）（　　） 厳（きび）しく ないです。', ['より', 'ほど', 'ために', 'つもり'], 1, 'N ほど 〜ない: không khắt khe bằng công ty trước.'),
      jlptQ('wb-cd08', 28, 'jlpt-grammar-star', 'Khu B · 文法 問題2 文の文法2 (★)', 'この パソコンは ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ 便利（べんり）です。', ['動画（どうが）を', 'のに', 'とても', '作（つく）る'], 1, 'Thứ tự đúng: [動画を] [作る] [★ のに] [とても] 便利です.'),
      jlptQ('wb-cd08', 29, 'jlpt-grammar-star', 'Khu B · 文法 問題2 文の文法2 (★)', '練習（れんしゅう）は ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ なります。', ['すれば', '上手（じょうず）に', 'する', 'ほど'], 3, 'Thứ tự đúng: [すれば] [する] [★ ほど] [上手に] なります.'),
      jlptQ('wb-cd08', 30, 'jlpt-grammar-passage', 'Khu B · 文法 問題3 文章の文法', 'Điền ô ( 30 ) trong đoạn văn:', ['ために', 'のに', 'ほど', 'つもり'], 0, 'Danh từ 学費 + の + ために = vì mục đích học phí.', {
        passage: {
          title: 'Đoạn văn · Dự định sau tốt nghiệp',
          bodyJp: '来年（らいねん）、日本（にほん）の 大学（だいがく）へ 進学（しんがく）したいです。学費（がくひ）の （ 30 ） 今（いま） アルバイトで 貯金（ちょきん）して います。難（むずか）しい 試験（しけん）ですが、最後まで（さいごまで） 諦（あきら）めない （ 31 ）。',
          bodyVi: 'Năm sau tôi muốn học lên đại học Nhật. Vì học phí nên bây giờ tôi đang làm thêm tiết kiệm. Tuy kỳ thi khó nhưng tôi định sẽ không bỏ cuộc tới phút cuối.',
        },
      }),
      jlptQ('wb-cd08', 31, 'jlpt-grammar-passage', 'Khu B · 文法 問題3 文章の文法', 'Điền ô ( 31 ) trong đoạn văn ở trên:', ['つもりです', 'ばかりです', 'ままです', 'そうです'], 0, 'Quyết tâm dự định cá nhân phủ định: V-ない + つもりです.'),
      jlptQ('wb-cd08', 32, 'jlpt-read-short', 'Khu B · 読解 問題4 内容理解（短文）', 'ホアさんが 電子（でんし）辞書（じしょ）を 買（か）った 理由（りゆう）は 何（なん）ですか。', ['テレビを 見（み）る ため', '漢字（かんじ）や 新（あたら）しい 言葉（ことば）を 素早（すばや）く 調（しら）べる のに 便利（べんり）だ から', '一番（いちばん） 安（やす）かった から', 'ゲームが たくさん できる から'], 1, 'Dùng để tra Kanji, pitch accent và câu ví dụ nhanh ngay trong giờ học mà không bị xao nhãng bởi tin nhắn điện thoại.', {
        passage: {
          title: 'Bài đọc ngắn 1 · Công cụ học tập hữu ích trên lớp',
          bodyJp:
            '私（わたし）は 先週（せんしゅう）、電子（でんし）辞書（じしょ）を 買（か）いました。これまで スマホの 辞書（じしょ）を 使（つか）って いましたが、授業（じゅぎょう）中（ちゅう）に メッセージが 来（き）ると 気（き）に なって 集中（しゅうちゅう）できなかった からです。\n電子（でんし）辞書（じしょ）は 画面（がめん）が 大（おお）きくて 見（み）やすいですし、漢字（かんじ）の 読（よ）み方（かた）や 正（ただ）しい 例文（れいぶん）を 素早（すばや）く 調（しら）べる のに とても 役（やく）に 立（た）ちます。毎日（まいにち） 使（つか）えば 使（つか）う ほど 日本語（にほんご）が 楽（たの）しく なります。',
          bodyVi:
            'Tuần trước tôi mua kim từ điển. Trước giờ dùng từ điển điện thoại nhưng trong lớp cứ có tin nhắn tới lại mất tập trung. Kim từ điển màn hình to dễ nhìn và rất hữu ích để tra nhanh cách đọc Kanji lẫn câu ví dụ chuẩn. Càng dùng mỗi ngày tiếng Nhật càng thú vị hơn.',
        },
      }),
      jlptQ('wb-cd08', 33, 'jlpt-read-short', 'Khu B · 読解 問題4 内容理解（短文）', '日本（にほん）で ホテルや 新幹線（しんかんせん）の チケットを 安（やす）く 予約（よやく）する には、どう すれば いいですか。', ['当日（とうじつ） 駅（えき）へ 行（い）く ほど 安（やす）く なります', '出発（しゅっぱつ）日（び）の 2週間（にしゅうかん）〜1か月（いっかげつ） 前（まえ）に 早割（はやわり）で 予約（よやく）する のが いいです', 'ホテルに 電話（でんわ）せずに 直接（ちょくせつ） 泊（と）まります', '冬（ふゆ）より ゴールデンウィークに 旅行（りょこう）します'], 1, 'Đặt sớm theo gói Hayawari trước 2 tuần–1 tháng giúp giảm đáng kể chi phí đi lại và phòng ở.', {
        passage: {
          title: 'Bài đọc ngắn 2 · Mẹo du lịch tiết kiệm ở Nhật (早割)',
          bodyJp:
            '日本（にほん）の 国内（こくない） 旅行（りょこう）は、新（しん）幹線（かんせん）や ホテルの 料金（りょうきん）が 高（たか）い と 感（かん）じる 人（ひと）が 多（おお）い でしょう。\nしかし、「早割（はやわり）」と いう サービスを 知（し）って いれば かなり お得（とく）に 旅行（りょこう）できます。旅行（りょこう）の 日（ひ）が 決（き）まったら、2週間（にしゅうかん）〜1か月（いっかげつ） ぐらい 前（まえ）に インターネットで 予約（よやく）する だけで、20パーセント〜30パーセント 安（やす）く なる ことが よく あります。ぜひ 試（ため）して みて ください。',
          bodyVi:
            'Khi du lịch nội địa Nhật, nhiều người thấy giá vé Shinkansen và khách sạn khá đắt. Nhưng nếu biết dịch vụ đặt sớm "Hayawari", bạn có thể tiết kiệm đáng kể: chỉ cần chốt ngày đi rồi đặt online trước khoảng 2 tuần–1 tháng là thường rẻ hơn tới 20–30%.',
        },
      }),
      jlptQ('wb-cd08', 34, 'jlpt-read-mid', 'Khu B · 読解 問題5 内容理解（中文）', 'リンさんの 将来（しょうらい）の 計画（けいかく）に ついて 正（ただ）しい ものは どれですか。', ['今年（ことし）の うち に すぐ 帰国（きこく）する つもりだ', 'N3に 合格（ごうかく）して 大学（だいがく）へ 進学（しんがく）し、将来（しょうらい）は 貿易（ぼうえき）の 会社（かいしゃ）で 働（はたら）きたい', '旅館（りょかん）で ずっと アルバイトする 予定（よてい）だ', '貯金（ちょきん）は まったく して いない'], 1, 'Linh ôn thi N3, tiết kiệm học phí để lên bậc tiếp theo và hướng tới làm công ty thương mại Việt–Nhật.', {
        passage: {
          title: 'Bài đọc trung bình · Kế hoạch học tập & Ước mơ của Linh',
          bodyJp:
            '私（わたし）が 日本（にほん）へ 来（き）て から、もうすぐ 1年（いちねん）に なります。日本語（にほんご）学校（がっこう）の 生活（せいかつ）にも だんだん 慣（な）れて、最近（さいきん）は 将来（しょうらい）に ついて よく 考（かんが）える ように なりました。\n私（わたし）の 将来（しょうらい）の 夢（ゆめ）は、日本（にほん）と ベトナムを つなぐ 貿易（ぼうえき）の 会社（かいしゃ）で 働（はたら）く ことです。その ために、まず 来年（らいねん）の 夏（なつ）に 日本語（にほんご）能力（のうりょく）試験（しけん）の N3に 合格（ごうかく）し、その あと 大学（だいがく）か 専門学校（せんもんがっこう）へ 進学（しんがく）しようと 思（おも）って います。\n今（いま）は 毎日（まいにち） アルバイトを しながら 過去問（かこもん）を 解（と）き、進学（しんがく）の 学費（がくひ）の ために 毎月（まいつき） 3万円（さんまんえん） ずつ 貯金（ちょきん）して います。東京（とうきょう）の 有名（ゆうめい）な 会社（かいしゃ）ほど 大（おお）きく なくても いいから、自分（じぶん）の 力（ちから）を 生（い）かせる やりがいのある 仕事（しごと）が したいです。',
          bodyVi:
            'Từ khi tôi sang Nhật sắp tròn 1 năm rồi. Cuộc sống trường Nhật ngữ cũng dần quen, gần đây tôi hay nghĩ về tương lai. Ước mơ của tôi là làm việc tại một công ty thương mại kết nối Nhật Bản và Việt Nam. Để đạt được điều đó, trước tiên mùa hè năm sau tôi dự định thi đỗ N3 rồi học tiếp lên đại học hoặc trường chuyên môn. Hiện tại mỗi ngày tôi vừa làm thêm vừa giải đề thi các năm cũ, và mỗi tháng đều đặn tiết kiệm 3 man yên cho học phí học lên. Không cần công ty lớn như những tập đoàn nổi tiếng ở Tokyo, tôi muốn làm công việc có ý nghĩa phát huy được năng lực của bản thân.',
        },
      }),
      jlptQ('wb-cd08', 35, 'jlpt-read-mid', 'Khu B · 読解 問題5 内容理解（中文）', 'リンさんは 今（いま）、進学（しんがく）の ために 毎月（まいつき） 何（なに）を して いますか。', ['毎日（まいにち） テレビを 見（み）て 休（やす）んで います', 'アルバイトを して 毎月（まいつき） 3万円（さんまんえん）ずつ 貯金（ちょきん）して います', '友達（ともだち）から お金（かね）を 借（か）りて います', 'ベトナムへ 毎月（まいつき） 帰（かえ）って います'], 1, 'Đoạn 3 nêu rõ: giải đề cũ hàng ngày và tiết kiệm đều đặn 3 man yên/tháng từ tiền làm thêm.'),
      jlptQ('wb-cd08', 36, 'jlpt-read-info', 'Khu B · 読解 問題6 情報検索', 'Nhóm 2 người muốn đặt phòng kiểu Nhật (和室) kèm 2 bữa sáng tối (2食付き), có tắm lộ thiên (露天風呂) với giá tối đa 16,000 yên/người và có thể hủy miễn phí nếu báo trước 5 ngày. Chọn lữ quán nào?', ['A · Momiji (Chỉ bữa sáng)', 'B · Lữ quán Sakura (和室 · 2 bữa · Có 露天風呂 · 15,000đ · Phí hủy trước 3 ngày)', 'C · Hotel Fuji (洋室 · Không 露天風呂)', 'E · Lữ quán Kaze (和室 · 2 bữa · Có 露天風呂 · 15,800đ · Không hoàn hủy mọi thời điểm)'], 1, 'Lữ quán Sakura đáp ứng trọn vẹn tiêu chí và hủy trước 5 ngày được miễn phí (Quà E không cho hủy bất kỳ lúc nào).', {
        passage: {
          title: 'Bảng so sánh Lữ quán Hakone (箱根旅館プラン)',
          bodyJp: '宿泊（しゅくはく）プラン 比較（ひかく） （1名（めい）あたり 1泊（いっぱく））',
          bodyVi: 'Giá tính cho 1 người / 1 đêm và chính sách hủy.',
          tableRows: [
            ['A · Lữ quán Momiji', '和室 · Chỉ bữa sáng · Có 露天風呂 · 13,000đ'],
            ['B · Lữ quán Sakura', '和室 · 2食付き · Có 露天風呂 · 15,000đ · Miễn phí hủy nếu báo trước ≥ 4 ngày'],
            ['C · Hotel Fuji', '洋室 · 2食付き · Không 露天風呂 · 14,500đ'],
            ['D · Lữ quán Matsuya', '和室 · 2食付き · Có 露天風呂 · 19,500đ'],
            ['E · Lữ quán Kaze', '和室 · 2食付き · Có 露天風呂 · 15,800đ · Vé siêu rẻ không hoàn hủy'],
            ['※ Lưu ý nhận phòng', 'Thu thêm 150 yên thuế suối nước nóng (入湯税) tại quầy lễ tân cho khách từ 12 tuổi trở lên.'],
          ],
        },
      }),
      jlptQ('wb-cd08', 37, 'jlpt-listen-task', 'Khu B · 聴解 問題1 課題理解', '夕食（ゆうしょく）の ため、何時（なんじ）までに チェックインしなければ なりませんか。', ['午後（ごご） 3時（さんじ）', '午後（ごご） 5時（ごじ）', '午後（ごご） 6時（ろくじ）', '夜（よる） 8時（はちじ）'], 1, 'Bữa tối bắt đầu 6h nên nhân viên dặn check-in trước 5h chiều.', { trackCode: 'WB-CD08-L03' }),
      jlptQ('wb-cd08', 38, 'jlpt-listen-task', 'Khu B · 聴解 問題1 課題理解', 'いつまでに キャンセルすれば 無料（むりょう）ですか。', ['前日（ぜんじつ）まで', '宿泊（しゅくはく）の 3日（みっか）前（まえ）まで', '当日（とうじつ）の 朝（あさ）まで', 'いつでも 無料（むりょう）'], 1, 'Miễn phí hủy nếu báo trước ngày ở ít nhất 3 ngày.', { trackCode: 'WB-CD08-L03' }),
      jlptQ('wb-cd08', 39, 'jlpt-listen-point', 'Khu B · 聴解 問題2 ポイント理解', 'ミンさんの 将来（しょうらい）の 夢（ゆめ）は 何（なん）ですか。', ['すぐ 帰国（きこく）して 先生（せんせい）に なる こと', '大学院（だいがくいん）へ 進（すす）んで、海外（かいがい）出張（しゅっちょう）の ある 貿易（ぼうえき）会社（がいしゃ）で 働（はたら）く こと', '旅館（りょかん）を 開（ひら）く こと', 'バス会社（がいしゃ）に 入（はい）る こと'], 1, 'Học lên cao học rồi làm công ty thương mại có công tác nước ngoài.', { trackCode: 'WB-CD08-L04' }),
      jlptQ('wb-cd08', 40, 'jlpt-listen-point', 'Khu B · 聴解 問題2 ポイント理解', '女（おんな）の 人（ひと）は どうして 高（たか）い 電子（でんし）辞書（じしょ）を 買（か）いましたか。', ['半額（はんがく）だった から', '大学（だいがく）の 論文（ろんぶん）を 書（か）く のに 絶対（ぜったい） 必要（ひつよう）だった から', '友達（ともだち）に 貸（か）す ため', 'デザインだけ 気（き）に 入（い）った から'], 1, 'Cần thiết để viết luận văn đại học.', { trackCode: 'WB-CD08-L04' }),
      jlptQ('wb-cd08', 41, 'jlpt-listen-summary', 'Khu B · 聴解 問題3 概要理解', 'Nghe lịch trình đi Kyoto của Ken và chọn phương tiện đúng.', ['往（い）きも 帰（かえ）りも 自転車（じてんしゃ）', '往（い）きは 夜行（やこう）バスで、帰（かえ）りは 新幹線（しんかんせん）', '往（い）きも 帰（かえ）りも 飛行機（ひこうき）', '普通（ふつう）電車（でんしゃ）だけ'], 1, 'Lượt đi xe buýt đêm, lượt về tàu Shinkansen.', { trackCode: 'WB-CD08-L05', hidePromptOnPdf: true }),
      jlptQ('wb-cd08', 42, 'jlpt-listen-summary', 'Khu B · 聴解 問題3 概要理解', 'Nghe lời khuyên chuẩn bị học lên đại học của thầy giáo.', ['直前（ちょくぜん）の 1週間（いっしゅうかん）だけ 勉強（べんきょう）する', '早（はや）めに 志望（しぼう）校（こう）リストを 作（つく）り、過去問（かこもん）を 少しずつ 解（と）く', '何（なに）も 準備（じゅんび）しない', 'バイトだけ する'], 1, 'Chuẩn bị càng sớm càng yên tâm, lập danh sách trường và giải dần đề năm trước.', { trackCode: 'WB-CD08-L05', hidePromptOnPdf: true }),
      jlptQ('wb-cd08', 43, 'jlpt-listen-utterance', 'Khu B · 聴解 問題4 発話表現', 'Tình huống: Bạn hào hứng rủ cả nhóm đi tắm suối nóng vào kỳ nghỉ tháng sau. [➔ Bạn]', ['1. 来月の連休に温泉へ行こうよ！', '2. 温泉をキャンセルします。', '3. 温泉を買いました。'], 0, 'Thể ý chí rủ bạn bè thân thiết: 〜行こうよ.', { trackCode: 'WB-CD08-L06', hideOptionsOnPdf: true, subPrompt: 'Trò chuyện với bạn thân · ➔ Bạn rủ cả nhóm đi du lịch' }),
      jlptQ('wb-cd08', 44, 'jlpt-listen-utterance', 'Khu B · 聴解 問題4 発話表現', 'Tình huống: Bạn gọi điện tới lữ quán đặt phòng kiểu Nhật 2 ngày 1 đêm kèm 2 bữa. [➔ Bạn]', ['1. 1泊2日で2食付きの和室を予約したいんですが。', '2. 予約を忘れました。', '3. チェックアウトはいりません。'], 0, 'Đặt phòng kèm thông số rõ ràng.', { trackCode: 'WB-CD08-L06', hideOptionsOnPdf: true, subPrompt: 'Gọi điện đặt phòng · ➔ Bạn nói yêu cầu phòng với lễ tân' }),
      jlptQ('wb-cd08', 45, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', '東京より大阪のほうが暑いですか。', ['1. いいえ、東京ほど暑くないですよ。', '2. はい、大阪のつもりです。', '3. はい、出張しました。'], 0, 'So sánh không bằng dùng N ほど 〜ない.', { trackCode: 'WB-CD08-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
      jlptQ('wb-cd08', 46, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', '来年卒業したらどうするつもりですか。', ['1. 貿易の会社で働くつもりです。', '2. はい、卒業しました。', '3. 温泉に泊まります。'], 0, 'Trả lời dự định bằng 〜つもりです.', { trackCode: 'WB-CD08-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
    ],
  },

  // =====================================================================
  // WB-CD09 · N4 CHỦ ĐỀ 9: NHỜ VẢ, CHO – NHẬN & LỄ NGHI (46 câu)
  // =====================================================================
  {
    id: 'wb-cd09',
    group: 'n4-topic',
    level: 'N4',
    badge: 'N4 Chủ đề 9',
    title: 'N4 Chủ đề 9 · Nhờ vả, Cho–nhận & Kính ngữ lễ nghi',
    subtitle: 'あげます/やります/さしあげます, くれます/くださいます, もらいます/いただきます, 〜てほしい, 〜というのは, 〜さ/〜み',
    unitRefs: ['cd09'],
    estimatedMinutes: 50,
    tracks: [
      {
        code: 'WB-CD09-L01',
        title: 'Nhờ đàn anh chuyển nhà & tặng quà cảm ơn Oseibo (Cloze)',
        kind: 'cloze',
        questionNumbers: [1, 2, 3, 4, 5],
        introVi: 'Nghe hội thoại nhờ vả và trao quà cảm ơn đúng lễ nghi Nhật, điền 5 cụm từ còn thiếu.',
        clozeLines: [
          { role: 'B', name: 'ミン', jpWithBlanks: 'タカシ先輩（せんぱい）、重（おも）い 荷物（にもつ）を 車（くるま）で 運（はこ）んで ［ 1 ］ ありがとう ございます！', vi: 'Anh Takashi, cảm ơn anh đã chở đồ nặng giúp em ạ!' },
          { role: 'A', name: 'タカシ', jpWithBlanks: 'いいよ。引っ越（ひっこ）し 先（さき）でも 何（なに）か あれば 手伝（てつだ）って ［ 2 ］ よ。', vi: 'Không sao. Ở chỗ mới cần gì anh giúp cho.' },
          { role: 'B', name: 'ミン', jpWithBlanks: 'お礼（れい）に 国（くに）の お菓子（かし）を 買（か）って きました。どうぞ ［ 3 ］。', vi: 'Để cảm ơn em có mua bánh quê nhà, xin mời anh dùng thử ạ.' },
          { role: 'B', name: 'ミン', jpWithBlanks: '年末（ねんまつ）の 「お歳暮（せいぼ）」と いうのは、一年間（いちねんかん） お世話（せわ）に なった 感謝（かんしゃ）を 伝（つた）える ［ 4 ］ ね。', vi: 'Oseibo cuối năm là phong tục gửi lòng biết ơn vì đã được giúp suốt 1 năm đúng không ạ?' },
          { role: 'B', name: 'ミン', jpWithBlanks: '先輩（せんぱい）、これからも 時々（ときどき） 連絡（れんらく）して ［ 5 ］ です。', vi: 'Anh ơi, sau này em vẫn mong anh thỉnh thoảng giữ liên lạc với em ạ.' },
        ],
        lines: [
          { role: 'B', name: 'ミン', jp: 'タカシ先輩（せんぱい）、重（おも）い 荷物（にもつ）を 車（くるま）で 運（はこ）んで くださって ありがとう ございます！', vi: 'Anh Takashi, cảm ơn anh đã chở đồ nặng giúp em ạ!' },
          { role: 'A', name: 'タカシ', jp: 'いいよ。引っ越（ひっこ）し 先（さき）でも 何（なに）か あれば 手伝（てつだ）って あげる よ。', vi: 'Không sao. Ở chỗ mới cần gì anh giúp cho.' },
          { role: 'B', name: 'ミン', jp: 'お礼（れい）に 国（くに）の お菓子（かし）を 買（か）って きました。どうぞ 召（め）し上（あ）がって ください。', vi: 'Để cảm ơn em có mua bánh quê nhà, xin mời anh dùng thử ạ.' },
          { role: 'B', name: 'ミン', jp: '年末（ねんまつ）の 「お歳暮（せいぼ）」と いうのは、一年間（いちねんかん） お世話（せわ）に なった 感謝（かんしゃ）を 伝（つた）える 習慣（しゅうかん）の ことですね。', vi: 'Oseibo cuối năm là phong tục gửi lòng biết ơn vì đã được giúp suốt 1 năm đúng không ạ?' },
          { role: 'B', name: 'ミン', jp: '先輩（せんぱい）、これからも 時々（ときどき） 連絡（れんらく）して ほしい です。', vi: 'Anh ơi, sau này em vẫn mong anh thỉnh thoảng giữ liên lạc với em ạ.' },
        ],
      },
      {
        code: 'WB-CD09-L02',
        title: 'Nghe chép chính tả 5 câu cho – nhận & danh từ hóa ~さ・~み',
        kind: 'dictation',
        questionNumbers: [6, 7, 8, 9, 10],
        introVi: 'Nghe và chép nguyên văn 5 câu trọng tâm Chủ đề 9.',
        lines: [
          { role: 'B', name: 'Câu 1', jp: '佐藤（さとう）先生（せんせい）が 私（わたし）の スピーチ原稿（げんこう）を 直（なお）して くださいました。', vi: 'Cô Sato đã sửa bài phát biểu giúp tôi.' },
          { role: 'A', name: 'Câu 2', jp: '先輩（せんぱい）に アルバイト先（さき）を 紹介（しょうかい）して いただいて 本当（ほんとう）に 助（たす）かりました。', vi: 'Được đàn anh giới thiệu chỗ làm thêm thật sự đỡ quá.' },
          { role: 'B', name: 'Câu 3', jp: 'お世話（せわ）に なった 先生（せんせい）に コーヒーの セットを 差（さ）し上（あ）げました。', vi: 'Tôi đã kính biếu thầy cô giúp đỡ mình một bộ cà phê.' },
          { role: 'A', name: 'Câu 4', jp: '試験（しけん）の 日（ひ）は 緊張（きんちょう）しないで 笑顔（えがお）で 頑張（がんば）って ほしいです。', vi: 'Ngày thi tôi mong bạn đừng căng thẳng và hãy mỉm cười cố gắng.' },
          { role: 'B', name: 'Câu 5', jp: '周りの（まわりの） 人（ひと）の 優（やさ）しさと 心（こころ）の 温（あたた）かみに 深（ふか）く 感謝（かんしゃ）しました。', vi: 'Tôi vô cùng biết ơn sự dịu dàng và hơi ấm tình người xung quanh.' },
        ],
      },
      {
        code: 'WB-CD09-L03',
        title: 'JLPT 問題1 課題理解 · Mượn máy ảnh & Chuẩn bị tiệc cảm ơn',
        kind: 'jlpt-task',
        questionNumbers: [37, 38],
        introVi: 'Nghe điều kiện mượn đồ và kế hoạch tiệc cuối kỳ.',
        lines: [
          { role: 'A', name: 'リン', jp: 'ミンさん、来週（らいしゅう）の 学園祭（がくえんさい）の ため カメラを 貸（か）して もらえる？', vi: 'Minh ơi, tuần sau lễ hội trường cho tớ mượn máy ảnh được không?' },
          { role: 'B', name: 'ミン', jp: 'いいよ！でも 大事（だいじ）な ものだから、撮影（さつえい）が 終（お）わったら すぐ きれいに 拭（ふ）いて 返（かえ）して ほしいんだ。', vi: 'Được chứ! Nhưng là đồ quý nên chụp xong lau sạch rồi trả ngay cho tớ nhé.' },
          { role: 'A', name: '学生', jp: 'お別（わか）れ会（かい）の お礼（れい）に 佐藤（さとう）先生（せんせい）に 何（なに）を 贈（おく）りましょうか。高価（こうか）な ものより クラス全員（ぜんいん）の メッセージカードと 花束（はなたば）が いいと 思（おも）います。', vi: 'Tiệc chia tay mình tặng gì cảm ơn cô Sato nhỉ? Hơn đồ đắt tiền, thiệp cả lớp viết kèm bó hoa sẽ ý nghĩa hơn đấy.' },
        ],
      },
      {
        code: 'WB-CD09-L04',
        title: 'JLPT 問題2 ポイント理解 · Ý nghĩa Oseibo & Việc giúp đỡ',
        kind: 'jlpt-point',
        questionNumbers: [39, 40],
        introVi: 'Nghe để nắm đúng người thực hiện hành động cho-nhận.',
        lines: [
          { role: 'A', name: '女', jp: 'ミンさん、自転車（じてんしゃ）が 壊（こわ）れて 大変（たいへん）だったね。自分（じぶん）で 直（なお）したの？', vi: 'Minh ơi xe đạp hỏng vất vả nhỉ. Cậu tự sửa à?' },
          { role: 'B', name: '男', jp: 'ううん、駅（えき）の 近く（ちかく）の 自転車屋（じてんしゃや）のおじさんが 無料（むりょう）で 直（なお）して くれたんだ。お礼（れい）に 昨日（きのう） ベトナムの お茶（ちゃ）を 差（さ）し上（あ）げたよ。', vi: 'Không, chú tiệm xe đạp gần ga sửa miễn phí giúp tớ đấy. Hôm qua tớ mang trà Việt Nam biếu cảm ơn chú rồi.' },
          { role: 'A', name: 'タカシ', jp: 'お歳暮（せいぼ）と お中元（ちゅうげん）は 季節（きせつ）の お礼（れい）の 贈り物（おくりもの）なんだ。夏（なつ） 7月（しちがつ）ごろ 贈（おく）る のが お中元（ちゅうげん）、12月（じゅうにがつ）が お歳暮（せいぼ）だよ。', vi: 'Oseibo và Ochuugen là quà tri ân theo mùa. Tháng 7 mùa hè là Ochuugen, tháng 12 là Oseibo.' },
        ],
      },
      {
        code: 'WB-CD09-L05',
        title: 'JLPT 問題3 概要理解 · Lời cảm ơn & Tình bạn',
        kind: 'jlpt-summary',
        questionNumbers: [41, 42],
        introVi: 'Nghe toàn đoạn phát biểu cảm ơn.',
        lines: [
          { role: 'A', name: 'ミン', jp: '日本（にほん）へ 来（き）た ばかりの ころは、日本語（にほんご）の 難（むずか）しさに 悩（なや）んで いました。でも 佐藤（さとう）先生（せんせい）が いつも 丁寧（ていねい）に 教（おし）えて くださった おかげで、勉強（べんきょう）の 楽（たの）しさが わかる ように なりました。', vi: 'Hồi mới sang Nhật tôi trăn trở mãi vì độ khó của tiếng Nhật. Nhưng nhờ cô Sato luôn tận tình dạy dỗ, tôi đã hiểu được niềm vui của việc học.' },
          { role: 'B', name: 'アキ', jp: '大変（たいへん）な ときほど 周りの（まわりの） 人（ひと）の 温（あたた）かみと 仲間（なかま）の 大切（たいせつ）さが よく わかります。感謝（かんしゃ）の 気持（きも）ちを 忘（わす）れずに、今度は（こんどは） 後輩（こうはい）を 応援（おうえん）して あげたいです。', vi: 'Càng lúc khó khăn càng cảm nhận rõ hơi ấm tình người và tầm quan trọng của bạn bè. Tôi muốn không quên lòng biết ơn để giúp lại khóa sau.' },
        ],
        questionJp: '41番：ミンさんは 何（なに）に 感謝（かんしゃ）して いますか。／ 42番：アキさんは これから 何（なに）を したいですか。',
        questionVi: 'Câu 41: Minh biết ơn điều gì? / Câu 42: Sau này Aki muốn làm gì?',
      },
      {
        code: 'WB-CD09-L06',
        title: 'JLPT 問題4 発話表現 · Tặng quà & Nhờ giúp đỡ',
        kind: 'jlpt-utterance',
        questionNumbers: [43, 44],
        introVi: 'Nghe 3 lựa chọn (1, 2, 3) cho mỗi tình huống lễ nghi.',
        lines: [
          { role: 'A', name: 'Câu 43', jp: '1: たいした ものでは ありませんが、どうぞ 召（め）し上（あ）がって ください。 2: これを やります。 3: くださいまして ありがとう。', vi: '1: Tuy chẳng đáng gì nhưng xin kính biếu anh dùng thử ạ. / 2: Tớ cho cái này này. / 3: Cảm ơn đã đưa.' },
          { role: 'B', name: 'Câu 44', jp: '1: 重（おも）くて 一人（ひとり）で 持（も）てないので、少（すこ）し 手伝（てつだ）って いただけませんか。 2: 手伝（てつだ）って くれましょうか。 3: 持（も）って あげません。', vi: '1: Nặng quá một mình không bê nổi, anh phụ em một tay được không ạ? / 2: Sai ngữ pháp くれましょうか. / 3: Không bê giúp.' },
        ],
      },
      {
        code: 'WB-CD09-L07',
        title: 'JLPT 問題5 即時応答 · Phản xạ kính ngữ cho-nhận',
        kind: 'jlpt-response',
        questionNumbers: [45, 46],
        introVi: 'Nghe câu nói và chọn câu đáp đúng quy tắc người trên – kẻ dưới.',
        lines: [
          { role: 'A', name: 'Câu 45', jp: 'わあ、ミンさん、こんな すてきな プレゼントを ありがとう！… 1: いいえ、いつも お世話（せわ）に なって いますから。 2: こちらこそ、いただきました。 3: はい、さしあげて ください。', vi: 'Oa Minh ơi cảm ơn món quà tuyệt thế này nhé! (1. Dạ không có gì, em luôn được anh giúp đỡ ạ / 2. Đã nhận / 3. Hãy kính tặng)' },
          { role: 'B', name: 'Câu 46', jp: 'この 重（おも）い 箱（はこ）、駅（えき）まで 運（はこ）んで あげようか。… 1: ありがとう！助（たす）かるよ。 2: はい、運（はこ）んで やりました。 3: いいえ、くださいます。', vi: 'Thùng nặng này tớ vác ra ga giúp cậu nhé? (1. Cảm ơn! Đỡ quá / 2. Đã vác cho / 3. Không, người trên cho)' },
        ],
      },
    ],
    questions: [
      clozeQ('wb-cd09', 1, 'WB-CD09-L01', '1', 'くださって', 'Người trên (đàn anh) làm giúp mình → てくださる.'),
      clozeQ('wb-cd09', 2, 'WB-CD09-L01', '2', 'あげる', 'Người nói giúp người khác → てあげる.'),
      clozeQ('wb-cd09', 3, 'WB-CD09-L01', '3', '召（め）し上（あ）がって ください', 'Mời người trên ăn/uống lịch sự: 召し上がってください.', ['めしあがってください']),
      clozeQ('wb-cd09', 4, 'WB-CD09-L01', '4', '習慣（しゅうかん）の ことです', 'Định nghĩa khái niệm: 〜というのは …のことです.', ['しゅうかんのことです']),
      clozeQ('wb-cd09', 5, 'WB-CD09-L01', '5', 'ほしい', 'Mong muốn ai làm gì cho mình: N に V-て ほしいです.'),
      dictQ('wb-cd09', 6, 'WB-CD09-L02', '1', '佐藤（さとう）先生（せんせい）が 私（わたし）の スピーチ原稿（げんこう）を 直（なお）して くださいました。', 'Chủ ngữ thầy cô → てくださいました.'),
      dictQ('wb-cd09', 7, 'WB-CD09-L02', '2', '先輩（せんぱい）に アルバイト先（さき）を 紹介（しょうかい）して いただいて 本当（ほんとう）に 助（たす）かりました。', 'Người nhận làm chủ ngữ + 先輩に → ていただいて.'),
      dictQ('wb-cd09', 8, 'WB-CD09-L02', '3', 'お世話（せわ）に なった 先生（せんせい）に コーヒーの セットを 差（さ）し上（あ）げました。', 'Tặng đồ cho người trên dùng 差し上げました.'),
      dictQ('wb-cd09', 9, 'WB-CD09-L02', '4', '試験（しけん）の 日（ひ）は 緊張（きんちょう）しないで 笑顔（えがお）で 頑張（がんば）って ほしいです。', 'Mong muốn tích cực gửi tới bạn bè/người thân.'),
      dictQ('wb-cd09', 10, 'WB-CD09-L02', '5', '周りの（まわりの） 人（ひと）の 優（やさ）しさと 心（こころ）の 温（あたた）かみに 深（ふか）く 感謝（かんしゃ）しました。', 'Danh từ hóa tính từ bằng 〜さ và 〜み.'),
      conjQ('wb-cd09', 11, 'あげる / くれる / もらう (Kính ngữ)', 'Viết dạng Kính ngữ/Khiêm nhường ngữ tương ứng của 3 động từ', 'さしあげる ／ くださる ／ いただく', 'Lưu ý bất quy tắc thể ます của くださる là くださいます.'),
      conjQ('wb-cd09', 12, '重（おも）い / 高（たか）い / 大切（たいせつ）(な) / 痛（いた）い', 'Danh từ hóa thành độ nặng/cao/quan trọng/nỗi đau (〜さ / 〜み)', '重（おも）さ ／ 高（たか）さ ／ 大切（たいせつ）さ ／ 痛（いた）み', 'Chú ý 痛い có 痛さ (mức độ đau) và 痛み (nỗi đau).'),
      conjQ('wb-cd09', 13, '来（き）て / 忘（わす）れないで (Mong ai làm / đừng làm)', 'Hoàn thành với 「N に 〜ほしい」', '来（き）て ほしいです ／ 忘（わす）れないで ほしいです', 'Phủ định dùng V-ないで ほしい (KHÔNG dùng V-なくて).'),
      conjQ('wb-cd09', 14, 'お歳暮（せいぼ） (Định nghĩa từ)', 'Hoàn thành mẫu 「〜というのは …の ことです」', 'お歳暮（せいぼ）と いうのは 年末（ねんまつ）に 贈（おく）る お礼（れい）の ことです', 'Dùng giải thích khái niệm/phong tục.'),
      transQ('wb-cd09', 15, 'Nhờ cô giáo tận tình dạy tiếng Nhật nên tôi mới thi đỗ được N4.', '先生（せんせい）が 丁寧（ていねい）に 日本語（にほんご）を 教（おし）えて くださった おかげで、N4に 合格（ごうかく） できました。', 'Kết hợp 〜てくださる và 〜おかげで.'),
      transQ('wb-cd09', 16, 'Vào ngày lễ tôi đã nhận được quà từ người chủ nhà tốt bụng.', 'お祝い（おいわい）の 日（ひ）に 親切（しんせつ）な 大家（おおや）さんから プレゼントを いただきました。', 'Chủ ngữ là mình nhận từ người trên → いただきました.'),
      transQ('wb-cd09', 17, 'Với bố mẹ, tôi mong bố mẹ đừng làm việc quá sức mà luôn giữ gìn sức khỏe.', '両親（りょうしん）には、仕事（しごと）を 無理（むり）しないで いつまでも 元気（げんき）で いて ほしいです。', 'Dùng 〜ないで + 〜てほしいです.'),
      transQ('wb-cd09', 18, 'Thứ gọi là "Ochuugen" là món quà biếu cảm ơn vào mùa hè ở Nhật.', '「お中元（ちゅうげん）」と いうのは、日本（にほん）で 夏（なつ）に 感謝（かんしゃ）の 気持（きも）ちを 贈（おく）る プレゼントの ことです。', 'Định nghĩa khái niệm văn hóa bằng 〜というのは〜のことです.'),
      readPracQ(
        'wb-cd09',
        19,
        'Trong thiệp cảm ơn gửi bác chủ nhà, bạn Nam đã nhận được sự giúp đỡ gì khi mới dọn tới ở?',
        '引（ひ）っ越（こ）した ばかりの とき、ごみ出（だ）しや 近所（きんじょ）の 案内（あんない）を して いただいた こと',
        'Thư nêu rõ lúc mới chuyển nhà bác chủ nhà đã chỉ dẫn tận tình cách đổ rác và đi lại quanh khu phố, còn chia sẻ rau vườn nhà.',
        {
          title: 'Thư cảm ơn thực tế · Thiệp cảm ơn bác Chủ nhà khi về nước nghỉ phép (お礼状)',
          bodyJp:
            '鈴木（すずき）様（さま）\n寒（さむ）さが 厳（きび）しく なって まいりましたが、お元気（げんき）で いらっしゃいますか。\nこの 一年間（いちねんかん）、本当（ほんとう）に お世話（せわ）に なりました。特（とく）に 日本（にほん）へ 引（ひ）っ越（こ）した ばかりの ころ、ごみの 出（だ）し方（かた）や 近所（きんじょ）の 安（やす）い スーパーの 場所（ばしょ）を 丁寧（ていねい）に 教（おし）えて いただいた こと、今でも（いまでも） 感謝（かんしゃ）して います。\n来週（らいしゅう） ベトナムへ 帰国（きこく）いたしますが、お礼（れい）に 国（くに）の お茶（ちゃ）と お菓子（かし）を お贈（おく）りします。どうぞ よろしく お願（ねが）いいたします。',
          bodyVi:
            'Kính gửi bác Suzuki: Trời bắt đầu trở lạnh rồi, bác vẫn khỏe chứ ạ? Suốt 1 năm qua cháu đã nhận được rất nhiều sự giúp đỡ từ bác. Đặc biệt là hồi mới dọn tới, bác đã tận tình chỉ cháu cách phân loại rác và vị trí các siêu thị giá rẻ gần nhà, cháu vẫn luôn biết ơn điều đó. Tuần tới cháu sẽ về Việt Nam, xin phép gửi biếu bác chút trà và bánh kẹo quê hương làm quà cảm ơn.',
        },
        ['ごみ出しや 近所の スーパーの 場所を 教えて いただいた'],
      ),
      readPracQ(
        'wb-cd09',
        20,
        'Bạn Nam định tặng bác chủ nhà món quà gì để cảm ơn trước khi về nước?',
        '国（くに）（ベトナム）の お茶（ちゃ）と お菓子（かし）',
        'Câu cuối ghi rõ: tôi xin gửi biếu trà và bánh kẹo của Việt Nam để cảm ơn.',
        {
          title: 'Thư cảm ơn thực tế · Thiệp cảm ơn bác Chủ nhà khi về nước nghỉ phép (お礼状)',
          bodyJp:
            '鈴木（すずき）様（さま）\n寒（さむ）さが 厳（きび）しく なって まいりましたが、お元気（げんき）で いらっしゃいますか。\nこの 一年間（いちねんかん）、本当（ほんとう）に お世話（せわ）に なりました。特（とく）に 日本（にほん）へ 引（ひ）っ越（こ）した ばかりの ころ、ごみの 出（だ）し方（かた）や 近所（きんじょ）の 安（やす）い スーパーの 場所（ばしょ）を 丁寧（ていねい）に 教（おし）えて いただいた こと、今でも（いまでも） 感謝（かんしゃ）して います。\n来週（らいしゅう） ベトナムへ 帰国（きこく）いたしますが、お礼（れい）に 国（くに）の お茶（ちゃ）と お菓子（かし）を お贈（おく）りします。どうぞ よろしく お願（ねが）いいたします。',
          bodyVi:
            'Kính gửi bác Suzuki: Trời bắt đầu trở lạnh rồi, bác vẫn khỏe chứ ạ? Suốt 1 năm qua cháu đã nhận được rất nhiều sự giúp đỡ từ bác. Đặc biệt là hồi mới dọn tới, bác đã tận tình chỉ cháu cách phân loại rác và vị trí các siêu thị giá rẻ gần nhà, cháu vẫn luôn biết ơn điều đó. Tuần tới cháu sẽ về Việt Nam, xin phép gửi biếu bác chút trà và bánh kẹo quê hương làm quà cảm ơn.',
        },
        ['お茶とお菓子'],
      ),
      // Khu B · 16 Mondai JLPT (21..46)
      jlptQ('wb-cd09', 21, 'jlpt-kanji-read', 'Khu B · 文字・語彙 問題1 漢字読み', '先輩（せんぱい）に いつも 親切（しんせつ）に して いただき、<u>感謝</u>して います。', ['かんしゃ', 'がんしゃ', 'かんじゃ', 'けんしゃ'], 0, '感謝 đọc là かんしゃ (biết ơn).'),
      jlptQ('wb-cd09', 22, 'jlpt-kanji-write', 'Khu B · 文字・語彙 問題2 表記', '友達（ともだち）が 私（わたし）の 引っ越（ひっこ）しを <u>てつだって</u> くれました。', ['手立って', '手伝って', '取伝って', '待伝って'], 1, 'てつだう = 手伝う (giúp đỡ).'),
      jlptQ('wb-cd09', 23, 'jlpt-vocab-context', 'Khu B · 文字・語彙 問題3 文脈規定', '合格（ごうかく） できた のは、いつも 応援（おうえん）して くれた 家族（かぞく）の （　　）です。', ['せい', 'おかげ', 'つもり', 'あいだ'], 1, 'おかげで / おかげです = nhờ ơn (cho kết quả tốt đẹp).'),
      jlptQ('wb-cd09', 24, 'jlpt-synonym', 'Khu B · 文字・語彙 問題4 言い換え類義', '昨日（きのう）、先生（せんせい）の お宅（たく）へ <u>伺（うかが）いました</u>。', ['行（い）きました', '来（き）ました', '帰（かえ）りました', '泊（と）まりました'], 0, '伺う = thăm hỏi, tới nhà/văn phòng người trên (khiêm nhường ngữ của 行く).'),
      jlptQ('wb-cd09', 25, 'jlpt-usage', 'Khu B · 文字・語彙 問題5 用法', 'Chọn câu dùng ĐÚNG từ 「温（あたた）かみ」:', [
        'みんなの メッセージを 読（よ）んで、人（ひと）の 心（こころ）の 温（あたた）かみを 感（かん）じました。',
        'この スープの 温（あたた）かみは 80度（ど）です。',
        '今日（きょう）は とても 温（あたた）かみ な 日（ひ）です。',
        '電子（でんし）レンジで おべんとうを 温（あたた）かみします。',
      ], 0, '温かみ = hơi ấm tình cảm / sự ấm áp về tinh thần (đối chiếu 温かさ).'),
      jlptQ('wb-cd09', 26, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', '私（わたし）は 弟（おとうと）に 日本語（にほんご）の 辞書（じしょ）を （　　）。', ['やりました／あげました', 'くださいました', 'いただきました', 'くれました'], 0, 'Chủ ngữ 私 は đưa cho em trai → あげました (hoặc やりました).'),
      jlptQ('wb-cd09', 27, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', '田中（たなか）先生（せんせい）が 私（わたし）に すてき な 万年筆（まんねんひつ）を （　　）。', ['さしあげました', 'いただきました', 'くださいました', 'あげました'], 2, 'Thầy giáo (người trên) làm chủ ngữ が tặng cho tôi → くださいました.'),
      jlptQ('wb-cd09', 28, 'jlpt-grammar-star', 'Khu B · 文法 問題2 文の文法2 (★)', 'この 箱（はこ）の ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ 知（し）って いますか。', ['重（おも）さが', 'どの', 'くらい', 'あるか'], 2, 'Thứ tự đúng: [重さが] [どの] [★ くらい] [あるか] 知っていますか.'),
      jlptQ('wb-cd09', 29, 'jlpt-grammar-star', 'Khu B · 文法 問題2 文の文法2 (★)', '卒業（そつぎょう） ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ ほしいです。', ['これからも', '友達（ともだち）で', 'しても', 'ずっと'], 3, 'Thứ tự đúng: [しても] [これからも] [★ ずっと] [友達で] (いて) ほしいです.'),
      jlptQ('wb-cd09', 30, 'jlpt-grammar-passage', 'Khu B · 文法 問題3 文章の文法', 'Điền ô ( 30 ) trong đoạn văn:', ['あげました', 'くれました', 'いただきました', 'さしあげました'], 1, 'Bạn Nhật chở đi bằng ô tô: 連れて行って くれました.', {
        passage: {
          title: 'Đoạn văn · Món quà tri ân cuối năm',
          bodyJp: '日本（にほん）へ 来（き）て から、いろいろな 人（ひと）に 助（たす）けて もらいました。先週（せんしゅう）は 友達（ともだち）の ケンさんが 車（くるま）で 私（わたし）を 富士山（ふじさん）へ 連（つ）れて 行（い）って （ 30 ）。その お礼（れい）に、帰（かえ）ってから ベトナムの コーヒーを （ 31 ） つもりです。',
          bodyVi: 'Từ khi sang Nhật tôi được nhiều người giúp đỡ. Tuần trước cậu bạn Ken chở tôi đi núi Phú Sĩ bằng ô tô. Để cảm ơn, về nhà tôi định tặng bạn cà phê Việt Nam.',
        },
      }),
      jlptQ('wb-cd09', 31, 'jlpt-grammar-passage', 'Khu B · 文法 問題3 文章の文法', 'Điền ô ( 31 ) trong đoạn văn ở trên:', ['もらう', 'あげる', 'くれる', 'くださる'], 1, 'Tặng lại cho bạn thân đồng trang lứa: あげる.'),
      jlptQ('wb-cd09', 32, 'jlpt-read-short', 'Khu B · 読解 問題4 内容理解（短文）', '「お歳暮（せいぼ）」と いうのは 何（なん）ですか。', ['夏（なつ）に 友達（ともだち）と 旅行（りょこう）する こと', '年末（ねんまつ）の 12月（じゅうにがつ）ごろ、一年間（いちねんかん） お世話（せわ）に なった 人（ひと）へ 感謝（かんしゃ）の ため 贈（おく）る プレゼントの こと', '入学式（にゅうがくしき）の テストの こと', '卒業式（そつぎょうしき）で 歌（うた）う 歌（うた）の こと'], 1, 'Oseibo là tập quán tặng quà vào tháng 12 cuối năm để tri ân thầy cô, cấp trên, người thân đã giúp đỡ suốt cả năm.', {
        passage: {
          title: 'Bài đọc ngắn 1 · Phong tục biếu quà cuối năm Oseibo (お歳暮)',
          bodyJp:
            '日本（にほん）には 一年（いちねん）の 間（あいだ） お世話（せわ）に なった 先生（せんせい）や 上司（じょうし）、親戚（しんせき）などに 感謝（かんしゃ）の 気持（きも）ちを 伝（つた）える 「お歳暮（せいぼ）」と いう 大切（たいせつ）な 習慣（しゅうかん）が あります。\n毎年（まいとし） 12月（じゅうにがつ） 上旬（じょうじゅん）から 20日（はつか）ごろまでに、お菓子（かし）や お茶（ちゃ）、ジュース、ハムなどを 贈（おく）る ことが 多（おお）いです。送（おく）る 前（まえ）に 相手（あいて）の 家族（かぞく）構成（こうせい）や 好（す）きな ものを 考（かんが）えて 選（えら）ぶ のが マナーです。',
          bodyVi:
            'Ở Nhật có phong tục quan trọng gọi là "Oseibo" nhằm gửi lòng biết ơn tới thầy cô, cấp trên, họ hàng đã giúp đỡ suốt một năm qua. Hàng năm khoảng từ đầu đến ngày 20 tháng 12, người Nhật thường biếu bánh kẹo, trà, nước ép hay thịt nguội. Phép lịch sự là trước khi gửi nên suy nghĩ xem gia đình người nhận gồm ai và thích món gì.',
        },
      }),
      jlptQ('wb-cd09', 33, 'jlpt-read-short', 'Khu B · 読解 問題4 内容理解（短文）', '手土産（てみやげ）を 持（も）って 誰（だれ）かの 家（いえ）を 訪（おとず）れる とき、いつ 渡（わた）す のが 正（ただ）しいですか。', ['玄関（げんかん）で 靴（くつ）を 脱（ぬ）ぐ 前（まえ）に すぐ 渡（わた）します', '部屋（へや）に 通（とお）されて、あいさつを 済（す）ませた あと、紙袋（かみぶくろ）から 出（だ）して 両手（りょうて）で 渡（わた）します', '帰り（かえり）ぎわに 黙（だま）って 玄関（げんかん）に 置（お）いて きます', '紙袋（かみぶくろ）に 入（い）れた まま テーブルに 投（な）げます'], 1, 'Theo phép lịch sự, sau khi vào phòng và chào hỏi xong thì lấy quà ra khỏi túi giấy, đưa bằng 2 tay và nói một lời khiêm tốn.', {
        passage: {
          title: 'Bài đọc ngắn 2 · Phép lịch sự khi mang quà tới thăm nhà người Nhật',
          bodyJp:
            '日本（にほん）で 先生（せんせい）や 友達（ともだち）の お宅（たく）へ 伺（うかが）う ときは、小（ちい）さい 手土産（てみやげ）を 持（も）って いく ことが 多（おお）いです。\nプレゼントを 渡（わた）す とき、玄関（げんかん）で すぐ 出（だ）す のでは なく、部屋（へや）に 通（とお）されて あいさつが 終（お）わってから 渡（わた）す のが 正（ただ）しい マナーです。その 際（さい）、ホコリなどを 防（ふせ）ぐ ための 紙袋（かみぶくろ）から 箱（はこ）を 出（だ）して、「つまらない ものですが…」と 言いながら 両手（りょうて）で 相手（あいて）へ 差し出（さしだ）しましょう。',
          bodyVi:
            'Ở Nhật khi tới thăm nhà thầy cô hay bạn bè thường mang theo món quà nhỏ. Khi tặng quà, phép lịch sự đúng là không đưa ngay ngoài cửa mà đợi được mời vào phòng chào hỏi xong mới tặng. Lúc đó hãy rút hộp quà ra khỏi túi giấy đựng (vì túi giấy dùng để che bụi đường), nói câu "Món quà mọn xin gửi anh/chị..." và đưa bằng hai tay.',
        },
      }),
      jlptQ('wb-cd09', 34, 'jlpt-read-mid', 'Khu B · 読解 問題5 内容理解（中文）', '筆者（ひっしゃ）が 先輩（せんぱい）に 感謝（かんしゃ）して いる 一番（いちばん）の 理由（りゆう）は 何（なん）ですか。', ['毎月（まいつき） お金（かね）を くれた から', '引っ越（ひっこ）しの 手伝（てつだ）いから アルバイト紹介（しょうかい）、スピーチ添削（てんさく）まで いつも 親身（しんみ）に 助（たす）けて くれた から', 'カメラを 貸（か）して もらった から', '毎日（まいにち） カレーを 作（つく）って くれた から'], 1, 'Anh Takashi đã tận tâm giúp từ việc chuyển nhà, giới thiệu việc làm thêm đến sửa bài phát biểu.', {
        passage: {
          title: 'Bài đọc trung bình · Lòng biết ơn dành cho đàn anh & Lời hứa với đàn em',
          bodyJp:
            '私が（わたしが） 日本（にほん）で 不安（ふあん）なく 充実（じゅうじつ）した 毎日（まいにち）を 過（す）ごせて いる のは、同じ（おなじ） 大学（だいがく）の タカシ先輩（せんぱい）の おかげです。\n先月（せんげつ） 新（あたら）しい アパートへ 引（ひ）っ越（こ）しを した ときは、休（やす）みの 日（ひ）なのに わざわざ 車（くるま）を 出（だ）して、重（おも）い 荷物（にもつ）を 部屋（へや）まで 運（はこ）んで くださいました。また、なかなか 見つからなかった アルバイト先（さき）を 紹介（しょうかい）して いただいたり、大学（だいがく）の スピーチ大会（たいかい）の 原稿（げんこう）を 夜（よる） 遅（おそ）くまで 直（なお）して いただいたり、本当（ほんとう）に お世話（せわ）に なりました。\nタカシ先輩（せんぱい）は 来年（らいねん）の 春（はる） 卒業（そつぎょう）して 別（べつ）の 県（けん）へ 就職（しゅうしょく）されます。私（わたし）も 後輩（こうはい）が 困（こま）って いたら、先輩（せんぱい）から いただいた 温（あたた）かい 優（やさ）しさを 忘（わす）れずに、同じように 助（たす）けて あげたい と 強（つよ）く 思（おも）います。',
          bodyVi:
            'Việc tôi có thể sống những ngày đầy ý nghĩa mà không còn lo lắng tại Nhật là nhờ anh Takashi học cùng trường. Tháng trước khi tôi chuyển sang căn hộ mới, dù là ngày nghỉ anh vẫn cất công lái xe tới chuyển giúp đống hành lý nặng lên tận phòng. Ngoài ra anh còn giới thiệu giúp chỗ làm thêm mà mãi tôi chưa tìm được, rồi thức tới khuya sửa bản thảo cho cuộc thi phát biểu ở trường nữa. Mùa xuân tới anh Takashi sẽ tốt nghiệp và đi làm ở tỉnh khác. Sau này nếu đàn em khóa dưới gặp khó khăn, tôi nhất định sẽ không quên sự ấm áp nhận được từ anh để giúp đỡ lại các bạn ấy y như vậy.',
        },
      }),
      jlptQ('wb-cd09', 35, 'jlpt-read-mid', 'Khu B · 読解 問題5 内容理解（中文）', '筆者（ひっしゃ）は 来年（らいねん）の 春（はる） 以降（いこう）、後輩（こうはい）に 対（たい）して どう しよう と 思（おも）って いますか。', ['タカシ先輩（せんぱい）の ように 優（やさ）しく 助（たす）けて あげたい', '後輩（こうはい）には 厳（きび）しく 怒（おこ）る つもりだ', '別（べつ）の 県（けん）へ 引（ひ）っ越（こ）して 会（あ）わない', 'アルバイト代（だい）を 借り（かり）たい'], 0, 'Cuối đoạn 3: tác giả muốn nhớ mãi sự ấm áp của anh Takashi để giúp đỡ đàn em y như vậy.'),
      jlptQ('wb-cd09', 36, 'jlpt-read-info', 'Khu B · 読解 問題6 情報検索', 'Bạn muốn chọn quà Oseibo giá dưới 3,500 yên (gồm phí ship nội địa) để tặng bác chủ nhà lớn tuổi không uống được cà phê, không uống rượu và tránh đồ dễ vỡ. Chọn hộp nào?', ['Set A · Cà phê hạt đặc sản (3,000đ)', 'Set B · Bộ tách trà bằng sứ (3,200đ)', 'Set C · Trà xanh & Bánh Wagashi hộp thiếc (2,800đ · Miễn phí ship)', 'Set E · Nước ép hoa quả chai thủy tinh (3,100đ)'], 2, 'Set C giá 2,800 yên, miễn phí vận chuyển (trọn gói <= 3,500), không caffeine, không cồn và đựng trong hộp thiếc không lo vỡ.', {
        passage: {
          title: 'Danh mục Quà Oseibo (お歳暮カタログ)',
          bodyJp: '冬（ふゆ）の お礼（れい） 贈り物（おくりもの） （送料（そうりょう）込（こ）み 案内（あんない））',
          bodyVi: 'Danh mục quà tặng tri ân cuối năm kèm điều kiện vận chuyển.',
          tableRows: [
            ['Set A · Cà phê hạt đặc sản', '3,000 yên (Miễn ship) · Đồ uống có caffeine'],
            ['Set B · Bộ tách trà gốm sứ', '3,200 yên (Miễn ship) · Đồ gốm sứ dễ vỡ'],
            ['Set C · Trà xanh & Bánh Wagashi (Hộp thiếc)', '2,800 yên (Miễn ship) · Hợp mọi lứa tuổi · Không vỡ'],
            ['Set D · Bộ rượu vang nhập khẩu', '4,500 yên (Miễn ship) · Đồ uống có cồn · Chai thủy tinh'],
            ['Set E · Nước ép táo 100% (3 chai thủy tinh)', '3,100 yên (+500 yên phí ship = 3,600 yên) · Chai dễ vỡ'],
            ['※ Dịch vụ gói quà', 'Tặng kèm thiệp ghi lời chúc (メッセージカード) và giấy gói truyền thống のし miễn phí.'],
          ],
        },
      }),
      jlptQ('wb-cd09', 37, 'jlpt-listen-task', 'Khu B · 聴解 問題1 課題理解', 'カメラを 借（か）りた リンさんは、撮影（さつえい）が 終（お）わったら 何（なに）を しますか。', ['1か月（いっかげつ） 自分（じぶん）の 部屋（へや）に 置（お）いて おきます', 'すぐ きれいに 拭（ふ）いて 返（かえ）します', '別（べつ）の 友達（ともだち）に 貸（か）します', '写真を 全部（ぜんぶ） 消（け）します'], 1, 'Lau sạch sẽ và trả lại ngay sau khi chụp xong.', { trackCode: 'WB-CD09-L03' }),
      jlptQ('wb-cd09', 38, 'jlpt-listen-task', 'Khu B · 聴解 問題1 課題理解', '佐藤（さとう）先生（せんせい）への お礼（れい）に 何（なに）を 贈（おく）りますか。', ['高（たか）い 万年筆（まんねんひつ）', 'クラス全員（ぜんいん）の メッセージカードと 花束（はなたば）', '現金（げんきん）', 'カメラ'], 1, 'Tặng thiệp cả lớp viết và bó hoa.', { trackCode: 'WB-CD09-L03' }),
      jlptQ('wb-cd09', 39, 'jlpt-listen-point', 'Khu B · 聴解 問題2 ポイント理解', 'ミンさんの 自転車（じてんしゃ）は 誰（だれ）が 直（なお）して くれましたか。', ['自分（じぶん）で 直（なお）しました', '駅（えき）の 近く（ちかく）の 自転車屋（じてんしゃや）のおじさん', '警察（けいさつ）の 人（ひと）', 'ケンさん'], 1, 'Chú chủ tiệm xe đạp sửa miễn phí giúp.', { trackCode: 'WB-CD09-L04' }),
      jlptQ('wb-cd09', 40, 'jlpt-listen-point', 'Khu B · 聴解 問題2 ポイント理解', '「お中元（ちゅうげん）」は いつごろ 贈（おく）りますか。', ['1月（いちがつ）', '4月（しがつ）', '7月（しちがつ）ごろ', '12月（じゅうにがつ）ごろ'], 2, 'Tháng 7 mùa hè là Ochuugen; tháng 12 là Oseibo.', { trackCode: 'WB-CD09-L04' }),
      jlptQ('wb-cd09', 41, 'jlpt-listen-summary', 'Khu B · 聴解 問題3 概要理解', 'Nghe phát biểu của Minh và chọn ý chính.', ['佐藤（さとう）先生（せんせい）が 丁寧（ていねい）に 教（おし）えて くださった おかげで、勉強（べんきょう）の 楽（たの）しさが わかった こと', '日本語（にほんご）の 勉強（べんきょう）を やめた こと', '友達（ともだち）と けんかした こと', '日本（にほん）へ 行（い）きたく ない こと'], 0, 'Biết ơn cô Sato giúp nhận ra niềm vui khi học.', { trackCode: 'WB-CD09-L05', hidePromptOnPdf: true }),
      jlptQ('wb-cd09', 42, 'jlpt-listen-summary', 'Khu B · 聴解 問題3 概要理解', 'Nghe chia sẻ của Aki và chọn điều bạn ấy muốn làm.', ['誰（だれ）とも 話（はな）さない', '感謝（かんしゃ）を 忘（わす）れず、今度は（こんどは） 後輩（こうはい）を 応援（おうえん）して あげたい', '一人（ひとり）で 遊（あそ）ぶ', '引っ越（ひっこ）しする'], 1, 'Giữ lòng biết ơn và muốn cổ vũ giúp đỡ các bạn khóa sau.', { trackCode: 'WB-CD09-L05', hidePromptOnPdf: true }),
      jlptQ('wb-cd09', 43, 'jlpt-listen-utterance', 'Khu B · 聴解 問題4 発話表現', 'Tình huống: Bạn biếu món bánh đặc sản quê nhà cho đàn anh đã giúp mình chuyển nhà. [➔ Bạn]', ['1. たいしたものではありませんが、どうぞ召し上がってください。', '2. これをやります。', '3. くださいましてありがとう。'], 0, 'Mẫu câu khiêm tốn khi biếu quà ăn uống cho người trên.', { trackCode: 'WB-CD09-L06', hideOptionsOnPdf: true, subPrompt: 'Nhà mới · ➔ Bạn trao quà cảm ơn đàn anh' }),
      jlptQ('wb-cd09', 44, 'jlpt-listen-utterance', 'Khu B · 聴解 問題4 発話表現', 'Tình huống: Thùng đồ nặng quá, bạn nhờ đồng nghiệp phụ khiêng một tay. [➔ Bạn]', ['1. 重くて一人で持てないので、少し手伝っていただけませんか。', '2. 手伝ってくれましょうか。', '3. 持ってあげません。'], 0, 'Nhờ giúp đỡ lịch sự: 手伝っていただけませんか.', { trackCode: 'WB-CD09-L06', hideOptionsOnPdf: true, subPrompt: 'Ngoài cửa · ➔ Bạn nhờ người khác phụ khiêng đồ' }),
      jlptQ('wb-cd09', 45, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', 'わあ、ミンさん、こんなすてきなプレゼントをありがとう！', ['1. いいえ、いつもお世話になっていますから。', '2. こちらこそ、いただきました。', '3. はい、さしあげてください。'], 0, 'Đáp lại khi người khác cảm ơn quà mình tặng.', { trackCode: 'WB-CD09-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
      jlptQ('wb-cd09', 46, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', 'この重い箱、駅まで運んであげようか。', ['1. ありがとう！助かるよ。', '2. はい、運んでやりました。', '3. いいえ、くださいます。'], 0, 'Nhận lời giúp đỡ tự nhiên từ bạn bè.', { trackCode: 'WB-CD09-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
    ],
  },
]
