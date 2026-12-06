# TÀI LIỆU DESIGN SYSTEM & KIẾN TRÚC — NIHON-APP
## Đợt hiện tại: Bộ Tài Liệu Bài Tập Lớn 500+ Câu (PDF) & Web Companion (`/exams/workbook`)

- **Mã dự án:** NIHON-APP-2026-WORKBOOK-500PLUS
- **Giai đoạn:** Ca 2 (UI / UX & Kiến trúc Hệ thống)
- **Ngày lập:** 03/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 2)

> *(Các Mục 1–4 dưới đây thuộc bản nâng cấp N5→N4+ đã hoàn thành & push ở commit `4ec978e`. **Mục 5** là thiết kế chi tiết cho giai đoạn hiện tại.)*

---

## 1. Nguyên tắc Giao diện & Ràng buộc Điều hướng
- **Hệ màu & Token chuẩn (`src/index.css`):** Sử dụng thống nhất `--c-accent` (Primary Indigo), `--c-ok` (Success Emerald), `--c-warn` (Warning Amber), `--c-bad` (Critical Red), `--c-violet` (Exam Violet), `--c-surface`, `--c-ink`, `--c-sub`, hỗ trợ trọn vẹn Light/Dark mode.
- **Bảo toàn Menu 5 mục (`Layout.tsx`):** Giữ nguyên đúng 5 mục điều hướng trên Sidebar & Bottom Nav (`Trang chủ`, `Học theo bài`, `Ôn tập`, `Nghe thụ động`, `Kiểm tra`). Không thêm `/kanji`, `/kaiwa`, `/speed-speaking`, `/speaking-exam`, `/docs` lên thanh điều hướng chính.

---

## 2. Thiết kế UI/UX & Component Đợt 1

### 2.1. Global Quick Search Modal (`src/components/GlobalSearchModal.tsx`)
- **Điểm kích hoạt:** Nút biểu tượng kính lúp + badge phím tắt `Ctrl K` đặt gọn trên Header trên cùng (bên trái `Streak`, không chạm Sidebar) + lắng nghe phím tắt `Ctrl+K` / `Cmd+K`.
- **Chỉ mục tìm kiếm (`public/data/search-index.json`):** Được `scripts/build-content.ts` xuất tự động thành file JSON nén gọn gàng chứa toàn bộ `Vocab`, `Kanji`, `Grammar` của cả 24 bài học (`b01..b15`, `cd01..cd09`). Chỉ tải về 1 lần khi mở Modal.
- **Hiển thị kết quả:** Chia nhóm `Từ vựng`, `Kanji`, `Ngữ pháp`; hỗ trợ tìm tiếng Việt không dấu/có dấu, Hiragana, Katakana, Kanji; kèm nút nghe `SpeakButton`, nhãn bài học (`Bài 12`, `N4 · Bài 3`) và click điều hướng thẳng tới tab tương ứng (`/u/:id/the` hoặc `/u/:id/ngu-phap`).

### 2.2. Hệ thống Nhắc ôn Thông minh SRS (`src/lib/srs.ts`)
- **Dữ liệu đầu vào:** Tái sử dụng trực tiếp `{ ok, bad, last }` đã lưu trong `useProgress.items` (không làm mất lịch sử học cũ của người dùng).
- **Công thức tính hạn ôn:** Chu kỳ bậc thang `[1, 3, 7, 14, 30]` ngày dựa trên chỉ số thành thạo `box = Math.max(0, Math.min(4, ok - bad * 2))`. Item được xem là *Đến hạn hôm nay* khi `Date.now() - last >= intervalDays * 86400000` (hoặc `bad > ok`).
- **Điểm hiển thị:**
  - `Home.tsx`: Thẻ thống kê *"Đến hạn ôn hôm nay"* hiển thị số thẻ cần ôn + click mở thẳng hàng đợi ôn SRS.
  - `Review.tsx`: Bổ sung tab chip thứ 3 *"Đến hạn ôn (SRS)"* bên cạnh *"Ôn tập N5"* và *"Ôn câu sai"*, dùng chung `DrillRunner` để luyện ngay.

