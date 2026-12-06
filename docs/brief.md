# TÀI LIỆU ĐẶC TẢ NGHIỆP VỤ (PROJECT BRIEF)
## Dự án: Nihon-App — Bộ Tài Liệu Bài Tập Lớn 500+ Câu (PDF) & Web Nghe Mã Bài · Đối Chiếu Đáp Án

- **Mã dự án:** NIHON-APP-2026-WORKBOOK-500PLUS
- **Giai đoạn:** Ca 1 (BA / PM)
- **Ngày lập:** 03/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 1)

---

## 1. Bối cảnh & Mục tiêu Nghiệp vụ
- **Bối cảnh người học:**
  - `N5 Bài 1–7`: Đã học qua nhưng chưa chắc đã nắm vững những gì → cần **ôn nhanh rà lỗ hổng**, không học rề rà lại từ đầu.
  - `N5 Bài 8–11`: Nhớ sơ sơ; `Bài 12–15`: Phần đệm chuyển tiếp.
  - **Mục tiêu thực tế từ ngày mai:** Học thẳng vào **giáo trình chính (`Chủ đề 1–9`, `cd01–cd09`)** để sớm ứng dụng giao tiếp đời sống khi sang Nhật (*Trường học `cd01`, Konbini `cd02`, Tàu điện `cd03`, Nhà ở & Thủ tục `cd04`, Bệnh viện `cd05`, Làm thêm `cd06`...*).
- **Nhu cầu cốt lõi:**
  - Sở hữu **1 tài liệu bài tập PDF khổ lớn (500+ câu)** chuẩn in ấn để luyện thực tế bằng giấy + bút, tránh cảm giác "chỉ bấm qua loa trên web".
  - Bao phủ **100% toàn bộ 24 bài** nhưng **tập trung mạnh vào Luyện Nghe & Bài tập Viết**.
  - **Web Companion đi kèm trên Nihon-App:** Chỉ cần nhập/bấm theo **Mã bài nghe** in trên PDF để nghe băng chuẩn xác, sau khi làm xong thì mở đúng Bộ đề trên web để đối chiếu **Đáp án, Giải thích chi tiết và Script Nhật–Việt** trực quan.

---

## 2. Phạm vi Sản phẩm (In-Scope & Out-of-Scope)

### ✅ Trong phạm vi (In-Scope)
1. **Kho Dữ liệu Bài Tập Lớn (`>= 540–580 câu`, chia 12 Bộ đề):**
   - **Phần 1 · Tổng ôn nhanh N5 (3 Bộ đề · ~150 câu):**
     - `WB-01`: N5 Bài 1–3 (48–50 câu) — Nền tảng danh từ, chỉ thị, thời gian, trợ từ & nghe viết cơ bản.
     - `WB-02`: N5 Bài 4–7 (48–50 câu) — Động từ nền, tính từ `い/な`, thể `て・ない・た`, so sánh & nghe điền.
     - `WB-03`: N5 Bài 8–15 (54–60 câu) — `〜たり`, `〜てみます`, `〜と思います`, định ngữ, quy tắc/nghĩa vụ & viết câu.
   - **Phần 2 · Thực chiến Đời sống & N4 (`cd01–cd09` — 9 Bộ đề · ~405 câu, 45 câu/bộ đề):**
     - `WB-CD01` đến `WB-CD09` (mỗi chủ đề 1 bộ đề chuyên sâu).
     - **Tỷ trọng & Cấu trúc 2 Khu tách biệt trong từng bộ đề:**
       - **Khu A — Thực chiến Nghe & Viết tay (~55%):**
         - Nghe điền từ hội thoại (`Cloze`), Nghe chép chính tả (`Dictation` có dòng kẻ trống trên PDF). Mỗi bài nghe có **Mã bài duy nhất** (`WB-CD01-L01`, ...).
         - Bài tập Viết: Chia thể động từ/Kính ngữ vào bảng, Dịch giao tiếp Việt → Nhật có dòng kẻ viết tay, Lưới ô vuông luyện viết Kanji trọng tâm.
       - **Khu B — Chuẩn Đầy Đủ 100% Mọi Dạng JLPT Thật N5/N4 (~45%):** Đảm bảo không thiếu bất kỳ Mondai chính thức nào của kỳ thi JLPT:
         - **文字・語彙 (Từ vựng – Kanji):** Đủ 5 Mondai (`問題1 漢字読み`, `問題2 表記`, `問題3 文脈規定`, `問題4 言い換え類義`, `問題5 用法`).
         - **文法・読解 (Ngữ pháp – Đọc hiểu):** Đủ 6 phần (`問題1 文の文法1`, `問題2 文の文法2 (★)`, `問題3 文章の文法` điền đoạn văn liền mạch, `問題4 Đọc ngắn`, `問題5 Đọc trung bình`, `問題6 情報検索` tra bảng/tờ rơi/thông báo).
         - **聴解 (Nghe hiểu):** Đủ cả **5 Mondai chuẩn JLPT N5/N4** (`問題1 課題理解`, `問題2 ポイント理解`, `問題3 概要理解`, `問題4 発話表現` nói câu mở lời theo tình huống mũi tên, `問題5 即時応答` phản xạ đáp lại).
     - **Nguồn Audio:** Phát trực tiếp theo Mã bài trên Web Companion (`/exams/workbook`) thông qua Web Speech API 2 vai Nam/Nữ (`playLines`), hỗ trợ chỉnh tốc độ & lặp `Loop` (không phình repo bằng `.mp3` nặng).
