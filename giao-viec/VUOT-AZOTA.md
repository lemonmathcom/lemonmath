# Gói bàn giao: ba tính năng Lớp học "vượt Azota"

Soạn ngày 17/12/2026. Chủ dự án (Bờm) chọn ba tính năng ngày 17/12/2026:
1. **Đề riêng của thầy cô**: dán đề từ Word hoặc gõ trực tiếp, Lemonmath tự nhận câu hỏi, đáp án, lời giải; xem trước; lưu riêng; giao cho lớp.
2. **Nộp ảnh bài tự luận**: câu tự luận học sinh viết ra giấy, chụp ảnh nộp trên điện thoại; thầy cô chấm trên ảnh bằng bút đỏ/xanh, ghi điểm và nhận xét.
3. **Bài chữa riêng từng em**: sau một bài, mỗi em nhận vài câu tương tự đúng những câu mình sai (cùng bài học, cùng mức độ, khác số liệu); em đúng hết nhận vài câu khó hơn. Cả lớp dùng chung một mã bài, mỗi em chỉ thấy bộ câu của mình.

KHÔNG làm: chấm phiếu trắc nghiệm bằng camera. KHÔNG đưa AI vào website.

**Trạng thái 18/12/2026 (tối):** Claude làm xong D1–D7 trên nhánh `vuot-azota` (commit f85c1ec): giao diện đã nối, điều khoản và bảo mật bản 19/12/2026, kiểm thử máy chủ và trang đạt, chạy thử trên Chrome bằng workflow "Chạy thử Lớp học trên trình duyệt". Chờ Bờm đồng ý rồi mới gộp vào main. Không cần giao FPT phần này nữa.

Nhánh làm việc: `vuot-azota` trên https://github.com/lemonmathcom/lemonmath (tách từ main 3ddf7c5). Mọi việc tiếp theo làm trên nhánh này.

---

## A. LỆNH DÁN CHO TRỢ LÝ LẬP TRÌNH TIẾP NHẬN

> Bạn tiếp tục một việc lập trình dở dang trên kho https://github.com/lemonmathcom/lemonmath, nhánh `vuot-azota`. Đọc kĩ CLAUDE.md, giao-viec/LOP-HOC.md và file này (giao-viec/VUOT-AZOTA.md) trước khi sửa gì.
>
> Mục tiêu: hoàn thành ba tính năng Lớp học: Đề riêng của thầy cô, Nộp ảnh bài tự luận, Bài chữa riêng từng em. Phần máy chủ đã xong và có kiểm thử. Phần giao diện đã có hai file lõi (assets/ink.js, assets/classroom-own.js) nhưng CHƯA nối vào trang. Bạn làm các việc ở mục D theo đúng thứ tự, mỗi việc xong thì chạy kiểm thử ở mục E.
>
> Luật bắt buộc:
> 1. Chỉ làm trên nhánh `vuot-azota`. KHÔNG đẩy lên main, KHÔNG gộp vào main. Khi xong, báo chủ dự án kèm ảnh chụp màn hình điện thoại (rộng 390 px) và máy tính (1280 px); chủ dự án đồng ý thì mới gộp.
> 2. Giao diện càng đơn giản, dễ hiểu, dễ dùng càng tốt. Lời văn tự nhiên, thân thiện, tâm huyết, giúp học sinh tự học tốt hơn và thoải mái hơn với môn toán. Thầy cô gọi là "thầy cô"; học sinh lớp 6 trở lên gọi là "bạn" (giống assets/hw.js).
> 3. Mọi chữ hiện ra phải có đủ hai bản tiếng Việt và tiếng Anh, cùng ý.
> 4. Thêm bảng hay cột chỉ bằng file migration mới trong api/migrations/, không sửa file cũ. Không xóa, không thay secret PEPPER. Không đụng bản ghi DNS email.
> 5. Ảnh bài làm của học sinh chỉ nằm trong kho R2 RIÊNG TƯ `lemonmath-bai-lam` (binding ESSAY_PHOTOS), không bao giờ ở kho công khai lemonmath-assets, không có địa chỉ công khai.
> 6. Tính năng thu dữ liệu mới nên PHẢI cập nhật hai trang quyền riêng tư, điều khoản giáo viên và ngày hiệu lực TRƯỚC khi đăng (mục D6).
> 7. Không chép nội dung, tên, giao diện của Azota hay sản phẩm khác.
> 8. Chạy đủ kiểm thử ở mục E; tất cả phải đạt trước khi báo xong.

