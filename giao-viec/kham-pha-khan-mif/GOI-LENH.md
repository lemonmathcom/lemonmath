# Gói lệnh: đưa 4 ý hay học từ Khan Academy và Math is Fun vào lemonmath.com

Người giao việc: thầy Bờm (chủ trang lemonmath.com). Ngày giao: 17/12/2026.
Người nhận: nhóm FPT, làm tiếp phần Claude đã bắt đầu.

## 0. Mục tiêu

Thầy Bờm đã chọn cả 4 ý sau. Mỗi ý là cách làm hay của Khan Academy hoặc Math is Fun, nhưng Lemonmath tự làm theo cách của mình:

1. **Từ điển Toán song ngữ có hình:** thuật ngữ Việt–Anh, mỗi từ có lời giải nghĩa ngắn, một ví dụ và (khi cần) một hình nhỏ. Trong bài học, học sinh chạm vào thuật ngữ là hiện thẻ giải nghĩa.
2. **Mức thành thạo từng bài:** 4 mức Đã thử, Quen, Thạo, Vững, tính từ kết quả các bài kiểm tra nhỏ học sinh đã làm.
3. **Góc khám phá lớp 1–9:** đồ chơi kéo thả (đồng hồ, thanh phân số, que tính, trục số, cân thăng bằng, diện tích, góc, Pythagore) đặt ngay trong bài học.
4. **Giấy nháp trên câu luyện:** nút 📝 để học sinh viết tay ngay trên trang khi làm bài.

## 1. Quy tắc bắt buộc

Đọc kĩ trước khi viết dòng mã đầu tiên.

1. **Không chép** chữ, câu hỏi, hình, video, logo hay mã của Khan Academy, Math is Fun hay trang nào khác. Chỉ học ý tưởng, rồi tự viết lời, tự vẽ hình, tự viết mã. Không nhắc tên hai trang đó trên giao diện.
2. **Văn phong** (lời thầy Bờm): "văn phong tự nhiên, thân thiện và tâm huyết với mong muốn tha thiết là giúp học sinh tự học tốt hơn và thoải mái hơn với môn toán". Lớp 1–5 gọi học sinh là "em"; lớp 6 trở lên viết theo giọng các bài đang có ("ta", "bạn").
3. **Giao diện** (lời thầy Bờm): "giao diện hãy hướng đến việc càng đơn giản, dễ hiểu, dễ sử dụng càng tốt". Nút to đủ để bấm bằng ngón tay (tối thiểu 40 px), chữ rõ, không thêm menu rườm rà.
4. **Không thu thập dữ liệu cá nhân.** Chỉ lưu trong trình duyệt (localStorage, sessionStorage). Không thêm dịch vụ ngoài, không thêm theo dõi.
5. **Không đưa AI vào trang.** Các tính năng phải tự chạy trong trình duyệt.
6. **Tiếng Việt và tiếng Anh luôn đi đôi.** Mỗi thay đổi nội dung ở `content/vi/...` phải có bản tương ứng ở `content/en/...` (cùng tên tệp, cùng vị trí).
7. **Hình vẽ** dùng bộ vẽ có sẵn của trang (`:::diagram`, `:::graph` trong `tools/figures.js`) hoặc SVG tự viết. Không nhúng Desmos, GeoGebra.
8. **Chạy được khi không có mạng** với các trang đã lưu ngoại tuyến: tệp JS mới tải trên mọi bài phải được thêm vào danh sách `core` của service worker trong `tools/build.js` (tìm `const core = [`).
9. **Sáng/tối và in:** mọi thứ mới phải đọc rõ ở cả giao diện sáng và tối (dùng biến CSS `--ink`, `--muted`, `--surface`, `--line`), và ẩn khi in nếu chỉ dùng trên màn hình.
10. **Không đẩy thẳng lên nhánh `main`.** Đẩy lên `main` là trang thật được cập nhật ngay. Làm trên nhánh riêng, xong thì gửi thầy Bờm duyệt (xem mục 6).
11. Đọc `CLAUDE.md` ở gốc kho mã: trong đó có cú pháp viết bài, cách dựng trang và các quy ước của dự án.

## 2. Kho mã, nhánh và cách chạy