2. **Tài liệu PDF chuẩn in A4 (`public/downloads/nihon-app-workbook-500.pdf`):**
   - Thiết kế chuẩn trang A4, mục lục rõ ràng, phân tách từng Bộ đề & lộ trình gợi ý, đánh số câu chuẩn (`1..560+`), có **dòng kẻ viết tay + lưới ô chữ Nhật** cho phần Nghe chép & Viết, **gắn huy hiệu Mã bài Nghe (`🔊 WB-...`)** ở đầu mỗi bài nghe.
   - **Không in đáp án trực tiếp trong file đề** để người học tự làm trung thực trên giấy.
3. **Web Companion (`/exams/workbook`, giữ nguyên 5 mục Sidebar):**
   - Thẻ truy cập nổi bật đặt trong trang **`Kiểm tra (/exams)`** và liên kết gợi ý từ **`Ôn tập (/review)`**.
   - **Bộ phát Nghe theo Mã bài (`Audio Player`):** Chọn Bộ đề hoặc gõ/bấm nhanh Mã bài (`WB-CD02-L01`), phát hội thoại/câu đơn nhiều vai A/B qua `playLines`, chỉnh tốc độ (`0.75x / 0.9x / 1.0x / 1.15x`), nút lặp 1 câu/cả bài, **mặc định ẩn Script** khi đang nghe.
   - **Trình đối chiếu Đáp án – Giải thích – Script:** Chọn Bộ đề → xem toàn bộ đáp án theo từng phần (Nghe / Viết / Trắc nghiệm), bật/tắt **Script Nhật (kèm Furigana ON/OFF + bấm đọc từng dòng) + Dịch Tiếng Việt** và giải thích ngữ pháp chi tiết.
   - Nút **Tải PDF Bộ Bài Tập 500+ Câu** trực tiếp trên trang.

### ⛔ Ngoài phạm vi (Out-of-Scope)
- **KHÔNG** thay đổi 5 mục Sidebar chính trong `src/components/Layout.tsx` hoặc đưa 5 trang đang ẩn ra menu.
- **KHÔNG** khôi phục hay thực hiện setup Anki trong đợt này (đã tạm dừng theo yêu cầu User).

---