---

## B. ĐÃ LÀM XONG (nhánh vuot-azota)

### B1. Máy chủ (commit f53b81b) — đã có 36 phép thử mới, 88 phép thử cũ vẫn đạt

- `api/migrations/0024_own_work.sql`: cột `assignments.per` (bộ câu riêng từng em, JSON), cột `attempts.essay` (điểm + nhận xét tự luận, JSON theo chỉ số câu gốc), bảng `photos` (id, assignment_id, attempt_id, item = chỉ số câu gốc, size, ink = nét bút JSON, created_at), bảng `papers` (id, teacher_id, title, lang, items, n, created_at, updated_at).
- `api/wrangler.toml`: khối `# BEGIN essay-photos` … `# END essay-photos` gắn R2 `ESSAY_PHOTOS` → kho `lemonmath-bai-lam`.
- `.github/workflows/api.yml`: bước tạo kho riêng tư `lemonmath-bai-lam` (vùng apac) một lần, thêm quy tắc tự xóa ảnh sau 100 ngày (lưới an toàn). Nếu tạo kho thất bại thì xóa khối essay-photos khỏi wrangler.toml và vẫn đăng máy chủ (ảnh tắt, `photos_on: false`).
- `api/src/index.js`:
  - Loại câu mới `es` (tự luận): `{ y: 'es', q, e (hướng dẫn chấm), p (điểm, bước 0,25, từ 0,25 đến 10), lt?, v? }`, không có `k`.
  - Chấm: câu `es` đã chấm → cộng điểm; có ảnh mà chưa chấm → "chờ chấm", không tính vào tổng (`wait`); không nộp ảnh → 0 điểm.
  - `per`: `{ "<mã học sinh 12 kí tự>": [chỉ số câu], "*": [cho em không có tên trong bảng] }`; bắt buộc có `"*"`, mỗi bộ 1–40 câu, tổng câu của bài ≤ 80.
  - Không trộn câu thì giữ nguyên thứ tự gốc (đề nhiều phần phải tự xếp theo phần mc, tf, sa, es khi lưu).
- Đường API mới:

| Đường | Ai | Gửi | Trả |
|---|---|---|---|
| `POST /v1/assignments` (đã có) | giáo viên | thêm `per` (tùy chọn), items có thể có `es` | như cũ, `assignment.own = true` khi có per |
| `GET /v1/assignments/:code` (đã có) | giáo viên | | thêm `per`, `photos_on`; mỗi attempt có `ord` (khi có per: các chỉ số câu gốc của em), `essay` `{chỉ số: {p, c}}`, `photos` `[{id, i (chỉ số gốc), ink}]`, `wait` |
| `GET /v1/assignments/:code/photo/:id` | giáo viên (Bearer) | | ảnh JPEG |
| `PUT /v1/assignments/:code/essay` | giáo viên | `{ student_id, i (chỉ số gốc), p (số hoặc null để bỏ điểm), c (≤500 kí tự), ink: { photoId: [nét] } }` | `{ essay, score, max, wait }` |
| `GET /v1/hw/:code` (đã có) | học sinh | | thêm `n` (số câu của bộ chung), `own`, `photos_on`, `parts.es` khi có |
| `POST /v1/hw/:code/start` (đã có) | học sinh | | items chỉ gồm bộ câu của em; câu es có `p`; thêm `photos: [{id, i (số thứ tự hiển thị)}]` |
| `POST /v1/hw/:code/photo` | học sinh | `{ token, i (số thứ tự hiển thị, từ 0), data (JPEG base64, ≤ 900 kB) }` | `{ photo: { id, i } }`; lỗi `not_written`, `bad_photo`, `too_many_photos` (4 ảnh/câu, 12 ảnh/bài), `submitted`, `closed`, `photos_off` (503) |
| `POST /v1/hw/:code/photo/:id/delete` | học sinh | `{ token }` | `{ ok }` (chỉ trước khi nộp) |
| `POST /v1/hw/:code/photo/:id` | học sinh | `{ token }` | ảnh JPEG (để em xem lại ảnh của mình) |
| `POST /v1/hw/:code/result`, `/submit` (đã có) | học sinh | | `result.review[]` với câu es: `{ y:'es', q, p, photos:[{id, ink}], pts (null nếu chưa chấm), max, c (nhận xét), e (chỉ khi đã mở đáp án) }`; khi chưa mở đáp án mà có câu es: thêm `result.written[]` (các câu es kèm `n` = số thứ tự) để em thấy điểm tự luận sớm; `stats.es = { n, wait }` |
| `GET /v1/papers` | giáo viên | | `{ papers: [{id, title, lang, n, created_at, updated_at}] }` |
| `GET /v1/papers/:id` | giáo viên | | `{ paper: {id, title, lang, n, items, …} }` |
| `POST /v1/papers`, `PUT /v1/papers/:id` | giáo viên | `{ title, lang, items }` (cùng luật cleanItems, tối đa 80 câu) | `{ paper }`; tối đa 300 đề/tài khoản (`too_many_papers`) |
| `DELETE /v1/papers/:id` | giáo viên | | `{ ok }` |