- Kho mã: `github.com/lemonmathcom/lemonmath`.
- Nhánh làm việc: **`kham-pha-khan-mif`**, tách từ `main` ở commit `3ddf7c5`. Tiếp tục trên nhánh này.
- Cài thư viện: `npm ci` (các thư viện đã ghi trong `package.json`).
- Dựng trang: `npm run build` (chạy `node tools/build.js`, kết quả ở `dist/`).
- Kiểm thử đơn vị: `node --test tools/test/*.test.js`.
- Kiểm tra nội dung: `node tools/check.js --all`.
- Kiểm thử trình duyệt (Playwright, Python): xem `tools/test/tools-e2e.py`, `tools/test/math-e2e.py` làm mẫu.
- Xem thử trên máy: mở `dist/` bằng một máy chủ tĩnh bất kì (ví dụ `npx serve dist`).

**Lưu ý quan trọng:** phần Claude đã làm **chưa được dựng trang và chưa chạy kiểm thử trình duyệt** (máy làm việc chưa cài thư viện). Việc đầu tiên của nhóm là chạy `npm ci`, `npm run build`, toàn bộ kiểm thử, rồi sửa mọi lỗi phát sinh.

## 3. Những gì đã làm trên nhánh

### 3.1. Giấy nháp (gần xong)

- `assets/scratch.js` (mới): nút tròn 📝 ở góc phải dưới, nằm trên nút máy tính `assets/calc-btn.js` nếu trang có. Bấm vào thì phủ một tấm nháp trong suốt lên trang.
  - Công cụ: Bút, Tẩy (xoá cả nét chạm vào), Hoàn tác, Xoá hết (có hỏi lại), Kéo trang (để cuộn và chọn đáp án mà nét nháp vẫn còn), Ẩn.
  - Nét vẽ lưu theo toạ độ trang, nên đứng yên cạnh câu hỏi khi cuộn. Màu mực theo màu chữ (đúng cả giao diện tối). Bút cảm ứng có lực nhấn thì nét đậm nhạt.
  - Lưu trong `sessionStorage` theo từng trang (đóng tab là mất). Ẩn khi in. Phím Esc để ẩn.
  - Nút chỉ hiện khi trang có câu hỏi (danh sách bộ chọn `QUESTIONS` trong tệp).
- `tools/build.js`: hàm `scratchOn(o)` (cạnh `calcOn`), nạp `assets/scratch.js` trên trang bài học, trang chương, trang lớp, trang đề thi, công cụ `math-practice` và trang "Luyện Toán theo kỹ năng". Tắt toàn trang bằng `"site": { "scratch": false }` trong `data/curriculum.json`. Đã thêm vào danh sách ngoại tuyến.

Còn phải làm:
- Kiểm tra trên điện thoại thật hoặc giả lập (360 px, 390 px): vẽ được bằng ngón tay, không làm trang tự cuộn khi đang vẽ, nút không che nội dung quan trọng, thanh công cụ không tràn màn hình.
- Kiểm tra trang đề thi: nếu câu hỏi đề thi dùng lớp CSS khác thì thêm vào `QUESTIONS`.
- Viết một kiểm thử Playwright: mở một bài có câu luyện, bấm 📝, vẽ một nét, cuộn trang, kiểm tra nét vẫn còn; bấm Kéo trang rồi chọn được đáp án.

### 3.2. Mức thành thạo (gần xong)

- `assets/mastery.js` (mới). Không lưu gì thêm: mức được tính lại từ nhật kí học `lm-log` đã có (xem `window.lmJournal` trong `assets/site.js`), nên tự đi theo mã học tập sang máy khác.
- Quy tắc (đúng như đã báo thầy Bờm):
  - Lần đầu: đúng hết thì Thạo, đúng từ 3/4 thì Quen, còn lại là Đã thử.
  - Các lần sau: đúng từ 3/4 thì lên một mức (đúng hết thì lên thẳng Thạo); đúng dưới một nửa thì xuống một mức, không xuống dưới Đã thử.
  - Vững: đang ở Thạo thì làm bài kiểm tra chương đúng từ 3/4. Chương không có bài kiểm tra thì làm lại bài đó vào một ngày khác, đúng từ 3/4.
  - Thạo và Vững tụt một mức sau 45 ngày không ôn, kèm lời nhắc nhẹ nhàng.