## 3. Tiêu chuẩn Nghiệm thu (Acceptance Criteria)
- **AC-01 (Quy mô & Độ phủ):** Tổng số câu hỏi đạt **≥ 540 câu**, bao phủ đủ N5 Bài 1–15 (`WB-01..WB-03`) và N4 Chủ đề 1–9 (`WB-CD01..WB-CD09`), trong đó **Nghe + Viết chiếm ≥ 75%** tổng số câu.
- **AC-02 (PDF Thực chiến):** Sinh thành công file PDF sắc nét tại `public/downloads/nihon-app-workbook-500.pdf`, đúng layout A4, hiển thị chuẩn tiếng Nhật (Kanji/Kana không lỗi font `□□`), có dòng kẻ viết & ô Kanji, có Mã bài nghe khớp 100% với Web.
- **AC-03 (Web Companion):** Truy cập mượt tại `/exams/workbook` (qua `/exams`), phát được TTS theo từng Mã bài nghe với nút tốc độ & lặp, có chế độ Ẩn/Hiện đáp án, Script Nhật–Việt (tôn trọng công tắc Furigana) và giải thích chi tiết từng câu.
- **AC-04 (Quality Gate):** `npx tsc -b`, `npm run lint`, `npm test` (bổ sung unit test kiểm tra cấu trúc ≥ 500 câu, mã bài nghe duy nhất và khớp giữa dữ liệu & bộ phát), `npm run build` đều PASS 100%.

---

# PHẦN BỔ SUNG (04/12/2026) — CẨM NANG WORD SỐ ĐẾM & LƯỢNG TỪ TIẾNG NHẬT

- **Mã tác vụ:** NIHON-WORD-COUNTERS-2026
- **Giai đoạn:** Ca 1 (BA / PM) — Đã chốt qua `/grill-me`
- **Tệp đầu ra mục tiêu:** `D:\01_HocTap\Tieng_Nhat\Tong-hop-So-dem-va-Luong-tu-Tieng-Nhat.docx`