- Nét bút: mảng ≤ 200 nét, mỗi nét `{ c: 'r' | 'g', p: [x0, y0, x1, y1, …] }` (≤ 800 số), x và y từ 0 đến 1000 theo bề rộng/bề cao ảnh.
- Xóa: ảnh bị xóa cùng bài làm (xóa bài, làm lại cho em, xóa lớp, xóa tài khoản, dọn dẹp định kỳ sau 30 ngày bài đóng). Xuất dữ liệu (`exportMe`) có thêm essay, papers và danh sách ảnh (chỉ thông tin, không kèm ảnh).
- Kiểm thử: `api/test/own-work.test.mjs` (36 phép thử).

### B2. Giao diện — viết xong lõi, CHƯA nối vào trang (commit sau f53b81b)

- `assets/ink.js` → `window.lmInk`:
  - `shrink(file)` → Promise `{ data (base64 không tiền tố), url (dataURL), w, h }`: thu ảnh về cạnh dài 1600 px, JPEG ≤ 850 kB.
  - `view(src, strokes, alt)` → phần tử `figure.ink-box` (ảnh + lớp SVG nét bút), để xem.
  - `editor({ src, strokes, labels: {red, green, off, undo, clear}, alt, change(strokes) })` → `{ el, strokes() }`: bút đỏ, bút xanh, cuộn trang (bút tắt mặc định để còn cuộn trên điện thoại), hoàn tác, xóa nét.
- `assets/classroom-own.js` → `window.lmOwn(kit)` trả `{ route(h), O, source(paperId), waitingOf(r), maxOf, parsePaper, paperText }`:
  - `route(h)` xử lý ba đường: `#/de-cua-toi` (danh sách đề), `#/de-cua-toi/moi` và `#/de-cua-toi/<id>` (soạn/sửa đề: ô dán, hướng dẫn, đề mẫu, xem trước có KaTeX, báo lỗi từng câu, lưu, giao cho lớp → `#/lop/<lớp>/giao/de/<id>`), `#/bai/<mã>/chua` (bài chữa riêng từng em), `#/bai/<mã>/cham` (chấm tự luận).
  - `source(paperId)` → khối chọn "Lấy câu hỏi từ: Ngân hàng câu hỏi Lemonmath | Đề của tôi" cho form giao bài: `{ html, bind(changed), mine(), paper(), title(), minutes(minutesOf) }`. Nó cần form có phần tử `#nw-bankbox` bao quanh phần chọn ngân hàng.
  - `kit` mà classroom.js phải truyền vào: `{ vi, $, $$, esc, el, api, app, top, T, safe, drawMath, fmt, fmtDT, at, msgBox, busy, errText, go, shuffle, BANK, API, token(), pts, has, MAXP, lvOf }` (đều là hàm/biến sẵn có trong classroom.js; `token()` trả `me && me.token`).
  - Cách đọc đề dán: mỗi câu bắt đầu "Câu N." / "Question N." (có thể "(1 điểm)"); A.–D. → trắc nghiệm; a)–d) → đúng sai; "Đáp án:" / "Answer:"; "Lời giải:" / "Hướng dẫn chấm:" / "Solution:"; không có phương án và có đáp án → trả lời ngắn; không có đáp án → tự luận (mặc định 1 điểm). Công thức giữa `$…$` hoặc `$$…$$` thành `<span class="tex">`. Câu được xếp lại theo phần mc, tf, sa, es.
  - Bài chữa: tìm câu gốc trong ngân hàng bằng nội dung `q`; câu thay thế cùng bài học `l`, cùng loại `y`, ưu tiên cùng mức `v`, không trùng câu đã làm; không tìm được thì làm lại đúng câu đã sai; em đúng hết nhận câu VD/VDC của các bài học có trong đề; em chưa nộp nhận bộ `"*"` gồm các câu cả lớp sai nhiều nhất. Tổng ≤ 80 câu (khi gần đầy thì ưu tiên dùng chung câu đã có). Câu tự luận không đưa vào bài chữa. Bài đã là bài chữa (own) thì không chữa tiếp.

