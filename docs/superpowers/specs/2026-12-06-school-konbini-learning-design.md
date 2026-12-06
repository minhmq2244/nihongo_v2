# Nihon-App — Lộ trình giao tiếp trường học → konbini

## Trạng thái

Bản thiết kế để duyệt trước khi xây dựng. Đây là một lộ trình mới độc lập với Dekiru Nihongo Bài 1–11; tài liệu Bài 1–11 chỉ là nguồn kiến thức ôn tham chiếu.

## 1. Ý định

Xây dựng một lộ trình học tiếng Nhật cho người đã học qua toàn bộ nội dung trong tài liệu `dekiru-bai-1-11-tu-vung-kanji-ngu-phap.docx`, nhưng phản xạ nói còn chậm và chủ yếu dùng được câu quen thuộc. Lộ trình mới bắt đầu từ Bài 1, không đánh số tiếp từ Dekiru.

Mục tiêu kép:

- Đạt kiến thức tương đương JLPT N4 và tạo nền để học tiếp N3.
- Giao tiếp thực tế, ưu tiên tình huống ở trường tiếng Nhật, sau đó là konbini và mua sắm.

Người học dự kiến sang Nhật vào tháng 1/2027, học 6 giờ tập trung mỗi ngày, 7 ngày/tuần. Web chạy trên máy tính và tablet; phiên bản đầu không cần tài khoản, backend, micro, ghi âm, nhận diện giọng nói, chấm phát âm hay offline.

## 2. Mục tiêu

### Trong phạm vi

- Lộ trình bài học soạn sẵn, có timeline và lịch học logic.
- Bài học tích hợp từ vựng, kanji, ngữ pháp, nghe, hội thoại và shadowing.
- Nghe theo nhiều lượt: ẩn/hiện transcript, furigana, bản dịch; nghe từng câu hoặc toàn đoạn; chỉnh tốc độ; lặp câu; điều chỉnh khoảng ngắt.
- Shadowing không ghi âm: nghe mẫu, đọc theo khi nhìn chữ, sau đó đọc theo ở chế độ thử thách.
- Hội thoại ngắn theo tình huống, 2 nhân vật, khoảng 15 lượt nói, thời lượng khoảng 30–60 giây; có thể chọn vai và phát lời nhân vật còn lại.
- Flashcard kiểu Quizlet cho từ vựng và kanji: lật thẻ, tự đánh dấu trạng thái, ôn lại.
- Bật/tắt furigana và romaji; kana là mặc định, romaji chỉ là hỗ trợ.
- Từ vựng: từ Nhật, cách đọc, nghĩa, ví dụ, âm thanh, ghi chú cách dùng, liên kết mở nhanh trong câu.
- Kanji theo từng bài mới: âm On, âm Kun, từ ghép, nghĩa; có phần ôn trong flashcard.
- Ngữ pháp trình bày trọn vẹn theo nhóm sử dụng, không tách một mẫu thành các mảnh rời. Mỗi nhóm có công thức, ý nghĩa, cách dùng, ví dụ cơ bản và thực tế, cách chia, lỗi thường gặp, mức độ trang trọng và mẫu gần giống khi cần.
- Với động từ, trình bày theo cụm `động từ + trợ từ + tình huống + câu mẫu`, tránh biến mỗi trợ từ thành một bài riêng.
- Mỗi bài mới có khu `Tham chiếu học lại`, dùng lại kiến thức Bài 1–11 cũ trong câu nghe/hội thoại/ngữ cảnh mới. Toàn bộ 11 bài cũ được gom trọng tâm trong 3 bài mới đầu, không dàn trải đến cuối lộ trình.
- Có nút mở nhanh từ kiến thức mới về kiến thức cũ, trạng thái `chưa nhớ / đang học / đã nhớ / có thể sử dụng`, và danh sách nội dung cần học lại.
- Nghe cách nói tự nhiên, nối âm, tốc độ giao tiếp và phản ứng ngắn; nội dung vẫn phải phù hợp người học N4.

