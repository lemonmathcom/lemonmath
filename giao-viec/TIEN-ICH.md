# Tiện ích toán (LemonMath Tools): quy tắc và tiến độ

Bắt đầu 26/11/2026 theo hai bản yêu cầu của chủ dự án ("Yêu cầu triển khai tính năng toán học tương tác" và "Project: LemonMath Tools"). Thiết kế đầy đủ (10 mục, lộ trình, rủi ro, độ phức tạp từng tiện ích): Claude Docs "Thiết kế: LemonMath Tools – Lemonmath".

Trang: `/tools/` và `/vi/tien-ich/`, mỗi tiện ích một trang `/tools/<slug-en>/`, `/vi/tien-ich/<slug-vi>/`.
Nhánh làm việc: `tien-ich`. Đã gộp vào `main` và đăng ngày 01/12/2026 (chủ dự án nhắn "xem còn thiếu gì làm nốt đi"). Việc mới vẫn làm trên `tien-ich` rồi gộp.

## Thêm một tiện ích (3 bước)

1. Thêm một mục vào `data/tools.json`: `id`, `cat` (calculate, visualize, practice, teach, classroom, play), `icon`, `status` (`live` hoặc `soon`), `added` (ngày), `slug` (en, vi), `name`, `short`, `kw` (từ khoá tìm kiếm, hai thứ tiếng), `related` (id các tiện ích liên quan). build.js kiểm tra đủ các trường và dừng nếu thiếu.
2. Viết `assets/tools/<id>.js`: gọi `LMT.tool('<id>', function (app, ctx) { … })` (`ctx.vi`, `ctx.store` lưu trên máy, `ctx.C` chữ dùng chung). Phần tính toán thuần (không DOM) xuất ra cho Node theo khuôn của `classroom-timer.js` để viết kiểm thử.
3. Viết `content/vi/tools/<id>.md` và `content/en/tools/<id>.md` (title, description ≤ 160 kí tự; Cách dùng, Gợi ý dùng trong giờ Toán, Câu hỏi thường gặp). Trang này là phần Google đọc được.

Trang trung tâm, menu "Thêm ▾", chân trang, sitemap và ô tìm kiếm tự cập nhật.

## Quy tắc

- Chạy hết trên trình duyệt; không đăng nhập; không gửi dữ liệu đi. Lưu trên máy bằng `ctx.store` (khoá `lm-tl-<id>:…`). Mỗi trang có nút xoá dữ liệu đã lưu.
- Không dùng `eval()` hay `new Function` cho biểu thức toán. Không nhúng dịch vụ trả phí hoặc cần API key (Desmos, GeoGebra API) khi chủ dự án chưa đồng ý. Đồ thị, hình học: JSXGraph (MIT/LGPL).
- Thư viện chỉ tải trên trang cần nó. CSS chung ở `assets/tools/tools.css` (chỉ tải trên trang tiện ích). Không viết bộ chọn kiểu `.x span` cho vùng có công thức KaTeX.
- Chữ giao diện: chữ dùng chung ở `tools/ui.js` (tl…), chữ riêng của tiện ích ở bảng `S` hai thứ tiếng đầu file tiện ích. Không viết chữ thẳng trong HTML.
- Ngẫu nhiên: luôn dùng `LMT.randInt`, `LMT.shuffle`, `LMT.sampleIndexes` (crypto, không lệch).
- Không dùng màu làm cách duy nhất để báo đúng/sai; phải có chữ đi kèm. Tôn trọng "giảm chuyển động" (`LMT.reduced()`).
- Thêm dữ liệu lưu mới (kể cả chỉ trên máy) thì cập nhật hai trang Bảo mật.
- Tiện ích cần script dùng chung (ví dụ `assets/graph.js`) thì ghi vào `deps` trong `data/tools.json`; build kiểm tra file có thật. Trang tiện ích tự nạp katex.min.css khi phần hướng dẫn có công thức.

## Thư viện ngoài (tự lưu trên lemonmath.com, không tải từ CDN)