### 2.3. Chế độ Lặp lại luyện Shadowing (Loop Mode)
- **Mở rộng `usePlaylist` & `FloatingPlayer` (`src/components/AudioPlayer.tsx`):**
  - Thêm trạng thái `loopMode: 'off' | 'line' | 'all'`.
  - Giao diện: Nút chuyển vòng `Lặp: Tắt` → `Lặp 1 câu (🔁1)` → `Lặp cả bài (🔁)` đặt ngay trong `PlayerControls` / `FloatingPlayer`.
  - Khi `loopMode === 'line'`: lặp lại chính câu đang phát `cur` sau `gapMs` cho đến khi chuyển câu hoặc dừng.
  - Khi `loopMode === 'all'`: phát hết câu cuối tự quay về câu `0`.
- **Áp dụng tại:** `DialoguePractice.tsx` (Bước 1 Nghe hội thoại) và `ListeningTab.tsx` (ScriptPlayer).

### 2.4. Ma trận Chia 7 Thể Động từ N4 & Bảng Kính ngữ (`verbConjugation.ts` & `VerbTab.tsx`)
- **Mở rộng `VerbFormKey` (`src/lib/verbConjugation.ts`):**
  - Giữ nguyên 12 thể N5 hiện có (`masu`..`teIru`) và bổ sung **8 thể N4**:
    - `potential` (Khả năng: `〜られる / 〜える`)
    - `volitional` (Ý chí thể ngắn: `〜よう / 〜おう`)
    - `conditionalBa` (Điều kiện: `〜ば`)
    - `imperative` (Mệnh lệnh: `〜ろ / 〜え`)
    - `prohibitive` (Cấm đoán: `〜るな`)
    - `passive` (Bị động: `〜られる`)
    - `causative` (Sai khiến: `〜させる`)
    - `causativePassive` (Sai khiến bị động: `〜させられる`)
- **UI trong `VerbTab.tsx`:**
  - Phân nhóm chip lọc rõ ràng `Nền tảng N5` vs `Chuyên sâu N4` ở phần chia thể.
  - Bổ sung nút *"Tra bảng Kính ngữ (尊敬語 / 謙譲語)"* mở bảng đối chiếu các cặp động từ hay thi JLPT N4 (`行く/来る/いる`, `食べる/飲む`, `言う`, `見る`, `する`, `知る`, `あげる/くれる/もらう`).

### 2.5. Vá lỗi `KanjiReviewPage` & Shortcut `UnitPage`
- `KanjiReviewPage.tsx`: Đổi mảng `ids` của preset Chuyên đề thành `['b12', 'b13', 'b14', 'b15', 'cd01', ..., 'cd09']` và tách thêm preset riêng `Hoàn tất N5 (Bài 12–15)`.
- `UnitPage.tsx`: Mở nút *"Nghe thụ động"* trên header cho toàn bộ `['b08', 'b09', 'b10', 'b11', 'cd01'..'cd09']`.

---

## 3. Thiết kế Dữ liệu Nội dung Đợt 2 (`content/` & `src/lib/vocabStoryData.ts`)
- **Đảm bảo `gaps = 0` khi chạy `npm run content`:** Bổ sung văn cảnh chứa đủ 31 từ ở Đọc `cd01`, 9 từ ở Nghe `cd01`, 20 từ ở Đọc `cd02`.
- **Chuẩn kịch bản `cd03`–`cd09`:** Mỗi file `content/generated/cd03..cd09.md` có thêm cặp `D01`, `D02` (`28–32` lượt, đủ `@@` đổi vai lịch sự/thân mật) + 3–4 bài nghe dài `12–16` câu; mọi từ mới đồng bộ về `content/source/tap4.md`.
- **Phản xạ & Tự do (`speaking/cd01..cd09.md`, `cd00.md`):** Mỗi bài có `### REFLEX` ($\ge 5$ tình huống) và `### TALKS` ($\ge 2$ đề bài nói 1 phút) để tab `noi` kích hoạt đồng bộ trên cả 24 bài.
- **Làm dày `b12–b15`:** Tăng thêm bài đọc, bài nghe và bài tập ngữ cảnh trong `cd00.md` + `splitN5Bridge.ts` phân phối cân bằng về `b12..b15`.
- **`VocabStory` (`vocabStoryData.ts`):** Bổ sung truyện ghép từ theo ngữ cảnh cho `cd01`–`cd09` hiển thị đồng nhất trong `VocabStorySection`.