### Ngoài phạm vi phiên bản đầu

- Tài khoản, đồng bộ nhiều thiết bị, backend và cơ sở dữ liệu.
- Micro, ghi âm, lưu bản ghi, speech-to-text, chấm phát âm tự động.
- Bài tập workbook riêng; người dùng sẽ yêu cầu ở giai đoạn sau.
- Chấm điểm năng lực phát âm hoặc phân tích hiệu suất nâng cao.
- Lấy ảnh người dùng cung cấp làm tham chiếu UI/UX.
- Học offline nếu chưa có yêu cầu mới.

## 3. Nguyên tắc sư phạm

1. **Học nhiều nhưng phải dùng được:** mỗi bài có kiến thức mới rõ ràng, sau đó chuyển nhanh sang nghe và hội thoại.
2. **Phản xạ trước, giải thích sau khi cần:** câu ngắn được lặp qua nhiều biến thể người, nơi, thời gian và đồ vật.
3. **Ôn trong ngữ cảnh:** kiến thức cũ không xuất hiện như bài kiểm tra độc lập; nó được nhúng vào nhiệm vụ nghe, hội thoại và câu mẫu mới.
4. **Kana trước, romaji giảm dần:** tiếng Nhật hiển thị bằng kanji/kana và furigana tùy chọn; romaji là lớp hỗ trợ, không phải lớp mặc định.
5. **Tự nhiên nhưng không quá tải:** chỉ thêm cách nói tự nhiên khi có giá trị giao tiếp, kèm nhãn thân mật/lịch sự và ghi chú ngắn.
6. **Động từ theo khả năng kết hợp:** một mục động từ phải trả lời được “ai làm gì, ở đâu, với ai/cái gì, bằng cách nào” qua trợ từ và ví dụ.

## 4. Lộ trình và lịch học

### Thứ tự chủ đề

- Giai đoạn A: giao tiếp ở trường tiếng Nhật — giáo viên, bạn cùng lớp, lớp học, lịch học, hỏi bài, xin phép, xin nghỉ, nộp bài, chỉ đường trong trường và đời sống lớp.
- Giai đoạn B: konbini và mua sắm — vào cửa hàng, tìm sản phẩm, hỏi giá, chọn sản phẩm, thanh toán, túi/đũa/thìa, hâm nóng, phương thức thanh toán, mua vé/gửi hàng và xử lý khi không nghe kịp.
- Giai đoạn C: củng cố N4 và mở rộng giao tiếp thực tế theo các tình huống phát sinh sau khi hai nhóm ưu tiên đã vững.

Số lượng bài và tên bài cụ thể là quyết định của người xây dựng sau khi kiểm tra độ phủ N4 và dung lượng nội dung; không được giả định rằng mỗi bài tương ứng một bài Dekiru.

### Nhịp 6 giờ/ngày

42 giờ/tuần được chia thành các phiên, không học liên tục:

- 90 phút: kiến thức mới (từ vựng, kanji, ngữ pháp theo cụm).
- 90 phút: nghe có transcript, nghe ẩn transcript và kiểm tra hiểu.
- 90 phút: shadowing và hội thoại theo vai.
- 60 phút: flashcard và tham chiếu học lại.
- 30 phút: ôn nhẹ, xem lại lỗi/ghi chú và chuẩn bị bài kế tiếp.

Lịch tuần là 7 ngày học; hệ thống không bắt buộc ngày nghỉ, nhưng có thể phân ngày cuối tuần thành ngày củng cố nhẹ hơn mà không gọi là nghỉ. Mỗi bài phải có ước lượng số phiên thay vì chỉ một hạn hoàn thành chung.

## 5. Cấu trúc bài học chuẩn

Mỗi bài mới có các phần sau:

