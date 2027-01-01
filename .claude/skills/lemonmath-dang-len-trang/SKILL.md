---
name: lemonmath-dang-len-trang
description: 'Quy trình đưa mọi thay đổi lên lemonmath.com (repo lemonmathcom/lemonmath) an toàn: đăng ngay hay hỏi trước theo Hand-off, làm trên nhánh, check.js, phép thử, dựng web, giới hạn 20.000 tệp của Cloudflare, bản tiếng Anh bắt buộc cho câu hỏi, đẩy main, theo dõi lượt dựng, kiểm trang thật và ghi sổ. Luôn dùng skill này trước khi sửa, dựng hay đẩy bất cứ gì trong repo lemonmath, kể cả việc nhỏ như đổi một dòng chữ, và khi chủ dự án chỉ nói "Đưa lên trang", "đưa lên", "đăng luôn", "sửa ngay" hoặc gửi ảnh chụp lỗi trên trang. Use for any change that will reach lemonmath.com.'
---

# Đưa thay đổi lên lemonmath.com

Web là repo `lemonmathcom/lemonmath`. Đẩy lên `main` là đăng ngay cho học sinh, thầy cô, phụ huynh đang dùng, nên mọi bước dưới đây nhằm một điều: thứ lên trang phải đúng và web không bao giờ hỏng. Đẩy lên `main` là đăng: workflow "Build and deploy website" (.github/workflows/deploy.yml) dựng, đưa hình sang R2, đăng lên Cloudflare Workers `lemonmath-site` và gửi IndexNow. Nhiều phiên (Claude, ChatGPT "Lemon", Codex) cùng đẩy vào `main` trong ngày, nên luôn giả định `main` vừa đổi.

## 0. Trước khi sửa
1. Đọc `/channel_private/MEMORY.md` (mục Hand-off, User requests) và `/channel_private/projects.md` bằng công cụ memory. Hand-off nói loại việc nào Claude được tự đăng không cần hỏi. Loại việc không có trong Hand-off: làm trên nhánh, rồi hỏi chủ dự án một câu có nút "Đưa lên trang" trước khi đẩy `main`.
2. Việc đổi cấu trúc, đổi địa chỉ trang, xoá nội dung đang có, hoặc tốn tiền (R2 quá 10 GB, Workers Paid) luôn hỏi trước, kể cả khi Hand-off cho tự đăng nội dung.
3. Gắn repo bằng `add_repo` (quyền push), clone nông rồi đọc `CLAUDE.md` ở gốc repo: mục nào đúng phần mình sửa thì làm theo (đó là sổ quy tắc của dự án, mỗi mục ghi lời chủ dự án và cách thử).
4. Ghi chú làm việc ở `/mnt/project-files/.task-notes/<thread>/working-notes.md` ngay từ đầu: phiên có thể bị giới hạn dùng giữa chừng, thư mục /home/claude không còn ở phiên sau. Chép script hữu ích vào đó.

## 1. Sửa trên nhánh
- Tạo nhánh riêng từ `origin/main` mới nhất (tên tiếng Việt không dấu, ví dụ `ngan-hang-chuong`, `van-phong-dot-1`).
- Quy tắc dữ liệu hay làm vỡ build:
  - Câu hỏi tiếng Việt mới hoặc vừa sửa lời phải có mẫu tiếng Anh trong `data/question-bank-english.json` (khoá là mã băm của câu tiếng Việt đã che số), bài học mới cần thêm mục ở `spot-lessons.json`, `why-lessons.json`; câu theo sách cần `data/english-supplement.json`. Kiểm nhanh không cần build: `NODE_OPTIONS=--max-old-space-size=7000 LM_FIGURE_CHECK=0 node tools/translate-question-bank.js --refresh --audit` (remaining phải bằng 0), rồi `node tools/audit-question-bank-english.js`. Dịch phần còn thiếu bằng `tools/de-on-tap/dich.py` hoặc `giao-viec/goi-y-ba-nac/soan-tay/dich.py`.
  - Không viết phân số bằng gạch chéo (16/20); "ý a/b" thì viết "ý a, b".
  - Dấu $ không sát dấu cách (`$ x$`, `$P = $` làm hỏng công thức); `3,14` trong công thức viết `3{,}14`.
  - Câu trả lời ngắn phải tô vừa 4 ô phiếu THPT 2026 và có yêu cầu làm tròn cụ thể.
  - Không đăng câu hỏi "tìm tham số m" (tools/parameter-m-filter.js sẽ ẩn nó).
  - Mọi con số hiển thị (số đề, số câu) lấy từ một nguồn, không gõ tay số khác nhau ở hai nơi.

