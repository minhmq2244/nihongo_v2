import type { WorkbookSet } from './types'
import { clozeQ, conjQ, dictQ, jlptQ, readPracQ, transQ } from './helpers'

export const N4_SETS_2: WorkbookSet[] = [
  // =====================================================================
  // WB-CD04 · N4 CHỦ ĐỀ 4: NHÀ Ở, SHIYAKUSHO & PHÂN LOẠI RÁC (46 câu)
  // =====================================================================
  {
    id: 'wb-cd04',
    group: 'n4-topic',
    level: 'N4',
    badge: 'N4 Chủ đề 4 · Ưu tiên',
    title: 'N4 Chủ đề 4 · Nhà trọ, Thủ tục Shiyakusho & Phân loại rác',
    subtitle: '自動詞-ている vs 他動詞-てある, 〜ておく, 〜てしまう, 命令/禁止, 〜ことにする/なる, ように',
    unitRefs: ['cd04'],
    estimatedMinutes: 50,
    tracks: [
      {
        code: 'WB-CD04-L01',
        title: 'Thủ tục tại Tòa thị chính & Quy định phòng trọ (Cloze)',
        kind: 'cloze',
        questionNumbers: [1, 2, 3, 4, 5],
        introVi: 'Nghe nhân viên tòa thị chính & quản lý dặn dò, điền 5 cụm từ còn thiếu.',
        clozeLines: [
          { role: 'B', name: 'ミン', jpWithBlanks: '先週（せんしゅう） 引（ひ）っ越（こ）した ので、［ 1 ］ の 手続き（てつづき）を お願（ねが）いします。', vi: 'Tuần trước em mới chuyển nhà nên cho em làm thủ tục bảo hiểm y tế quốc dân ạ.' },
          { role: 'A', name: '職員', jpWithBlanks: 'この 申込書（もうしこみしょ）に 新（あたら）しい 住所（じゅうしょ）を ［ 2 ］ ください。印鑑（いんかん）は いりませんよ。', vi: 'Hãy điền địa chỉ mới vào tờ đơn này nhé. Không cần con dấu đâu.' },
          { role: 'A', name: '管理人', jpWithBlanks: 'アパートでは、燃（も）える ごみは 毎週（まいしゅう） 火曜日（かようび）に 出（だ）す ［ 3 ］。', vi: 'Ở chung cư, rác cháy được theo quy định mang ra vào thứ Ba hàng tuần.' },
          { role: 'B', name: 'ミン', jpWithBlanks: 'わかりました。ペットボトルは 中（なか）を 洗（あら）って ［ 4 ］。', vi: 'Cháu hiểu rồi ạ. Chai nhựa cháu sẽ rửa sạch sẵn trước.' },
          { role: 'A', name: '管理人', jpWithBlanks: 'あと、玄関（げんかん）に 荷物（にもつ）を 置（お）いた ［ 5 ］ に しないで ね。', vi: 'Với lại đừng để nguyên hành lý ở cửa ra vào nhé.' },
        ],
        lines: [
          { role: 'B', name: 'ミン', jp: '先週（せんしゅう） 引（ひ）っ越（こ）した ので、国民健康保険（こくみんけんこうほけん） の 手続き（てつづき）を お願（ねが）いします。', vi: 'Tuần trước em mới chuyển nhà nên cho em làm thủ tục bảo hiểm y tế quốc dân ạ.' },
          { role: 'A', name: '職員', jp: 'この 申込書（もうしこみしょ）に 新（あたら）しい 住所（じゅうしょ）を 記入（きにゅう）して ください。印鑑（いんかん）は いりませんよ。', vi: 'Hãy điền địa chỉ mới vào tờ đơn này nhé. Không cần con dấu đâu.' },
          { role: 'A', name: '管理人', jp: 'アパートでは、燃（も）える ごみは 毎週（まいしゅう） 火曜日（かようび）に 出（だ）す ことに なって います。', vi: 'Ở chung cư, rác cháy được theo quy định mang ra vào thứ Ba hàng tuần.' },
          { role: 'B', name: 'ミン', jp: 'わかりました。ペットボトルは 中（なか）を 洗（あら）って おきます。', vi: 'Cháu hiểu rồi ạ. Chai nhựa cháu sẽ rửa sạch sẵn trước.' },
          { role: 'A', name: '管理人', jp: 'あと、玄関（げんかん）に 荷物（にもつ）を 置（お）いた まま に しないで ね。', vi: 'Với lại đừng để nguyên hành lý ở cửa ra vào nhé.' },
        ],
      },
      {
        code: 'WB-CD04-L02',
        title: 'Nghe chép chính tả 5 câu nhà ở & quy tắc sinh hoạt',
        kind: 'dictation',
        questionNumbers: [6, 7, 8, 9, 10],
        introVi: 'Nghe và chép nguyên văn 5 câu ngữ pháp Chủ đề 4.',
        lines: [
          { role: 'B', name: 'Câu 1', jp: 'テーブルの 上（うえ）に 書類（しょるい）が 置（お）いて あります。', vi: 'Trên bàn đã có hồ sơ được đặt sẵn.' },
          { role: 'A', name: 'Câu 2', jp: 'ゴミ置（お）き場（ば）の 鍵（かぎ）は いつも 閉（し）まって います。', vi: 'Cửa bãi rác lúc nào cũng đang khóa.' },
          { role: 'B', name: 'Câu 3', jp: 'うっかり 部屋（へや）に カギを 忘（わす）れて しまいました。', vi: 'Tôi lỡ sơ ý quên chìa khóa trong phòng mất rồi.' },
          { role: 'A', name: 'Câu 4', jp: '健康（けんこう）の ために、夜（よる） 11時（じゅういちじ）に 寝（ね）る ことに しました。', vi: 'Vì sức khỏe, tôi quyết định đi ngủ lúc 11 giờ đêm.' },
          { role: 'B', name: 'Câu 5', jp: '地震（じしん）の とき すぐ 逃（に）げられる ように、水（みず）を 買（か）って おきます。', vi: 'Để chạy thoát ngay khi động đất, tôi mua sẵn nước uống.' },
        ],
      },
      {
        code: 'WB-CD04-L03',
        title: 'JLPT 問題1 課題理解 · Phân loại rác & Xem phòng',
        kind: 'jlpt-task',
        questionNumbers: [37, 38],
        introVi: 'Nghe hướng dẫn xử lý rác cỡ lớn và thủ tục ở tòa thị chính.',
        lines: [
          { role: 'B', name: 'ミン', jp: '管理人（かんりにん）さん、古（ふる）い 机（つくえ）を 捨（す）てたいんですが、指定（してい）の 袋（ふくろ）に 入（い）れれば いいですか。', vi: 'Bác quản lý ơi, cháu muốn bỏ cái bàn cũ thì bỏ vào túi quy định được không ạ?' },
          { role: 'A', name: '管理人', jp: 'いや、大（おお）きい ものは 粗大（そだい）ごみだから 勝手（かって）に 出（だ）しては いけないよ。まず 市役所（しやくしょ）の 受付（うけつけ）へ 電話（でんわ）して 予約（よやく）して ね。', vi: 'Không, đồ to là rác cỡ lớn không tự ý vứt được đâu. Trước hết gọi điện tới quầy tiếp nhận tòa thị chính đặt lịch nhé.' },
          { role: 'A', name: '職員', jp: '住民票（じゅうみんひょう）は 今（いま） 発行（はっこう）できますが、保険証（ほけんしょう）は 5番（ごばん）窓口（まどぐち）で 申し込（もうしこ）んで ください。後日（ごじつ） 家（いえ）へ 届（とど）きますよ。', vi: 'Giấy cư trú cấp ngay bây giờ được, còn thẻ bảo hiểm hãy đăng ký ở quầy số 5 nhé. Vài hôm sau sẽ gửi về nhà.' },
        ],
      },
      {
        code: 'WB-CD04-L04',
        title: 'JLPT 問題2 ポイント理解 · Chi phí & Lý do chuyển nhà',
        kind: 'jlpt-point',
        questionNumbers: [39, 40],
        introVi: 'Nghe chi tiết tiền cọc/tiền lễ và lý do chọn căn hộ.',
        lines: [
          { role: 'A', name: '店員', jp: 'こちらの アパートは 家賃（やちん）が 6万円（ろくまんえん）で、敷金（しききん）が 1か月（いっかげつ）分（ぶん）、礼金（れいきん）は ゼロです。', vi: 'Căn hộ này tiền nhà 6 man yên, tiền cọc 1 tháng, tiền lễ bằng không ạ.' },
          { role: 'B', name: '客', jp: '礼金（れいきん）が ない のは 助（たす）かりますね！ここに 決（き）めます。', vi: 'Không mất tiền lễ đỡ quá! Em quyết định chọn phòng này ạ.' },
          { role: 'A', name: '女', jp: 'ケンさん、どうして 今月（こんげつ） 引（ひ）っ越（こ）ししたんですか。前（まえ）の 部屋（へや）は 駅（えき）に 近（ちか）かったのに。', vi: 'Ken ơi sao tháng này lại chuyển nhà thế? Phòng trước gần ga lắm mà.' },
          { role: 'B', name: '男', jp: 'うん、近（ちか）かったんだけど、夜（よる） 隣（となり）の 部屋（へや）の 音（おと）が うるさくて 寝（ね）られなかった からなんだ。', vi: 'Ừ gần thật nhưng ban đêm phòng bên cạnh ồn quá không ngủ nổi nên mới chuyển đấy.' },
        ],
      },
      {
        code: 'WB-CD04-L05',
        title: 'JLPT 問題3 概要理解 · Quy tắc chung cư & Phòng chống động đất',
        kind: 'jlpt-summary',
        questionNumbers: [41, 42],
        introVi: 'Nghe khái quát thông báo khu phố.',
        lines: [
          { role: 'A', name: '町内会長', jp: '夜（よる） 10時（じゅうじ）を 過（す）ぎたら、洗濯機（せんたくき）を 使（つか）ったり 大（おお）きい 音（おと）を 出（だ）したり しないで ください。ゴミ置（お）き場（ば）も 夜（よる）は 閉（し）まって います。', vi: 'Sau 10 giờ đêm xin đừng bật máy giặt hay gây tiếng ồn lớn. Bãi tập kết rác ban đêm cũng khóa cửa.' },
          { role: 'B', name: '管理人', jp: 'いつ 地震（じしん）が 起（お）きるか わかりません。避難（ひなん）場所（ばしょ）は 歩（ある）いて 5分（ごふん）の 小学校（しょうがっこう）の 体育館（たいいくかん）です。水（みず）と 懐中電灯（かいちゅうでんとう）を 準備（じゅんび）して おいて ください。', vi: 'Không biết bao giờ động đất xảy ra. Nơi lánh nạn là nhà thi đấu trường tiểu học cách 5 phút đi bộ. Hãy chuẩn bị sẵn nước uống và đèn pin.' },
        ],
        questionJp: '41番：アパートで 注意（ちゅうい）された ことは 何（なん）ですか。／ 42番：地震（じしん）の ため 何（なに）を しますか。',
        questionVi: 'Câu 41: Bị nhắc nhở điều gì ở chung cư? / Câu 42: Cần chuẩn bị gì phòng động đất?',
      },
      {
        code: 'WB-CD04-L06',
        title: 'JLPT 問題4 発話表現 · Xem nhà & Làm thủ tục',
        kind: 'jlpt-utterance',
        questionNumbers: [43, 44],
        introVi: 'Nghe 3 lựa chọn (1, 2, 3) cho mỗi tình huống.',
        lines: [
          { role: 'A', name: 'Câu 43', jp: '1: 友達（ともだち）を 部屋（へや）に 呼（よ）んでも いいですか。 2: 大家（おおや）さんを 買（か）います。 3: カギを 忘（わす）れました。', vi: '1: Mời bạn về phòng chơi có được không ạ? / 2: Mua bác chủ nhà. / 3: Quên chìa khóa.' },
          { role: 'B', name: 'Câu 44', jp: '1: 転入届（てんにゅうとどけ）を 出（だ）したいんですが。 2: ごみを 捨（す）てても いいですか。 3: 引っ越（ひっこ）しましたか。', vi: '1: Em muốn nộp giấy báo chuyển đến ạ. / 2: Vứt rác được không? / 3: Anh chuyển nhà chưa?' },
        ],
      },
      {
        code: 'WB-CD04-L07',
        title: 'JLPT 問題5 即時応答 · Phản xạ nhà ở & đời sống',
        kind: 'jlpt-response',
        questionNumbers: [45, 46],
        introVi: 'Nghe câu hỏi và 3 đáp án 1, 2, 3.',
        lines: [
          { role: 'A', name: 'Câu 45', jp: 'エアコンは もう 部屋（へや）に 付（つ）いて いますか。… 1: はい、新（あたら）しいのが 付（つ）けて ありますよ。 2: はい、消（け）して しまいました。 3: いいえ、住（す）んで いません。', vi: 'Phòng có sẵn điều hòa chưa? (1. Có, đã lắp sẵn cái mới rồi / 2. Lỡ tắt mất rồi / 3. Không sống)' },
          { role: 'B', name: 'Câu 46', jp: '来月（らいげつ）の 引（ひ）っ越（こ）し、もう 決（き）まりましたか。… 1: はい、駅（えき）に 近（ちか）い 部屋（へや）に する ことに しました。 2: はい、決（き）めて しまいました。 3: いいえ、粗大（そだい）ごみです。', vi: 'Chuyện chuyển nhà tháng sau chốt chưa? (1. Rồi, tớ quyết định chọn phòng gần ga / 2. Lỡ chốt / 3. Là rác cỡ lớn)' },
        ],
      },
    ],
    questions: [
      clozeQ('wb-cd04', 1, 'WB-CD04-L01', '1', '国民健康保険（こくみんけんこうほけん）', 'Thủ tục bảo hiểm y tế quốc dân bắt buộc ở Shiyakusho.', ['こくみんけんこうほけん']),
      clozeQ('wb-cd04', 2, 'WB-CD04-L01', '2', '記入（きにゅう）して', '記入します = điền thông tin vào đơn.', ['きにゅうして']),
      clozeQ('wb-cd04', 3, 'WB-CD04-L01', '3', 'ことに なって います', 'Quy định khách quan chung: 〜ことになっています.'),
      clozeQ('wb-cd04', 4, 'WB-CD04-L01', '4', 'おきます', 'Làm sẵn trước: V-て おきます.'),
      clozeQ('wb-cd04', 5, 'WB-CD04-L01', '5', 'まま', 'Giữ nguyên trạng thái: V-た まま.'),
      dictQ('wb-cd04', 6, 'WB-CD04-L02', '1', 'テーブルの 上（うえ）に 書類（しょるい）が 置（お）いて あります。', 'Tha động từ + てあります: kết quả hành động có chủ đích.'),
      dictQ('wb-cd04', 7, 'WB-CD04-L02', '2', 'ゴミ置（お）き場（ば）の 鍵（かぎ）は いつも 閉（し）まって います。', 'Tự động từ + ています: trạng thái tự nhiên đang duy trì.'),
      dictQ('wb-cd04', 8, 'WB-CD04-L02', '3', 'うっかり 部屋（へや）に カギを 忘（わす）れて しまいました。', 'V-てしまいました: lỡ làm mất (tiếc nuối).'),
      dictQ('wb-cd04', 9, 'WB-CD04-L02', '4', '健康（けんこう）の ために、夜（よる） 11時（じゅういちじ）に 寝（ね）る ことに しました。', 'Quyết định tự bản thân đặt ra: 〜ことにしました.'),
      dictQ('wb-cd04', 10, 'WB-CD04-L02', '5', '地震（じしん）の とき すぐ 逃（に）げられる ように、水（みず）を 買（か）って おきます。', 'V(khả năng) + ように: để có thể làm gì.'),
      conjQ('wb-cd04', 11, '開（あ）きます vs 開（あ）けます', 'Hoàn thành cặp: 窓が ___ います ／ 窓を ___ あります', '開（あ）いて います ／ 開（あ）けて あります', 'Tự động từ dùng ています; Tha động từ dùng てあります.'),
      conjQ('wb-cd04', 12, '書（か）きます / 忘（わす）れます', 'Chuyển sang dạng Khẩu ngữ rút gọn 「〜ておく → 〜とく」 & 「〜てしまう → 〜ちゃう」', '書（か）いとく ／ 忘（わす）れちゃう', '〜ておく→とく (ぐ→どく); 〜てしまう→ちゃう (む→じゃう).'),
      conjQ('wb-cd04', 13, '入（はい）ります / 捨（す）てます', 'Chia sang Thể mệnh lệnh (命令形) và Thể cấm đoán (禁止形)', '入（はい）れ・入（はい）るな ／ 捨（す）てろ・捨（す）てるな', 'I: cột う→え; II: る→ろ; cấm đoán tất cả dùng V(từ điển) + な.'),
      conjQ('wb-cd04', 14, '分（わ）けます', 'Chuyển sang dạng Bị động phân loại 「〜に 分けられて います」', '分（わ）けられて います', 'Nhóm II: 分ける → 分けられる → 分けられています.'),
      transQ('wb-cd04', 15, 'Chai nhựa phải rửa sạch bên trong trước rồi mới bỏ vào rác tài nguyên.', 'ペットボトルは 中（なか）を 水（みず）で きれいに 洗（あら）って おいて から 資源（しげん）ごみに 出（だ）します。', 'Dùng 〜ておく trước khi bỏ rác.'),
      transQ('wb-cd04', 16, 'Vì ngày mai có lịch kiểm tra phòng nên tôi quyết định tối nay sẽ dọn dẹp gọn gàng.', '明日（あした） 部屋（へや）の 点検（てんけん）が ある ので、今夜（こんや） きれいに 片（かた）づける ことに しました。', 'Quyết định cá nhân dùng 〜ことにしました.'),
      transQ('wb-cd04', 17, 'Theo quy định của khu nhà, sau 10 giờ đêm không được bật máy giặt.', 'この アパートでは 夜（よる） 10時（じゅうじ） 過（す）ぎたら、洗濯機（せんたくき）を 使（つか）わない ことに なって います。', 'Quy tắc khu tập thể dùng 〜ことになっています.'),
      transQ('wb-cd04', 18, 'Tôi lỡ để nguyên điều hòa bật mà đi ra ngoài mất rồi.', 'エアコンを つけた まま 外（そと）へ 出（で）て しまいました。', 'Kết hợp 〜たまま và 〜てしまいました.'),
      readPracQ(
        'wb-cd04',
        19,
        'Khu chung cư sẽ tiến hành kiểm tra đồng hồ nước & ống nước vào ngày nào, khung giờ nào, và cư dân có bắt buộc phải ở nhà không?',
        '今週（こんしゅう）の 土曜日（どようび） 午前（ごぜん）9時（くじ）〜12時（じゅうにじ） · 部屋（へや）に いなくても かまいません',
        'Thông báo tòa nhà ghi sáng thứ Bảy 9:00–12:00 kiểm tra nước; nếu không ở nhà nhân viên chỉ xem đồng hồ bên ngoài hành lang.',
        {
          title: 'Thông báo thực tế · Lịch kiểm tra đường ống nước & bảo trì Chung cư',
          bodyJp:
            '住民（じゅうみん）のみなさまへ 水道（すいどう）点検（てんけん）の お知らせ\n今度（こんど）の 土曜日（どようび） 午前（ごぜん） 9時（くじ）から 12時（じゅうにじ）までの 間（あいだ）、アパート 全体（ぜんたい）の 水道管（すいどうかん）の 点検（てんけん）を 行（おこな）います。この 時間（じかん）は 20分（じゅっぷん）ほど 水道（すいどう）が 止（と）まる ことが ありますので、前（まえ）もって 飲（の）み水（みず）を 用意（ようい）して おいて ください。\nなお、作業員（さぎょういん）は 廊下（ろうか）の 外側（そとがわ）だけ を 見（み）ますので、当日（とうじつ） お部屋（へや）に いなくても かまいません。ただし、洗濯機（せんたくき）は 回（まわ）したままに しないで ください。',
          bodyVi:
            'Kính gửi cư dân thông báo kiểm tra đường ống nước: Thứ Bảy tuần này từ 9:00 đến 12:00 sáng sẽ kiểm tra đường ống toàn khu căn hộ. Trong khoảng thời gian này có thể mất nước khoảng 20 phút nên xin hãy hứng sẵn nước uống trước. Ngoài ra, thợ chỉ kiểm tra phía ngoài hành lang nên hôm đó không cần ở phòng cũng được, tuy nhiên đừng để máy giặt đang chạy sẵn rồi đi vắng.',
        },
        ['土曜日 9時〜12時 · いなくても かまいません'],
      ),
      readPracQ(
        'wb-cd04',
        20,
        'Trước giờ kiểm tra, cư dân cần chuẩn bị trước việc gì và không được để thiết bị nào chạy khi ra ngoài?',
        '前（まえ）もって 飲（の）み水（みず）を 用意（ようい）して おく · 洗濯機（せんたくき）を 回（まわ）したままに しない',
        'Thông báo dặn chuẩn bị sẵn nước uống và tắt máy giặt (không để máy giặt đang chạy).',
        {
          title: 'Thông báo thực tế · Lịch kiểm tra đường ống nước & bảo trì Chung cư',
          bodyJp:
            '住民（じゅうみん）のみなさまへ 水道（すいどう）点検（てんけん）の お知らせ\n今度（こんど）の 土曜日（どようび） 午前（ごぜん） 9時（くじ）から 12時（じゅうにじ）までの 間（あいだ）、アパート 全体（ぜんたい）の 水道管（すいどうかん）の 点検（てんけん）を 行（おこな）います。この 時間（じかん）は 20分（じゅっぷん）ほど 水道（すいどう）が 止（と）まる ことが ありますので、前（まえ）もって 飲（の）み水（みず）を 用意（ようい）して おいて ください。\nなお、作業員（さぎょういん）は 廊下（ろうか）の 外側（そとがわ）だけ を 見（み）ますので、当日（とうじつ） お部屋（へや）に いなくても かまいません。ただし、洗濯機（せんたくき）は 回（まわ）したままに しないで ください。',
          bodyVi:
            'Kính gửi cư dân thông báo kiểm tra đường ống nước: Thứ Bảy tuần này từ 9:00 đến 12:00 sáng sẽ kiểm tra đường ống toàn khu căn hộ. Trong khoảng thời gian này có thể mất nước khoảng 20 phút nên xin hãy hứng sẵn nước uống trước. Ngoài ra, thợ chỉ kiểm tra phía ngoài hành lang nên hôm đó không cần ở phòng cũng được, tuy nhiên đừng để máy giặt đang chạy sẵn rồi đi vắng.',
        },
        ['飲み水を用意しておく · 洗濯機を回したままにしない'],
      ),
      // Khu B · 16 Mondai JLPT (21..46)
      jlptQ('wb-cd04', 21, 'jlpt-kanji-read', 'Khu B · 文字・語彙 問題1 漢字読み', 'この マンションは 駅（えき）に 近（ちか）い ので <u>家賃</u>が 高（たか）いです。', ['やちん', 'いえちん', 'かちん', 'やじん'], 0, '家賃 đọc là やちん (tiền thuê nhà hàng tháng).'),
      jlptQ('wb-cd04', 22, 'jlpt-kanji-write', 'Khu B · 文字・語彙 問題2 表記', 'もうしこみしょに 住所（じゅうしょ）を <u>きにゅう</u>して ください。', ['記乳', '記入', '気入', '記人'], 1, 'きにゅう = 記入 (điền thông tin vào giấy tờ).'),
      jlptQ('wb-cd04', 23, 'jlpt-vocab-context', 'Khu B · 文字・語彙 問題3 文脈規定', 'アパートを 借（か）りる とき、最初（さいしょ）に 敷金（しききん）と （　　）を 払（はら）う ことが 多（おお）いです。', ['礼金（れいきん）', 'おつり', '交通費（こうつうひ）', '割引（わりびき）'], 0, 'Cặp tiền đầu vào khi thuê nhà ở Nhật: 敷金・礼金.'),
      jlptQ('wb-cd04', 24, 'jlpt-synonym', 'Khu B · 文字・語彙 問題4 言い換え類義', '玄関（げんかん）の カギを かけるのを <u>わすれて しまいました</u>。', ['うっかり かけませんでした', 'しっかり かけました', 'かけて おきました', 'かけて ありました'], 0, 'Lỡ quên không khóa = vô ý đã không khóa.'),
      jlptQ('wb-cd04', 25, 'jlpt-usage', 'Khu B · 文字・語彙 問題5 用法', 'Chọn câu dùng ĐÚNG từ 「分別（ぶんべつ）」:', [
        'ごみは 燃（も）える ごみと 資源（しげん）ごみに 分別（ぶんべつ）して 出（だ）します。',
        'この 漢字（かんじ）の 意味（いみ）を 分別（ぶんべつ）して ください。',
        '友達（ともだち）と 駅前（えきまえ）で 分別（ぶんべつ）しました。',
        'おべんとうを レンジで 分別（ぶんべつ）します。',
      ], 0, '分別する = phân loại rác / tách riêng các loại đồ.'),
      jlptQ('wb-cd04', 26, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', '壁（かべ）に きれい な 絵（え）が （　　）。', ['掛（か）かって あります', '掛（か）けて います', '掛（か）けて あります', '掛（か）かりました'], 2, 'Ai đó chủ ý treo lên và đang ở trạng thái đó: Tha động từ 掛ける → 掛けてあります (hoặc tự động từ 掛かっています).'),
      jlptQ('wb-cd04', 27, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', '子どもに 早（はや）く 寝（ね）させたいので、「もう 遅（おそ）いから 早（はや）く （　　）」と 言（い）いました。', ['寝（ね）るな', '寝（ね）なさい', '寝（ね）て おき', '寝（ね）ない'], 1, 'V(bỏ ます) + なさい: sai bảo nhẹ nhàng (mẹ dặn con đi ngủ đi).'),
      jlptQ('wb-cd04', 28, 'jlpt-grammar-star', 'Khu B · 文法 問題2 文の文法2 (★)', '忘れ物（わすれもの）を ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ いて ください。', ['しない', 'カバンを', 'ように、出（で）る 前（まえ）に', '見（み）て お'], 2, 'Thứ tự: [しない] [★ ように、出る前に] [カバンを] [見てお] いてください.'),
      jlptQ('wb-cd04', 29, 'jlpt-grammar-star', 'Khu B · 文法 問題2 文の文法2 (★)', 'この 地域（ちいき）では ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ いけない ことに なって います。', ['ごみを', '朝（あさ） 8時（はちじ） 以降（いこう）は', '出して', 'は'], 2, 'Thứ tự: [朝8時以降は] [ごみを] [★ 出して] [は] いけないことになっています.'),
      jlptQ('wb-cd04', 30, 'jlpt-grammar-passage', 'Khu B · 文法 問題3 文章の文法', 'Điền ô ( 30 ) trong đoạn văn:', ['しまって います', 'おいて あります', 'おいて しまいます', 'して います'], 1, 'Khách sắp đến nên đã chuẩn bị sẵn đồ uống đặt trong tủ lạnh: 冷やして おいて あります / 入れて おいて あります.', {
        passage: {
          title: 'Đoạn văn · Chuẩn bị đón khách về phòng mới',
          bodyJp: '今日（きょう）の 夜（よる）、友達（ともだち）が アパートへ 遊（あそ）びに 来（き）ます。部屋（へや）は もう きれいに 掃除（そうじ）して ありますし、冷蔵庫（れいぞうこ）に 飲（の）み物（もの）も 入（い）れて （ 30 ）。みんなが 楽しく（たのしく） 過（す）ごせる （ 31 ） 音楽（おんがく）も 準備（じゅんび）しました。',
          bodyVi: 'Tối nay bạn bè tới phòng mới chơi. Phòng dọn sạch sẵn rồi, trong tủ lạnh cũng để sẵn đồ uống. Để mọi người vui vẻ tôi chuẩn bị cả nhạc nữa.',
        },
      }),
      jlptQ('wb-cd04', 31, 'jlpt-grammar-passage', 'Khu B · 文法 問題3 文章の文法', 'Điền ô ( 31 ) trong đoạn văn ở trên:', ['ために', 'ように', 'ことに', 'まま'], 1, 'V(khả năng: 過ごせる) + ように = để mọi người có thể vui vẻ.'),
      jlptQ('wb-cd04', 32, 'jlpt-read-short', 'Khu B · 読解 問題4 内容理解（短文）', '引っ越（ひっこ）した ばかりの ミンさんは、なぜ 市役所（しやくしょ）へ 行（い）きましたか。', ['アルバイトを 探（さが）す ため', '転入届（てんにゅうとどけ）と 国民健康保険（こくみんけんこうほけん）の 手続き（てつづき）を する ため', '家具（かぐ）を 買（か）う ため', '印鑑（いんかん）を 作（つく）る ため'], 1, 'Để nộp giấy chuyển đến trong 14 ngày và đổi địa chỉ bảo hiểm y tế quốc dân.', {
        passage: {
          title: 'Bài đọc ngắn 1 · Thủ tục hành chính khi chuyển nhà mới',
          bodyJp:
            '日本（にほん）では 別（べつ）の 市（し）から 新（あたら）しい 住所（じゅうしょ）へ 引（ひ）っ越（こ）したら、14日（じゅうよっか） 以内（いない）に 市役所（しやくしょ）へ 転入届（てんにゅうとどけ）を 出（だ）さなければ なりません。\nその とき、在留（ざいりゅう）カードと 前（まえ）の 市役所（しやくしょ）で もらった 転出（てんしゅつ）証明書（しょうめいしょ）が 必要（ひつよう）です。また、国民健康保険（こくみんけんこうほけん）の 住所（じゅうしょ）も 同（おな）じ 窓口（まどぐち）で 変更（へんこう）して おくと 安心（あんしん）です。',
          bodyVi:
            'Ở Nhật khi chuyển nhà từ thành phố khác sang địa chỉ mới, trong vòng 14 ngày phải nộp giấy chuyển đến (転入届) tại tòa thị chính. Lúc đó cần mang thẻ cư trú và giấy chuyển đi (転出証明書) nhận ở nơi cũ. Ngoài ra đổi luôn địa chỉ bảo hiểm y tế quốc dân ngay cùng quầy đó sẽ rất yên tâm.',
        },
      }),
      jlptQ('wb-cd04', 33, 'jlpt-read-short', 'Khu B · 読解 問題4 内容理解（短文）', '資源（しげん）ごみと して ペットボトルを 出（だ）す とき、一番（いちばん） 大切（たいせつ）な ことは 何（なん）ですか。', ['ふた（キャップ）と ラベルを 外（はず）して、中（なか）を 軽（かる）く 洗（あら）って から 出（だ）す こと', '燃（も）える ごみの 袋（ふくろ）に 一緒（いっしょ）に 入（い）れる こと', '夜（よる） 11時（じゅういちじ）ごろ 外（そと）へ 置（お）く こと', 'ラベルを 貼（は）ったまま 潰（つぶ）す こと'], 0, 'Hướng dẫn phân loại chai nhựa yêu cầu tháo nắp, bóc nhãn và súc sạch bên trong.', {
        passage: {
          title: 'Bài đọc ngắn 2 · Hướng dẫn tái chế chai nhựa (ペットボトル)',
          bodyJp:
            '日本（にほん）の アパートでは ごみの 分別（ぶんべつ）が とても 細（こま）かく 決（き）められて います。\n例（たと）えば ペットボトルを 出（だ）す ときは、まず ふた（キャップ）と 横（よこ）の ビニールの ラベルを 外（はず）さなければ なりません。次に（つぎに） 中（なか）を 水（みず）で 軽（かる）く 洗（あら）って、足（あし）で 踏（ふ）んだり 手（て）で 潰（つぶ）したり して 小（ちい）さく します。その ふたと ラベルは 別（べつ）の プラスチックごみの 袋（ふくろ）へ 入（い）れて ください。',
          bodyVi:
            'Ở chung cư Nhật quy định phân loại rác rất chi tiết. Ví dụ khi vứt chai nhựa PET, trước tiên phải tháo nắp và bóc lớp nhãn ni-lông xung quanh. Sau đó súc qua bên trong bằng nước rồi giẫm hoặc bóp dẹt cho gọn. Phần nắp và nhãn đó thì bỏ sang túi rác nhựa riêng.',
        },
      }),
      jlptQ('wb-cd04', 34, 'jlpt-read-mid', 'Khu B · 読解 問題5 内容理解（中文）', '筆者（ひっしゃ）が 3番目（さんばんめ）の 部屋（へや）を 借（か）りる ことに 決（き）めた 一番（いちばん）の 理由（りゆう）は 何（なん）ですか。', ['駅（えき）に 一番（いちばん） 近（ちか）い から', '礼金（れいきん）が なく、エアコンも 付（つ）いて いて、大家（おおや）さんも 親切（しんせつ）だ から', '和室（わしつ）が 3つ もある から', '家賃（やちん）が 1番目（いちばんめ）より 高（たか）い から'], 1, 'Dù cách ga 10 phút đi bộ nhưng không mất tiền lễ, có sẵn điều hòa mới và chủ nhà tốt bụng.', {
        passage: {
          title: 'Bài đọc trung bình · Kinh nghiệm đi tìm phòng trọ ở Nhật',
          bodyJp:
            '先週（せんしゅう）、来月（らいげつ）から 引（ひ）っ越（こ）す 部屋（へや）を 探（さが）す ため、駅（えき）の 近く（ちかく）の 不動産屋（ふどうさんや）へ 行（い）って 3つ（みっつ）の 部屋（へや）を 案内（あんない）して もらいました。\n1番目（いちばんめ）の 部屋（へや）は 家賃（やちん）が とても 安（やす）かったんですが、古（ふる）くて 北向（きたむ）き だった ので 日当（ひあ）たりが 悪（わる）かったです。2番目（にばんめ）の マンションは 駅（えき）まで 歩（ある）いて 2分（にふん）で 便利（べんり）でしたが、家賃（やちん）と 管理費（かんりひ）が 予算（よさん）より 高（たか）すぎました。\n3番目（さんばんめ）の アパートは 駅（えき）から 歩（ある）いて 10分（じゅっぷん） かかりますが、近く（ちかく）に 安（やす）い スーパーも あり、礼金（れいきん）が ゼロで した。それに 新（あたら）しい エアコンと 照明（しょうめい）も もう 付（つ）けて ありました。1階（いっかい）に 優（やさ）しい 大家（おおや）さんも 住（す）んで いる ので、安心（あんしん）して 暮（く）らせそう だと 思（おも）い、ここに 決（き）める ことに しました。',
          bodyVi:
            'Tuần trước để tìm phòng chuyển vào tháng tới, tôi đến công ty bất động sản gần ga và được dẫn đi xem 3 phòng. Phòng đầu tiên tiền thuê rất rẻ nhưng cũ và quay hướng Bắc nên thiếu nắng. Căn thứ hai đi bộ ra ga có 2 phút rất tiện nhưng tiền thuê và phí quản lý vượt quá ngân sách. Căn hộ thứ ba cách ga 10 phút đi bộ nhưng gần siêu thị giá rẻ và không mất tiền lễ (Reikin). Hơn nữa lại lắp sẵn điều hòa mới và đèn chiếu sáng rồi. Tầng 1 còn có bác chủ nhà hiền lành ở cùng nên tôi thấy rất an tâm và quyết định chọn căn này.',
        },
      }),
      jlptQ('wb-cd04', 35, 'jlpt-read-mid', 'Khu B · 読解 問題5 内容理解（中文）', '筆者（ひっしゃ）は どうして 1番目（いちばんめ）の 部屋（へや）を 選（えら）びませんでしたか。', ['駅（えき）から 電車（でんしゃ）で 1時間（いちじかん） かかる から', '家賃（やちん）は 安（やす）かった が、古（ふる）くて 日当（ひあ）たりが 悪（わる）かった から', 'エアコンが 2台（にだい） 付（つ）いて いた から', '大家（おおや）さんが 1階（いっかい）に 住（す）んで いた から'], 1, 'Đoạn 2 nói rõ phòng thứ 1 rẻ nhưng cũ, hướng Bắc nên ít ánh nắng (日当たりが悪かった).'),
      jlptQ('wb-cd04', 36, 'jlpt-read-info', 'Khu B · 読解 問題6 情報検索', 'Hôm nay là thứ Năm lúc 07:30 sáng, bạn có thùng carton cột gọn và chai thủy tinh đã rửa sạch. Theo bảng lịch đổ rác, thứ Năm mang loại nào ra được?', ['Mang cả 2 ra bãi rác', 'Chỉ bỏ được chai thủy tinh/lon (びん・かん)', 'Chỉ bỏ được thùng carton', 'Không bỏ được loại nào trong 2 loại trên vào thứ Năm'], 3, 'Thùng carton thu vào thứ Bảy; chai/lon thu vào thứ Tư → Thứ Năm chỉ thu rác nhựa mềm (プラスチック).', {
        passage: {
          title: 'Lịch thu rác khu phố Sakura (ごみカレンダー)',
          bodyJp: 'ごみ出（だ）しの 曜日（ようび） （朝（あさ） 8:00 までに 指定（してい）場所（ばしょ）へ）',
          bodyVi: 'Lịch thu gom rác theo từng ngày trong tuần.',
          tableRows: [
            ['火・金 (Thứ 3 & Thứ 6)', '燃えるごみ (Rác nhà bếp, giấy bẩn cháy được)'],
            ['水曜日 (Thứ 4)', '資源ごみ：ペットボトル・びん・かん (Chai PET, thủy tinh, lon)'],
            ['木曜日 (Thứ 5)', 'プラスチック製容器 (Túi ni-lông, khay xốp nhựa mềm sạch)'],
            ['土曜日 (Thứ 7)', '古紙・段ボール (Báo cũ & Thùng carton buộc dây)'],
            ['第2・4月曜 (Thứ 2 tuần 2, 4)', '燃えないごみ (Gốm sứ, kim loại, bóng đèn vỡ)'],
            ['※ Quy tắc phạt', 'Vứt sai ngày hoặc sau 8:00 sáng sẽ bị dán giấy vàng trả lại tại chỗ.'],
          ],
        },
      }),
      jlptQ('wb-cd04', 37, 'jlpt-listen-task', 'Khu B · 聴解 問題1 課題理解', '古（ふる）い 机（つくえ）を 捨（す）てる とき、まず 何（なに）を しますか。', ['指定（してい）の 袋（ふくろ）に 入（い）れます', '市役所（しやくしょ）の 受付（うけつけ）へ 電話（でんわ）して 予約（よやく）します', '夜（よる）のうちに 外（そと）へ 置（お）いて おきます', '公園（こうえん）に 置（お）きます'], 1, 'Rác cỡ lớn phải gọi tòa thị chính đặt lịch trước.', { trackCode: 'WB-CD04-L03' }),
      jlptQ('wb-cd04', 38, 'jlpt-listen-task', 'Khu B · 聴解 問題1 課題理解', '保険証（ほけんしょう）は どこで 申し込（もうしこ）んで、どうやって 受け取（うけと）りますか。', ['5番（ごばん）窓口（まどぐち）で 申し込（もうしこ）み、後日（ごじつ） 家（いえ）へ 届（とど）きます', '1番（いちばん）窓口（まどぐち）で 今日（きょう） すぐ もらえます', '不動産屋（ふどうさんや）で もらいます', 'メールで 届（とど）きます'], 0, 'Đăng ký quầy 5 và gửi bưu điện về nhà sau.', { trackCode: 'WB-CD04-L03' }),
      jlptQ('wb-cd04', 39, 'jlpt-listen-point', 'Khu B · 聴解 問題2 ポイント理解', 'この アパートは 礼金（れいきん）が いくらですか。', ['6万円（ろくまんえん）', '12万円（じゅうにまんえん）', '0円（ゼロ）', '3万円（さんまんえん）'], 2, 'Cọc 1 tháng (6 man), tiền lễ bằng không (ゼロ).', { trackCode: 'WB-CD04-L04' }),
      jlptQ('wb-cd04', 40, 'jlpt-listen-point', 'Khu B · 聴解 問題2 ポイント理解', 'ケンさんは どうして 引（ひ）っ越（こ）ししましたか。', ['前（まえ）の 家（いえ）が 駅（えき）から 遠（とお）かった から', '夜（よる） 隣（となり）の 部屋（へや）の 音（おと）が うるさかった から', 'エアコンが な かった から', '家賃（やちん）が 上（あ）がった から'], 1, 'Phòng cũ bên cạnh ồn vào ban đêm không ngủ được.', { trackCode: 'WB-CD04-L04' }),
      jlptQ('wb-cd04', 41, 'jlpt-listen-summary', 'Khu B · 聴解 問題3 概要理解', 'Nghe trưởng khu phố nhắc nhở và chọn ý đúng.', ['夜（よる） 10時（じゅうじ） 過（す）ぎの 騒音（そうおん）禁止（きんし）と ごみ出しルール', '新しい（あたらしい） スーパーの 案内（あんない）', '家賃（やちん）を 払（はら）う 日（ひ）', '引っ越（ひっこ）しの 手伝（てつだ）い'], 0, 'Nhắc không dùng máy giặt/ồn ào sau 22h và bãi rác khóa ban đêm.', { trackCode: 'WB-CD04-L05', hidePromptOnPdf: true }),
      jlptQ('wb-cd04', 42, 'jlpt-listen-summary', 'Khu B · 聴解 問題3 概要理解', 'Nghe thông báo phòng chống động đất và chọn ý đúng.', ['避難（ひなん）場所（ばしょ）の 確認（かくにん）と 水（みず）・懐中電灯（かいちゅうでんとう）の 準備（じゅんび）', '毎日（まいにち） ベランダを 洗（あら）う こと', '窓（まど）を 全部（ぜんぶ） 割（わ）る こと', '学校（がっこう）を 休（やす）む こと'], 0, 'Chuẩn bị nước, đèn pin và nhớ nơi lánh nạn ở trường tiểu học.', { trackCode: 'WB-CD04-L05', hidePromptOnPdf: true }),
      jlptQ('wb-cd04', 43, 'jlpt-listen-utterance', 'Khu B · 聴解 問題4 発話表現', 'Tình huống: Bạn muốn hỏi nhân viên bất động sản xem có được rủ bạn về phòng chơi không. [➔ Bạn]', ['1. 友達を部屋に呼んでもいいですか。', '2. 大家さんを買います。', '3. カギを忘れました。'], 0, 'Xin phép rủ bạn: 〜呼んでもいいですか.', { trackCode: 'WB-CD04-L06', hideOptionsOnPdf: true, subPrompt: 'Công ty bất động sản · ➔ Bạn hỏi quy định mời bạn tới phòng' }),
      jlptQ('wb-cd04', 44, 'jlpt-listen-utterance', 'Khu B · 聴解 問題4 発話表現', 'Tình huống: Tới quầy số 3 tòa thị chính, bạn mở lời nộp giấy chuyển đến. [➔ Bạn]', ['1. 転入届を出したいんですが。', '2. ごみを捨ててもいいですか。', '3. 引っ越しましたか。'], 0, 'Trình bày nhu cầu ở quầy: 転入届を出したいんですが.', { trackCode: 'WB-CD04-L06', hideOptionsOnPdf: true, subPrompt: 'Quầy tòa thị chính · ➔ Bạn trình bày muốn làm thủ tục chuyển đến' }),
      jlptQ('wb-cd04', 45, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', 'エアコンは もう部屋に付いていますか。', ['1. はい、新しいのが付けてありますよ。', '2. はい、消してしまいました。', '3. いいえ、住んでいません。'], 0, 'Mô tả thiết bị đã gắn sẵn: 付けてあります.', { trackCode: 'WB-CD04-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
      jlptQ('wb-cd04', 46, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', '来月の引っ越し、もう決まりましたか。', ['1. はい、駅に近い部屋にすることにしました。', '2. はい、決めてしまいました。', '3. いいえ、粗大ごみです。'], 0, 'Chốt quyết định tự chọn phòng: 〜することにしました.', { trackCode: 'WB-CD04-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
    ],
  },

  // =====================================================================
  // WB-CD05 · N4 CHỦ ĐỀ 5: BỆNH VIỆN, SỨC KHỎE & HIỆU THUỐC (46 câu)
  // =====================================================================
  {
    id: 'wb-cd05',
    group: 'n4-topic',
    level: 'N4',
    badge: 'N4 Chủ đề 5 · Ưu tiên',
    title: 'N4 Chủ đề 5 · Bệnh viện, Khám bệnh & Hiệu thuốc',
    subtitle: '〜そうです (vẻ ngoài / nghe nói), 〜ようです, 〜らしい・かもしれない, 〜たほうがいい, 〜ようにする/なる',
    unitRefs: ['cd05'],
    estimatedMinutes: 50,
    tracks: [
      {
        code: 'WB-CD05-L01',
        title: 'Khám nội khoa & Nghe dược sĩ dặn dò uống thuốc (Cloze)',
        kind: 'cloze',
        questionNumbers: [1, 2, 3, 4, 5],
        introVi: 'Nghe hội thoại giữa bệnh nhân với bác sĩ & dược sĩ, điền 5 cụm từ còn thiếu.',
        clozeLines: [
          { role: 'A', name: '医者', jpWithBlanks: '今日（きょう）は どう なさいましたか。熱（ねつ）が あり［ 1 ］ ですね。', vi: 'Hôm nay bạn sao thế? Trông bạn có vẻ đang sốt đấy nhỉ.' },
          { role: 'B', name: 'ミン', jpWithBlanks: '昨日（きのう）から のどが 痛（いた）くて せきも 出（で）るんです。インフルエンザかも ［ 2 ］。', vi: 'Từ hôm qua họng em đau và ho nữa ạ. Có lẽ em bị cúm mất rồi.' },
          { role: 'A', name: '医者', jpWithBlanks: '検査（けんさ）した ところ、風邪（かぜ）の ［ 3 ］ です。今日（きょう）は お風呂（ふろ）に 入（はい）らない ［ 4 ］。', vi: 'Xét nghiệm rồi, dường như là cảm đấy. Hôm nay không nên tắm bồn nhé.' },
          { role: 'A', name: '薬剤師', jpWithBlanks: 'この お薬（くすり）は 毎食後（まいしょくご）に 1錠（いちじょう） 飲（の）む ［ 5 ］。', vi: 'Thuốc này bạn hãy uống 1 viên sau mỗi bữa ăn nhé.' },
        ],
        lines: [
          { role: 'A', name: '医者', jp: '今日（きょう）は どう なさいましたか。熱（ねつ）が ありそう ですね。', vi: 'Hôm nay bạn sao thế? Trông bạn có vẻ đang sốt đấy nhỉ.' },
          { role: 'B', name: 'ミン', jp: '昨日（きのう）から のどが 痛（いた）くて せきも 出（で）るんです。インフルエンザかも しれません。', vi: 'Từ hôm qua họng em đau và ho nữa ạ. Có lẽ em bị cúm mất rồi.' },
          { role: 'A', name: '医者', jp: '検査（けんさ）した ところ、風邪（かぜ）の ようです。今日（きょう）は お風呂（ふろ）に 入（はい）らない ほうが いいですよ。', vi: 'Xét nghiệm rồi, dường như là cảm đấy. Hôm nay không nên tắm bồn nhé.' },
          { role: 'A', name: '薬剤師', jp: 'この お薬（くすり）は 毎食後（まいしょくご）に 1錠（いちじょう） 飲（の）む ように して ください。', vi: 'Thuốc này bạn hãy uống 1 viên sau mỗi bữa ăn nhé.' },
        ],
      },
      {
        code: 'WB-CD05-L02',
        title: 'Nghe chép chính tả 5 câu khám bệnh & giữ gìn sức khỏe',
        kind: 'dictation',
        questionNumbers: [6, 7, 8, 9, 10],
        introVi: 'Nghe và chép đầy đủ 5 câu mẫu sức khỏe Chủ đề 5.',
        lines: [
          { role: 'B', name: 'Câu 1', jp: '健康保険証（けんこうほけんしょう）を 持（も）って 内科（ないか）の 病院（びょういん）へ 行（い）きました。', vi: 'Tôi mang thẻ bảo hiểm y tế tới khoa Nội bệnh viện.' },
          { role: 'A', name: 'Câu 2', jp: '天気予報（てんきよほう）に よると、来週（らいしゅう）から すごく 寒（さむ）く なる そうです。', vi: 'Theo dự báo thời tiết, nghe nói từ tuần sau trời sẽ lạnh lắm.' },
          { role: 'B', name: 'Câu 3', jp: '熱（ねつ）が ある ときは、早（はや）めに 薬（くすり）を 飲（の）んで 休（やす）んだ ほうが いいです。', vi: 'Khi bị sốt nên uống thuốc sớm và nghỉ ngơi.' },
          { role: 'A', name: 'Câu 4', jp: '外（そと）から 帰（かえ）ったら 手洗（てあら）いと うがいを する ように して います。', vi: 'Đi ngoài về tôi luôn cố gắng rửa tay và súc họng.' },
          { role: 'B', name: 'Câu 5', jp: '運動（うんどう）を 始（はじ）めて から、だんだん 元気（げんき）に なる ように なりました。', vi: 'Từ khi tập thể dục, tôi dần trở nên khỏe mạnh hơn.' },
        ],
      },
      {
        code: 'WB-CD05-L03',
        title: 'JLPT 問題1 課題理解 · Hướng dẫn dùng thuốc & Chọn khoa khám',
        kind: 'jlpt-task',
        questionNumbers: [37, 38],
        introVi: 'Nghe dược sĩ dặn cách uống thuốc và quầy lễ tân chỉ khoa khám.',
        lines: [
          { role: 'A', name: '薬剤師', jp: 'この 白（しろ）い 粉薬（こなぐすり）は、38度（ど）5分（ぶ） 以上（いじょう）の 熱（ねつ）が 出（で）た ときだけ 飲（の）んで ください。カプセルの 薬（くすり）は 朝（あさ）と 夜（よる）の ご飯（はん）の 後（あと）に 飲（の）みます。', vi: 'Thuốc bột trắng chỉ uống khi sốt trên 38.5 độ. Viên nang thì uống sau bữa sáng và tối.' },
          { role: 'B', name: '患者', jp: 'すみません、昨日（きのう） 階段（かいだん）から 落（お）ちて 右足（みぎあし）が とても 痛（いた）いんですが、何科（なにか）へ 行（い）けば いいですか。', vi: 'Xin lỗi, hôm qua tôi ngã cầu thang chân phải đau lắm, tôi nên sang khoa nào ạ?' },
          { role: 'A', name: '看護師', jp: '骨（ほね）が 折（お）れて いるかも しれませんから、2階（にかい）の 整形外科（せいけいげか）へ どうぞ。', vi: 'Có thể bị gãy xương đấy nên mời bạn lên khoa Chấn thương chỉnh hình tầng 2 nhé.' },
        ],
      },
      {
        code: 'WB-CD05-L04',
        title: 'JLPT 問題2 ポイント理解 · Nguyên nhân & Tin tức',
        kind: 'jlpt-point',
        questionNumbers: [39, 40],
        introVi: 'Nghe để nắm triệu chứng cụ thể và lý do không uống rượu.',
        lines: [
          { role: 'A', name: '女', jp: 'どう したの？顔色（かおいろ）が 悪（わる）いよ。胃（い）が 痛（いた）いの？', vi: 'Sao thế? Sắc mặt kém quá. Đau dạ dày à?' },
          { role: 'B', name: '男', jp: 'いや、お腹（なか）は 平気（へいき）なんだけど、朝（あさ）から 寒気（さむけ）と めまいが して 立（た）って いられないんだ。', vi: 'Không, bụng vẫn bình thường nhưng từ sáng thấy ớn lạnh với chóng mặt không đứng nổi.' },
          { role: 'A', name: '男', jp: 'ミンさん、今夜（こんや） みんなと 飲（の）みに 行（い）かない？', vi: 'Minh ơi tối nay đi uống với mọi người không?' },
          { role: 'B', name: '女', jp: 'ごめんね、お薬（くすり）を 飲（の）んで いる 間（あいだ）は お酒（さけ）を 飲（の）まない ほうが いいと お医者（いしゃ）さんに 言（い）われたんだ。', vi: 'Xin lỗi nhé, bác sĩ dặn trong lúc đang uống thuốc không nên uống rượu bia đâu.' },
        ],
      },
      {
        code: 'WB-CD05-L05',
        title: 'JLPT 問題3 概要理解 · Lời khuyên phòng cúm & Chăm sóc sức khỏe',
        kind: 'jlpt-summary',
        questionNumbers: [41, 42],
        introVi: 'Nghe toàn đoạn giải thích y tế để nắm ý chính.',
        lines: [
          { role: 'A', name: '医者', jp: '薬（くすり）を 飲（の）むと 眠（ねむ）く なる ことが ありますから、自転車（じてんしゃ）や 車（くるま）の 運転（うんてん）は しないで ください。もし 3日（みっか） たっても 熱（ねつ）が 下（さ）がらなければ、もう 一度（いちど） 病院（びょういん）へ 来（き）て ください。', vi: 'Uống thuốc có thể gây buồn ngủ nên đừng lái xe đạp hay ô tô. Nếu sau 3 ngày vẫn không hạ sốt hãy quay lại bệnh viện nhé.' },
          { role: 'B', name: 'ラジオ', jp: 'ニュースに よると、今年（ことし）の 冬（ふゆ）は 例年（れいねん）より インフルエンザが 流行（りゅうこう）する らしいです。部屋（へや）を 乾燥（かんそう）させない ように 加湿器（かしつき）を 使（つか）って、水分（すいぶん）を たくさん 取（と）りましょう。', vi: 'Theo tin tức năm nay cúm mùa có vẻ lây lan mạnh hơn mọi năm. Dùng máy tạo ẩm tránh khô phòng và uống nhiều nước nhé.' },
        ],
        questionJp: '41番：お医者（いしゃ）さんが 注意（ちゅうい）した ことは 何（なん）ですか。／ 42番：冬（ふゆ）の インフルエンザ予防（よぼう）に ついて どう 言（い）って いますか。',
        questionVi: 'Câu 41: Bác sĩ lưu ý điều gì? / Câu 42: Phòng cúm mùa đông nên làm gì?',
      },
      {
        code: 'WB-CD05-L06',
        title: 'JLPT 問題4 発話表現 · Ở bệnh viện & Thăm bạn ốm',
        kind: 'jlpt-utterance',
        questionNumbers: [43, 44],
        introVi: 'Nghe 3 lựa chọn (1, 2, 3) cho mỗi tình huống y tế.',
        lines: [
          { role: 'A', name: 'Câu 43', jp: '1: 昨日（きのう）の 夜（よる）から 熱（ねつ）が あって のどが 痛（いた）いんです。 2: お薬（くすり）を あげます。 3: お大事（だいじ）に なさって ください。', vi: '1: Từ tối qua em bị sốt và đau họng ạ. / 2: Tôi tặng bạn thuốc. / 3: Chúc mau khỏe nhé.' },
          { role: 'B', name: 'Câu 44', jp: '1: お大事（だいじ）に。無理（むり）しないで ゆっくり 休（やす）んで ね。 2: 合格（ごうかく） おめでとう。 3: 病院（びょういん）へ 行（い）かない ほうが いいよ。', vi: '1: Mau khỏe nhé, đừng gắng sức, nghỉ ngơi đi nha. / 2: Chúc mừng đỗ nhé. / 3: Không nên đi bệnh viện đâu.' },
        ],
      },
      {
        code: 'WB-CD05-L07',
        title: 'JLPT 問題5 即時応答 · Phản xạ y tế & lời khuyên',
        kind: 'jlpt-response',
        questionNumbers: [45, 46],
        introVi: 'Nghe câu hỏi và 3 phương án trả lời.',
        lines: [
          { role: 'A', name: 'Câu 45', jp: '今（いま）まで 薬（くすり）で アレルギーが 出（で）た ことは ありますか。… 1: いいえ、一度（いちど）も ありません。 2: はい、毎食後（まいしょくご）に 飲（の）みます。 3: いいえ、薬局（やっきょく）へ 行（い）きました。', vi: 'Trước giờ từng dị ứng thuốc bao giờ chưa? (1. Chưa, chưa từng lần nào ạ / 2. Uống sau ăn / 3. Đi hiệu thuốc rồi)' },
          { role: 'B', name: 'Câu 46', jp: 'お肉（にく）より 野菜（やさい）を 食（た）べる ように なりましたか。… 1: はい、最近（さいきん） 毎日（まいにち） サラダを 食（た）べて います。 2: はい、野菜（やさい）が 欲（ほ）しい そう です。 3: いいえ、お大事（だいじ）に。', vi: 'Bạn đã ăn được rau nhiều hơn thịt chưa? (1. Vâng gần đây ngày nào tôi cũng ăn salad / 2. Nghe nói muốn rau / 3. Mau khỏe)' },
        ],
      },
    ],
    questions: [
      clozeQ('wb-cd05', 1, 'WB-CD05-L01', '1', 'ありそう', 'Nhận xét qua vẻ bề ngoài: ます形(bỏ ます) + そうです; あります → ありそうです.'),
      clozeQ('wb-cd05', 2, 'WB-CD05-L01', '2', 'しれません', 'Phỏng đoán khả năng xảy ra: かも しれません.'),
      clozeQ('wb-cd05', 3, 'WB-CD05-L01', '3', 'ようです', 'Chẩn đoán dựa trên kết quả/dấu hiệu: N の ようです.'),
      clozeQ('wb-cd05', 4, 'WB-CD05-L01', '4', 'ほうが いいですよ', 'Lời khuyên không nên làm: V-ない ほうが いいです.'),
      clozeQ('wb-cd05', 5, 'WB-CD05-L01', '5', 'ように して ください', 'Nhắc nhở cố gắng duy trì thói quen/đều đặn: V-る ように して ください.'),
      dictQ('wb-cd05', 6, 'WB-CD05-L02', '1', '健康保険証（けんこうほけんしょう）を 持（も）って 内科（ないか）の 病院（びょういん）へ 行（い）きました。', 'Từ vựng quan trọng khi đi khám ở Nhật.'),
      dictQ('wb-cd05', 7, 'WB-CD05-L02', '2', '天気予報（てんきよほう）に よると、来週（らいしゅう）から すごく 寒（さむ）く なる そうです。', 'Truyền đạt thông tin nghe được: 〜によると〜そうです.'),
      dictQ('wb-cd05', 8, 'WB-CD05-L02', '3', '熱（ねつ）が ある ときは、早（はや）めに 薬（くすり）を 飲（の）んで 休（やす）んだ ほうが いいです。', 'Lời khuyên: V-た ほうが いいです.'),
      dictQ('wb-cd05', 9, 'WB-CD05-L02', '4', '外（そと）から 帰（かえ）ったら 手洗（てあら）いと うがいを する ように して います。', 'Thói quen nỗ lực duy trì: 〜ように して います.'),
      dictQ('wb-cd05', 10, 'WB-CD05-L02', '5', '運動（うんどう）を 始（はじ）めて から、だんだん 元気（げんき）に なる ように なりました。', 'Biến đổi khả năng/trạng thái: 〜ように なりました.'),
      conjQ('wb-cd05', 11, '降（ふ）ります / おいしい / 元気（げんき）(な)', 'Chia sang 「〜そうです」 (Trông có vẻ sắp...)', '降（ふ）りそうです ／ おいしそうです ／ 元気（げんき）そうです', 'Động từ bỏ ます + そうです; い-Adj bỏ い + そうです (cẩn thận: いい → よさそうです).'),
      conjQ('wb-cd05', 12, '良（よ）い (いい) / ない', 'Chia ngoại lệ sang 「〜そうです」 (Trông có vẻ tốt / không có)', 'よさそうです ／ なさそうです', 'Bẫy thi JLPT kinh điển: いい→よさそう, ない→なさそう.'),
      conjQ('wb-cd05', 13, '飲（の）みます / 休（やす）みます', 'Viết lời khuyên: "Nên ~" và "Không nên ~"', '飲んだほうがいい・飲まないほうがいい ／ 休んだほうがいい・休まないほうがいい', 'V-たほうがいい vs V-ないほうがいい.'),
      conjQ('wb-cd05', 14, '雨（あめ）(N) / 静（しず）か(な)', 'Kết hợp chuẩn với 「〜ようです」', '雨（あめ）の ようです ／ 静（しず）かな ようです', 'N + の + ようです; な-Adj + な + ようです.'),
      transQ('wb-cd05', 15, 'Nhìn bầu trời kia thì trông có vẻ trời sắp mưa mất rồi.', 'あの 空（そら）を 見（み）ると、今（いま）にも 雨（あめ）が 降（ふ）りそうです。', 'Dùng 〜そうです (vẻ bề ngoài dự đoán sắp xảy ra).'),
      transQ('wb-cd05', 16, 'Theo tin tức, nghe nói mùa đông năm nay cúm mùa đang lan rộng.', 'ニュースに よると、今年（ことし）の 冬（ふゆ）は インフルエンザが 流行（りゅうこう）して いる そうです。', 'Truyền đạt nguồn tin: 〜によると ［普通形］＋そうです.'),
      transQ('wb-cd05', 17, 'Vì vẫn còn sốt cao nên hôm nay bạn không nên đi học đâu.', 'まだ 高（たか）い 熱（ねつ）が ある ので、今日（きょう）は 学校（がっこう）へ 行（い）かない ほうが いいですよ。', 'Khuyên nhủ: V-ない ほうが いいです.'),
      transQ('wb-cd05', 18, 'Từ năm nay tôi cố gắng mỗi tối không ăn đồ ngọt nữa.', '今年（ことし）から 毎晩（まいばん） 甘い（あまい） お菓子（かし）を 食（た）べない ように して います。', 'Thói quen kiêng khem: V-ない ように して います.'),
      readPracQ(
        'wb-cd05',
        19,
        'Bệnh nhân phải uống túi thuốc này mỗi ngày mấy lần, uống vào lúc nào và mỗi lần mấy viên?',
        '1日（いちにち） 3回（さんかい） · 毎食後（まいしょくご） · 1回（いっかい） 2錠（にじょう）',
        'Hướng dẫn trên túi thuốc ghi rõ ngày 3 lần, sau mỗi bữa ăn (毎食後), mỗi lần 2 viên (2錠).',
        {
          title: 'Đơn hướng dẫn thực tế · Túi thuốc uống ở Hiệu thuốc Nhật (薬局の袋)',
          bodyJp:
            'お薬（くすり）の 飲（の）み方（かた） （風邪薬（かぜぐすり） A錠（じょう））\n1日（いちにち） 3回（さんかい）、朝（あさ）・昼（ひる）・晩（ばん）の ご飯（はん）を 食（た）べた あと 30分（さんじゅっぷん） 以内（いない）に、1回（いっかい） 2錠（にじょう）を 水（みず）または ぬるま湯（ゆ）で 飲（の）んで ください。\nなお、この 薬（くすり）を 飲（の）むと 眠（ねむ）く なる ことが ありますので、薬（くすり）を 飲（の）んだ あとは 車（くるま）や 自転車（じてんしゃ）の 運転（うんてん）を しないで ください。熱（ねつ）が 下（さ）がらない ときは、また 病院（びょういん）へ いらっしゃって ください。',
          bodyVi:
            'Cách uống thuốc (Thuốc cảm A): Ngày 3 lần, sau bữa sáng/trưa/tối trong vòng 30 phút, mỗi lần uống 2 viên cùng nước lọc hoặc nước ấm. Lưu ý: uống thuốc này có thể gây buồn ngủ nên sau khi uống không lái ô tô hay xe đạp. Nếu không hạ sốt xin hãy quay lại bệnh viện.',
        },
        ['1日3回、食後、2錠'],
      ),
      readPracQ(
        'wb-cd05',
        20,
        'Sau khi uống loại thuốc này có thể gặp tác dụng phụ gì và tuyệt đối không nên làm việc gì?',
        '眠（ねむ）く なる ことが ある · 車（くるま）や 自転車（じてんしゃ）の 運転（うんてん）を しない',
        'Phần lưu ý ghi thuốc gây buồn ngủ nên không lái ô tô hoặc xe đạp.',
        {
          title: 'Đơn hướng dẫn thực tế · Túi thuốc uống ở Hiệu thuốc Nhật (薬局の袋)',
          bodyJp:
            'お薬（くすり）の 飲（の）み方（かた） （風邪薬（かぜぐすり） A錠（じょう））\n1日（いちにち） 3回（さんかい）、朝（あさ）・昼（ひる）・晩（ばん）の ご飯（はん）を 食（た）べた あと 30分（さんじゅっぷん） 以内（いない）に、1回（いっかい） 2錠（にじょう）を 水（みず）または ぬるま湯（ゆ）で 飲（の）んで ください。\nなお、この 薬（くすり）を 飲（の）むと 眠（ねむ）く なる ことが ありますので、薬（くすり）を 飲（の）んだ あとは 車（くるま）や 自転車（じてんしゃ）の 運転（うんてん）を しないで ください。熱（ねつ）が 下（さ）がらない ときは、また 病院（びょういん）へ いらっしゃって ください。',
          bodyVi:
            'Cách uống thuốc (Thuốc cảm A): Ngày 3 lần, sau bữa sáng/trưa/tối trong vòng 30 phút, mỗi lần uống 2 viên cùng nước lọc hoặc nước ấm. Lưu ý: uống thuốc này có thể gây buồn ngủ nên sau khi uống không lái ô tô hay xe đạp. Nếu không hạ sốt xin hãy quay lại bệnh viện.',
        },
        ['眠くなる · 車や自転車の運転をしない'],
      ),
      // Khu B · 16 Mondai JLPT (21..46)
      jlptQ('wb-cd05', 21, 'jlpt-kanji-read', 'Khu B · 文字・語彙 問題1 漢字読み', '薬局（やっきょく）へ 行（い）く ときに <u>処方箋</u>を 持（も）って いきます。', ['しょほうせん', 'しょぼうせん', 'しょうほうせん', 'しょほせん'], 0, '処方箋 đọc là しょほうせん (đơn thuốc).'),
      jlptQ('wb-cd05', 22, 'jlpt-kanji-write', 'Khu B · 文字・語彙 問題2 表記', 'かおいろが 悪（わる）いので、<u>ねつ</u>が ありそうです。', ['熱', '熟', '照', '然'], 0, 'ねつ = 熱 (sốt/nhiệt).'),
      jlptQ('wb-cd05', 23, 'jlpt-vocab-context', 'Khu B · 文字・語彙 問題3 文脈規定', '初めて（はじめて）の 病院（びょういん）なので、受付（うけつけ）で （　　）に 症状（しょうじょう）を 書（か）きました。', ['問診票（もんしんひょう）', '時刻表（じこくひょう）', '履歴書（りれきしょ）', '領収書（りょうしゅうしょ）'], 0, '問診票（もんしんひょう）= phiếu khai triệu chứng tại bệnh viện.'),
      jlptQ('wb-cd05', 24, 'jlpt-synonym', 'Khu B · 文字・語彙 問題4 言い換え類義', '昨日（きのう）から <u>寒気（さむけ）が して</u>、頭（あたま）も 痛（いた）いです。', ['とても 寒（さむ）い 気（き）が して', 'とても 暑（あつ）くて', 'お腹（なか）が すいて', 'とても 眠（ねむ）くて'], 0, '寒気がする = thấy ớn lạnh trong người dù trời không lạnh.'),
      jlptQ('wb-cd05', 25, 'jlpt-usage', 'Khu B · 文字・語彙 問題5 用法', 'Chọn câu dùng ĐÚNG từ 「めまい」:', [
        '朝（あさ） 急（きゅう）に 立（た）ったら、めまいが して 倒（たお）れそうに なりました。',
        '病院（びょういん）で めまいを 買（か）いました。',
        'この 薬（くすり）は とても めまい です。',
        'めまいを 飲（の）んで から 寝（ね）ます。',
      ], 0, 'めまいがする = bị chóng mặt / hoa mắt.'),
      jlptQ('wb-cd05', 26, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', '外（そと）から 変（へん）な 音（おと）が 聞（き）こえます。誰（だれ）か 庭（にわ）に 来（き）た （　　）。', ['そうです', 'みたいです', 'はずの ようです', 'ためです'], 1, 'Suy đoán dựa trên âm thanh trực tiếp nghe thấy lúc đó dùng 〜みたいです (hoặc 〜ようです).'),
      jlptQ('wb-cd05', 27, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', '田中（たなか）さんは 最近（さいきん）、よく 日本語（にほんご）が 話（はな）せる （　　）。', ['ように しました', 'ように なりました', 'ことに なりました', 'ほうが いいです'], 1, 'Trở nên có thể làm được (khả năng thay đổi): V(khả năng) + ようになりました.'),
      jlptQ('wb-cd05', 28, 'jlpt-grammar-star', 'Khu B · 文法 問題2 文の文法2 (★)', 'この りんごは ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ です。', ['赤（あか）くて', 'とても', 'おいしそう', '大き（おおき）くて'], 1, 'Thứ tự đúng: [大きくて] [赤くて] [★ とても] [おいしそう] です (Quả táo này vừa to vừa đỏ trông rất ngon).'),
      jlptQ('wb-cd05', 29, 'jlpt-grammar-star', 'Khu B · 文法 問題2 文の文法2 (★)', '友達（ともだち）が ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ いいですよ。', ['早（はや）く', '電話（でんわ）した', 'ほうが', '来（こ）ない なら'], 1, 'Thứ tự đúng: [来ない なら] [早く] [★ 電話した] [ほうが] いいですよ (Nếu bạn không tới thì nên gọi điện sớm đi).'),
      jlptQ('wb-cd05', 30, 'jlpt-grammar-passage', 'Khu B · 文法 問題3 文章の文法', 'Điền ô ( 30 ) trong đoạn văn:', ['おきる', 'おきた', 'おきない', 'おきそう'], 2, 'Cố gắng không làm gì / hay làm gì: 遅く 寝ない ように / 早く 起きる ように.', {
        passage: {
          title: 'Đoạn văn · Sống khỏe mỗi ngày',
          bodyJp: '去年（きょねん）は よく 風邪（かぜ）を ひきました。だから 今年（ことし）からは 夜（よる） 遅（おそ）くまで スマホを （ 30 ） ように して います。その おかげで、最近（さいきん）は 朝（あさ） 元気（げんき）に 起きられる （ 31 ）。',
          bodyVi: 'Năm ngoái tôi hay bị cảm. Vì vậy từ năm nay tôi cố gắng không dùng điện thoại khuya nữa. Nhờ thế dạo này sáng dậy được khỏe khoắn.',
        },
      }),
      jlptQ('wb-cd05', 31, 'jlpt-grammar-passage', 'Khu B · 文法 問題3 文章の文法', 'Điền ô ( 31 ) trong đoạn văn ở trên:', ['ことに しました', 'ように なりました', 'かも しれません', 'そうです'], 1, 'Trạng thái tích cực mới đạt được: 起きられるようになりました.'),
      jlptQ('wb-cd05', 32, 'jlpt-read-short', 'Khu B · 読解 問題4 内容理解（短文）', 'お見舞（みま）いに 行（い）く とき、気（き）を つける ことは 何（なん）ですか。', ['長い（ながい） 時間（じかん） 部屋（へや）に いる こと', '匂（にお）いの 強（つよ）い 花（はな）は 避（さ）けて、短（みじか）い 時間（じかん）で 帰（かえ）る こと', '大勢（おおぜい）で にぎやかに 話（はな）す こと', '夜（よる） 10時（じゅうじ）ごろ 行（い）く こと'], 1, 'Tránh hoa mùi nồng hoặc chậu cây có rễ, thăm ngắn 15–20 phút để bệnh nhân nghỉ.', {
        passage: {
          title: 'Bài đọc ngắn 1 · Phép lịch sự khi đi thăm người bệnh ở Nhật',
          bodyJp:
            '日本（にほん）で 病院（びょういん）へ お見舞（みま）いに 行（い）く ときは、患者（かんじゃ）さんが 疲（つか）れない ように 15分（じゅうごふん）から 20分（にじゅっぷん）ぐらいで 帰（かえ）る ほうが いいと 言（い）われて います。\nまた、お土産（みやげ）として 花（はな）を 持（も）って いく 場合（ばあい）も、匂（にお）いの 強（つよ）い 花（はな）や 鉢植（はちう）えは 避（さ）けた ほうが いい そうです。病室（びょうしつ）の 人（ひと）の 迷惑（めいわく）に ならない よう、静（しず）かに 話（はな）しましょう。',
          bodyVi:
            'Khi đi thăm người bệnh ở Nhật, người ta khuyên chỉ nên ở khoảng 15–20 phút rồi về để bệnh nhân không mệt. Nếu mang hoa làm quà cũng nên tránh hoa mùi nồng hoặc chậu cây có đất/rễ. Hãy nói chuyện nhỏ nhẹ để tránh phiền người cùng phòng bệnh.',
        },
      }),
      jlptQ('wb-cd05', 33, 'jlpt-read-short', 'Khu B · 読解 問題4 内容理解（短文）', '夏（なつ）の 熱中症（ねっちゅうしょう）を 防（ふせ）ぐ ために、文（ぶん）の 中（なか）で 勧（すす）められて いる ことは 何（なん）ですか。', ['喉（のど）が 渇（かわ）く 前（まえ）に 水分（すいぶん）を 飲（の）み、帽子（ぼうし）を かぶる こと', 'エアコンを ずっと 消（け）して おく こと', '外（そと）で 一日（いちにち）中（じゅう） 走（はし）る こと', '水（みず）を 全然（ぜんぜん） 飲（の）まない こと'], 0, 'Cẩm nang y tế khuyên uống nước trước khi thấy khát, đội mũ và bật điều hòa hợp lý.', {
        passage: {
          title: 'Bài đọc ngắn 2 · Phòng chống say nắng mùa hè ở Nhật (熱中症対策)',
          bodyJp:
            '日本（にほん）の 夏（なつ）は 湿度（しつど）が 高（たか）くて とても 暑（あつ）いです。熱中症（ねっちゅうしょう）に ならない ように、喉（のど）が 渇（かわ）く 前（まえ）に こまめに 水（みず）や スポーツドリンクを 飲（の）む ことが 大切（たいせつ）です。\nまた、昼間（ひるま） 外（そと）を 歩（ある）く ときは 帽子（ぼうし）を かぶったり 日傘（ひがさ）を 使（つか）ったり して ください。部屋（へや）の 中（なか）でも 無理（むり）を せず、エアコンを つける ように しましょう。',
          bodyVi:
            'Mùa hè Nhật độ ẩm cao và rất nóng. Để không bị say nắng, cần thường xuyên uống nước hoặc nước bù khoáng trước cả khi thấy khát. Khi đi ngoài trời ban ngày hãy đội mũ hoặc dùng ô che nắng; ở trong phòng cũng đừng cố chịu nóng mà hãy bật điều hòa.',
        },
      }),
      jlptQ('wb-cd05', 34, 'jlpt-read-mid', 'Khu B · 読解 問題5 内容理解（中文）', '筆者（ひっしゃ）は 病院（びょういん）で お医者（いしゃ）さんに 何（なに）と 言（い）われましたか。', ['すぐ 入院（にゅういん）しなければ ならない', 'インフルエンザでは ない が、3日（みっか）間（かん） 薬（くすり）を 飲（の）んで 休養（きゅうよう）した ほうが いい', '明日（あした）から アルバイトを しても かまわない', 'お酒（さけ）を 飲（の）むと すぐ 治（なお）る'], 1, 'Âm tính với cúm nhưng cần uống thuốc 3 ngày và nghỉ dưỡng.', {
        passage: {
          title: 'Bài đọc trung bình · Lần đầu đi khám bệnh tại Nhật',
          bodyJp:
            '昨日（きのう）の 夜（よる）から 38度（ど）の 熱（ねつ）と めまいが して いた ので、今朝（けさ） マイナンバーカード（健康保険証（けんこうほけんしょう））と お金（かね）を 持（も）って 近所（きんじょ）の クリニックへ 行（い）きました。日本（にほん）の 病院（びょういん）へ 行（い）く のは 初めて（はじめて） でした。\n最初（さいしょ）は 日本語（にほんご）で 症状（しょうじょう）を うまく 説明（せつめい）できるか 心配（しんぱい）でしたが、受付（うけつけ）の 看護師（かんごし）さんが やさしい 日本語（にほんご）で 問診票（もんしんひょう）の 書（か）き方（かた）を 教（おし）えて くれました。熱（ねつ）が 出（で）て いる 人（ひと）は 別（べつ）の 待合室（まちあいしつ）で 待（ま）ちました。\n検査（けんさ）の 結果（けっか）、幸（さいわ）い インフルエンザでは ない ようでした。お医者（いしゃ）さんに 「ただの 風邪（かぜ）の ようですから、3日（みっか）間（かん） 処方（しょほう）した お薬（くすり）を 飲（の）んで、アルバイトを 休（やす）んで ゆっくり 休養（きゅうよう）した ほうが いいですよ」と 言（い）われました。帰（かえ）りに 隣（となり）の 薬局（やっきょく）で 薬（くすり）を もらって、やっと 安心（あんしん）しました。',
          bodyVi:
            'Từ tối qua tôi bị sốt 38 độ kèm chóng mặt nên sáng nay mang thẻ bảo hiểm (My Number) và tiền đến phòng khám gần nhà. Đây là lần đầu tôi đi viện ở Nhật. Lúc đầu tôi lo không biết có diễn đạt triệu chứng bằng tiếng Nhật nổi không, nhưng cô y tá quầy lễ tân đã dùng tiếng Nhật dễ hiểu chỉ tận tình cách viết phiếu khám; người bị sốt được xếp ngồi phòng chờ riêng. Kết quả xét nghiệm may mắn không phải cúm. Bác sĩ nói: "Có vẻ chỉ là cảm thông thường, bạn nên uống thuốc kê trong 3 ngày, xin nghỉ làm thêm để nghỉ ngơi thật tốt". Lúc về ghé hiệu thuốc ngay bên cạnh nhận thuốc, tôi mới thấy yên tâm hẳn.',
        },
      }),
      jlptQ('wb-cd05', 35, 'jlpt-read-mid', 'Khu B · 読解 問題5 内容理解（中文）', '筆者（ひっしゃ）が 病院（びょういん）へ 行（い）く 前（まえ）に 一番（いちばん） 心配（しんぱい）して いた ことは 何（なん）ですか。', ['診察料（しんさつりょう）が 10万円（まんえん） かかる こと', '日本語（にほんご）で 症状（しょうじょう）を うまく 説明（せつめい）できるか どうか', '薬局（やっきょく）が どこに あるか', '病院（びょういん）が 駅（えき）から 遠（とお）い こと'], 1, 'Đoạn 2 nói rõ: lúc đầu tác giả lo không biết có giải thích triệu chứng bằng tiếng Nhật được không.'),
      jlptQ('wb-cd05', 36, 'jlpt-read-info', 'Khu B · 読解 問題6 情報検索', 'Hôm nay là Thứ Năm lúc 15:30 chiều, bạn bị đau răng dữ dội và chưa đặt hẹn trước. Nên đến phòng khám nào ngay bây giờ?', ['Phòng khám A (Nội khoa)', 'Phòng khám B (Nha khoa · Nghỉ thứ Năm)', 'Phòng khám C (Nha khoa · Mở chiều Thứ 5, nhận khám đột xuất)', 'Phòng khám E (Nha khoa · Chỉ nhận đặt lịch trước)'], 2, 'Phòng khám C là Nha khoa (歯科), mở cửa 14:00–19:00 chiều Thứ Năm và nhận bệnh nhân không đặt hẹn trước.', {
        passage: {
          title: 'Danh sách Phòng khám gần ga (駅前クリニック案内)',
          bodyJp: '診察（しんさつ）時間（じかん）· 予約（よやく）の ご案内（あんない）',
          bodyVi: 'Lịch khám bệnh và quy định đặt hẹn của các phòng khám quanh ga.',
          tableRows: [
            ['Phòng khám A · Nội khoa (内科)', 'T2–T6: 9:00–18:00 · Không cần hẹn trước'],
            ['Phòng khám B · Nha khoa (歯科)', 'T2,3,4,6: 9:00–18:00 (Nghỉ cố định Thứ 5)'],
            ['Phòng khám C · Nha khoa (歯科)', 'T2–T7: 14:00–19:00 · Nhận khám cấp cứu không hẹn'],
            ['Phòng khám D · Mắt (眼科)', 'T2,4,6: 9:00–17:00'],
            ['Phòng khám E · Nha khoa (歯科)', 'T2–T6: 10:00–20:00 · Bắt buộc đặt lịch trước 1 ngày'],
            ['※ Lưu ý bảo hiểm', 'Nhớ mang theo 健康保険証 / マイナンバーカード để chỉ trả 30% viện phí.'],
          ],
        },
      }),
      jlptQ('wb-cd05', 37, 'jlpt-listen-task', 'Khu B · 聴解 問題1 課題理解', '粉薬（こなぐすり）は いつ 飲（の）みますか。', ['毎食後（まいしょくご）', '朝（あさ）と 夜（よる）', '38.5度（ど） 以上（いじょう）の 熱（ねつ）が 出（で）た ときだけ', '寝（ね）る 前（まえ）に 毎日（まいにち）'], 2, 'Thuốc bột chỉ uống khi sốt từ 38.5 độ trở lên.', { trackCode: 'WB-CD05-L03' }),
      jlptQ('wb-cd05', 38, 'jlpt-listen-task', 'Khu B · 聴解 問題1 課題理解', '患者（かんじゃ）さんは 何階（なんがい）の 何科（なにか）へ 行（い）きますか。', ['1階（いっかい）の 内科（ないか）', '2階（にかい）の 整形外科（せいけいげか）', '3階（さんがい）の 眼科（がんか）', '1階（いっかい）の 薬局（やっきょく）'], 1, 'Đau chân do ngã cầu thang → khoa Chấn thương chỉnh hình tầng 2.', { trackCode: 'WB-CD05-L03' }),
      jlptQ('wb-cd05', 39, 'jlpt-listen-point', 'Khu B · 聴解 問題2 ポイント理解', '男（おとこ）の 人（ひと）は どこが 悪（わる）いですか。', ['胃（い）が 痛（いた）い', '寒気（さむけ）と めまいが する', '歯（は）が 痛（いた）い', 'やけどを した'], 1, 'Bụng bình thường, bị ớn lạnh và chóng mặt.', { trackCode: 'WB-CD05-L04' }),
      jlptQ('wb-cd05', 40, 'jlpt-listen-point', 'Khu B · 聴解 問題2 ポイント理解', '女（おんな）の 人（ひと）は どうして 飲（の）みに 行（い）けませんか。', ['アルバイトが ある から', 'お薬（くすり）を 飲（の）んで いて お酒（さけ）を 飲（の）まない ほうが いい から', '明日（あした） テストが ある から', 'お金（かね）が ない から'], 1, 'Đang uống thuốc nên bác sĩ dặn kiêng rượu.', { trackCode: 'WB-CD05-L04' }),
      jlptQ('wb-cd05', 41, 'jlpt-listen-summary', 'Khu B · 聴解 問題3 概要理解', 'Nghe lời dặn của bác sĩ và chọn đáp án đúng.', ['薬（くすり）の あとは 運転（うんてん）せず、3日（みっか） 治（なお）らなければ 再診（さいしん）する', '毎日（まいにち） 自転車（じてんしゃ）に 乗（の）る', '1週間（いっしゅうかん） お風呂（ふろ）に 入（はい）る', '薬（くすり）を やめる'], 0, 'Không lái xe sau khi uống thuốc và tái khám nếu 3 ngày không hạ sốt.', { trackCode: 'WB-CD05-L05', hidePromptOnPdf: true }),
      jlptQ('wb-cd05', 42, 'jlpt-listen-summary', 'Khu B · 聴解 問題3 概要理解', 'Nghe bản tin mùa đông và chọn lời khuyên đúng.', ['部屋（へや）を 乾燥（かんそう）させ、冷（つめ）たい ものだけ 飲（の）む', '加湿器（かしつき）を 使（つか）い、水分（すいぶん）を たくさん 取（と）る', '窓（まど）を 全部（ぜんぶ） 開（あ）ける', '何（なに）も しなくて いい'], 1, 'Dùng máy tạo ẩm và bổ sung đủ nước phòng cúm.', { trackCode: 'WB-CD05-L05', hidePromptOnPdf: true }),
      jlptQ('wb-cd05', 43, 'jlpt-listen-utterance', 'Khu B · 聴解 問題4 発話表現', 'Tình huống: Bạn bước vào phòng khám, bác sĩ hỏi triệu chứng. [➔ Bạn]', ['1. 昨日の夜から熱があって のどが痛いんです。', '2. お薬をあげます。', '3. お大事になさってください。'], 0, 'Khai báo triệu chứng + 〜んです.', { trackCode: 'WB-CD05-L06', hideOptionsOnPdf: true, subPrompt: 'Phòng khám nội khoa · ➔ Bạn kể triệu chứng với bác sĩ' }),
      jlptQ('wb-cd05', 44, 'jlpt-listen-utterance', 'Khu B · 聴解 問題4 発話表現', 'Tình huống: Bạn nhắn hỏi thăm khi biết bạn thân bị ốm ở nhà. [➔ Bạn]', ['1. お大事に。無理しないでゆっくり休んでね。', '2. 合格おめでとう。', '3. 病院へ行かないほうがいいよ。'], 0, 'Chúc mau khỏe: お大事に.', { trackCode: 'WB-CD05-L06', hideOptionsOnPdf: true, subPrompt: 'Thăm bạn ốm · ➔ Bạn nói lời hỏi thăm' }),
      jlptQ('wb-cd05', 45, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', '今まで薬でアレルギーが出たことはありますか。', ['1. いいえ、一度もありません。', '2. はい、毎食後に飲みます。', '3. いいえ、薬局へ行きました。'], 0, 'Phủ định kinh nghiệm tuyệt đối: 一度もありません.', { trackCode: 'WB-CD05-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
      jlptQ('wb-cd05', 46, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', 'お肉より野菜を食べるようになりましたか。', ['1. はい、最近 毎日サラダを食べています。', '2. はい、野菜が欲しいそうです。', '3. いいえ、お大事に。'], 0, 'Xác nhận thói quen đã thay đổi.', { trackCode: 'WB-CD05-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
    ],
  },

  // =====================================================================
  // WB-CD06 · N4 CHỦ ĐỀ 6: PHỎNG VẤN, LÀM THÊM & CÔNG SỞ (46 câu)
  // =====================================================================
  {
    id: 'wb-cd06',
    group: 'n4-topic',
    level: 'N4',
    badge: 'N4 Chủ đề 6 · Ưu tiên',
    title: 'N4 Chủ đề 6 · Phỏng vấn, Việc làm thêm & Nơi làm việc',
    subtitle: '〜たことがある, Vながら, 使役形, 使役受身形, 〜まま, 〜ないで/〜ずに, 〜てばかりいる',
    unitRefs: ['cd06'],
    estimatedMinutes: 50,
    tracks: [
      {
        code: 'WB-CD06-L01',
        title: 'Phỏng vấn làm thêm tại quán cà phê & trao đổi ca làm (Cloze)',
        kind: 'cloze',
        questionNumbers: [1, 2, 3, 4, 5],
        introVi: 'Nghe buổi phỏng vấn làm thêm và điền 5 cụm từ còn thiếu.',
        clozeLines: [
          { role: 'A', name: '店長', jpWithBlanks: '今（いま）まで アルバイトを した ［ 1 ］ ありますか。', vi: 'Từ trước đến giờ bạn đã từng làm thêm bao giờ chưa?' },
          { role: 'B', name: 'ミン', jpWithBlanks: '日本（にほん）では ありませんが、国（くに）の カフェで ［ 2 ］ ことが あります。', vi: 'Ở Nhật thì chưa, nhưng tôi từng làm ở quán cà phê bên quê nhà.' },
          { role: 'A', name: '店長', jpWithBlanks: 'そうですか。メモを 見（み）［ 3 ］ レジを 覚（おぼ）えて くださいね。', vi: 'Thế à. Hãy vừa nhìn ghi chú vừa học cách bấm thu ngân nhé.' },
          { role: 'B', name: 'ミン', jpWithBlanks: 'はい！失敗（しっぱい） ［ 4 ］ 頑張（がんば）ります。', vi: 'Vâng ạ! Em sẽ cố gắng để không mắc lỗi.' },
          { role: 'B', name: 'ミン', jpWithBlanks: '来週（らいしゅう） 試験（しけん）が ある ので、木曜日（もくようび）を 休（やす）ませて ［ 5 ］。', vi: 'Tuần sau có kỳ thi nên cho em xin nghỉ ngày thứ Năm được không ạ?' },
        ],
        lines: [
          { role: 'A', name: '店長', jp: '今（いま）まで アルバイトを した ことは ありますか。', vi: 'Từ trước đến giờ bạn đã từng làm thêm bao giờ chưa?' },
          { role: 'B', name: 'ミン', jp: '日本（にほん）では ありませんが、国（くに）の カフェで 働（はたら）いた ことが あります。', vi: 'Ở Nhật thì chưa, nhưng tôi từng làm ở quán cà phê bên quê nhà.' },
          { role: 'A', name: '店長', jp: 'そうですか。メモを 見（み）ながら レジを 覚（おぼ）えて くださいね。', vi: 'Thế à. Hãy vừa nhìn ghi chú vừa học cách bấm thu ngân nhé.' },
          { role: 'B', name: 'ミン', jp: 'はい！失敗（しっぱい） せずに 頑張（がんば）ります。', vi: 'Vâng ạ! Em sẽ cố gắng không mắc lỗi ạ.' },
          { role: 'B', name: 'ミン', jp: '来週（らいしゅう） 試験（しけん）が ある ので、木曜日（もくようび）を 休（やす）ませて いただけませんか。', vi: 'Tuần sau có kỳ thi nên cho em xin nghỉ ngày thứ Năm được không ạ?' },
        ],
      },
      {
        code: 'WB-CD06-L02',
        title: 'Nghe chép chính tả 5 câu nơi làm việc & sai khiến',
        kind: 'dictation',
        questionNumbers: [6, 7, 8, 9, 10],
        introVi: 'Nghe và chép chính xác 5 câu phỏng vấn & công sở.',
        lines: [
          { role: 'B', name: 'Câu 1', jp: '面接（めんせつ）の 日（ひ）に 履歴書（りれきしょ）を 持（も）って 参（まい）りました。', vi: 'Vào ngày phỏng vấn tôi đã mang theo sơ yếu lý lịch.' },
          { role: 'A', name: 'Câu 2', jp: 'この 店（みせ）は 時給（じきゅう） 1,200円（えん）で、交通費（こうつうひ）も 出（で）ます。', vi: 'Quán này lương 1.200 yên/giờ và có hỗ trợ tiền đi lại.' },
          { role: 'B', name: 'Câu 3', jp: '先輩（せんぱい）に 掃除（そうじ）を させられて とても 疲（つか）れました。', vi: 'Tôi bị đàn anh bắt dọn vệ sinh nên rất mệt.' },
          { role: 'A', name: 'Câu 4', jp: '忙（いそが）しい ときは、音楽（おんがく）を 聞（き）きながら 仕事（しごと）を しないで ください。', vi: 'Lúc bận xin đừng vừa nghe nhạc vừa làm việc.' },
          { role: 'B', name: 'Câu 5', jp: '最近（さいきん） ミスして ばかり いる ので、確認（かくにん）せずに 出（だ）さないように します。', vi: 'Gần đây toàn làm nhầm suốt nên tôi sẽ không đưa ra khi chưa kiểm tra.' },
        ],
      },
      {
        code: 'WB-CD06-L03',
        title: 'JLPT 問題1 課題理解 · Ngày đầu vào ca & Đổi ca',
        kind: 'jlpt-task',
        questionNumbers: [37, 38],
        introVi: 'Nghe quản lý hướng dẫn việc đầu tiên khi vào ca và cách báo đổi ca.',
        lines: [
          { role: 'A', name: '店長', jp: 'ミンさん、店（みせ）に 来（き）たら まず 更衣室（こういしつ）で 制服（せいふく）と エプロンに 着替（きが）えて、よく 手（て）を 洗（あら）って ください。爪（つめ）の チェックも しますよ。', vi: 'Minh ơi, tới quán trước hết vào phòng thay đồ mặc đồng phục tạp dề và rửa sạch tay nhé. Cũng kiểm tra móng tay nữa đấy.' },
          { role: 'A', name: '先輩', jp: 'もし シフトを 変（か）えたい ときは、自分（じぶん）で 代（か）わりの 人（ひと）を 探（さが）さずに、2週間（にしゅうかん） 前（まえ）までに 店長（てんちょう）に 相談（そうだん）して ください。', vi: 'Nếu muốn đổi ca thì đừng tự tìm người thay, hãy báo với quản lý trước ít nhất 2 tuần nhé.' },
        ],
      },
      {
        code: 'WB-CD06-L04',
        title: 'JLPT 問題2 ポイント理解 · Lý do tuyển dụng & Luật làm thêm',
        kind: 'jlpt-point',
        questionNumbers: [39, 40],
        introVi: 'Nghe lý do được nhận vào làm và giới hạn giờ làm của du học sinh.',
        lines: [
          { role: 'A', name: 'リン', jp: 'ケンさん、すぐ 採用（さいよう）されたんだって？すごいね！経験（けいけん）が あったの？', vi: 'Ken ơi nghe bảo cậu trúng tuyển ngay hả? Có kinh nghiệm rồi à?' },
          { role: 'B', name: 'ケン', jp: 'ううん、経験（けいけん）は 全然（ぜんぜん） なかったんだけど、「元気（げんき）な あいさつと 笑顔（えがお）」が よかっ たって 店長（てんちょう）に 言（い）われたよ。', vi: 'Không, chưa có tí kinh nghiệm nào, nhưng quản lý khen chào hỏi năng nổ và nụ cười tươi đấy.' },
          { role: 'A', name: '店長', jp: '留学生（りゅうがくせい）は 法律（ほうりつ）で 1週間（いっしゅうかん）に 28時間（にじゅうはちじかん）までしか 働（はたら）けない ことに なって いますよ。', vi: 'Theo luật du học sinh chỉ được làm thêm tối đa 28 tiếng một tuần thôi nhé.' },
        ],
      },
      {
        code: 'WB-CD06-L05',
        title: 'JLPT 問題3 概要理解 · Quy tắc tiếp khách & Đáp lễ công sở',
        kind: 'jlpt-summary',
        questionNumbers: [41, 42],
        introVi: 'Nghe đoạn nhắc nhở văn hóa nơi làm việc Nhật Bản.',
        lines: [
          { role: 'A', name: '店長', jp: 'お皿（さら）を 割（わ）ったり クレームを 言（い）われたり した ときは、自分（じぶん）だけで 片（かた）づけずに、すぐ 謝（あやま）って 先輩（せんぱい）や 店長（てんちょう）を 呼（よ）んで ください。', vi: 'Khi lỡ vỡ đĩa hay bị khách phàn nàn, đừng tự giải quyết một mình, hãy xin lỗi ngay và gọi senpai hoặc quản lý.' },
          { role: 'B', name: '先輩', jp: '4時間（よじかん） 以上（いじょう） 働（はたら）く 日（ひ）は 30分（さんじゅっぷん） 休憩（きゅうけい）できます。最初（さいしょ）の 1か月（いっかげつ）は 研修（けんしゅう）期間（きかん）ですから、遠慮（えんりょ）しないで 何回（なんかい）でも 質問（しつもん）して ください。', vi: 'Ngày làm từ 4 tiếng trở lên được nghỉ 30 phút. Tháng đầu là đào tạo nên đừng ngại hỏi bao nhiêu lần cũng được.' },
        ],
        questionJp: '41番：トラブルが 起（お）きた とき どう しますか。／ 42番：研修（けんしゅう）期間（きかん）に ついて 正（ただ）しい ものは どれですか。',
        questionVi: 'Câu 41: Khi gặp sự cố làm thế nào? / Câu 42: Điều đúng về thời gian đào tạo là gì?',
      },
      {
        code: 'WB-CD06-L06',
        title: 'JLPT 問題4 発話表現 · Chào hỏi khi ra về & Nhờ đổi ca',
        kind: 'jlpt-utterance',
        questionNumbers: [43, 44],
        introVi: 'Nghe 3 lựa chọn (1, 2, 3) trong môi trường làm việc Nhật Bản.',
        lines: [
          { role: 'A', name: 'Câu 43', jp: '1: お先（さき）に 失礼（しつれい）します。お疲（つか）れ様（さま）でした。 2: ごちそうさまでした。 3: ただいま 帰（かえ）りました。', vi: '1: Em xin phép về trước ạ. Vất vả rồi ạ. / 2: Cảm ơn bữa ăn. / 3: Tôi mới về.' },
          { role: 'B', name: 'Câu 44', jp: '1: 先輩（せんぱい）、すみません、金曜日（きんようび）の シフトと 交代（こうたい）して いただけませんか。 2: 金曜日（きんようび）に 休（やす）ませて あげます。 3: シフトを 忘（わす）れました。', vi: '1: Anh ơi xin lỗi, đổi giúp em sang ca thứ Sáu được không ạ? / 2: Tôi cho anh nghỉ thứ Sáu. / 3: Quên lịch ca.' },
        ],
      },
      {
        code: 'WB-CD06-L07',
        title: 'JLPT 問題5 即時応答 · Phản xạ công sở & phỏng vấn',
        kind: 'jlpt-response',
        questionNumbers: [45, 46],
        introVi: 'Nghe câu nói tại chỗ làm và chọn câu đáp tự nhiên.',
        lines: [
          { role: 'A', name: 'Câu 45', jp: 'ミンさん、土曜日（どようび）も シフトに 入（はい）れますか。… 1: はい、土曜日（どようび）も 働（はたら）けます。 2: いいえ、バイトを した ことが あります。 3: はい、交通費（こうつうひ）です。', vi: 'Minh làm được ca thứ Bảy không? (1. Vâng thứ Bảy em làm được ạ / 2. Không, từng làm thêm / 3. Vâng tiền tàu)' },
          { role: 'B', name: 'Câu 46', jp: 'あ、その メモ、そのまま 机（つくえ）の 上（うえ）に 置（お）いて いいですか。… 1: はい、置（お）いた ままに して おいて ください。 2: はい、捨て（すて）ながら 食（た）べます。 3: いいえ、残業（ざんぎょう）ばかりです。', vi: 'Giấy ghi chú này cứ để nguyên trên bàn nhé? (1. Ừ cứ để nguyên như thế đi / 2. Vừa vứt vừa ăn / 3. Toàn tăng ca)' },
        ],
      },
    ],
    questions: [
      clozeQ('wb-cd06', 1, 'WB-CD06-L01', '1', 'ことは', 'Hỏi kinh nghiệm từng làm gì chưa: V-た ことは ありますか.'),
      clozeQ('wb-cd06', 2, 'WB-CD06-L01', '2', '働（はたら）いた', 'Khẳng định từng làm: V-た ことが あります.', ['はたらいた']),
      clozeQ('wb-cd06', 3, 'WB-CD06-L01', '3', 'ながら', 'Hai hành động đồng thời: V1(bỏ ます) + ながら V2.'),
      clozeQ('wb-cd06', 4, 'WB-CD06-L01', '4', 'せずに', 'Mà không làm gì (= V1-ないで): V1(bỏ ない) + ずに; する → せずに.'),
      clozeQ('wb-cd06', 5, 'WB-CD06-L01', '5', 'いただけませんか', 'Xin phép được nghỉ ca: 休ませていただけませんか.'),
      dictQ('wb-cd06', 6, 'WB-CD06-L02', '1', '面接（めんせつ）の 日（ひ）に 履歴書（りれきしょ）を 持（も）って 参（まい）りました。', 'Khiêm nhường ngữ mang đến buổi phỏng vấn.'),
      dictQ('wb-cd06', 7, 'WB-CD06-L02', '2', 'この 店（みせ）は 時給（じきゅう） 1,200円（えん）で、交通費（こうつうひ）も 出（で）ます。', 'Thông tin lương và phụ cấp đi lại.'),
      dictQ('wb-cd06', 8, 'WB-CD06-L02', '3', '先輩（せんぱい）に 掃除（そうじ）を させられて とても 疲（つか）れました。', 'Sai khiến bị động: bị bắt làm gì (させられる).'),
      dictQ('wb-cd06', 9, 'WB-CD06-L02', '4', '忙（いそが）しい ときは、音楽（おんがく）を 聞（き）きながら 仕事（しごと）を しないで ください。', 'V1ながら + V2ないでください.'),
      dictQ('wb-cd06', 10, 'WB-CD06-L02', '5', '最近（さいきん） ミスして ばかり いる ので、確認（かくにん）せずに 出（だ）さないように します。', '〜てばかりいる + 〜ずに.'),
      conjQ('wb-cd06', 11, '働（はたら）きます / 待（ま）ちます / 休（やす）みます', 'Chia sang Thể sai khiến (使役形 · dạng ます)', '働（はたら）かせます ／ 待（ま）たせます ／ 休（やす）ませます', 'Nhóm I đổi cột い sang cột あ + せます.'),
      conjQ('wb-cd06', 12, '書（か）きます / 飲（の）みます / します', 'Chia sang Thể sai khiến bị động (使役受身形)', '書（か）かされます（書かせられます） ／ 飲（の）まされます ／ させられます', 'Dạng rút gọn tự nhiên của nhóm I (trừ đuôi す): あ+される.'),
      conjQ('wb-cd06', 13, '食べます / します / 来（き）ます', 'Chia sang dạng "Mà không làm gì" (〜ずに)', '食（た）べずに ／ せずに ／ 来（こ）ずに', 'Chú ý bất quy tắc: する → せずに; くる → こずに.'),
      conjQ('wb-cd06', 14, 'ゲームを します / 失敗（しっぱい）します', 'Chia sang "Toàn làm ~ suốt" (〜てばかりいます)', 'ゲームをしてばかりいます ／ 失敗してばかりいます', 'Thái độ than phiền/khiêm tốn làm lặp đi lặp lại điều gì.'),
      transQ('wb-cd06', 15, 'Tôi chưa từng làm ở Nhật nhưng đã từng phục vụ khách 1 năm ở quê nhà.', '日本（にほん）で 働（はたら）いた ことは ありませんが、国（くに）で 1年（いちねん） 接客（せっきゃく）した ことが あります。', 'Mẫu kinh nghiệm 〜たことがあります.'),
      transQ('wb-cd06', 16, 'Đừng vừa xem điện thoại vừa làm việc tại quán.', 'お店（みせ）で スマホを 見（み）ながら 仕事（しごと）を しないで ください。', 'Hành động song song V1ながら V2.'),
      transQ('wb-cd06', 17, 'Tuần sau có kỳ thi ở trường, nên ngày thứ Năm cho em xin phép nghỉ được không ạ?', '来週（らいしゅう） 学校（がっこう）の 試験（しけん）が ある ので、木曜日（もくようび）は 休（やす）ませて いただけませんか。', 'Thể sai khiến xin phép 休ませてください/いただけませんか.'),
      transQ('wb-cd06', 18, 'Sáng nay tôi vội quá nên đã ra khỏi nhà mà không ăn sáng.', '今朝（けさ） 急（いそ）いで いた ので、朝（あさ）ご飯（はん）を 食（た）べずに 家（いえ）を 出（で）て しまいました。', 'Kết hợp 〜ずに và 〜てしまいました.'),
      readPracQ(
        'wb-cd06',
        19,
        'Khi đi phỏng vấn làm thêm ở quán cà phê, ứng viên cần mang theo 2 loại giấy tờ bắt buộc nào?',
        '履歴書（りれきしょ）（写真（しゃしん）つき）と 在留（ざいりゅう）カード',
        'Email mời phỏng vấn ghi rõ cần mang CV dán ảnh và Thẻ cư trú (在留カード để kiểm tra tư cách lao động 28h/tuần).',
        {
          title: 'Email thực tế · Thư hẹn phỏng vấn làm thêm tại Quán Cà phê Komorebi',
          bodyJp:
            'ミン様（さま）\nこの 度（たび）は こもれびカフェの アルバイトに ご応募（おうぼ） いただき、ありがとうございます。面接（めんせつ）の 日時（にちじ）が 決（き）まりましたので ご連絡（れんらく）いたします。\n日時（にちじ）：今週（こんしゅう）の 木曜日（もくようび） 午後（ごご） 3時（さんじ）から（30分（さんじゅっぷん） 程度（ていど））\n場所（ばしょ）：渋谷（しぶや）店（てん） 2階（にかい）の 事務所（じむしょ）\n持（も）ち物（もの）：写真（しゃしん）を 貼（は）った 履歴書（りれきしょ）と 在留（ざいりゅう）カード\nなお、遅（おく）れそうな 場合（ばあい）は 早（はや）めに お店（みせ）へ お電話（でんわ） ください。当日（とうじつ）は どうぞ よろしく お願（ねが）いいたします。',
          bodyVi:
            'Gửi bạn Minh, cảm ơn bạn đã ứng tuyển việc làm thêm tại Komorebi Café. Xin thông báo lịch phỏng vấn như sau: Thời gian: 3 giờ chiều thứ Năm tuần này (khoảng 30 phút). Địa điểm: Văn phòng tầng 2 chi nhánh Shibuya. Đồ cần mang: Sơ yếu lý lịch (CV) có dán ảnh và Thẻ cư trú. Nếu có khả năng đến muộn xin vui lòng gọi điện sớm cho quán.',
        },
        ['履歴書と 在留カード'],
      ),
      readPracQ(
        'wb-cd06',
        20,
        'Buổi phỏng vấn diễn ra ở đâu, kéo dài khoảng bao lâu và nếu có nguy cơ đến trễ phải làm gì?',
        '渋谷（しぶや）店（てん） 2階（にかい）の 事務所（じむしょ） · 約（やく）30分（さんじゅっぷん） · 早（はや）めに 店（みせ）へ 電話（でんわ）する',
        'Thông báo nêu rõ địa điểm văn phòng tầng 2 Shibuya, khoảng 30 phút, trễ hẹn phải gọi điện báo trước.',
        {
          title: 'Email thực tế · Thư hẹn phỏng vấn làm thêm tại Quán Cà phê Komorebi',
          bodyJp:
            'ミン様（さま）\nこの 度（たび）は こもれびカフェの アルバイトに ご応募（おうぼ） いただき、ありがとうございます。面接（めんせつ）の 日時（にちじ）が 決（き）まりましたので ご連絡（れんらく）いたします。\n日時（にちじ）：今週（こんしゅう）の 木曜日（もくようび） 午後（ごご） 3時（さんじ）から（30分（さんじゅっぷん） 程度（ていど））\n場所（ばしょ）：渋谷（しぶや）店（てん） 2階（にかい）の 事務所（じむしょ）\n持（も）ち物（もの）：写真（しゃしん）を 貼（は）った 履歴書（りれきしょ）と 在留（ざいりゅう）カード\nなお、遅（おく）れそうな 場合（ばあい）は 早（はや）めに お店（みせ）へ お電話（でんわ） ください。当日（とうじつ）は どうぞ よろしく お願（ねが）いいたします。',
          bodyVi:
            'Gửi bạn Minh, cảm ơn bạn đã ứng tuyển việc làm thêm tại Komorebi Café. Xin thông báo lịch phỏng vấn như sau: Thời gian: 3 giờ chiều thứ Năm tuần này (khoảng 30 phút). Địa điểm: Văn phòng tầng 2 chi nhánh Shibuya. Đồ cần mang: Sơ yếu lý lịch (CV) có dán ảnh và Thẻ cư trú. Nếu có khả năng đến muộn xin vui lòng gọi điện sớm cho quán.',
        },
        ['渋谷店2階、30分、早めに電話する'],
      ),
      // Khu B · 16 Mondai JLPT (21..46)
      jlptQ('wb-cd06', 21, 'jlpt-kanji-read', 'Khu B · 文字・語彙 問題1 漢字読み', '今日（きょう）は 忙（いそが）しいので、2時間（にじかん） <u>残業</u>しなければ なりません。', ['ざんぎょう', 'さんぎょう', 'ざんきょう', 'のこぎょう'], 0, '残業 đọc là ざんぎょう (làm thêm giờ / tăng ca).'),
      jlptQ('wb-cd06', 22, 'jlpt-kanji-write', 'Khu B · 文字・語彙 問題2 表記', 'コンビニの バイトに <u>さいよう</u>されました。', ['採様', '採用', '再様', '才用'], 1, 'さいよう = 採用 (tuyển dụng / nhận vào làm).'),
      jlptQ('wb-cd06', 23, 'jlpt-vocab-context', 'Khu B · 文字・語彙 問題3 文脈規定', '毎朝（まいあさ） 先輩（せんぱい）や （　　）に 「おはようございます」と 笑顔（えがお）で あいさつします。', ['同僚（どうりょう）', '履歴書（りれきしょ）', '制服（せいふく）', '時給（じきゅう）'], 0, '同僚（どうりょう）= đồng nghiệp cùng làm việc.'),
      jlptQ('wb-cd06', 24, 'jlpt-synonym', 'Khu B · 文字・語彙 問題4 言い換え類義', '<u>休（やす）まずに</u> 3時間（さんじかん） ずっと 働（はたら）きました。', ['休憩（きゅうけい）を 取（と）らないで', '残業（ざんぎょう）しながら', 'よく 休（やす）んで', '急（いそ）いで'], 0, '休まずに = 休憩を取らないで (không nghỉ ngơi).'),
      jlptQ('wb-cd06', 25, 'jlpt-usage', 'Khu B · 文字・語彙 問題5 用法', 'Chọn câu dùng ĐÚNG từ 「募集（ぼしゅう）」:', [
        '駅（えき）の 前（まえ）の 喫茶店（きっさてん）が アルバイトを 募集（ぼしゅう）して います。',
        '店長（てんちょう）に 募集（ぼしゅう）を 飲（の）みました。',
        'この シフトは とても 募集（ぼしゅう）です。',
        '明日（あした） 履歴書（りれきしょ）で 募集（ぼしゅう）を 買（か）います。',
      ], 0, '〜を 募集している = đang tuyển người / tuyển nhân viên.'),
      jlptQ('wb-cd06', 26, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', '子どもの とき、母（はは）に 嫌（きら）いな 野菜（やさい）を 毎日（まいにち） （　　）。', ['食（た）べさせました', '食（た）べさせられました', '食（た）べられました', '食（た）べて ばかり いました'], 1, 'Bị mẹ ép ăn mỗi ngày → sai khiến bị động: 食べさせられました.'),
      jlptQ('wb-cd06', 27, 'jlpt-grammar-sent', 'Khu B · 文法 問題1 文の文法1', '弟（おとうと）は 毎日（まいにち） 勉強（べんきょう）も せずに ゲーム（　　）。', ['を して ばかり います', 'を しずに います', 'を した ままです', 'を した ことが あります'], 0, 'Không thèm học, toàn chơi game suốt: 〜てばかりいます.'),
      jlptQ('wb-cd06', 28, 'jlpt-grammar-star', 'Khu B · 文法 問題2 文の文法2 (★)', 'この 仕事（しごと）は ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ 覚（おぼ）えられます。', ['アルバイトを', 'した ことが', 'ない 人（ひと）でも', 'すぐ'], 2, 'Thứ tự đúng: [アルバイトを] [したことが] [★ ない人でも] [すぐ] 覚えられます (Công việc này ngay cả người chưa từng làm thêm cũng nhớ nhanh thôi).'),
      jlptQ('wb-cd06', 29, 'jlpt-grammar-star', 'Khu B · 文法 問題2 文の文法2 (★)', '忙（いそが）しくても ＿＿＿　＿＿＿　<u>★</u>　＿＿＿ ように して います。', ['笑顔（えがお）を', '忘れ（わすれ）ずに', '大切（たいせつ）に', 'あいさつを'], 1, 'Thứ tự: [笑顔を] [★ 忘れずに] [あいさつを] [大切に] するようにしています.'),
      jlptQ('wb-cd06', 30, 'jlpt-grammar-passage', 'Khu B · 文法 問題3 文章の文法', 'Điền ô ( 30 ) trong đoạn văn:', ['し', 'した', 'しながら', 'せずに'], 2, 'Vừa mỉm cười chào hỏi vừa tiếp khách: あいさつを しながら.', {
        passage: {
          title: 'Đoạn văn · Ngày đầu làm việc',
          bodyJp: '日本（にほん）の お店（みせ）で 働（はたら）き 始（はじ）めた ばかりの ころは、ミスして ばかり いました。でも、先輩（せんぱい）に 助（たす）けて もらった おかげで、今（いま）は 笑顔（えがお）で あいさつを （ 30 ） 仕事（しごと）を 覚（おぼ）える ことが できました。お客様（きゃくさま）の 注文（ちゅうもん）は メモを （ 31 ） 聞く ように して います。',
          bodyVi: 'Hồi mới bắt đầu làm thêm ở quán tại Nhật, tôi toàn mắc lỗi suốt. Nhưng nhờ được senpai giúp đỡ, nay tôi đã có thể vừa chào hỏi tươi cười vừa làm việc. Lúc khách gọi món tôi không quên ghi chú.',
        },
      }),
      jlptQ('wb-cd06', 31, 'jlpt-grammar-passage', 'Khu B · 文法 問題3 文章の文法', 'Điền ô ( 31 ) trong đoạn văn ở trên:', ['見（み）る ながら', '取（と）り ながら', '取（と）らずに', '取（と）った まま'], 1, 'メモを取りながら 聞く (Vừa ghi chép vừa nghe khách nói).'),
      jlptQ('wb-cd06', 32, 'jlpt-read-short', 'Khu B · 読解 問題4 内容理解（短文）', '店長（てんちょう）は どうして ホアさんを 採用（さいよう）しましたか。', ['日本（にほん）で 5年（ごねん） 働（はたら）いた 経験（けいけん）が ある から', 'あいさつが 元気（げんき）で、真面目（まじめ）に 働（はたら）きそう だった から', '時給（じきゅう）が 安（やす）くても いいと 言（い）った から', '毎日（まいにち） 夜勤（やきん）が できる から'], 1, 'Tuy chưa làm ở Nhật nhưng đúng giờ, chào rõ ràng và thái độ rất nỗ lực.', {
        passage: {
          title: 'Bài đọc ngắn 1 · Đánh giá sau buổi phỏng vấn làm thêm',
          bodyJp:
            'ホアさんは 先月（せんげつ） 日本（にほん）へ 来（き）た ばかりで、まだ コンビニや お店（みせ）で アルバイトを した ことが ありませんでした。\nしかし、面接（めんせつ）の とき 5分（ごふん）前（まえ）に 到着（とうちゃく）して、はっきりした 声（こえ）で 笑顔（えがお）で 自己紹介（じこしょうかい）が できました。店長（てんちょう）は 「経験（けいけん）は なくても 教（おし）えた ことを すぐ 覚（おぼ）えて 頑張（がんば）りそう だ」と 思（おも）って、ホアさんを 採用（さいよう）する ことに しました。',
          bodyVi:
            'Hoa mới sang Nhật tháng trước nên chưa từng làm thêm ở cửa hàng nào. Tuy nhiên khi phỏng vấn bạn đến sớm 5 phút, tự giới thiệu bằng giọng rõ ràng kèm nụ cười tươi. Quản lý nghĩ rằng dù chưa có kinh nghiệm nhưng trông bạn ấy sẽ nhanh tiếp thu và cố gắng nên quyết định tuyển dụng.',
        },
      }),
      jlptQ('wb-cd06', 33, 'jlpt-read-short', 'Khu B · 読解 問題4 内容理解（短文）', '日本（にほん）で 留学生（りゅうがくせい）が アルバイトを する とき、1週間（いっしゅうかん）に 何時間（なんじかん）まで 働（はたら）けますか。', ['14時間（じゅうよじかん）まで', '28時間（にじゅうはちじかん）まで（長期（ちょうき）休み（やすみ）は 別（べつ））', '40時間（よんじゅうじかん）まで', '時間（じかん）の 制限（せいげん）は ありません'], 1, 'Luật nhập cảnh quy định du học sinh làm thêm tối đa 28 giờ/tuần trong thời gian học.', {
        passage: {
          title: 'Bài đọc ngắn 2 · Quy định giờ làm thêm cho Du học sinh',
          bodyJp:
            '日本（にほん）に 住（す）んで いる 留学生（りゅうがくせい）が アルバイトを 始める（はじめる） 前（まえ）に、「資格外（しかくがい）活動（かつどう）許可（きょか）」が 必要（ひつよう）です。\n学校（がっこう）の 授業（じゅぎょう）が ある 期間（きかん）は、1週間（いっしゅうかん）に 28時間（にじゅうはちじかん）まで しか 働（はたら）く ことが できません。もし 2つ（ふたつ）の お店（みせ）で 働（はたら）く 場合（ばあい）も、両方（りょうほう） 合計（ごうけい）で 28時間（にじゅうはちじかん） 以内（いない）に しなければ なりません。夏休（なつやす）みなどの 長期（ちょうき）休暇（きゅうか）の 間（あいだ）だけは 1日（いちにち） 8時間（はちじかん）まで 大丈夫（だいじょうぶ）です。',
          bodyVi:
            'Du học sinh sống tại Nhật trước khi bắt đầu làm thêm cần xin "Giấy phép hoạt động ngoài tư cách lưu trú". Trong kỳ học chính thức, chỉ được làm tối đa 28 tiếng/tuần. Nếu làm 2 chỗ cùng lúc thì tổng cả 2 nơi vẫn phải trong giới hạn 28 tiếng. Riêng kỳ nghỉ dài như nghỉ hè thì được làm tối đa 8 tiếng/ngày.',
        },
      }),
      jlptQ('wb-cd06', 34, 'jlpt-read-mid', 'Khu B · 読解 問題5 内容理解（中文）', '筆者（ひっしゃ）が この 職場（しょくば）で 働（はたら）いて よかったと 思（おも）って いる 一番（いちばん）の 点（てん）は 何（なん）ですか。', ['残業（ざんぎょう）が 毎日（まいにち） 3時間（さんじかん） ある こと', '先輩（せんぱい）に 仕事（しごと）や 敬語（けいご）を 丁寧（ていねい）に 教（おし）えて もらえた 上（うえ）に、試験（しけん）の とき 休（やす）める こと', '夜勤（やきん）の 給料（きゅうりょう）だけ が 高（たか）い こと', 'テスト前（まえ）も シフトを 休（やす）めない こと'], 1, 'Vừa học được tác phong & kính ngữ chuẩn từ senpai, vừa được quản lý tạo điều kiện nghỉ ca vào tuần thi.', {
        passage: {
          title: 'Bài đọc trung bình · Nửa năm làm thêm ở quán cà phê Nhật',
          bodyJp:
            '私（わたし）は 駅（えき）の 近く（ちかく）の 喫茶店（きっさてん）で 半年（はんとし） 前（まえ）から アルバイトを して います。学校（がっこう）が 午後（ごご） 3時（さんじ）に 終（お）わってから、夕方（ゆうがた） 5時（ごじ）から 夜（よる） 10時（じゅうじ）まで 週（しゅう）に 3回（さんかい） 働（はたら）いて います。\n最初（さいしょ）の 1週間（いっしゅうかん）は 緊張（きんちょう）して コーヒーを こぼしたり お皿（さら）を 割（わ）って しまったり ミスして ばかり いました。でも、先輩（せんぱい）の 田中（たなか）さんが 優（やさ）しく 「最初（さいしょ）は 誰（だれ）でも 間違（まちが）えるから 気（き）に しないで」と 励（はげ）まして くれました。仕事（しごと）を しながら お客様（きゃくさま）への 正（ただ）しい 敬語（けいご）や 注文（ちゅうもん）の 聞（き）き方（かた）も 覚え（おぼえ）られました。\nそれに、学校（がっこう）の テストの 週（しゅう）は 前（まえ）もって お願（ねが）いすると 店長（てんちょう）が シフトを 減（へ）らして 休（やす）ませて くれる ので、学業（がくぎょう）と 両立（りょうりつ）できて 本当（ほんとう）に よかったです。これからも 卒業（そつぎょう）する まで 続（つづ）けたい です。',
          bodyVi:
            'Tôi làm thêm ở quán cà phê gần ga từ nửa năm trước. Sau khi tan học lúc 3h chiều, tôi làm từ 5h chiều đến 10h tối mỗi tuần 3 buổi. Tuần đầu tiên hồi hộp quá nên toàn mắc lỗi làm đổ cà phê hay vỡ đĩa. Thế nhưng chị Tanaka khóa trên đã động viên dịu dàng: "Lúc đầu ai chẳng nhầm, đừng ngại". Vừa làm việc tôi vừa học thêm được kính ngữ chuẩn và cách nhận gọi món với khách. Hơn nữa vào tuần thi ở trường, nếu xin trước thì anh quản lý sẽ giảm ca cho nghỉ nên tôi cân bằng được việc học rất tốt. Tôi muốn tiếp tục làm ở đây đến khi tốt nghiệp.',
        },
      }),
      jlptQ('wb-cd06', 35, 'jlpt-read-mid', 'Khu B · 読解 問題5 内容理解（中文）', '筆者（ひっしゃ）は 今（いま）、週（しゅう）に 合計（ごうけい） 何時間（なんじかん） ぐらい アルバイトを して いますか。', ['約（やく） 5時間（ごじかん）', '約（やく） 15時間（じゅうごじかん）', '約（やく） 28時間（にじゅうはちじかん）', '約（やく） 40時間（よんじゅうじかん）'], 1, 'Đoạn 1 viết mỗi ca 17:00–22:00 (5 tiếng) × 3 buổi/tuần = 15 tiếng/tuần.'),
      jlptQ('wb-cd06', 36, 'jlpt-read-info', 'Khu B · 読解 問題6 情報検索', 'Bạn là du học sinh chỉ rảnh buổi tối (từ 17:00–22:00) các ngày trong tuần, muốn mức lương giờ từ 1,250 yên trở lên, có hỗ trợ tiền đi lại và KHÔNG yêu cầu trình độ N2. Chọn việc nào?', ['Việc A · Siêu thị (Ca sáng)', 'Việc B · Quán Cà phê (17:00–22:00 · 1,250đ · Có tiền tàu · Yêu cầu N4 trở lên)', 'Việc C · Kho hàng (Đêm khuya · Không tiền tàu)', 'Việc E · Lễ tân khách sạn (17:00–22:00 · 1,350đ · Yêu cầu N2 trở lên)'], 1, 'Việc B đáp ứng đủ giờ 17–22, lương 1,250đ, có tiền tàu và chỉ cần N4 trở lên (trong khi Việc E đòi N2).', {
        passage: {
          title: 'Bảng tin Tuyển dụng Làm thêm (アルバイト募集)',
          bodyJp: '求人（きゅうじん）リスト · 条件（じょうけん）の ご案内（あんない）',
          bodyVi: 'Danh sách công việc làm thêm đang tuyển.',
          tableRows: [
            ['A · Siêu thị thu ngân', '08:00–13:00 · Lương 1,200đ · Có 交通費 · N4 trở lên'],
            ['B · Quán Cà phê (駅チカ)', '17:00–22:00 · Lương 1,250đ · Có 交通費 · N4 trở lên'],
            ['C · Phân loại kho hàng', '22:00–05:00 · Lương 1,450đ · Không 交通費 · Không yêu cầu tiếng'],
            ['D · Nhà hàng gia đình', '17:00–22:00 · Lương 1,150đ · Có 交通費 · N5 trở lên'],
            ['E · Lễ tân khách sạn', '17:00–22:00 · Lương 1,350đ · Có 交通費 · Yêu cầu JLPT N2+'],
            ['※ Chính sách chung', 'Trả lương qua ngân hàng vào ngày 15 hàng tháng; hỗ trợ bữa ăn miễn phí ở B và D.'],
          ],
        },
      }),
      jlptQ('wb-cd06', 37, 'jlpt-listen-task', 'Khu B · 聴解 問題1 課題理解', '店（みせ）に 来（き）たら まず 何（なに）を しますか。', ['レジの 前（まえ）で 客（きゃく）を 待（ま）ちます', '更衣室（こういしつ）で 制服（せいふく）に 着替（きが）えて 手（て）を 洗（あら）います', 'お皿（さら）を 片（かた）づけます', '電話（でんわ）に 出（で）ます'], 1, 'Thay đồng phục tạp dề trong phòng thay đồ và rửa sạch tay.', { trackCode: 'WB-CD06-L03' }),
      jlptQ('wb-cd06', 38, 'jlpt-listen-task', 'Khu B · 聴解 問題1 課題理解', 'シフトを 変（か）えたい とき、どう しますか。', ['前日（ぜんじつ） 自分（じぶん）で 友達（ともだち）に 頼（たの）みます', '2週間（にしゅうかん） 前（まえ）までに 店長（てんちょう）に 相談（そうだん）します', '連絡（れんらく）せずに 休（やす）みます', 'メモを 置（お）いて おきます'], 1, 'Không tự tìm người thay, báo quản lý trước 2 tuần.', { trackCode: 'WB-CD06-L03' }),
      jlptQ('wb-cd06', 39, 'jlpt-listen-point', 'Khu B · 聴解 問題2 ポイント理解', 'ケンさんは どうして 採用（さいよう）されましたか。', ['日本（にほん）で 働（はたら）いた 経験（けいけん）が あった から', '元気（げんき）な あいさつと 笑顔（えがお）が よかった から', '時給（じきゅう）を 下（さ）げた から', 'パソコンが 上手（じょうず）だった から'], 1, 'Quản lý đánh giá cao lời chào năng nổ và nụ cười.', { trackCode: 'WB-CD06-L04' }),
      jlptQ('wb-cd06', 40, 'jlpt-listen-point', 'Khu B · 聴解 問題2 ポイント理解', '留学生（りゅうがくせい）は 1週間（いっしゅうかん）に 何時間（なんじかん）まで 働（はたら）けますか。', ['15時間（じかん）', '20時間（じかん）', '28時間（じかん）', '40時間（じかん）'], 2, 'Quy định tối đa 28 giờ/tuần.', { trackCode: 'WB-CD06-L04' }),
      jlptQ('wb-cd06', 41, 'jlpt-listen-summary', 'Khu B · 聴解 問題3 概要理解', 'Nghe hướng dẫn xử lý sự cố tại quán và chọn đáp án đúng.', ['一人（ひとり）で 片（かた）づけずに 謝（あやま）って 先輩（せんぱい）・店長（てんちょう）を 呼（よ）ぶ', '黙（だま）って ゴミ箱（ばこ）へ 捨（す）てる', 'すぐ 家（いえ）へ 帰（かえ）る', 'お客（きゃく）さまに 怒（おこ）る'], 0, 'Xin lỗi và báo ngay đàn anh/quản lý.', { trackCode: 'WB-CD06-L05', hidePromptOnPdf: true }),
      jlptQ('wb-cd06', 42, 'jlpt-listen-summary', 'Khu B · 聴解 問題3 概要理解', 'Nghe quy định nghỉ giải lao & đào tạo và chọn ý đúng.', ['休憩（きゅうけい）は まったく ない', '4時間（よじかん）以上（いじょう）で 30分（さんじゅっぷん） 休（やす）め、研修（けんしゅう）中（ちゅう）は 何回（なんかい）でも 質問（しつもん）できる', '質問（しつもん）しては いけない', '研修（けんしゅう）は 1年（いちねん）間（かん）です'], 1, 'Làm >= 4h được nghỉ 30p và tháng đầu đào tạo được hỏi thoải mái.', { trackCode: 'WB-CD06-L05', hidePromptOnPdf: true }),
      jlptQ('wb-cd06', 43, 'jlpt-listen-utterance', 'Khu B · 聴解 問題4 発話表現', 'Tình huống: Hết ca làm, bạn chào mọi người ở lại quán để ra về trước. [➔ Bạn]', ['1: お先に失礼します。お疲れ様でした。', '2: ごちそうさまでした。', '3: ただいま帰りました。'], 0, 'Câu chào cửa miệng bắt buộc tại công sở/chỗ làm thêm Nhật: お先に失礼します.', { trackCode: 'WB-CD06-L06', hideOptionsOnPdf: true, subPrompt: 'Kết thúc ca làm · ➔ Bạn chào đồng nghiệp để về trước' }),
      jlptQ('wb-cd06', 44, 'jlpt-listen-utterance', 'Khu B · 聴解 問題4 発話表現', 'Tình huống: Trùng lịch thi, bạn nhờ senpai đổi giúp ca thứ Năm sang thứ Sáu. [➔ Bạn]', ['1: 先輩、すみません、金曜日のシフトと交代していただけませんか。', '2: 金曜日に休ませてあげます。', '3: シフトを忘れました。'], 0, 'Nhờ đổi ca: 交代していただけませんか.', { trackCode: 'WB-CD06-L06', hideOptionsOnPdf: true, subPrompt: 'Tại chỗ làm · ➔ Bạn nhờ senpai đổi ca' }),
      jlptQ('wb-cd06', 45, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', 'ミンさん、土曜日もシフトに入れますか。', ['1. はい、土曜日も働けます。', '2. いいえ、バイトをしたことがあります。', '3. はい、交通費です。'], 0, 'Trả lời khả năng vào ca làm.', { trackCode: 'WB-CD06-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
      jlptQ('wb-cd06', 46, 'jlpt-listen-response', 'Khu B · 聴解 問題5 即時応答', 'そのメモ、そのまま机の上に置いていいですか。', ['1. はい、置いたままにしておいてください。', '2. はい、捨てながら食べます。', '3. いいえ、残業ばかりです。'], 0, 'Để nguyên trạng thái sẵn có: 置いたままにしておいてください.', { trackCode: 'WB-CD06-L07', hidePromptOnPdf: true, hideOptionsOnPdf: true }),
    ],
  },
]