1. **Tình huống và đích giao tiếp:** một câu mô tả việc người học làm được sau bài, dù không cần hiển thị như mục tiêu bắt buộc.
2. **Từ vựng theo tình huống:** số lượng do builder cân đối; mỗi từ có từ Nhật, cách đọc, nghĩa, ví dụ, audio, ghi chú dùng và liên kết nhanh.
3. **Kanji thực tiễn:** chọn các chữ xuất hiện trong từ/câu/bảng hiệu của bài; có âm On, âm Kun, nghĩa, từ ghép và audio nếu phù hợp.
4. **Ngữ pháp theo cụm:** một mục chứa toàn bộ biến thể cần thiết của mẫu, công thức, cách chia, ví dụ mở rộng, cảnh báo lịch sự/tự nhiên và lỗi thường gặp.
5. **Nghe:** từ/câu/hội thoại; từng câu và toàn đoạn; tốc độ; lặp; khoảng ngắt; transcript ẩn/hiện; furigana và bản dịch bật/tắt.
6. **Hội thoại:** nhiều đoạn nhỏ nếu cần; mỗi đoạn 2 nhân vật, khoảng 15 lượt nói, 30–60 giây; các đoạn chia theo kiến thức thay vì nhồi toàn bộ bài vào một đoạn.
7. **Shadowing:** chế độ học và thử thách, theo quy trình nghe → xem transcript → đọc theo → giảm hỗ trợ → shadowing toàn đoạn → tự thay thế thông tin bằng mẫu đã học; không ghi âm.
8. **Flashcard:** bộ từ và bộ kanji riêng, lật thẻ kiểu Quizlet, đánh dấu trạng thái và lọc nội dung cần ôn.
9. **Tham chiếu học lại:** các từ, kanji, ngữ pháp, câu nghe và câu hội thoại liên quan từ Bài 1–11; bấm để mở nhanh nội dung cũ; không có bài kiểm tra riêng.
10. **Kết thúc phiên:** lưu tab/phần đã xem và trạng thái nội dung cục bộ; không chấm điểm.

## 6. Bài 1 — Trường học: phạm vi nội dung

### Tình huống trung tâm

Người học bắt đầu ở trường tiếng Nhật: chào giáo viên, giới thiệu bản thân với bạn cùng lớp, hỏi phòng/lớp, hỏi lịch học, hỏi lại khi chưa nghe rõ và xin phép trong lớp.

### Chuỗi hội thoại đề xuất

Bài 1 có các hội thoại ngắn thay vì một đoạn chứa mọi thứ:

1. Gặp giáo viên lần đầu.
2. Làm quen bạn cùng lớp.
3. Hỏi phòng học và vị trí trong trường.
4. Hỏi thời khóa biểu/giờ học.
5. Hỏi lại khi chưa nghe rõ hoặc chưa hiểu.
6. Xin phép ra ngoài, đến muộn hoặc xin nghỉ.

Mỗi đoạn sử dụng một tập kiến thức rõ ràng; tổng thể bài tái sử dụng kiến thức cũ nhưng không yêu cầu người học làm bài kiểm tra lại 11 bài.

### Kiến thức mới dự kiến

Builder phải kiểm tra độ phủ N4 trước khi chốt danh sách cuối. Hướng nội dung ban đầu:

- Từ vựng trường học: lớp, phòng học, giáo viên, bạn cùng lớp, tiết học, bài tập, sách, vở, bài kiểm tra, giờ nghỉ, bảng, cửa, văn phòng, thư viện, nhà vệ sinh, ký túc xá và các vật dụng lớp học thực sự cần dùng.
- Cách nói tự nhiên: hỏi lại, xác nhận, phản ứng ngắn, cách nói với giáo viên so với bạn bè, cách nói lịch sự khi xin phép.
- Ngữ pháp/cụm câu: chỉ vị trí và tồn tại trong trường, hỏi và trả lời thời khóa biểu, mô tả hành động trong lớp, yêu cầu/cho phép, lý do đơn giản, hỏi lại và xác nhận. Các mẫu phải được trình bày trọn cụm, không tách vụn.
- Động từ: mỗi động từ đi kèm trợ từ thường dùng và câu thực tế, ví dụ “đi đến lớp”, “học ở lớp”, “hỏi giáo viên”, “nộp bài”, “mở sách”, “viết vào vở”, “nghe lời giải thích”.
- Kanji: chỉ chọn chữ xuất hiện tự nhiên trong chủ đề và từ/câu bài học; không chạy theo số lượng.

