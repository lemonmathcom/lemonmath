---
name: lemonmath-giao-viec-gemini-chatgpt
description: 'Soạn dàn ý và lệnh giao việc Lemonmath cho Gemini hoặc ChatGPT (loạt bài cho bố mẹ, lệnh viết lại hàng loạt, tệp giao việc có các bước để ChatGPT điều phối Gemini), rồi soát và đưa sản phẩm họ làm lên lemonmath.com. Dùng khi chủ dự án nói "soạn lệnh giao gemini/gpt", "đưa chỉ dẫn chi tiết để gemini thực hiện", "phân bổ việc cho gemini", hoặc gửi lại bài Gemini, ChatGPT viết và nói "bạn xem rồi dùng nhé". Use for hand-off prompts to Gemini or ChatGPT and reviewing their output.'
---

# Giao việc cho Gemini, ChatGPT và nhận lại

Chủ dự án muốn Claude nghiên cứu, lập dàn ý, viết lệnh chi tiết; Gemini (và ChatGPT) làm phần sản xuất; Claude soát và đăng. Chủ dự án không có thời gian chuyền việc qua lại nhiều lần, và muốn tiết kiệm hạn mức ChatGPT, tận dụng tài khoản miễn phí.

## 1. Lệnh phải tự đứng được
Người nhận không có bối cảnh nào khác. Tệp lệnh gồm, theo thứ tự:
1. Cách dùng cho chủ dự án (3–4 bước: mở chat mới, tải tệp lên, gõ câu mở đầu đúng chữ, chép qua chép lại).
2. Vai trò của người nhận (ví dụ: biên tập viên tiếng Việt, thầy cô dạy Toán lâu năm).
3. Việc cần làm, kèm nguyên văn lời dặn của chủ dự án trong ngoặc kép, và giải thích từng tiêu chí thành việc đo được (ví dụ "Ngắn gọn: ít chữ hơn hoặc bằng bản cũ").
4. Khuôn cho mỗi đơn vị sản phẩm (câu 1 làm gì, câu 2 làm gì; khung chung mỗi bài).
5. Quy tắc giọng văn (tóm tắt từ skill lemonmath-van-phong: xưng hô theo lớp, độ dài câu, không dọa, không sáo rỗng, không bịa số liệu, không phân số gạch chéo, giữ nguyên toán).
6. Những điều phải tránh, liệt kê rõ.
7. Định dạng trả về: mỗi đơn vị có mã riêng (A001, B045…) để ghép lại bằng script; chia thành nhiều lượt vừa sức một lần trả lời.
8. Phụ lục: danh sách nguyên liệu đầy đủ (đoạn gốc, dàn ý, số liệu đã kiểm kèm nguồn).
Nếu ChatGPT điều phối Gemini và được đẩy lên repo: ghi đúng đường dẫn tệp (`content/<lang>/parent-articles/<id>.md`, thứ tự `order`), các bước dựng thử, và chỗ phải dừng hỏi chủ dự án. Chỉ ghi "không cần hỏi lại" khi chủ dự án đã nói vậy bằng lời, trích nguyên văn và ngày.

## 2. Nguồn ý tưởng của người khác
Video, bài của giáo viên hay trang khác chỉ dùng làm khung ý; viết bằng lời Lemonmath, sắp lại theo mạch riêng (ví dụ cây chanh Rễ – Thân – Quả), không ghi tên kênh trừ khi chủ dự án muốn.

## 3. Lưu và giao
- Lưu ở `/mnt/project-files/lemonmath/<tên-việc>/` (dan-y-*.md, lenh-gemini-*.txt hoặc lenh-giao-gpt.md), đính kèm trong tin trả lời. Nếu cần một bản đọc đẹp, làm Claude Doc.
- Không chia việc sang nhiều tài khoản Claude miễn phí để né giới hạn (trái điều khoản Anthropic); ChatGPT và Gemini là dịch vụ khác nên được.

## 4. Nhận lại sản phẩm
1. Đọc hết; sửa lỗi toán, lỗi giọng (bảng kiểm 18 câu của bộ chỉ dẫn văn phong), câu quá dài; kiểm từng số liệu ở nguồn đã mở và thêm nguồn còn thiếu; bỏ mọi câu chuyện, số liệu bịa.
2. Đếm mã: đủ đơn vị, không trùng, không lạc bài.
3. Viết bản tiếng Anh tự nhiên nếu trang song ngữ.
4. Đăng theo skill lemonmath-dang-len-trang (hỏi "Đưa lên trang" trừ khi Hand-off hoặc lời chủ dự án trong cuộc đã cho đăng).
5. Nếu ChatGPT đã tự đẩy lên: mở trang thật và kiểm như bài của mình, báo lỗi nếu có.