## 1. Mục tiêu & Phạm vi
- Bổ sung tài liệu tổng hợp **Số đếm & Lượng từ tiếng Nhật** (phần đang thiếu trong bộ PDF tổng hợp ở `D:\01_HocTap\Tieng_Nhat\`).
- **Phạm vi nội dung (Đầy đủ thực chiến N5–N4 đi Nhật):**
  1. Số đếm thuần (`0` đến `1 億`), số thứ tự (`〜番 / 〜番目`), số lần (`〜回`), quy tắc biến âm gốc **K–S–T–H** và cặp `4 / 7 / 9`.
  2. Thời gian: Thứ (`〜曜日`), Tháng (`〜月`), Khoảng tháng (`〜か月`), Ngày trong tháng (`1日〜31日` + `〜日間`), Năm (`〜年`, niên hiệu Nhật), Tuần (`〜週間`), Giờ–Phút–Giây (`〜時・〜分・〜秒・〜時間`).
  3. Không gian, Con người & Tiền tệ: Tầng (`〜階`, `地下〜階` B1/B2, `〜号室`), Người (`〜人`), Tuổi (`〜歳`), Tiền Yên (`〜円`, đồng xu & tiền giấy).
  4. Bộ 11 lượng từ đời sống N5–N4 (`〜つ`, `〜個`, `〜本`, `〜枚`, `〜台`, `〜杯`, `〜匹`, `〜冊`, `〜着`, `〜足`, `〜軒` + lưu ý gọi món `〜人前 / 〜皿`) kèm câu hỏi nghi vấn (`何〜 / いくつ / いくら`).
  5. Bảng đối chiếu 10 cặp bẫy hay nhầm, 4 hộp hội thoại thực chiến ở Nhật (Trường học, Konbini, Ga tàu, Bệnh viện/Shiyakusho), và **Phiếu tự kiểm tra điền tay 36 câu** + **Trang đáp án tách riêng ở cuối**.
- **Quy tắc hiển thị chữ:** Chỉ dùng **Kanji + Hiragana** (không Romaji để luyện đọc mặt chữ thật), **tô màu đỏ + in đậm** các âm biến âm/bất quy tắc.
- **Ràng buộc:** Không chỉnh sửa mã nguồn web app `Nihon-App` cho tác vụ này; xuất trực tiếp file Word (`.docx`) vào `D:\01_HocTap\Tieng_Nhat\`.

---

# PHẦN BỔ SUNG #2 (04/12/2026) — THIẾT KẾ LẠI BẢNG TỪ VỰNG & ĐỘNG TỪ (THEORYTAB · 4 CỘT)

- **Mã tác vụ:** NIHON-APP-2026-VOCAB-4COL
- **Giai đoạn:** Ca 1 (BA / PM) — Đã chốt qua `/grill-me`
- **Mục tiêu:** Thay thế hoàn toàn bảng từ vựng ghép đôi (`Từ | Nghĩa | Từ | Nghĩa`) bị rớt chữ xấu và các dòng `▸ 📘 Chi tiết ...` chen giữa từng hàng trong tab Lý thuyết bằng **bảng 4 cột thống nhất (`Từ đó | Nghĩa | Công thức sử dụng | Ví dụ cụ thể`)** kèm Popup/Drawer chi tiết động từ.

## 1. Phạm vi & Yêu cầu Nghiệp vụ
1. **Áp dụng đồng bộ cho toàn bộ 24 bài học (`b01–b15` & `cd01–cd09`):**
   - Mọi bảng từ vựng ở Mục 2 (`Từ vựng`) của cả N5 và N4 chuẩn hóa về đúng **1 từ / 1 hàng** với 4 cột:
     - **Cột 1 — `Từ đó`:** Với Động từ có `VerbDetail`, ưu tiên hiển thị đủ **Kanji + Furigana** (`出席する · 出席します`), chống rớt chữ giữa từ, kèm badge nhóm động từ + nút nhỏ **`📖 Sắc thái & Lỗi sai`**.
     - **Cột 2 — `Nghĩa`:** Nghĩa tiếng Việt gọn sạch (tách các cụm ví dụ đóng mở ngoặc ra cột Công thức/Ví dụ).
     - **Cột 3 — `Công thức sử dụng`:** Trợ từ đi kèm nổi màu (`に`, `を`, `で`...) + mẫu kết hợp (`[Buổi] に 出席します`, hoặc loại từ/cách ghép cho Danh/Tính từ).
     - **Cột 4 — `Ví dụ cụ thể`:** Câu ví dụ tiếng Nhật hoàn chỉnh (click để nghe audio 🔊) + bản dịch tiếng Việt bên dưới.
2. **Popup/Drawer Chi tiết Động từ (không chen hàng vào bảng):**
   - Bấm **`📖 Sắc thái & Lỗi sai`** trên bất kỳ dòng động từ nào sẽ mở hộp Modal/Drawer thoáng rộng hiển thị trọn vẹn: *Trợ từ đầy đủ*, *Mẫu câu (`patterns`)*, *Sắc thái thực tế (`nuance`)*, *Phân biệt (`compare`)*, *Lỗi hay gặp (`mistakes`: ✗ vs ✓)*, *3 câu ví dụ nghe được*, *Đoạn văn ngữ cảnh (`story`)* và nút chuyển nhanh sang Tab Động từ.
3. **Tương thích `Che từ / Che nghĩa` & `ふりがな ON/OFF`:**
   - **Bật `Che từ`:** Che cột `Từ đó`, cột `Công thức sử dụng` và phần chữ Nhật của cột `Ví dụ cụ thể` (bấm từng ô để lật mở).
   - **Bật `Che nghĩa`:** Che cột `Nghĩa` và phần dịch tiếng Việt ở cột `Ví dụ cụ thể` (bấm từng ô để lật mở).


---

# PHẦN BỔ SUNG #3 (04/12/2026) — BỎ CHÉP KANJI, NÂNG CẤP & KÉO DÀI BÀI ĐỌC HIỂU WORKBOOK (12 BỘ ĐỀ)

- **Mã tác vụ:** NIHON-APP-2026-WORKBOOK-READING-UPGRADE
- **Giai đoạn:** Ca 1 (BA / PM) — Chờ User duyệt (Chốt chặn 1 & 2)
- **Mục tiêu:**
  1. **Loại bỏ hoàn toàn phần luyện viết/chép Kanji (`A5 · write-kanji` — 48 câu trên 12 bộ đề)** khỏi cả dữ liệu Workbook, PDF in A4 (bỏ lưới ô vuông tập viết Kanji) lẫn Web Companion `/exams/workbook`.
  2. **Thay thế bằng Bài đọc hiểu nhiều hơn & dài hơn (nâng tổng số câu Đọc hiểu toàn Workbook từ `36` câu lên `84` câu, vẫn giữ tổng quy mô `564` câu = `50` câu/bộ N5 & `46` câu/bộ N4):**
     - **Ở Khu A (`A5 mới · Đọc hiểu & Viết câu trả lời thực tế` — 2 câu/bộ = 24 câu):** Đọc email, tin nhắn, thông báo/nội quy đời sống tại Nhật (~180–260 ký tự chữ Nhật thật, không tính furigana) rồi tự viết tay câu trả lời ra dòng kẻ trên PDF.
     - **Ở Khu B (`読解` mở rộng từ `3` → `5` câu/bộ = 60 câu):**
       - `問題4 内容理解（短文）`: tăng lên **2 bài đọc ngắn/bộ**, mỗi bài kéo dài ~180–250 ký tự chữ Nhật thật (gấp ~2 lần trước đây).
       - `問題5 内容理解（中文）`: kéo dài lên **~340–480 ký tự chữ Nhật thật (2–3 đoạn văn hoàn chỉnh)** kèm **2 câu hỏi** đọc sâu (chi tiết + lý do/ý chính tác giả).
       - `問題6 情報検索`: bổ sung thông tin bảng biểu `5–6` dòng + điều kiện/chú ý ngoại lệ (`※`) chuẩn đề JLPT thực tế.


---

# PHẦN BỔ SUNG #4 (04/12/2026) — ĐƯA NÚT `CHE NGHĨA` & `CHE TỪ` LÊN THANH TOPBAR CỐ ĐỊNH (`sticky header`)

- **Mã tác vụ:** NIHON-APP-2026-TOPBAR-MASK-TOGGLES
- **Giai đoạn:** Ca 1 (BA / PM) & Ca 2 (UI / UX) — Chờ User duyệt (`DUYỆT`)
- **Bối cảnh & Vấn đề:**
  - Hiện tại hai nút `Che nghĩa` và `Che từ` đang đặt cố định trong tiêu đề Mục `2. Từ vựng` ở `src/features/TheoryTab.tsx` (dùng state cục bộ `useState`).
  - Khi người học cuộn xuống xem các bảng từ vựng dài (dạng 4 cột nhiều nhóm), hai nút này trôi mất khỏi màn hình, buộc phải cuộn ngược lên đầu mục mới bật/tắt lại được chế độ che tự kiểm tra.
- **Mục tiêu:**
  1. Đưa bộ nút bật/tắt **`Che nghĩa`** và **`Che từ`** lên **thanh Topbar cố định phía trên** (`<header>` trong `src/components/Layout.tsx`), nằm cạnh pill `ふりがな ON/OFF` như ảnh chụp màn hình User cung cấp, để bấm bất kỳ lúc nào khi đang cuộn trang.
  2. Chuyển trạng thái `hideMean` và `hideWord` lên store dùng chung (`useSettings` trong `src/store/settings.ts`) để nút trên Topbar và nút tại mục `2. Từ vựng` trong `TheoryTab.tsx` **đồng bộ hai chiều tức thì** (và giữ trạng thái khi chuyển giữa các bài `Bài 1 → Bài 2…`).
  3. Đảm bảo giao diện Topbar gọn gàng trên cả Desktop lẫn Mobile (không tràn dòng ở màn hình nhỏ).
- **Phạm vi file dự kiến:**
  - `src/store/settings.ts`
  - `src/components/Layout.tsx`
  - `src/features/TheoryTab.tsx`
  - Unit test mới hoặc bổ sung (kiểm chứng toggle `hideMean` / `hideWord` trên `useSettings` & render Topbar).


---

# PHẦN BỔ SUNG #5 (04/12/2026) — VIẾT LẠI TOÀN BỘ GIẢI THÍCH 276 ĐỘNG TỪ THEO FORMAT MỚI (KANA + ROMAJI + GHÉP CÂU + SO SÁNH + HỘI THOẠI)

- **Mã tác vụ:** NIHON-APP-2026-VERB-EXPLANATION-FORMAT
- **Giai đoạn:** Ca 1 (BA / PM) & Ca 2 (UI / UX) — Chờ User duyệt (`DUYỆT`)
- **Mục tiêu & Vấn đề giải quyết:**
  - Phần giải thích động từ hiện tại (`276` động từ qua `19` file từ `b03`–`b11` và `cd00`–`cd09`) còn nặng Kanji, chưa có phiên âm Romaji, chưa bóc tách câu hỏi của từng trợ từ, chưa dẫn người học đi từ từ đơn lên câu hoàn chỉnh, và phần so sánh / ví dụ chưa đủ trực quan cho người mới.
  - Viết lại toàn bộ nội dung giải thích và nâng cấp UI theo bộ format sư phạm trực quan do User đề xuất, thống nhất qua `/grill-me`:
    1. **Quy tắc viết chuẩn:** Tiếng Việt đơn giản, ngắn gọn; **tiêu đề động từ giữ Kanji + furigana** để tra cứu & khớp bảng/quiz, còn **toàn bộ ví dụ, công thức, bảng phân tích, bước ghép câu, lỗi sai, so sánh và hội thoại bên trong viết 100% hiragana/katakana (không dùng Kanji)**; mỗi ví dụ luôn có đủ **3 dòng/lớp: Tiếng Nhật (kana) · Romaji · Nghĩa tiếng Việt** với ngữ cảnh lớp học & đời sống đơn giản nhất.
    2. **6 bước Phân tích cấu trúc & trợ từ:**
       - (1) Công thức chung (`[ai] は [...] に/で/の [...] を + động từ`)
       - (2) Một dòng giải nghĩa (`Ai, làm gì, cho ai, ở đâu, bằng cách nào`)
       - (3) Bảng 3 cột: `Trợ từ | Trả lời câu hỏi | Ví dụ (kana + romaji + nghĩa)`
       - (4) Một câu đầy đủ mẫu (kana + romaji + nghĩa)
       - (5) Ghép từ ngắn đến dài (từng bước cộng thêm 1 thành phần)
       - (6) Lưu ý lỗi hay gặp (`❌ sai / ✅ đúng` + mẹo nhớ, đều viết bằng kana + romaji + nghĩa)
    3. **Khi so sánh hai từ:** Bảng rõ `Từ | Nghĩa | Khi nào dùng` + 1 ngữ cảnh thực tế cụ thể cho mỗi từ (kana + romaji + nghĩa).
    4. **Khi người học chưa hiểu:** Không lặp lại giải thích cũ — có đoạn hội thoại ngắn A/B thực tế (kana + romaji + nghĩa + nút nghe audio), đặt trong nút bấm mở ở cuối Modal.
    5. **Đồng bộ toàn ứng dụng:**
       - Cột 4 bảng Từ vựng 4 cột dùng ví dụ mới (hiragana/katakana + romaji + nghĩa Việt).
       - Modal chi tiết động từ dùng chung ở `TheoryTab`, `VerbTab`, `Flashcard (Study)`.
       - Nâng cấp `identifyVerbForm` trong `src/lib/verbQuestions.ts` để Quiz Trợ từ & Chia thể nhận diện khớp hoàn hảo câu ví dụ 100% hiragana/katakana.