### Tham chiếu 11 bài cũ trong ba bài đầu

- Bài 1: giới thiệu, quốc tịch, nghề nghiệp/trường, sở thích, câu danh từ, `の`, `も`.
- Bài 2: chỉ thị và vị trí/đồ vật, `ここ・そこ・どこ`, `これ・それ・どれ`, `この・その・どの`.
- Bài 3: giờ, lịch trình, `ます`, `に`, `から〜まで`.
- Bài 4: phương tiện, phương hướng, thời lượng, tính từ.
- Bài 5: quá khứ, cảm tưởng, lý do.
- Bài 6: rủ rê, sự kiện, so sánh.
- Bài 7: vị trí chi tiết, `います／あります`, `V-てください`, `V-てから`.
- Bài 8: `V-ています`, nơi sống/làm việc, mô tả người.
- Bài 9: khả năng, sở thích, tần suất.
- Bài 10: cấm đoán/cho phép, `見えます／聞こえます`, chỉ đường.
- Bài 11: thói quen, `V-たり`, trước đây/bây giờ, `なかなか`, `だんだん`, `それで`.

Bài 1 ưu tiên các phần phục vụ trường học trực tiếp. Bài 2 và Bài 3 phải hoàn tất phần tham chiếu còn lại bằng câu nghe/hội thoại, không biến thành danh sách ôn lý thuyết.

## 7. Quy tắc dữ liệu và giao diện ở mức chức năng

- Nội dung tách khỏi React code, tiếp tục dùng Markdown/JSON tĩnh và build pipeline hiện có.
- Tiến độ và cài đặt dùng localStorage hiện có; không thêm backend.
- Audio phiên bản đầu dùng TTS trình duyệt/Web Speech API nếu chất lượng và nhịp ngắt chấp nhận được; dữ liệu hội thoại phải có vai, câu và thời gian/khoảng ngắt để phát tuần tự. Nếu TTS không ổn định, builder phải báo trước khi thay bằng file audio tĩnh.
- Các thành phần học dùng chung: audio player, furigana/romaji toggles, flashcard, sentence lookup, reference link, progress state.
- Không thay đổi UI/UX chỉ dựa trên hai ảnh đã gửi; UI sẽ được xác minh sau khi cấu trúc chức năng được duyệt.

## 8. Tiêu chí hoàn thành thiết kế nội dung Bài 1

- Có đủ dữ liệu để người học học một bài trường học hoàn chỉnh qua từ vựng, kanji, ngữ pháp, nghe, hội thoại, shadowing và flashcard.
- Hội thoại có đúng cấu trúc 2 vai, khoảng 15 lượt và có audio theo câu.
- Có cả transcript, furigana tùy chọn, bản dịch và chế độ ẩn hỗ trợ.
- Có tham chiếu cụ thể đến kiến thức cũ, không chỉ nhãn chung “ôn bài cũ”.
- Ngữ pháp không bị tách thành các mảnh làm mất ngữ cảnh; động từ có trợ từ và ví dụ sử dụng.
- Nội dung được kiểm tra để không đưa cách dùng tiếng Nhật sai hoặc quá tự nhiên đến mức vượt mục tiêu N4 mà không có giải thích.
- Bài 1 độc lập với số bài Dekiru; dữ liệu nguồn cũ chỉ được tham chiếu.