---

## C. MÁY THỬ TẠI CHỖ

```
npm ci && (cd api && npm ci)
cat > api/.dev.vars <<'EOF'
PEPPER="local-dev-pepper-0123456789abcdef"
ALLOW_LOCALHOST="1"
RESEND_API_KEY="re_local_test_key"
MAIL_DEBUG="1"
EOF
cd api && npx wrangler d1 migrations apply lemonmath --local && npx wrangler dev --local --port 8787
```
(api/.dev.vars không được đưa lên kho.) Nếu wrangler tự tải lại sau khi sửa code mà `GET /v1/hw/<mã>` trả `photos_on: false`, tắt `wrangler dev` rồi chạy lại.

---

## D. VIỆC CÒN LẠI (làm theo thứ tự)

### D1. Nạp file và nối vào classroom.js
1. `tools/build.js`:
   - `classroomPage`: scripts thành `['assets/katex/katex.min.js', 'assets/paper.js', 'assets/student-report.js', 'assets/ink.js', 'assets/classroom-own.js', 'assets/classroom.js']` (classroom-own.js phải đứng TRƯỚC classroom.js).
   - `homeworkPage`: thêm `'assets/ink.js'` trước `'assets/hw.js'`.
   - Danh sách `core` (bộ nhớ ngoại tuyến, quanh dòng 2389): không bắt buộc thêm; nếu thêm thì chỉ trong khối `if (API_URL)`.
2. `assets/classroom.js`:
   - Sau khi khai báo các hàm trợ giúp (sau `pts`, `lvOf`), tạo `var own = window.lmOwn && !directReport ? window.lmOwn({ …kit ở mục B2… }) : null;` (chú ý `T`, `pts`, `lvOf` khai báo sau dòng 255; đặt dòng này ở cuối file trước lệnh render đầu tiên, hoặc dùng hàm `getOwn()` lười).
   - Trong `render()`, ngay sau kiểm tra `consent_ok`: `if (own && own.route(h)) { window.scrollTo(0, 0); return; }`. Thêm đường `lop/<id>/giao/de/<paperId>` → `newHwView(h[1], h[4])`.
   - Trang chủ giáo viên (homeView): thêm liên kết "Đề của tôi" (`own.O.papersLink`) tới `#/de-cua-toi`, cạnh các nút sẵn có, nhỏ gọn.
3. `newHwView(classId, paperId)`:
   - Ở bước 2, chèn `own.source(paperId).html` lên đầu; bọc phần chọn ngân hàng, cây bài học và ô số câu trong `<div id="nw-bankbox">…</div>`; gọi `src.bind(est)` sau khi vẽ.
   - `est()`: nếu `src.mine()` thì ước lượng phút bằng `src.minutes(minutesOf)` và không đọc ngân hàng.
   - Nút giao: nếu `src.mine()`: chưa chọn đề → `problem($('#nw-paper'), own.O.needPaper)`; có đề → dùng `src.paper().items` (giữ nguyên thứ tự), `bank: ''`. Nếu tiêu đề đang là mặc định thì đổi thành tên đề.
   - Đề có câu `es` mà lớp tiểu học (mode free): vẫn cho giao.
