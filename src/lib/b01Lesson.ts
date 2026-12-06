export type B01SectionId = 'overview' | 'communication-map' | 'foundation-questions' | 'vocab' | 'kanji' | 'grammar' | 'plain-form' | 'dialogues' | 'shadowing' | 'reading' | 'review'
export type B01DialogueFocus = 'old' | 'new' | 'mixed'
export type B01ShadowingKind = 'vocab' | 'structure' | 'verb'

export interface B01LessonSection { id: B01SectionId; label: string; description: string }
export interface B01QuestionPattern { intent: string; questionJp: string; romaji: string; meaningVi: string; answerFrame: string; noteVi: string }
export interface B01PlainFormRow { category: string; polite: string; plain: string; noteVi: string }
export interface B01DialogueLine { speaker: 'A' | 'B'; jp: string; romaji: string; vi: string }
export interface B01Dialogue { id: string; title: string; goal: string; focus: B01DialogueFocus; usesPlainForm?: boolean; lines: B01DialogueLine[] }
export interface B01ShadowingItem { jp: string; romaji: string; vi: string; step?: number; particle?: string }
export interface B01ShadowingTrack { id: string; kind: B01ShadowingKind; title: string; description: string; items: B01ShadowingItem[] }
export interface B01GrammarPoint { id: string; title: string; status: 'new' | 'review'; pattern: string; meaning: string; example: string; note: string }
export interface B01VocabEntry { id: string; jp: string; reading: string; meaning: string; status: 'new' | 'review'; example: string }
export interface B01KanjiEntry { id: string; char: string; reading: string; meaning: string; status: 'new' | 'review'; compounds: string[]; example: string }

const vocabulary: B01VocabEntry[] = [
  { id: 'gakkou', jp: '学校', reading: 'がっこう · gakkou', meaning: 'trường học', status: 'new', example: '学校へ いきます。' },
  { id: 'kyoushitsu', jp: '教室', reading: 'きょうしつ · kyoushitsu', meaning: 'phòng học', status: 'new', example: '教室は 2階です。' },
  { id: 'sensei', jp: '先生', reading: 'せんせい · sensei', meaning: 'giáo viên', status: 'review', example: '先生に ききます。' },
  { id: 'gakusei', jp: '学生', reading: 'がくせい · gakusei', meaning: 'học sinh/sinh viên', status: 'review', example: 'わたしは 学生です。' },
  { id: 'benkyou', jp: '勉強', reading: 'べんきょう · benkyou', meaning: 'học tập', status: 'review', example: '毎日 勉強します。' },
  { id: 'toshokan', jp: '図書館', reading: 'としょかん · toshokan', meaning: 'thư viện', status: 'new', example: '図書館で 勉強します。' },
]

const kanji: B01KanjiEntry[] = [
  { id: 'gaku', char: '学', reading: 'ガク · まなぶ', meaning: 'học', status: 'review', compounds: ['学校 · trường học', '学生 · học sinh/sinh viên'], example: '学校で 学びます。' },
  { id: 'kou', char: '校', reading: 'コウ', meaning: 'trường', status: 'new', compounds: ['学校 · trường học'], example: '学校へ いきます。' },
  { id: 'kyou', char: '教', reading: 'キョウ · おしえる', meaning: 'dạy', status: 'new', compounds: ['教室 · phòng học', '先生 · giáo viên'], example: '先生が 教えます。' },
  { id: 'tosho', char: '図', reading: 'ズ · はかる', meaning: 'bản đồ/hình', status: 'new', compounds: ['図書館 · thư viện'], example: '図書館で 本を よみます。' },
]