---

## 4. Thiết kế Thi thử JLPT N4 & SpeakingExam N4 (Đợt 3)
- **Trang Đề kiểm tra (`src/pages/Exams.tsx` & `src/lib/jlptMockData.ts`):**
  - Ngoài 4 đề cuối Tập `t1..t4`, bổ sung khu vực **"Đề thi thử chuẩn JLPT N4 (Mock Test)"** với **2 đề hoàn chỉnh (`jlpt-n4-01`, `jlpt-n4-02`)**.
  - Giao diện phòng thi 3 chặng có đồng hồ đếm ngược độc lập từng phần:
    1. *Kiến thức ngôn ngữ — Từ vựng / Kanji* (25 phút)
    2. *Kiến thức ngôn ngữ — Ngữ pháp & Đọc hiểu* (55 phút, gồm ghép sao `★` & đoạn văn đọc hiểu)
    3. *Nghe hiểu — Mondai 1–4* (35 phút, nút phát audio TTS từng câu hỏi + hiện giải thích script sau khi nộp)
  - Màn hình kết quả hiển thị điểm từng phần theo thang 60 (Tổng 180), đánh dấu **Đạt (合格)** nếu $\ge 90/180$ và không phần nào dưới `19/60`, kèm nút xem lại đáp án sai.
- **SpeakingExam N4 (`src/lib/speakingExamData.ts` & `SpeakingExam.tsx`):**
  - Mở rộng `SpeakingExam` thêm trường `level?: 'N5' | 'N4'`, bổ sung 9 đề vấn đáp thực chiến tương ứng `cd01`–`cd09`, kèm bộ lọc `Tất cả / N5 / N4` ngay trên đầu danh sách đề trong `SpeakingExam`.

---

## 5. Design System & Kiến trúc — Bộ Tài Liệu 560+ Câu (PDF) & Web Companion

### 5.1. Bảo toàn Điều hướng 5 Mục & Điểm truy cập
- **Sidebar / Bottom Nav (`src/components/Layout.tsx`):** Giữ nguyên đúng 5 mục (`Trang chủ`, `Học theo bài`, `Ôn tập`, `Nghe thụ động`, `Kiểm tra`).
- **Điểm truy cập Web Companion (`/exams/workbook`):**
  - Đặt thẻ Banner nổi bật ngay đầu trang **`Kiểm tra` (`/exams`)** (*"Kho Bài Tập Lớn 560+ Câu · Tải PDF & Nghe Mã Bài · Đối Chiếu Đáp Án"*) kèm 2 nút CTA: `Mở Web Nghe & Đáp án` + `Tải PDF A4`.
  - Gắn thêm thẻ gợi ý nhỏ ở cuối trang **`Ôn tập` (`/review`)** trỏ về `/exams/workbook` cho người muốn ôn tập tổng hợp trên giấy.

### 5.2. Kiến trúc Module Dữ liệu (`src/lib/workbook/`)
Tách module theo từng cấp độ để đảm bảo clean code, dễ mở rộng và tối ưu kiểm thử:
- `src/lib/workbook/types.ts`: Khai báo `WorkbookSet`, `WorkbookTrack` (`code`, `title`, `kind`, `lines: { role: 'A' | 'B'; name: string; jp: string; vi: string }[]`), `WorkbookQuestion` (`num`, `section: 'practical' | 'jlpt'`, `mondai`, `prompt`, `passage?`, `situation?`, `blanks?`, `kanjiChars?`, `trackCode?`, `options?`, `answer`, `altAnswers?`, `explainVi`).
- `src/lib/workbook/n5Sets.ts`: **3 Bộ đề Tổng ôn nhanh N5 (`WB-01..WB-03`, ~150 câu):**
  - `WB-01`: N5 Bài 1–3 (`50 câu`)
  - `WB-02`: N5 Bài 4–7 (`50 câu`)
  - `WB-03`: N5 Bài 8–15 (`50 câu`)