## 2. Kiểm trước khi đẩy
1. `node tools/check.js --all`
2. `node --test tools/test/*.test.js`: phải đạt hết. Chủ dự án (30/12): "Phép thử nào chưa đạt, bạn phải chỉnh sửa trau chuốt rồi mới đăng chứ". Không sửa phép thử chỉ để cho qua.
3. Dựng: `LM_FIGURE_CHECK=0 NODE_OPTIONS=--max-old-space-size=4800 npm run build` (máy 8 GB; CI dùng 6 GB). Chạy nền với thời hạn dài (≥ 1 giờ), cần `npm install` trước.
4. Số tệp: Cloudflare Workers Free nhận tối đa 20.000 tệp mỗi lần đăng (hình ở R2 không tính; "Read N files" của wrangler đếm cả thư mục nên không phải số thật). Build cảnh báo ở 75%, dừng ở 97,5%. Đọc dòng số tệp cuối log dựng, ghi vào ghi chú; việc thêm nhiều tệp (PDF, Word, zip, trang mới hàng loạt) thì báo số trước và sau cho chủ dự án. Ưu tiên cách không thêm tệp (dữ liệu gộp, PDF tạo trên trình duyệt).
5. Việc rất nhỏ (vài dòng chữ hay CSS, không đụng dữ liệu câu hỏi, không thêm trang): `check.js --all` và các phép thử liên quan là đủ, bỏ qua lần dựng cục bộ dài; CI sẽ dựng lại, nếu lỗi thì các bước đăng bị bỏ qua nên trang cũ vẫn chạy, và phải sửa ngay.
6. Xem vài trang trong bản dựng ở khổ điện thoại nếu có trình duyệt; giao diện phải giữ "càng đơn giản, dễ hiểu, dễ sử dụng càng tốt".

## 3. Đẩy lên
1. `git fetch origin`, rebase hoặc merge `origin/main`. Xung đột hay gặp ở `data/question-bank-english.json`, `data/bo-sung-2612.json`, `data/on-thi-2027.json`, `data/hinh-2027.json` (hai bên cùng thêm ở cuối): giữ cả hai bằng script Python, hoặc lấy bản main rồi chạy lại script sinh dữ liệu của mình. Không sửa tay khối JSON lớn.
2. Sau khi gộp: chạy lại audit bản dịch và `check.js`; đổi nhiều thì dựng lại.
3. `git push origin HEAD:main` chỉ khi Hand-off cho phép hoặc chủ dự án vừa chọn "Đưa lên trang" trong cuộc này. Nếu chế độ tự động chặn lần đẩy, dừng và hỏi, không tìm đường khác.
4. Theo dõi lượt chạy "Build and deploy website" của commit mình (`gh api repos/lemonmathcom/lemonmath/actions/runs?head_sha=<sha>`). Lỗi mà không sửa nhanh được thì revert, không để web hỏng.

## 4. Kiểm trang thật
- Chờ lượt chạy báo success rồi mới mở trang.
- Shell không vào được lemonmath.com (proxy 403): dùng WebFetch (không chạy JS) hoặc trình duyệt đám mây của luồng. Trang dùng JS (Tạo đề, Luyện toán, số đếm ngân hàng) phải xem bằng trình duyệt.
- Mở đúng trang vừa đổi, so một chi tiết cụ thể (số câu, một câu chữ mới, nút mới). Chỉ ghi "đã kiểm trên trang thật" khi đã thấy tận mắt.

## 5. Ghi lại và báo
1. Thêm một dòng có ngày vào `/channel_private/projects.md`: việc gì, commit, giờ lên trang (giờ Sài Gòn), đã kiểm trang nào, còn mở gì. Đọc tệp trước rồi sửa bằng if_version.
2. Báo chủ dự án bằng tiếng Việt, ngắn: đã lên trang gì, xem ở đâu, số tệp nếu đáng kể, việc còn lại. Không nói tên công cụ hay nhánh nội bộ trừ khi cần.
