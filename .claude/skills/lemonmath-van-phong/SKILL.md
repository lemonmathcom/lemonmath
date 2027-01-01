---
name: lemonmath-van-phong
description: 'Giọng văn Lemonmath và cách viết mới, sửa lời văn trên lemonmath.com: xưng hô theo lớp, độ dài câu, tiếng Việt viết chuẩn, không dọa, không sáo rỗng, bảng kiểm 18 câu. Dùng trước mọi lần viết hay sửa chữ người đọc thấy trên trang (bài học, cẩm nang, lời giới thiệu đầu trang, lời giải, bài cho bố mẹ, trang giáo viên, nhãn nút, bản tiếng Anh), khi soát bài Gemini hay ChatGPT viết, khi soạn lệnh cho họ, và khi chủ dự án chê câu chữ (văn nói, xưng hô sai, câu dài, khô cứng). Use whenever writing or editing prose for lemonmath.com.'
---

# Giọng văn Lemonmath

## Nguồn chuẩn (đọc trước)
- Bộ chỉ dẫn đầy đủ: `/mnt/project-files/lemonmath/chi-dan-van-phong-lemonmath.md` (trong repo: `_templates/CHI-DAN-VAN-PHONG.md`). Mục 6.2 giọng theo người đọc, 6.3 kĩ thuật câu, 6.7 liều lượng theo loại trang, 6.10 bảng kiểm 18 câu.
- Lời dặn của chủ dự án (giữ nguyên chữ):
  - "văn phong tự nhiên, thân thiện và tâm huyết với mong muốn tha thiết là giúp học sinh tự học tốt hơn và thoải mái hơn với môn toán"
  - "Hãy viết có nhiều câu có trạng ngữ, bổ ngữ, định ngữ để làm câu thêm sâu sắc, mềm mại và thân thiện, tâm tình, tự sự hơn"
  - Đoạn giới thiệu đầu trang: "ngắn gọn, sâu sắc, dễ hiểu, trọng tâm, thiết thực và tâm huyết của một nhà giáo"
  - Giao diện: "càng đơn giản, dễ hiểu, dễ sử dụng càng tốt"

## Quy tắc cứng
1. Chỉ sửa lời văn. Giữ nguyên số liệu, đề, đáp án, mọi thứ trong `$...$`, thẻ khối (:::goals, :::example, :::warning, :::tip, :::exercise, :::quiz…). Không thêm nút, khối, mục menu.
2. Xưng hô: lớp 1–5 "em", lớp 6–12 "bạn" (cả đầu mục nhỏ); trang tự xưng "mình" hoặc "chúng ta", không "tôi". Bố mẹ: "bố mẹ", "con". Giáo viên: "thầy cô", "học sinh". Tiếng Anh: "you", "we". Giữ "em" khi trích lời học sinh hay khảo sát, và ở tiện ích giáo viên gọi học sinh.
3. Độ dài câu: lớp 1–5 tối đa 18 từ; lớp 6–12 và tiếng Anh tối đa 26; trang bố mẹ tối đa 28. Tối đa 2 dấu phẩy mỗi câu (trừ liệt kê ngắn), không xếp 3 câu dài liền nhau.
4. Tiếng Việt viết chuẩn, không văn nói trong câu hỏi ("bao nhiêu", không "mấy"; giữ thuật ngữ SGK "mấy giờ", "gấp mấy lần", "một phần mấy"). Không phân số gạch chéo.
5. Không dọa điểm thi, không so sánh với bạn khác, không "dễ ợt", không sáo rỗng kiểu AI ("Toán học thật tuyệt vời!", "Let's dive in!"), không chuỗi dấu chấm than, không biểu tượng cảm xúc trong bài học.
6. Không bịa câu chuyện hay số liệu. Số liệu, nghiên cứu phải có nguồn uy tín đã mở và đọc; bài cho bố mẹ có mục Nguồn tham khảo / Sources.
7. Nội dung nói bằng tiếng nói Lemonmath: không tên, không thông tin cá nhân của chủ dự án, không trang tác giả.
8. Bản Việt và bản Anh không cần dịch sát: mỗi bản tự nhiên theo ngôn ngữ của nó, toán và đáp số giống nhau. Đoạn lặp dùng chung (render.js, labs, ui.js) có biến thể theo lớp, không một câu cho mọi lớp.

## Cách làm một đợt sửa
1. Kiểm kê bằng script: tìm câu quá dài, quá 2 dấu phẩy, "em" ở lớp 6–12, câu dọa, câu rập khuôn (mẫu: `.task-notes/…66KuqLPF…/scan.py`, em2ban.py).
2. Chia đợt theo loại trang: chữ dùng chung, bài cho bố mẹ và trang phụ huynh/giáo viên, cẩm nang, bài học theo khối lớp, đề và tiện ích. Làm mẫu một trang trọn vẹn trước.
3. Sửa bằng script có bảng thay (tệp .json hay .py lưu ở ghi chú thread) để chạy lại được trên main mới khi gộp bị xung đột.
4. Rà bảng kiểm 18 câu (mục 6.10); điểm tự chấm dưới 4/5 thì sửa lại.
5. Câu hỏi tiếng Việt đổi lời thì thêm mẫu tiếng Anh (xem skill lemonmath-dang-len-trang). Đoạn mô tả chương trong `data/curriculum.json` dùng làm thẻ meta: giữ ≤ 131 kí tự.
6. Đăng theo skill lemonmath-dang-len-trang. Hand-off: "Voice rewrite batches: just do it" cho các đợt viết lại theo bộ chỉ dẫn; việc viết mới khác theo Hand-off hiện hành.

## Bài mới cho bố mẹ
- Tệp `content/<lang>/parent-articles/<id>.md` cùng tên ở hai thứ tiếng; frontmatter title, seotitle, description, slug, order, date; trang /vi/phu-huynh/<slug>/ và /parents/<slug>/. Loạt bài có trang mục lục riêng và `order` dạng 5.1–5.5.
- Giọng tâm tình, gợi việc vừa sức bố mẹ làm được, không đổ lỗi cho bố mẹ.