Khai báo đúng phiên bản trong `package.json`; `copyAssets` trong build.js chép từ `node_modules` vào `dist/assets/vendor/` (cả file giấy phép).

| Thư viện | Phiên bản | Giấy phép | Dùng ở |
| --- | --- | --- | --- |
| JSXGraph | 1.14.3 | MIT / LGPL | Đồ thị tương tác trong bài, Vẽ đồ thị hàm số |
| MathLive | 0.111.4 | MIT | Soạn công thức toán, bàn phím toán của ô "Tự kiểm tra" |
| MathJax | 4.1.3 (+ font newcm) | Apache-2.0 | Soạn công thức toán: vẽ ảnh SVG/PNG |

MathJax nạp từng phần (`startup.js` + `input/tex` + `output/svg`), không dùng bản gộp `tex-svg.js`: bản gộp luôn tải bộ đọc thành tiếng (speech worker) và treo khi file đó không có.

Giấy kẻ ô viết PDF bằng tay (assets/tools/graph-paper-generator.js, hàm pdf): nét kẻ vector, số dùng font Helvetica/Symbol có sẵn trong mọi trình đọc PDF; chữ font đó không có (tiếng Việt) được chèn thành ảnh JPEG nhỏ vẽ từ canvas. Máy tính phân số vẽ công thức bằng KaTeX (`deps`: assets/katex/katex.min.js, file được chép lúc build).

Bộ đọc biểu thức dùng chung: `assets/tools/expr.js` (LMX), không eval. `parse`, `compile`, `sample` (đồ thị, ngắt ở tiệm cận), `roots`, `equivalent` (so hai biểu thức ở 24 điểm ngẫu nhiên), `size` (đo độ gọn), `fromLatex`, `fmt` (dấu phẩy thập phân, dấu trừ U+2212 ở bản Việt). tools/figures.js cũng dùng nó để vẽ hình tĩnh.

## Khối trong bài học

**Đồ thị tương tác.** Mọi khối `:::graph` chỉ có hàm số (không tô miền, không trục số) tự có nút "🔍 Mở hình tương tác": bấm mới tải JSXGraph, hình in và hình tĩnh giữ nguyên. Thêm thanh trượt bằng dòng `slider: tên = giá trị đầu ; nhỏ..lớn ; bước`, rồi dùng tên đó trong `plot:` và `point:`:

```
slider: a = 1 ; -3..3 ; 0.25
plot: a*x^2 + b*x + c
point: (-b/(2a), c - b^2/(4a)) "I" below
```

Chữ cái chưa khai báo slider thì build dừng và nhắc. Đã dùng ở g10/quadratic-function, g9/function-y-equals-ax2.

**Tự kiểm tra (`:::answer`).** Học sinh gõ đáp án (hoặc dùng bàn phím toán), trang so giá trị với đáp án ở nhiều điểm, nên mọi cách viết tương đương đều đúng:

```
:::answer Rút gọn $\dfrac{x^2 - 9}{3x + 9}$.
::key (x - 3)/3
::simplest
::solution
Lời giải chi tiết…
:::
```

`::key` bắt buộc (build kiểm tra đọc được), `::tol 0.01` cho đáp số thập phân, `::simplest` báo "đúng giá trị nhưng còn rút gọn được" khi bài gõ dài hơn đáp án rõ rệt, `::solution` tuỳ chọn. Bản in hiện đáp án ở phần Đáp án cuối bài; phiếu tự học không lấy khối này. Đã dùng ở g8/intro-algebraic-fractions (3 khối).

## Kiểm thử (phải chạy thật trước khi báo xong)