const grammar: B01GrammarPoint[] = [
  { id: 'wa-desu', title: 'は + です', status: 'review', pattern: 'A は B です。', meaning: 'Giới thiệu hoặc xác định A là B.', example: 'わたしは 学生です。', note: 'Ôn lại mẫu câu giới thiệu nền tảng; dùng lịch sự khi mới gặp.' },
  { id: 'ni-sunde', title: 'N に すんでいます', status: 'new', pattern: 'N に すんでいます。', meaning: 'Nói nơi đang sinh sống.', example: 'さくらりょうに すんでいます。', note: 'Highlight: に chỉ địa điểm cư trú, không thay bằng で.' },
  { id: 'kara-made', title: 'から · まで', status: 'review', pattern: 'A から B まで', meaning: 'Nói khoảng thời gian hoặc phạm vi.', example: '9時から 11時まで 勉強します。', note: 'Ôn lại cùng giờ học để hỏi và trả lời tự nhiên.' },
  { id: 'mo', title: 'も để nói “cũng”', status: 'review', pattern: 'A も B です。', meaning: 'Nối điểm giống nhau.', example: 'わたしも 学生です。', note: 'Dùng khi muốn hỏi lại hoặc tìm điểm chung.' },
]

export function b01Vocabulary(): B01VocabEntry[] { return vocabulary }
export function b01Kanji(): B01KanjiEntry[] { return kanji }
export function b01Grammar(): B01GrammarPoint[] { return grammar }


const line = (speaker: 'A' | 'B', jp: string, romaji: string, vi: string): B01DialogueLine => ({ speaker, jp, romaji, vi })

const longIntroductionDialogue: B01Dialogue = {
  id: 'b01-classroom-first-day',
  title: 'Ngày đầu ở lớp học',
  goal: 'Vào lớp, chào giáo viên, giới thiệu ngắn và hỏi thông tin cần thiết.',
  focus: 'mixed',
  lines: [
    line('A', 'はじめまして。わたしは ミンです。', 'Hajimemashite. Watashi wa Min desu.', 'Rất vui được gặp bạn. Mình là Minh.'),
    line('B', 'はじめまして。わたしは リナです。', 'Hajimemashite. Watashi wa Rina desu.', 'Rất vui được gặp bạn. Mình là Rina.'),
    line('A', 'リナさんは どこの ひとですか。', 'Rina-san wa doko no hito desu ka.', 'Bạn Rina là người nước nào vậy?'),
    line('B', 'ベトナムの ひとです。ミンさんも ベトナムじんですか。', 'Betonamu no hito desu. Min-san mo Betonamujin desu ka.', 'Mình là người Việt Nam. Bạn Minh cũng là người Việt Nam à?'),
    line('A', 'はい、そうです。ホーチミンから きました。', 'Hai, sou desu. Ho-Chi-Min kara kimashita.', 'Ừ, đúng vậy. Mình đến từ Thành phố Hồ Chí Minh.'),
    line('B', 'そうですか。いま、どこに すんでいますか。', 'Sou desu ka. Ima, doko ni sunde imasu ka.', 'Vậy à. Bây giờ bạn đang sống ở đâu?'),
    line('A', 'さくらりょうに すんでいます。リナさんは？', 'Sakura-ryou ni sunde imasu. Rina-san wa?', 'Mình sống ở ký túc xá Sakura. Còn bạn Rina?'),
    line('B', 'わたしも さくらりょうです。', 'Watashi mo Sakura-ryou desu.', 'Mình cũng ở ký túc xá Sakura.'),
    line('A', 'なんさいですか。', 'Nan-sai desu ka.', 'Bạn bao nhiêu tuổi?'),
    line('B', 'にじゅうさいです。ミンさんは おいくつですか。', 'Nijuu-sai desu. Min-san wa oikutsu desu ka.', 'Mình 20 tuổi. Còn bạn Minh bao nhiêu tuổi?'),
    line('A', 'にじゅういっさいです。たんじょうびは いつですか。', 'Nijuu-issai desu. Tanjoubi wa itsu desu ka.', 'Mình 21 tuổi. Sinh nhật bạn là khi nào?'),
    line('B', 'ごがつ みっかです。ミンさんの たんじょうびは？', 'Gogatsu mikka desu. Min-san no tanjoubi wa?', 'Ngày 3 tháng 5. Còn sinh nhật bạn Minh?'),
    line('A', 'じゅういちがつ じゅうよっかです。', 'Juuichigatsu juuyokka desu.', 'Ngày 14 tháng 11.'),
    line('B', 'ミンさんは がくせいですか。', 'Min-san wa gakusei desu ka.', 'Bạn Minh là học sinh/sinh viên à?'),
    line('A', 'はい。にほんごの がくせいです。リナさんも がくせいですか。', 'Hai. Nihongo no gakusei desu. Rina-san mo gakusei desu ka.', 'Ừ. Mình là học viên tiếng Nhật. Bạn Rina cũng là học viên à?'),
    line('B', 'はい、そうです。まいにち くじから べんきょうします。', 'Hai, sou desu. Mainichi kuji kara benkyou shimasu.', 'Ừ. Mỗi ngày mình học từ 9 giờ.'),
    line('A', 'わたしは はちじはんから べんきょうします。', 'Watashi wa hachiji-han kara benkyou shimasu.', 'Mình học từ 8 giờ rưỡi.'),
    line('B', 'じゃあ、あした いっしょに べんきょうしませんか。', 'Jaa, ashita issho ni benkyou shimasen ka.', 'Vậy ngày mai chúng ta cùng học nhé?'),
    line('A', 'いいですね。あした きゅうじに としょかんで あいましょう。', 'Ii desu ne. Ashita kyuuji ni toshokan de aimashou.', 'Được đấy. Ngày mai gặp nhau ở thư viện lúc 9 giờ nhé.'),
  ],
}