- `src/lib/workbook/n4Sets1.ts`, `n4Sets2.ts`, `n4Sets3.ts`: **9 Bộ đề Thực chiến Đời sống & N4 (`WB-CD01..WB-CD09`, mỗi bộ 46 câu = 414 câu · Tổng toàn bộ sách = 564 câu):**
  - `n4Sets1.ts`: `WB-CD01` (Trường học & Kính ngữ), `WB-CD02` (Konbini & Mua sắm), `WB-CD03` (Tàu điện & Chỉ đường)
  - `n4Sets2.ts`: `WB-CD04` (Nhà ở & Shiyakusho), `WB-CD05` (Bệnh viện & Hiệu thuốc), `WB-CD06` (Phỏng vấn & Làm thêm)
  - `n4Sets3.ts`: `WB-CD07` (Bạn bè & Cảm xúc), `WB-CD08` (Du lịch & Tương lai), `WB-CD09` (Cho–nhận & Lễ nghi)
- `src/lib/workbook/index.ts`: Tổng hợp `WORKBOOK_SETS`, hàm `findTrackByCode(code)` và `getWorkbookSummary()`.

### 5.3. Thiết kế Cấu trúc 1 Bộ đề chuẩn (Đủ 16 Mondai JLPT + Thực chiến Nghe & Viết)
Mỗi bộ đề N4 (`46 câu`, N5 `50 câu`) tổ chức nhất quán thành **2 Khu**:
1. **KHU A · THỰC CHIẾN NGHE & VIẾT TAY (22 câu):**
   - **A1 · Nghe điền từ vào hội thoại (`Cloze`, 5 câu):** `🔊 Mã WB-xxx-L01`. Đoạn hội thoại có 5 ô đánh số `[ 1 ] .. [ 5 ]` để viết từ/trợ từ nghe được.
   - **A2 · Nghe chép chính tả (`Dictation`, 5 câu):** `🔊 Mã WB-xxx-L02`. Chừa dòng kẻ viết tay cho từng câu.
   - **A3 · Chia thể Động từ / Kính ngữ (4 câu):** Bảng trống điền nhanh thể N5/N4 hoặc 尊敬語 / 謙譲語.
   - **A4 · Dịch câu giao tiếp Việt → Nhật (4 câu):** Nêu tình huống đời sống + 2 dòng kẻ viết chữ Nhật.
   - **A5 · Luyện viết Kanji trọng tâm (4 câu):** Lưới ô vuông chuẩn `11mm × 11mm` kèm đường chéo/chữ thập mờ ở tâm + ghi chú âm Hán-Việt & cách đọc.
2. **KHU B · ĐỀ THI CHUẨN JLPT ĐỦ 16 MONDAI (24 câu):**
   - **文字・語彙 (Từ vựng – Chữ Hán · 5 câu đủ 5 Mondai):** `問題1 漢字読み`, `問題2 表記`, `問題3 文脈規定`, `問題4 言い換え類義`, `問題5 用法`.
   - **文法・読解 (Ngữ pháp – Đọc hiểu · 9 câu đủ 6 Mondai):** `問題1 文の文法1` (2 câu), `問題2 文の文法2 (★)` (2 câu), `問題3 文章の文法` (2 ô trong 1 đoạn văn), `問題4 内容理解（短文）` (1 câu), `問題5 内容理解（中文）` (1 câu), `問題6 情報検索` (1 câu đọc bảng/tờ rơi).
   - **聴解 (Nghe hiểu chuẩn JLPT · 10 câu đủ 5 Mondai):**
     - `問題1 課題理解` (2 câu · `🔊 WB-xxx-L03`): Câu hỏi + 4 lựa chọn A/B/C/D.
     - `問題2 ポイント理解` (2 câu · `🔊 WB-xxx-L04`): Câu hỏi + 4 lựa chọn A/B/C/D.
     - `問題3 概要理解` (2 câu · `🔊 WB-xxx-L05`): Khung ghi chú tóm tắt ý + 4 ô `1 / 2 / 3 / 4` (không in câu hỏi trước trên PDF đúng chuẩn thi thật).
     - `問題4 発話表現` (2 câu · `🔊 WB-xxx-L06`): Khung tình huống có chỉ định người nói **`➔ Bạn`** + 3 ô `1 / 2 / 3`.
     - `問題5 即時応答` (2 câu · `🔊 WB-xxx-L07`): Ô đánh dấu trống `1 / 2 / 3` (nghe trực tiếp câu hỏi & 3 đáp án trên băng).

