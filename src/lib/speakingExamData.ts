// Generated 20 JPD133 Speaking Mock Exams Data
// Strictly aligned with Lessons 8 to 11 of Dekiru Nihongo & official speaking format

export interface SampleAnswer {
  level: 'basic' | 'expanded' | 'alt'
  label: string
  jp: string
  vi: string
}

export interface ExamQuestion {
  id: string
  qJp: string
  qVi: string
  targetGrammar: string
  answers: SampleAnswer[]
}

export interface ComicPanel {
  stepNumber: number
  characterLabels: string[]
  actionDescJp: string
  actionDescVi: string
  sceneType: string
  location: string
  iconName: string
  detailHint: string
}

export interface PictureSection {
  characterName: string
  scenarioTitle: string
  timelineHint: string
  panels: [ComicPanel, ComicPanel, ComicPanel]
  question: ExamQuestion
}

export interface VocabularyNote {
  word: string
  reading?: string
  meaning: string
}

export interface SpeakingExam {
  id: string
  level?: 'N5' | 'N4'
  title: string
  shortTitle: string
  focusGrammar: string
  badge: string
  katakanaWords: string[]
  reading: {
    title: string
    passageJp: string
    passageVi: string
    underlines: string[]
    vocabNotes: VocabularyNote[]
    questions: [ExamQuestion, ExamQuestion]
  }
  qa: {
    picture: PictureSection
    freeQuestions: [ExamQuestion, ExamQuestion]
  }
}