const dialogues: B01Dialogue[] = [
  longIntroductionDialogue,
  { id: 'b01-teacher', title: 'Chào giáo viên và nhận lớp', goal: 'Chào giáo viên, xác nhận lớp học và hỏi cách đến phòng học.', focus: 'new', lines: [
    line('A', 'せんせい、はじめまして。わたしは ミンです。', 'Sensei, hajimemashite. Watashi wa Min desu.', 'Thưa cô, rất vui được gặp cô. Em là Minh.'),
    line('B', 'はじめまして。ミンさんは どのクラスですか。', 'Hajimemashite. Min-san wa dono kurasu desu ka.', 'Rất vui được gặp em. Em Minh học lớp nào?'),
    line('A', 'Aクラスです。よろしく おねがいします。', 'Ee-kurasu desu. Yoroshiku onegaishimasu.', 'Em học lớp A. Mong cô giúp đỡ ạ.'),
    line('B', 'こちらこそ、よろしく おねがいします。', 'Kochira koso, yoroshiku onegaishimasu.', 'Cô cũng mong em giúp đỡ.'),
    line('A', 'せんせいは どこに すんでいますか。', 'Sensei wa doko ni sunde imasu ka.', 'Cô đang sống ở đâu ạ?'),
    line('B', 'とうきょうに すんでいます。', 'Toukyou ni sunde imasu.', 'Cô sống ở Tokyo.'),
    line('A', 'わたしは さくらりょうに すんでいます。', 'Watashi wa Sakura-ryou ni sunde imasu.', 'Em sống ở ký túc xá Sakura.'),
    line('B', 'そうですか。がっこうまで どうやって きますか。', 'Sou desu ka. Gakkou made dou yatte kimasu ka.', 'Vậy à. Em đến trường bằng cách nào?'),
    line('A', 'でんしゃで きます。', 'Densha de kimasu.', 'Em đi tàu điện ạ.'),
    line('B', 'あしたも きょうしつで あいましょう。', 'Ashita mo kyoushitsu de aimashou.', 'Ngày mai chúng ta gặp lại ở lớp nhé.'),
  ] },
  { id: 'b01-class-schedule', title: 'Hỏi lịch học và giờ học', goal: 'Hỏi ngày, giờ bắt đầu, giờ kết thúc và phòng học.', focus: 'old', lines: [
    line('A', 'きょうは なんじから じゅぎょうですか。', 'Kyou wa nanji kara jugyou desu ka.', 'Hôm nay học tiết từ mấy giờ?'),
    line('B', 'ごぜん くじから です。', 'Gozen kuji kara desu.', 'Từ 9 giờ sáng.'),
    line('A', 'なんじまで ですか。', 'Nanji made desu ka.', 'Đến mấy giờ?'),
    line('B', 'じゅういちじまで です。', 'Juuichi-ji made desu.', 'Đến 11 giờ.'),
    line('A', 'きょうしつは どこですか。', 'Kyoushitsu wa doko desu ka.', 'Phòng học ở đâu ạ?'),
    line('B', '3かいです。エレベーターの まえです。', 'Sankai desu. Erebeeta no mae desu.', 'Tầng ba, ngay trước thang máy.'),
    line('A', 'どようびも じゅぎょうですか。', 'Doyoubi mo jugyou desu ka.', 'Thứ bảy cũng học à?'),
    line('B', 'いいえ。にちようびだけ です。', 'Iie. Nichiyoubi dake desu.', 'Không. Chỉ chủ nhật thôi.'),
    line('A', 'こどもの ときは なんじから でした。', 'Kodomo wa nanji kara desu.', 'Hồi nhỏ em học từ mấy giờ?'),
    line('B', '7じから でした。いまは 9じです。', 'Shichi-ji kara desu. Ima wa kuji desu.', 'Từ 7 giờ. Bây giờ là 9 giờ.'),
    line('A', 'にほんごの クラスは なんじからですか。', 'Nihongo no kurasu wa nanji kara desu ka.', 'Lớp tiếng Nhật bắt đầu mấy giờ?'),
    line('B', '9じから 11じまでです。', 'Kuji kara juuichi-ji made desu.', 'Từ 9 giờ đến 11 giờ.'),
  ] },
  { id: 'b01-plain-classmate', title: 'Nói thân mật với bạn cùng lớp', goal: 'Nhận biết và dùng thể thường khi trao đổi việc học.', focus: 'new', usesPlainForm: true, lines: [
    line('A', 'あした、がっこうに いく？', 'Ashita, gakkou ni iku?', 'Ngày mai cậu có đi học không?'),
    line('B', 'うん、いくよ。', 'Un, iku yo.', 'Ừ, có đi.'),
    line('A', 'きょう べんきょうした？', 'Kyou benkyou shita?', 'Hôm nay cậu đã học chưa?'),
    line('B', 'まだ していない。', 'Mada shite inai.', 'Chưa học.'),
    line('A', 'じゃあ、いっしょに しよう。', 'Jaa, issho ni shiyou.', 'Vậy cùng học đi.'),
    line('B', 'いいね。', 'Ii ne.', 'Được đấy.'),
    line('A', 'にほんごは むずかしい？', 'Nihongo wa muzukashii?', 'Tiếng Nhật khó không?'),
    line('B', 'ちょっと むずかしいけど、おもしろい。', 'Chotto muzukashii kedo, omoshiroi.', 'Hơi khó nhưng thú vị.'),
    line('A', 'あした くじに おきる？', 'Ashita kuji ni okiru?', 'Ngày mai cậu dậy lúc 9 giờ à?'),
    line('B', 'うん。おやすみ。', 'Un. Oyasumi.', 'Ừ. Ngủ ngon.'),
  ] },
  { id: 'b01-ask-teacher', title: 'Hỏi lại khi chưa hiểu bài', goal: 'Nói chưa hiểu, xin nhắc lại và hỏi bạn cùng lớp.', focus: 'mixed', lines: [
    line('A', 'おしごとは なんですか。', 'Oshigoto wa nan desu ka.', 'Bạn làm nghề gì?'),
    line('B', 'かいしゃいんです。ミンさんは？', 'Kaishain desu. Min-san wa?', 'Mình là nhân viên công ty. Còn bạn Minh?'),
    line('A', 'がくせいです。どこで はたらいていますか。', 'Gakusei desu. Doko de hataraite imasu ka.', 'Mình là sinh viên. Bạn làm việc ở đâu?'),
    line('B', 'えきの ちかくで はたらいています。', 'Eki no chikaku de hataraite imasu.', 'Mình làm việc gần nhà ga.'),
    line('A', 'なんじから なんじまでですか。', 'Nanji kara nanji made desu ka.', 'Từ mấy giờ đến mấy giờ?'),
    line('B', 'ごぜん くじから ごご ごじまでです。', 'Gozen kuji kara gogo goji made desu.', 'Từ 9 giờ sáng đến 5 giờ chiều.'),
    line('A', 'たいへんですね。やすみは いつですか。', 'Taihen desu ne. Yasumi wa itsu desu ka.', 'Vất vả nhỉ. Ngày nghỉ là khi nào?'),
    line('B', 'にちようびです。ミンさんの やすみは？', 'Nichiyoubi desu. Min-san no yasumi wa?', 'Chủ nhật. Còn ngày nghỉ của bạn Minh?'),
    line('A', 'どようびと にちようびです。', 'Doyoubi to nichiyoubi desu.', 'Thứ bảy và chủ nhật.'),
    line('B', 'じゃあ、こんど いっしょに でかけましょう。', 'Jaa, kondo issho ni dekakemashou.', 'Vậy lần tới cùng đi chơi nhé.'),
  ] },
  { id: 'b01-class-review', title: 'Ôn nền qua một buổi học', goal: 'Dùng giờ, địa điểm, sở thích và khả năng trong tình huống lớp học.', focus: 'old', lines: [
    line('A', 'この きょうしつは どこですか。', 'Kono kyoushitsu wa doko desu ka.', 'Phòng học này ở đâu?'),
    line('B', 'にかいです。', 'Nikai desu.', 'Ở tầng hai.'),
    line('A', 'しずかな きょうしつですね。', 'Shizuka na kyoushitsu desu ne.', 'Phòng học yên tĩnh nhỉ.'),
    line('B', 'はい。ここで よく べんきょうします。', 'Hai. Koko de yoku benkyou shimasu.', 'Ừ. Mình thường học ở đây.'),
    line('A', 'にほんごが すきですか。', 'Nihongo ga suki desu ka.', 'Bạn có thích tiếng Nhật không?'),
    line('B', 'はい、すきです。ひらがなが よめます。', 'Hai, suki desu. Hiragana ga yomemasu.', 'Có, mình thích. Mình đọc được hiragana.'),
    line('A', 'すごいですね。かんじも よめますか。', 'Sugoi desu ne. Kanji mo yomemasu ka.', 'Giỏi quá. Bạn cũng đọc được Kanji à?'),
    line('B', 'まだ すこしだけです。', 'Mada sukoshi dake desu.', 'Mới chỉ một ít thôi.'),
    line('A', 'いっしょに れんしゅうしましょう。', 'Issho ni renshuu shimashou.', 'Cùng luyện tập nhé.'),
    line('B', 'はい、がんばりましょう。', 'Hai, ganbarimashou.', 'Ừ, cùng cố gắng nhé.'),
  ] },
]