### 5.4. Hệ thống Xuất Bản PDF In Ấn (`scripts/build-workbook-pdf.ts`)
- **Công cụ xuất bản:** Render HTML + CSS `@media print` qua **Microsoft Edge / Google Chrome Headless** (`--headless --print-to-pdf` đã xác minh sẵn có trên hệ thống), tạo tệp tĩnh tại `public/downloads/nihon-app-workbook-500.pdf` (không cần cài thêm gói nặng vào `node_modules`).
- **Thông số trang PDF chuẩn A4:**
  - `@page { size: A4; margin: 16mm 15mm; }`, đánh số trang `Page X / Y` ở footer và tên Bộ đề ở header.
  - Font: `'Yu Gothic UI', 'Meiryo', 'Segoe UI', sans-serif` đảm bảo Kanji, Hiragana, dấu gạch chân `<u>` và tiếng Việt có dấu hiển thị sắc nét 100%.
  - Thành phần in đặc thù: `.audio-badge` (`🔊 WB-CD01-L01`), `.write-line` (`border-bottom: 1px dashed #94a3b8; height: 8.5mm`), `.kanji-box` (`11mm × 11mm` nét chữ thập mờ `#cbd5e1`), `.star-slot` (`＿＿ ＿＿ ★ ＿＿`), `.jlpt-passage` (khung viền mảnh đánh số đoạn).
  - **Không in đáp án hay script trong file PDF** để bảo đảm tính thực chiến khi làm bài trên giấy.

### 5.5. Giao diện Web Companion (`src/pages/WorkbookPage.tsx` · `/exams/workbook`)
- **Header Trang:**
  - Nút `← Về Kiểm tra`, tiêu đề `Kho Bài Tập Lớn 564 Câu (PDF & Audio Mã Bài)`.
  - Nút **`Tải Tài Liệu PDF (A4 · 564 câu)`** (`<a href=... download>`) + ô **Tìm nhanh Mã bài Nghe** (VD: gõ `CD02-L03` nhảy thẳng tới track cần nghe).
- **Thanh Chọn Bộ Đề (12 Pill/Card gọn):** Nhóm 1 (`Ôn nhanh N5: WB-01..03`) và Nhóm 2 (`N4 Thực chiến: WB-CD01..09`).
- **2 Tab Chức năng Chính bên trong mỗi Bộ Đề:**
  1. **Tab `🎧 Nghe theo Mã bài` (`Audio Code Player`):**
     - Liệt kê các Track `L01..L07` kèm nhãn dạng bài (*Cloze, Dictation, JLPT Mondai 1..5*), số câu tương ứng trên PDF.
     - Bộ điều khiển tốc độ (`0.75x`, `0.9x`, `1.0x`, `1.15x`), nút **Lặp (`🔁 Tắt / 1 câu / Cả bài`)**, chỉ báo tiến độ lượt nói hiện tại, dùng chung engine `playLines` & `computeTurnGapMs` của `src/lib/speech.ts`.
     - **Mặc định ẨN Script** để người học làm trên giấy; có nút nhỏ *"Hiện tạm Script"* nếu bí.
  2. **Tab `📋 Đối chiếu Đáp án, Giải thích & Script`:**
     - Bộ lọc theo phần (`Tất cả | Khu A: Nghe & Viết | Khu B: Chuẩn JLPT`) + công tắc **`Hiện tất cả / Ẩn tất cả`**.
     - Mỗi câu giữ nguyên **số thứ tự & mã câu trên PDF** để tra cứu 1-1:
       - Thẻ câu hiển thị câu hỏi tóm tắt, đáp án chuẩn tô màu `--c-ok`, nút nghe phát âm `<Jp speakable />` ngay trên đáp án phần Viết, **Script Nhật–Việt** (tự động ăn theo công tắc `ふりがな ON/OFF` trên Header + click từng dòng nghe lại) và **Giải thích chi tiết Tiếng Việt**.

---

## 6. Thiết kế Tài liệu Word Số đếm & Lượng từ (`D:\01_HocTap\Tieng_Nhat\Tong-hop-So-dem-va-Luong-tu-Tieng-Nhat.docx`)

