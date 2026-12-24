'use strict';
/*
 * Ảnh xem trước khi gửi link qua Zalo, Facebook (23/12/2026) cho các trang đề dựng riêng, không qua shell().
 * Trang dựng riêng trước đây không có og:image, nên link gửi vào nhóm lớp chỉ hiện chữ, không có ảnh.
 * Thêm trang đề mới: thêm một dòng ở CARDS rồi chạy `python3 tools/share/make_cards.py` (vẽ assets/share/<tệp>.png).
 * Trang không có trong CARDS dùng ảnh chung assets/og-image-vi.png.
 */
const PRACTICE = 'Có đáp án và thang điểm · In được ngay';
const CARDS = {
  'vi/on-hk1': { file: 'on-hk1', top: 'Ôn Toán học kì 1', big: 'Lớp 5 · 9 · 12', note: 'Đề ôn có lời giải · In được ngay' },
  'vi/on-hk1/ha-noi-2026': { file: 'ha-noi-2026', top: 'Đề Toán học kì 1 Hà Nội', big: 'Lớp 5 · 9 · 12', note: 'Ngày 18/12/2026 · Đáp án và lời giải' },
  'vi/on-hk1/tphcm-2026': { file: 'tphcm-2026', top: 'Đề ôn Toán học kì 1 TP.HCM', big: 'Lớp 5 · 9 · 12', note: 'Mỗi lớp 10 đề · Có lời giải từng câu' },
  'vi/on-hk1/hai-phong-2026': { file: 'hai-phong-2026', top: 'Đề ôn Toán học kì 1 Hải Phòng', big: 'Lớp 5 · 9 · 12', note: 'Kiểm tra 29/12/2026 · Có lời giải từng câu' }
};
for (const g of [5, 9, 12]) {
  CARDS['vi/on-hk1/ha-noi-2026/' + (g === 12 ? '12/1216' : g)] = { file: 'ha-noi-2026-' + g, top: 'Đề học kì 1 Hà Nội 18/12/2026', big: 'Toán ' + g, note: 'Đáp án và lời giải từng câu' };
  CARDS['vi/on-hk1/tphcm-2026/' + g] = { file: 'tphcm-2026-' + g, top: '10 đề ôn học kì 1 TP.HCM', big: 'Toán ' + g, note: 'Theo cấu trúc đề chung · Có lời giải' };
  CARDS['vi/on-hk1/hai-phong-2026/' + g] = { file: 'hai-phong-2026-' + g, top: '10 đề ôn học kì 1 Hải Phòng', big: 'Toán ' + g, note: PRACTICE };
  CARDS['vi/on-hk1/luyen-2026/' + g] = { file: 'luyen-2026-' + g, top: '10 đề luyện học kì 1 theo mẫu Hà Nội', big: 'Toán ' + g, note: PRACTICE };
}
CARDS['vi/on-hk1/tphcm-2026/de-that'] = { file: 'tphcm-2026-de-that', top: 'Đề Toán học kì 1 TP.HCM', big: 'Lớp 9 · 12', note: 'Đề kiểm tra 22/12/2026 · Lời giải từng câu' };
for (const g of [9, 12]) CARDS['vi/on-hk1/tphcm-2026/de-that/' + g] = { file: 'tphcm-2026-de-that-' + g, top: 'Đề học kì 1 TP.HCM 22/12/2026', big: 'Toán ' + g, note: 'Đề kiểm tra và lời giải từng câu' };
const attr = (s) => String(s).replace(/&(?!(?:amp|lt|gt|quot|#\d+);)/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const pick = (html, re) => (re.exec(html) || [])[1] || '';

/* The page with the share tags it lacks. Pages without a canonical address (drafts, answer slips) are left alone. */
function withShareTags(html, dir, siteUrl) {
  const url = pick(html, /<link rel="canonical" href="([^"]+)"/);
  if (!url || /property="og:image"/.test(html)) return html;
  const card = CARDS[dir.replace(/\/$/, '')];
  const title = pick(html, /<title>([^<]*)<\/title>/).replace(/ \| Lemonmath$/, '');
  const tags = [
    ['og:site_name', 'Lemonmath'], ['og:type', 'website'], ['og:locale', 'vi_VN'], ['og:title', title],
    ['og:description', pick(html, /<meta name="description" content="([^"]*)"/)], ['og:url', url],
    ['og:image', siteUrl + (card ? '/assets/share/' + card.file + '.png' : '/assets/og-image-vi.png')],
    ['og:image:type', 'image/png'], ['og:image:width', '1200'], ['og:image:height', '630'],
    ['og:image:alt', card ? `${card.top}, ${card.big}. ${card.note}` : 'Lemonmath']
  ].filter(([name, value]) => value && !html.includes('property="' + name + '"'))
    .map(([name, value]) => `<meta property="${name}" content="${attr(value)}">`).join('');
  return html.replace(/<link rel="canonical"/, () => tags + '<meta name="twitter:card" content="summary_large_image"><link rel="canonical"');
}
module.exports = { CARDS, withShareTags };
if (require.main === module) console.log(JSON.stringify(Object.values(CARDS)));