export const SPEAKING_EXAMS: SpeakingExam[] = [
  {
    "id": "p01",
    "title": "Đề 01 (P01) · Một ngày của anh Yamada",
    "shortTitle": "山田さんの一日",
    "focusGrammar": "Bài 11 · Thể て, ～てから, ～たり～たり, ～ています",
    "badge": "Đề P01 · Bài 11",
    "katakanaWords": [
      "ジョギング",
      "シャワー",
      "フランス語（ご）",
      "メール"
    ],
    "reading": {
      "title": "「山田（やまだ）さんの一日（いちにち）」",
      "passageJp": "山田（やまだ）さんは毎朝（まいあさ）6時（じ）に起（お）きて、牛乳（ぎゅうにゅう）を飲（の）んでからジョギングをします。その後（ご）、シャワーを浴（あ）びて会社（かいしゃ）へ行（い）きます。会社（かいしゃ）でメールを書（か）いたり、会議（かいぎ）をしたりします。昼（ひる）ごはんは食堂（しょくどう）で食（た）べます。夜（よる）は家（いえ）でテレビを見（み）たり、本（ほん）を読（よ）んだりします。最近（さいきん）、フランス語（ご）を勉強（べんきょう）していて、毎晩（まいばん）30分（ぷん）くらい勉強（べんきょう）しています。",
      "passageVi": "Anh Yamada mỗi sáng thức dậy lúc 6 giờ, sau khi uống sữa thì đi chạy bộ. Sau đó, anh ấy tắm vòi sen rồi đi đến công ty. Ở công ty, anh ấy viết email, họp hành... Bữa trưa anh ấy ăn ở nhà ăn. Buổi tối ở nhà, anh ấy xem tivi, đọc sách... Gần đây anh ấy đang học tiếng Pháp, mỗi tối học khoảng 30 phút.",
      "underlines": [
        "起（お）きて、",
        "飲（の）んでから",
        "書（か）いたり、",
        "見（み）たり、",
        "読（よ）んだりします。",
        "毎晩（まいばん）30分（ぷん）くらい勉強（べんきょう）しています。"
      ],
      "vocabNotes": [
        {
          "word": "その後（ご）",
          "reading": "そのご",
          "meaning": "Sau đó"
        },
        {
          "word": "最近（さいきん）",
          "reading": "さいきん",
          "meaning": "Gần đây"
        }
      ],
      "questions": [
        {
          "id": "p01-rq1",
          "qJp": "山田（やまだ）さんは毎朝（まいあさ）何時（なんじ）に起（お）きますか。",
          "qVi": "Anh Yamada thức dậy lúc mấy giờ mỗi sáng?",
          "targetGrammar": "Bài 03 · Thời gian + に + Động từ",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "6時（じ）に起（お）きます。",
              "vi": "Anh ấy thức dậy lúc 6 giờ."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "毎朝（まいあさ）6時（じ）に起（お）きて、牛乳（ぎゅうにゅう）を飲（の）んでからジョギングをします。",
              "vi": "Mỗi sáng anh ấy thức dậy lúc 6 giờ, sau khi uống sữa thì đi chạy bộ."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "毎朝（まいあさ）6時（じ）です。",
              "vi": "Mỗi sáng là 6 giờ."
            }
          ]
        },
        {
          "id": "p01-rq2",
          "qJp": "山田（やまだ）さんは夜（よる）、どんなことをしますか。",
          "qVi": "Anh Yamada vào buổi tối làm những việc gì?",
          "targetGrammar": "Bài 11 · ～たり～たりします & ～ています",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "テレビを見（み）たり、本（ほん）を読（よ）んだりします。",
              "vi": "Anh ấy xem tivi, đọc sách..."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "家（いえ）でテレビを見（み）たり、本（ほん）を読（よ）んだりします。そして毎晩（まいばん）フランス語（ご）を30分（ぷん）くらい勉強（べんきょう）しています。",
              "vi": "Anh ấy ở nhà xem tivi, đọc sách... Và mỗi tối học tiếng Pháp khoảng 30 phút."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "テレビを見（み）たり、フランス語（ご）を勉強（べんきょう）したりします。",
              "vi": "Anh ấy xem tivi, học tiếng Pháp..."
            }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "田中（たなか）さん",
        "scenarioTitle": "田中さんの休日の行動 (Đề demo P0)",
        "timelineHint": "昨日（きのう）",
        "panels": [
          {
            "stepNumber": 1,
            "characterLabels": [
              "たなか",
              "さとう",
              "うえの"
            ],
            "actionDescJp": "佐藤（さとう）さんと上野（うえの）さんに会（あ）いました。",
            "actionDescVi": "Gặp bạn Sato và bạn Ueno.",
            "sceneType": "meet",
            "location": "駅の前（えきのまえ）",
            "iconName": "Users",
            "detailHint": "Gặp gỡ bạn bè"
          },
          {
            "stepNumber": 2,
            "characterLabels": [
              "たなか",
              "うえの"
            ],
            "actionDescJp": "美術館（びじゅつかん）で絵（え）を見（み）ました。",
            "actionDescVi": "Xem tranh ở bảo tàng mỹ thuật.",
            "sceneType": "museum",
            "location": "美術館（びじゅつかん）",
            "iconName": "Palette",
            "detailHint": "Ngắm tranh triển lãm"
          },
          {
            "stepNumber": 3,
            "characterLabels": [
              "たなか",
              "うえの"
            ],
            "actionDescJp": "レストランで一緒（いっしょ）にご飯（はん）を食（た）べました。",
            "actionDescVi": "Cùng nhau ăn cơm ở nhà hàng.",
            "sceneType": "eat",
            "location": "レストラン",
            "iconName": "Utensils",
            "detailHint": "Ăn uống trò chuyện"
          }
        ],
        "question": {
          "id": "p01-q1",
          "qJp": "田中（たなか）さんは昨日（きのう）何（なに）をしましたか。",
          "qVi": "Hôm qua anh Tanaka đã làm những gì?",
          "targetGrammar": "Bài 11: Nối câu quá khứ V-て hoặc ～たり～たり",
          "answers": [
            {
              "level": "basic",
              "label": "Cách 1: Nối chuỗi hành động thể て (Chuẩn đề)",
              "jp": "友達（ともだち）に会（あ）って、美術館（びじゅつかん）で絵（え）を見（み）て、レストランでご飯（はん）を食（た）べました。",
              "vi": "Đã gặp bạn bè, xem tranh ở viện bảo tàng, rồi ăn cơm ở nhà hàng."
            },
            {
              "level": "expanded",
              "label": "Cách 2: Dùng mẫu ～たり～たりしました (Điểm 9-10)",
              "jp": "美術館（びじゅつかん）で絵（え）を見（み）たり、友達（ともだち）とレストランで食事（しょくじ）をしたりしました。",
              "vi": "Đã đi xem tranh ở bảo tàng mỹ thuật, rồi đi dùng bữa ở nhà hàng cùng bạn bè."
            },
            {
              "level": "alt",
              "label": "Cách 3: Chia nhỏ câu với liên từ それから",
              "jp": "まず友達（ともだち）に会（あ）いました。それから絵（え）を見（み）て、一緒（いっしょ）にご飯（はん）を食（た）べました。とても楽（たの）しかったです。",
              "vi": "Đầu tiên anh ấy gặp bạn. Sau đó xem tranh rồi cùng ăn cơm. Rất là vui."
            }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "p01-fq1",
          "qJp": "去年（きょねん）の誕生日（たんじょうび）に友達（ともだち）に何（なに）をもらいましたか。",
          "qVi": "Vào sinh nhật năm ngoái, bạn đã nhận được món quà gì từ bạn bè?",
          "targetGrammar": "Bài 08 · [Người] に [Vật] をもらいました",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "時計（とけい）をもらいました。",
              "vi": "Tôi đã nhận được chiếc đồng hồ."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "去年（きょねん）の誕生日（たんじょうび）に、親（した）しい友達（ともだち）にきれいな青（あお）い時計（とけい）をもらいました。",
              "vi": "Vào sinh nhật năm ngoái, tôi đã nhận được một chiếc đồng hồ màu xanh dương rất đẹp từ người bạn thân."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "本（ほん）とTシャツをもらいました。",
              "vi": "Tôi đã nhận được sách và áo thun."
            }
          ]
        },
        {
          "id": "p01-fq2",
          "qJp": "疲（つか）れたとき、どうしますか。",
          "qVi": "Khi mệt mỏi, bạn thường làm gì?",
          "targetGrammar": "Bài 11 · ～とき、どうしますか",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "お風呂（ふろ）に入（はい）って、早（はや）く寝（ね）ます。",
              "vi": "Tôi ngâm bồn tắm rồi đi ngủ sớm."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "疲（つか）れたとき、温（あたた）かいお風呂（ふろ）に入（はい）ってから、ゆっくり寝（ね）ています。",
              "vi": "Khi mệt mỏi, sau khi ngâm mình trong bồn nước ấm thì tôi ngủ một giấc thật ngon."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "好（す）きな音楽（おんがく）を聞（き）いて休（やす）みます。",
              "vi": "Tôi nghe bản nhạc yêu thích rồi nghỉ ngơi."
            }
          ]
        }
      ]
    }
  },
  {
    "id": "p02",
    "title": "Đề 02 (P02) · Ngày chủ nhật của chị Kimura",
    "shortTitle": "木村さんの日曜日",
    "focusGrammar": "Bài 11 · ～たり～たりします, ～てから, ～ています",
    "badge": "Đề P02 · Bài 11",
    "katakanaWords": [
      "スーパー",
      "サンドイッチ",
      "エアコン",
      "DVD"
    ],
    "reading": {
      "title": "「木村（きむら）さんの日曜日（にちようび）」",
      "passageJp": "木村（きむら）さんは日曜日（にちようび）の朝（あさ）、部屋（へや）の掃除（そうじ）をしてから、スーパーへ行（い）きます。スーパーで野菜（やさい）や果物（くだもの）を買（か）ったり、サンドイッチを買（か）ったりします。午後（ごご）は暑（あつ）いですから、部屋（へや）でエアコンをつけて、DVDを見（み）ます。夕方（ゆうがた）は近（ちか）くの公園（こうえん）を散歩（さんぽ）したり、写真（しゃしん）を撮（と）ったりします。日曜日（にちようび）はいつも自分（じぶん）の好（す）きなことをして、ゆっくり過（す）ごしています。",
      "passageVi": "Chị Kimura vào sáng Chủ nhật, sau khi dọn dẹp phòng thì đi siêu thị. Ở siêu thị, chị mua rau củ quả, mua bánh sandwich... Buổi chiều vì trời nóng nên chị bật điều hòa trong phòng rồi xem DVD. Chiều tối, chị đi dạo ở công viên gần nhà, chụp ảnh... Ngày Chủ nhật chị luôn làm những việc mình thích và trải qua một cách thong thả.",
      "underlines": [
        "掃除（そうじ）をしてから、",
        "買（か）ったり、",
        "買（か）ったりします。",
        "散歩（さんぽ）したり、",
        "写真（しゃしん）を撮（と）ったりします。",
        "過（す）ごしています。"
      ],
      "vocabNotes": [
        {
          "word": "ゆっくり",
          "meaning": "Thong thả, từ từ"
        },
        {
          "word": "自分（じぶん）",
          "reading": "じぶん",
          "meaning": "Bản thân mình"
        }
      ],
      "questions": [
        {
          "id": "p02-rq1",
          "qJp": "木村（きむら）さんは朝（あさ）、何（なに）をしてからスーパーへ行（い）きますか。",
          "qVi": "Chị Kimura vào buổi sáng làm gì trước khi đi siêu thị?",
          "targetGrammar": "Bài 07 & 11 · ～てから",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "部屋（へや）の掃除（そうじ）をしてから行（い）きます。",
              "vi": "Chị ấy dọn dẹp phòng xong rồi đi."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "日曜日（にちようび）の朝（あさ）、部屋（へや）の掃除（そうじ）をしてからスーパーへ行（い）きます。",
              "vi": "Vào sáng Chủ nhật, sau khi dọn dẹp phòng thì chị ấy đi siêu thị."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "アパートの部屋（へや）を掃除（そうじ）します。",
              "vi": "Chị ấy dọn dẹp phòng căn hộ."
            }
          ]
        },
        {
          "id": "p02-rq2",
          "qJp": "木村（きむら）さんは夕方（ゆうがた）、どんなことをしますか。",
          "qVi": "Chị Kimura vào buổi chiều tối làm những việc gì?",
          "targetGrammar": "Bài 11 · ～たり～たりします",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "公園（こうえん）を散歩（さんぽ）したり、写真（しゃしん）を撮（と）ったりします。",
              "vi": "Chị ấy đi dạo công viên, chụp ảnh..."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "近（ちか）くの公園（こうえん）を散歩（さんぽ）したり、写真（しゃしん）を撮（と）ったりして、ゆっくり過（す）ごしています。",
              "vi": "Chị ấy đi dạo công viên gần nhà, chụp ảnh... và trải qua một cách thong thả."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "公園（こうえん）へ行（い）って、写真（しゃしん）を撮（と）ります。",
              "vi": "Chị ấy đến công viên và chụp ảnh."
            }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "鈴木（すずき）さん",
        "scenarioTitle": "鈴木さんの日曜日",
        "timelineHint": "先週（せんしゅう）の日曜日（にちようび）",
        "panels": [
          {
            "stepNumber": 1,
            "characterLabels": [
              "すずき"
            ],
            "actionDescJp": "朝（あさ）7時（じ）に起（お）きて、顔（かお）を洗（あら）いました。",
            "actionDescVi": "Thức dậy lúc 7 giờ sáng và rửa mặt.",
            "sceneType": "clean",
            "location": "部屋（へや）",
            "iconName": "Sun",
            "detailHint": "Thức dậy buổi sáng"
          },
          {
            "stepNumber": 2,
            "characterLabels": [
              "すずき"
            ],
            "actionDescJp": "スーパーで卵（たまご）と果物（くだもの）を買（か）いました。",
            "actionDescVi": "Mua trứng và trái cây ở siêu thị.",
            "sceneType": "shop",
            "location": "スーパー",
            "iconName": "ShoppingBag",
            "detailHint": "Mua sắm đồ ăn"
          },
          {
            "stepNumber": 3,
            "characterLabels": [
              "すずき"
            ],
            "actionDescJp": "台所（だいどころ）でおいしいケーキを作（つく）りました。",
            "actionDescVi": "Làm món bánh kem thơm ngon trong bếp.",
            "sceneType": "cook",
            "location": "台所（だいどころ）",
            "iconName": "Cake",
            "detailHint": "Làm bánh ngọt"
          }
        ],
        "question": {
          "id": "p02-q1",
          "qJp": "鈴木（すずき）さんは先週（せんしゅう）の日曜日（にちようび）に何（なに）をしましたか。",
          "qVi": "Chị Suzuki đã làm gì vào Chủ Nhật tuần trước?",
          "targetGrammar": "Bài 11: Nối hành động thể て hoặc たり...たり",
          "answers": [
            {
              "level": "basic",
              "label": "Cách 1: Thể て nối tiếp",
              "jp": "7時（じ）に起（お）きて、スーパーで買（か）い物（もの）をして、ケーキを作（つく）りました。",
              "vi": "Thức dậy lúc 7 giờ, đi siêu thị mua sắm, rồi làm bánh kem."
            },
            {
              "level": "expanded",
              "label": "Cách 2: Dùng ～たり～たり",
              "jp": "スーパーで買（か）い物（もの）をしたり、家（いえ）でケーキを作（つく）ったりしました。",
              "vi": "Chị ấy đã đi mua sắm ở siêu thị, làm bánh kem ở nhà..."
            },
            {
              "level": "alt",
              "label": "Cách 3: Chi tiết điểm 10",
              "jp": "朝（あさ）起（お）きてからスーパーへ行（い）きました。そして、家（いえ）でケーキを作（つく）って食（た）べました。",
              "vi": "Sau khi thức dậy buổi sáng, chị đi siêu thị. Sau đó làm bánh kem ở nhà rồi thưởng thức."
            }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "p02-fq1",
          "qJp": "あなたの趣味（しゅみ）は何（なん）ですか。",
          "qVi": "Sở thích của bạn là gì?",
          "targetGrammar": "Bài 09 · 趣味は V-ることです",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "音楽（おんがく）を聞（き）くことです。",
              "vi": "Là nghe nhạc."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "私（わたし）の趣味（しゅみ）は音楽（おんがく）を聞（き）くことです。休（やす）みの日に部屋（へや）でよく聞（き）きます。",
              "vi": "Sở thích của tôi là nghe nhạc. Vào ngày nghỉ tôi thường hay nghe ở trong phòng."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "サッカーをすることです。",
              "vi": "Là chơi đá bóng."
            }
          ]
        },
        {
          "id": "p02-fq2",
          "qJp": "暇（ひま）なとき、たいてい何（なに）をしますか。",
          "qVi": "Khi rảnh rỗi, bạn thường làm gì?",
          "targetGrammar": "Bài 11 · ～とき、～たり～たりします",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "テレビを見（み）たり、本（ほん）を読（よ）んだりします。",
              "vi": "Tôi xem tivi, đọc sách..."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "暇（ひま）なとき、家（いえ）で映画（えいが）を見（み）たり、友達（ともだち）と電話（でんわ）で話（はな）したりします。",
              "vi": "Khi rảnh rỗi, tôi xem phim ở nhà, nói chuyện điện thoại với bạn bè..."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "近（ちか）くの公園（こうえん）を散歩（さんぽ）します。",
              "vi": "Tôi đi dạo ở công viên gần nhà."
            }
          ]
        }
      ]
    }
  },
  {
    "id": "p03",
    "title": "Đề 03 (P03) · Chuyến du lịch Kyoto của bạn Nam",
    "shortTitle": "ナムさんの京都旅行",
    "focusGrammar": "Bài 10 · ～ないでください, ～てから, あげました",
    "badge": "Đề P03 · Bài 10",
    "katakanaWords": [
      "ホテル",
      "タクシー",
      "カメラ",
      "おみやげ"
    ],
    "reading": {
      "title": "「ナムさんの京都（きょうと）旅行（りょこう）」",
      "passageJp": "ナムさんは先週（せんしゅう）、新幹線（しんかんせん）に乗（の）って京都（きょうと）へ旅行（りょこう）に行（い）きました。京都駅（きょうとえき）に着（つ）いてから、まずタクシーでホテルへ行（い）って荷物（にもつ）を置（お）きました。それから有名（ゆうめい）なお寺（てら）へ行（い）って、新（あたら）しいカメラで写真（しゃしん）をたくさん撮（と）りました。お寺（てら）の人（ひと）は「中（なか）で走（はし）らないでください」と言（い）いました。夕方（ゆうがた）おみやげ屋（や）でおいしいお菓子（かし）を買（か）って、友達（ともだち）にあげました。",
      "passageVi": "Bạn Nam tuần trước đã đi tàu Shinkansen đến Kyoto du lịch. Sau khi đến ga Kyoto, trước tiên bạn đi taxi đến khách sạn để gửi hành lý lại. Sau đó bạn đến một ngôi chùa nổi tiếng và chụp rất nhiều ảnh bằng chiếc máy ảnh mới. Người ở chùa nói 'Xin đừng chạy ở bên trong'. Buổi chiều tối ở tiệm quà lưu niệm, bạn mua bánh kẹo ngon để tặng bạn bè.",
      "underlines": [
        "着（つ）いてから、",
        "行（い）って",
        "置（お）きました。",
        "走（はし）らないでください",
        "買（か）って、",
        "友達（ともだち）にあげました。"
      ],
      "vocabNotes": [
        {
          "word": "有名（ゆうめい）な",
          "reading": "ゆうめいな",
          "meaning": "Nổi tiếng"
        },
        {
          "word": "おみやげ屋（や）",
          "reading": "おみやげや",
          "meaning": "Tiệm bán quà lưu niệm"
        }
      ],
      "questions": [
        {
          "id": "p03-rq1",
          "qJp": "ナムさんは京都駅（きょうとえき）に着（つ）いてから、まず何（なに）をしましたか。",
          "qVi": "Bạn Nam sau khi đến ga Kyoto thì trước tiên làm gì?",
          "targetGrammar": "Bài 07 & 10 · ～てから, ～て～",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "タクシーでホテルへ行（い）って荷物（にもつ）を置（お）きました。",
              "vi": "Bạn ấy đi taxi đến khách sạn và để hành lý lại."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "まずタクシーでホテルへ行（い）って荷物（にもつ）を置（お）いてから、お寺（てら）へ行（い）きました。",
              "vi": "Trước tiên bạn ấy đi taxi đến khách sạn để hành lý lại, sau đó đi chùa."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "ホテルへ荷物（にもつ）を置（お）きに行（い）きました。",
              "vi": "Bạn ấy đi đến khách sạn để đặt hành lý."
            }
          ]
        },
        {
          "id": "p03-rq2",
          "qJp": "お寺（てら）の人（ひと）は何（なん）と言（い）いましたか。",
          "qVi": "Người ở chùa đã nói gì?",
          "targetGrammar": "Bài 10 · ～ないでくださいと言いました",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "「中（なか）で走（はし）らないでください」と言（い）いました。",
              "vi": "Họ nói: 'Xin đừng chạy ở bên trong'."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "お寺（てら）の人（ひと）は「中（なか）で走（はし）らないでください」とナムさんに言（い）いました。",
              "vi": "Người ở chùa đã nói với bạn Nam rằng 'Xin đừng chạy ở bên trong'."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "中（なか）で走（はし）らないでくださいと注意（ちゅうい）しました。",
              "vi": "Họ nhắc nhở rằng xin đừng chạy ở bên trong."
            }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "山田（やまだ）さん",
        "scenarioTitle": "山田さんのボランティアの一日",
        "timelineHint": "先週（せんしゅう）の土曜日（どようび）",
        "panels": [
          {
            "stepNumber": 1,
            "characterLabels": [
              "やまだ",
              "ボランティアの人"
            ],
            "actionDescJp": "公園（こうえん）の前（まえ）に集合（しゅうごう）しました。",
            "actionDescVi": "Tập hợp trước công viên.",
            "sceneType": "meet",
            "location": "公園の入り口",
            "iconName": "MapPin",
            "detailHint": "Tập trung điểm danh"
          },
          {
            "stepNumber": 2,
            "characterLabels": [
              "やまだ"
            ],
            "actionDescJp": "みんなと一緒（いっしょ）にごみを拾（ひろ）いました。",
            "actionDescVi": "Cùng mọi người nhặt rác.",
            "sceneType": "clean",
            "location": "公園の中",
            "iconName": "Trash2",
            "detailHint": "Nhặt rác bỏ túi"
          },
          {
            "stepNumber": 3,
            "characterLabels": [
              "やまだ",
              "ボランティアの人"
            ],
            "actionDescJp": "みんなで記念（きねん）写真（しゃしん）を撮（と）りました。",
            "actionDescVi": "Mọi người cùng chụp ảnh kỷ niệm.",
            "sceneType": "camera",
            "location": "花壇の前",
            "iconName": "Camera",
            "detailHint": "Chụp hình kỷ niệm"
          }
        ],
        "question": {
          "id": "p03-q1",
          "qJp": "山田（やまだ）さんは先週（せんしゅう）の土曜日（どようび）に何（なに）をしましたか。",
          "qVi": "Anh Yamada đã làm gì vào thứ Bảy tuần trước?",
          "targetGrammar": "Bài 11: Nối câu quá khứ V-て",
          "answers": [
            {
              "level": "basic",
              "label": "Cách 1: Thể て nối câu",
              "jp": "公園（こうえん）に集合（しゅうごう）して、ごみを拾（ひろ）って、写真（しゃしん）を撮（と）りました。",
              "vi": "Đã tập hợp ở công viên, nhặt rác, rồi chụp ảnh kỷ niệm."
            },
            {
              "level": "expanded",
              "label": "Cách 2: Thể たり...たり kèm cảm nhận",
              "jp": "公園（こうえん）でごみを拾（ひろ）ったり、みんなと写真（しゃしん）を撮（と）ったりしました。とてもいい経験（けいけん）でした。",
              "vi": "Đã nhặt rác ở công viên, chụp ảnh cùng mọi người... Đó là một trải nghiệm rất tuyệt."
            },
            {
              "level": "alt",
              "label": "Cách 3: Rõ ràng trình tự",
              "jp": "まずボランティアの人（ひと）と会（あ）いました。それから町（まち）をきれいにして、写真（しゃしん）を撮（と）りました。",
              "vi": "Trước tiên gặp các tình nguyện viên. Sau đó dọn sạch thị trấn rồi chụp ảnh."
            }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "p03-fq1",
          "qJp": "あなたの家族（かぞく）は何人（なんにん）ですか。誰（だれ）がいますか。",
          "qVi": "Gia đình bạn có mấy người? Gồm những ai?",
          "targetGrammar": "Bài 08 · Gia đình & Số lượng người (〜人)",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "4人（にん）です。父（ちち）と母（はは）と兄（あに）と私（わたし）です。",
              "vi": "Có 4 người. Bố, mẹ, anh trai và tôi."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "家族（かぞく）は4人（にん）です。両親（りょうしん）と兄（あに）が1人（ひとり）いて、ハノイに住（す）んでいます。",
              "vi": "Gia đình tôi có 4 người. Có bố mẹ và 1 anh trai, hiện đang sống ở Hà Nội."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "3人（にん）です。両親（りょうしん）と私（わたし）です。",
              "vi": "Có 3 người. Bố mẹ và tôi."
            }
          ]
        },
        {
          "id": "p03-fq2",
          "qJp": "教室（きょうしつ）の中（なか）で、何（なに）をしてはいけませんか。（何（なに）をしないでくださいと言（い）われますか）",
          "qVi": "Trong lớp học, không được làm việc gì? (Được nhắc nhở xin đừng làm gì?)",
          "targetGrammar": "Bài 10 · ～ないでください",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "ごはんを食（た）べないでくださいと言（い）われます。",
              "vi": "Được nhắc là xin đừng ăn cơm trong lớp."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "授業中（じゅぎょうちゅう）に携帯電話（けいたいでんわ）を使（つか）わないでくださいと言（い）われます。",
              "vi": "Được nhắc nhở là trong giờ học xin đừng dùng điện thoại di động."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "大（おお）きい声（こえ）で話（はな）さないでください。",
              "vi": "Xin đừng nói chuyện lớn tiếng."
            }
          ]
        }
      ]
    }
  },
  {
    "id": "p04",
    "title": "Đề 04 (P04) · Cuộc sống học tập của bạn Smith",
    "shortTitle": "スミスさんの学生生活",
    "focusGrammar": "Bài 09 · ～ことができます, 前は～が今は～, ～とき",
    "badge": "Đề P04 · Bài 09",
    "katakanaWords": [
      "アパート",
      "ノート",
      "クラスメイト",
      "パン"
    ],
    "reading": {
      "title": "「スミスさんの学生（がくせい）生活（せいかつ）」",
      "passageJp": "スミスさんはアメリカから来（き）て、今（いま）東京（とうきょう）のアパートに住（す）んでいます。毎朝（まいあさ）8時（じ）に大（おお）きいパンを食（た）べてから、歩（ある）いて大学（だいがく）へ行（い）きます。大学（だいがく）で日本語（にほんご）を話（はな）したり、クラスメイトとノートを見（み）たりします。漢字（かんじ）が難（むずか）しいとき、いつも先生（せんせい）に聞（き）きます。スミスさんは前（まえ）は箸（はし）が使（つか）えませんでしたが、今（いま）は上手に使（つか）うことができます。",
      "passageVi": "Bạn Smith đến từ Mỹ, hiện đang sống trong một căn hộ ở Tokyo. Mỗi sáng sau khi ăn một chiếc bánh mì lớn lúc 8 giờ, bạn đi bộ đến trường đại học. Ở trường, bạn nói tiếng Nhật, cùng bạn cùng lớp xem vở ghi chép... Khi chữ Hán khó, bạn luôn hỏi thầy cô giáo. Trước đây bạn Smith không dùng được đũa, nhưng bây giờ bạn có thể dùng rất giỏi.",
      "underlines": [
        "住（す）んでいます。",
        "食（た）べてから、",
        "話（はな）したり、",
        "見（み）たりします。",
        "難（むずか）しいとき、",
        "使（つか）うことができます。"
      ],
      "vocabNotes": [
        {
          "word": "箸（はし）",
          "reading": "はし",
          "meaning": "Đôi đũa"
        },
        {
          "word": "上手（じょうず）に",
          "reading": "じょうず",
          "meaning": "Giỏi, khéo léo"
        }
      ],
      "questions": [
        {
          "id": "p04-rq1",
          "qJp": "スミスさんは漢字（かんじ）が難（むずか）しいとき、どうしますか。",
          "qVi": "Bạn Smith khi gặp chữ Hán khó thì làm như thế nào?",
          "targetGrammar": "Bài 11 · ～とき",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "いつも先生（せんせい）に聞（き）きます。",
              "vi": "Bạn ấy luôn hỏi thầy cô giáo."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "漢字（かんじ）が難（むずか）しいとき、いつも先生（せんせい）に質問（しつもん）します。",
              "vi": "Khi chữ Hán khó, bạn ấy luôn đặt câu hỏi cho thầy cô giáo."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "先生（せんせい）に聞（き）いたり、クラスメイトに聞（き）いたりします。",
              "vi": "Bạn ấy hỏi thầy cô giáo hoặc hỏi bạn cùng lớp."
            }
          ]
        },
        {
          "id": "p04-rq2",
          "qJp": "スミスさんは前（まえ）と今（いま）で、何（なに）ができるようになりましたか。",
          "qVi": "Bạn Smith trước đây và bây giờ đã có thể làm được điều gì?",
          "targetGrammar": "Bài 09 & 11 · 前は～が今は～, ～ことができます",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "箸（はし）を上手（じょうず）に使（つか）うことができます。",
              "vi": "Bạn ấy có thể dùng đũa rất khéo léo."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "前（まえ）は箸（はし）が使（つか）えませんでしたが、今（いま）は上手（じょうず）に使（つか）うことができます。",
              "vi": "Trước đây không dùng được đũa, nhưng bây giờ có thể dùng rất giỏi."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "箸（はし）でご飯（はん）を食（た）べることができます。",
              "vi": "Bạn ấy có thể ăn cơm bằng đũa."
            }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "スミスさん",
        "scenarioTitle": "スミスさんの大学での一日",
        "timelineHint": "昨日（きのう）",
        "panels": [
          {
            "stepNumber": 1,
            "characterLabels": [
              "スミス"
            ],
            "actionDescJp": "バスに乗（の）って大学（だいがく）へ行（い）きました。",
            "actionDescVi": "Đi xe buýt đến trường đại học.",
            "sceneType": "bus",
            "location": "バス停（てい）",
            "iconName": "Bus",
            "detailHint": "Bắt xe buýt đi học"
          },
          {
            "stepNumber": 2,
            "characterLabels": [
              "スミス",
              "クラスメイト"
            ],
            "actionDescJp": "教室（きょうしつ）でプレゼンテーションをしました。",
            "actionDescVi": "Thuyết trình trước lớp học.",
            "sceneType": "study",
            "location": "教室（きょうしつ）",
            "iconName": "Presentation",
            "detailHint": "Thuyết trình dự án"
          },
          {
            "stepNumber": 3,
            "characterLabels": [
              "スミス",
              "クラスメイト"
            ],
            "actionDescJp": "カフェテリアで一緒（いっしょ）にお昼（ひる）ご飯（はん）を食（た）べました。",
            "actionDescVi": "Cùng nhau ăn trưa tại căng tin trường.",
            "sceneType": "eat",
            "location": "カフェテリア",
            "iconName": "Coffee",
            "detailHint": "Ăn trưa căng tin"
          }
        ],
        "question": {
          "id": "p04-q1",
          "qJp": "スミスさんは昨日（きのう）何（なに）をしましたか。",
          "qVi": "Hôm qua bạn Smith đã làm những gì?",
          "targetGrammar": "Bài 11: Thể て hoặc たり...たり",
          "answers": [
            {
              "level": "basic",
              "label": "Cách 1: Thể て nối tiếp",
              "jp": "バスで大学（だいがく）へ行（い）って、プレゼンテーションをして、カフェテリアでお昼（ひる）ご飯（はん）を食（た）べました。",
              "vi": "Đi xe buýt đến trường, làm bài thuyết trình, rồi ăn cơm trưa ở căng tin."
            },
            {
              "level": "expanded",
              "label": "Cách 2: Thể たり...たり",
              "jp": "大学（だいがく）でプレゼンテーションをしたり、友達（ともだち）とカフェテリアで話（はな）したりしました。",
              "vi": "Đã thuyết trình ở trường đại học, trò chuyện cùng bạn bè ở căng tin..."
            },
            {
              "level": "alt",
              "label": "Cách 3: Chi tiết mở rộng",
              "jp": "朝（あさ）バスで学校（がっこう）へ行（い）きました。授業（じゅぎょう）で上手に発表（はっぴょう）してから、友達（ともだち）と食事（しょくじ）をしました。",
              "vi": "Buổi sáng đi xe buýt đến trường. Sau khi phát biểu tốt trong lớp, bạn ấy đi ăn cùng bạn bè."
            }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "p04-fq1",
          "qJp": "あなたはどんな外国語（がいこくご）を話（はな）すことができますか。",
          "qVi": "Bạn có thể nói được ngoại ngữ nào?",
          "targetGrammar": "Bài 09 · ～ことができます",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "英語（えいご）と日本語（にほんご）を話（はな）すことができます。",
              "vi": "Tôi có thể nói tiếng Anh và tiếng Nhật."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "ベトナム語（ご）と英語（えいご）ができます。そして今（いま）、大学（だいがく）で日本語（にほんご）を勉強（べんきょう）しています。",
              "vi": "Tôi nói được tiếng Việt và tiếng Anh. Và hiện tại đang học tiếng Nhật ở trường đại học."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "英語（えいご）を少（すこ）し話（はな）すことができます。",
              "vi": "Tôi có thể nói một chút tiếng Anh."
            }
          ]
        },
        {
          "id": "p04-fq2",
          "qJp": "日本語（にほんご）の言葉（ことば）の意味（いみ）がわからないとき、どうしますか。",
          "qVi": "Khi không hiểu ý nghĩa của từ vựng tiếng Nhật, bạn làm thế nào?",
          "targetGrammar": "Bài 11 · ～とき、どうしますか",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "辞書（じしょ）で調（しら）べます。",
              "vi": "Tôi tra bằng từ điển."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "意味（いみ）がわからないとき、スマートフォンの辞書（じしょ）で調（しら）べたり、先生（せんせい）に聞（き）いたりします。",
              "vi": "Khi không hiểu nghĩa, tôi tra từ điển trên điện thoại hoặc hỏi thầy cô."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "先生（せんせい）や友達（ともだち）に質問（しつもん）します。",
              "vi": "Tôi hỏi thầy cô hoặc bạn bè."
            }
          ]
        }
      ]
    }
  },
  {
    "id": "p05",
    "title": "Đề 05 (P05) · Sinh nhật mẹ của bạn Linh",
    "shortTitle": "リンさんのお母さんの誕生日",
    "focusGrammar": "Bài 08 · あげました, くれました, ～とき",
    "badge": "Đề P05 · Bài 08",
    "katakanaWords": [
      "デパート",
      "スカーフ",
      "チョコレート",
      "プレゼント"
    ],
    "reading": {
      "title": "「リンさんのお母（かあ）さんの誕生日（たんじょうび）」",
      "passageJp": "リンさんはベトナムの留学生（りゅうがくせい）で、今（いま）日本の大学（だいがく）に通（かよ）っています。先週（せんしゅう）はお母（かあ）さんの50歳（さい）の誕生日（たんじょうび）でしたから、デパートへ行（い）きました。きれいなスカーフとおいしいチョコレートを買（か）って、郵便局（ゆうびんきょく）から母（はは）に送（おく）りました。夜（よる）はお母（かあ）さんに電話（でんわ）をかけて、楽（たの）しく話（はな）しました。お母（かあ）さんは「すてきなプレゼントをありがとう」と言（い）って、とても喜（よろこ）んでくれました。",
      "passageVi": "Linh là du học sinh Việt Nam, hiện đang theo học tại một trường đại học ở Nhật Bản. Tuần trước là sinh nhật 50 tuổi của mẹ nên Linh đã đến trung tâm thương mại. Bạn mua một chiếc khăn quàng cổ đẹp và sô-cô-la ngon, rồi ra bưu điện gửi cho mẹ. Buổi tối bạn gọi điện thoại cho mẹ và trò chuyện rất vui vẻ. Mẹ nói 'Cảm ơn con vì món quà tuyệt vời' và đã rất vui mừng.",
      "underlines": [
        "通（かよ）っています。",
        "買（か）って、",
        "送（おく）りました。",
        "電話（でんわ）をかけて、",
        "喜（よろこ）んでくれました。"
      ],
      "vocabNotes": [
        {
          "word": "喜（よろこ）びます",
          "reading": "よろこびます",
          "meaning": "Vui mừng, phấn khởi"
        },
        {
          "word": "すてきな",
          "meaning": "Tuyệt vời, đẹp đẽ"
        }
      ],
      "questions": [
        {
          "id": "p05-rq1",
          "qJp": "リンさんはデパートでお母（かあ）さんに何（なに）を買（か）いましたか。",
          "qVi": "Bạn Linh đã mua gì cho mẹ ở trung tâm thương mại?",
          "targetGrammar": "Bài 08 · N1 と N2 を買いました",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "きれいなスカーフとおいしいチョコレートを買（か）いました。",
              "vi": "Bạn ấy mua một chiếc khăn quàng cổ đẹp và sô-cô-la ngon."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "お母（かあ）さんの誕生日（たんじょうび）のために、スカーフとチョコレートを買（か）って送（おく）りました。",
              "vi": "Để mừng sinh nhật mẹ, bạn ấy đã mua khăn quàng cổ và sô-cô-la rồi gửi về."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "誕生日（たんじょうび）のプレゼントを買（か）いました。",
              "vi": "Bạn ấy mua quà sinh nhật."
            }
          ]
        },
        {
          "id": "p05-rq2",
          "qJp": "お母（かあ）さんは電話（でんわ）で何（なん）と言（い）いましたか。",
          "qVi": "Mẹ của bạn Linh qua điện thoại đã nói gì?",
          "targetGrammar": "Bài 08 · ～と言いました",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "「すてきなプレゼントをありがとう」と言（い）いました。",
              "vi": "Mẹ nói: 'Cảm ơn con vì món quà tuyệt vời'."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "「すてきなプレゼントをありがとう」と言（い）って、とても喜（よろこ）んでくれました。",
              "vi": "Mẹ nói: 'Cảm ơn con vì món quà tuyệt vời' và đã rất vui mừng."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "プレゼントをとても喜（よろこ）びました。",
              "vi": "Mẹ đã rất vui mừng vì món quà."
            }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "リンさん",
        "scenarioTitle": "リンさんのプレゼント",
        "timelineHint": "先週（せんしゅう）",
        "panels": [
          {
            "stepNumber": 1,
            "characterLabels": [
              "リン"
            ],
            "actionDescJp": "デパートでスカーフとプレゼントを買（か）いました。",
            "actionDescVi": "Mua khăn quàng cổ và quà ở trung tâm thương mại.",
            "sceneType": "shop",
            "location": "デパート",
            "iconName": "Gift",
            "detailHint": "Chọn mua quà tặng"
          },
          {
            "stepNumber": 2,
            "characterLabels": [
              "リン"
            ],
            "actionDescJp": "郵便局（ゆうびんきょく）へ行（い）って荷物（にもつ）を送（おく）りました。",
            "actionDescVi": "Đến bưu điện gửi bưu kiện về cho mẹ.",
            "sceneType": "mail",
            "location": "郵便局（ゆうびんきょく）",
            "iconName": "Send",
            "detailHint": "Gửi quà bưu điện"
          },
          {
            "stepNumber": 3,
            "characterLabels": [
              "リン"
            ],
            "actionDescJp": "部屋（へや）でスマートフォンで母（はは）と話（はな）しました。",
            "actionDescVi": "Ở trong phòng gọi điện thoại cho mẹ bằng smartphone.",
            "sceneType": "call",
            "location": "自室（じしつ）",
            "iconName": "Smartphone",
            "detailHint": "Gọi điện cho mẹ"
          }
        ],
        "question": {
          "id": "p05-q1",
          "qJp": "リンさんは先週（せんしゅう）何（なに）をしましたか。",
          "qVi": "Tuần trước bạn Linh đã làm những gì?",
          "targetGrammar": "Bài 11: Nối chuỗi hành động thể て",
          "answers": [
            {
              "level": "basic",
              "label": "Cách 1: Thể て nối câu",
              "jp": "デパートでプレゼントを買（か）って、郵便局（ゆうびんきょく）から送（おく）って、母（はは）と電話（でんわ）で話（はな）しました。",
              "vi": "Đã mua quà ở trung tâm thương mại, gửi từ bưu điện, rồi nói chuyện điện thoại với mẹ."
            },
            {
              "level": "expanded",
              "label": "Cách 2: Thể たり...たり",
              "jp": "デパートで買（か）い物（もの）をしたり、お母（かあ）さんに電話（でんわ）をかけたりしました。",
              "vi": "Bạn ấy đã mua sắm ở trung tâm thương mại, gọi điện thoại cho mẹ..."
            },
            {
              "level": "alt",
              "label": "Cách 3: Trình tự cảm xúc",
              "jp": "母（はは）のプレゼントを買（か）って送（おく）りました。それから電話（でんわ）をして、楽（たの）しく話（はな）しました。",
              "vi": "Đã mua và gửi quà cho mẹ. Sau đó gọi điện thoại và trò chuyện rất vui vẻ."
            }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "p05-fq1",
          "qJp": "母（はは）の日（ひ）や誕生日（たんじょうび）に、お母（かあ）さんに何（なに）をあげましたか。",
          "qVi": "Vào ngày của mẹ hoặc ngày sinh nhật, bạn đã tặng gì cho mẹ?",
          "targetGrammar": "Bài 08 · [Người] に [Vật] をあげました",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "きれいな花（はな）をあげました。",
              "vi": "Tôi đã tặng mẹ hoa đẹp."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "お母（かあ）さんの誕生日（たんじょうび）に、きれいなスカーフと服（ふく）を買（か）ってあげました。",
              "vi": "Vào sinh nhật mẹ, tôi đã mua tặng mẹ chiếc khăn quàng cổ đẹp và bộ quần áo."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "おいしいケーキをプレゼントしました。",
              "vi": "Tôi đã tặng chiếc bánh kem ngon."
            }
          ]
        },
        {
          "id": "p05-fq2",
          "qJp": "家族（かぞく）や友達（ともだち）に会（あ）いたいとき、どうしますか。",
          "qVi": "Khi nhớ và muốn gặp gia đình hoặc bạn bè, bạn thường làm gì?",
          "targetGrammar": "Bài 11 · ～とき、どうしますか",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "電話（でんわ）をかけます。",
              "vi": "Tôi gọi điện thoại."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "家族（かぞく）に会（あ）いたいとき、スマートフォンで電話（でんわ）をかけて、顔（かお）を見（み）ながら話（はな）します。",
              "vi": "Khi muốn gặp gia đình, tôi gọi điện thoại để nhìn mặt trò chuyện."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "写真（しゃしん）を見（み）たり、メッセージを送（おく）ったりします。",
              "vi": "Tôi xem lại ảnh hoặc nhắn tin."
            }
          ]
        }
      ]
    }
  },
  {
    "id": "p06",
    "title": "Đề 06 (P06) · Tour du lịch xe buýt của anh Takahashi",
    "shortTitle": "高橋さんのバスツアー",
    "focusGrammar": "Bài 10 · ～ないでください, 見えます, ～てから",
    "badge": "Đề P06 · Bài 10",
    "katakanaWords": [
      "バスツアー",
      "チケット",
      "ガイド",
      "カメラ"
    ],
    "reading": {
      "title": "「高橋（たかはし）さんのバスツアー」",
      "passageJp": "高橋（たかはし）さんは先週（せんしゅう）の土曜日（どようび）、バスツアーに参加（さんか）しました。朝（あさ）8時（じ）に駅（えき）の前（まえ）でガイドさんにチケットを見（み）せてから、バスに乗（の）りました。ガイドさんは「危（あぶ）ないですから、バスの中（なか）で立（た）たないでください」と言（い）いました。窓（まど）から大（おお）きい山（やま）がきれいに見（み）えました。昼（ひる）ごはんは有名（ゆうめい）な店（みせ）で魚（さかな）料理（りょうり）を食（た）べて、写真（しゃしん）をたくさん撮（と）りました。",
      "passageVi": "Anh Takahashi thứ Bảy tuần trước đã tham gia một chuyến du lịch bằng xe buýt. Sau khi đưa vé cho hướng dẫn viên ở trước nhà ga lúc 8 giờ sáng, anh lên xe buýt. Hướng dẫn viên nói 'Vì nguy hiểm nên xin đừng đứng dậy khi ở trong xe buýt'. Từ cửa sổ có thể nhìn thấy ngọn núi lớn rất đẹp. Bữa trưa anh ăn món cá ở một quán nổi tiếng và chụp rất nhiều ảnh.",
      "underlines": [
        "見（み）せてから、",
        "乗（の）りました。",
        "立（た）たないでください",
        "見（み）えました。",
        "食（た）べて、",
        "撮（と）りました。"
      ],
      "vocabNotes": [
        {
          "word": "危（あぶ）ない",
          "reading": "あぶない",
          "meaning": "Nguy hiểm"
        },
        {
          "word": "窓（まど）",
          "reading": "まど",
          "meaning": "Cửa sổ"
        }
      ],
      "questions": [
        {
          "id": "p06-rq1",
          "qJp": "ガイドさんはバスの中（なか）で何（なん）と言（い）いましたか。",
          "qVi": "Hướng dẫn viên ở trong xe buýt đã nói gì?",
          "targetGrammar": "Bài 10 · ～ないでくださいと言いました",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "「危（あぶ）ないですから、立（た）たないでください」と言（い）いました。",
              "vi": "Họ nói: 'Vì nguy hiểm nên xin đừng đứng dậy'."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "ガイドさんは「危（あぶ）ないですから、バスの中（なか）で立（た）たないでください」と説明（せつめい）しました。",
              "vi": "Hướng dẫn viên đã giải thích: 'Vì nguy hiểm nên xin đừng đứng dậy trong xe buýt'."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "バスの中（なか）で立（た）ってはいけませんと言（い）いました。",
              "vi": "Họ nói không được đứng dậy trong xe buýt."
            }
          ]
        },
        {
          "id": "p06-rq2",
          "qJp": "高橋（たかはし）さんは昼（ひる）ごはんに何（なに）を食（た）べましたか。",
          "qVi": "Anh Takahashi đã ăn gì vào bữa trưa?",
          "targetGrammar": "Bài 02 & 03 · Danh từ を食べました",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "有名（ゆうめい）な店（みせ）で魚（さかな）料理（りょうり）を食（た）べました。",
              "vi": "Anh ấy ăn món cá ở một quán ăn nổi tiếng."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "昼（ひる）ごはんは有名（ゆうめい）な店（みせ）で魚（さかな）料理（りょうり）を食（た）べて、写真（しゃしん）をたくさん撮（と）りました。",
              "vi": "Bữa trưa anh ấy ăn món cá ở quán nổi tiếng và chụp rất nhiều ảnh."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "おいしい魚（さかな）料理（りょうり）です。",
              "vi": "Là món ăn cá rất ngon."
            }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "高橋（たかはし）さん",
        "scenarioTitle": "高橋さんのバスツアー",
        "timelineHint": "先週（せんしゅう）の土曜日（どようび）",
        "panels": [
          {
            "stepNumber": 1,
            "characterLabels": [
              "たかはし",
              "ガイド"
            ],
            "actionDescJp": "駅の前（まえ）でバスに乗（の）りました。",
            "actionDescVi": "Lên xe buýt trước nhà ga.",
            "sceneType": "bus",
            "location": "東京駅前",
            "iconName": "Bus",
            "detailHint": "Lên xe du lịch"
          },
          {
            "stepNumber": 2,
            "characterLabels": [
              "たかはし"
            ],
            "actionDescJp": "富士山（ふじさん）を見（み）て、写真（しゃしん）を撮（と）りました。",
            "actionDescVi": "Ngắm núi Phú Sĩ và chụp ảnh.",
            "sceneType": "camera",
            "location": "富士山",
            "iconName": "Mountain",
            "detailHint": "Ngắm cảnh chụp ảnh"
          },
          {
            "stepNumber": 3,
            "characterLabels": [
              "たかはし"
            ],
            "actionDescJp": "温泉（おんせん）に入（はい）って、ゆっくり休（やす）みました。",
            "actionDescVi": "Tắm suối nước nóng Onsen và thư giãn.",
            "sceneType": "bath",
            "location": "温泉ホテル",
            "iconName": "Sparkles",
            "detailHint": "Tắm Onsen thư giãn"
          }
        ],
        "question": {
          "id": "p06-q1",
          "qJp": "高橋（たかはし）さんは先週（せんしゅう）の土曜日（どようび）に何（なに）をしましたか。",
          "qVi": "Anh Takahashi đã làm gì vào thứ Bảy tuần trước?",
          "targetGrammar": "Bài 11: Nối câu quá khứ V-て hoặc たり...たり",
          "answers": [
            {
              "level": "basic",
              "label": "Cách 1: Thể て nối tiếp",
              "jp": "バスに乗（の）って、富士山（ふじさん）で写真（しゃしん）を撮（と）って、温泉（おんせん）に入（はい）りました。",
              "vi": "Lên xe buýt, chụp ảnh ở núi Phú Sĩ, rồi đi tắm suối nước nóng Onsen."
            },
            {
              "level": "expanded",
              "label": "Cách 2: Thể たり...たり",
              "jp": "富士山（ふじさん）の景色（けしき）を見（み）たり、温泉（おんせん）に入（はい）ったりしました。",
              "vi": "Đã ngắm phong cảnh núi Phú Sĩ, tắm suối nước nóng..."
            },
            {
              "level": "alt",
              "label": "Cách 3: Chi tiết điểm cao",
              "jp": "朝（あさ）バスで富士山（ふじさん）へ行（い）きました。写真（しゃしん）をたくさん撮（と）ってから、温泉（おんせん）でゆっくり休（やす）みました。",
              "vi": "Buổi sáng đi xe buýt đến núi Phú Sĩ. Sau khi chụp rất nhiều ảnh, anh ấy đã thư giãn nghỉ ngơi ở suối nước nóng."
            }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "p06-fq1",
          "qJp": "あなたは1年（ねん）に何回（なんかい）くらい旅行（りょこう）に行（い）きますか。",
          "qVi": "Một năm bạn đi du lịch khoảng mấy lần?",
          "targetGrammar": "Bài 09 · 1年に〜回",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "1年（ねん）に2回（かい）くらい行（い）きます。",
              "vi": "Một năm tôi đi khoảng 2 lần."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "1年（ねん）に2回（かい）くらい、夏休（なつやす）みやテト休（やす）みに友達（ともだち）と旅行（りょこう）へ行（い）きます。",
              "vi": "Một năm khoảng 2 lần, vào kỳ nghỉ hè hoặc nghỉ Tết tôi đi du lịch cùng bạn bè."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "忙（いそが）しいですから、1年（ねん）に1回（かい）だけ行（い）きます。",
              "vi": "Vì bận rộn nên một năm tôi chỉ đi 1 lần."
            }
          ]
        },
        {
          "id": "p06-fq2",
          "qJp": "電車（でんしゃ）やバスの中（なか）で、何（なに）をしてはいけませんか。",
          "qVi": "Ở trên tàu điện hoặc xe buýt, không được làm gì?",
          "targetGrammar": "Bài 10 · ～ないでください",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "たばこを吸（す）わないでください。",
              "vi": "Xin đừng hút thuốc."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "電車（でんしゃ）の中（なか）でたばこを吸（す）ったり、大（おお）きい声（こえ）で電話（でんわ）をかけたりしないでください。",
              "vi": "Trên tàu điện xin đừng hút thuốc hoặc gọi điện thoại lớn tiếng."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "ごみを捨（す）てないでくださいと言（い）われます。",
              "vi": "Được nhắc nhở là xin đừng vứt rác."
            }
          ]
        }
      ]
    }
  },
  {
    "id": "p07",
    "title": "Đề 07 (P07) · Sở thích thể thao của anh Tanaka",
    "shortTitle": "田中さんのスポーツの趣味",
    "focusGrammar": "Bài 09 · 趣味は～ことです, ～ことができます, ～たり～たり",
    "badge": "Đề P07 · Bài 09",
    "katakanaWords": [
      "スポーツ",
      "テニス",
      "プール",
      "ジョギング"
    ],
    "reading": {
      "title": "「田中（たなか）さんのスポーツの趣味（しゅみ）」",
      "passageJp": "田中（たなか）さんの趣味（しゅみ）はスポーツをすることです。子（こ）どものときから泳（およ）ぐことが好（す）きで、今（いま）もプールで500メートル泳（およ）ぐことができます。毎週（まいしゅう）土曜日（どようび）の朝（あさ）は公園（こうえん）で30分（ぷん）ジョギングをします。日曜日（にちようび）は会社（かいしゃ）の友達（ともだち）とテニスをしたり、自転車（じてんしゃ）に乗（の）ったりします。疲（つか）れたとき、温（あたた）かいお風呂（ふろ）に入（はい）ってから早（はや）く寝（ね）ています。",
      "passageVi": "Sở thích của anh Tanaka là chơi thể thao. Từ nhỏ anh đã thích bơi lội, và bây giờ vẫn có thể bơi 500 mét ở hồ bơi. Mỗi sáng thứ Bảy anh chạy bộ 30 phút ở công viên. Chủ nhật anh chơi tennis cùng bạn bè ở công ty, hoặc đạp xe đạp... Khi mệt mỏi, sau khi tắm bồn nước ấm anh đi ngủ sớm.",
      "underlines": [
        "趣味（しゅみ）はスポーツをすることです。",
        "泳（およ）ぐことができます。",
        "テニスをしたり、",
        "乗（の）ったりします。",
        "入（はい）ってから",
        "寝（ね）ています。"
      ],
      "vocabNotes": [
        {
          "word": "子（こ）どものとき",
          "reading": "こどものとき",
          "meaning": "Hồi còn nhỏ"
        },
        {
          "word": "お風呂（ふろ）",
          "reading": "おふろ",
          "meaning": "Bồn tắm nước nóng"
        }
      ],
      "questions": [
        {
          "id": "p07-rq1",
          "qJp": "田中（たなか）さんはプールで何（なん）メートル泳（およ）ぐことができますか。",
          "qVi": "Anh Tanaka có thể bơi bao nhiêu mét ở hồ bơi?",
          "targetGrammar": "Bài 09 · Lượng từ + ～ことができます",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "500メートル泳（およ）ぐことができます。",
              "vi": "Anh ấy có thể bơi 500 mét."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "子（こ）どものときから泳（およ）ぐことが好（す）きで、今（いま）も500メートル泳（およ）ぐことができます。",
              "vi": "Từ nhỏ đã thích bơi lội nên bây giờ vẫn có thể bơi 500 mét."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "プールで500メートルです。",
              "vi": "Là 500 mét ở hồ bơi."
            }
          ]
        },
        {
          "id": "p07-rq2",
          "qJp": "田中（たなか）さんは疲（つか）れたとき、どうしますか。",
          "qVi": "Anh Tanaka khi mệt mỏi thì làm gì?",
          "targetGrammar": "Bài 11 · ～とき, ～てから",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "お風呂（ふろ）に入（はい）ってから早（はや）く寝（ね）ています。",
              "vi": "Anh ấy tắm bồn nước nóng xong rồi đi ngủ sớm."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "疲（つか）れたとき、温（あたた）かいお風呂（ふろ）に入（はい）ってからゆっくり寝（ね）ます。",
              "vi": "Khi mệt mỏi, sau khi ngâm bồn nước ấm anh ấy ngủ một giấc thật ngon."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "温（あたた）かいお風呂（ふろ）に入（はい）ります。",
              "vi": "Anh ấy ngâm bồn tắm nước ấm."
            }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "アンさん",
        "scenarioTitle": "アンさんのアルバイトの一日",
        "timelineHint": "昨日（きのう）",
        "panels": [
          {
            "stepNumber": 1,
            "characterLabels": [
              "アン",
              "マネージャー"
            ],
            "actionDescJp": "カフェに着（つ）いて、制服（せいふく）に着替（きが）えました。",
            "actionDescVi": "Đến quán cà phê và thay đồng phục.",
            "sceneType": "clean",
            "location": "カフェの控室",
            "iconName": "Shirt",
            "detailHint": "Thay đồng phục quán"
          },
          {
            "stepNumber": 2,
            "characterLabels": [
              "アン",
              "お客さん"
            ],
            "actionDescJp": "お客（きゃく）さんにコーヒーを作（つく）って出（だ）しました。",
            "actionDescVi": "Pha cà phê và mang ra phục vụ khách hàng.",
            "sceneType": "cook",
            "location": "カウンター",
            "iconName": "Coffee",
            "detailHint": "Pha chế và phục vụ"
          },
          {
            "stepNumber": 3,
            "characterLabels": [
              "アン"
            ],
            "actionDescJp": "テーブルをきれいに拭（ふ）いて掃除（そうじ）しました。",
            "actionDescVi": "Lau dọn bàn ghế sạch sẽ.",
            "sceneType": "clean",
            "location": "客席",
            "iconName": "Sparkles",
            "detailHint": "Dọn dẹp bàn ghế"
          }
        ],
        "question": {
          "id": "p07-q1",
          "qJp": "アンさんは昨日（きのう）何（なに）をしましたか。",
          "qVi": "Hôm qua bạn An đã làm những gì?",
          "targetGrammar": "Bài 11: Nối câu thể て hoặc たり...たり",
          "answers": [
            {
              "level": "basic",
              "label": "Cách 1: Thể て nối chuỗi",
              "jp": "制服（せいふく）に着替（きが）えて、コーヒーを出（だ）して、テーブルを掃除（そうじ）しました。",
              "vi": "Thay đồng phục, bưng cà phê ra cho khách, rồi lau dọn bàn ghế."
            },
            {
              "level": "expanded",
              "label": "Cách 2: Thể たり...たり",
              "jp": "お客（きゃく）さんにコーヒーを出（だ）したり、テーブルを拭（ふ）いたりしました。",
              "vi": "Đã phục vụ cà phê cho khách, lau dọn bàn ghế..."
            },
            {
              "level": "alt",
              "label": "Cách 3: Chi tiết điểm 10",
              "jp": "カフェでアルバイトをしました。コーヒーを作（つく）ってから、店内（てんない）をきれいに掃除（そうじ）しました。",
              "vi": "Bạn ấy đã làm thêm ở quán cà phê. Sau khi pha cà phê thì dọn dẹp sạch sẽ bên trong quán."
            }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "p07-fq1",
          "qJp": "あなたは料理（りょうり）を作（つく）ることができますか。どんな料理（りょうり）ができますか。",
          "qVi": "Bạn có thể nấu ăn được không? Nấu được món gì?",
          "targetGrammar": "Bài 09 · ～ことができます",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "はい、できます。卵（たまご）料理（りょうり）ができます。",
              "vi": "Vâng, tôi làm được. Tôi làm được các món trứng."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "はい、作（つく）ることができます。ベトナムのフォーや簡単（かんたん）な日本料理（にほんりょうり）を作（つく）ることができます。",
              "vi": "Vâng, tôi có thể nấu được. Tôi nấu được món phở Việt Nam và món Nhật đơn giản."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "簡単（かんたん）な料理（りょうり）なら作（つく）ることができます。",
              "vi": "Nếu là món đơn giản thì tôi có thể nấu được."
            }
          ]
        },
        {
          "id": "p07-fq2",
          "qJp": "休（やす）みの日はたいていどんなことをしますか。",
          "qVi": "Vào ngày nghỉ, bạn thường làm những việc gì?",
          "targetGrammar": "Bài 11 · ～たり～たりします",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "部屋（へや）の掃除（そうじ）をしたり、洗濯（せんたく）をしたりします。",
              "vi": "Tôi dọn dẹp phòng, giặt giũ quần áo..."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "休（やす）みの日（ひ）は部屋（へや）を掃除（そうじ）したり、スーパーへ買（か）い物（もの）に行（い）ったりします。",
              "vi": "Ngày nghỉ tôi dọn dẹp phòng, đi siêu thị mua sắm..."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "友達（ともだち）と遊（あそ）んだり、映画（えいが）を見（み）たりします。",
              "vi": "Tôi đi chơi cùng bạn bè, xem phim..."
            }
          ]
        }
      ]
    }
  },
  {
    "id": "p08",
    "title": "Đề 08 (P08) · Công việc làm thêm của bạn Mai",
    "shortTitle": "マイさんのアルバイト",
    "focusGrammar": "Bài 11 · 働いています, たり～たり, ～てくれます",
    "badge": "Đề P08 · Bài 11",
    "katakanaWords": [
      "アルバイト",
      "レストラン",
      "メニュー",
      "コーヒー"
    ],
    "reading": {
      "title": "「マイさんのアルバイト」",
      "passageJp": "マイさんは今（いま）、駅（えき）の近（ちか）くのレストランでアルバイトをしています。1週間（しゅうかん）に3回（かい）、夕方（ゆうがた）5時（じ）から9時（じ）まで働（はたら）いています。店（みせ）でお客（きゃく）さんにメニューを渡（わた）したり、おいしいコーヒーを入（い）れたりします。店長（てんちょう）は親切（しんせつ）で、仕事（しごと）をいろいろ教（おし）えてくれます。忙（いそが）しいですが、日本語（にほんご）の会話（かいわ）が上手（じょうず）になりました。",
      "passageVi": "Mai hiện đang làm thêm tại một nhà hàng gần nhà ga. Một tuần bạn làm 3 buổi, từ 5 giờ chiều đến 9 giờ tối. Ở quán, bạn đưa thực đơn cho khách, pha cà phê ngon... Quản lý cửa hàng rất tốt bụng và chỉ dạy công việc tận tình. Dù bận rộn nhưng khả năng hội thoại tiếng Nhật của bạn đã trở nên tiến bộ.",
      "underlines": [
        "アルバイトをしています。",
        "働（はたら）いています。",
        "渡（わた）したり、",
        "入（い）れたりします。",
        "教（おし）えてくれます。",
        "上手（じょうず）になりました。"
      ],
      "vocabNotes": [
        {
          "word": "店長（てんちょう）",
          "reading": "てんちょう",
          "meaning": "Quản lý / Chủ cửa hàng"
        },
        {
          "word": "お客（きゃく）さん",
          "reading": "おきゃくさん",
          "meaning": "Khách hàng"
        }
      ],
      "questions": [
        {
          "id": "p08-rq1",
          "qJp": "マイさんは1週間（しゅうかん）に何回（なんかい）アルバイトをしていますか。",
          "qVi": "Bạn Mai một tuần làm thêm bao nhiêu lần?",
          "targetGrammar": "Bài 09 · Khoảng thời gian に Số lần",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "1週間（しゅうかん）に3回（かい）働（はたら）いています。",
              "vi": "Bạn ấy làm việc 3 lần một tuần."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "1週間（しゅうかん）に3回（かい）、夕方（ゆうがた）5時（じ）から9時（じ）まで働（はたら）いています。",
              "vi": "Một tuần bạn ấy làm 3 buổi, từ 5 giờ chiều đến 9 giờ tối."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "週（しゅう）に3回（かい）です。",
              "vi": "Là 3 lần một tuần."
            }
          ]
        },
        {
          "id": "p08-rq2",
          "qJp": "店長（てんちょう）はどんな人（ひと）ですか。",
          "qVi": "Người quản lý cửa hàng là người như thế nào?",
          "targetGrammar": "Bài 08 · Tính từ + で, ～てくれます",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "親切（しんせつ）な人（ひと）です。",
              "vi": "Là một người rất tốt bụng."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "親切（しんせつ）で、仕事（しごと）をいろいろ教（おし）えてくれる人（ひと）です。",
              "vi": "Là người rất tốt bụng và chỉ dạy công việc rất tận tình."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "とても優（やさ）しくて親切（しんせつ）です。",
              "vi": "Rất hiền và tốt bụng."
            }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "中村（なかむら）さん",
        "scenarioTitle": "中村さんの料理教室",
        "timelineHint": "昨日（きのう）",
        "panels": [
          {
            "stepNumber": 1,
            "characterLabels": [
              "なかむら"
            ],
            "actionDescJp": "市場（しじょう）で新鮮（しんせん）な魚（さかな）と野菜（やさい）を買（か）いました。",
            "actionDescVi": "Mua cá tươi và rau củ ở chợ.",
            "sceneType": "shop",
            "location": "市場（しじょう）",
            "iconName": "ShoppingBag",
            "detailHint": "Mua nguyên liệu tươi"
          },
          {
            "stepNumber": 2,
            "characterLabels": [
              "なかむら",
              "先生"
            ],
            "actionDescJp": "教室（きょうしつ）で先生（せんせい）に料理（りょうり）を習（なら）いました。",
            "actionDescVi": "Học nấu ăn cùng cô giáo tại lớp học.",
            "sceneType": "cook",
            "location": "キッチン",
            "iconName": "UtensilsCrossed",
            "detailHint": "Học cách chế biến"
          },
          {
            "stepNumber": 3,
            "characterLabels": [
              "なかむら",
              "友達"
            ],
            "actionDescJp": "みんなで一緒（いっしょ）においしく食（た）べました。",
            "actionDescVi": "Mọi người cùng nhau thưởng thức món ăn thơm ngon.",
            "sceneType": "eat",
            "location": "ダイニング",
            "iconName": "Heart",
            "detailHint": "Cùng nhau thưởng thức"
          }
        ],
        "question": {
          "id": "p08-q1",
          "qJp": "中村（なかむら）さんは昨日（きのう）何（なに）をしましたか。",
          "qVi": "Chị Nakamura đã làm gì vào ngày hôm qua?",
          "targetGrammar": "Bài 11: Nối câu thể て",
          "answers": [
            {
              "level": "basic",
              "label": "Cách 1: Thể て",
              "jp": "魚（さかな）を買（か）って、料理（りょうり）を習（なら）って、みんなで食（た）べました。",
              "vi": "Đã mua cá, học nấu ăn, rồi cùng mọi người ăn ngon lành."
            },
            {
              "level": "expanded",
              "label": "Cách 2: Thể たり...たり",
              "jp": "市場（しじょう）で野菜（やさい）を買（か）ったり、先生（せんせい）に料理（りょうり）を習（なら）ったりしました。",
              "vi": "Chị ấy đã mua rau ở chợ, học nấu ăn từ cô giáo..."
            },
            {
              "level": "alt",
              "label": "Cách 3: Trình tự chi tiết",
              "jp": "まず材料（ざいりょう）を買（か）いました。それから教室（きょうしつ）で天（てん）ぷらを作（つく）って食（た）べました。とてもおいしかったです。",
              "vi": "Đầu tiên chị mua nguyên liệu. Sau đó đến lớp làm tempura rồi ăn thử. Rất là ngon."
            }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "p08-fq1",
          "qJp": "誰（だれ）に日本語（にほんご）を教（おし）えてもらいましたか。",
          "qVi": "Bạn đã được ai dạy tiếng Nhật cho?",
          "targetGrammar": "Bài 08 · [Người] に教えてもらいました",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "大学（だいがく）の先生（せんせい）に教（おし）えてもらいました。",
              "vi": "Tôi được thầy cô ở trường đại học dạy cho."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "高校（こうこう）と大学（だいがく）で、親切（しんせつ）な日本人の先生（せんせい）に教（おし）えてもらいました。",
              "vi": "Ở trường cấp ba và đại học, tôi được thầy giáo người Nhật rất tận tình dạy cho."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "学校（がっこう）の先生（せんせい）です。",
              "vi": "Là thầy cô giáo ở trường."
            }
          ]
        },
        {
          "id": "p08-fq2",
          "qJp": "おなかがすいたとき、どうしますか。",
          "qVi": "Khi bị đói bụng, bạn làm như thế nào?",
          "targetGrammar": "Bài 11 · ～とき、どうしますか",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "食堂（しょくどう）へ行（い）って、ごはんを食（た）べます。",
              "vi": "Tôi đến nhà ăn và ăn cơm."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "おなかがすいたとき、コンビニでおにぎりやパンを買（か）って食（た）べます。",
              "vi": "Khi đói bụng, tôi ra cửa hàng tiện lợi mua cơm nắm hoặc bánh mì ăn."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "家（いえ）で簡単（かんたん）な料理（りょうり）を作（つく）って食（た）べます。",
              "vi": "Tôi tự nấu món đơn giản ở nhà rồi ăn."
            }
          ]
        }
      ]
    }
  },
  {
    "id": "p09",
    "title": "Đề 09 (P09) · Ngày nghỉ cuối tuần của anh Suzuki",
    "shortTitle": "鈴木さんの休日",
    "focusGrammar": "Bài 11 · ～たり～たり, ～てから, 日記を書いています",
    "badge": "Đề P09 · Bài 11",
    "katakanaWords": [
      "テレビ",
      "パン",
      "コーヒー",
      "ゲーム"
    ],
    "reading": {
      "title": "「鈴木（すずき）さんの休日（きゅうじつ）」",
      "passageJp": "鈴木（すずき）さんは土曜日（どようび）、いつも朝（あさ）9時（じ）ごろ起（お）きます。パンを食（た）べて温（あたた）かいコーヒーを飲（の）んでから、部屋（へや）の掃除（そうじ）をします。午後（ごご）はテレビで映画（えいが）を見（み）たり、弟（おとうと）とゲームをしたりします。夕方（ゆうがた）はスーパーへ晩（ばん）ごはんの買（か）い物（もの）に行（い）きます。夜（よる）は家（いえ）でゆっくり音楽（おんがく）を聞（き）いて、日記（にっき）を書（か）いています。",
      "passageVi": "Anh Suzuki vào thứ Bảy luôn thức dậy vào khoảng 9 giờ sáng. Sau khi ăn bánh mì và uống cà phê ấm, anh dọn dẹp phòng. Buổi chiều anh xem phim trên tivi, chơi game cùng em trai... Chiều tối anh đi siêu thị mua sắm đồ ăn tối. Buổi tối ở nhà anh thong thả nghe nhạc và viết nhật ký.",
      "underlines": [
        "飲（の）んでから、",
        "掃除（そうじ）をします。",
        "見（み）たり、",
        "ゲームをしたりします。",
        "聞（き）いて、",
        "書（か）いています。"
      ],
      "vocabNotes": [
        {
          "word": "〜ごろ",
          "meaning": "Khoảng chừng (chỉ mốc thời gian)"
        },
        {
          "word": "日記（にっき）",
          "reading": "にっき",
          "meaning": "Nhật ký"
        }
      ],
      "questions": [
        {
          "id": "p09-rq1",
          "qJp": "鈴木（すずき）さんは朝（あさ）ごはんのあとで、何（なに）をしますか。",
          "qVi": "Anh Suzuki sau bữa ăn sáng thì làm gì?",
          "targetGrammar": "Bài 05 & 07 · ～てから, 掃除をします",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "部屋（へや）の掃除（そうじ）をします。",
              "vi": "Anh ấy dọn dẹp phòng."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "パンを食（た）べてコーヒーを飲（の）んでから、部屋（へや）の掃除（そうじ）をします。",
              "vi": "Sau khi ăn bánh mì và uống cà phê, anh ấy dọn dẹp phòng."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "アパートの掃除（そうじ）です。",
              "vi": "Là dọn dẹp căn hộ."
            }
          ]
        },
        {
          "id": "p09-rq2",
          "qJp": "鈴木（すずき）さんは午後（ごご）、どんなことをしますか。",
          "qVi": "Anh Suzuki vào buổi chiều làm những việc gì?",
          "targetGrammar": "Bài 11 · ～たり～たりします",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "テレビで映画（えいが）を見（み）たり、弟（おとうと）とゲームをしたりします。",
              "vi": "Anh ấy xem phim trên tivi, chơi game cùng em trai..."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "午後（ごご）はテレビを見（み）たりゲームをしたりして、夕方（ゆうがた）スーパーへ行（い）きます。",
              "vi": "Buổi chiều xem tivi, chơi game... rồi chiều tối đi siêu thị."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "映画（えいが）を見（み）て、ゲームをします。",
              "vi": "Anh ấy xem phim và chơi game."
            }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "マイさん",
        "scenarioTitle": "マイさんの引越しの日",
        "timelineHint": "先月（せんげつ）",
        "panels": [
          {
            "stepNumber": 1,
            "characterLabels": [
              "マイ",
              "ルームメイト"
            ],
            "actionDescJp": "寮（りょう）に着（つ）いて、荷物（にもつ）を運（はこ）びました。",
            "actionDescVi": "Đến ký túc xá và chuyển đồ đạc vào.",
            "sceneType": "pack",
            "location": "学生寮の入り口",
            "iconName": "Package",
            "detailHint": "Chuyển hành lý vào phòng"
          },
          {
            "stepNumber": 2,
            "characterLabels": [
              "マイ"
            ],
            "actionDescJp": "自分（じぶん）の部屋（へや）をきれいに片付（かたづ）けました。",
            "actionDescVi": "Dọn dẹp phòng riêng gọn gàng ngăn nắp.",
            "sceneType": "clean",
            "location": "寮の部屋",
            "iconName": "Sparkles",
            "detailHint": "Sắp xếp đồ đạc"
          },
          {
            "stepNumber": 3,
            "characterLabels": [
              "マイ",
              "ルームメイト"
            ],
            "actionDescJp": "ルームメイトと一緒（いっしょ）にラーメンを食（た）べに行（い）きました。",
            "actionDescVi": "Cùng bạn cùng phòng đi ăn mì ramen gần đó.",
            "sceneType": "eat",
            "location": "ラーメン屋",
            "iconName": "Utensils",
            "detailHint": "Đi ăn mì ramen"
          }
        ],
        "question": {
          "id": "p09-q1",
          "qJp": "マイさんは引越（ひっこ）しの日（ひ）に何（なに）をしましたか。",
          "qVi": "Bạn Mai đã làm những gì trong ngày chuyển nhà?",
          "targetGrammar": "Bài 11: Nối câu quá khứ thể て",
          "answers": [
            {
              "level": "basic",
              "label": "Cách 1: Thể て nối chuỗi",
              "jp": "荷物（にもつ）を運（はこ）んで、部屋（へや）を片付（かたづ）けて、ラーメンを食（た）べに行（い）きました。",
              "vi": "Chuyển đồ đạc, dọn dẹp phòng, rồi đi ăn mì ramen."
            },
            {
              "level": "expanded",
              "label": "Cách 2: Thể たり...たり",
              "jp": "部屋（へや）を掃除（そうじ）したり、友達（ともだち）とラーメンを食（た）べたりしました。",
              "vi": "Đã dọn dẹp phòng, đi ăn mì ramen cùng bạn bè..."
            },
            {
              "level": "alt",
              "label": "Cách 3: Chi tiết điểm 10",
              "jp": "寮（りょう）へ荷物（にもつ）を運（はこ）んでから部屋（へや）を片付（かたづ）けました。それからルームメイトとご飯（はん）を食（た）べました。",
              "vi": "Sau khi chuyển hành lý đến ký túc xá thì dọn phòng. Sau đó đi ăn cơm cùng bạn cùng phòng."
            }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "p09-fq1",
          "qJp": "あなたのご家族（かぞく）はどこに住（す）んでいますか。",
          "qVi": "Gia đình bạn hiện đang sinh sống ở đâu?",
          "targetGrammar": "Bài 08 · [Địa điểm] に住んでいます",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "ダナンに住（す）んでいます。",
              "vi": "Gia đình tôi sống ở Đà Nẵng."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "私（わたし）の家族（かぞく）はベトナムのハノイに住（す）んでいます。父（ちち）と母（はは）と妹（いもうと）がいます。",
              "vi": "Gia đình tôi sống ở Hà Nội, Việt Nam. Có bố, mẹ và em gái."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "田舎（いなか）の町（まち）に住（す）んでいます。",
              "vi": "Gia đình tôi sống ở vùng quê."
            }
          ]
        },
        {
          "id": "p09-fq2",
          "qJp": "寂（さび）しいとき、どうしますか。",
          "qVi": "Khi cảm thấy buồn hoặc cô đơn, bạn làm gì?",
          "targetGrammar": "Bài 11 · ～とき、どうしますか",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "友達（ともだち）と電話（でんわ）で話（はな）します。",
              "vi": "Tôi nói chuyện điện thoại với bạn bè."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "寂（さび）しいとき、家族（かぞく）に電話（でんわ）をかけたり、好（す）きな音楽（おんがく）を聞（き）いたりします。",
              "vi": "Khi buồn, tôi gọi điện cho gia đình hoặc nghe những bài nhạc yêu thích."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "外（そと）へ出（で）て散歩（さんぽ）します。",
              "vi": "Tôi ra ngoài đi dạo."
            }
          ]
        }
      ]
    }
  },
  {
    "id": "p10",
    "title": "Đề 10 (P10) · Gia đình của chị Sato",
    "shortTitle": "佐藤さんの家族",
    "focusGrammar": "Bài 08 · 家族, 住んでいます, 背が高い, あげました",
    "badge": "Đề P10 · Bài 08",
    "katakanaWords": [
      "ネクタイ",
      "シャツ",
      "テニス",
      "プレゼント"
    ],
    "reading": {
      "title": "「佐藤（さとう）さんの家族（かぞく）」",
      "passageJp": "佐藤（さとう）さんの家族（かぞく）は4人（にん）です。父（ちち）と母（はは）と兄（あに）がいます。父（ちち）は銀行（ぎんこう）で働（はたら）いていて、背（せ）が高（たか）いです。母（はは）は高校（こうこう）で英語（えいご）を教（おし）えています。兄（あに）は会社員（かいしゃいん）で、テニスが上手（じょうず）です。先月（せんげつ）は父（ちち）の誕生日（たんじょうび）でしたから、兄（あに）と一緒（いっしょ）にお金（かね）を出（だ）して、青（あお）いネクタイをあげました。父（ちち）はとても喜（よろこ）びました。",
      "passageVi": "Gia đình chị Sato có 4 người: bố, mẹ, anh trai và chị. Bố làm việc ở ngân hàng và dáng người cao ráo. Mẹ dạy tiếng Anh ở trường cấp ba. Anh trai là nhân viên công ty và chơi tennis rất giỏi. Tháng trước là sinh nhật của bố, chị cùng anh trai góp tiền mua tặng bố chiếc cà vạt màu xanh dương. Bố đã rất vui mừng.",
      "underlines": [
        "働（はたら）いていて、",
        "背（せ）が高（たか）いです。",
        "教（おし）えています。",
        "上手（じょうず）です。",
        "出（だ）して、",
        "あげました。"
      ],
      "vocabNotes": [
        {
          "word": "背（せ）が高（たか）い",
          "reading": "せがたかい",
          "meaning": "Dáng người cao"
        },
        {
          "word": "お金（かね）を出（だ）す",
          "reading": "おかねをだす",
          "meaning": "Bỏ tiền / Góp tiền"
        }
      ],
      "questions": [
        {
          "id": "p10-rq1",
          "qJp": "佐藤（さとう）さんのお父（とう）さんはどんな人（ひと）ですか。",
          "qVi": "Bố của chị Sato là người như thế nào?",
          "targetGrammar": "Bài 08 · Miêu tả ngoại hình & nghề nghiệp",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "銀行（ぎんこう）で働（はたら）いていて、背（せ）が高（たか）いです。",
              "vi": "Bác ấy làm việc ở ngân hàng và dáng người cao."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "銀行員（ぎんこういん）で、背（せ）が高（たか）くてかっこいい人（ひと）です。",
              "vi": "Là nhân viên ngân hàng, dáng người cao ráo và phong độ."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "背（せ）が高（たか）い銀行員（ぎんこういん）です。",
              "vi": "Là nhân viên ngân hàng cao ráo."
            }
          ]
        },
        {
          "id": "p10-rq2",
          "qJp": "先月（せんげつ）、佐藤（さとう）さんとお兄（にい）さんはお父（とう）さんに何（なに）をあげましたか。",
          "qVi": "Tháng trước, chị Sato và anh trai đã tặng gì cho bố?",
          "targetGrammar": "Bài 08 · [Người] に [Vật] をあげました",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "青（あお）いネクタイをあげました。",
              "vi": "Đã tặng chiếc cà vạt màu xanh dương."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "誕生日（たんじょうび）に、お兄（にい）さんと一緒（いっしょ）に青（あお）いネクタイを買（か）ってあげました。",
              "vi": "Vào ngày sinh nhật, chị ấy cùng anh trai đã mua tặng bố chiếc cà vạt xanh dương."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "ネクタイのプレゼントです。",
              "vi": "Là món quà cà vạt."
            }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "渡辺（わたなべ）さん",
        "scenarioTitle": "渡辺さんのコンサートの一日",
        "timelineHint": "先週（せんしゅう）",
        "panels": [
          {
            "stepNumber": 1,
            "characterLabels": [
              "わたなべ"
            ],
            "actionDescJp": "受付（うけつけ）でコンサートのチケットを買（か）いました。",
            "actionDescVi": "Mua vé buổi hòa nhạc ở quầy lễ tân.",
            "sceneType": "shop",
            "location": "ホール受付",
            "iconName": "Ticket",
            "detailHint": "Mua vé vào cửa"
          },
          {
            "stepNumber": 2,
            "characterLabels": [
              "わたなべ"
            ],
            "actionDescJp": "ホールの中でクラシック音楽（おんがく）を聞（き）きました。",
            "actionDescVi": "Lắng nghe âm nhạc cổ điển trong khán phòng.",
            "sceneType": "concert",
            "location": "音楽ホール",
            "iconName": "Music",
            "detailHint": "Thưởng thức âm nhạc"
          },
          {
            "stepNumber": 3,
            "characterLabels": [
              "わたなべ"
            ],
            "actionDescJp": "ショップで記念（きねん）のCDを買（か）いました。",
            "actionDescVi": "Mua đĩa CD kỷ niệm ở quầy lưu niệm.",
            "sceneType": "shop",
            "location": "売店",
            "iconName": "Disc",
            "detailHint": "Mua đĩa CD kỷ niệm"
          }
        ],
        "question": {
          "id": "p10-q1",
          "qJp": "渡辺（わたなべ）さんは先週（せんしゅう）何（なに）をしましたか。",
          "qVi": "Tuần trước chị Watanabe đã làm những gì?",
          "targetGrammar": "Bài 11: Nối câu thể て",
          "answers": [
            {
              "level": "basic",
              "label": "Cách 1: Thể て nối chuỗi",
              "jp": "チケットを買（か）って、音楽（おんがく）を聞（き）いて、CDを買（か）いました。",
              "vi": "Đã mua vé, nghe hòa nhạc, rồi mua đĩa CD."
            },
            {
              "level": "expanded",
              "label": "Cách 2: Thể たり...たり",
              "jp": "コンサートで音楽（おんがく）を聞（き）いたり、CDを買（か）ったりしました。",
              "vi": "Đã nghe nhạc ở buổi hòa nhạc, mua đĩa CD..."
            },
            {
              "level": "alt",
              "label": "Cách 3: Chi tiết mở rộng",
              "jp": "ホールでクラシック音楽（おんがく）を聞（き）きました。とても感動（かんどう）しましたから、記念（きねん）にCDを買（か）いました。",
              "vi": "Đã nghe nhạc cổ điển ở khán phòng. Vì quá xúc động nên chị đã mua một đĩa CD làm kỷ niệm."
            }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "p10-fq1",
          "qJp": "あなたはどんな音楽（おんがく）が好（す）きですか。楽器（がっき）を弾（ひ）くことができますか。",
          "qVi": "Bạn thích thể loại nhạc nào? Bạn có thể chơi được nhạc cụ không?",
          "targetGrammar": "Bài 09 · ～が好き / ～ことができます",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "ポップスが好（す）きです。ギターを少（すこ）し弾（ひ）くことができます。",
              "vi": "Tôi thích nhạc Pop. Tôi có thể chơi ghi-ta một chút."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "日本（にほん）のポップスが好（す）きです。子（こ）どものときピアノを習（なら）いましたから、ピアノを弾（ひ）くことができます。",
              "vi": "Tôi thích nhạc Pop Nhật Bản. Hồi nhỏ có học piano nên có thể chơi được piano."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "楽器（がっき）は弾（ひ）けませんが、歌（うた）を歌（うた）うことが好（す）きです。",
              "vi": "Tôi không chơi được nhạc cụ nhưng thích hát."
            }
          ]
        },
        {
          "id": "p10-fq2",
          "qJp": "体（からだ）の調子（ちょうし）が悪（わる）いとき、どうしますか。",
          "qVi": "Khi trong người cảm thấy không khỏe, bạn làm gì?",
          "targetGrammar": "Bài 11 · ～とき、どうしますか",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "薬（くすり）を飲（の）んで寝（ね）ます。",
              "vi": "Tôi uống thuốc rồi đi ngủ."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "体（からだ）の調子（ちょうし）が悪（わる）いとき、病院（びょういん）へ行（い）って薬（くすり）をもらってから、早（はや）く休（やす）みます。",
              "vi": "Khi không khỏe, tôi đến bệnh viện lấy thuốc rồi về nhà nghỉ sớm."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "温（あたた）かいスープを飲（の）んでゆっくり休（やす）みます。",
              "vi": "Tôi uống bát súp ấm rồi thong thả nghỉ ngơi."
            }
          ]
        }
      ]
    }
  },
  {
    "id": "p11",
    "title": "Đề 11 (P11) · Căn phòng mới của bạn An",
    "shortTitle": "アンさんの新しい部屋",
    "focusGrammar": "Bài 07 · あります, AくてAです, 前は～が今は～",
    "badge": "Đề P11 · Bài 07",
    "katakanaWords": [
      "アパート",
      "ベッド",
      "テーブル",
      "エアコン"
    ],
    "reading": {
      "title": "「アンさんの新（あたら）しい部屋（へや）」",
      "passageJp": "アンさんは先週（せんしゅう）、大学（だいがく）の近（ちか）くのアパートに引（ひ）っ越（こ）しました。新（あたら）しい部屋（へや）は2階（かい）にあって、明（あか）るくて静（しず）かです。部屋（へや）の中（なか）に新（あたら）しいベッドやテーブルがあります。スーパーまで歩（ある）いて5分（ふん）ですから、とても便利（べんり）です。前（まえ）の部屋（へや）は狭（せま）かったですが、今（いま）の部屋（へや）は広（ひろ）くて、とても気（き）に入（い）っています。",
      "passageVi": "Bạn An tuần trước đã chuyển đến căn hộ gần trường đại học. Căn phòng mới ở tầng 2, sáng sủa và yên tĩnh. Trong phòng có chiếc giường mới và chiếc bàn. Đi bộ ra siêu thị chỉ mất 5 phút nên rất tiện lợi. Căn phòng trước đây thì chật hẹp, nhưng căn phòng hiện tại rộng rãi và bạn rất ưng ý.",
      "underlines": [
        "引（ひ）っ越（こ）しました。",
        "2階（かい）にあって、",
        "明（あか）るくて静（しず）かです。",
        "テーブルがあります。",
        "狭（せま）かったですが、",
        "気（き）に入（い）っています。"
      ],
      "vocabNotes": [
        {
          "word": "気（き）に入（い）る",
          "reading": "きにいる",
          "meaning": "Ưng ý, thích thú"
        },
        {
          "word": "引（ひ）っ越（こ）し",
          "reading": "ひっこし",
          "meaning": "Chuyển nhà"
        }
      ],
      "questions": [
        {
          "id": "p11-rq1",
          "qJp": "アンさんの新（あたら）しい部屋（へや）はどんな部屋（へや）ですか。",
          "qVi": "Căn phòng mới của bạn An là căn phòng như thế nào?",
          "targetGrammar": "Bài 04 & 08 · AくてAです",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "2階（かい）にあって、明（あか）るくて静（しず）かな部屋（へや）です。",
              "vi": "Ở tầng 2, là căn phòng sáng sủa và yên tĩnh."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "明（あか）るくて静（しず）かで、スーパーまで歩（ある）いて5分（ふん）で便利（べんり）な部屋（へや）です。",
              "vi": "Sáng sủa, yên tĩnh, và đi bộ 5 phút đến siêu thị rất tiện lợi."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "広（ひろ）くてきれいで、静（しず）かな部屋（へや）です。",
              "vi": "Căn phòng rộng, đẹp và yên tĩnh."
            }
          ]
        },
        {
          "id": "p11-rq2",
          "qJp": "前（まえ）の部屋（へや）と今（いま）の部屋（へや）はどう違（ちが）いますか。",
          "qVi": "Phòng trước đây và phòng bây giờ khác nhau thế nào?",
          "targetGrammar": "Bài 11 · 前は～が、今は～",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "前（まえ）は狭（せま）かったですが、今（いま）は広（ひろ）いです。",
              "vi": "Trước đây chật, nhưng bây giờ thì rộng rãi."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "前（まえ）の部屋（へや）は狭（せま）かったですが、今（いま）の部屋（へや）は広（ひろ）くて気（き）に入（い）っています。",
              "vi": "Phòng trước chật hẹp, nhưng phòng hiện tại rộng rãi và rất ưng ý."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "今（いま）の部屋（へや）のほうが広（ひろ）くて便利（べんり）です。",
              "vi": "Phòng hiện tại rộng và tiện lợi hơn."
            }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "伊藤（いとう）さん",
        "scenarioTitle": "伊藤さんのジムでの一日",
        "timelineHint": "昨日（きのう）",
        "panels": [
          {
            "stepNumber": 1,
            "characterLabels": [
              "いとう"
            ],
            "actionDescJp": "スポーツジムへ行（い）って着替（きが）えました。",
            "actionDescVi": "Đến phòng gym và thay đồ tập.",
            "sceneType": "clean",
            "location": "ジム更衣室",
            "iconName": "Dumbbell",
            "detailHint": "Đến phòng tập"
          },
          {
            "stepNumber": 2,
            "characterLabels": [
              "いとう"
            ],
            "actionDescJp": "ランニングマシンで30分（ぷん）走（はし）りました。",
            "actionDescVi": "Chạy bộ 30 phút trên máy chạy.",
            "sceneType": "walk",
            "location": "トレーニングルーム",
            "iconName": "Activity",
            "detailHint": "Chạy bộ máy tập"
          },
          {
            "stepNumber": 3,
            "characterLabels": [
              "いとう"
            ],
            "actionDescJp": "シャワーを浴（あ）びて、冷（つめ）たい水（みず）を飲（の）みました。",
            "actionDescVi": "Tắm vòi sen và uống nước mát lạnh.",
            "sceneType": "bath",
            "location": "シャワールーム",
            "iconName": "Droplet",
            "detailHint": "Tắm và uống nước"
          }
        ],
        "question": {
          "id": "p11-q1",
          "qJp": "伊藤（いとう）さんは昨日（きのう）ジムで何（なに）をしましたか。",
          "qVi": "Hôm qua anh Ito đã làm những gì ở phòng tập gym?",
          "targetGrammar": "Bài 11: Nối câu thể て",
          "answers": [
            {
              "level": "basic",
              "label": "Cách 1: Thể て nối câu",
              "jp": "服（ふく）を着替（きが）えて、マシンで走（はし）って、シャワーを浴（あ）びました。",
              "vi": "Thay đồ tập, chạy trên máy tập, rồi tắm vòi sen."
            },
            {
              "level": "expanded",
              "label": "Cách 2: Thể たり...たり",
              "jp": "ジムで走（はし）ったり、シャワーを浴（あ）びたりしました。",
              "vi": "Đã chạy bộ ở phòng gym, tắm vòi sen..."
            },
            {
              "level": "alt",
              "label": "Cách 3: Chi tiết điểm 10",
              "jp": "ジムで30分（ぷん）走（はし）って運動（うんどう）しました。それからシャワーを浴（あ）びて水（みず）を飲（の）みました。",
              "vi": "Đã tập chạy 30 phút ở gym. Sau đó tắm vòi sen và uống nước mát."
            }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "p11-fq1",
          "qJp": "あなたの親（した）しい友達（ともだち）はどんな人（ひと）ですか。",
          "qVi": "Người bạn thân của bạn là người như thế nào?",
          "targetGrammar": "Bài 08 · Miêu tả người Aくて/で、Bです",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "背（せ）が高（たか）くて、親切（しんせつ）な人（ひと）です。",
              "vi": "Dáng người cao và rất tốt bụng."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "背（せ）が高（たか）くて、とても面白（おもしろ）くて優（やさ）しい人（ひと）です。",
              "vi": "Dáng người cao, tính tình rất hài hước và hiền lành."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "親切（しんせつ）で、スポーツが上手（じょうず）な友達（ともだち）です。",
              "vi": "Là người bạn tốt bụng và chơi thể thao rất giỏi."
            }
          ]
        },
        {
          "id": "p11-fq2",
          "qJp": "毎晩（まいばん）、寝（ね）る前（まえ）に何（なに）をしていますか。",
          "qVi": "Mỗi tối trước khi đi ngủ, bạn thường làm gì?",
          "targetGrammar": "Bài 11 · V-る前に, ～ています",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "スマートフォンを見（み）ています。",
              "vi": "Tôi xem điện thoại."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "毎晩（まいばん）寝（ね）る前（まえ）に、歯（は）を磨（みが）いてから、日本語（にほんご）の日記（にっき）を書（か）いています。",
              "vi": "Mỗi tối trước khi ngủ, sau khi đánh răng thì tôi viết nhật ký bằng tiếng Nhật."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "温（あたた）かいお茶（ちゃ）を飲（の）んで、音楽（おんがく）を聞（き）いています。",
              "vi": "Tôi uống trà ấm và nghe nhạc."
            }
          ]
        }
      ]
    }
  },
  {
    "id": "p12",
    "title": "Đề 12 (P12) · Thói quen sinh hoạt của anh Kobayashi",
    "shortTitle": "小林さんの健康生活",
    "focusGrammar": "Bài 11 · 前は～が今は～, ～たり～たり, ～ています",
    "badge": "Đề P12 · Bài 11",
    "katakanaWords": [
      "ジュース",
      "サラダ",
      "ジム",
      "スポーツ"
    ],
    "reading": {
      "title": "「小林（こばやし）さんの健康（けんこう）生活（せいかつ）」",
      "passageJp": "小林（こばやし）さんは毎朝（まいあさ）7時（じ）に起（お）きて、野菜（やさい）のジュースを飲（の）みます。前（まえ）は朝（あさ）ごはんをあまり食（た）べませんでしたが、今（いま）はパンやサラダをたくさん食（た）べています。会社（かいしゃ）の帰（かえ）りに1週間（しゅうかん）に2回（かい）ジムへ行（い）って、走（はし）ったり泳（およ）いだりします。夜（よる）は11時（じ）までに寝（ね）ています。体（からだ）の調子（ちょうし）がとても良（よ）くなりました。",
      "passageVi": "Anh Kobayashi mỗi sáng thức dậy lúc 7 giờ và uống nước ép rau củ. Trước đây anh ít khi ăn sáng, nhưng bây giờ anh ăn nhiều bánh mì và salad. Trên đường từ công ty về, mỗi tuần anh đi phòng tập gym 2 lần, chạy bộ và bơi lội... Buổi tối anh đi ngủ trước 11 giờ. Sức khỏe của anh đã trở nên rất tốt.",
      "underlines": [
        "食（た）べませんでしたが、",
        "食（た）べています。",
        "走（はし）ったり",
        "泳（およ）いだりします。",
        "寝（ね）ています。",
        "良（よ）くなりました。"
      ],
      "vocabNotes": [
        {
          "word": "体（からだ）の調子（ちょうし）",
          "reading": "からだのちょうし",
          "meaning": "Tình trạng sức khỏe"
        },
        {
          "word": "帰（かえ）りに",
          "reading": "かえりに",
          "meaning": "Trên đường về"
        }
      ],
      "questions": [
        {
          "id": "p12-rq1",
          "qJp": "小林（こばやし）さんは前（まえ）と今（いま）で、朝（あさ）ごはんがどう変（か）わりましたか。",
          "qVi": "Anh Kobayashi trước đây và bây giờ bữa sáng thay đổi như thế nào?",
          "targetGrammar": "Bài 11 · 前は～が、今は～",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "前（まえ）はあまり食（た）べませんでしたが、今（いま）はたくさん食（た）べています。",
              "vi": "Trước đây ít ăn, nhưng bây giờ ăn nhiều."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "前（まえ）は食（た）べませんでしたが、今（いま）は毎朝（まいあさ）パンやサラダをたくさん食（た）べています。",
              "vi": "Trước đây không ăn, nhưng bây giờ mỗi sáng ăn nhiều bánh mì và salad."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "今（いま）は毎朝（まいあさ）きちんと食（た）べています。",
              "vi": "Bây giờ mỗi sáng đều ăn uống đầy đủ."
            }
          ]
        },
        {
          "id": "p12-rq2",
          "qJp": "小林（こばやし）さんはジムでどんなことをしますか。",
          "qVi": "Anh Kobayashi ở phòng tập gym làm những việc gì?",
          "targetGrammar": "Bài 11 · ～たり～たりします",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "走（はし）ったり泳（およ）いだりします。",
              "vi": "Anh ấy chạy bộ, bơi lội..."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "会社（かいしゃ）の帰（かえ）りに1週間（しゅうかん）に2回（かい）ジムへ行（い）って、走（はし）ったり泳（およ）いだりします。",
              "vi": "Trên đường đi làm về, mỗi tuần 2 lần anh ấy đến phòng gym chạy bộ và bơi lội."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "運動（うんどう）をして汗（あせ）を流（なが）します。",
              "vi": "Anh ấy tập thể thao để rèn luyện."
            }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "キムさん",
        "scenarioTitle": "キムさんの買い物",
        "timelineHint": "昨日（きのう）",
        "panels": [
          {
            "stepNumber": 1,
            "characterLabels": [
              "キム"
            ],
            "actionDescJp": "エレベーターに乗（の）って4階（かい）へ行（い）きました。",
            "actionDescVi": "Đi thang máy lên tầng 4.",
            "sceneType": "walk",
            "location": "デパートのエレベーター",
            "iconName": "ArrowUpCircle",
            "detailHint": "Đi thang máy lên lầu"
          },
          {
            "stepNumber": 2,
            "characterLabels": [
              "キム",
              "店員"
            ],
            "actionDescJp": "店員（てんいん）さんと一緒（いっしょ）にネクタイを選（えら）びました。",
            "actionDescVi": "Cùng nhân viên chọn chiếc cà vạt đẹp.",
            "sceneType": "shop",
            "location": "紳士服売り場",
            "iconName": "ShoppingBag",
            "detailHint": "Chọn cà vạt"
          },
          {
            "stepNumber": 3,
            "characterLabels": [
              "キム",
              "店員"
            ],
            "actionDescJp": "きれいにプレゼントを包（つつ）んでもらいました。",
            "actionDescVi": "Nhờ nhân viên gói hộp quà thật đẹp.",
            "sceneType": "gift",
            "location": "レジカウンター",
            "iconName": "Gift",
            "detailHint": "Gói hộp quà tặng"
          }
        ],
        "question": {
          "id": "p12-q1",
          "qJp": "キムさんは昨日（きのう）デパートで何（なに）をしましたか。",
          "qVi": "Hôm qua bạn Kim đã làm những gì ở trung tâm thương mại?",
          "targetGrammar": "Bài 11: Nối câu thể て",
          "answers": [
            {
              "level": "basic",
              "label": "Cách 1: Thể て nối câu",
              "jp": "エレベーターで4階（かい）へ行（い）って、ネクタイを選（えら）んで、プレゼントを買（か）いました。",
              "vi": "Đi thang máy lên tầng 4, chọn cà vạt, rồi mua món quà."
            },
            {
              "level": "expanded",
              "label": "Cách 2: Thể たり...たり",
              "jp": "店員（てんいん）さんとネクタイを選（えら）んだり、プレゼントを包（つつ）んでもらったりしました。",
              "vi": "Đã cùng nhân viên chọn cà vạt, nhờ gói quà..."
            },
            {
              "level": "alt",
              "label": "Cách 3: Chi tiết điểm 10",
              "jp": "父（ちち）の誕生日（たんじょうび）プレゼントを買（か）いました。ネクタイを選（えら）んでから、きれいにラッピングしてもらいました。",
              "vi": "Đã mua quà sinh nhật cho bố. Sau khi chọn cà vạt thì nhờ nhân viên gói thật đẹp."
            }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "p12-fq1",
          "qJp": "父（ちち）の日（ひ）や誕生日（たんじょうび）に、お父（とう）さんに何（なに）をあげましたか。",
          "qVi": "Vào ngày của bố hoặc ngày sinh nhật, bạn đã tặng gì cho bố?",
          "targetGrammar": "Bài 08 · [Người] に [Vật] をあげました",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "ネクタイをあげました。",
              "vi": "Tôi đã tặng chiếc cà vạt."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "お父（とう）さんの誕生日（たんじょうび）に、青（あお）いネクタイとお酒（さけ）を買（か）ってあげました。",
              "vi": "Vào sinh nhật bố, tôi mua tặng bố chiếc cà vạt màu xanh và chai rượu."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "新（あたら）しいシャツをプレゼントしました。",
              "vi": "Tôi đã tặng chiếc áo sơ mi mới."
            }
          ]
        },
        {
          "id": "p12-fq2",
          "qJp": "道（みち）がわからないとき、どうしますか。",
          "qVi": "Khi bị lạc đường hoặc không biết đường, bạn làm thế nào?",
          "targetGrammar": "Bài 11 · ～とき、どうしますか",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "交番（こうばん）の人（ひと）に聞（き）きます。",
              "vi": "Tôi hỏi chú cảnh sát ở bốt cảnh sát."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "道（みち）がわからないとき、スマートフォンで地図（ちず）を見（み）たり、近（ちか）くの人（ひと）に聞（き）いたりします。",
              "vi": "Khi không biết đường, tôi xem bản đồ trên điện thoại hoặc hỏi người gần đó."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "駅（えき）の人（ひと）や店（みせ）の人（ひと）に質問（しつもん）します。",
              "vi": "Tôi hỏi nhân viên nhà ga hoặc nhân viên cửa hàng."
            }
          ]
        }
      ]
    }
  },
  {
    "id": "p13",
    "title": "Đề 13 (P13) · Chuyến đi vườn thú của anh Ito",
    "shortTitle": "伊藤さんの動物園ツアー",
    "focusGrammar": "Bài 10 · 見えます, ～ないでください, ～てから",
    "badge": "Đề P13 · Bài 10",
    "katakanaWords": [
      "バス",
      "チケット",
      "アイスクリーム",
      "カメラ"
    ],
    "reading": {
      "title": "「伊藤（いとう）さんの動物園（どうぶつえん）ツアー」",
      "passageJp": "伊藤（いとう）さんは日曜日（にちようび）、家族（かぞく）と一緒（いっしょ）に動物園（どうぶつえん）へ行（い）きました。駅（えき）からバスに乗（の）って、20分（ぷん）くらいで着（つ）きました。入口（いりぐち）でチケットを買（か）ってから、中（なか）に入（はい）りました。大（おお）きいゾウやかわいいパンダが見（み）えました。看板（かんばん）に「動物（どうぶつ）に食（た）べ物（もの）をやらないでください」と書（か）いてありました。帰（かえ）りにみんなでおいしいアイスクリームを食（た）べました。",
      "passageVi": "Anh Ito vào Chủ nhật đã cùng gia đình đi vườn thú. Từ ga lên xe buýt, mất khoảng 20 phút là đến nơi. Sau khi mua vé ở lối vào thì bước vào bên trong. Có thể nhìn thấy những chú voi to lớn và gấu trúc dễ thương. Trên biển báo có ghi 'Xin đừng cho động vật ăn'. Lúc về, mọi người cùng ăn kem rất ngon.",
      "underlines": [
        "乗（の）って、",
        "買（か）ってから、",
        "入（はい）りました。",
        "見（み）えました。",
        "やらないでください",
        "食（た）べました。"
      ],
      "vocabNotes": [
        {
          "word": "看板（かんばん）",
          "reading": "かんばん",
          "meaning": "Biển hiệu, biển báo"
        },
        {
          "word": "やる（やります）",
          "meaning": "Cho (động vật ăn, tưới cây)"
        }
      ],
      "questions": [
        {
          "id": "p13-rq1",
          "qJp": "伊藤（いとう）さんは動物園（どうぶつえん）でどんな動物（どうぶつ）を見（み）ましたか。",
          "qVi": "Anh Ito ở vườn thú đã nhìn thấy những con vật nào?",
          "targetGrammar": "Bài 10 · ～が見えました",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "大（おお）きいゾウやかわいいパンダを見（み）ました。",
              "vi": "Anh ấy thấy voi to và gấu trúc dễ thương."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "大（おお）きいゾウやかわいいパンダが見（み）えて、写真（しゃしん）を撮（と）りました。",
              "vi": "Anh ấy nhìn thấy voi to và gấu trúc dễ thương, rồi chụp ảnh."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "ゾウとパンダです。",
              "vi": "Là voi và gấu trúc."
            }
          ]
        },
        {
          "id": "p13-rq2",
          "qJp": "看板（かんばん）には何（なん）と書（か）いてありましたか。",
          "qVi": "Trên biển báo có ghi chữ gì?",
          "targetGrammar": "Bài 10 · ～ないでくださいと書いてありました",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "「動物（どうぶつ）に食（た）べ物（もの）をやらないでください」と書（か）いてありました。",
              "vi": "Có ghi: 'Xin đừng cho động vật ăn'."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "看板（かんばん）に「動物（どうぶつ）に食（た）べ物（もの）をやらないでください」と大（おお）きく書（か）いてありました。",
              "vi": "Trên biển báo có ghi chữ rất to: 'Xin đừng cho động vật ăn'."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "動物（どうぶつ）に餌（えさ）をあげないでくださいということです。",
              "vi": "Nghĩa là xin đừng cho động vật đồ ăn."
            }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "小林（こばやし）さん",
        "scenarioTitle": "小林さんの映画の日",
        "timelineHint": "先週（せんしゅう）の日曜日（にちようび）",
        "panels": [
          {
            "stepNumber": 1,
            "characterLabels": [
              "こばやし",
              "友達"
            ],
            "actionDescJp": "映画館（えいがかん）の前（まえ）で友達（ともだち）と会（あ）いました。",
            "actionDescVi": "Gặp gỡ bạn bè trước rạp chiếu phim.",
            "sceneType": "meet",
            "location": "映画館前",
            "iconName": "Users",
            "detailHint": "Gặp bạn trước rạp"
          },
          {
            "stepNumber": 2,
            "characterLabels": [
              "こばやし"
            ],
            "actionDescJp": "チケットとポップコーンを買（か）いました。",
            "actionDescVi": "Mua vé xem phim và bắp rang bơ.",
            "sceneType": "shop",
            "location": "売店",
            "iconName": "Film",
            "detailHint": "Mua vé và bắp rang"
          },
          {
            "stepNumber": 3,
            "characterLabels": [
              "こばやし",
              "友達"
            ],
            "actionDescJp": "大（おお）きなスクリーンで映画（えいが）を見（み）ました。",
            "actionDescVi": "Xem phim trên màn hình lớn cùng bạn bè.",
            "sceneType": "cinema",
            "location": "シアター",
            "iconName": "Tv",
            "detailHint": "Thưởng thức bộ phim"
          }
        ],
        "question": {
          "id": "p13-q1",
          "qJp": "小林（こばやし）さんは先週（せんしゅう）の日曜日（にちようび）に何（なに）をしましたか。",
          "qVi": "Chủ Nhật tuần trước anh Kobayashi đã làm những gì?",
          "targetGrammar": "Bài 11: Nối câu thể て",
          "answers": [
            {
              "level": "basic",
              "label": "Cách 1: Thể て nối câu",
              "jp": "友達（ともだち）に会（あ）って、ポップコーンを買（か）って、映画（えいが）を見（み）ました。",
              "vi": "Gặp bạn bè, mua bắp rang bơ, rồi xem phim."
            },
            {
              "level": "expanded",
              "label": "Cách 2: Thể たり...たり",
              "jp": "友達（ともだち）と映画（えいが）を見（み）たり、ポップコーンを食（た）べたりしました。",
              "vi": "Đã xem phim cùng bạn, ăn bắp rang bơ..."
            },
            {
              "level": "alt",
              "label": "Cách 3: Trình tự chi tiết",
              "jp": "映画館（えいがかん）の前（まえ）で友達（ともだち）と待（ま）ち合（あ）わせしました。それからアクション映画（えいが）を見（み）て、とても楽（たの）しかったです。",
              "vi": "Đã hẹn gặp bạn trước rạp chiếu phim. Sau đó xem phim hành động, rất là vui."
            }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "p13-fq1",
          "qJp": "あなたの部屋（へや）の窓（まど）から何（なに）が見（み）えますか。",
          "qVi": "Từ cửa sổ phòng bạn có thể nhìn thấy những gì?",
          "targetGrammar": "Bài 10 · [Danh từ] が見えます",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "大（おお）きい木（き）が見（み）えます。",
              "vi": "Có thể nhìn thấy cây lớn."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "部屋（へや）の窓（まど）から公園（こうえん）の木（き）や、道路（どうろ）を走（はし）る車（くるま）がきれいに見（み）えます。",
              "vi": "Từ cửa sổ phòng có thể thấy rõ những hàng cây công viên và xe chạy trên đường."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "静（しず）かな道（みち）が見（み）えます。",
              "vi": "Có thể nhìn thấy con đường yên tĩnh."
            }
          ]
        },
        {
          "id": "p13-fq2",
          "qJp": "日曜日（にちようび）はたいてい何（なに）をしたり何（なに）をしたりしますか。",
          "qVi": "Vào ngày Chủ nhật, bạn thường làm những việc gì?",
          "targetGrammar": "Bài 11 · ～たり～たりします",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "買（か）い物（もの）をしたり、テレビを見（み）たりします。",
              "vi": "Tôi mua sắm, xem tivi..."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "日曜日（にちようび）は部屋（へや）を掃除（そうじ）したり洗濯（せんたく）をしたりして、午後（ごご）は友達（ともだち）とカフェへ行（い）きます。",
              "vi": "Chủ nhật tôi dọn dẹp phòng, giặt quần áo... rồi buổi chiều đi cà phê với bạn."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "家（いえ）で本（ほん）を読（よ）んだり、料理（りょうり）を作（つく）ったりします。",
              "vi": "Ở nhà tôi đọc sách, nấu ăn..."
            }
          ]
        }
      ]
    }
  },
  {
    "id": "p14",
    "title": "Đề 14 (P14) · Việc học tiếng Nhật của bạn Maria",
    "shortTitle": "マリアさんの日本語の勉強",
    "focusGrammar": "Bài 09 · 趣味は～ことです, ～ことができます, ～たり～たり",
    "badge": "Đề P14 · Bài 09",
    "katakanaWords": [
      "アニメ",
      "クラスメイト",
      "ノート",
      "カラオケ"
    ],
    "reading": {
      "title": "「マリアさんの日本語（にほんご）の勉強（べんきょう）」",
      "passageJp": "マリアさんの趣味（しゅみ）は日本（にほん）のアニメを見（み）ることです。毎晩（まいばん）宿題（しゅくだい）をしてから、アニメを1時間（じかん）見（み）ています。わからない言葉（ことば）があるとき、辞書（じしょ）で調（しら）べたり、ノートに書（か）いたりします。今（いま）はひらがなとカタカナを全部（ぜんぶ）読（よ）むことができます。週末（しゅうまつ）はクラスメイトとカラオケへ行（い）って、日本語（にほんご）の歌（うた）を歌（うた）っています。",
      "passageVi": "Sở thích của Maria là xem phim hoạt hình Nhật Bản. Mỗi tối sau khi làm bài tập, bạn xem anime 1 tiếng. Khi có từ không hiểu, bạn tra từ điển hoặc viết vào vở ghi... Bây giờ bạn có thể đọc được toàn bộ chữ Hiragana và Katakana. Cuối tuần bạn đi hát karaoke cùng bạn cùng lớp và hát những bài hát tiếng Nhật.",
      "underlines": [
        "見（み）ることです。",
        "宿題（しゅくだい）をしてから、",
        "見（み）ています。",
        "あるとき、",
        "調（しら）べたり、",
        "書（か）いたりします。",
        "読（よ）むことができます。"
      ],
      "vocabNotes": [
        {
          "word": "言葉（ことば）",
          "reading": "ことば",
          "meaning": "Từ vựng, từ ngữ"
        },
        {
          "word": "調（しら）べます",
          "reading": "しらべます",
          "meaning": "Tra cứu, tìm kiếm"
        }
      ],
      "questions": [
        {
          "id": "p14-rq1",
          "qJp": "マリアさんはわからない言葉（ことば）があるとき、どうしますか。",
          "qVi": "Maria khi có từ không hiểu thì làm như thế nào?",
          "targetGrammar": "Bài 11 · ～とき, ～たり～たりします",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "辞書（じしょ）で調（しら）べたり、ノートに書（か）いたりします。",
              "vi": "Bạn ấy tra từ điển, ghi vào vở..."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "わからない言葉（ことば）があるとき、辞書（じしょ）で調（しら）べてノートにメモします。",
              "vi": "Khi có từ không hiểu, bạn ấy tra từ điển rồi ghi chú lại vào vở."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "辞書（じしょ）を使（つか）って調（しら）べます。",
              "vi": "Bạn ấy dùng từ điển để tra cứu."
            }
          ]
        },
        {
          "id": "p14-rq2",
          "qJp": "マリアさんは週末（しゅうまつ）、クラスメイトと何（なに）をしますか。",
          "qVi": "Maria vào cuối tuần làm gì cùng bạn cùng lớp?",
          "targetGrammar": "Bài 11 · ～ています",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "カラオケへ行（い）って、日本語（にほんご）の歌（うた）を歌（うた）っています。",
              "vi": "Bạn ấy đi hát karaoke và hát bài hát tiếng Nhật."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "週末（しゅうまつ）はクラスメイトと一緒（いっしょ）にカラオケへ行（い）って楽（たの）しく歌（うた）います。",
              "vi": "Cuối tuần bạn ấy cùng bạn cùng lớp đi karaoke và hát rất vui vẻ."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "カラオケで歌（うた）を歌（うた）います。",
              "vi": "Bạn ấy hát tại quán karaoke."
            }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "ナムさん",
        "scenarioTitle": "ナムさんの図書館での一日",
        "timelineHint": "昨日（きのう）",
        "panels": [
          {
            "stepNumber": 1,
            "characterLabels": [
              "ナム"
            ],
            "actionDescJp": "受付（うけつけ）でカードを作（つく）って入（はい）りました。",
            "actionDescVi": "Làm thủ tục thẻ tại quầy lễ tân rồi vào trong.",
            "sceneType": "study",
            "location": "図書館受付",
            "iconName": "CreditCard",
            "detailHint": "Xuất trình thẻ sinh viên"
          },
          {
            "stepNumber": 2,
            "characterLabels": [
              "ナム"
            ],
            "actionDescJp": "棚（たな）から本（ほん）を探（さが）して読（よ）みました。",
            "actionDescVi": "Tìm sách trên kệ và ngồi đọc.",
            "sceneType": "study",
            "location": "書架コーナー",
            "iconName": "BookOpen",
            "detailHint": "Tìm và đọc sách"
          },
          {
            "stepNumber": 3,
            "characterLabels": [
              "ナム"
            ],
            "actionDescJp": "コピー機（き）で資料（しりょう）をコピーしました。",
            "actionDescVi": "Photo tài liệu học tập bằng máy photocopy.",
            "sceneType": "study",
            "location": "コピーコーナー",
            "iconName": "Printer",
            "detailHint": "Photo tài liệu"
          }
        ],
        "question": {
          "id": "p14-q1",
          "qJp": "ナムさんは昨日（きのう）図書館（としょかん）で何（なに）をしましたか。",
          "qVi": "Hôm qua bạn Nam đã làm những gì ở thư viện?",
          "targetGrammar": "Bài 11: Nối câu thể て",
          "answers": [
            {
              "level": "basic",
              "label": "Cách 1: Thể て",
              "jp": "受付（うけつけ）へ行（い）って、本（ほん）を読（よ）んで、コピーをしました。",
              "vi": "Đến quầy lễ tân, đọc sách, rồi photocopy."
            },
            {
              "level": "expanded",
              "label": "Cách 2: Thể たり...たり",
              "jp": "図書館（としょかん）で本（ほん）を読（よ）んだり、資料（しりょう）をコピーしたりしました。",
              "vi": "Đã đọc sách ở thư viện, photo tài liệu..."
            },
            {
              "level": "alt",
              "label": "Cách 3: Chi tiết điểm cao",
              "jp": "学生証（がくせいしょう）を見（み）せてから本（ほん）を探（さが）して読（よ）みました。それからコピー機（き）でコピーしました。",
              "vi": "Sau khi xuất trình thẻ sinh viên thì tìm đọc sách. Tiếp đó photo tài liệu bằng máy photo."
            }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "p14-fq1",
          "qJp": "あなたは1か月（げつ）に何冊（なんさつ）くらい本（ほん）を読（よ）みますか。",
          "qVi": "Một tháng bạn đọc khoảng mấy quyển sách?",
          "targetGrammar": "Bài 09 · 1か月に〜冊",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "1冊（さつ）か2冊（さつ）読（よ）みます。",
              "vi": "Tôi đọc khoảng 1 hoặc 2 quyển."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "忙（いそが）しいですが、1か月（げつ）に2冊（さつ）くらい日本語（にほんご）の本（ほん）を読（よ）んでいます。",
              "vi": "Tuy bận nhưng một tháng tôi đọc khoảng 2 quyển sách tiếng Nhật."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "あまり読（よ）みません。1か月（げつ）に1冊（さつ）くらいです。",
              "vi": "Tôi ít khi đọc, khoảng 1 quyển mỗi tháng."
            }
          ]
        },
        {
          "id": "p14-fq2",
          "qJp": "頭（あたま）が痛（いた）いとき、どうしますか。",
          "qVi": "Khi bị đau đầu, bạn làm thế nào?",
          "targetGrammar": "Bài 11 · ～とき、どうしますか",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "薬（くすり）を飲（の）んで寝（ね）ます。",
              "vi": "Tôi uống thuốc rồi đi ngủ."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "頭（あたま）が痛（いた）いとき、薬（くすり）を飲（の）んでから、静（しず）かな部屋（へや）でゆっくり休（やす）みます。",
              "vi": "Khi đau đầu, sau khi uống thuốc tôi nghỉ ngơi trong căn phòng yên tĩnh."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "仕事（しごと）や勉強（べんきょう）を休（やす）んで早（はや）く寝（ね）ます。",
              "vi": "Tôi xin nghỉ làm/học và ngủ sớm."
            }
          ]
        }
      ]
    }
  },
  {
    "id": "p15",
    "title": "Đề 15 (P15) · Chuyến mua sắm của chị Watanabe",
    "shortTitle": "渡辺さんのデパートでの買い物",
    "focusGrammar": "Bài 07 · ～てから, ～たり～たり, ～に入れます",
    "badge": "Đề P15 · Bài 07",
    "katakanaWords": [
      "デパート",
      "エレベーター",
      "レストラン",
      "シャツ"
    ],
    "reading": {
      "title": "「渡辺（わたなべ）さんのデパートでの買（か）い物（もの）」",
      "passageJp": "渡辺（わたなべ）さんは昨日（きのう）、友達（ともだち）と一緒（いっしょ）に大（おお）きいデパートへ行（い）きました。エレベーターで3階（かい）へ行（い）って、服（ふく）を見（み）ました。白（しろ）くてきれいなシャツを買（か）ってから、5階（かい）のレストランへ行（い）きました。レストランで天（てん）ぷらを食（た）べたり、お茶（ちゃ）を飲（の）んだりしました。店員（てんいん）さんはとても親切（しんせつ）でした。買（か）い物（もの）袋（ぶくろ）を車（くるま）に入（い）れて、夕方（ゆうがた）家（いえ）に帰（かえ）りました。",
      "passageVi": "Chị Watanabe hôm qua đã cùng bạn đi đến một trung tâm thương mại lớn. Đi thang máy lên tầng 3 và xem quần áo. Sau khi mua chiếc áo sơ mi trắng đẹp thì chị lên nhà hàng ở tầng 5. Ở nhà hàng, chị ăn món tempura, uống trà... Nhân viên bán hàng rất thân thiện. Chị để các túi đồ mua sắm vào xe rồi chiều tối trở về nhà.",
      "underlines": [
        "3階（かい）へ行（い）って、",
        "買（か）ってから、",
        "食（た）べたり、",
        "飲（の）んだりしました。",
        "車（くるま）に入（い）れて、",
        "帰（かえ）りました。"
      ],
      "vocabNotes": [
        {
          "word": "天（てん）ぷら",
          "reading": "てんぷら",
          "meaning": "Món tempura chiên giòn"
        },
        {
          "word": "店員（てんいん）",
          "reading": "てんいん",
          "meaning": "Nhân viên bán hàng"
        }
      ],
      "questions": [
        {
          "id": "p15-rq1",
          "qJp": "渡辺（わたなべ）さんは3階（かい）で何（なに）を買（か）いましたか。",
          "qVi": "Chị Watanabe đã mua gì ở tầng 3?",
          "targetGrammar": "Bài 04 & 08 · Tính từ + 名詞",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "白（しろ）くてきれいなシャツを買（か）いました。",
              "vi": "Chị ấy mua một chiếc áo sơ mi trắng đẹp."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "3階（かい）の服（ふく）売（う）り場（ば）で、白（しろ）くてきれいなシャツを買（か）いました。",
              "vi": "Ở quầy quần áo tầng 3, chị ấy đã mua chiếc sơ mi trắng đẹp."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "きれいな白いシャツです。",
              "vi": "Là chiếc áo sơ mi trắng đẹp."
            }
          ]
        },
        {
          "id": "p15-rq2",
          "qJp": "レストランでどんなことをしましたか。",
          "qVi": "Ở nhà hàng, chị Watanabe đã làm những việc gì?",
          "targetGrammar": "Bài 11 · ～たり～たりしました",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "天（てん）ぷらを食（た）べたり、お茶（ちゃ）を飲（の）んだりしました。",
              "vi": "Chị ấy ăn món tempura, uống trà..."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "5階（かい）のレストランで友達（ともだち）と天（てん）ぷらを食（た）べたりお茶（ちゃ）を飲（の）んだりしました。",
              "vi": "Ở nhà hàng tầng 5, chị ấy cùng bạn ăn tempura và uống trà."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "おいしい天（てん）ぷらを食（た）べました。",
              "vi": "Chị ấy đã ăn món tempura ngon."
            }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "加藤（かとう）さん",
        "scenarioTitle": "加藤さんのパーティー準備",
        "timelineHint": "昨日（きのう）",
        "panels": [
          {
            "stepNumber": 1,
            "characterLabels": [
              "かとう"
            ],
            "actionDescJp": "ケーキ屋（や）でバースデーケーキを買（か）いました。",
            "actionDescVi": "Mua bánh kem sinh nhật ở tiệm bánh.",
            "sceneType": "shop",
            "location": "ケーキ屋",
            "iconName": "Cake",
            "detailHint": "Mua bánh sinh nhật"
          },
          {
            "stepNumber": 2,
            "characterLabels": [
              "かとう",
              "友達"
            ],
            "actionDescJp": "部屋（へや）に風船（ふうせん）を飾（かざ）って準備（じゅんび）しました。",
            "actionDescVi": "Trang trí bóng bay trong phòng.",
            "sceneType": "party",
            "location": "パーティー会場",
            "iconName": "PartyPopper",
            "detailHint": "Trang trí phòng tiệc"
          },
          {
            "stepNumber": 3,
            "characterLabels": [
              "かとう",
              "主役の友達"
            ],
            "actionDescJp": "友達（ともだち）にプレゼントを渡（わた）してお祝（いわ）いしました。",
            "actionDescVi": "Tặng quà và chúc mừng sinh nhật bạn.",
            "sceneType": "gift",
            "location": "部屋",
            "iconName": "Gift",
            "detailHint": "Tặng quà chúc mừng"
          }
        ],
        "question": {
          "id": "p15-q1",
          "qJp": "加藤（かとう）さんは昨日（きのう）何（なに）をしましたか。",
          "qVi": "Hôm qua anh Kato đã làm những gì?",
          "targetGrammar": "Bài 11: Nối câu thể て",
          "answers": [
            {
              "level": "basic",
              "label": "Cách 1: Thể て nối chuỗi",
              "jp": "ケーキを買（か）って、部屋（へや）を飾（かざ）って、プレゼントをあげました。",
              "vi": "Mua bánh kem, trang trí phòng, rồi tặng quà."
            },
            {
              "level": "expanded",
              "label": "Cách 2: Thể たり...たり",
              "jp": "ケーキを買（か）ったり、部屋（へや）に風船（ふうせん）を飾（かざ）ったりしました。",
              "vi": "Đã mua bánh kem, trang trí bóng bay trong phòng..."
            },
            {
              "level": "alt",
              "label": "Cách 3: Trình tự chi tiết",
              "jp": "友達（ともだち）の誕生日のためにケーキを買（か）いました。そして部屋（へや）を飾（かざ）って、みんなでお祝（いわ）いしました。",
              "vi": "Đã mua bánh kem cho sinh nhật bạn. Sau đó trang trí phòng và mọi người cùng chúc mừng."
            }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "p15-fq1",
          "qJp": "友達（ともだち）の誕生日（たんじょうび）に、どんなプレゼントをあげましたか。",
          "qVi": "Vào sinh nhật bạn bè, bạn đã tặng món quà gì?",
          "targetGrammar": "Bài 08 · [Người] に [Vật] をあげました",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "かわいいペンとお菓子（かし）をあげました。",
              "vi": "Tôi đã tặng cây bút dễ thương và bánh kẹo."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "友達（ともだち）の誕生日（たんじょうび）に、きれいなノートと好（す）きなチョコレートを買（か）ってあげました。",
              "vi": "Vào sinh nhật bạn, tôi mua tặng bạn quyển vở đẹp và sô-cô-la bạn thích."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "本（ほん）をプレゼントしました。",
              "vi": "Tôi đã tặng một cuốn sách."
            }
          ]
        },
        {
          "id": "p15-fq2",
          "qJp": "眠（ねむ）いとき、どうしますか。",
          "qVi": "Khi cảm thấy buồn ngủ, bạn làm thế nào?",
          "targetGrammar": "Bài 11 · ～とき、どうしますか",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "コーヒーを飲（の）みます。",
              "vi": "Tôi uống cà phê."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "勉強（べんきょう）のときに眠（ねむ）いとき、冷（つめ）たい水（みず）で顔（かお）を洗（あら）ったりコーヒーを飲（の）んだりします。",
              "vi": "Khi buồn ngủ lúc đang học, tôi rửa mặt bằng nước lạnh hoặc uống cà phê."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "少（すこ）し散歩（さんぽ）をします。",
              "vi": "Tôi đi dạo một chút."
            }
          ]
        }
      ]
    }
  },
  {
    "id": "p16",
    "title": "Đề 16 (P16) · Chuyến đi biển mùa hè của anh Nakamura",
    "shortTitle": "中村さんの夏の海旅行",
    "focusGrammar": "Bài 06 · So sánh より, ～たり～たり, ～ました",
    "badge": "Đề P16 · Bài 06",
    "katakanaWords": [
      "ホテル",
      "カメラ",
      "ジュース",
      "レストラン"
    ],
    "reading": {
      "title": "「中村（なかむら）さんの夏（なつ）の海（うみ）旅行（りょこう）」",
      "passageJp": "中村（なかむら）さんは先月（せんげつ）、友達（ともだち）と電車（でんしゃ）に乗（の）って海（うみ）へ行（い）きました。海（うみ）の近（ちか）くのホテルに泊（と）まりました。朝（あさ）は青（あお）い海（うみ）で泳（およ）いだり、写真（しゃしん）を撮（と）ったりしました。昼（ひる）ごはんは海（うみ）の近（ちか）くのレストランで新（あたら）しい魚（さかな）を食（た）べました。東京（とうきょう）より涼（すず）しくて、空気（くうき）がとてもきれいでした。新（あたら）しいカメラで写真（しゃしん）をたくさん撮（と）りました。",
      "passageVi": "Anh Nakamura tháng trước đã cùng bạn bè đi tàu điện về vùng biển. Họ trọ tại một khách sạn gần biển. Buổi sáng bơi ở biển xanh, chụp ảnh... Bữa trưa ăn cá tươi ở nhà hàng ven biển. Ở đó mát mẻ hơn Tokyo và không khí rất trong lành. Anh chụp rất nhiều ảnh bằng chiếc máy ảnh mới.",
      "underlines": [
        "乗（の）って、",
        "行（い）きました。",
        "泳（およ）いだり、",
        "撮（と）ったりしました。",
        "東京（とうきょう）より涼（すず）しくて、",
        "撮（と）りました。"
      ],
      "vocabNotes": [
        {
          "word": "泊（と）まります",
          "reading": "とまります",
          "meaning": "Trọ lại, nghỉ đêm"
        },
        {
          "word": "涼（すず）しい",
          "reading": "すずしい",
          "meaning": "Mát mẻ"
        }
      ],
      "questions": [
        {
          "id": "p16-rq1",
          "qJp": "中村（なかむら）さんは海（うみ）でどんなことをしましたか。",
          "qVi": "Anh Nakamura ở biển đã làm những việc gì?",
          "targetGrammar": "Bài 11 · ～たり～たりしました",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "海（うみ）で泳（およ）いだり、写真（しゃしん）を撮（と）ったりしました。",
              "vi": "Anh ấy bơi ở biển, chụp ảnh..."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "朝（あさ）は青（あお）い海（うみ）で泳（およ）いだり、新（あたら）しいカメラで写真（しゃしん）をたくさん撮（と）ったりしました。",
              "vi": "Buổi sáng anh ấy bơi ở biển xanh và chụp nhiều ảnh bằng chiếc máy ảnh mới."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "泳（およ）いで、おいしい魚（さかな）を食（た）べました。",
              "vi": "Anh ấy bơi lội và ăn cá ngon."
            }
          ]
        },
        {
          "id": "p16-rq2",
          "qJp": "海（うみ）の町（まち）は東京（とうきょう）と比（くら）べてどうでしたか。",
          "qVi": "Thị trấn ven biển so với Tokyo thì như thế nào?",
          "targetGrammar": "Bài 06 · So sánh AよりBのほうが",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "東京（とうきょう）より涼（すず）しくて、空気（くうき）がきれいです。",
              "vi": "Mát mẻ hơn Tokyo và không khí trong lành."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "東京（とうきょう）より涼（すず）しくて、空気（くうき）がとてもきれいでした。",
              "vi": "Nơi đó mát hơn Tokyo và không khí thì rất sạch sẽ trong lành."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "とても涼（すず）しかったです。",
              "vi": "Rất là mát mẻ."
            }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "吉田（よしだ）さん",
        "scenarioTitle": "吉田さんの一日",
        "timelineHint": "昨日（きのう）",
        "panels": [
          {
            "stepNumber": 1,
            "characterLabels": [
              "よしだ"
            ],
            "actionDescJp": "電車（でんしゃ）に乗（の）って会社（かいしゃ）へ行（い）きました。",
            "actionDescVi": "Đi tàu điện đến công ty.",
            "sceneType": "bus",
            "location": "駅のホーム",
            "iconName": "Train",
            "detailHint": "Đi tàu điện đi làm"
          },
          {
            "stepNumber": 2,
            "characterLabels": [
              "よしだ",
              "同僚"
            ],
            "actionDescJp": "会議室（かいぎしつ）でミーティングをしました。",
            "actionDescVi": "Họp bàn công việc trong phòng họp.",
            "sceneType": "study",
            "location": "会議室",
            "iconName": "Users",
            "detailHint": "Họp bàn công việc"
          },
          {
            "stepNumber": 3,
            "characterLabels": [
              "よしだ"
            ],
            "actionDescJp": "パソコンでプログラムを書（か）きました。",
            "actionDescVi": "Viết code trên máy tính.",
            "sceneType": "study",
            "location": "オフィスデスク",
            "iconName": "Monitor",
            "detailHint": "Lập trình máy tính"
          }
        ],
        "question": {
          "id": "p16-q1",
          "qJp": "吉田（よしだ）さんは昨日（きのう）何（なに）をしましたか。",
          "qVi": "Hôm qua anh Yoshida đã làm những gì?",
          "targetGrammar": "Bài 11: Nối câu thể て",
          "answers": [
            {
              "level": "basic",
              "label": "Cách 1: Thể て nối câu",
              "jp": "会社（かいしゃ）へ行（い）って、ミーティングをして、プログラムを書（か）きました。",
              "vi": "Đến công ty, họp hành, rồi viết chương trình."
            },
            {
              "level": "expanded",
              "label": "Cách 2: Thể たり...たり",
              "jp": "会社（かいしゃ）でミーティングをしたり、パソコンで仕事（しごと）をしたりしました。",
              "vi": "Đã họp ở công ty, làm việc trên máy tính..."
            },
            {
              "level": "alt",
              "label": "Cách 3: Trình tự chi tiết",
              "jp": "電車（でんしゃ）で出勤（しゅっきん）しました。同僚（どうりょう）と打（う）ち合（あ）わせをしてから、一日中（いちにちじゅう）パソコンで開発（かいはつ）をしました。",
              "vi": "Đã đi tàu đi làm. Sau khi trao đổi với đồng nghiệp thì cả ngày lập trình trên máy tính."
            }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "p16-fq1",
          "qJp": "仕事（しごと）や学校（がっこう）が終（お）わってから、たいてい何（なに）をしますか。",
          "qVi": "Sau khi tan làm hoặc tan học, bạn thường làm gì?",
          "targetGrammar": "Bài 11 · ～てから",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "家（いえ）へ帰（かえ）って、晩（ばん）ごはんを食（た）べます。",
              "vi": "Tôi về nhà rồi ăn bữa tối."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "授業（じゅぎょう）が終（お）わってから、スーパーで買（か）い物（もの）をして、家（いえ）で料理（りょうり）を作（つく）ります。",
              "vi": "Sau giờ học, tôi đi siêu thị mua đồ rồi về nhà nấu ăn."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "図書館（としょかん）で勉強（べんきょう）してから家（いえ）に帰（かえ）ります。",
              "vi": "Tôi học ở thư viện rồi mới về nhà."
            }
          ]
        },
        {
          "id": "p16-fq2",
          "qJp": "とても忙（いそが）しくて疲（つか）れたとき、どうしますか。",
          "qVi": "Khi rất bận rộn và mệt mỏi, bạn làm thế nào?",
          "targetGrammar": "Bài 11 · ～とき、どうしますか",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "お風呂（ふろ）に入（はい）って早（はや）く寝（ね）ます。",
              "vi": "Tôi ngâm bồn rồi đi ngủ sớm."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "疲（つか）れたとき、おいしいものをたくさん食（た）べて、ゆっくり寝（ね）るようにしています。",
              "vi": "Khi mệt, tôi ăn thật nhiều món ngon rồi cố gắng ngủ thật sâu giấc."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "好（す）きな音楽（おんがく）を聞（き）いてリラックスします。",
              "vi": "Tôi nghe nhạc yêu thích để thư giãn."
            }
          ]
        }
      ]
    }
  },
  {
    "id": "p17",
    "title": "Đề 17 (P17) · Bữa tiệc ở nhà bạn của anh Kato",
    "shortTitle": "加藤さんの友達の家でのパーティー",
    "focusGrammar": "Bài 07 · ～てください, ～たり～たり, 弾いて",
    "badge": "Đề P17 · Bài 07",
    "katakanaWords": [
      "パーティー",
      "ピザ",
      "ケーキ",
      "ギター"
    ],
    "reading": {
      "title": "「加藤（かとう）さんの友達（ともだち）の家（いえ）でのパーティー」",
      "passageJp": "加藤（かとう）さんは先週（せんしゅう）の日曜日（にちようび）、友達（ともだち）の家（いえ）のパーティーに行（い）きました。手土産（てみやげ）においしいケーキを買（か）って持（も）って行（い）きました。友達（ともだち）の部屋（へや）でピザを食（た）べたり、ジュースを飲（の）んだりしました。友達（ともだち）は「どうぞたくさん食（た）べてください」と言（い）いました。食事（しょくじ）のあとで、友達（ともだち）がギターを弾（ひ）いて、みんなで楽（たの）しく歌（うた）を歌（うた）いました。",
      "passageVi": "Anh Kato vào Chủ nhật tuần trước đã đến dự bữa tiệc ở nhà một người bạn. Anh mua chiếc bánh kem ngon mang đến làm quà. Trong phòng của bạn, mọi người ăn bánh pizza, uống nước ngọt... Người bạn nói 'Xin mời các bạn ăn thật nhiều nhé'. Sau bữa ăn, người bạn chơi đàn ghi-ta và mọi người cùng nhau hát rất vui vẻ.",
      "underlines": [
        "買（か）って",
        "持（も）って行（い）きました。",
        "食（た）べたり、",
        "飲（の）んだりしました。",
        "食（た）べてください",
        "弾（ひ）いて、",
        "歌（うた）いました。"
      ],
      "vocabNotes": [
        {
          "word": "手土産（てみやげ）",
          "reading": "てみやげ",
          "meaning": "Quà mang theo khi đến thăm nhà"
        },
        {
          "word": "どうぞ",
          "meaning": "Xin mời"
        }
      ],
      "questions": [
        {
          "id": "p17-rq1",
          "qJp": "加藤（かとう）さんは友達（ともだち）の家（いえ）に何（なに）を持（も）って行（い）きましたか。",
          "qVi": "Anh Kato đã mang gì đến nhà người bạn?",
          "targetGrammar": "Bài 07 · ～を持って行きました",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "おいしいケーキを買（か）って持（も）って行（い）きました。",
              "vi": "Anh ấy mua bánh kem ngon mang đến."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "パーティーの手土産（てみやげ）においしいケーキを持（も）って行（い）きました。",
              "vi": "Anh ấy mang bánh kem ngon đến làm quà cho bữa tiệc."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "ケーキです。",
              "vi": "Là chiếc bánh kem."
            }
          ]
        },
        {
          "id": "p17-rq2",
          "qJp": "食事（しょくじ）のあとで、みんなで何（なに）をしましたか。",
          "qVi": "Sau bữa ăn, mọi người đã cùng nhau làm gì?",
          "targetGrammar": "Bài 07 & 09 · ギターを弾いて、歌を歌いました",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "友達（ともだち）がギターを弾（ひ）いて、みんなで歌（うた）を歌（うた）いました。",
              "vi": "Người bạn gảy đàn ghi-ta và mọi người cùng hát."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "食事（しょくじ）のあとで、友達（ともだち）のギターの音（おと）に合（あ）わせて楽（たの）しく歌（うた）いました。",
              "vi": "Sau bữa ăn, mọi người đã cùng nhau hát thật vui theo tiếng đàn ghi-ta của người bạn."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "みんなで歌（うた）を歌（うた）いました。",
              "vi": "Mọi người cùng nhau hát."
            }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "ハインさん",
        "scenarioTitle": "ハインさんの料理パーティー",
        "timelineHint": "先週（せんしゅう）",
        "panels": [
          {
            "stepNumber": 1,
            "characterLabels": [
              "ハイン"
            ],
            "actionDescJp": "スーパーで野菜（やさい）と牛肉（ぎゅうにく）を買（か）いました。",
            "actionDescVi": "Mua rau củ và thịt bò ở siêu thị.",
            "sceneType": "shop",
            "location": "スーパー",
            "iconName": "ShoppingBag",
            "detailHint": "Mua đồ ăn tươi"
          },
          {
            "stepNumber": 2,
            "characterLabels": [
              "ハイン",
              "日本の友達"
            ],
            "actionDescJp": "友達（ともだち）と一緒（いっしょ）に春巻（はるま）きを巻（ま）きました。",
            "actionDescVi": "Cùng bạn cuốn nem trong bếp.",
            "sceneType": "cook",
            "location": "キッチン",
            "iconName": "Utensils",
            "detailHint": "Cùng nhau cuốn nem"
          },
          {
            "stepNumber": 3,
            "characterLabels": [
              "ハイン",
              "日本の友達"
            ],
            "actionDescJp": "みんなでフォーを食（た）べて楽（たの）しく話（はな）しました。",
            "actionDescVi": "Cùng nhau ăn phở và trò chuyện rôm rả.",
            "sceneType": "eat",
            "location": "リビング",
            "iconName": "Smile",
            "detailHint": "Ăn uống trò chuyện"
          }
        ],
        "question": {
          "id": "p17-q1",
          "qJp": "ハインさんは先週（せんしゅう）何（なに）をしましたか。",
          "qVi": "Tuần trước bạn Hạnh đã làm những gì?",
          "targetGrammar": "Bài 11: Nối câu thể て",
          "answers": [
            {
              "level": "basic",
              "label": "Cách 1: Thể て nối câu",
              "jp": "野菜（やさい）を買（か）って、春巻（はるま）きを作（つく）って、みんなでフォーを食（た）べました。",
              "vi": "Mua rau, làm nem cuốn, rồi cùng mọi người ăn phở."
            },
            {
              "level": "expanded",
              "label": "Cách 2: Thể たり...たり",
              "jp": "友達（ともだち）と料理（りょうり）を作（つく）ったり、お酒（さけ）を飲（の）んだりしました。",
              "vi": "Đã nấu ăn cùng bạn bè, uống rượu bia vui vẻ..."
            },
            {
              "level": "alt",
              "label": "Cách 3: Chi tiết điểm 10",
              "jp": "スーパーで材料（ざいりょう）を買（か）ってから料理（りょうり）を作（つく）りました。友達（ともだち）にベトナム料理（りょうり）をごちそうしました。",
              "vi": "Sau khi mua nguyên liệu ở siêu thị thì nấu ăn. Bạn ấy đã chiêu đãi các bạn món ăn Việt Nam."
            }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "p17-fq1",
          "qJp": "外国（がいこく）の人（ひと）にベトナム料理（りょうり）を紹介（しょうかい）するとき、何（なに）がおすすめですか。",
          "qVi": "Khi giới thiệu món ăn Việt Nam cho người nước ngoài, bạn gợi ý món gì?",
          "targetGrammar": "Bài 08 & 09 · Món ăn yêu thích & Giới thiệu",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "フォーがおすすめです。",
              "vi": "Món phở là gợi ý tuyệt vời."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "フォーと春巻（はるま）きがおすすめです。とてもおいしくて有名（ゆうめい）です。",
              "vi": "Phở và nem cuốn rán là gợi ý tuyệt nhất. Rất ngon và nổi tiếng."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "バインミーです。野菜（やさい）と肉（にく）がたくさん入（はい）っています。",
              "vi": "Là bánh mì. Có rất nhiều rau và thịt."
            }
          ]
        },
        {
          "id": "p17-fq2",
          "qJp": "あなたは日本料理（にほんりょうり）の中（なか）で何（なに）が一番（いちばん）好（す）きですか。",
          "qVi": "Trong các món ăn Nhật Bản, bạn thích món nào nhất?",
          "targetGrammar": "Bài 06 & 09 · ～の中で～が一番好きです",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "ラーメンが一番（いちばん）好（す）きです。",
              "vi": "Tôi thích món mì Ramen nhất."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "日本料理（にほんりょうり）の中（なか）で寿司（すし）が一番（いちばん）好（す）きです。新鮮（しんせん）でおいしいです。",
              "vi": "Trong các món Nhật tôi thích Sushi nhất. Vừa tươi lại rất ngon."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "天（てん）ぷらや牛丼（ぎゅうどん）が好（す）きです。",
              "vi": "Tôi thích tempura và cơm thịt bò Gyudon."
            }
          ]
        }
      ]
    }
  },
  {
    "id": "p18",
    "title": "Đề 18 (P18) · Một ngày làm việc của anh Yoshida",
    "shortTitle": "吉田さんの会社での一日",
    "focusGrammar": "Bài 03 & 11 · 働いています, ～てから, ～たり～たり, ～とき",
    "badge": "Đề P18 · Bài 03",
    "katakanaWords": [
      "パソコン",
      "メール",
      "コーヒー",
      "オフィス"
    ],
    "reading": {
      "title": "「吉田（よしだ）さんの会社（かいしゃ）での一日（いちにち）」",
      "passageJp": "吉田（よしだ）さんは東京（とうきょう）の会社（かいしゃ）で働（はたら）いています。毎朝（まいあさ）8時半（じはん）に会社（かいしゃ）に着（つ）いてから、まずパソコンでメールを読（よ）みます。午前（ごぜん）は会議（かいぎ）をしたり、書類（しょるい）を作（つく）ったりします。昼（ひる）休みは食堂（しょくどう）で定食（ていしょく）を食（た）べて、コーヒーを飲（の）みます。仕事（しごと）で疲（つか）れたとき、近（ちか）くの公園（こうえん）を少し歩（ある）いて休（やす）んでいます。",
      "passageVi": "Anh Yoshida làm việc tại một công ty ở Tokyo. Mỗi sáng sau khi đến công ty lúc 8 giờ rưỡi, trước tiên anh đọc email trên máy tính. Buổi sáng anh họp, lập giấy tờ tài liệu... Giờ nghỉ trưa anh ăn cơm suất ở nhà ăn và uống cà phê. Khi mệt mỏi vì công việc, anh đi dạo một chút ở công viên gần đó rồi nghỉ ngơi.",
      "underlines": [
        "働（はたら）いています。",
        "着（つ）いてから、",
        "会議（かいぎ）をしたり、",
        "作（つく）ったりします。",
        "疲（つか）れたとき、",
        "休（やす）んでいます。"
      ],
      "vocabNotes": [
        {
          "word": "定食（ていしょく）",
          "reading": "ていしょく",
          "meaning": "Cơm phần, cơm suất"
        },
        {
          "word": "書類（しょるい）",
          "reading": "しょるい",
          "meaning": "Hồ sơ, giấy tờ văn bản"
        }
      ],
      "questions": [
        {
          "id": "p18-rq1",
          "qJp": "吉田（よしだ）さんは会社（かいしゃ）に着（つ）いてから、まず何（なに）をしますか。",
          "qVi": "Anh Yoshida sau khi đến công ty thì trước tiên làm gì?",
          "targetGrammar": "Bài 07 & 11 · ～てから, まず",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "パソコンでメールを読（よ）みます。",
              "vi": "Anh ấy đọc email trên máy tính."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "8時半（じはん）に会社（かいしゃ）に着（つ）いてから、まずパソコンでメールをチェックします。",
              "vi": "Sau khi đến công ty lúc 8 giờ rưỡi, trước tiên anh ấy đọc email trên máy tính."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "メールの確認（かくにん）をします。",
              "vi": "Anh ấy kiểm tra email."
            }
          ]
        },
        {
          "id": "p18-rq2",
          "qJp": "吉田（よしだ）さんは仕事（しごと）で疲（つか）れたとき、どうしますか。",
          "qVi": "Anh Yoshida khi mệt mỏi vì công việc thì làm gì?",
          "targetGrammar": "Bài 11 · ～とき",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "近（ちか）くの公園（こうえん）を少し歩（ある）いて休（やす）んでいます。",
              "vi": "Anh ấy đi dạo một chút ở công viên gần đó rồi nghỉ ngơi."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "疲（つか）れたとき、公園（こうえん）を散歩（さんぽ）してリフレッシュします。",
              "vi": "Khi mệt, anh ấy đi dạo ở công viên để thư giãn lấy lại năng lượng."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "公園（こうえん）で少し休（やす）みます。",
              "vi": "Anh ấy nghỉ ngơi một chút ở công viên."
            }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "松本（まつもと）さん",
        "scenarioTitle": "松本さんの休日",
        "timelineHint": "先週（せんしゅう）の日曜日（にちようび）",
        "panels": [
          {
            "stepNumber": 1,
            "characterLabels": [
              "まつもと"
            ],
            "actionDescJp": "美術館（びじゅつかん）の受付（うけつけ）でチケットを買（か）いました。",
            "actionDescVi": "Mua vé vào cửa tại quầy lễ tân bảo tàng.",
            "sceneType": "shop",
            "location": "美術館入口",
            "iconName": "Ticket",
            "detailHint": "Mua vé tham quan"
          },
          {
            "stepNumber": 2,
            "characterLabels": [
              "まつもと"
            ],
            "actionDescJp": "静（しず）かな部屋（へや）でたくさんの絵（え）を見（み）ました。",
            "actionDescVi": "Ngắm nhìn nhiều bức tranh trong phòng yên tĩnh.",
            "sceneType": "museum",
            "location": "展示室",
            "iconName": "Palette",
            "detailHint": "Ngắm tranh triển lãm"
          },
          {
            "stepNumber": 3,
            "characterLabels": [
              "まつもと"
            ],
            "actionDescJp": "カフェでコーヒーを飲（の）んで休（やす）みました。",
            "actionDescVi": "Uống cà phê và nghỉ ngơi tại quán cà phê.",
            "sceneType": "eat",
            "location": "ミュージアムカフェ",
            "iconName": "Coffee",
            "detailHint": "Nghỉ ngơi uống cà phê"
          }
        ],
        "question": {
          "id": "p18-q1",
          "qJp": "松本（まつもと）さんは先週（せんしゅう）の日曜日（にちようび）に何（なに）をしましたか。",
          "qVi": "Chủ Nhật tuần trước anh Matsumoto đã làm những gì?",
          "targetGrammar": "Bài 11: Nối câu thể て",
          "answers": [
            {
              "level": "basic",
              "label": "Cách 1: Thể て nối câu",
              "jp": "チケットを買（か）って、絵（え）を見（み）て、カフェでコーヒーを飲（の）みました。",
              "vi": "Mua vé, ngắm tranh, rồi uống cà phê ở quán cà phê."
            },
            {
              "level": "expanded",
              "label": "Cách 2: Thể たり...たり",
              "jp": "美術館（びじゅつかん）で絵（え）を見（み）たり、カフェで休（やす）んだりしました。",
              "vi": "Đã ngắm tranh ở viện bảo tàng, nghỉ ngơi ở quán cà phê..."
            },
            {
              "level": "alt",
              "label": "Cách 3: Trình tự chi tiết",
              "jp": "現代（げんだい）アートの美術館（びじゅつかん）へ行（い）きました。絵（え）を鑑賞（かんしょう）してから、カフェでゆっくり過（す）ごしました。",
              "vi": "Đã đến bảo tàng nghệ thuật đương đại. Sau khi thưởng thức tranh thì thư giãn ở quán cà phê."
            }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "p18-fq1",
          "qJp": "あなたは絵（え）を描（か）くことができますか。また写真（しゃしん）を撮（と）ることが好（す）きですか。",
          "qVi": "Bạn có thể vẽ tranh được không? Bạn có thích chụp ảnh không?",
          "targetGrammar": "Bài 09 · ～ことができます & ～ことが好きです",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "絵（え）は下手（へた）ですが、写真（しゃしん）を撮（と）ることが好（す）きです。",
              "vi": "Tôi vẽ tranh kém nhưng lại thích chụp ảnh."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "絵（え）を描（か）くことはできませんが、スマートフォンで景色（けしき）の写真（しゃしん）を撮（と）ることが大好（だいす）きです。",
              "vi": "Tôi không vẽ được tranh, nhưng rất thích chụp ảnh phong cảnh bằng điện thoại."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "写真（しゃしん）を撮（と）ることが好（す）きです。",
              "vi": "Tôi thích chụp ảnh."
            }
          ]
        },
        {
          "id": "p18-fq2",
          "qJp": "図書館（としょかん）や病院（びょういん）の中（なか）で、何（なに）をしてはいけませんか。",
          "qVi": "Trong thư viện hoặc trong bệnh viện, không được làm gì?",
          "targetGrammar": "Bài 10 · ～ないでください",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "大（おお）きい声（こえ）で話（はな）さないでください。",
              "vi": "Xin đừng nói chuyện lớn tiếng."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "図書館（としょかん）の中（なか）では静（しず）かにしてください。走（はし）ったり大（おお）きい声（こえ）で話（はな）したりしないでください。",
              "vi": "Trong thư viện hãy giữ yên lặng. Xin đừng chạy hoặc nói chuyện lớn tiếng."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "たばこを吸（す）わないでくださいと言（い）われます。",
              "vi": "Được nhắc là xin đừng hút thuốc."
            }
          ]
        }
      ]
    }
  },
  {
    "id": "p19",
    "title": "Đề 19 (P19) · Lớp học nấu ăn của chị Inoue",
    "shortTitle": "井上さんの料理教室",
    "focusGrammar": "Bài 09 · 趣味は～ことです, ～たり～たり, ～てください",
    "badge": "Đề P19 · Bài 09",
    "katakanaWords": [
      "エプロン",
      "メニュー",
      "スープ",
      "クラス"
    ],
    "reading": {
      "title": "「井上（いのうえ）さんの料理（りょうり）教室（きょうしつ）」",
      "passageJp": "井上（いのうえ）さんの趣味（しゅみ）は料理（りょうり）を作（つく）ることです。1か月（げつ）に2回（かい）、土曜日（どようび）に料理（りょうり）教室（きょうしつ）に通（かよ）っています。教室（きょうしつ）でエプロンをつけてから、先生（せんせい）の話（はなし）を聞（き）きます。野菜（やさい）を切（き）ったり、おいしいスープを作（つく）ったりします。先生（せんせい）は「包丁（ほうちょう）に気（き）をつけてください」と親切（しんせつ）に教（おし）えてくれます。作（つく）った料理（りょうり）をみんなで食（た）べて、とても楽（たの）しいです。",
      "passageVi": "Sở thích của chị Inoue là nấu ăn. Mỗi tháng 2 lần vào thứ Bảy, chị tham gia lớp học nấu ăn. Ở lớp, sau khi đeo tạp dề chị lắng nghe thầy cô giảng. Chị cắt rau củ, nấu món súp ngon... Thầy cô ân cần dặn 'Xin hãy cẩn thận với dao làm bếp'. Mọi người cùng thưởng thức những món đã nấu, rất vui vẻ.",
      "underlines": [
        "料理（りょうり）を作（つく）ることです。",
        "通（かよ）っています。",
        "つけてから、",
        "切（き）ったり、",
        "作（つく）ったりします。",
        "気（き）をつけてください",
        "教（おし）えてくれます。"
      ],
      "vocabNotes": [
        {
          "word": "包丁（ほうちょう）",
          "reading": "ほうちょう",
          "meaning": "Con dao làm bếp"
        },
        {
          "word": "気（き）をつける",
          "reading": "きをつける",
          "meaning": "Cẩn thận, chú ý"
        }
      ],
      "questions": [
        {
          "id": "p19-rq1",
          "qJp": "井上（いのうえ）さんは1か月（げつ）に何回（なんかい）料理教室（りょうりきょうしつ）に通（かよ）っていますか。",
          "qVi": "Chị Inoue một tháng đến lớp học nấu ăn bao nhiêu lần?",
          "targetGrammar": "Bài 09 · Khoảng thời gian に Số lần",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "1か月（げつ）に2回（かい）通（かよ）っています。",
              "vi": "Chị ấy đi học 2 lần một tháng."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "1か月（げつ）に2回（かい）、土曜日（どようび）に料理（りょうり）教室（きょうしつ）へ通（かよ）っています。",
              "vi": "Một tháng 2 lần, vào thứ Bảy chị ấy đến lớp học nấu ăn."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "月（つき）に2回（かい）です。",
              "vi": "Là 2 lần một tháng."
            }
          ]
        },
        {
          "id": "p19-rq2",
          "qJp": "先生（せんせい）は何（なん）と教（おし）えてくれますか。",
          "qVi": "Thầy cô giáo đã ân cần dặn dò điều gì?",
          "targetGrammar": "Bài 10 · ～てくださいと教えてくれます",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "「包丁（ほうちょう）に気（き）をつけてください」と教（おし）えてくれます。",
              "vi": "Thầy cô dặn: 'Xin hãy cẩn thận với dao làm bếp'."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "先生（せんせい）は「危（あぶ）ないですから、包丁（ほうちょう）に気（き）をつけてください」と親切（しんせつ）に教（おし）えてくれます。",
              "vi": "Thầy cô ân cần dặn: 'Vì nguy hiểm nên xin hãy cẩn thận với dao làm bếp'."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "包丁（ほうちょう）の使い方（かた）に気（き）をつけてくださいと言（い）います。",
              "vi": "Thầy cô dặn hãy cẩn thận trong cách dùng dao."
            }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "井上（いのうえ）さん",
        "scenarioTitle": "井上さんの引っ越し",
        "timelineHint": "先週（せんしゅう）",
        "panels": [
          {
            "stepNumber": 1,
            "characterLabels": [
              "いのうえ"
            ],
            "actionDescJp": "ダンボールに荷物（にもつ）を詰（つ）めて準備（じゅんび）しました。",
            "actionDescVi": "Xếp đồ đạc vào các thùng các tông.",
            "sceneType": "pack",
            "location": "前の部屋",
            "iconName": "Package",
            "detailHint": "Đóng thùng đồ đạc"
          },
          {
            "stepNumber": 2,
            "characterLabels": [
              "いのうえ",
              "友達"
            ],
            "actionDescJp": "トラックに荷物（にもつ）を運（はこ）びました。",
            "actionDescVi": "Cùng bạn khiêng đồ chuyển lên xe tải.",
            "sceneType": "walk",
            "location": "トラックの前",
            "iconName": "Truck",
            "detailHint": "Bốc đồ lên xe tải"
          },
          {
            "stepNumber": 3,
            "characterLabels": [
              "いのうえ",
              "友達"
            ],
            "actionDescJp": "手伝（てつだ）ってくれた友達（ともだち）と焼肉（やきにく）を食（た）べました。",
            "actionDescVi": "Cùng bạn đi ăn thịt nướng để cảm ơn.",
            "sceneType": "eat",
            "location": "焼肉屋",
            "iconName": "Flame",
            "detailHint": "Ăn thịt nướng cảm ơn"
          }
        ],
        "question": {
          "id": "p19-q1",
          "qJp": "井上（いのうえ）さんは先週（せんしゅう）何（なに）をしましたか。",
          "qVi": "Tuần trước bạn Inoue đã làm những gì?",
          "targetGrammar": "Bài 11: Nối câu thể て",
          "answers": [
            {
              "level": "basic",
              "label": "Cách 1: Thể て nối câu",
              "jp": "荷物（にもつ）をダンボールに入（い）れて、トラックで運（はこ）んで、焼肉（やきにく）を食（た）べました。",
              "vi": "Bỏ đồ vào thùng các tông, chở bằng xe tải, rồi đi ăn thịt nướng."
            },
            {
              "level": "expanded",
              "label": "Cách 2: Thể たり...たり",
              "jp": "引（ひ）っ越（こ）しの荷物（にもつ）を運（はこ）んだり、友達（ともだち）とご飯（はん）を食（た）べたりしました。",
              "vi": "Đã khiêng đồ đạc chuyển nhà, đi ăn cơm cùng bạn bè..."
            },
            {
              "level": "alt",
              "label": "Cách 3: Trình tự chi tiết",
              "jp": "友達（ともだち）に手伝（てつだ）ってもらって新（あたら）しい部屋（へや）へ引（ひ）っ越（こ）しました。それから感謝（かんしゃ）で焼肉（やきにく）をごちそうしました。",
              "vi": "Đã nhờ bạn bè giúp chuyển đến căn phòng mới. Sau đó khao thịt nướng để cảm ơn."
            }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "p19-fq1",
          "qJp": "日本語（にほんご）の勉強（べんきょう）で何（なに）が難（むずか）しいですか。漢字（かんじ）を書（か）くことができますか。",
          "qVi": "Trong việc học tiếng Nhật, điều gì khó với bạn? Bạn có thể viết được chữ Hán không?",
          "targetGrammar": "Bài 08 & 09 · Miêu tả tính chất & ～ことができます",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "漢字（かんじ）が難（むずか）しいですが、簡単（かんたん）な漢字（かんじ）なら書（か）くことができます。",
              "vi": "Chữ Hán khó, nhưng chữ đơn giản thì tôi có thể viết được."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "漢字（かんじ）が一番（いちばん）難（むずか）しいです。毎日（まいにち）練習（れんしゅう）して、100個（こ）くらい書（か）くことができます。",
              "vi": "Chữ Hán là khó nhất. Tôi luyện tập mỗi ngày và có thể viết được khoảng 100 chữ."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "聞（き）くことが難（むずか）しいです。",
              "vi": "Kỹ năng nghe là khó nhất với tôi."
            }
          ]
        },
        {
          "id": "p19-fq2",
          "qJp": "時間（じかん）がたくさんあるとき、どんなことをしたいですか。",
          "qVi": "Khi có nhiều thời gian, bạn muốn làm những việc gì?",
          "targetGrammar": "Bài 11 · ～とき、V-たいです",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "旅行（りょこう）に行（い）きたいです。",
              "vi": "Tôi muốn đi du lịch."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "時間（じかん）があるとき、家族（かぞく）や友達（ともだち）と一緒（いっしょ）に日本（にほん）へ旅行（りょこう）に行（い）きたいです。",
              "vi": "Khi có thời gian, tôi muốn cùng gia đình hoặc bạn bè đi du lịch Nhật Bản."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "家（いえ）でゆっくり映画（えいが）を見（み）たり本（ほん）を読（よ）んだりしたいです。",
              "vi": "Tôi muốn ở nhà thong thả xem phim và đọc sách."
            }
          ]
        }
      ]
    }
  },
  {
    "id": "p20",
    "title": "Đề 20 (P20) · Ngày hội thể thao của bạn John",
    "shortTitle": "ジョンさんの学校のスポーツの日",
    "focusGrammar": "Bài 11 · ～たり～たり, ～てから, 速い",
    "badge": "Đề P20 · Bài 11",
    "katakanaWords": [
      "サッカー",
      "テニス",
      "スポーツ",
      "シャワー"
    ],
    "reading": {
      "title": "「ジョンさんの学校（がっこう）のスポーツの日（ひ）」",
      "passageJp": "ジョンさんの大学（だいがく）で先週（せんしゅう）、「スポーツの日（ひ）」がありました。朝（あさ）9時（じ）に運動場（うんどうじょう）に集（あつ）まってから、みんなで体操（たいそう）をしました。午前（ごぜん）はサッカーの試合（しあい）に出（で）たり、友達（ともだち）の応援（おうえん）をしたりしました。走（はし）るのが速（はや）い友達（ともだち）がいて、とてもかっこよかったです。終（お）わったあと、シャワーを浴（あ）びてから、みんなで冷（つめ）たいジュースを飲（の）みました。",
      "passageVi": "Ở trường đại học của John tuần trước đã diễn ra 'Ngày hội thể thao'. Sau khi tập trung ở sân vận động lúc 9 giờ sáng, mọi người cùng tập thể dục. Buổi sáng bạn tham gia trận đấu bóng đá, cổ vũ cho bạn bè... Có người bạn chạy rất nhanh trông vô cùng ngầu. Sau khi kết thúc, sau khi tắm vòi sen thì mọi người cùng uống nước ngọt mát lạnh.",
      "underlines": [
        "集（あつ）まってから、",
        "体操（たいそう）をしました。",
        "出（で）たり、",
        "応援（おうえん）をしたりしました。",
        "走（はし）るのが速（はや）い",
        "浴（あ）びてから、",
        "飲（の）みました。"
      ],
      "vocabNotes": [
        {
          "word": "運動場（うんどうじょう）",
          "reading": "うんどうじょう",
          "meaning": "Sân vận động, sân thể thao"
        },
        {
          "word": "かっこいい",
          "meaning": "Ngầu, bảnh bao, phong độ"
        }
      ],
      "questions": [
        {
          "id": "p20-rq1",
          "qJp": "ジョンさんは午前中（ごぜんちゅう）、どんなことをしましたか。",
          "qVi": "Bạn John vào buổi sáng đã làm những việc gì?",
          "targetGrammar": "Bài 11 · ～たり～たりしました",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "サッカーの試合（しあい）に出（で）たり、友達（ともだち）の応援（おうえん）をしたりしました。",
              "vi": "Bạn ấy đá bóng, cổ vũ cho bạn bè..."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "午前（ごぜん）はサッカーの試合（しあい）に出（で）たり、走（はし）る友達（ともだち）を応援（おうえん）したりしました。",
              "vi": "Buổi sáng bạn ấy tham gia trận đá bóng và cổ vũ cho bạn bè đang chạy."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "サッカーの試合（しあい）をしました。",
              "vi": "Bạn ấy thi đấu bóng đá."
            }
          ]
        },
        {
          "id": "p20-rq2",
          "qJp": "運動（うんどう）が終（お）わったあとで、みんなで何（なに）をしましたか。",
          "qVi": "Sau khi buổi tập thể thao kết thúc, mọi người cùng nhau làm gì?",
          "targetGrammar": "Bài 07 & 11 · ～てから、～ました",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "シャワーを浴（あ）びてから、冷（つめ）たいジュースを飲（の）みました。",
              "vi": "Sau khi tắm vòi sen, mọi người cùng uống nước ngọt mát lạnh."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "終（お）わったあと、シャワーを浴（あ）びてからみんなで一緒（いっしょ）に冷（つめ）たいジュースを飲（の）みました。",
              "vi": "Sau khi kết thúc, tắm vòi sen xong thì mọi người đã cùng nhau uống nước ngọt mát lạnh."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "冷（つめ）たいジュースを飲（の）んで休憩（きゅうけい）しました。",
              "vi": "Mọi người uống nước ngọt mát lạnh và nghỉ ngơi."
            }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "ジョンさん",
        "scenarioTitle": "ジョンさんの京都旅行",
        "timelineHint": "先月（せんげつ）",
        "panels": [
          {
            "stepNumber": 1,
            "characterLabels": [
              "ジョン"
            ],
            "actionDescJp": "新幹線（しんかんせん）に乗（の）って京都（きょうと）へ行（い）きました。",
            "actionDescVi": "Đi tàu cao tốc Shinkansen đến Kyoto.",
            "sceneType": "bus",
            "location": "新幹線ホーム",
            "iconName": "Train",
            "detailHint": "Đi tàu Shinkansen"
          },
          {
            "stepNumber": 2,
            "characterLabels": [
              "ジョン"
            ],
            "actionDescJp": "清水寺（きよみずでら）を見（み）て、写真（しゃしん）を撮（と）りました。",
            "actionDescVi": "Ngắm chùa Kiyomizudera và chụp ảnh kỷ niệm.",
            "sceneType": "camera",
            "location": "清水寺",
            "iconName": "Camera",
            "detailHint": "Chụp ảnh đền chùa"
          },
          {
            "stepNumber": 3,
            "characterLabels": [
              "ジョン"
            ],
            "actionDescJp": "おみやげ屋（や）で抹茶（まっちゃ）のお菓子（かし）を買（か）いました。",
            "actionDescVi": "Mua bánh kẹo trà xanh tại tiệm quà lưu niệm.",
            "sceneType": "shop",
            "location": "お土産物屋",
            "iconName": "ShoppingBag",
            "detailHint": "Mua quà lưu niệm"
          }
        ],
        "question": {
          "id": "p20-q1",
          "qJp": "ジョンさんは先月（せんげつ）京都（きょうと）で何（なに）をしましたか。",
          "qVi": "Tháng trước bạn John đã làm những gì ở Kyoto?",
          "targetGrammar": "Bài 11: Nối câu thể て",
          "answers": [
            {
              "level": "basic",
              "label": "Cách 1: Thể て nối câu",
              "jp": "新幹線（しんかんせん）で行（い）って、寺（てら）で写真（しゃしん）を撮（と）って、おみやげを買（か）いました。",
              "vi": "Đi bằng Shinkansen, chụp ảnh ở chùa, rồi mua quà lưu niệm."
            },
            {
              "level": "expanded",
              "label": "Cách 2: Thể たり...たり",
              "jp": "京都（きょうと）のお寺（てら）を見学（けんがく）したり、抹茶（まっちゃ）のお菓子（かし）を買（か）ったりしました。",
              "vi": "Đã tham quan chùa chiền ở Kyoto, mua bánh kẹo trà xanh..."
            },
            {
              "level": "alt",
              "label": "Cách 3: Trình tự chi tiết",
              "jp": "新幹線（しんかんせん）で京都（きょうと）へ着（つ）いてから、清水寺（きよみずでら）を見（み）ました。それから友達（ともだち）のためにおみやげを買（か）いました。",
              "vi": "Sau khi đến Kyoto bằng Shinkansen thì đi ngắm chùa Kiyomizu. Tiếp đó mua quà lưu niệm cho bạn bè."
            }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "p20-fq1",
          "qJp": "あなたは今（いま）、どんなことを勉強（べんきょう）していますか。",
          "qVi": "Hiện tại bạn đang học tập những nội dung gì?",
          "targetGrammar": "Bài 11 · ～ています (Thói quen hiện tại)",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "大学（だいがく）でITと日本語（にほんご）を勉強（べんきょう）しています。",
              "vi": "Tôi đang học CNTT và tiếng Nhật ở trường đại học."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "今（いま）、大学（だいがく）でコンピューターと日本語（にほんご）の会話（かいわ）を一所懸命（いっしょうけんめい）勉強（べんきょう）しています。",
              "vi": "Hiện tại tôi đang chăm chỉ học máy tính và hội thoại tiếng Nhật ở trường đại học."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "日本語（にほんご）の文法（ぶんぽう）と漢字（かんじ）を勉強（べんきょう）しています。",
              "vi": "Tôi đang học ngữ pháp và chữ Hán tiếng Nhật."
            }
          ]
        },
        {
          "id": "p20-fq2",
          "qJp": "旅行（りょこう）へ行（い）くとき、何（なに）を持（も）って行（い）きますか。",
          "qVi": "Khi đi du lịch, bạn mang theo những đồ vật gì?",
          "targetGrammar": "Bài 11 · ～とき、～を持って行きます",
          "answers": [
            {
              "level": "basic",
              "label": "Cơ bản (Đủ ý)",
              "jp": "スマートフォンとお金（かね）を持（も）って行（い）きます。",
              "vi": "Tôi mang theo điện thoại và tiền."
            },
            {
              "level": "expanded",
              "label": "Mở rộng (Chuẩn thi)",
              "jp": "旅行（りょこう）へ行（い）くとき、服（ふく）やカメラ、そしてスマートフォンを必（かなら）ず持（も）って行（い）きます。",
              "vi": "Khi đi du lịch, tôi nhất định mang theo quần áo, máy ảnh và điện thoại."
            },
            {
              "level": "alt",
              "label": "Cách trả lời khác",
              "jp": "小（ちい）さいかばんと財布（さいふ）を持（も）って行（い）きます。",
              "vi": "Tôi mang theo túi nhỏ và ví tiền."
            }
          ]
        }
      ]
    }
  },
  {
    "id": "de-n4-01",
    "level": "N4",
    "title": "N4 Chủ đề 1 · Xin nghỉ học & Hỏi bài Giáo sư",
    "shortTitle": "N4 · Giáo sư & Lớp học",
    "focusGrammar": "N4 Chủ đề 1 · Kính ngữ (尊敬語・謙譲語)・〜ので・〜ていただけませんか",
    "badge": "Đề N4 · 01",
    "katakanaWords": ["レポート", "テスト", "メール", "プリント"],
    "reading": {
      "title": "研究室（けんきゅうしつ）への お願（ねが）い",
      "passageJp": "昨日（きのう）の 授業（じゅぎょう）で、山田（やまだ）先生（せんせい）は 来週（らいしゅう）の 金曜日（きんようび）までに レポートを メールで 提出（ていしゅつ）する ように と おっしゃいました。私（わたし）は 昨日（きのう） 少（すこ）し 風邪（かぜ）を ひいて 休（やす）んだ ので、今朝（けさ） 研究室（けんきゅうしつ）へ 伺（うかが）って 先生（せんせい）に プリントを いただきました。これから 図書館（としょかん）で 辞書（じしょ）を 使（つか）いながら 頑張（がんば）って 書（か）く つもりです。",
      "passageVi": "Trong giờ học hôm qua, thầy Yamada đã dặn rằng hãy nộp báo cáo qua email trước thứ Sáu tuần sau. Vì hôm qua tôi hơi bị cảm nên nghỉ học, sáng nay tôi đã ghé phòng nghiên cứu xin thầy tờ tài liệu. Từ giờ tôi dự định sẽ vừa dùng từ điển vừa cố gắng viết tại thư viện.",
      "underlines": ["おっしゃいました", "伺（うかが）って", "いただきました"],
      "vocabNotes": [
        { "word": "おっしゃいます", "reading": "おっしゃる", "meaning": "nói (tôn kính ngữ)" },
        { "word": "伺（うかが）う", "meaning": "đến thăm / hỏi (khiêm nhường ngữ)" },
        { "word": "提出（ていしゅつ）する", "meaning": "nộp bài / nộp hồ sơ" }
      ],
      "questions": [
        {
          "id": "n4-01-q1",
          "qJp": "レポートは いつまでに、何（なに）で 提出（ていしゅつ）しますか。",
          "qVi": "Báo cáo phải nộp trước khi nào và bằng hình thức gì?",
          "targetGrammar": "N4 Bài 1 · 〜ように + おっしゃいました",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "来週（らいしゅう）の 金曜日（きんようび）までに メールで 提出（ていしゅつ）します。", "vi": "Nộp qua email trước thứ Sáu tuần sau." },
            { "level": "expanded", "label": "Mở rộng", "jp": "先生（せんせい）が 来週（らいしゅう）の 金曜日（きんようび）までに メールで 提出（ていしゅつ）する ように おっしゃいました。", "vi": "Thầy dặn hãy nộp qua email trước thứ Sáu tuần sau." },
            { "level": "alt", "label": "Khác", "jp": "金曜日（きんようび）までに メールで 送（おく）らなければ なりません。", "vi": "Phải gửi qua email trước thứ Sáu." }
          ]
        },
        {
          "id": "n4-01-q2",
          "qJp": "今朝（けさ）、学生（がくせい）は どこへ 行（い）って 何（なに）を しましたか。",
          "qVi": "Sáng nay sinh viên đã đi đâu và làm gì?",
          "targetGrammar": "N4 Bài 1 · Khiêm nhường ngữ 伺います・いただきます",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "研究室（けんきゅうしつ）へ 行（い）って、プリントを もらいました。", "vi": "Đến phòng nghiên cứu và nhận tờ tài liệu." },
            { "level": "expanded", "label": "Mở rộng", "jp": "昨日（きのう） 休（やす）んだ ので、今朝（けさ） 先生（せんせい）の 研究室（けんきゅうしつ）へ 伺（うかが）って プリントを いただきました。", "vi": "Vì hôm qua nghỉ học nên sáng nay em tới phòng thầy xin nhận lại tờ tài liệu." },
            { "level": "alt", "label": "Khác", "jp": "先生（せんせい）に 会（あ）って 資料（しりょう）を いただきに 参（まい）りました。", "vi": "Em đã tới gặp thầy nhận tài liệu." }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "ミンさん",
        "scenarioTitle": "Bị sốt xin nghỉ học & quay lại hỏi bài thầy giáo",
        "timelineHint": "Buổi sáng nhắn xin nghỉ → Nghỉ ngơi uống thuốc → Hôm sau lên phòng thầy hỏi bài",
        "panels": [
          { "stepNumber": 1, "characterLabels": ["ミン"], "actionDescJp": "職員室（しょくいんしつ）へ 電話（でんわ）します", "actionDescVi": "Gọi điện báo xin nghỉ cho văn phòng", "sceneType": "home", "location": "Phòng trọ", "iconName": "Activity", "detailHint": "Gọi báo nghỉ học" },
          { "stepNumber": 2, "characterLabels": ["ミン"], "actionDescJp": "部屋（へや）で 薬（くすり）を 飲（の）みます", "actionDescVi": "Nghỉ ngơi tại phòng", "sceneType": "home", "location": "Nhà trọ", "iconName": "Heart", "detailHint": "Uống thuốc nghỉ ngơi" },
          { "stepNumber": 3, "characterLabels": ["ミン", "先生"], "actionDescJp": "研究室（けんきゅうしつ）で 質問（しつもん）します", "actionDescVi": "Hỏi bài tại phòng nghiên cứu", "sceneType": "school", "location": "Phòng nghiên cứu", "iconName": "BookOpen", "detailHint": "Hỏi bài thầy giáo" }
        ],
        "question": {
          "id": "n4-01-pq",
          "qJp": "もし 風邪（かぜ）で 授業（じゅぎょう）を 休（やす）む とき、先生（せんせい）に 何（なん）と 言（い）いますか。",
          "qVi": "Nếu bị cảm phải nghỉ học, bạn sẽ xin phép thầy giáo thế nào?",
          "targetGrammar": "N4 Bài 1 · 〜ので + 使役形-ていただけませんか",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "熱（ねつ）が ある ので、今日（きょう）の 授業（じゅぎょう）を 休（やす）んでも いいですか。", "vi": "Vì em bị sốt nên hôm nay em nghỉ học được không ạ?" },
            { "level": "expanded", "label": "Mở rộng", "jp": "お忙（いそが）しいところ すみません。今朝（けさ）から 熱（ねつ）が ある ので、今日（きょう）の 授業（じゅぎょう）を お休（やす）み させて いただけませんか。", "vi": "Xin lỗi lúc thầy bận ạ. Từ sáng em bị sốt nên xin thầy cho phép em nghỉ tiết hôm nay được không ạ?" },
            { "level": "alt", "label": "Khác", "jp": "体調（たいちょう）が 悪（わる）い ので、早退（そうたい）させて いただきたいんです。", "vi": "Vì sức khỏe kém nên em muốn xin phép về sớm ạ." }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "n4-01-fq1",
          "qJp": "レポートの 書（か）き方（かた）が わからない とき、先生（せんせい）に どう お願（ねが）いしますか。",
          "qVi": "Khi không hiểu cách viết báo cáo, bạn nhờ thầy thế nào?",
          "targetGrammar": "N4 Bài 1 · 〜んですが・〜ていただけませんか",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "すみません、書（か）き方（かた）を 教（おし）えて ください。", "vi": "Xin lỗi thầy, hãy chỉ giúp em cách viết ạ." },
            { "level": "expanded", "label": "Mở rộng", "jp": "先生（せんせい）、レポートの 書（か）き方（かた）が よく わからないんですが、少（すこ）し 教（おし）えて いただけませんか。", "vi": "Thưa thầy, em chưa rõ lắm cách viết báo cáo, thầy chỉ giúp em một chút được không ạ?" },
            { "level": "alt", "label": "Khác", "jp": "お時間（じかん）が ある とき、見（み）て くださいますか。", "vi": "Lúc thầy rảnh thầy xem giúp em được không ạ?" }
          ]
        },
        {
          "id": "n4-01-fq2",
          "qJp": "来週（らいしゅう）の テストが どこまでか 先生（せんせい）に 聞（き）く とき、何（なん）と 言（い）いますか。",
          "qVi": "Khi hỏi thầy phạm vi kiểm tra tuần sau tới đâu, bạn nói thế nào?",
          "targetGrammar": "N4 Bài 1 · ［Từ để hỏi ＋ 普通形］か",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "テストの 範囲（はんい）は どこまでですか。", "vi": "Phạm vi kiểm tra tới đâu ạ?" },
            { "level": "expanded", "label": "Mở rộng", "jp": "来週（らいしゅう）の 漢字（かんじ）テストが どこまで 出（で）るか 教（おし）えて いただけませんか。", "vi": "Thầy cho em biết phạm vi thi Kanji tuần sau ra tới đâu được không ạ?" },
            { "level": "alt", "label": "Khác", "jp": "辞書（じしょ）を 使（つか）っても いいか どうか 伺（うかが）いたいんですが。", "vi": "Em muốn hỏi xem có được dùng từ điển không ạ." }
          ]
        }
      ]
    }
  },
  {
    "id": "de-n4-02",
    "level": "N4",
    "title": "N4 Chủ đề 2 · Mua sắm, Thử đồ & Đổi trả hàng",
    "shortTitle": "N4 · Siêu thị & Đổi đồ",
    "focusGrammar": "N4 Chủ đề 2 · 可能形・〜てみます・〜すぎます・〜し〜し",
    "badge": "Đề N4 · 02",
    "katakanaWords": ["サイズ", "レシート", "エコバッグ", "ポイントカード"],
    "reading": {
      "title": "デパートでの 買（か）い物（もの）と 交換（こうかん）",
      "passageJp": "先週（せんしゅう）の 日曜日（にちようび）、駅（えき）の 近く（ちかく）の デパートで 冬（ふゆ）の セーターを 買（か）いに 行（い）きました。最初（さいしょ）に 青（あお）い セーターを 着（き）て みましたが、少（すこ）し 小（ちい）さ すぎました。店員（てんいん）さんに 「Mサイズは ございますか」と 聞（き）いて、白（しろ）い Mサイズに 交換（こうかん）して いただきました。この 店（みせ）は 駅（えき）から 近（ちか）いし、品物（しなもの）も 多（おお）いし、カードも 使（つか）えて とても 便利（べんり）です。",
      "passageVi": "Chủ Nhật tuần trước tôi đi mua áo len mùa đông ở trung tâm thương mại gần ga. Ban đầu mặc thử chiếc áo len xanh thì hơi chật quá. Tôi hỏi nhân viên 'Có cỡ M không ạ' và nhờ đổi sang chiếc cỡ M màu trắng. Cửa hàng này vừa gần ga, vừa nhiều mặt hàng, lại thanh toán được bằng thẻ nên rất tiện lợi.",
      "underlines": ["着（き）て みました", "小（ちい）さ すぎました", "ございますか"],
      "vocabNotes": [
        { "word": "試着（しちゃく）する", "meaning": "mặc thử đồ" },
        { "word": "交換（こうかん）する", "meaning": "đổi hàng" },
        { "word": "品物（しなもの）", "meaning": "hàng hóa / sản phẩm" }
      ],
      "questions": [
        {
          "id": "n4-02-q1",
          "qJp": "最初（さいしょ）の 青（あお）い セーターは どう でしたか。",
          "qVi": "Chiếc áo len xanh đầu tiên như thế nào?",
          "targetGrammar": "N4 Bài 2 · 〜すぎます",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "少（すこ）し 小（ちい）さ すぎました。", "vi": "Hơi nhỏ quá ạ." },
            { "level": "expanded", "label": "Mở rộng", "jp": "着（き）て みましたが、サイズが 少（すこ）し 小（ちい）さ すぎた ので 白（しろ）い Mサイズに 変（か）えました。", "vi": "Thử mặc xem nhưng cỡ hơi nhỏ quá nên đã đổi sang cỡ M màu trắng." },
            { "level": "alt", "label": "Khác", "jp": "ちょうど よく ありませんでした。", "vi": "Không được vừa vặn lắm." }
          ]
        },
        {
          "id": "n4-02-q2",
          "qJp": "この デパートは どうして 便利（べんり）ですか。",
          "qVi": "Tại sao trung tâm thương mại này lại tiện lợi?",
          "targetGrammar": "N4 Bài 2 · 〜し、〜し + 可能形",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "駅（えき）から 近（ちか）いし、カードも 使（つか）えます。", "vi": "Vừa gần ga, lại dùng được thẻ." },
            { "level": "expanded", "label": "Mở rộng", "jp": "駅（えき）からも 近（ちか）いし、品物（しなもの）も 多（おお）いし、クレジットカードも 使（つか）える からです。", "vi": "Vì vừa gần ga, nhiều hàng hóa lại có thể dùng thẻ tín dụng ạ." },
            { "level": "alt", "label": "Khác", "jp": "サービスが よくて 買（か）いやすい からです。", "vi": "Vì dịch vụ tốt và dễ mua sắm ạ." }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "リンさん",
        "scenarioTitle": "Mua áo về bị bẩn nên mang hóa đơn ra quầy đổi lại",
        "timelineHint": "Phát hiện vết bẩn → Mang hóa đơn tới quầy → Đổi được áo mới",
        "panels": [
          { "stepNumber": 1, "characterLabels": ["リン"], "actionDescJp": "シャツの 汚（よご）れに 気（き）づきます", "actionDescVi": "Phát hiện vết bẩn trên áo vừa mua", "sceneType": "home", "location": "Tại nhà", "iconName": "Package", "detailHint": "Phát hiện vết bẩn" },
          { "stepNumber": 2, "characterLabels": ["リン", "店員"], "actionDescJp": "レシートを 見（み）せて お願（ねが）いします", "actionDescVi": "Đưa hóa đơn xin đổi hàng", "sceneType": "shop", "location": "Quầy thu ngân", "iconName": "CreditCard", "detailHint": "Đưa hóa đơn đổi áo" },
          { "stepNumber": 3, "characterLabels": ["リン"], "actionDescJp": "新（あたら）しい 商品（しょうひん）を もらいます", "actionDescVi": "Nhận chiếc áo mới nguyên", "sceneType": "shop", "location": "Cửa hàng", "iconName": "Gift", "detailHint": "Nhận áo mới đổi" }
        ],
        "question": {
          "id": "n4-02-pq",
          "qJp": "買（か）った 服（ふく）に 汚（よご）れが あった とき、店員（てんいん）さんに どう 言（い）いますか。",
          "qVi": "Khi phát hiện quần áo mua về bị bẩn, bạn nói với nhân viên thế nào?",
          "targetGrammar": "N4 Bài 2 · 〜んですが・交換していただけませんか",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "すみません、汚（よご）れて いるので 交換（こうかん）できますか。", "vi": "Xin lỗi, bị bẩn rồi nên có đổi được không ạ?" },
            { "level": "expanded", "label": "Mở rộng", "jp": "昨日（きのう） こちらで 買（か）った シャツが 少（すこ）し 汚（よご）れて いたんですが、新（あたら）しい ものと 交換（こうかん）して いただけませんか。", "vi": "Chiếc áo hôm qua em mua ở đây bị bẩn một chút, anh chị đổi sang chiếc mới giúp em được không ạ?" },
            { "level": "alt", "label": "Khác", "jp": "レシートが ありますが、返品（へんぴん）できましょうか。", "vi": "Em có hóa đơn, có trả hàng được không ạ?" }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "n4-02-fq1",
          "qJp": "ネットショッピングと お店（みせ）での 買（か）い物（もの）、どちらが 好（す）きですか。",
          "qVi": "Giữa mua sắm online và mua trực tiếp ở cửa hàng, bạn thích cách nào hơn?",
          "targetGrammar": "N4 Bài 2 · 〜てみます / 〜やすい",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "お店（みせ）の ほうが 試着（しちゃく）できるので 好（す）きです。", "vi": "Tôi thích ra cửa hàng hơn vì có thể mặc thử." },
            { "level": "expanded", "label": "Mở rộng", "jp": "服（ふく）や 靴（くつ）を 買（か）う なら、実際（じっさい）に 着（き）て みることが できる お店（みせ）の ほうが 選（えら）びやすくて いいです。", "vi": "Nếu mua quần áo giày dép thì ra cửa hàng được mặc thử thực tế dễ chọn hơn nhiều." },
            { "level": "alt", "label": "Khác", "jp": "ネットなら 家（いえ）で すぐ 買（か）えるし、値段（ねだん）も 安（やす）いです。", "vi": "Nếu mua qua mạng thì mua ngay tại nhà được lại giá cũng rẻ." }
          ]
        },
        {
          "id": "n4-02-fq2",
          "qJp": "コンビニの レジで エコバッグを 持（も）って いる とき、何（なん）と 言（い）いますか。",
          "qVi": "Ở quầy thu ngân cửa hàng tiện lợi khi đã có túi cá nhân, bạn nói thế nào?",
          "targetGrammar": "N4 Bài 2 · Từ chối túi lịch sự",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "袋（ふくろ）は 大丈夫（だいじょうぶ）です。", "vi": "Túi thì không cần đâu ạ." },
            { "level": "expanded", "label": "Mở rộng", "jp": "レジ袋（ぶくろ）は いりません。マイバッグが ありますから、この まま で お願（ねが）いします。", "vi": "Không cần túi ni-lông đâu ạ. Em có túi cá nhân rồi nên cứ để nguyên vậy ạ." },
            { "level": "alt", "label": "Khác", "jp": "ポイントカードを お願（ねが）いして、支払い（しはらい）は クレジットカードで お願（ねが）いします。", "vi": "Tích điểm giúp em và em thanh toán bằng thẻ tín dụng ạ." }
          ]
        }
      ]
    }
  },
  {
    "id": "de-n4-03",
    "level": "N4",
    "title": "N4 Chủ đề 3 · Hỏi đường, Tàu điện & Xử lý sự cố",
    "shortTitle": "N4 · Ga tàu & Chỉ đường",
    "focusGrammar": "N4 Chủ đề 3 · 〜と・〜ば・どうすればいいですか・〜たところです",
    "badge": "Đề N4 · 03",
    "katakanaWords": ["ホーム", "ICカード", "チャージ", "タクシー"],
    "reading": {
      "title": "初めて（はじめて）の 乗（の）り換（か）えと 忘れ物（わすれもの）",
      "passageJp": "今（いま）、新宿（しんじゅく）駅（えき）に 着（つ）いた ところです。駅員（えきいん）さんに 聞（き）くと、「4番線（ばんせん）の 普通（ふつう）電車（でんしゃ）に 乗（の）れば、20分（じゅっぷん）で 着（つ）く はずです」と 教（おし）えて くれました。でも さっき 電車（でんしゃ）を 降（お）りた ばかりなのに、中（なか）に 黒（くろ）い 傘（かさ）を 忘（わす）れて しまった んです。どう すれば いいか 聞（き）いたら、忘れ物（わすれもの）窓口（まどぐち）へ 行（い）って みて くださいと 言（い）われました。",
      "passageVi": "Bây giờ tôi vừa mới tới ga Shinjuku xong. Hỏi nhân viên ga thì được chỉ rằng 'Nếu đi tàu thường ở sân ga số 4 thì chắc chắn 20 phút là tới nơi'. Thế nhưng vừa mới bước xuống tàu lúc nãy xong tôi lại lỡ quên mất chiếc ô đen trên tàu. Khi hỏi phải làm sao, nhân viên bảo tôi hãy thử ra quầy đồ thất lạc xem.",
      "underlines": ["着（つ）いた ところです", "降（お）りた ばかり", "はずです"],
      "vocabNotes": [
        { "word": "乗（の）り換（か）え", "meaning": "chuyển tuyến tàu" },
        { "word": "普通（ふつう）電車（でんしゃ）", "meaning": "tàu thường dừng mọi ga" },
        { "word": "忘れ物（わすれもの）窓口（まどぐち）", "meaning": "quầy tiếp nhận đồ thất lạc" }
      ],
      "questions": [
        {
          "id": "n4-03-q1",
          "qJp": "なぜ 4番線（ばんせん）の 電車（でんしゃ）に 乗（の）りますか。",
          "qVi": "Tại sao lại đi tàu ở sân ga số 4?",
          "targetGrammar": "N4 Bài 3 · 〜ば + はずです",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "20分（じゅっぷん）で 着（つ）く からです。", "vi": "Vì đi hết 20 phút sẽ tới nơi." },
            { "level": "expanded", "label": "Mở rộng", "jp": "駅員（えきいん）さんが、4番線（ばんせん）の 普通（ふつう）電車（でんしゃ）に 乗（の）れば 20分（じゅっぷん）で 着（つ）く はずだと 教（おし）えて くれた からです。", "vi": "Vì nhân viên ga chỉ rằng lên tàu thường sân ga 4 chắc chắn 20 phút là tới." },
            { "level": "alt", "label": "Khác", "jp": "急行（きゅうこう）は 止（と）まらない から かもしれません。", "vi": "Có thể vì tàu tốc hành không dừng ở ga đó." }
          ]
        },
        {
          "id": "n4-03-q2",
          "qJp": "傘（かさ）を 忘（わす）れた とき、どこへ 行（い）きますか。",
          "qVi": "Khi quên ô trên tàu thì đi đâu?",
          "targetGrammar": "N4 Bài 3 · どうすればいいですか",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "忘れ物（わすれもの）窓口（まどぐち）へ 行（い）きます。", "vi": "Đến quầy đồ thất lạc." },
            { "level": "expanded", "label": "Mở rộng", "jp": "駅（えき）の 忘れ物（わすれもの）窓口（まどぐち）へ 行（い）って、いつ どの 電車（でんしゃ）に 乗（の）ったか 説明（せつめい）します。", "vi": "Đến quầy đồ thất lạc ở ga để mô tả xem đi chuyến tàu nào lúc mấy giờ." },
            { "level": "alt", "label": "Khác", "jp": "改札（かいさつ）の 駅員（えきいん）さんに 調（しら）べて もらいます。", "vi": "Nhờ nhân viên ở cổng soát vé kiểm tra giúp." }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "ミンさん",
        "scenarioTitle": "Thẻ IC hết tiền ở cổng soát vé -> Nạp tại máy tính bù -> Hỏi đường ra trạm buýt",
        "timelineHint": "Cổng báo lỗi → Nạp tiền精算機 → Hỏi đường nhân viên",
        "panels": [
          { "stepNumber": 1, "characterLabels": ["ミン"], "actionDescJp": "改札（かいさつ）で お金（かね）が 足（た）りません", "actionDescVi": "Thẻ IC hết tiền ngay cửa soát vé", "sceneType": "station", "location": "Cổng soát vé", "iconName": "CreditCard", "detailHint": "Kẹt thẻ hết tiền" },
          { "stepNumber": 2, "characterLabels": ["ミン"], "actionDescJp": "精算機（せいさんき）で チャージします", "actionDescVi": "Nạp thêm tiền ở máy tự động", "sceneType": "station", "location": "Máy tinh bù", "iconName": "Bus", "detailHint": "Nạp tiền máy bù" },
          { "stepNumber": 3, "characterLabels": ["ミン", "駅員"], "actionDescJp": "バス停（てい）の 場所（ばしょ）を 聞（き）きます", "actionDescVi": "Hỏi đường ra bến xe buýt", "sceneType": "street", "location": "Trước ga", "iconName": "MapPin", "detailHint": "Hỏi đường nhân viên ga" }
        ],
        "question": {
          "id": "n4-03-pq",
          "qJp": "電車（でんしゃ）が 大雨（おおあめ）で 止（と）まって しまったら、駅員（えきいん）さんに 何（なん）と 聞（き）きますか。",
          "qVi": "Nếu tàu dừng chạy vì mưa lớn, bạn hỏi nhân viên ga thế nào?",
          "targetGrammar": "N4 Bài 3 · 〜たら・どうすればいいですか",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "すみません、どう すれば いいですか。", "vi": "Xin lỗi, tôi phải làm sao bây giờ ạ?" },
            { "level": "expanded", "label": "Mở rộng", "jp": "すみません、電車（でんしゃ）が 止（と）まって しまったんですが、代（か）わりに 地下鉄（ちかてつ）か バスで 行（い）く には どう すれば いいですか。", "vi": "Xin lỗi anh, tàu dừng chạy mất rồi, nếu đi thay thế bằng tàu ngầm hoặc xe buýt thì đi thế nào ạ?" },
            { "level": "alt", "label": "Khác", "jp": "遅延（ちえん）証明書（しょうめいしょ）を どこで もらえれば いいでしょうか。", "vi": "Cho tôi hỏi nhận giấy xác nhận trễ tàu ở đâu ạ?" }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "n4-03-fq1",
          "qJp": "駅（えき）から あなたの うち（または 学校）までの 行き方（いきかた）を 教（おし）えて ください。",
          "qVi": "Hãy chỉ đường từ nhà ga tới nhà (hoặc trường) của bạn.",
          "targetGrammar": "N4 Bài 3 · V1 と・〜ば",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "南口（みなみぐち）を 出（で）て、まっすぐ 5分（ごふん） 歩（ある）くと 着（つ）きます。", "vi": "Ra cửa Nam rồi đi thẳng 5 phút là tới." },
            { "level": "expanded", "label": "Mở rộng", "jp": "東口（ひがしぐち）の 交差点（こうさてん）を まっすぐ 行（い）って、2つ目（ふたつめ）の 信号（しんごう）を 右（みぎ）の 角（かど）へ 曲（ま）がると、左（ひだり）に あり ます。", "vi": "Đi thẳng ngã tư cửa Đông rồi rẽ góc phải ở đèn tín hiệu thứ 2 là sẽ thấy bên tay trái." },
            { "level": "alt", "label": "Khác", "jp": "バス停（てい）から 橋（はし）を 渡（わた）れば、すぐ 反対側（はんたいがわ）に 見（み）えます。", "vi": "Từ bến buýt qua cầu là thấy ngay ở phía đối diện." }
          ]
        },
        {
          "id": "n4-03-fq2",
          "qJp": "どんなに 遅（おそ）く なっても、終電（しゅうでん）の 時間（じかん）を 確認（かくにん）しますか。",
          "qVi": "Dù có muộn thế nào bạn cũng kiểm tra giờ chuyến tàu cuối chứ?",
          "targetGrammar": "N4 Bài 3 · どんなに 〜ても",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "はい、スマホの アプリで 確認（かくにん）します。", "vi": "Có, tôi kiểm tra bằng app điện thoại." },
            { "level": "expanded", "label": "Mở rộng", "jp": "はい、どんなに 友（とも）だちと 話（はな）して いて 楽しく（たのしく）ても、終電（しゅうでん）の 15分（じゅうごふん）前（まえ）には 駅（えき）へ 戻（もど）る ように して います。", "vi": "Có, dù nói chuyện với bạn vui đến mấy, trước giờ tàu cuối 15 phút tôi luôn quay lại nhà ga." },
            { "level": "alt", "label": "Khác", "jp": "もし 終電（しゅうでん）に 遅（おく）れても、駅（えき）の タクシー乗（の）り場（ば）から 帰（かえ）れます。", "vi": "Dù lỡ tàu cuối vẫn bắt được taxi ở bến trước ga về nhà." }
          ]
        }
      ]
    }
  },
  {
    "id": "de-n4-04",
    "level": "N4",
    "title": "N4 Chủ đề 4 · Thuê nhà, Thủ tục & Phân loại rác",
    "shortTitle": "N4 · Nhà ở & Quy định",
    "focusGrammar": "N4 Chủ đề 4 · 〜てあります・〜ておきます・〜ことにします・〜られています",
    "badge": "Đề N4 · 04",
    "katakanaWords": ["アパート", "ベランダ", "サイン", "ペットボトル"],
    "reading": {
      "title": "引（ひ）っ越（こ）しと ごみ出（だ）しの ルール",
      "passageJp": "先週（せんしゅう） 新（あたら）しい アパートへ 引（ひ）っ越（こ）したので、市役所（しやくしょ）で 住民票（じゅうみんひょう）を もらいました。部屋（へや）には もう 新（あたら）しい エアコンが 付（つ）けて あります。また、この 地域（ちいき）では ごみは 燃（も）える ごみと 資源（しげん）ごみに 分（わ）けられて います。ペットボトルは 中（なか）を 洗（あら）って おいて から 水曜日（すいようび）の 朝（あさ）に 出（だ）す ことに なって います。",
      "passageVi": "Tuần trước chuyển sang căn hộ mới nên tôi đã xin giấy chứng nhận cư trú tại tòa thị chính. Trong phòng đã gắn sẵn điều hòa mới. Ngoài ra ở khu vực này rác được phân chia thành rác cháy được và rác tài nguyên. Chai nhựa quy định phải rửa sạch sẵn bên trong rồi mang ra vào sáng thứ Tư.",
      "underlines": ["付（つ）けて あります", "分（わ）けられて います", "洗（あら）って おいて"],
      "vocabNotes": [
        { "word": "住民票（じゅうみんひょう）", "meaning": "giấy chứng nhận cư trú" },
        { "word": "資源（しげん）ごみ", "meaning": "rác tài nguyên tái chế" },
        { "word": "指定（してい）の袋（ふくろ）", "meaning": "túi rác quy định của thành phố" }
      ],
      "questions": [
        {
          "id": "n4-04-q1",
          "qJp": "ペットボトルを 出（だ）す 前（まえ）に 何（なに）を しますか。",
          "qVi": "Trước khi mang chai nhựa ra đổ cần làm gì?",
          "targetGrammar": "N4 Bài 4 · 〜ておきます・〜ことになっています",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "中（なか）を 水（みず）で 洗（あら）って おきます。", "vi": "Rửa sạch bên trong bằng nước trước." },
            { "level": "expanded", "label": "Mở rộng", "jp": "中（なか）を きれいに 洗（あら）って おいて から、水曜日（すいようび）の 朝（あさ） 8時（はちじ）までに 出（だ）す ことに なって います。", "vi": "Rửa sạch sẵn bên trong rồi theo quy định mang ra trước 8h sáng thứ Tư." },
            { "level": "alt", "label": "Khác", "jp": "ラベルを はがして 資源（しげん）ごみの カゴに 入（い）れます。", "vi": "Bóc nhãn rồi bỏ vào rổ rác tài nguyên." }
          ]
        },
        {
          "id": "n4-04-q2",
          "qJp": "引（ひ）っ越（こ）した 後（あと）で、市役所（しやくしょ）で 何（なに）を しましたか。",
          "qVi": "Sau khi chuyển nhà bạn đã làm gì ở tòa thị chính?",
          "targetGrammar": "N4 Bài 4 · Thủ tục hành chính",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "住民票（じゅうみんひょう）を もらいました。", "vi": "Tôi đã lấy giấy chứng nhận cư trú." },
            { "level": "expanded", "label": "Mở rộng", "jp": "在留（ざいりゅう）カードを 見（み）せて 転入届（てんにゅうとどけ）を 出（だ）し、住民票（じゅうみんひょう）の 手続き（てつづき）も 済（す）ませました。", "vi": "Xuất trình thẻ cư trú nộp giấy chuyển đến và làm xong thủ tục lấy giấy cư trú." },
            { "level": "alt", "label": "Khác", "jp": "健康保険（けんこうほけん）の 住所（じゅうしょ）も 変更（へんこう）しました。", "vi": "Đổi cả địa chỉ bảo hiểm y tế nữa." }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "ミンさん",
        "scenarioTitle": "Lỡ quên chìa khóa trong phòng khi đi đổ rác -> Nhờ quản lý mở cửa",
        "timelineHint": "Quên chìa khóa trong nhà → Khóa tự động sập → Xin bác quản lý chìa dự phòng",
        "panels": [
          { "stepNumber": 1, "characterLabels": ["ミン"], "actionDescJp": "カギを 置（お）いた まま 出（で）ます", "actionDescVi": "Để nguyên chìa khóa trong phòng rồi đi đổ rác", "sceneType": "home", "location": "Cửa phòng", "iconName": "Package", "detailHint": "Quên khóa trong phòng" },
          { "stepNumber": 2, "characterLabels": ["ミン"], "actionDescJp": "ドアが 閉（し）まって 困（こま）ります", "actionDescVi": "Cửa sập lại không vào được", "sceneType": "home", "location": "Hành lang", "iconName": "Activity", "detailHint": "Đứng ngoài cửa khóa" },
          { "stepNumber": 3, "characterLabels": ["ミン", "管理人"], "actionDescJp": "管理人（かんりにん）さんに 助（たす）けて もらいます", "actionDescVi": "Nhờ quản lý lấy chìa dự phòng", "sceneType": "office", "location": "Phòng quản lý", "iconName": "Heart", "detailHint": "Nhờ quản lý mở cửa" }
        ],
        "question": {
          "id": "n4-04-pq",
          "qJp": "カギを 部屋（へや）に 忘（わす）れて しまった とき、管理人（かんりにん）さんに どう お願（ねが）いしますか。",
          "qVi": "Khi lỡ quên chìa khóa trong phòng, bạn nhờ bác quản lý thế nào?",
          "targetGrammar": "N4 Bài 4 · 〜たまま・〜てしまいました",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "すみません、カギを 部屋（へや）に 忘（わす）れて しまいました。", "vi": "Xin lỗi bác, cháu lỡ quên chìa khóa trong phòng rồi ạ." },
            { "level": "expanded", "label": "Mở rộng", "jp": "申（もう）し訳（わけ）ありません。ごみを 出（だ）しに 来（き）た とき、カギを 部屋（へや）に 置（お）いた まま 出（で）て しまったんですが、開（あ）けて いただけませんか。", "vi": "Xin lỗi bác. Lúc mang rác ra cháu lỡ để nguyên chìa khóa trong phòng rồi đi ra, bác mở giúp cháu được không ạ?" },
            { "level": "alt", "label": "Khác", "jp": "予備（よび）の カギを お借（か）り しても よろしいでしょうか。", "vi": "Cho cháu mượn chìa khóa dự phòng một lát được không ạ?" }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "n4-04-fq1",
          "qJp": "部屋（へや）を 探（さが）す とき、どんな 条件（じょうけん）を 大切（たいせつ）に しますか。",
          "qVi": "Khi tìm phòng trọ ở Nhật, bạn coi trọng những điều kiện nào?",
          "targetGrammar": "N4 Bài 4 · Tự do + từ vựng nhà ở",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "家賃（やちん）が 安（やす）くて、駅（えき）に 近（ちか）い 部屋（へや）が いいです。", "vi": "Phòng có tiền thuê rẻ và gần ga là tốt nhất." },
            { "level": "expanded", "label": "Mở rộng", "jp": "私（わたし）は 家賃（やちん）の 安（やす）さ と 駅（えき）からの 近（ちか）さ、そして 最初（さいしょ）から エアコンが 付（つ）いて いるか どうかを 確認（かくにん）します。", "vi": "Tôi kiểm tra giá thuê có rẻ không, khoảng cách gần ga và xem đã lắp sẵn điều hòa từ đầu chưa." },
            { "level": "alt", "label": "Khác", "jp": "日当（ひあ）たりが よくて、ベランダが 広（ひろ）い 2階（にかい） 以上（いじょう）の 部屋（へや）を 選（えら）ぶ ことに して います。", "vi": "Tôi chọn phòng từ tầng 2 trở lên nắng tốt và ban công rộng." }
          ]
        },
        {
          "id": "n4-04-fq2",
          "qJp": "地震（じしん）の ために 部屋（へや）に 何（なに）を 準備（じゅんび）して おきますか。",
          "qVi": "Để phòng ngừa động đất, bạn chuẩn bị sẵn gì trong phòng?",
          "targetGrammar": "N4 Bài 4 · 〜ために + 〜ておきます",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "水（みず）と 懐中電灯（かいちゅうでんとう）を 買（か）って おきます。", "vi": "Mua sẵn nước uống và đèn pin." },
            { "level": "expanded", "label": "Mở rộng", "jp": "いつでも 逃（に）げられる ように、玄関（げんかん）の 横（よこ）に 水（みず）と 非常（ひじょう）食（しょく）と 在留（ざいりゅう）カードの コピーを 入（い）れた リュックを 置（お）いて おきます。", "vi": "Để chạy thoát bất cứ lúc nào, tôi để sẵn ba lô đựng nước, đồ ăn khẩn cấp và bản sao thẻ cư trú cạnh cửa ra vào." },
            { "level": "alt", "label": "Khác", "jp": "近所（きんじょ）の 避難（ひなん）場所（ばしょ）を 地図（ちず）で 確（たし）かめて おきます。", "vi": "Kiểm tra sẵn địa điểm lánh nạn gần nhà trên bản đồ." }
          ]
        }
      ]
    }
  },
  {
    "id": "de-n4-05",
    "level": "N4",
    "title": "N4 Chủ đề 5 · Phòng khám, Sức khỏe & Hiệu thuốc",
    "shortTitle": "N4 · Bệnh viện & Sức khỏe",
    "focusGrammar": "N4 Chủ đề 5 · 〜そうです・〜ようです・〜たほうがいい・〜ようにします",
    "badge": "Đề N4 · 05",
    "katakanaWords": ["クリニック", "インフルエンザ", "アレルギー", "カプセル"],
    "reading": {
      "title": "内科（ないか）の 診察（しんさつ）と 薬剤師（やくざいし）の 説明（せつめい）",
      "passageJp": "昨日（きのう）から のどが 痛（いた）くて 寒気（さむけ）が したので、今朝（けさ） 健康保険証（けんこうほけんしょう）を 持（も）って 近（ちか）くの クリニックへ 行（い）きました。検査（けんさ）を して いただいた 結果（けっか）、インフルエンザでは ない ようですが、強（つよ）い 風邪（かぜ）の ようです。お医者（いしゃ）さんに 「熱（ねつ）が ある ときは お風呂（ふろ）に 入（はい）らない ほうが いいですよ」と 言（い）われた ので、薬（くすり）を 飲（の）んで ゆっくり 休（やす）む ように します。",
      "passageVi": "Từ hôm qua đau họng và ớn lạnh nên sáng nay tôi mang thẻ bảo hiểm y tế tới phòng khám gần nhà. Sau khi được xét nghiệm, dường như không phải cúm nhưng có vẻ là cảm nặng. Vì bác sĩ dặn 'Khi sốt không nên ngâm bồn tắm đâu', tôi uống thuốc rồi cố gắng nghỉ ngơi thoải mái.",
      "underlines": ["ない ようです", "入（はい）らない ほうが いい", "休（やす）む ように します"],
      "vocabNotes": [
        { "word": "問診票（もんしんひょう）", "meaning": "phiếu khai bệnh" },
        { "word": "処方箋（しょほうせん）", "meaning": "đơn thuốc" },
        { "word": "休養（きゅうよう）する", "meaning": "nghỉ dưỡng sức" }
      ],
      "questions": [
        {
          "id": "n4-05-q1",
          "qJp": "検査（けんさ）の 結果（けっか）、病気（びょうき）は 何（なん）の ようですか。",
          "qVi": "Sau khi xét nghiệm, dường như bị bệnh gì?",
          "targetGrammar": "N4 Bài 5 · 〜ようです",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "強（つよ）い 風邪（かぜ）の ようです。", "vi": "Dường như là cảm nặng ạ." },
            { "level": "expanded", "label": "Mở rộng", "jp": "インフルエンザでは ない ようですが、高（たか）い 熱（ねつ）が 出（で）る 強（つよ）い 風邪（かぜ）の ようです。", "vi": "Dường như không phải cúm mùa mà là cảm nặng có sốt cao ạ." },
            { "level": "alt", "label": "Khác", "jp": "薬（くすり）を 飲（の）めば 3日（みっか）で 治（なお）りそう だと 言（い）われました。", "vi": "Bác sĩ bảo uống thuốc có vẻ 3 ngày là khỏi." }
          ]
        },
        {
          "id": "n4-05-q2",
          "qJp": "熱（ねつ）が ある とき、お医者（いしゃ）さんは 何（なに）を しない ほうが いいと 言（い）いましたか。",
          "qVi": "Khi đang sốt bác sĩ dặn không nên làm gì?",
          "targetGrammar": "N4 Bài 5 · 〜ないほうがいいです",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "お風呂（ふろ）に 入（はい）らない ほうが いいと 言（い）われました。", "vi": "Được dặn không nên vào bồn tắm." },
            { "level": "expanded", "label": "Mở rộng", "jp": "体（からだ）が 疲（つか）れる ので、お風呂（ふろ）に 入（はい）ったり 外（そと）を 走（はし）ったり しない ほうが いいと 言（い）われました。", "vi": "Vì sẽ làm cơ thể mệt thêm nên bác sĩ bảo không nên ngâm bồn hay chạy bộ ngoài trời." },
            { "level": "alt", "label": "Khác", "jp": "薬（くすり）を 飲（の）んだ あと 自転車（じてんしゃ）に 乗（の）らない ほうが いいです。", "vi": "Sau khi uống thuốc không nên đi xe đạp." }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "ケンさん",
        "scenarioTitle": "Bị sốt, ho tại nhà -> Khám nội khoa -> Lấy thuốc ở hiệu thuốc",
        "timelineHint": "Sốt ớn lạnh → Gặp bác sĩ khám → Nhận thuốc ở quầy dược sĩ",
        "panels": [
          { "stepNumber": 1, "characterLabels": ["ケン"], "actionDescJp": "朝（あさ）から 熱（ねつ）と 寒気（さむけ）が します", "actionDescVi": "Sốt 38.2 độ và ớn lạnh", "sceneType": "home", "location": "Nhà trọ", "iconName": "Activity", "detailHint": "Phát sốt ớn lạnh" },
          { "stepNumber": 2, "characterLabels": ["ケン", "医者"], "actionDescJp": "病院（びょういん）で 問診票（もんしんひょう）を 書（か）きます", "actionDescVi": "Điền phiếu bệnh và khám bác sĩ", "sceneType": "clinic", "location": "Phòng khám", "iconName": "Heart", "detailHint": "Điền phiếu và khám bệnh" },
          { "stepNumber": 3, "characterLabels": ["ケン", "薬剤師"], "actionDescJp": "薬局（やっきょく）で 飲（の）み方（かた）を 聞（き）きます", "actionDescVi": "Nghe dược sĩ dặn cách uống thuốc", "sceneType": "shop", "location": "Hiệu thuốc", "iconName": "BookOpen", "detailHint": "Lấy thuốc theo đơn" }
        ],
        "question": {
          "id": "n4-05-pq",
          "qJp": "お医者（いしゃ）さんに 「今日（きょう）は どう なさいましたか」と 聞（き）かれたら、どう 症状（しょうじょう）を 伝（つた）えますか。",
          "qVi": "Nếu bác sĩ hỏi 'Hôm nay bạn thấy trong người thế nào?', bạn mô tả triệu chứng ra sao?",
          "targetGrammar": "N4 Bài 5 · 〜んです + モー tả triệu chứng",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "昨日（きのう）から 熱（ねつ）が あって、のどが 痛（いた）いです。", "vi": "Từ hôm qua em bị sốt và đau họng ạ." },
            { "level": "expanded", "label": "Mở rộng", "jp": "昨日（きのう）の 夜（よる）から 38度（ど）の 熱（ねつ）が 出（で）て、せきと 寒気（さむけ）も 止（と）まらないんです。少（すこ）し めまいも します。", "vi": "Từ tối qua em bị sốt 38 độ, ho và ớn lạnh không dứt ạ. Còn hơi chóng mặt nữa." },
            { "level": "alt", "label": "Khác", "jp": "お腹（なか）の 調子（ちょうし）が 悪（わる）くて、少（すこ）し 吐（は）き気（け）が します。", "vi": "Bụng dạ em không ổn và thấy hơi buồn nôn ạ." }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "n4-05-fq1",
          "qJp": "風邪（かぜ）を ひかない ように、毎日（まいにち） どんな ことを 気（き）をつけて いますか。",
          "qVi": "Để không bị cảm, mỗi ngày bạn chú ý duy trì thói quen gì?",
          "targetGrammar": "N4 Bài 5 · 〜ようにしています",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "外（そと）から 帰（かえ）ったら 手洗（てあら）いと うがいを する ように して います。", "vi": "Đi ngoài về tôi cố gắng rửa tay và súc họng." },
            { "level": "expanded", "label": "Mở rộng", "jp": "毎日（まいにち） 手洗（てあら）いと うがいを しっかり して、野菜（やさい）を たくさん 食（た）べて 早（はや）めに 寝（ね）る ように して います。", "vi": "Mỗi ngày tôi rửa tay súc họng kỹ, ăn nhiều rau và cố gắng đi ngủ sớm." },
            { "level": "alt", "label": "Khác", "jp": "週（しゅう）に 2回（にかい）は 公園（こうえん）を 走（はし）る ように なりました。", "vi": "Tôi đã hình thành thói quen chạy bộ ở công viên tuần 2 lần." }
          ]
        },
        {
          "id": "n4-05-fq2",
          "qJp": "友達（ともだち）が 風邪（かぜ）で 休（やす）んで いる とき、何（なに）と アドバイスしますか。",
          "qVi": "Khi bạn bị cảm nghỉ học, bạn khuyên bạn ấy thế nào?",
          "targetGrammar": "N4 Bài 5 · 〜たほうがいいですよ",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "早（はや）めに 病院（びょういん）へ 行（い）った ほうが いいよ。", "vi": "Cậu nên đi bệnh viện sớm đi nhé." },
            { "level": "expanded", "label": "Mở rộng", "jp": "無理（むり）をして 学校（がっこう）へ 行（い）かない ほうが いいよ。今日（きょう）は アルバイトも 休（やす）んで、暖（あたた）かく して 寝（ね）た ほうが いいよ。", "vi": "Đừng cố đi học làm gì. Hôm nay nghỉ cả làm thêm, giữ ấm rồi ngủ nghỉ đi." },
            { "level": "alt", "label": "Khác", "jp": "お大事（だいじ）にね。ノートは 僕（ぼく）が コピーして 持（も）って いくよ。", "vi": "Mau khỏe nhé. Vở ghi để tớ photo mang qua cho." }
          ]
        }
      ]
    }
  },
  {
    "id": "de-n4-06",
    "level": "N4",
    "title": "N4 Chủ đề 6 · Phỏng vấn & Đi làm thêm",
    "shortTitle": "N4 · Việc làm thêm",
    "focusGrammar": "N4 Chủ đề 6 · V-たことがある・Vながら・使役形・使役受身・〜ずに",
    "badge": "Đề N4 · 06",
    "katakanaWords": ["アルバイト", "シフト", "エプロン", "ミス"],
    "reading": {
      "title": "カフェでの アルバイト 面接（めんせつ）と 研修（けんしゅう）",
      "passageJp": "先週（せんしゅう）、駅（えき）の 前（まえ）の カフェで アルバイトの 面接（めんせつ）を 受（う）けました。日本（にほん）で 働（はたら）いた ことは ありませんが、国（くに）の お店（みせ）で 接客（せっきゃく）を した ことが あると 話（はな）しました。店長（てんちょう）は 優（やさ）しくて、「最初は（さいしょは） 失敗（しっぱい）しても いいから、メモを 見（み）ながら 頑張（がんば）って」と 言（い）って くれました。来週（らいしゅう） 試験（しけん）が ある ときは 休（やす）ませて いただけて 本当（ほんとう）に 助（たす）かります。",
      "passageVi": "Tuần trước tôi đi phỏng vấn làm thêm tại quán cà phê trước nhà ga. Tôi kể rằng tuy chưa từng làm ở Nhật nhưng từng có kinh nghiệm phục vụ khách ở quán bên nước. Quản lý rất tốt bụng bảo: 'Ban đầu dù làm sai cũng không sao, hãy vừa xem ghi chú vừa cố gắng nhé'. Tuần sau lúc có kỳ thi còn được anh cho phép nghỉ ca nên đỡ quá.",
      "underlines": ["働（はたら）いた ことは ありません", "見（み）ながら", "休（やす）ませて いただけて"],
      "vocabNotes": [
        { "word": "履歴書（りれきしょ）", "meaning": "sơ yếu lý lịch" },
        { "word": "交通費（こうつうひ）", "meaning": "tiền hỗ trợ đi lại" },
        { "word": "研修（けんしゅう）", "meaning": "đào tạo nhân viên mới" }
      ],
      "questions": [
        {
          "id": "n4-06-q1",
          "qJp": "面接（めんせつ）で、どんな 経験（けいけん）が あると 話（はな）しましたか。",
          "qVi": "Trong buổi phỏng vấn đã kể từng có kinh nghiệm gì?",
          "targetGrammar": "N4 Bài 6 · 〜たことがあります",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "国（くに）の お店（みせ）で 接客（せっきゃく）を した ことが あります。", "vi": "Từng phục vụ khách ở cửa hàng bên quê nhà." },
            { "level": "expanded", "label": "Mở rộng", "jp": "日本（にほん）で アルバイトを した ことは ありませんが、国（くに）の 店（みせ）で お客（きゃく）さまと 接（せっ）する 仕事（しごと）を した ことが あると 話（はな）しました。", "vi": "Tuy chưa từng làm ở Nhật nhưng từng có kinh nghiệm tiếp đón khách hàng ở nước mình." },
            { "level": "alt", "label": "Khác", "jp": "喫茶店（きっさてん）で 働（はたら）いた 経験（けいけん）が あります。", "vi": "Có kinh nghiệm làm tại quán giải khát." }
          ]
        },
        {
          "id": "n4-06-q2",
          "qJp": "店長（てんちょう）は 研修（けんしゅう）に ついて 何（なん）と 言（い）いましたか。",
          "qVi": "Quản lý đã khuyên nhân viên mới điều gì trong lúc đào tạo?",
          "targetGrammar": "N4 Bài 6 · V1ながら、V2",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "メモを 見（み）ながら 頑張（がんば）って と 言（い）いました。", "vi": "Bảo hãy vừa nhìn ghi chú vừa cố gắng." },
            { "level": "expanded", "label": "Mở rộng", "jp": "「最初（さいしょ）は 失敗（しっぱい）しても いいから、メモを 見（み）ながら 覚（おぼ）えて 頑張（がんば）って」と 励（はげ）まして くれました。", "vi": "Anh ấy động viên ban đầu sai cũng không sao, cứ vừa xem ghi chú vừa ghi nhớ." },
            { "level": "alt", "label": "Khác", "jp": "焦（あせ）らずに、メモを 取（と）りながら 仕事（しごと）を 覚（おぼ）える ように 言（い）われました。", "vi": "Được dặn không vội vàng, vừa ghi chép vừa học việc." }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "ミンさん",
        "scenarioTitle": "Ngày đầu vào ca -> Làm theo hướng dẫn của senpai -> Nhận lương đầu tiên",
        "timelineHint": "Thay đồng phục rửa tay → Vừa nghe vừa ghi chú → Cuối tháng nhận lương",
        "panels": [
          { "stepNumber": 1, "characterLabels": ["ミン"], "actionDescJp": "制服（せいふく）と エプロンを 着（き）ます", "actionDescVi": "Thay đồng phục tạp dề", "sceneType": "shop", "location": "Phòng thay đồ", "iconName": "Package", "detailHint": "Mặc đồng phục vào ca" },
          { "stepNumber": 2, "characterLabels": ["ミン", "先輩"], "actionDescJp": "先輩（せんぱい）に 習（なら）いながら メモします", "actionDescVi": "Vừa học việc vừa ghi chú", "sceneType": "shop", "location": "Quầy cà phê", "iconName": "Coffee", "detailHint": "Học việc cùng senpai" },
          { "stepNumber": 3, "characterLabels": ["ミン"], "actionDescJp": "初めて（はじめて）の お給料（きゅうりょう）を もらいます", "actionDescVi": "Nhận tháng lương đầu", "sceneType": "home", "location": "Nhà trọ", "iconName": "CreditCard", "detailHint": "Nhận lương làm thêm" }
        ],
        "question": {
          "id": "n4-06-pq",
          "qJp": "学校（がっこう）の テストの 日（ひ）、店長（てんちょう）に アルバイトを 休（やす）みたいと お願（ねが）いする とき、何（なん）と 言（い）いますか。",
          "qVi": "Ngày thi ở trường, bạn xin quản lý nghỉ ca làm thêm thế nào?",
          "targetGrammar": "N4 Bài 6 · 使役形 + 〜ていただけませんか",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "テストが あるので、木曜日（もくようび）を 休（やす）ませて いただけませんか。", "vi": "Vì có lịch thi nên cho em nghỉ ngày thứ Năm được không ạ?" },
            { "level": "expanded", "label": "Mở rộng", "jp": "店長（てんちょう）、来週（らいしゅう）の 木曜日（もくようび）に 大切（たいせつ）な 試験（しけん）が 入（はい）って しまった ので、金曜日（きんようび）と シフトを 交代（こうたい）させて いただけないでしょうか。", "vi": "Anh quản lý ơi, thứ Năm tuần sau em trùng lịch thi quan trọng, anh cho phép em đổi ca sang thứ Sáu được không ạ?" },
            { "level": "alt", "label": "Khác", "jp": "遅刻（ちこく）せずに、試験（しけん）が 終（お）わったら すぐ 来（き）ますので、夕方（ゆうがた）から 働（はたら）かせて ください。", "vi": "Thi xong em tới ngay không đi muộn, cho em làm từ chiều tối ạ." }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "n4-06-fq1",
          "qJp": "アルバイトの 面接（めんせつ）で 「なぜ この 店（みせ）を 選（えら）びましたか」と 聞（き）かれたら 何（なん）と 答（こた）えますか。",
          "qVi": "Nếu khi phỏng vấn được hỏi 'Tại sao bạn chọn quán này?', bạn trả lời ra sao?",
          "targetGrammar": "N4 Bài 6 · Lý do xin việc + Kính ngữ",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "駅（えき）から 近（ちか）くて 通（かよ）いやすい からです。", "vi": "Vì gần ga nên tiện đi lại ạ." },
            { "level": "expanded", "label": "Mở rộng", "jp": "家（いえ）から 通（かよ）いやすいですし、お客（きゃく）さまと 笑顔（えがお）で 日本語（にほんご）を 話（はな）しながら 成長（せいちょう）したいと 思（おも）った からです。", "vi": "Vì vừa dễ đi từ nhà lại vừa muốn phát triển bản thân qua việc mỉm cười trò chuyện tiếng Nhật với khách ạ." },
            { "level": "alt", "label": "Khác", "jp": "先輩（せんぱい）に 紹介（しょうかい）して いただき、雰囲気（ふんいき）が すばらしいと 聞（き）いた からです。", "vi": "Vì được đàn anh giới thiệu và nghe nói không khí làm việc rất tốt ạ." }
          ]
        },
        {
          "id": "n4-06-fq2",
          "qJp": "仕事（しごと）で 同じ（おなじ） ミスを しない ために、どんな ことを して いますか。",
          "qVi": "Để không lặp lại lỗi sai trong công việc, bạn thường làm gì?",
          "targetGrammar": "N4 Bài 6 · 〜ずに・〜てばかりいないように",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "大切（たいせつ）な ことは 忘（わす）れずに メモして おきます。", "vi": "Những việc quan trọng tôi không quên ghi chú sẵn lại." },
            { "level": "expanded", "label": "Mở rộng", "jp": "失敗（しっぱい）して ばかり いない ように、先輩（せんぱい）の 説明（せつめい）を 聞（き）きながら メモを 取（と）り、確認（かくにん）せずに 出（だ）さない ように して います。", "vi": "Để không làm sai suốt, tôi vừa nghe đàn anh giải thích vừa ghi chú và không bao giờ đưa ra khi chưa kiểm tra lại." },
            { "level": "alt", "label": "Khác", "jp": "わからない ことは そのままに せず、すぐ 質問（しつもん）します。", "vi": "Điều chưa rõ thì không để nguyên vậy mà hỏi ngay." }
          ]
        }
      ]
    }
  },
  {
    "id": "de-n4-07",
    "level": "N4",
    "title": "N4 Chủ đề 7 · Tâm sự, Rắc rối & Cảm xúc",
    "shortTitle": "N4 · Cảm xúc & Bạn bè",
    "focusGrammar": "N4 Chủ đề 7 · 迷惑の受身・〜のに・の (danh từ hóa)・〜てかまいません",
    "badge": "Đề N4 · 07",
    "katakanaWords": ["カップ", "プレゼント", "ハンカチ", "デート"],
    "reading": {
      "title": "散々（さんざん）な 一日（いちにち）と 友達（ともだち）の 優（やさ）しさ",
      "passageJp": "昨日（きのう）の 朝（あさ）、家（いえ）を 出（で）た ばかり なのに、急（きゅう）に 雨（あめ）に 降（ふ）られて しまいました。電車（でんしゃ）の 中（なか）でも 隣（となり）の 人（ひと）に 足（あし）を 踏（ふ）まれて、とても がっかりしました。しかも 店（みせ）では、うっかり コップを 落（お）として 割（わ）って しまった ため 店長（てんちょう）に 叱（しか）られました。でも、親友（しんゆう）の アキさんが 「大変（たいへん）だったね」と 優（やさ）しく 慰（なぐさ）めて くれて、心（こころ）から 安心（あんしん）しました。",
      "passageVi": "Sáng hôm qua rõ ràng vừa mới ra khỏi nhà xong thế mà đột nhiên bị mưa ướt hết. Trên tàu điện còn bị người bên cạnh dẫm lên chân làm tôi chán nản vô cùng. Đã thế ở quán vì lỡ làm rơi vỡ mất chiếc cốc nên bị quản lý mắng. Thế nhưng cô bạn thân Aki đã dịu dàng an ủi khiến tôi yên tâm từ tận đáy lòng.",
      "underlines": ["雨（あめ）に 降（ふ）られて", "足（あし）を 踏（ふ）まれて", "割（わ）って しまった"],
      "vocabNotes": [
        { "word": "がっかりする", "meaning": "thất vọng, chán nản" },
        { "word": "仲直（なかなお）りする", "meaning": "làm lành với nhau" },
        { "word": "叱（しか）られる", "meaning": "bị mắng (bị động)" }
      ],
      "questions": [
        {
          "id": "n4-07-q1",
          "qJp": "昨日（きのう）の 朝（あさ）、どんな 嫌（いや）な ことが ありましたか。",
          "qVi": "Sáng hôm qua đã xảy ra những chuyện xui xẻo gì?",
          "targetGrammar": "N4 Bài 7 · Bị động chịu thiệt hại 迷惑の受身",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "雨（あめ）に 降（ふ）られて、電車（でんしゃ）で 足（あし）を 踏（ふ）まれました。", "vi": "Bị mưa tạt ướt và bị dẫm chân trên tàu." },
            { "level": "expanded", "label": "Mở rộng", "jp": "家（いえ）を 出（で）た ばかりなのに 雨（あめ）に 降（ふ）られた 上（うえ）に、電車（でんしゃ）で 足（あし）を 踏（ふ）まれて、アルバイト先（さき）でも 叱（しか）られました。", "vi": "Vừa ra khỏi nhà đã dính mưa, lên tàu lại bị dẫm chân, tới chỗ làm thêm còn bị mắng." },
            { "level": "alt", "label": "Khác", "jp": "大切（たいせつ）な コップが 割（わ）れて 叱（しか）られて しまいました。", "vi": "Làm vỡ cốc nên bị mắng." }
          ]
        },
        {
          "id": "n4-07-q2",
          "qJp": "どうして 最後（さいご）は 安心（あんしん）しましたか。",
          "qVi": "Tại sao cuối cùng lại cảm thấy yên tâm?",
          "targetGrammar": "N4 Bài 7 · 〜て（cảm xúc）",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "親友（しんゆう）が 慰（なぐさ）めて くれた からです。", "vi": "Vì bạn thân đã an ủi." },
            { "level": "expanded", "label": "Mở rộng", "jp": "落ち込（おちこ）んで いた とき、親友（しんゆう）の アキさんが 話（はなし）を 聞（き）いて 優（やさ）しく 慰（なぐさ）めて くれた ので 安心（あんしん）しました。", "vi": "Khi đang chán nản được bạn thân lắng nghe và dịu dàng an ủi nên yên tâm hẳn." },
            { "level": "alt", "label": "Khác", "jp": "友達（ともだち）の 優（やさ）しさを 感（かん）じて うれしく なりました。", "vi": "Cảm nhận được sự dịu dàng của bạn nên vui trở lại." }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "ミンさん",
        "scenarioTitle": "Lỡ làm vỡ cốc bạn -> Thành thật xin lỗi -> Cùng bạn uống trà làm lành",
        "timelineHint": "Làm rơi vỡ cốc → Tới xin lỗi tặng cốc mới → Làm lành cười vui",
        "panels": [
          { "stepNumber": 1, "characterLabels": ["ミン"], "actionDescJp": "友達（ともだち）の カップを 割（わ）ります", "actionDescVi": "Làm rơi vỡ cốc của bạn", "sceneType": "home", "location": "Phòng bạn", "iconName": "Package", "detailHint": "Làm rơi vỡ cốc bạn" },
          { "stepNumber": 2, "characterLabels": ["ミン", "ケン"], "actionDescJp": "正直（しょうじき）に ごめん と 謝（あやま）ります", "actionDescVi": "Thành thật xin lỗi bạn", "sceneType": "home", "location": "Cửa nhà", "iconName": "Heart", "detailHint": "Chủ động xin lỗi" },
          { "stepNumber": 3, "characterLabels": ["ミン", "ケン"], "actionDescJp": "仲直（なかなお）り して コーヒーを 飲（の）みます", "actionDescVi": "Làm lành và uống trà cùng nhau", "sceneType": "home", "location": "Bàn ăn", "iconName": "Coffee", "detailHint": "Làm lành vui vẻ" }
        ],
        "question": {
          "id": "n4-07-pq",
          "qJp": "友達（ともだち）の 大切（たいせつ）な ものを 壊（こわ）して しまった とき、どうやって 仲直（なかなお）り しますか。",
          "qVi": "Khi lỡ làm hỏng món đồ quý của bạn, bạn làm lành như thế nào?",
          "targetGrammar": "N4 Bài 7 · Tha động từ + 〜てしまいました・〜のに",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "嘘（うそ）を つかずに すぐ 謝（あやま）ります。", "vi": "Không nói dối mà xin lỗi ngay lập tức." },
            { "level": "expanded", "label": "Mở rộng", "jp": "大切（たいせつ）な カップを 落（お）として 割（わ）って しまった とき、本当（ほんとう）の ことを 話（はな）して 「ごめんね」と 心（こころ）から 謝（あやま）れば 許（ゆる）して もらえると 思（おも）います。", "vi": "Khi lỡ làm vỡ cốc quý, nói thật và xin lỗi chân thành thì sẽ được bạn tha thứ." },
            { "level": "alt", "label": "Khác", "jp": "新（あたら）しい お土産（みやげ）を 買（か）って 行（い）って 謝（あやま）ります。", "vi": "Mua quà mới tới tạ lỗi với bạn." }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "n4-07-fq1",
          "qJp": "日本（にほん）へ 来（き）て から、一番（いちばん） 驚（おどろ）いた ことは 何（なん）ですか。",
          "qVi": "Từ khi sang Nhật (hoặc học tiếng Nhật), điều khiến bạn ngạc nhiên nhất là gì?",
          "targetGrammar": "N4 Bài 7 · Danh từ hóa の",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "電車（でんしゃ）が 時間（じかん） 通（どお）りに 来（く）る のに 驚（おどろ）きました。", "vi": "Tôi ngạc nhiên vì tàu điện đến đúng giờ chuẩn xác." },
            { "level": "expanded", "label": "Mở rộng", "jp": "財布（さいふ）を 駅（えき）に 忘（わす）れたのに、交番（こうばん）に 届（とど）けられて いて 無事（ぶじ）に 戻（もど）って 来（き）た のに 本当（ほんとう）に びっくりしました。", "vi": "Tôi thực sự bất ngờ khi lỡ quên ví ở ga thế mà lại được nộp đồn cảnh sát và trả về nguyên vẹn." },
            { "level": "alt", "label": "Khác", "jp": "夜（よる）も 街（まち）が 安全（あんぜん）で 静（しず）かな のが うれしいです。", "vi": "Tôi vui vì ban đêm đường phố vẫn an toàn và yên tĩnh." }
          ]
        },
        {
          "id": "n4-07-fq2",
          "qJp": "今（いま） 部屋（へや）の 窓（まど）を 開（あ）けて も かまいませんか。",
          "qVi": "Bây giờ mở cửa sổ phòng ra có sao không?",
          "targetGrammar": "N4 Bài 7 · 〜てもかまいません",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "ええ、かまいませんよ。", "vi": "Vâng, chẳng sao cả đâu." },
            { "level": "expanded", "label": "Mở rộng", "jp": "ええ、全（まった）く かまいませんよ。今日（きょう）は 涼（すず）しい 風（かぜ）が 吹（ふ）いて いて 気持（きも）ちが いいですから、どうぞ 開（あ）けて ください。", "vi": "Vâng chẳng sao đâu ạ. Hôm nay gió mát dễ chịu nên cứ mở tự nhiên ạ." },
            { "level": "alt", "label": "Khác", "jp": "すみません、外（そと）が 寒（さむ）い ので 閉（し）めた ままに して いただけませんか。", "vi": "Xin lỗi, ngoài trời lạnh nên cứ để đóng nguyên giúp mình được không?" }
          ]
        }
      ]
    }
  },
  {
    "id": "de-n4-08",
    "level": "N4",
    "title": "N4 Chủ đề 8 · Kế hoạch Du lịch & Ước mơ tương lai",
    "shortTitle": "N4 · Du lịch & Tương lai",
    "focusGrammar": "N4 Chủ đề 8 · 意向形 + と思います・つもり・予定・〜ために・〜ば〜ほど",
    "badge": "Đề N4 · 08",
    "katakanaWords": ["ホテル", "ガイドブック", "チェックイン", "キャンセル"],
    "reading": {
      "title": "箱根（はこね）の 旅館（りょかん）と 将来（しょうらい）の 計画（けいかく）",
      "passageJp": "来月（らいげつ）の 連休（れんきゅう）に、友達（ともだち）と 1泊（いっぱく）2日（ふつか）で 箱根（はこね）へ 旅行（りょこう）しようと 思（おも）って います。もう 温泉（おんせん）と 露天風呂（ろてんぶろ）が ある 和室（わしつ）の 旅館（りょかん）を 予約（よやく）しました。お金（かね）を 節約（せつやく）する ために、早（はや）めに 予約（よやく）すれば する ほど 料金（りょうきん）が 安（やす）く なります。来年（らいねん）は 大学（だいがく）へ 進学（しんがく）する つもりです。",
      "passageVi": "Kỳ nghỉ dài tháng sau tôi dự định cùng bạn bè đi du lịch Hakone 2 ngày 1 đêm. Chúng tôi đã đặt trước lữ quán phòng chiếu Nhật có suối nước nóng và bồn tắm ngoài trời rồi. Để tiết kiệm tiền, đặt phòng càng sớm thì giá càng rẻ hơn. Sang năm tôi dự định học lên đại học.",
      "underlines": ["旅行（りょこう）しようと 思（おも）って います", "予約（よやく）すれば する ほど", "進学（しんがく）する つもり"],
      "vocabNotes": [
        { "word": "露天風呂（ろてんぶろ）", "meaning": "bồn tắm lộ thiên ngoài trời" },
        { "word": "1泊（いっぱく）2日（ふつか）", "meaning": "2 ngày 1 đêm" },
        { "word": "進学（しんがく）する", "meaning": "học lên bậc cao hơn" }
      ],
      "questions": [
        {
          "id": "n4-08-q1",
          "qJp": "どこに、どの くらいの 期間（きかん） 泊（と）まる つもりですか。",
          "qVi": "Dự định nghỉ ở đâu và trong bao lâu?",
          "targetGrammar": "N4 Bài 8 · 意向形 + 〜ようと思っています",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "箱根（はこね）の 旅館（りょかん）に 1泊（いっぱく）2日（ふつか）で 泊（と）まります。", "vi": "Nghỉ ở lữ quán Hakone 2 ngày 1 đêm." },
            { "level": "expanded", "label": "Mở rộng", "jp": "温泉（おんせん）と 露天風呂（ろてんぶろ）が 楽（たの）しめる 箱根（はこね）の 和室（わしつ）の 旅館（りょかん）に 1泊（いっぱく）2日（ふつか）で 泊（と）まろうと 思（おも）って います。", "vi": "Tôi dự định nghỉ 2 ngày 1 đêm tại lữ quán phòng kiểu Nhật có suối nóng và bồn tắm ngoài trời ở Hakone." },
            { "level": "alt", "label": "Khác", "jp": "予約（よやく）した 旅館（りょかん）で 2食（にしょく）付（つ）き プランに する 予定（よてい）です。", "vi": "Dự kiến chọn gói kèm 2 bữa tại lữ quán đã đặt." }
          ]
        },
        {
          "id": "n4-08-q2",
          "qJp": "どうして 早（はや）めに ホテルを 予約（よやく）しましたか。",
          "qVi": "Tại sao lại đặt khách sạn từ sớm?",
          "targetGrammar": "N4 Bài 8 · 〜ために・〜ば〜ほど",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "料金（りょうきん）が 安（やす）く なる からです。", "vi": "Vì giá phòng sẽ rẻ hơn." },
            { "level": "expanded", "label": "Mở rộng", "jp": "旅行（りょこう）の お金（かね）を 節約（せつやく）する ために、早（はや）く 予約（よやく）すれば する ほど 安（やす）く なる ので 早（はや）めに 決（き）めました。", "vi": "Để tiết kiệm chi phí du lịch, vì đặt càng sớm càng rẻ nên đã chốt sớm." },
            { "level": "alt", "label": "Khác", "jp": "人気（にんき）の 旅館（りょかん）で 部屋（へや）が すぐ 無（な）く なる からです。", "vi": "Vì lữ quán nổi tiếng nhanh hết phòng." }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "リンさん",
        "scenarioTitle": "Lên lịch đi Kyoto -> Tham quan chùa chụp ảnh -> Mua đặc sản mang về",
        "timelineHint": "Lên kế hoạch & đặt vé → Tham quan đền chùa → Mua đặc sản kỷ niệm",
        "panels": [
          { "stepNumber": 1, "characterLabels": ["リン"], "actionDescJp": "ガイドブックで 計画（けいかく）を 立（た）てます", "actionDescVi": "Xem sách hướng dẫn lên lịch trình", "sceneType": "home", "location": "Tại nhà", "iconName": "BookOpen", "detailHint": "Lên kế hoạch du lịch" },
          { "stepNumber": 2, "characterLabels": ["リン"], "actionDescJp": "お寺（てら）で 記念（きねん）写真（しゃしん）を 撮（と）ります", "actionDescVi": "Chụp ảnh kỷ niệm ở chùa cổ", "sceneType": "travel", "location": "Kyoto", "iconName": "Camera", "detailHint": "Tham quan chụp ảnh" },
          { "stepNumber": 3, "characterLabels": ["リン"], "actionDescJp": "お土産（みやげ）を 買（か）って 帰（かえ）ります", "actionDescVi": "Mua quà đặc sản mang về", "sceneType": "shop", "location": "Nhà ga", "iconName": "Gift", "detailHint": "Mua quà mang về" }
        ],
        "question": {
          "id": "n4-08-pq",
          "qJp": "今度（こんど）の 休（やす）みに、どこへ 行（い）って 何（なに）を しようと 思（おも）って いますか。",
          "qVi": "Kỳ nghỉ tới bạn dự định đi đâu và làm gì?",
          "targetGrammar": "N4 Bài 8 · 意向形 + と思っています・〜予定です",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "友達（ともだち）と 京都（きょうと）へ 行（い）こうと 思（おも）って います。", "vi": "Tôi định đi Kyoto cùng bạn bè." },
            { "level": "expanded", "label": "Mở rộng", "jp": "友達（ともだち）と 1泊（いっぱく）2日（ふつか）で 京都（きょうと）へ 旅行（りょこう）しようと 思（おも）って います。有名（ゆうめい）な お寺（てら）を 観光（かんこう）して、名物（めいぶつ）を 食（た）べる 予定（よてい）です。", "vi": "Tôi dự định đi du lịch Kyoto 2 ngày 1 đêm với bạn, tham quan chùa nổi tiếng và thưởng thức đặc sản." },
            { "level": "alt", "label": "Khác", "jp": "家族（かぞく）の ために 温泉（おんせん）旅行（りょこう）を 計画（けいかく）する つもりです。", "vi": "Tôi định lên kế hoạch chuyến du lịch suối nóng cho gia đình." }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "n4-08-fq1",
          "qJp": "将来（しょうらい）の 夢（ゆめ）や 目標（もくひょう）を 叶（かな）える ために、今（いま） 何（なに）を して いますか。",
          "qVi": "Để thực hiện ước mơ hoặc mục tiêu tương lai, hiện tại bạn đang làm gì?",
          "targetGrammar": "N4 Bài 8 · 〜ために",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "JLPTに 合格（ごうかく）する ために 毎日（まいにち） 勉強（べんきょう）して います。", "vi": "Để đỗ JLPT mỗi ngày tôi đều học tập." },
            { "level": "expanded", "label": "Mở rộng", "jp": "将来（しょうらい） 日本（にほん）の IT会社（がいしゃ）で 働（はたら）く ために、今（いま）は N3の 資格（しかく）を 取（と）って、大学（だいがく）へ 進学（しんがく）する 準備（じゅんび）を して います。", "vi": "Để tương lai làm ở công ty IT Nhật Bản, hiện tôi đang chuẩn bị lấy chứng chỉ N3 và học lên đại học." },
            { "level": "alt", "label": "Khác", "jp": "留学（りゅうがく）の 費用（ひよう）を 払（はら）う ために アルバイトを しながら 毎月（まいつき） 貯金（ちょきん）して います。", "vi": "Để trang trải học phí du học tôi vừa làm thêm vừa tiết kiệm hàng tháng." }
          ]
        },
        {
          "id": "n4-08-fq2",
          "qJp": "日本語（にほんご）が 上手（じょうず）に なる ためには、どんな 練習（れんしゅう）が いいと 思（おも）いますか。",
          "qVi": "Để giỏi tiếng Nhật, bạn nghĩ cách luyện tập nào là hiệu quả nhất?",
          "targetGrammar": "N4 Bài 8 · 〜ば〜ほど・〜のに便利",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "毎日（まいにち） 声（こえ）に 出（だ）して 話（はな）す のが いいと 思（おも）います。", "vi": "Tôi nghĩ mỗi ngày nói thành tiếng là tốt nhất." },
            { "level": "expanded", "label": "Mở rộng", "jp": "言葉（ことば）は 使（つか）えば 使（つか）う ほど 上手（じょうず）に なる ので、毎日（まいにち） 10分（じゅっぷん）でも 音声（おんせい）を 聞（き）きながら シャドーイングする のが いいと 思（おも）います。", "vi": "Ngôn ngữ càng dùng càng giỏi, nên dù mỗi ngày 10 phút vừa nghe vừa nói nhại theo sẽ rất hiệu quả." },
            { "level": "alt", "label": "Khác", "jp": "この アプリは 漢字（かんじ）と 発音（はつおん）を 復習（ふくしゅう）する のに とても 便利（べんり）です。", "vi": "Ứng dụng này rất tiện để ôn lại Kanji và phát âm." }
          ]
        }
      ]
    }
  },
  {
    "id": "de-n4-09",
    "level": "N4",
    "title": "N4 Chủ đề 9 · Nhờ vả, Cho – nhận & Cảm ơn",
    "shortTitle": "N4 · Cho nhận & Lễ nghi",
    "focusGrammar": "N4 Chủ đề 9 · 〜てあげる/くれる/もらう・さしあげる/くださる/いただく・〜てほしい",
    "badge": "Đề N4 · 09",
    "katakanaWords": ["メッセージカード", "コーヒー", "カメラ", "プレゼント"],
    "reading": {
      "title": "引（ひ）っ越（こ）しの 感謝（かんしゃ）と お歳暮（せいぼ）",
      "passageJp": "先月（せんげつ） 引（ひ）っ越（こ）した とき、タカシ先輩（せんぱい）が 車（くるま）で 重（おも）い 荷物（にもつ）を 運（はこ）んで くださいました。さらに 部屋（へや）の 机（つくえ）の 組（く）み立（た）ても 手伝（てつだ）って いただいて、本当（ほんとう）に 助（たす）かりました。お礼（れい）に 国（くに）の お菓子（かし）と コーヒーを 差（さ）し上（あ）げたら、先輩（せんぱい）は とても 喜（よろこ）んで くださいました。年末（ねんまつ）の お歳暮（せいぼ）と いう 習慣（しゅうかん）も 大切（たいせつ）に したいです。",
      "passageVi": "Tháng trước lúc tôi chuyển nhà, đàn anh Takashi đã dùng ô tô chở giúp hành lý nặng. Không chỉ thế anh còn phụ lắp giúp bàn học trong phòng, thật sự đỡ cho tôi rất nhiều. Để cảm ơn tôi đã kính biếu anh bánh kẹo và cà phê quê nhà, anh vui lắm. Tôi cũng muốn trân trọng phong tục tặng quà cảm ơn Oseibo cuối năm.",
      "underlines": ["運（はこ）んで くださいました", "手伝（てつだ）って いただいて", "差（さ）し上（あ）げたら"],
      "vocabNotes": [
        { "word": "お歳暮（せいぼ）", "meaning": "quà tri ân cuối năm tháng 12" },
        { "word": "差（さ）し上（あ）げる", "meaning": "kính tặng (khiêm nhường ngữ)" },
        { "word": "おかげで", "meaning": "nhờ ơn ai đó" }
      ],
      "questions": [
        {
          "id": "n4-09-q1",
          "qJp": "タカシ先輩（せんぱい）は 引（ひ）っ越（こ）しの とき 何（なに）を して くれましたか。",
          "qVi": "Đàn anh Takashi đã giúp những việc gì khi chuyển nhà?",
          "targetGrammar": "N4 Bài 9 · 〜てくださる / 〜ていただく",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "車（くるま）で 荷物（にもつ）を 運（はこ）んで くださいました。", "vi": "Anh ấy chở giúp hành lý bằng ô tô." },
            { "level": "expanded", "label": "Mở rộng", "jp": "車（くるま）で 重（おも）い 荷物（にもつ）を 運（はこ）んで くださった 上（うえ）に、部屋（へや）の 机（つくえ）の 組（く）み立（た）ても 手伝（てつだ）って くださいました。", "vi": "Ngoài việc chở đồ nặng bằng xe, anh ấy còn phụ giúp lắp cả bàn học trong phòng." },
            { "level": "alt", "label": "Khác", "jp": "いろいろ 親切（しんせつ）に 手伝（てつだ）って いただきました。", "vi": "Tôi đã được anh nhiệt tình giúp đỡ nhiều việc." }
          ]
        },
        {
          "id": "n4-09-q2",
          "qJp": "お礼（れい）に タカシ先輩（せんぱい）に 何（なに）を 差（さ）し上（あ）げましたか。",
          "qVi": "Để cảm ơn đã kính biếu đàn anh Takashi món gì?",
          "targetGrammar": "N4 Bài 9 · さしあげます",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "国（くに）の お菓子（かし）と コーヒーを 差（さ）し上（あ）げました。", "vi": "Đã biếu bánh kẹo quê nhà và cà phê ạ." },
            { "level": "expanded", "label": "Mở rộng", "jp": "いつも お世話（せわ）に なって いる お礼（れい）に、実家（じっか）から 送（おく）られて 来（き）た お菓子（かし）と コーヒーを 差（さ）し上（あ）げました。", "vi": "Để cảm ơn sự giúp đỡ bấy lâu nay, tôi kính biếu anh hộp bánh gia đình gửi từ quê sang và cà phê." },
            { "level": "alt", "label": "Khác", "jp": "お礼（れい）に お昼（ひる）ご飯（はん）も ごちそうしました。", "vi": "Tôi còn mời anh ấy một bữa cơm trưa nữa." }
          ]
        }
      ]
    },
    "qa": {
      "picture": {
        "characterName": "ミンさん",
        "scenarioTitle": "Nhờ thầy cô/đàn anh sửa bài -> Tặng quà cảm ơn cuối kỳ -> Chúc sức khỏe",
        "timelineHint": "Nhờ sửa bài phát biểu → Biếu quà tri ân → Giữ tình cảm tốt đẹp",
        "panels": [
          { "stepNumber": 1, "characterLabels": ["ミン", "先生"], "actionDescJp": "先生（せんせい）に 作文（さくぶん）を 直（なお）して いただきます", "actionDescVi": "Nhờ thầy giáo sửa bài viết", "sceneType": "school", "location": "Lớp học", "iconName": "BookOpen", "detailHint": "Nhờ thầy sửa bài" },
          { "stepNumber": 2, "characterLabels": ["ミン", "先生"], "actionDescJp": "卒業（そつぎょう）の お礼（れい）に 花（はな）を 差（さ）し上（あ）げます", "actionDescVi": "Kính tặng hoa tri ân thầy cô", "sceneType": "school", "location": "Lễ tổng kết", "iconName": "Gift", "detailHint": "Tặng quà tri ân" },
          { "stepNumber": 3, "characterLabels": ["ミン", "友達"], "actionDescJp": "仲間（なかま）の 大切（たいせつ）さを 感（かん）じます", "actionDescVi": "Trân trọng tình bạn và lời cảm ơn", "sceneType": "home", "location": "Tiệc chia tay", "iconName": "Heart", "detailHint": "Gắn kết tình bạn" }
        ],
        "question": {
          "id": "n4-09-pq",
          "qJp": "今（いま）まで 一番（いちばん） お世話（せわ）に なった 人（ひと）は 誰（だれ）ですか。何（なに）を して くれましたか。",
          "qVi": "Từ trước tới nay người giúp đỡ bạn nhiều nhất là ai? Họ đã làm gì cho bạn?",
          "targetGrammar": "N4 Bài 9 · 〜てくれました / 〜てくださりました",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "日本語（にほんご）の 先生（せんせい）が 優（やさ）しく 教（おし）えて くださいました。", "vi": "Thầy/cô giáo tiếng Nhật đã tận tình dạy dỗ cho tôi." },
            { "level": "expanded", "label": "Mở rộng", "jp": "日本（にほん）へ 来（き）た ばかりの ころ、先輩（せんぱい）が 市役所（しやくしょ）の 手続き（てつづき）や アルバイト探（さが）しを ずっと 手伝（てつだ）って くれた おかげで、とても 助（たす）かりました。", "vi": "Hồi mới sang Nhật, nhờ đàn anh giúp đỡ suốt từ thủ tục tòa thị chính đến tìm việc làm thêm mà tôi đỡ vất vả hơn rất nhiều." },
            { "level": "alt", "label": "Khác", "jp": "両親（りょうしん）が いつも 私（わたし）の 夢（ゆめ）を 応援（おうえん）して くれて います。", "vi": "Bố mẹ lúc nào cũng cổ vũ ước mơ của tôi." }
          ]
        }
      },
      "freeQuestions": [
        {
          "id": "n4-09-fq1",
          "qJp": "お正月（しょうがつ）や 年末（ねんまつ）に 誰（だれ）かに 贈り物（おくりもの）を あげた ことは ありますか。",
          "qVi": "Vào dịp Tết hay cuối năm bạn đã từng tặng quà cho ai chưa?",
          "targetGrammar": "N4 Bài 9 · さしあげる / あげる + お歳暮",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "はい、両親（りょうしん）や お世話（せわ）に なった 先生（せんせい）に お菓子（かし）を 贈（おく）りました。", "vi": "Vâng, tôi đã tặng bánh kẹo cho bố mẹ và thầy cô giúp đỡ mình." },
            { "level": "expanded", "label": "Mở rộng", "jp": "去年（きょねん）の 12月（じゅうにがつ）に、お世話（せわ）に なった 大家（おおや）さんへ お歳暮（せいぼ）として 地元（じもと）の お茶（ちゃ）と お菓子（かし）の セットを 差（さ）し上（あ）げました。", "vi": "Tháng 12 năm ngoái tôi kính biếu bác chủ nhà bộ trà và bánh kẹo quê nhà làm quà Oseibo tri ân." },
            { "level": "alt", "label": "Khác", "jp": "親友（しんゆう）の 誕生日（たんじょうび）に 手作（てづく）りの カードを あげました。", "vi": "Tôi tặng bạn thân thiệp tự làm nhân dịp sinh nhật." }
          ]
        },
        {
          "id": "n4-09-fq2",
          "qJp": "友達（ともだち）や 家族（かぞく）に 「これから こう して ほしい」と 思（おも）う ことは 何（なん）ですか。",
          "qVi": "Với bạn bè hoặc gia đình, bạn có điều gì mong muốn họ sẽ làm trong tương lai?",
          "targetGrammar": "N4 Bài 9 · 〜てほしい・〜ないでほしい",
          "answers": [
            { "level": "basic", "label": "Cơ bản", "jp": "家族（かぞく）には いつまでも 健康（けんこう）で いて ほしいです。", "vi": "Tôi mong gia đình lúc nào cũng luôn khỏe mạnh." },
            { "level": "expanded", "label": "Mở rộng", "jp": "遠く（とおく）に 住（す）んで いる 両親（りょうしん）には、仕事（しごと）を 無理（むり）しないで、いつまでも 元気（げんき）で 長生（ながい）き して ほしいと 思（おも）って います。", "vi": "Với bố mẹ ở xa, tôi mong bố mẹ đừng làm việc quá sức, luôn khỏe mạnh và sống thọ." },
            { "level": "alt", "label": "Khác", "jp": "クラスのみんなには、卒業（そつぎょう）しても ずっと 連絡（れんらく）を 取（と）り合（あ）って ほしいです。", "vi": "Với các bạn cùng lớp, dù tốt nghiệp rồi vẫn mong mọi người luôn giữ liên lạc với nhau." }
          ]
        }
      ]
    }
  }
]