- **Khổ trang & Font chữ:**
  - Khổ A4 (`210mm × 297mm`), lề chuẩn `15mm` trên/dưới/trái/phải.
  - Font: `Segoe UI` (tiếng Việt & tiêu đề, chuẩn dấu tổ hợp) + `Yu Gothic UI` (gán trực tiếp cho EastAsia / Hiragana / Kanji để không vỡ dấu tiếng Việt lẫn chữ Nhật).
- **Hệ màu trực quan trong Word:**
  - Indigo `#3730A3`: Tiêu đề lớn & header bảng chính (`chữ trắng` trên nền `#3730A3` hoặc nền nhạt `#EEF2FF`).
  - Red `#DC2626` (Bold): Tô nổi bật trực tiếp trên các **âm biến âm / bất quy tắc** (ví dụ `いっ` trong `いっぷん`, `はっ` trong `はっかい`, `ついたち`, `よじ`, `しちがつ`, `はたち`).
  - Amber `#B45309` / nền `#FFFBEB`: Hộp lưu ý bẫy sai & quy tắc biến âm K–S–T–H.
  - Emerald `#047857` / nền `#ECFDF5`: Hộp mẫu câu giao tiếp thực chiến ở Nhật (*Trường học, Konbini, Ga tàu, Bệnh viện/Shiyakusho*).
- **Cấu trúc 7 Phần trong File Word:**
  1. **Phần 1:** Số đếm thuần (`0` → `1 億`), Số thứ tự (`〜番 / 〜番目`), Số lần (`〜回`).
  2. **Phần 2:** Ma trận Quy tắc Biến âm **K–S–T–H** & Cách dùng `4 (よん/し/よ)`, `7 (なな/しち)`, `9 (きゅう/く)`.
  3. **Phần 3:** Thời gian (`Thứ` · `Tháng & 〜か月` · `Ngày 1–31 & 〜日間` · `Năm & 〜週間` · `Giờ, Phút, Giây, Khoảng thời gian`).
  4. **Phần 4:** Không gian, Con người & Tiền tệ (`Tầng & 地下〜階 & Phòng 〜号室` · `Người 〜人` · `Tuổi 〜歳` · `Tiền Yên 〜円 & mệnh giá xu/tờ`).
  5. **Phần 5:** Bộ **11 Lượng từ đời sống N5–N4** (`〜つ`, `〜個`, `〜本`, `〜枚`, `〜台`, `〜杯`, `〜匹`, `〜冊`, `〜着`, `〜足`, `〜軒` + ghi chú gọi món `〜人前 / 〜皿`) kèm câu hỏi `何〜`.
  6. **Phần 6:** Bảng **10 cặp bẫy dễ nhầm nhất** + **4 hộp hội thoại hỏi–đáp thực chiến ở Nhật**.
  7. **Phần 7:** **Phiếu Tự Kiểm Tra Trí Nhớ (36 câu điền Hiragana)** + Ngắt trang sang **Trang Đáp Án Đối Chiếu** ở cuối file.


---

## 7. Thiết kế Bảng Từ Vựng & Động Từ 4 Cột (`TheoryTab.tsx` · `verbs.ts` · `index.css`)

- **Bảng `table.vocab-4col` trên Desktop (`>= 768px`):**
  - Tỷ lệ cột cố định: `Từ đó (21%)` | `Nghĩa (21%)` | `Công thức sử dụng (26%)` | `Ví dụ cụ thể (32%)`.
  - **Cột 1 (`td.vw`):** Chữ Nhật kèm Ruby Furigana (`出席する` + dòng phụ `出席します`), không ngắt dòng giữa `(します)`. Nếu có `VerbDetail`: hiện pill nhỏ `Nhóm I/II/III` + nút **`📖 Sắc thái & Lỗi sai`** (kiểu `border-accent/30 bg-accent-soft/50 text-accent`).
  - **Cột 2 (`td.vm`):** Nghĩa tiếng Việt sạch sẽ, loại bỏ code câu ví dụ lộn xộn trong ngoặc.
  - **Cột 3 (`td.vf`):** Các chip trợ từ tô màu (`に`, `を`, `で`, `が`, `と`, `へ`) + công thức `[Danh từ] に V` / loại từ / ghi chú ngắn.
  - **Cột 4 (`td.vex`):** Khối `.vex-jp` (chữ Nhật bấm phát âm `data-speak` + icon `🔊` nhỏ) + `.vex-vn` (dịch Việt màu `--c-sub`).