4. `hwView` (bảng kết quả):
   - Hàm điểm phải hiểu câu `es`: điểm = `x.essay[i].p` nếu đã chấm; ô bảng hiện điểm (vd "0,75") với lớp ok/half/no theo tỉ lệ; có ảnh mà chưa chấm → ô "…" lớp `wait` (tooltip "Chờ chấm"); không ảnh → "·".
   - Bài có `per`: ô của câu không thuộc `x.ord` của em → `<td class="na"></td>` (ô xám, trống). Tỉ lệ đúng từng câu chỉ tính trên các em có câu đó.
   - "3 câu nên chữa" (fixHtml) bỏ qua câu `es`.
   - Thêm hai nút vào hàng nút `cr-bar2`: "Bài chữa riêng từng em" → `#/bai/<mã>/chua` (chỉ khi đã có bài nộp, bài không phải mode free, không phải bài own, có ít nhất một câu không phải es); "Chấm tự luận (k bài chờ)" → `#/bai/<mã>/cham` (chỉ khi đề có câu es; k = `own.waitingOf(r)`).
   - Cột trạng thái: em có `x.wait > 0` thì thêm chữ nhỏ "chờ chấm tự luận".
   - Bản xuất CSV: câu es ghi điểm đã chấm.
   - `paperDocs` (bản in A4): câu es in như đề tự luận "(x điểm)" và để dòng trống để viết; trong đáp án ghi hướng dẫn chấm.
5. CSS (assets/style.css), gọn và hợp tông màu hiện có (dùng biến `--line`, `--surface`, `--ink`, `--lemon`):
   - `.ink-box { position: relative; margin: 0; } .ink-box img { display: block; width: 100%; height: auto; border-radius: 10px; } .ink-layer { position: absolute; inset: 0; width: 100%; height: 100%; fill: none; stroke-width: 3px; vector-effect: non-scaling-stroke; stroke-linecap: round; stroke-linejoin: round; pointer-events: none; } .ink-box.pen-on .ink-layer { pointer-events: auto; touch-action: none; cursor: crosshair; }` (lưu ý: `vector-effect` đặt trên `path`: `.ink-layer path { vector-effect: non-scaling-stroke; }`).
   - `.ink-tools` hàng nút nhỏ có thể xuống dòng; nút đang bật (`aria-pressed="true"`) nổi bật; nút đỏ chữ đỏ, nút xanh chữ xanh.
   - `.cr-board td.na { background: var(--line); opacity: .45 }`, `.cr-board td.wait`.
   - `.own-list`, `.own-sets`, `.own-preview`, `.own-problems` (khung viền cam nhạt), `.own-card`, `.own-photos` (ảnh xếp dọc, mỗi ảnh tối đa 720 px), `.own-mark`, `.own-src`, `.own-pts`, `.own-part`, `.own-qprev` (rút gọn 2 dòng).
   - Kiểm tra ở cả giao diện sáng và tối (`:root[data-theme="dark"]`).

