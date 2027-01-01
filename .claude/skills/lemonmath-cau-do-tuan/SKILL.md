---
name: lemonmath-cau-do-tuan
description: 'Thay câu đố tuần và Bài của tuần trên lemonmath.com (content/vi và content/en: weekly-puzzle.md, this-week.md), lưu câu đố cũ vào kho "Các tuần trước" bằng tools/qa/luu-cau-do.py. Dùng cho lượt định kì cuối tuần hoặc thứ Hai, khi lịch "Đề câu đố tuần mới" chạy, khi được nhờ soạn hay đăng câu đố tuần, hoặc khi thấy câu đố trên trang đã cũ. Use for the weekly puzzle and this-week updates on lemonmath.com.'
---

# Câu đố tuần và Bài của tuần

## Câu đố tuần
1. Gắn repo, tạo nhánh từ `origin/main` (skill lemonmath-dang-len-trang).
2. TRƯỚC khi thay `content/vi/weekly-puzzle.md` và `content/en/weekly-puzzle.md`, chạy `python3 tools/qa/luu-cau-do.py`: nó chép câu đố hiện tại sang `content/<lang>/weekly-puzzles/<week>.md` với lời giải mở sẵn. Kiểm tệp kho mới đã có rồi mới thay.
3. Câu đố mới, cả hai thứ tiếng:
   - frontmatter giữ `title:` và `description:` như cũ, thêm `week:` (ngày đầu tuần, YYYY-MM-DD), `name:` (tên câu đố) và `opens:` (ngày lời giải mở, thường là tuần sau); thiếu `week:` hay `name:` thì luu-cau-do.py lần sau sẽ dừng;
   - dòng đầu thân bài theo mẫu đang có: "**Tuần 16–22/12/2026: <tên>.**" rồi vài câu mời vào, câu dễ cho học sinh nhỏ và câu khó dần cho học sinh lớn;
   - một bài vui, gợi tò mò, có nhiều cách giải; lời giải nêu các cách và vì sao chúng đúng;
   - giọng theo skill lemonmath-van-phong; không trùng tình huống các tuần trước (xem thư mục weekly-puzzles);
   - tính lại đáp án bằng máy.
4. `check.js --all`, phép thử, dựng; kiểm trang /vi/cau-do-tuan/cac-tuan-truoc/ và /weekly-puzzle/past-weeks/ có tuần vừa lưu (tools/puzzles.js).
5. Đăng (Hand-off xem MEMORY.md), kiểm trang thật /vi/cau-do-tuan/ và bản tiếng Anh.

## Bài của tuần (mỗi thứ Hai)
- Cập nhật `content/vi/this-week.md` và `content/en/this-week.md` (trang Bài của tuần), theo quy tắc trong CLAUDE.md của repo.

## Báo
Một hai câu: câu đố tuần này là gì, đã lưu tuần trước vào kho.
