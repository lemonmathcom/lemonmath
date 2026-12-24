# Chuyển lemonmath.com sang Cloudflare (giai đoạn 2) và giai đoạn 3

Chủ dự án duyệt 26/11/2026. Mục tiêu: web không còn bị giới hạn 1 GB của GitHub Pages, có kho R2 cho tài liệu tải về
(khoảng 20 GB), email vẫn chạy như cũ.

## Trạng thái

| Việc | Ai làm | Trạng thái |
|---|---|---|
| Web chạy trên Cloudflare Workers (`lemonmath-site`, chỉ file tĩnh, cùng `dist/`) | Claude | ✅ đăng tự động mỗi lần build (deploy.yml); lỗi ở bước này làm hỏng lượt đăng để không im lặng |
| Thêm `lemonmath.com` vào Cloudflare (gói Free), bản ghi để **DNS only** | chủ dự án | ✅ 26/11/2026, đủ 12 bản ghi |
| Đổi nameserver ở Nhân Hòa → `kristina.ns.cloudflare.com`, `zahir.ns.cloudflare.com` | chủ dự án | ✅ 26/11/2026, vùng active |
| Thêm thẻ thanh toán, bật R2 | chủ dự án | ✅ |
| Bổ sung quyền token (R2 Write, Zone Read, DNS Write, Workers Routes Write) | chủ dự án | ✅ 26/11/2026 |
| Kho tài liệu công khai `tai-lieu.lemonmath.com` | Dự án | Bucket phục vụ tên miền là `lemonmath-assets`, đã đối chiếu với tệp đang tải được ngày 04/12/2026 |
| Bước `ten-mien`: lemonmath.com → `lemonmath-site`, www → `lemonmath-www` (301 về lemonmath.com) | Claude | ✅ 26/11/2026 23:3x |
| Kiểm tra lại (1/12/2026): lemonmath.com 200 qua Cloudflare, www 301, bản ghi email còn đủ | Claude | ✅ |
| Thư thử tới support@lemonmath.com (ImprovMX) | chủ dự án | chờ |
| `"hosting": { "pages": false }`: GitHub Pages chỉ còn là bản dự phòng, không chặn lượt đăng, bỏ cầu chì 1 GB | Claude | ✅ 1/12/2026 |

## Bản ghi DNS phải giữ nguyên (đọc ngày 26/11/2026)

| Loại | Tên | Giá trị | Ghi chú |
|---|---|---|---|
| MX | lemonmath.com | 10 mx1.improvmx.com, 20 mx2.improvmx.com | nhận thư support@, admin@ chuyển tiếp sang Gmail |
| TXT | lemonmath.com | `v=spf1 include:spf.improvmx.com include:_spf.google.com ~all` | SPF |
| TXT | _dmarc | `v=DMARC1; p=none;` | |
| TXT | resend._domainkey | `p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQ…2oPcdaK79hjjzwIDAQAB` (218 kí tự) | DKIM của Resend |
| CNAME | send | send.forge.rmta.net | Resend, **DNS only** |
| CNAME | rsend | rsend-apne1.forge.rmta.net | Resend, **DNS only** |
| A ×4 | lemonmath.com | 185.199.108–111.153 | GitHub Pages; đã thay bằng Worker 26/11 (bản ghi AAAA 100:: do Cloudflare tạo) |
| CNAME | www | lemonmathcom.github.io | đã thay bằng Worker chuyển hướng 26/11 |

Không có DNSSEC (không có bản ghi DS), nên đổi nameserver không cần tắt gì trước.

## Quyền của token Cloudflare (secret CLOUDFLARE_API_TOKEN)