- Hiển thị: một khung nhỏ phía trên nút "Đánh dấu đã học" trong bài (tên mức, 4 chấm, việc cần làm để lên mức); trên trang chương, mỗi bài có nhãn mức và dòng "Đã thạo x/y bài trong chương".
- `tools/build.js`: thuộc tính `data-mastery data-review` trên `.lesson-actions`, `data-review` trên `ol.path` của trang chương, nạp `assets/mastery.js`, thêm vào danh sách ngoại tuyến.
- `assets/style.css`: các lớp `.ms-*`.
- `tools/test/mastery.test.js`: 6 kiểm thử, đã chạy và qua hết.

Còn phải làm:
- Dựng trang, làm thử một bài kiểm tra nhỏ trong bài, kiểm tra khung mức cập nhật ngay sau khi bấm nộp và hiện "Bạn vừa lên mức …".
- Kiểm tra đường dẫn `data-review` khớp đúng `location.pathname` của trang kiểm tra chương (có dấu `/` cuối).
- Nếu trang thêm người học (`lm-profiles`) đổi người thì mức phải đổi theo (mức đọc từ `lm-log` nên sẽ đúng, chỉ cần thử).
- Tuỳ chọn: thêm cột "Mức" vào trang Hành trình (`assets/journey.js`), dùng `window.lmMastery.level(...)`.

### 3.3. Góc khám phá lớp 1–9 (đã có đồ chơi và 10 bài)

- `assets/play.js` (mới): 8 đồ chơi SVG, không dùng thư viện, kéo được bằng ngón tay, chuột và phím mũi tên, đọc kết quả qua vùng `aria-live`:
  - `fractions` (2 thanh phân số, so sánh), `clock` (kéo kim phút, kim giờ đi theo, có thể đặt giờ cần quay tới), `place-value` (trăm, chục, đơn vị, gộp 10 thành 1), `number-line` (kéo điểm, phóng to tới phần mười, phần trăm), `balance` (cân giải phương trình $ax+b=c$), `area` (kéo góc hình chữ nhật trên lưới), `angle` (mở góc, gọi tên góc), `pythagoras` (ba hình vuông trên ba cạnh).
- `tools/render.js`: hộp mới `:::play <loại> [tiêu đề]`. Các dòng `khoá: giá trị` ở đầu là thiết lập, phần còn lại là câu hỏi dẫn dắt. Ví dụ:

  ```
  :::play clock Đồng hồ quay kim
  time: 3:00
  ask: 7:00
  Em kéo chấm vàng ở đầu kim dài cho kim quay một vòng. Kim ngắn đi đến đâu?
  :::
  ```

- `tools/build.js`: tự nạp `assets/play.js` khi bài có `data-play=`; thêm vào danh sách ngoại tuyến.
- `assets/style.css`: các lớp `.box-play`, `.pl-*`.
- Đã đặt vào 10 bài, cả tiếng Việt và tiếng Anh: lớp 1 xem giờ đúng; lớp 2 đơn vị, chục, trăm; lớp 3 xem đồng hồ; lớp 3 diện tích; lớp 4 so sánh phân số; lớp 4 đo góc; lớp 5 khái niệm số thập phân; lớp 6 tập hợp số nguyên; lớp 8 phương trình bậc nhất; lớp 8 định lí Pythagore.

Còn phải làm:
1. Dựng trang và thử từng đồ chơi trên điện thoại (kéo mượt, không làm trang cuộn khi kéo, chữ không bị cắt, sáng/tối đều rõ). Sửa lỗi.
2. Thêm kiểm thử: một kiểm thử `node --test` cho phần đọc `:::play` trong `render.js` (loại sai phải báo lỗi; khoá, giá trị và câu hỏi tách đúng), và một kiểm thử Playwright kéo thử từng loại.
3. Ghi cú pháp `:::play` vào `CLAUDE.md` (mục cú pháp bài học) và vào `tools/check.js` nếu tệp đó kiểm tra danh sách hộp.
4. Làm trang tổng hợp **"Góc khám phá"**: `/vi/kham-pha/` và `/explore/`. Liệt kê các đồ chơi theo lớp, mỗi mục có đồ chơi chạy ngay trên trang và liên kết "Học trong bài: …" tới bài chứa nó (lấy tự động bằng cách quét các bài có `:::play`). Làm theo mẫu `handbooksHub` trong `tools/build.js` (hàm `put`, `shell`, `crumbLD`, `seoTitle`). Thêm vào menu Tài nguyên, menu ngăn kéo trên điện thoại, chân trang, sơ đồ trang và chỉ mục tìm kiếm.
5. Đặt thêm đồ chơi vào các bài phù hợp khác (mỗi bài một hộp là đủ), ví dụ: lớp 3 góc vuông (`angle`), lớp 4 khái niệm phân số (`fractions`), lớp 4 tính chất cơ bản của phân số (`fractions`), lớp 6 so sánh phân số (`fractions`), lớp 6 góc và số đo góc (`angle`), lớp 7 tập hợp số thực (`number-line`), lớp 9 phương trình quy về bậc nhất (`balance`). Câu hỏi dẫn dắt tự viết, ngắn, gợi cho học sinh tự phát hiện điều chính của bài.