### D2. Trang học sinh (assets/hw.js)
1. `T.parts` thêm phần thứ tư: VI "Phần IV. Tự luận: viết ra giấy rồi nộp ảnh", EN "Part IV. Written: work on paper, then hand in photos". `partHead` dùng `['mc', 'tf', 'sa', 'es']`.
2. `T.nq(n, p)`: thêm "x câu tự luận (nộp ảnh)" / "x written (photos)". Khi `info.own`: thêm một dòng ở đầu trang "Bài này thầy cô chọn riêng cho bạn, dựa trên những câu bạn còn sai lần trước." (EN tương ứng).
3. `qHtml` cho `es`: đề + "(x điểm)" + vùng ảnh: các ảnh đã nộp (ảnh thu nhỏ, nút ✕ xóa), nút lớn "📷 Chụp hoặc chọn ảnh bài làm" (`<input type="file" accept="image/*">` ẩn sau nhãn; KHÔNG đặt `capture` để em chọn được cả ảnh có sẵn), lời nhắc ngắn "Viết rõ ràng, chụp thẳng, đủ sáng, mỗi trang một ảnh. Tối đa 4 ảnh." Khi `info.photos_on === false`: không có nút, chỉ ghi "Phần này bạn làm ra giấy và nộp cho thầy cô."
4. Tải ảnh: `lmInk.shrink(file)` → `POST /v1/hw/:code/photo { token, i, data }` → thêm vào `st.photos[i]` (chỉ lưu `{id}` vào localStorage; giữ dataURL trong bộ nhớ để hiện ảnh). Hiện trạng thái "Đang gửi ảnh…", lỗi rõ ràng bằng lời thân thiện cho từng mã lỗi (`too_many_photos`, `bad_photo`, `photos_off`, mất mạng → "Chưa gửi được ảnh, bạn thử lại khi có mạng nhé"). Ảnh cũ khi mở lại trang: lấy từ `r.photos` của `/start`, tải bằng `POST /v1/hw/:code/photo/:id { token }` (blob → objectURL).
5. `count()`: câu es tính là đã làm khi có ít nhất một ảnh. Xác nhận nộp bài vẫn hỏi nếu còn câu chưa làm.
6. `result()`:
   - Câu es trong `review` (hoặc `written` khi chưa mở đáp án): hiện ảnh của em kèm nét bút của thầy cô (`lmInk.view`), điểm "0,75/1 điểm" hoặc "Thầy cô đang chấm", nhận xét của thầy cô; hướng dẫn chấm `e` chỉ khi có.
   - Nếu `stats.es.wait > 0`: khi mở trang kết quả, tự gọi `/result` một lần để lấy điểm mới; có nút "Xem điểm tự luận mới nhất".
   - `practice()` (luyện lại): bỏ câu es.
7. Kiểm tra `lmFeedback.show(...)` không vỡ khi có câu es (điểm chờ chấm không tính).

### D3. Bài chữa riêng từng em
Đã có lõi (`#/bai/<mã>/chua`). Việc còn: thử thật với ngân hàng lớp 10 và lớp 7, sửa lỗi nếu có; kiểm tra trang hiện đúng trên 390 px (danh sách em gập/mở được); kiểm tra trang học sinh với bài có `per` (mỗi em đúng bộ câu của mình, em không có trong danh sách nhận bộ `*`).

### D4. Đề riêng của thầy cô
Đã có lõi (`#/de-cua-toi…`). Việc còn: thử dán ít nhất 3 kiểu đề thật (mỗi phương án một dòng; bốn phương án trên một dòng; đề có công thức `$…$`), đề song ngữ tiếng Anh; sửa bộ đọc nếu nhận sai; bấm "Giao đề này cho lớp" phải mở form giao bài đã chọn sẵn đề.

### D5. Chấm tự luận
Đã có lõi (`#/bai/<mã>/cham`). Việc còn: thử trên điện thoại (vẽ bằng ngón tay khi bật bút, cuộn được khi tắt bút), máy tính (chuột), máy tính bảng; lưu điểm xong tự cuộn sang em kế tiếp; học sinh thấy điểm, nhận xét và nét bút ngay.

### D6. Quyền riêng tư và điều khoản (BẮT BUỘC trước khi đăng)
Sửa cả hai bản Việt/Anh:
- Trang Chính sách bảo mật (content/vi/privacy.md và content/en/privacy.md; trang /vi/bao-mat/ và bản EN): mục "lưu gì" thêm: ảnh bài làm tự luận học sinh tự chụp và gửi (kèm nét chấm, điểm, nhận xét của thầy cô); đề riêng của thầy cô; bộ câu riêng từng em. Mục "lưu bao lâu": ảnh và nét chấm xóa cùng bài làm (30 ngày sau khi bài đóng), lưới an toàn tự xóa sau 100 ngày; đề riêng lưu đến khi thầy cô xóa đề hoặc xóa tài khoản. Mục "ai khác được tiếp cận": ảnh lưu ở Cloudflare R2 (kho riêng tư, không có địa chỉ công khai), chỉ học sinh đã nộp (bằng mã của em) và thầy cô của lớp xem được. Nhắc học sinh không chụp mặt, tên đầy đủ hay thông tin cá nhân khác vào ảnh.
- Trang Điều khoản dành cho thầy cô (content/vi/teacher-terms.md và content/en/teacher-terms.md): thầy cô chịu trách nhiệm về nội dung đề riêng (có quyền dùng), không yêu cầu học sinh gửi ảnh có thông tin cá nhân; ảnh bài làm chỉ dùng để chấm và trả bài.
- Đổi ngày hiệu lực trên các trang trên, `CONSENT_VER` trong api/src/index.js (đang là '2026-12-09') sang ngày đăng, và chữ "bản ngày …" trong `consentLead` của assets/classroom.js (cả VI và EN). Thầy cô sẽ được hỏi đồng ý lại một lần.
- Trang học sinh (hw.js): dưới nút chụp ảnh có một dòng "Ảnh chỉ thầy cô của lớp xem, tự xóa sau khi bài đóng 30 ngày."