Sửa token đang dùng (https://dash.cloudflare.com/profile/api-tokens → token của Lemonmath → Edit), giữ các quyền cũ
và thêm: **Account → Workers R2 Storage: Edit**; **Zone → Zone: Read, DNS: Edit, Workers Routes: Edit** (Zone
Resources: lemonmath.com). Sửa quyền không đổi chuỗi token, không phải dán lại secret.

## Chạy các bước

`gh workflow run cloudflare-setup.yml -f buoc=kiem-tra` (chỉ đọc: trạng thái vùng, nameserver, bản ghi, R2), rồi `r2`,
rồi `ten-mien` khi vùng đã **active** và https://lemonmath-site.chanh101.workers.dev/vi/ đã kiểm tra xong.
Xem kết quả: `gh run view --log` (tìm các dòng "==").

## Tài liệu tải về (R2)

- Bucket `lemonmath-assets` phục vụ địa chỉ công khai `https://tai-lieu.lemonmath.com/<đường dẫn file>` và lưu hình minh họa cho API phiếu bài tập.
- Từ 24/12/2026, `hinh-web/` trong bucket này giữ hình của ngân hàng câu hỏi và ảnh bìa Thư viện; deploy.yml tự tải lên, không sửa bằng tay (mục "Hình nằm ở kho R2" trong CLAUDE.md).
- Chỉ đưa lên tài liệu do Lemonmath làm hoặc được phép đăng (quy định kho TaiLieuToan trong CLAUDE.md: kho là nguyên
  liệu, không đăng lại nguyên file).
- Tải lên từ máy chủ dự án: `tools/r2/TAI-LEN-R2.bat` (rclone, đồng bộ thư mục `Dropbox\Lemonmath.com\tai-lieu-r2`
  lên bucket; lần đầu hỏi Access Key ID/Secret của R2 token, tạo ở R2 → Manage API tokens → quyền Object Read & Write,
  giới hạn quyền vào bucket `lemonmath-assets`).
- Không đưa PDF, zip, video vào repo git.
- Mở và tải (08/12/2026): địa chỉ PDF trơn thì **mở** trên trình duyệt; đúng truy vấn `?download=1` (không thêm `&v=`, không thêm gì khác) thì **tải về**, vì quy tắc tiêu đề của vùng chỉ thêm `Content-Disposition: attachment` cho đúng chuỗi đó. Không bao giờ lưu `Content-Disposition` vào chính object trên R2 (lỗi 03–04/12/2026: 33 đề sửa chân trang bị chép tiêu đề "attachment" nên nút "Mở PDF đề" ở trang /d/ tải luôn file; đã gỡ bằng `tools/r2/pdf-open-inline.py`, workflow `pdf-open-inline.yml`).
- Chi phí: 10 GB đầu miễn phí, phần vượt 0,015 USD/GB/tháng, tải xuống không mất phí.

## Ngôn ngữ theo quốc gia (quy tắc chuyển hướng, 1/12/2026)

Chỉ một quy tắc: người ở Việt Nam mở trang chủ `lemonmath.com/` thì sang `/vi/`. Web chỉ có hai bản (Anh ở `/`, Việt ở
`/vi/`), nên không làm quy tắc cho tiếng Trung, tiếng Hàn (sẽ ra 404). Không làm kiểu "giữ nguyên đường dẫn" (`/vi` + đường
dẫn) vì tên trang hai bản khác nhau (`/grade-10/` ↔ `/vi/lop-10/`), sẽ ra 404.

Dashboard → lemonmath.com → Rules → Redirect Rules → Create rule → "Edit expression", dán:

```
(http.host in {"lemonmath.com" "www.lemonmath.com"} and http.request.uri.path eq "/" and (http.cookie contains "lm-lang=vi" or (ip.src.country eq "VN" and not (http.cookie contains "lm-lang="))))
```

Then: Static, `https://lemonmath.com/vi/`, 302, bật Preserve query string. Tên: `Trang chu VN -> /vi/`.

ĐÃ BẬT 01/12/2026 (Pro tạo trên dashboard, quy tắc số 1/10). Đã thử thật từ Việt Nam: chưa chọn → `/vi/`; bấm English →
cookie `lm-lang=en`, mở lại `/` vẫn tiếng Anh; bấm Tiếng Việt → `/` sang `/vi/`, giữ `?utm_source=…`; cache lõi của
service worker mới không còn `/` bị chuyển hướng.

- Cookie `lm-lang` do `assets/site.js` ghi khi bấm nút đổi ngôn ngữ hoặc thanh gợi ý tiếng Việt (và chép từ localStorage cho
  người đã chọn trước đây). Có cookie thì quy tắc không đè lựa chọn; chọn tiếng Việt thì ở nước ngoài vẫn được đưa về `/vi/`.
- Không loại trừ máy tìm kiếm: Redirect Rules gói Free không cho dùng trường `cf.client.bot` (Known Bots) ("the use of
  field cf.client.bot is not allowed", 01/12/2026). Google khuyên đối xử với Googlebot ở một nước như người dùng nước đó;
  quy tắc chỉ chạm trang chủ, hreflang en/vi/x-default đã có sẵn trên mọi trang và sitemap.
- Service worker (`tools/sw.template.js`) không lưu câu trả lời bị chuyển hướng cho `/` và cho chuyển hướng đi qua khi
  mở trang, để ứng dụng vẫn mở được khi mất mạng.
- Bật quy tắc SAU khi bản có cookie và service worker mới đã lên web. Tắt: gạt công tắc của quy tắc, không cần sửa mã.

## Giai đoạn 3 (chưa cần, có cầu chì báo)

Cloudflare Workers nhận 20.000 file mỗi phiên bản ở gói miễn phí (100.000 ở Workers Paid, 5 USD/tháng), mỗi file tối
đa 25 MiB. build.js đếm file sau mỗi lần dựng: cảnh báo ở 75% `"hosting" → "maxFiles"`, dừng đăng ở 97,5% (bản đang
chạy giữ nguyên), báo lỗi nếu có file quá 25 MiB. Khi có cảnh báo: nâng Workers Paid rồi đặt `"maxFiles": 100000`,
hoặc sinh trang đề từ dữ liệu khi có người mở (Worker + D1/R2). Ngân hàng câu hỏi chuyển vào D1 khi build cảnh báo
một file vượt 1 MB.

## Nếu cần quay lại GitHub Pages

Workers & Pages → `lemonmath-site` → Settings → Domains: gỡ lemonmath.com (và www ở `lemonmath-www`), rồi thêm lại 4 bản
ghi A GitHub (185.199.108.153, .109, .110, .111, DNS only) và CNAME `www` → `lemonmathcom.github.io`. GitHub Pages vẫn
nhận bản mới mỗi lần đăng (khi web còn dưới 1 GB), nên bản dự phòng luôn mới.