### 3.4. Từ điển Toán song ngữ (mới có bản nháp dữ liệu)

- `giao-viec/kham-pha-khan-mif/tu-dien-ban-nhap.py`: 50 mục đầu (số và phép tính, phân số và số thập phân) với id, nhóm, lớp gặp lần đầu, từ Việt, từ Anh, các tên khác, lời giải nghĩa và ví dụ hai thứ tiếng, các mục liên quan. Chỗ ghi `fig='graph'` hoặc `fig='diagram'` là mục **cần hình nhưng chưa vẽ**. Hãy kiểm tra lại từng mục trước khi dùng.
- Chưa có trang, chưa có liên kết trong bài. Xem đặc tả đầy đủ ở mục 4.

## 4. Đặc tả từ điển (phần việc lớn nhất)

### 4.1. Dữ liệu `data/glossary.json`

Mảng các mục, mỗi mục:

```json
{
  "id": "midpoint",
  "cat": "geo",
  "g": 6,
  "vi": "trung điểm",
  "en": "midpoint",
  "viAlt": [],
  "enAlt": [],
  "def": { "vi": "…", "en": "…" },
  "ex": { "vi": "…", "en": "…" },
  "fig": { "type": "diagram", "body": "point A 0,0 below\n…", "alt": { "vi": "…", "en": "…" } },
  "see": ["segment", "perpendicular-bisector"]
}
```

- `id`: chữ thường tiếng Anh, nối bằng gạch ngang, dùng làm đường dẫn tiếng Anh. Đường dẫn tiếng Việt lấy từ từ Việt bỏ dấu (`slugify` trong `tools/render.js`).
- `cat`: `num` (số và phép tính), `frac` (phân số, số thập phân, tỉ số), `geo` (hình học), `meas` (đo lường), `alg` (đại số và hàm số), `data` (thống kê và xác suất).
- `g`: lớp gặp lần đầu (1–12).
- `viAlt`, `enAlt`: tên khác hoặc từ gần nghĩa cùng trỏ về mục này (ví dụ `số chia` trong mục `số bị chia`).
- `def`: một đến hai câu, dễ hiểu với học sinh lớp `g`, đúng toán học. Công thức viết bằng `$…$` như trong bài học.
- `ex`: một ví dụ cụ thể có số.
- `fig`: không bắt buộc. Dùng cú pháp `:::diagram` hoặc `:::graph` của `tools/figures.js`. Nhãn trong hình chỉ dùng chữ cái và số để dùng chung cho hai thứ tiếng; câu mô tả `alt` thì viết riêng hai thứ tiếng.
- `see`: id các mục liên quan (phải tồn tại).

Số lượng: **khoảng 150 mục** cho lớp 1–10, ít nhất 50 mục có hình. Ngoài 50 mục nháp, cần thêm:

- **Hình học (geo):** điểm, đoạn thẳng, đường thẳng, tia, trung điểm, góc, đỉnh, cạnh, góc vuông, góc nhọn, góc tù, góc bẹt, thước đo góc, hai đường thẳng song song, hai đường thẳng vuông góc, đường trung trực, tia phân giác, tam giác, tam giác vuông, tam giác cân, tam giác đều, cạnh huyền, cạnh góc vuông, đường cao, đường trung tuyến, trọng tâm, hình chữ nhật, hình vuông, hình thoi, hình bình hành, hình thang, hình thang cân, đường chéo, đường tròn, hình tròn, tâm, bán kính, đường kính, dây cung, tiếp tuyến, góc ở tâm, góc nội tiếp, tứ giác nội tiếp, hai tam giác bằng nhau, hai tam giác đồng dạng, định lí Pythagore, trục đối xứng, tâm đối xứng, hình hộp chữ nhật, hình lập phương, hình lăng trụ đứng, hình chóp, hình trụ, hình nón, hình cầu, hình khai triển, mặt, cạnh (của hình khối), đỉnh (của hình khối), vectơ.
- **Đo lường (meas):** chu vi, diện tích, thể tích, diện tích xung quanh, diện tích toàn phần, đơn vị đo, xăng-ti-mét vuông, mét vuông, mét khối, lít, vận tốc, quãng đường, thời gian, tỉ lệ bản đồ, số đo góc, độ.
- **Đại số (alg):** biến, ẩn, biểu thức đại số, đơn thức, đa thức, hệ số, hằng đẳng thức, khai triển, phân tích thành nhân tử, nhân tử chung, phương trình, nghiệm, tập nghiệm, phương trình bậc nhất một ẩn, phương trình bậc hai, biệt thức, bất phương trình, hệ phương trình, hàm số, đồ thị, mặt phẳng toạ độ, trục hoành, trục tung, hệ số góc, đồng biến, nghịch biến, parabol, tập xác định.
- **Thống kê, xác suất (data):** dữ liệu, bảng số liệu, kiểm đếm, biểu đồ cột, biểu đồ đoạn thẳng, biểu đồ hình quạt tròn, tần số, tần số tương đối, số trung bình, trung vị, mốt, phép thử ngẫu nhiên, kết quả có thể, kết quả thuận lợi, biến cố, biến cố chắc chắn, biến cố không thể, xác suất, xác suất thực nghiệm, không gian mẫu, đồng khả năng, sơ đồ cây.

Kiểm tra từ Anh theo đúng từ các bài học đang dùng: chạy một đoạn mã quét tất cả hộp `:::terms` trong `content/vi/g*/*.md` (hiện có 1 623 cặp Việt–Anh trong 326 bài) và dùng đúng cách viết ở đó (ví dụ trang dùng tiếng Anh kiểu Anh: `centre`, `trapezium`, `metre`).

### 4.2. Các trang

- Trang chủ từ điển: `/vi/tu-dien/` và `/glossary/`.
  - Ô tìm kiếm lọc ngay khi gõ, tìm được cả từ Việt (có dấu hoặc không dấu) lẫn từ Anh và tên khác.
  - Nút chọn nhóm (Số và phép tính, Phân số, Hình học, Đo lường, Đại số, Thống kê và xác suất) và dãy chữ cái A–Z (theo từ của ngôn ngữ trang).
  - Mỗi mục trên danh sách: từ, từ tương ứng ở ngôn ngữ kia, lớp, hình thu nhỏ nếu có.
  - Cuối trang: bảng tra cứu nhanh Việt ↔ Anh cho **toàn bộ 1 623 cặp** trong các hộp `:::terms`, mỗi dòng có liên kết tới bài học chứa nó. Bảng dài thì cho thu gọn theo chữ cái.
  - Tìm kiếm chạy trong trình duyệt, dữ liệu nhúng sẵn vào trang (không gọi máy chủ).
- Trang từng mục: `/vi/tu-dien/<tu-viet-khong-dau>/` và `/glossary/<id>/`. Gồm: từ (cỡ lớn), từ tương ứng ở ngôn ngữ kia (có thể bấm để nghe đọc bằng `speechSynthesis` của trình duyệt nếu có), lời giải nghĩa, ví dụ, hình, "Gặp trong bài" (danh sách bài có từ này trong hộp `:::terms`, xếp theo lớp), "Từ liên quan". Có liên kết sang trang cùng mục ở ngôn ngữ kia (`altDir`), breadcrumb, dữ liệu cấu trúc `DefinedTerm` của schema.org.
- Làm theo mẫu `handbooksHub`, `handbookPage` trong `tools/build.js`. Viết phần dựng từ điển thành một tệp riêng `tools/glossary.js` cho gọn, `build.js` chỉ gọi.
- Thêm "Từ điển Toán" / "Maths glossary" vào: nhóm Tài nguyên của menu trên, menu ngăn kéo trên điện thoại, một cột chân trang, sơ đồ trang (`sitemap.xml`) và chỉ mục tìm kiếm (`searchIndex`).