- `node --test tools/test/tools-core.test.js tools/test/expr.test.js tools/test/graph-paper.test.js tools/test/fraction.test.js` (hoặc `node --test tools/test/*.test.js`): thuật toán (ngẫu nhiên công bằng, chia nhóm, đọc danh sách lớp, CSV, đồng hồ; bộ đọc biểu thức, tiệm cận, nghiệm, so tương đương, LaTeX; dựng giấy kẻ, tệp PDF; phân số, ƯCLN, BCNN, số thập phân tuần hoàn). 55 phép thử.
- `npm run build`, rồi `python3 -m http.server 8123 --directory dist` và `python3 tools/test/tools-e2e.py http://localhost:8123 --shots <thư mục>` (tiện ích lớp học) và `python3 tools/test/math-e2e.py http://localhost:8123 --shots <thư mục>` (đồ thị trong bài, Vẽ đồ thị, Soạn công thức, Tự kiểm tra, không tải gì từ trang khác): mở trang thật bằng Chrome, bấm thử từng chức năng, đo tràn ngang trên điện thoại, chụp màn hình sáng/tối. Cần Python Playwright và Chrome (không chạy trên GitHub Actions).
- `node tools/check.js --all` để chắc không ảnh hưởng bài học.

## Tiến độ

| Giai đoạn | Việc | Trạng thái |
| --- | --- | --- |
| 1A Nền tảng | Sổ đăng kí, trang trung tâm (tìm kiếm, lọc, yêu thích, dùng gần đây), trang tiện ích, core.js, tools.css, song ngữ, lưu trên máy, kiểm thử | Xong, đăng 01/12/2026 |
| 1B Nhanh | Đồng hồ bấm giờ, Gọi tên ngẫu nhiên, Chia nhóm ngẫu nhiên | Xong, đăng 01/12/2026 |
| 1B Nhanh | Soạn công thức toán (MathLive + MathJax: LaTeX, MathML cho Word, ảnh SVG/PNG) | Xong, đăng 01/12/2026 |
| 1B Nhanh | Giấy kẻ ô, hệ trục (7 loại giấy, A4/A5/Letter, in, PDF viết tay nét vector, SVG, PNG) | Xong, đăng 01/12/2026 |
| 1B Nhanh | Máy tính phân số (tính, rút gọn, quy đồng, so sánh, hỗn số, thập phân; lời giải từng bước, BigInt) | Xong, đăng 01/12/2026 |
| 1C Bộ máy bài tập | Exercise Generator dùng chung; Worksheet Generator; Math Practice (Answer Validator đã có: `LMX.equivalent`) | Chưa làm |
| 1D Nâng cao | Vẽ đồ thị hàm số (JSXGraph, thanh trượt, nghiệm và giao điểm, bảng giá trị, lưu ảnh) | Xong, đăng 01/12/2026 |
| 1D Nâng cao | Mô phỏng xác suất (5 thí nghiệm, tới 10 000 lần/lượt, tối đa 100 000; bảng tần số, biểu đồ cột và đường hội tụ thang log, CSV, câu hỏi khám phá) | Xong 01/12/2026 trên nhánh `tien-ich`, chờ duyệt |
| 1D Nâng cao | Bảng biến thiên, bảng xét dấu (soạn tay; dòng dấu, dòng biến thiên, mũi tên tự vẽ, ‖ không xác định; 6 mẫu; MathJax; chép ảnh vào Word, PNG, SVG, PDF, in). Chế độ tự phân tích hàm số: chưa làm, theo yêu cầu gốc chỉ làm khi có bộ máy tính đáng tin | Xong 01/12/2026 trên nhánh `tien-ich`, chờ duyệt |
| 1D Nâng cao | Bảng viết | Chưa làm |
| Trong bài học | Đồ thị tương tác tải lười + `slider:`; khối Tự kiểm tra `:::answer` (MathLive) | Xong, đăng 01/12/2026 |
| Trong bài học | Đợt 2 (01/12/2026, nhánh `tien-ich`): `slider:` ở g8/linear-functions-graphs, g11/trig-function-graphs, g11/exp-log-functions, g12/monotonicity-extrema, g12/asymptotes; `:::answer` ở g11/differentiation-rules (3), g11/logarithms (2), g11/exp-log-equations (2), g12/definite-integrals (2) | Xong, đăng 01/12/2026 |
| Trong bài học | Thêm nữa ở các lớp khác; bảng nháp nhỏ khi làm bài | Chưa làm |

Ngày hiệu lực hai trang Bảo mật: 01/12/2026 (đã thêm Vẽ đồ thị, Soạn công thức).