- **Trên Mobile (`< 768px`):**
  - Mỗi `<tr>` của `table.vocab-4col` tự chuyển thành card bo góc xếp dọc 4 khối có nhãn nhỏ (`Từ` / `Nghĩa` / `Công thức` / `Ví dụ`) để không phải kéo thanh cuộn ngang.
- **Tương tác Che để Ôn (`Che từ` / `Che nghĩa`):**
  - `.hide-word`: Che toàn bộ `td.vw`, `td.vf`, và `.vex-jp` bên trong `td.vex`; bấm trực tiếp vào ô bất kỳ để `.reveal` ô đó.
  - `.hide-mean`: Che toàn bộ `td.vm` và `.vex-vn` bên trong `td.vex`; bấm trực tiếp vào ô bất kỳ để `.reveal` ô đó.
- **Modal Chi tiết Động từ (`VerbDetailModal` trong `TheoryTab.tsx`):**
  - Mở khi bấm nút `📖 Sắc thái & Lỗi sai` trên bảng. Trình bày gọn gàng theo lưới: `Trợ từ đi kèm` (khung `--c-warn-soft`), `Mẫu câu & Collocations`, `Sắc thái thực chiến ở Nhật`, `Phân biệt từ dễ nhầm`, `Lỗi hay gặp ✗/✓` (viền `--c-bad`), `3 Câu ví dụ có 🔊` và `Đoạn văn ngữ cảnh` (nếu có), cùng nút dẫn tới tab `Động từ` của bài để luyện tập.


---

## 8. Thiết kế Cập nhật Workbook Bỏ Chép Kanji & Mở rộng Bài đọc

- **Khu A5 mới (PDF & Web — thay thế lưới ô vuông Kanji):**
  - Khung **Thông báo / Tin nhắn / Email Nhật Bản thực tế** (`.passage-box` kèm tiêu đề ngữ cảnh đời sống như *Tin nhắn LINE xin đổi ca*, *Thông báo bảo trì nước*, *Email xác nhận lịch hẹn*, *Biển quy định ký túc xá*).
  - **2 câu hỏi viết tay ngắn** ngay dưới đoạn văn kèm `2 dòng kẻ` trên PDF để người học tự đọc hiểu và viết ra thông tin cốt lõi bằng tiếng Nhật hoặc giải thích cụ thể; trên Web có sẵn bản dịch + đáp án chuẩn + nút nghe đọc toàn đoạn văn.
- **Khu B · 読解 (PDF & Web):**
  - `問題4 内容理解（短文）`: 2 đoạn văn ngắn độc lập (~180–250 chữ Nhật thật/đoạn).
  - `問題5 内容理解（中文）`: 1 bài đọc nhiều đoạn (~340–480 chữ Nhật thật, ngắt đoạn rõ ràng) dùng chung cho 2 câu hỏi liên tiếp (PDF hiển thị khung bài đọc **1 lần duy nhất** phía trên 2 câu hỏi, không lặp lại).
  - `問題6 情報検索`: Bảng thông tin 5–6 dòng kèm dòng lưu ý điều kiện (`※ Lưu ý`).


---

## 9. Thiết kế Bộ nút `Che nghĩa` & `Che từ` trên Thanh Topbar Cố định (`Layout.tsx`)

- **Vị trí trên `<header>` (bám dính `sticky top-0 z-20`):**
  - Xếp trên cụm công cụ bên phải, ngay bên trái `<FuriganaToggle />`:
    `[🔍 Tra cứu nhanh Ctrl K]` · `[🔥 2]` · **`[🙈 Che nghĩa]` `[👁️‍🗨️ Che từ]`** · `[ふりがな ON]` · `[☀️/🌙]`
- **Ngôn ngữ thị giác & Trạng thái (khớp 100% thiết kế `FuriganaToggle`):**
  - Dạng pill `rounded-full px-3 py-1.5 text-sm font-semibold transition shadow-xs cursor-pointer`.
  - **Tắt (`false`):** nền `bg-muted text-sub hover:text-ink` (hài hòa với `ふりがな OFF`).
  - **Bật (`true`):** nền `bg-accent-soft text-accent ring-1 ring-accent/30` (đồng bộ tông xanh indigo với `ふりがな ON`), kèm `aria-pressed={active}` và `title` giải thích bấm vào ô bị che để lật xem đáp án.