### 4.3. Liên kết trong bài học

- Trong hộp `:::terms` của mỗi bài: từ nào có trong từ điển thì thành liên kết tới mục từ điển.
- Trong lời bài học: chỉ liên kết **lần xuất hiện đầu tiên** của những thuật ngữ vừa có trong từ điển **vừa có trong hộp `:::terms` của chính bài đó**.
  - Bỏ qua tiêu đề, công thức (KaTeX), liên kết sẵn có, mã, nút, tiêu đề hộp, phần đáp án và lời giải.
  - Chỉ liên kết từ gồm từ hai âm tiết trở lên (tiếng Việt) để tránh nhầm. Không liên kết các từ một âm tiết dễ nhầm như "tích", "hiệu", "tổng", "cạnh", "đỉnh", "góc"; tiếng Anh tránh "mean", "set", "range", "product", "base", "power" khi đứng một mình.
  - Làm ở bước dựng trang (Node), trên HTML đã render, bằng một bộ tách thẻ HTML đơn giản. Không sửa tệp Markdown.
- Bấm vào liên kết thì hiện một thẻ nhỏ ngay cạnh chữ: từ, từ ở ngôn ngữ kia, lời giải nghĩa, hình nhỏ, nút "Xem thêm" tới trang mục. Nội dung thẻ nhúng sẵn trong trang bằng `<template>` (chạy được khi không có mạng). Bấm ra ngoài hoặc Esc để đóng. Có `aria-expanded`, đưa tiêu điểm hợp lí.
- Liên kết trong bài trông nhẹ nhàng (gạch chân chấm), không làm bài rối mắt.

### 4.4. Kiểm thử cho từ điển

- `tools/test/glossary.test.js`: mỗi mục đủ trường bắt buộc ở cả hai thứ tiếng; `id` không trùng; `see` trỏ tới mục có thật; đường dẫn tiếng Việt không trùng; mọi `fig` vẽ được bằng `tools/figures.js` mà không lỗi; bộ liên kết trong bài không chèn liên kết vào công thức, tiêu đề, liên kết sẵn có.
- Kiểm thử Playwright: gõ tìm "phân số" và "fraction" ra đúng mục; bấm một thuật ngữ trong bài hiện thẻ và đóng được.

## 5. Kiểm tra trước khi gửi duyệt

1. `npm ci`, `npm run build` chạy không lỗi, không cảnh báo mới.
2. `node --test tools/test/*.test.js` và `node tools/check.js --all` đều qua.
3. Xem trên điện thoại ở bề rộng 360 px và 390 px, cả sáng lẫn tối, và bản in, các trang:
   - 3 bài có đồ chơi (lớp 1 xem giờ, lớp 4 so sánh phân số, lớp 8 Pythagore), cả tiếng Việt và tiếng Anh.
   - 1 bài lớp 10 có câu luyện (giấy nháp, mức thành thạo).
   - 1 trang chương (nhãn mức từng bài).
   - Trang chủ từ điển, 3 trang mục từ điển, trang Góc khám phá.
4. Kiểm tra chạy ngoại tuyến: lưu một chương để học không mạng, tắt mạng, mở lại bài, đồ chơi và giấy nháp vẫn chạy.
5. Chụp ảnh màn hình điện thoại các trang trên để gửi kèm khi xin duyệt.

## 6. Đưa lên trang

1. Lấy `main` mới nhất và đưa nhánh lên trên đó (`git fetch origin && git rebase origin/main`), chạy lại mục 5.
2. Mở một pull request từ `kham-pha-khan-mif` vào `main`, mô tả theo dạng "Trước: … / Sau: …", kèm ảnh chụp.
3. **Gửi thầy Bờm duyệt. Chỉ gộp vào `main` khi thầy đồng ý.** Gộp vào `main` là trang thật cập nhật ngay.
4. Sau khi gộp: chờ quy trình "deploy" trên GitHub Actions chạy xong, rồi mở trang thật kiểm tra lại các trang ở mục 5.3.
5. Ghi tiến độ vào `giao-viec/cai-tien/TIEN-DO.md`.

## 7. Báo lại cho thầy Bờm

Một tin ngắn: đã xong những gì, đường dẫn pull request, ảnh chụp, những gì chưa làm được và vì sao, và câu hỏi cần thầy quyết (nếu có).