### D7. Ghi chú cho người sau
- CLAUDE.md (đoạn Lớp học, dòng 67): thêm một câu tóm tắt ba tính năng, đường dẫn mới, bảng mới, kho R2 riêng tư và file kiểm thử `api/test/own-work.test.mjs`.
- giao-viec/LOP-HOC.md: thêm mục "Đề riêng, nộp ảnh tự luận, bài chữa riêng (17/12/2026)" tóm tắt luật ở mục B1.

---

## E. KIỂM THỬ (tất cả phải đạt)

```
npm run build
node tools/check.js --all
for f in tools/test/*.test.js; do node --test "$f" || echo "LỖI $f"; done
# máy chủ (wrangler dev đang chạy ở cổng 8787):
node api/test/api.test.mjs            # 88 phép thử
node api/test/own-work.test.mjs       # 36 phép thử
node --test api/test/privacy.test.mjs api/test/class-report.test.mjs api/test/family.test.mjs api/test/subscribe.test.mjs
```
Thêm kiểm thử trình duyệt bằng Playwright cho Python (xem mẫu tools/test/paper-e2e.py; viết file mới tools/test/own-work-e2e.py):
1. Giáo viên tạo lớp 3 em → "Đề của tôi" → dán đề mẫu → lưu → giao cho lớp.
2. Em 1 làm bài, nộp 2 ảnh cho câu tự luận (dùng một ảnh JPEG mẫu), nộp bài; thấy "Thầy cô đang chấm".
3. Giáo viên vào "Chấm tự luận", vẽ 1 nét đỏ, cho 0,75 điểm, nhận xét, lưu; em 1 mở lại kết quả thấy 0,75, nhận xét và nét đỏ.
4. Tạo bài từ ngân hàng lớp 10, hai em làm (một em sai 3 câu, một em đúng hết) → "Bài chữa riêng từng em" → giao; mỗi em mở mã mới thấy đúng bộ câu của mình.
5. Chụp màn hình từng bước ở 390 px và 1280 px, cả giao diện sáng và tối; không có chữ tràn, nút đủ to để bấm bằng ngón tay (≥ 40 px).
6. Không có lỗi trong console trình duyệt.

---

## F. BÁO CÁO CHO CHỦ DỰ ÁN

Khi xong, gửi Bờm: (1) ba câu tóm tắt mỗi tính năng làm được gì cho thầy cô và học sinh; (2) ảnh chụp màn hình điện thoại các bước ở mục E; (3) danh sách file đã sửa; (4) kết quả kiểm thử; (5) câu hỏi "Bờm đồng ý đưa lên trang chính chứ?". Chỉ khi Bờm đồng ý mới: kéo main mới nhất về, gộp nhánh, chạy lại toàn bộ kiểm thử, đẩy lên main, chờ workflow "api" (tạo kho R2, chạy migration 0024, đăng máy chủ) và workflow dựng web chạy xanh, rồi mở https://lemonmath.com/vi/lop-hoc/ và https://lemonmath-api.chanh101.workers.dev/v1/info để kiểm tra trên trang thật. Nếu bước tạo kho R2 báo lỗi (tài khoản Cloudflare chưa bật R2 hoặc token thiếu quyền R2), báo Bờm: vào Cloudflare → R2 → bật R2 (gói miễn phí 10 GB), và thêm quyền "Account · Workers R2 Storage · Edit" cho token lemonmath-github-api, rồi chạy lại workflow api.yml.