- **Hiển thị theo ngữ cảnh & Responsive:**
  - Hiển thị trên Topbar khi người dùng đang học trong trang bài (`/u/...`) — tránh gây nhiễu ở các trang không có bảng che từ vựng (như Trang chủ hay Cài đặt) — và hiển thị nhãn rõ `Che nghĩa` / `Che từ` trên `>= sm`, rút gọn thông minh (`Nghĩa` / `Từ` + icon nhỏ) trên mobile `< sm` để không ép logo `Nihongo`.
- **Đồng bộ hai chiều với `TheoryTab.tsx`:**
  - Đọc/ghi trực tiếp qua `useSettings` (`hideMean`, `hideWord`), giúp bấm ở đầu mục `2. Từ vựng` hay bấm trên Topbar khi đang cuộn giữa trang đều cập nhật cùng một trạng thái ngay lập tức.


---

## 10. Thiết kế Giao diện Modal & Bảng Giải thích Động từ Mới (`VerbDetailModal` · Cột 4 Bảng từ vựng)

- **Nguyên tắc trình bày văn bản tiếng Nhật trong giải thích:**
  - Dòng tiêu đề trên đầu Modal vẫn giữ **Kanji + furigana** (ví dụ: `出席（しゅっせき）する · 出席（しゅっせき）します`) cùng nhãn nhóm động từ & nút nghe `🔊`.
  - Mọi khối ví dụ, công thức, bảng phân tích, bước ghép câu, lỗi sai và hội thoại bên trong chỉ dùng **hiragana/katakana** cỡ chữ rõ, kèm dòng **`romaji`** mảnh màu `--c-sub` bên dưới và dòng **nghĩa tiếng Việt** đậm vừa dễ quét mắt.
- **Trình tự 6 bước Phân tích Cấu trúc & Trợ từ trong Modal:**
  1. **Công thức chung:** Khung nền `--c-accent-soft` nổi bật mẫu câu `[ai] は [...] に/で/の [...] を + động từ`.
  2. **Một dòng giải nghĩa:** Thanh tóm tắt gọn `Ai · làm gì · cho ai · ở đâu · bằng cách nào`.
  3. **Bảng 3 cột Trợ từ:** `Trợ từ` (chip màu phân biệt từng trợ từ `に`, `を`, `で`...) | `Trả lời câu hỏi` | `Ví dụ (kana · romaji · nghĩa + 🔊)`.
  4. **Một câu đầy đủ:** Thẻ câu mẫu hoàn chỉnh có nút nghe `🔊`.
  5. **Ghép từ ngắn đến dài:** Danh sách các bước `Bước 1 → Bước 2 → Bước 3 → ...` đánh số thứ tự, làm nổi nhẹ phần thành phần mới vừa ghép thêm để thấy câu mở rộng tự nhiên.
  6. **Lỗi hay gặp & Mẹo nhớ:** Khối viền `--c-bad` liệt kê cặp `❌ sai → ✅ đúng` (kana + romaji + nghĩa) và dòng `💡 Mẹo nhớ` ngắn.
- **Khối So sánh hai từ:**
  - Bảng đối chiếu gọn (`Từ | Nghĩa | Khi nào dùng`) kèm thẻ **Ngữ cảnh cụ thể** cho từng từ (kana + romaji + nghĩa + 🔊).
- **Khối "Khi người học chưa hiểu" (Thu gọn mặc định ở cuối Modal):**
  - Nút bấm nổi bật: **`🤔 Vẫn chưa rõ cách dùng? Bấm xem hội thoại thực tế`**.
  - Khi bấm mở: hiện bối cảnh lớp học/đời sống + 3–4 lượt thoại ngắn `A / B` (kana · romaji · nghĩa Việt · nút nghe từng câu & nghe cả đoạn).
- **Cột 4 (`Ví dụ cụ thể`) ngoài bảng 4 cột:**
  - Hiển thị câu ví dụ kana + nút nghe `🔊`, thêm dòng `romaji` nhỏ bên dưới và dòng nghĩa Việt (tương thích `Che từ` che phần kana + romaji, `Che nghĩa` che phần tiếng Việt).