export const B01_LESSON_MANIFEST = {
  title: 'Trường học và lớp học',
  subtitle: 'Học tập, hỏi bài và giao tiếp trong lớp học',
  sections: [
    { id: 'overview', label: 'Bản đồ bài học', description: 'Bạn sẽ nói được gì sau Bài 1.' },
    { id: 'communication-map', label: 'Bản đồ giao tiếp', description: 'Các nhóm câu hỏi và tình huống cần dùng.' },
    { id: 'foundation-questions', label: 'Câu hỏi nền', description: 'Học cả cách hỏi, cách trả lời và cách hỏi lại.' },
    { id: 'vocab', label: 'Từ vựng', description: 'Bảng từ mới và từ cũ được ôn lại trong chủ đề trường học.' },
    { id: 'kanji', label: 'Kanji', description: 'Bảng Kanji trọng tâm, âm đọc, từ ghép và ví dụ.' },
    { id: 'grammar', label: 'Ngữ pháp', description: 'Mẫu câu mới, điểm ôn cũ và highlight điều cần nhớ.' },
    { id: 'plain-form', label: 'Thể thường', description: 'Học riêng trước khi gặp trong hội thoại thân mật.' },
    { id: 'dialogues', label: 'Hội thoại', description: 'Nghe các cuộc trò chuyện có kiến thức cũ và mới.' },
    { id: 'shadowing', label: 'Shadowing', description: 'Luyện từ vựng, cấu trúc, động từ và trợ từ.' },
    { id: 'reading', label: 'Đọc hiểu', description: 'Đọc tin nhắn và thông báo ngắn về lớp học.' },
    { id: 'review', label: 'Chốt bài', description: 'Tự đánh giá phần đã nói được.' },
  ] as B01LessonSection[],
  questionPatterns: [
    { intent: 'name', questionJp: 'おなまえは なんですか。', romaji: 'Onamae wa nan desu ka.', meaningVi: 'Bạn tên là gì?', answerFrame: 'わたしは ___ です。', noteVi: 'Cách hỏi lịch sự khi mới gặp.' },
    { intent: 'nationality', questionJp: 'どこの ひとですか。', romaji: 'Doko no hito desu ka.', meaningVi: 'Bạn là người nước nào?', answerFrame: '___ の ひとです。', noteVi: 'Có thể nói quốc gia + の ひと hoặc ___じん.' },
    { intent: 'occupation', questionJp: 'おしごとは なんですか。', romaji: 'Oshigoto wa nan desu ka.', meaningVi: 'Bạn làm nghề gì?', answerFrame: '___ です。', noteVi: 'おしごと lịch sự hơn しごと.' },
    { intent: 'school', questionJp: 'どこの がくせいですか。', romaji: 'Doko no gakusei desu ka.', meaningVi: 'Bạn là học sinh/sinh viên trường nào?', answerFrame: '___ の がくせいです。', noteVi: 'Dùng の để nối trường và người học.' },
    { intent: 'age', questionJp: 'なんさいですか。／おいくつですか。', romaji: 'Nan-sai desu ka. / Oikutsu desu ka.', meaningVi: 'Bạn bao nhiêu tuổi?', answerFrame: '___さいです。', noteVi: 'おいくつ lịch sự và mềm hơn.' },
    { intent: 'residence', questionJp: 'どこに すんでいますか。', romaji: 'Doko ni sunde imasu ka.', meaningVi: 'Bạn đang sống ở đâu?', answerFrame: '___に すんでいます。', noteVi: 'に đánh dấu nơi đang cư trú.' },
    { intent: 'time', questionJp: 'なんじから なんじまでですか。', romaji: 'Nanji kara nanji made desu ka.', meaningVi: 'Từ mấy giờ đến mấy giờ?', answerFrame: '___じから ___じまでです。', noteVi: 'から là mốc bắt đầu, まで là mốc kết thúc.' },
    { intent: 'birthday', questionJp: 'たんじょうびは いつですか。', romaji: 'Tanjoubi wa itsu desu ka.', meaningVi: 'Sinh nhật bạn là khi nào?', answerFrame: '___がつ ___かです。', noteVi: 'Cần học riêng cách đọc ngày đặc biệt như ついたち, みっか, なのか, ここのか, とおか.' },
  ] as B01QuestionPattern[],
  plainForm: [
    { category: 'Động từ hiện tại', polite: 'いきます', plain: 'いく', noteVi: 'Dùng trong nói thân mật và trước một số cấu trúc.' },
    { category: 'Động từ phủ định', polite: 'いきません', plain: 'いかない', noteVi: 'ない là phủ định thể thường.' },
    { category: 'Động từ quá khứ', polite: 'いきました', plain: 'いった', noteVi: 'Dạng た dùng để kể việc đã xảy ra.' },
    { category: 'Động từ quá khứ phủ định', polite: 'いきませんでした', plain: 'いかなかった', noteVi: 'Kết hợp ない → なかった.' },
    { category: 'Tính từ い', polite: 'おもしろいです', plain: 'おもしろい', noteVi: 'Thường bỏ です trong nói thân mật.' },
    { category: 'Tính từ な / danh từ', polite: 'しずかです', plain: 'しずかだ', noteVi: 'だ là dạng thường của です trong câu khẳng định.' },
  ] as B01PlainFormRow[],
  dialogues,
  shadowing: [
    { id: 'b01-shadow-vocab', kind: 'vocab', title: 'Từ vựng lớp học', description: 'Nói từ, cụm từ và câu ngắn trong trường học.', items: [
      { jp: 'きょうしつ', romaji: 'Kyoushitsu', vi: 'Phòng học' },
      { jp: 'じゅぎょう', romaji: 'Jugyou', vi: 'Tiết học' },
      { jp: 'しつもん', romaji: 'Shitsumon', vi: 'Câu hỏi' },
      { jp: 'わかりません', romaji: 'Wakarimasen', vi: 'Tôi không hiểu' },
    ] },
    { id: 'b01-shadow-structure', kind: 'structure', title: 'Ghép câu trong lớp học', description: 'Tăng dần câu hỏi và câu trả lời từ ngắn đến dài.', items: [
      { jp: 'がくせいです。', romaji: 'Gakusei desu.', vi: 'Là học sinh/sinh viên.', step: 1 },
      { jp: 'にほんごの がくせいです。', romaji: 'Nihongo no gakusei desu.', vi: 'Là học viên tiếng Nhật.', step: 2, particle: 'の' },
      { jp: 'さくらりょうの にほんごの がくせいです。', romaji: 'Sakura-ryou no nihongo no gakusei desu.', vi: 'Là học viên tiếng Nhật ở ký túc xá Sakura.', step: 3, particle: 'の' },
      { jp: 'わたしは さくらりょうの にほんごの がくせいです。', romaji: 'Watashi wa Sakura-ryou no nihongo no gakusei desu.', vi: 'Mình là học viên tiếng Nhật ở ký túc xá Sakura.', step: 4, particle: 'は' },
    ] },
    { id: 'b01-shadow-verb', kind: 'verb', title: 'Động từ học và hỏi bài', description: 'Luyện trợ từ, thời gian, phủ định và xin phép trong lớp.', items: [
      { jp: 'さくらりょうに すんでいます。', romaji: 'Sakura-ryou ni sunde imasu.', vi: 'Tôi sống ở ký túc xá Sakura.', particle: 'に', step: 1 },
      { jp: 'まいにち べんきょうします。', romaji: 'Mainichi benkyou shimasu.', vi: 'Tôi học mỗi ngày.', particle: '—', step: 2 },
      { jp: 'あした べんきょうしません。', romaji: 'Ashita benkyou shimasen.', vi: 'Ngày mai tôi không học.', particle: '—', step: 3 },
      { jp: 'あした いっしょに べんきょうしませんか。', romaji: 'Ashita issho ni benkyou shimasen ka.', vi: 'Ngày mai cùng học nhé?', particle: 'に', step: 4 },
    ] },
  ] as B01ShadowingTrack[],
}

export function b01LessonSections(): B01LessonSection[] { return B01_LESSON_MANIFEST.sections }
export function b01DialogueSets(): B01Dialogue[] { return B01_LESSON_MANIFEST.dialogues }
export function b01ShadowingTracks(): B01ShadowingTrack[] { return B01_LESSON_MANIFEST.shadowing }
