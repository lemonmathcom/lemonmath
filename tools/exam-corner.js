'use strict';
/*
 * Góc ôn thi (22/12/2026, owner chose "Làm Đợt 1" of the proposal "Lemonmath cho học sinh cuối cấp và ôn thi"):
 * one Vietnamese page per final-year exam, at /vi/on-thi/<slug>/, plus a printable "Tuần cuối và ngày thi" page at
 * /vi/on-thi/<slug>/tuan-cuoi/. Nothing new to learn here: each corner gathers what the site already has (the exam
 * chapter, the mock exams, the essay papers with self-marking, the archive of real papers, the mistakes notebook) around
 * one date, so a learner sees how many days are left and three things worth doing today (assets/exam-corner.js).
 *   - vao-10: a province picker; every province with a 2026–2027 paper in the archive (data/library-web-papers.json)
 *     gets a card, and Hà Nội, TP.HCM, Hải Phòng get their exam format and practice made for them.
 *   - tot-nghiep-thpt: the expected date (11–12/6/2027) and a score calculator for the three-part paper.
 *   - len-lop-6: the grade 5 chapter "Sẵn sàng lên lớp 6" and the admission tests some schools hold.
 * Dates and facts carry their source and the day they were checked; update them when the Ministry or a department
 * announces the 2027 schedule (search for CHECKED below).
 */
const fs = require('node:fs');
const path = require('node:path');
const px = path.posix;

const CHECKED = '22/12/2026';
const SRC = {
  tn2027: ['Tiền Phong, 8/8/2026', 'https://tienphong.vn/bo-gddt-cong-bo-thoi-gian-du-kien-thi-tot-nghiep-thpt-nam-2027-post1866130.tpo'],
  computer: ['VietnamPlus, 28/7/2026', 'https://www.vietnamplus.vn/nam-2027-se-thi-tot-nghiep-thpt-song-song-hinh-thuc-tren-giay-va-truc-tuyen-post1126830.vnp'],
  subjects: ['Tiền Phong, 10/12/2026', 'https://tienphong.vn/chua-chot-mon-thi-vao-10-hoc-sinh-chiu-nhieu-ap-luc-post1901555.tpo'],
  hnFormat: ['Báo Đầu tư, 31/5/2026', 'https://baodautu.vn/giu-cau-truc-on-dinh-de-toan-vao-lop-10-ha-noi-van-du-suc-phan-loai-thi-sinh-d608469.html'],
  hnDate: ['Tuổi Trẻ, 25/3/2026', 'https://tuoitre.vn/ha-noi-cong-bo-lich-thi-chi-tiet-vao-lop-10-nam-hoc-2026-2027-20260325105252915.htm'],
  hcmDate: ['Tiền Phong', 'https://tienphong.vn/tphcm-chot-lich-thi-tuyen-sinh-lop-10-nam-2026-post1830204.html'],
  hcmAdmit: ['Tiền Phong, 20/5/2026', 'https://tienphong.vn/tphcm-se-to-chuc-xet-tuyen-lop-10-post1844682.tpo'],
  hcmFormat: ['Thông báo của Sở TP.HCM', 'https://thcsanphudong.hcm.edu.vn/chuyen-mon/thong-bao-cau-truc-yeu-cau-danh-gia-va-bang-nang-luc-cap-do-tu-duy-de-tuyen-sin/ctmb/12617/721647'],
  hp2027: ['VietnamPlus, 17/9/2026', 'https://www.vietnamplus.vn/hai-phong-chot-phuong-thuc-tuyen-sinh-lop-10-nam-hoc-2027-post1136720.vnp'],
  hpFormat: ['Cấu trúc đề của Sở Hải Phòng', 'https://thcsleichmoc.haiphong.edu.vn/vb-cua-so-gd-dt-hai-phong/ve-viec-ban-hanh-cau-truc-de-thi-ky-thi-tuyen-sinh-vao-lop-10-thpt-tu-nam-hoc-2/vbctmb/42670/479013'],
  stress: ['Tuổi Trẻ, 27/3/2026', 'https://tuoitre.vn/thi-tuyen-lop-10-lam-sao-de-hoc-sinh-khong-duoi-suc-20260327095858053.htm'],
  rules: ['Pháp Luật TP.HCM, 6/2026', 'https://plo.vn/thi-tot-nghiep-thpt-2026-thi-sinh-duoc-mang-gi-vao-phong-thi-post911774.html'],
  grade6: ['Tiền Phong, 1/7/2026', 'https://tienphong.vn/hon-8000-hoc-sinh-dua-1700-suat-vao-lop-6-truong-hot-o-tphcm-post1855901.tpo']
};

const EXAMS = [
  {
    id: 'vao-10', slug: 'vao-10', grade: 9, chapter: 'exam-prep-grade10', you: 'bạn',
    name: 'Ôn thi vào lớp 10', short: 'Thi vào lớp 10', card: 'Lớp 9',
    lead: 'Chọn tỉnh, thành nơi bạn thi để xem cấu trúc đề, số ngày còn lại và việc nên ôn hôm nay. Mỗi ngày một phần nhỏ là đủ.',
    description: 'Góc ôn thi vào lớp 10 môn Toán: cấu trúc đề theo từng tỉnh, đếm ngược đến ngày thi, việc nên làm mỗi ngày, đề tự luận tự chấm theo barem.',
    noDate: 'Lịch thi năm 2027 chưa được công bố. Chọn tỉnh, thành hoặc nhập ngày thi khi Sở công bố.'
  },
  {
    id: 'tot-nghiep', slug: 'tot-nghiep-thpt', grade: 12, chapter: 'exam-prep-thpt', you: 'bạn',
    name: 'Ôn thi tốt nghiệp THPT', short: 'Thi tốt nghiệp THPT', card: 'Lớp 12',
    lead: 'Xem số ngày còn lại, việc nên ôn hôm nay và số câu cần đúng mỗi phần cho điểm mục tiêu. Chắc từng bước nhỏ là đến đích.',
    description: 'Góc ôn thi tốt nghiệp THPT môn Toán 2027: đếm ngược đến ngày thi dự kiến 11/6/2027, việc nên làm mỗi ngày, tính điểm theo ba phần của đề.',
    date: '2027-06-11',
    dateNote: 'Ngày thi dự kiến 11–12/6/2027 theo Bộ GD&ĐT (' + linkText(SRC.tn2027) + ').'
  },
  {
    id: 'lop-6', slug: 'len-lop-6', grade: 5, chapter: 'g5-ready-for-grade6', you: 'em',
    name: 'Sẵn sàng lên lớp 6', short: 'Lên lớp 6', card: 'Lớp 5',
    lead: 'Em ôn lại những điều quan trọng nhất của tiểu học để vào lớp 6 thật tự tin. Bố mẹ có thể cùng con ôn nhẹ nhàng mỗi tối.',
    description: 'Góc ôn tập cuối lớp 5 môn Toán: ôn số, phân số, số thập phân, hình học và chuyển động, kèm việc nên làm mỗi ngày và lời khuyên cho bố mẹ.',
    noDate: 'Nếu em dự khảo sát vào một trường THCS, nhập ngày khảo sát để Lemon đếm ngược cùng em.'
  }
];

function linkText([name]) { return name; }
function learnText(t) { return /^Chuyên đề:/i.test(t) ? 'Học c' + t.slice(1) : /^Ôn tập/i.test(t) ? t : 'Học bài: ' + t; }

/* Provinces with a 2026–2027 grade 10 paper in the archive, read from the papers' own titles ("… Sở GD&ĐT Hà Nội"). */
function provinces(root) {
  const rows = JSON.parse(fs.readFileSync(path.join(root, 'data/library-web-papers.json'), 'utf8'));
  const list = new Map();
  for (const row of Array.isArray(rows) ? rows : []) {
    if (row.dot !== 'vao-10') continue;
    const m = /Sở GD&ĐT (.+)$/.exec(String(row.tieu_de || '').trim());
    if (!m) continue;
    const query = m[1].trim();
    const name = query === 'TP HCM' ? 'TP.HCM' : query;
    const entry = list.get(name) || { name, query, papers: 0, special: 0 };
    entry.papers += 1;
    if (/chuyên/.test(row.tieu_de) && !/không chuyên/.test(row.tieu_de)) entry.special += 1;
    list.set(name, entry);
  }
  return [...list.values()].sort((a, b) => a.name.localeCompare(b.name, 'vi'));
}

const slugOf = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase()
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

module.exports = function examCorner(ctx) {
  const { shell, put, relDir, esc, abs, crumbLD, homeDir, examsDir, journeyDir, toolsDir, lessons, lessonDir, chapterDir, seoTitle, pageActions, modified, ROOT } = ctx;
  const lang = 'vi';
  const hub = examsDir(lang);
  const byId = new Map(lessons.map((ls) => [ls.id, ls]));
  const lessonAt = (id) => {
    const ls = byId.get(id);
    if (!ls) throw new Error('Góc ôn thi: không thấy bài ' + id);
    return ls;
  };
  const a = (d, target, text, extra = '') => '<a href="' + relDir(d, target) + extra + '">' + esc(text) + '</a>';
  const ext = ([name, url]) => '<a href="' + esc(url) + '" rel="noopener">' + esc(name) + '</a>';
  const dirOf = (x) => px.join(hub, x.slug);
  const kho = (d, query) => relDir(d, px.join(hub, 'kho-de-thi')) + '?dot=vao-10' + (query ? '&q=' + encodeURIComponent(query) : '');
  const mock = (d, id) => relDir(d, px.join(hub, 'ngan-hang', id, 'de-thi-thu'));
  const essay = (d, id) => relDir(d, 'vi/tien-ich/luyen-ky-nang') + '#' + id;
  const practice = (d, g) => relDir(d, px.join(toolsDir(lang), 'luyen-toan')) + '?grade=g' + g;
  const PROV = provinces(ROOT);

  function chapterOf(x) {
    const ls = lessons.find((l) => l.chapter && l.chapter.id === x.chapter && l.chapter.grade && l.chapter.grade.n === x.grade);
    if (!ls) throw new Error('Góc ôn thi: không thấy chương ' + x.chapter);
    return ls.chapter;
  }

  /* data for assets/exam-corner.js: lesson order, the grade's lessons (for the mistakes notebook) and the links */
  function clientData(x, d) {
    const ch = chapterOf(x);
    const grade = ch.grade;
    const list = ch.lessons.map((ls) => ({
      id: ls.id, t: ls.content[lang].meta.title, m: ls.content[lang].meta.minutes || 0, u: relDir(d, lessonDir(lang, ls)),
      p: /^(exam|paper|test)$/.test(ls.content[lang].meta.type || '') || /practice-paper|paper-/.test(ls.id) ? 1 : 0
    }));
    const all = grade.chapters.flatMap((c) => c.lessons.map((ls) => ls.id));
    const data = {
      exam: x.id, you: x.you, g: x.grade, date: x.date || '', lessons: list, grade: all,
      mistakes: relDir(d, journeyDir(lang)) + '#mistakes', practice: practice(d, x.grade), chapter: relDir(d, chapterDir(lang, ch)),
      last: relDir(d, px.join(dirOf(x), 'tuan-cuoi')), daily: practice(d, x.grade) + '&daily=1'
    };
    if (x.id === 'vao-10') data.mock = { 'ha-noi': essay(d, 'ha-noi'), 'tp-hcm': essay(d, 'tp-hcm'), 'hai-phong': mock(d, 'vao-10-hai-phong') };
    if (x.id === 'tot-nghiep') data.mock = { all: mock(d, 'tot-nghiep-thpt') };
    return '<script type="application/json" id="ec-data">' + JSON.stringify(data).replace(/</g, '\\u003c') + '</script>';
  }

  function countBox(x) {
    const fallback = x.date ? x.dateNote : x.noDate;
    return '<section class="ec-count" data-ec-count aria-labelledby="ec-count-h"><h2 id="ec-count-h" class="sr">Đếm ngược đến ngày thi</h2>' +
      '<p class="ec-days" data-ec-days hidden></p><p class="ec-when" data-ec-when>' + fallback + '</p>' +
      '<p class="ec-phase" data-ec-phase hidden></p>' +
      '<details class="ec-set" data-ec-set hidden><summary>' + (x.date ? 'Đổi ngày thi' : 'Nhập ngày thi') + '</summary>' +
      '<label>Ngày thi <input type="date" data-ec-date min="2026-12-01" max="2028-12-31"></label> ' +
      '<button class="btn btn-outline" type="button" data-ec-save>Lưu</button> <button class="ec-link" type="button" data-ec-reset hidden>Dùng lại ngày gợi ý</button>' +
      '<p class="ec-small">Ngày thi chỉ lưu trên máy này.</p></details></section>';
  }

  function todayBox(x, d) {
    const ch = chapterOf(x);
    const first = ch.lessons[x.id === 'vao-10' || x.id === 'tot-nghiep' ? 1 : 0];
    return '<section class="ec-today" aria-labelledby="ec-today-h"><h2 id="ec-today-h">Hôm nay ' + x.you + ' nên ôn gì?</h2>' +
      '<ol data-ec-today><li>' + a(d, lessonDir(lang, first), learnText(first.content[lang].meta.title)) + '</li>' +
      '<li>' + a(d, journeyDir(lang), 'Làm lại những câu đã sai trong Sổ lỗi sai', '#mistakes') + '</li>' +
      '<li>' + '<a href="' + practice(d, x.grade) + '">Luyện 10 câu Toán lớp ' + x.grade + '</a></li></ol>' +
      '<p class="ec-small">Gợi ý dựa trên những bài ' + x.you + ' đã đánh dấu học xong và những câu đã sai trên máy này. Muốn dùng trên máy khác, hãy tạo mã học tập ở ' + a(d, journeyDir(lang), 'Hành trình học') + '.</p></section>';
  }

  function chapterList(x, d) {
    const ch = chapterOf(x);
    return '<section aria-labelledby="ec-ch-h"><h2 id="ec-ch-h">' + (x.id === 'lop-6' ? 'Các bài ôn của chương' : 'Chuyên đề và đề luyện') + '</h2>' +
      '<ol class="lesson-list path">' + ch.lessons.map((ls) => '<li><a href="' + relDir(d, lessonDir(lang, ls)) + '" data-lesson="' + ls.id + '"><span class="tick" aria-hidden="true"></span>' +
        '<span class="ll-title"><b>' + ls.number + '</b> ' + esc(ls.content[lang].meta.title) + '</span>' +
        '<span class="ll-meta">' + (ls.content[lang].meta.minutes ? ls.content[lang].meta.minutes + ' phút' : '') + '</span></a></li>').join('') + '</ol></section>';
  }

  /* ---------- vào 10: the province picker ---------- */
  function provinceCards(d) {
    const own = {
      'Hà Nội': '<p>Năm 2026, Hà Nội thi Toán ngày 31/5, làm bài 120 phút với <b>5 bài tự luận</b> (' + ext(SRC.hnDate) + '). ' +
        'Đề có nhiều bài gắn với thực tế, một bài hình học phẳng kết hợp hình khối và một bài tối ưu ở cuối (' + ext(SRC.hnFormat) + ').</p>' +
        hnTopics(d) +
        '<ul><li><a href="' + essay(d, 'ha-noi') + '">Đề tự luận theo mẫu Hà Nội, tự chấm theo barem</a></li>',
      'TP.HCM': '<p>Năm 2026, TP.HCM thi ngày 1–2/6, môn Toán làm bài 120 phút theo cấu trúc tự luận Sở công bố (' + ext(SRC.hcmDate) + ', ' + ext(SRC.hcmFormat) + '). ' +
        'Thành phố dự kiến xét tuyển ở một số khu vực đủ điều kiện từ năm học 2027–2028 (' + ext(SRC.hcmAdmit) + ').</p>' +
        '<ul><li><a href="' + essay(d, 'tp-hcm') + '">Đề tự luận theo mẫu TP.HCM, tự chấm theo barem</a></li>',
      'Hải Phòng': '<p>Hải Phòng giữ hình thức thi tuyển vào lớp 10 cho năm học 2027–2028 (' + ext(SRC.hp2027) + '). ' +
        'Đề thi thử trên Lemonmath theo ' + ext(SRC.hpFormat) + ', 22 câu trong 90 phút, chấm ngay khi nộp.</p>' +
        '<ul><li><a href="' + mock(d, 'vao-10-hai-phong') + '">Đề thi thử vào 10 Hải Phòng, bấm giờ và chấm điểm</a></li>'
    };
    const cards = PROV.map((p) => {
      const papers = '<li><a href="' + kho(d, p.query) + '">Đề thi vào 10 của ' + esc(p.name) + ' trong Kho đề thi</a>, có đề năm 2026–2027 của Sở' + (p.special ? ', cả đề chuyên' : '') + '</li>';
      const body = own[p.name] ? own[p.name] + papers + '</ul>' :
        '<p>Mỗi Sở công bố cấu trúc đề của năm học. Trong lúc chờ, bạn làm thử đề năm vừa rồi của Sở để quen dạng bài và thời gian.</p><ul>' + papers +
        '<li>' + a(d, lessonDir(lang, lessonAt('practice-paper-grade10-1')), 'Ba đề luyện vào 10 của Lemonmath, có lời giải') + '</li></ul>';
      return '<div class="ec-prov" data-tinh="' + slugOf(p.name) + '" hidden><h3>' + esc(p.name) + '</h3>' + body + '</div>';
    }).join('');
    const options = PROV.map((p) => '<option value="' + slugOf(p.name) + '">' + esc(p.name) + '</option>').join('');
    const fallback = PROV.map((p) => '<li><a href="' + kho(d, p.query) + '">' + esc(p.name) + '</a></li>').join('');
    return '<section class="ec-tinh" aria-labelledby="ec-tinh-h"><h2 id="ec-tinh-h">Bạn thi ở tỉnh, thành nào?</h2>' +
      '<label class="ec-pick" hidden data-ec-pick>Tỉnh, thành <select data-ec-tinh><option value="">Chọn tỉnh, thành</option>' + options + '<option value="khac">Nơi khác</option></select></label>' +
      cards + '<div class="ec-prov" data-tinh="khac" hidden><h3>Nơi khác</h3><p>Kho đề chưa có đề năm 2026–2027 của Sở bạn. Bạn hỏi thầy cô cấu trúc đề của Sở, rồi làm các đề luyện của Lemonmath trong lúc chờ.</p><ul><li><a href="' + kho(d, '') + '">Tất cả đề tuyển sinh lớp 10 trong Kho đề thi</a></li></ul></div>' +
      '<noscript><p>Đề năm 2026–2027 của từng Sở trong Kho đề thi:</p><ul class="ec-cols">' + fallback + '</ul></noscript>' +
      '<p class="ec-small">Môn thi vào lớp 10 năm 2027 chưa chốt: 29 trên 34 Sở đã đồng ý thi hai môn Toán và Ngữ văn, nhưng chưa có quyết định chính thức (' + ext(SRC.subjects) + '). Môn Toán gần như chắc chắn được thi, nên ôn Toán từ bây giờ không bao giờ phí. Thông tin trên trang được kiểm tra ngày ' + CHECKED + '.</p></section>';
  }

  /* ---------- tốt nghiệp: the score calculator ---------- */
  function calculator() {
    const sel = (i) => '<label>Câu ' + i + ' <select data-ec-p2>' + [0, 1, 2, 3, 4].map((n) => '<option value="' + n + '">' + n + ' ý</option>').join('') + '</select></label>';
    return '<section class="ec-calc" aria-labelledby="ec-calc-h" data-ec-calc hidden><h2 id="ec-calc-h">Muốn đạt điểm mục tiêu, cần đúng bao nhiêu?</h2>' +
      '<p>Nhập số câu bạn thường làm đúng trong một đề thi thử. Trang cộng điểm theo cách chấm của Bộ và chỉ ra chỗ thêm điểm nhanh nhất.</p>' +
      '<div class="ec-grid"><label>Phần I: số câu đúng <small>(12 câu, 0,25 điểm/câu)</small><input type="number" min="0" max="12" step="1" value="0" inputmode="numeric" data-ec-p1></label>' +
      '<fieldset><legend>Phần II: số ý đúng ở mỗi câu <small>(4 câu đúng/sai)</small></legend>' + [1, 2, 3, 4].map(sel).join('') + '</fieldset>' +
      '<label>Phần III: số câu đúng <small>(6 câu, 0,5 điểm/câu)</small><input type="number" min="0" max="6" step="1" value="0" inputmode="numeric" data-ec-p3></label>' +
      '<label>Điểm mục tiêu <input type="number" min="1" max="10" step="0.25" value="7" inputmode="decimal" data-ec-goal></label></div>' +
      '<p class="ec-total" data-ec-total role="status"></p><ul class="ec-gain" data-ec-gain></ul>' +
      '<p class="ec-small">Phần II: đúng 1 ý được 0,1 điểm, 2 ý được 0,25, 3 ý được 0,5 và đủ 4 ý được 1 điểm. Cách chấm giải thích kĩ trong bài ' +
      'Cấu trúc đề thi và cách làm bài.</p></section>';
  }


  const chapterAt = (id, g) => {
    const ls = lessons.find((l) => l.chapter && l.chapter.id === id && l.chapter.grade && l.chapter.grade.n === g);
    if (!ls) throw new Error('Góc ôn thi: không thấy chương ' + id + ' lớp ' + g);
    return ls.chapter;
  };
  const C = (d, id, g, text) => a(d, chapterDir(lang, chapterAt(id, g)), text);
  const Ls = (d, id, text) => a(d, lessonDir(lang, lessonAt(id)), text);

  /* ---------- 5 câu mỗi ngày (Đợt 2, item 6) ---------- */
  function dailyBox(x, d) {
    const sprint = x.id === 'lop-6' ? '' : ' Khi còn 100 ngày đến kì thi, ô này đếm cùng ' + x.you + ' từng ngày của chặng nước rút.';
    return '<section class="ec-daily" aria-labelledby="ec-daily-h"><h2 id="ec-daily-h">5 câu mỗi ngày</h2>' +
      '<p>Mỗi ngày Lemonmath chọn 5 câu Toán lớp ' + x.grade + ' từ 5 chương khác nhau. Ai mở trong cùng một ngày cũng gặp đúng 5 câu ấy, nên ' + x.you + ' có thể rủ bạn cùng làm rồi cùng chữa.' + sprint + '</p>' +
      '<p class="ec-daily-go"><a class="btn" href="' + practice(d, x.grade) + '&amp;daily=1">Làm 5 câu hôm nay</a> <span data-ec-daily-state></span></p>' +
      '<p class="ec-sprint" data-ec-sprint hidden></p><ol class="ec-week" data-ec-week aria-label="Bảy ngày gần nhất" hidden></ol></section>';
  }

  /* ---------- Đề chính thức 2026 hỏi những gì (Đợt 2, item 7) ---------- */
  const TN2026 = [
    ['review-functions-derivatives', 'Đạo hàm, khảo sát hàm số, tiệm cận', 'I.2, I.10, II.2'],
    ['review-integrals', 'Nguyên hàm, tích phân và ứng dụng (cả thể tích khối tròn xoay)', 'I.3, I.9, II.3, III.3'],
    ['review-statistics-probability', 'Thống kê mẫu ghép nhóm, xác suất có điều kiện, xác suất cổ điển', 'I.6, I.12, II.1, III.4'],
    ['review-trig-exp-log-sequences', 'Cấp số cộng, cấp số nhân, phương trình lôgarit', 'I.1, I.4, I.11'],
    ['review-coordinates-space', 'Toạ độ trong không gian, đường thẳng Oxyz', 'I.5, II.4'],
    ['review-space-geometry', 'Hình học không gian: vectơ, khoảng cách trong hình lập phương', 'I.7, III.1'],
    ['review-optimisation-real-life', 'Bài toán tối ưu lợi nhuận', 'III.6'],
    ['', 'Kiến thức lớp 10: hệ bất phương trình bậc nhất hai ẩn, đếm bằng tổ hợp, hệ ba phương trình bậc nhất ba ẩn', 'I.8, III.2, III.5']
  ];
  function tnTopics(d) {
    const rows = TN2026.map(([id, name, qs]) => ({ id, name, qs, n: qs.split(', ').length })).sort((x, y) => y.n - x.n).map(({ id, name, qs, n }) => {
      const what = id ? Ls(d, id, name) : esc(name) + ' (' + C(d, 'linear-inequalities', 10, 'hệ bất phương trình') + ', ' + C(d, 'combinatorics', 10, 'đại số tổ hợp') + ')';
      return '<li><span class="ec-n">' + n + ' câu</span> ' + what + ' <small>' + qs + '</small></li>';
    }).join('');
    return '<section class="ec-topics" aria-labelledby="ec-topics-h"><h2 id="ec-topics-h">Đề chính thức năm 2026 hỏi những gì</h2>' +
      '<p>Lemonmath xếp 22 câu của đề thi tốt nghiệp THPT môn Toán năm 2026 theo chủ đề. Chủ đề nhiều câu là chủ đề nên ôn kĩ trước, và mỗi tên chủ đề dẫn tới bài ôn tương ứng.</p>' +
      '<ul class="ec-topic-list">' + rows + '</ul>' +
      '<p class="ec-small">I.2 là câu 2 Phần I, II.3 là câu 3 Phần II. Đề năm 2027 sẽ có câu hỏi khác. Danh sách này là cách Lemonmath xếp đề theo chủ đề, không phải ma trận đề của Bộ.</p></section>';
  }
  function hnTopics(d) {
    const row = (bai, what, links) => '<li><b>' + bai + ':</b> ' + what + ' ' + links + '</li>';
    return '<p>Năm bài của đề Hà Nội 2026 và chuyên đề nên ôn cho từng bài:</p><ul class="ec-hn">' +
      row('Bài I', 'thống kê và xác suất.', Ls(d, 'review-statistics-probability-g9', 'Ôn chuyên đề')) +
      row('Bài II', 'rút gọn biểu thức chứa căn.', Ls(d, 'review-radical-expressions', 'Ôn chuyên đề')) +
      row('Bài III', 'hai bài thực tế giải bằng phương trình, hệ phương trình, và một ý dùng định lí Viète.', Ls(d, 'review-word-problems-equations', 'Lập phương trình') + ', ' + Ls(d, 'review-quadratic-vieta', 'Viète')) +
      row('Bài IV', 'hình học đường tròn, kèm một ý về hình khối.', Ls(d, 'review-circle-geometry', 'Đường tròn') + ', ' + Ls(d, 'hv10-nen-tang', 'Chuyên đề hình ôn thi vào 10') + ', ' + Ls(d, 'cylinders-and-cones', 'hình trụ, hình nón') + ', ' + Ls(d, 'spheres', 'hình cầu')) +
      row('Bài V', 'bài tối ưu, tìm giá trị lớn nhất hoặc nhỏ nhất trong một tình huống thực tế.', Ls(d, 'inequalities-and-properties', 'Bất đẳng thức') + ', ' + Ls(d, 'practice-paper-grade10-2', 'Bài 5 của Đề luyện số 2')) +
      '</ul>';
  }

  /* ---------- Sẵn sàng lên lớp 6 (Đợt 2, item 9) ---------- */
  function grade6Pack(d) {
    const ready = [
      ['g5-review-numbers-fractions', 'Em cộng, trừ, nhân, chia được phân số, kể cả khi phải quy đồng mẫu số.'],
      ['g5-review-decimals-percent', 'Em tính được với số thập phân và tìm được tỉ số phần trăm của hai số.'],
      ['g5-review-geometry-measures', 'Em đổi được đơn vị đo và tính được chu vi, diện tích, thể tích các hình đã học.'],
      ['g5-review-motion-word-problems', 'Em giải được bài chuyển động đều và bài toán có lời văn nhiều bước.']
    ];
    const plan = [
      ['Tuần 1', Ls(d, 'g5-review-numbers-fractions', 'Ôn số tự nhiên và phân số')],
      ['Tuần 2', Ls(d, 'g5-review-decimals-percent', 'Ôn số thập phân và tỉ số phần trăm')],
      ['Tuần 3', Ls(d, 'g5-review-geometry-measures', 'Ôn hình học và đo lường')],
      ['Tuần 4', Ls(d, 'g5-review-motion-word-problems', 'Ôn chuyển động đều và toán có lời văn')],
      ['Tuần 5', Ls(d, 'g5-practice-paper-1', 'Làm đề ôn số 1') + ', rồi đọc trước ' + C(d, 'g6-natural-numbers', 6, 'chương đầu của Toán 6')],
      ['Tuần 6', Ls(d, 'g5-practice-paper-2', 'Làm đề ôn số 2') + ', làm lại các câu trong ' + a(d, journeyDir(lang), 'Sổ lỗi sai', '#mistakes')]
    ];
    const puzzles = [
      ['Điền số tiếp theo của dãy: 2, 5, 10, 17, 26, …', 'Hiệu hai số liền nhau lần lượt là 3, 5, 7, 9, nên hiệu tiếp theo là 11. Số tiếp theo là 26 + 11 = 37.'],
      ['An, Bình, Chi mỗi bạn thích một loại quả khác nhau: cam, táo hoặc chanh. An không thích cam, cũng không thích chanh. Chi không thích cam. Mỗi bạn thích quả gì?', 'An không thích cam, không thích chanh, nên An thích táo. Chi không thích cam, táo đã là của An, nên Chi thích chanh. Còn lại Bình thích cam.'],
      ['Năm nay mẹ 36 tuổi, con 8 tuổi. Sau bao nhiêu năm nữa thì tuổi mẹ gấp 3 lần tuổi con?', 'Mẹ luôn hơn con 28 tuổi. Khi tuổi mẹ gấp 3 lần tuổi con, hiệu 28 tuổi bằng 2 lần tuổi con, nên con 14 tuổi. Vậy sau 14 − 8 = 6 năm nữa.'],
      ['Vừa gà vừa chó có 20 con, đếm được 56 chân. Có bao nhiêu con chó?', 'Nếu cả 20 con đều là gà thì có 40 chân, còn thiếu 16 chân. Mỗi con chó hơn con gà 2 chân, nên có 16 : 2 = 8 con chó (và 12 con gà).'],
      ['Ngày 1 tháng 6 của một năm là thứ Hai. Ngày 1 tháng 7 năm đó là thứ mấy?', 'Tháng 6 có 30 ngày, mà 30 = 4 × 7 + 2. Sau 30 ngày, thứ trong tuần tiến thêm 2 ngày, nên ngày 1/7 là thứ Tư.'],
      ['Tìm số tự nhiên nhỏ nhất chia cho 2 dư 1, chia cho 3 dư 2, chia cho 5 dư 4.', 'Thêm 1 vào số cần tìm thì được số chia hết cho cả 2, 3 và 5. Số nhỏ nhất như vậy là 30, nên số cần tìm là 29.']
    ];
    return '<section class="ec-ready" aria-labelledby="ec-ready-h"><h2 id="ec-ready-h">Em đã sẵn sàng lên lớp 6 chưa?</h2>' +
      '<p>Em làm thử 10 câu trộn từ nhiều chương của Toán 5. Câu nào sai, em xem lời giải rồi ôn lại bài tương ứng bên dưới.</p>' +
      '<p><a class="btn" href="' + practice(d, 5) + '&amp;mix=1">Làm 10 câu kiểm tra</a></p>' +
      '<ul class="ec-check">' + ready.map(([id, t]) => '<li>' + esc(t) + ' ' + Ls(d, id, 'Ôn lại') + '</li>').join('') + '</ul></section>' +
      '<section aria-labelledby="ec-summer-h"><h2 id="ec-summer-h">Kế hoạch 6 tuần trong hè</h2>' +
      '<p>Mỗi ngày em dành khoảng 20 phút, mỗi tuần nghỉ một hai ngày. Hè là để chơi nữa, nên ôn đều đặn một chút là đủ.</p>' +
      '<ol class="ec-plan">' + plan.map(([w, t]) => '<li><b>' + w + ':</b> ' + t + '</li>').join('') + '</ol></section>' +
      '<section aria-labelledby="ec-logic-h"><h2 id="ec-logic-h">Làm quen với câu hỏi tư duy</h2>' +
      '<p>Bài khảo sát của một số trường có phần tư duy logic. Đây là sáu câu Lemonmath soạn để em làm quen. Em thử tự làm trước, rồi mới mở gợi ý nhé.</p>' +
      '<ol class="ec-logic">' + puzzles.map(([q, ans]) => '<li><p>' + esc(q) + '</p><details><summary>Xem cách nghĩ và đáp số</summary><p>' + esc(ans) + '</p></details></li>').join('') + '</ol></section>';
  }

  /* ---------- Mùa hè nối cấp (Đợt 3, item 12) ---------- */
  function bridge(x, d) {
    if (x.id === 'vao-10') {
      return '<section class="ec-bridge" aria-labelledby="ec-bridge-h"><h2 id="ec-bridge-h">Thi xong rồi: mùa hè nối sang lớp 10</h2>' +
        '<p>Lớp 10 bắt đầu bằng những thứ khá mới: mệnh đề, tập hợp, rồi bất phương trình hai ẩn. Đọc trước một chút trong hè giúp bạn vào năm học nhẹ nhàng hơn.</p><ul>' +
        '<li>' + C(d, 'statements-sets', 10, 'Mệnh đề và tập hợp') + ': chương đầu tiên của Toán 10.</li>' +
        '<li>' + C(d, 'linear-inequalities', 10, 'Bất phương trình và hệ bất phương trình bậc nhất hai ẩn') + ': nối tiếp phần phương trình, hệ phương trình lớp 9.</li>' +
        '<li>' + C(d, 'functions-quadratics', 10, 'Hàm số, đồ thị và ứng dụng') + ': mở rộng từ parabol y = ax² đã học.</li></ul></section>';
    }
    if (x.id === 'tot-nghiep') {
      return '<section class="ec-bridge" aria-labelledby="ec-bridge-h"><h2 id="ec-bridge-h">Thi xong rồi: mùa hè trước năm nhất đại học</h2>' +
        '<p>Nhiều ngành học Giải tích và Đại số tuyến tính ngay học kì đầu. Ôn lại vài phần nền trong hè giúp bạn bắt nhịp nhanh hơn.</p><ul>' +
        '<li>' + C(d, 'limits', 11, 'Giới hạn và hàm số liên tục') + ': nền móng của Giải tích ở đại học.</li>' +
        '<li>' + Ls(d, 'review-functions-derivatives', 'Đạo hàm và khảo sát hàm số') + ', ' + Ls(d, 'review-integrals', 'nguyên hàm và tích phân') + ': học lại cho thật chắc, vì năm nhất dùng hằng ngày.</li>' +
        '<li>' + a(d, 'vi/tu-dien-toan', 'Từ điển Toán Việt – Anh') + ' và ' + a(d, px.join(hub, 'ap-calculus'), 'AP Calculus') + ': nếu bạn học chương trình dạy bằng tiếng Anh, đây là cách làm quen thuật ngữ.</li></ul></section>';
    }
    return '';
  }

  function corner(x) {
    const d = dirOf(x), ch = chapterOf(x);
    let main = countBox(x) + todayBox(x, d) + dailyBox(x, d);
    if (x.id === 'vao-10') main += provinceCards(d);
    if (x.id === 'tot-nghiep') {
      main += calculator() + tnTopics(d) +
        '<section aria-labelledby="ec-tn-h"><h2 id="ec-tn-h">Đề và cách làm bài</h2><ul>' +
        '<li>' + a(d, lessonDir(lang, lessonAt('exam-format-strategy')), 'Cấu trúc đề thi và cách làm bài') + ': ba phần, cách tính điểm, cách ghi đáp số vào 4 ô.</li>' +
        '<li><a href="' + mock(d, 'tot-nghiep-thpt') + '">Đề thi thử tốt nghiệp THPT</a>: 22 câu, 90 phút, bấm giờ, chấm ngay, mỗi lần làm là một đề mới.</li>' +
        '<li><a href="' + kho(d, '').replace('dot=vao-10', 'dot=tn') + '">Đề tốt nghiệp và đề thi thử của các trường, các Sở</a> trong Kho đề thi.</li>' +
        '<li>' + a(d, px.join(hub, 'danh-gia-nang-luc'), 'Các kì thi đánh giá năng lực và tư duy') + ', nếu bạn xét tuyển đại học bằng các kì thi này.</li></ul>' +
        '<p class="ec-small">Từ năm 2027, nơi nào đủ điều kiện sẽ tổ chức thi trên máy tính, song song với thi trên giấy; đề thi trên máy tính rút từ ngân hàng câu hỏi lớn và có cùng nội dung với đề giấy (' + ext(SRC.computer) + '). Cách làm bài và cách tính điểm không đổi, nên các đề luyện ở đây vẫn dùng được. Ở đề thi thử, bạn bật ô <b>Làm như thi trên máy tính</b> để tập đọc và trả lời từng câu trên màn hình.</p></section>';
    }
    if (x.id === 'lop-6') {
      main += '<section aria-labelledby="ec-g6-h"><h2 id="ec-g6-h">Dành cho bố mẹ: khảo sát vào lớp 6</h2>' +
        '<p>Phần lớn các con vào lớp 6 theo tuyến, không phải thi. Một số trường THCS tổ chức khảo sát riêng. Năm 2026, năm trường ở TP.HCM khảo sát cùng ngày 1/7: bài 90 phút có trắc nghiệm và tự luận, gồm Toán, tư duy logic, đọc hiểu và tiếng Anh (' + ext(SRC.grade6) + ').</p>' +
        '<p>Các bài ôn trên trang này giúp con vững phần Toán. Bố mẹ có thể cùng con làm một đề luyện vào cuối tuần, rồi cùng đọc lời giải những câu con còn vướng.</p></section>' + grade6Pack(d);
    }
    main += bridge(x, d) + chapterList(x, d) +
      '<p class="ec-last">' + a(d, px.join(d, 'tuan-cuoi'), (x.id === 'lop-6' ? 'Tuần cuối trước khi lên lớp 6' : 'Tuần cuối và ngày thi') + ': những việc cần nhớ →') + '</p>';
    const body = '<nav class="crumbs" aria-label="Đường dẫn"><a href="' + relDir(d, homeDir(lang)) + '">Trang chủ</a><span aria-hidden="true">›</span><a href="' + relDir(d, hub) + '">Ôn thi</a></nav>\n' +
      '<header class="gradehead"><div><p class="eyebrow">Góc ôn thi · ' + esc(x.card) + '</p><h1>' + esc(x.name) + '</h1><p class="lead">' + esc(x.lead) + '</p></div></header>\n' +
      main + clientData(x, d);
    put(lang, d, null, shell({
      lang, dir: d, altDir: examsDir('en'), noHreflang: true, title: seoTitle(x.name + ': đếm ngược, việc mỗi ngày'), description: x.description, body, level: 'exam',
      styles: ['assets/exam-corner.css'], scripts: ['assets/exam-corner.js'],
      jsonld: [crumbLD([{ name: 'Trang chủ', url: abs(homeDir(lang)) }, { name: 'Ôn thi', url: abs(hub) }, { name: x.name, url: abs(d) }])]
    }), modified);
    lastWeek(x, ch);
  }

  /* ---------- the printable last-week page ---------- */
  function lastWeek(x) {
    const d = px.join(dirOf(x), 'tuan-cuoi');
    const L = (id, text) => a(d, lessonDir(lang, lessonAt(id)), text);
    const pack = {
      'vao-10': {
        title: 'Tuần cuối và ngày thi vào lớp 10',
        lead: 'Một trang gọn để bạn in và dán ở góc học tập. Bảy ngày cuối không dành cho dạng mới mà để giữ sức và làm chắc phần bạn đã có.',
        time: ['Năm phút đầu đọc lướt cả đề, đánh dấu bài chắc chắn làm được.', 'Làm các bài quen trước: thống kê, rút gọn biểu thức, giải phương trình và hệ.', 'Bài hình: vẽ hình to, rõ, đúng giả thiết trước khi chứng minh. Ý khó nhất để sau cùng.', 'Bài tối ưu hoặc bài thực tế cuối đề: viết được bước nào, ghi bước đó.', 'Mười phút cuối: đọc lại câu hỏi từng ý và soát kết luận, đơn vị.'],
        slips: ['Quên điều kiện xác định khi rút gọn biểu thức chứa căn.', 'Dùng định lí Viète mà chưa kiểm tra phương trình có nghiệm.', 'Đặt ẩn nhưng không nêu điều kiện, rồi quên đối chiếu nghiệm với điều kiện.', 'Giải ra nghiệm mà không trả lời đúng câu hỏi của bài toán thực tế.', 'Thiếu đơn vị, hoặc làm tròn sai so với yêu cầu của đề.', 'Vẽ hình nhỏ, sai giả thiết, nên nhìn nhầm quan hệ.', 'Chép sai số hay dấu khi chuyển từ nháp vào bài.', 'Bỏ trống cả bài khi chỉ vướng một ý, dù các ý trước làm được.'],
        more: [L('exam-day-strategy', 'Chiến thuật trong phòng thi'), L('calm-under-pressure', 'Giữ bình tĩnh: giấc ngủ, căng thẳng và phong độ')],
        bring: 'Giấy tờ, phiếu dự thi theo hướng dẫn của Sở; bút, thước kẻ, compa, êke, bút chì và tẩy; máy tính cầm tay không có chức năng soạn thảo văn bản và không có thẻ nhớ (thay pin nếu cần). Không mang điện thoại hay đồng hồ thông minh vào phòng thi.'
      },
      'tot-nghiep': {
        title: 'Tuần cuối và ngày thi tốt nghiệp THPT',
        lead: 'Một trang gọn để bạn in và dán ở góc học tập. Bảy ngày cuối không dành cho dạng mới mà để giữ sức và làm chắc phần bạn đã có.',
        time: ['Phần I trước, không bỏ trống câu nào vì chọn sai không bị trừ điểm.', 'Phần II: đọc kĩ phần dẫn chung, tính sẵn những gì dùng nhiều lần, xét từng ý độc lập.', 'Phần III: làm tròn đúng yêu cầu ở bước cuối; mỗi dấu trừ, dấu phẩy chiếm một ô.', 'Câu nào quá ba phút chưa ra hướng, đánh dấu rồi đi tiếp, lượt hai quay lại.', 'Mười phút cuối: soát phiếu, mã đề và những câu còn trống.'],
        slips: ['Ghi đáp số Phần III quá 4 kí tự, hoặc quên làm tròn theo đề.', 'Làm tròn ở bước giữa, khiến kết quả cuối lệch.', 'Đọc lướt chữ nhỏ ở câu đúng/sai: "phân biệt", "trên khoảng", "lớn nhất", đơn vị.', 'Nhầm giá trị cực đại với điểm cực đại.', 'Tìm giá trị lớn nhất mà quên xét hai đầu mút của đoạn.', 'Quên điều kiện của logarit hoặc mẫu số.', 'Tô phiếu sai, tẩy chưa sạch khi đổi đáp án.', 'Dành quá nhiều thời gian cho một câu khó ở Phần III.'],
        more: [L('exam-format-strategy', 'Cấu trúc đề thi và cách làm bài'), L('exam-day-strategy', 'Chiến thuật trong phòng thi'), L('calm-under-pressure', 'Giữ bình tĩnh: giấc ngủ, căng thẳng và phong độ')],
        bring: 'Căn cước hoặc hộ chiếu cùng giấy báo dự thi; bút, thước kẻ, êke, bút chì đen và tẩy để tô phiếu; máy tính cầm tay không có chức năng soạn thảo văn bản và không có thẻ nhớ. Điện thoại, đồng hồ thông minh, tai nghe và mọi thiết bị lưu, truyền thông tin đều bị cấm (theo quy chế năm 2026, ' + ext(SRC.rules) + '; hãy xem lại hướng dẫn của năm 2027).'
      },
      'lop-6': {
        title: 'Tuần cuối trước khi lên lớp 6',
        lead: 'Một trang để em và bố mẹ cùng đọc trong những ngày cuối. Mình ôn nhẹ điều đã học và giữ lòng thật thoải mái nhé.',
        time: ['Đọc kĩ đề, gạch chân điều đề hỏi.', 'Làm câu dễ trước, câu khó để sau.', 'Viết phép tính và đơn vị đầy đủ.', 'Còn thời gian thì thử lại kết quả bằng một phép tính ngược.'],
        slips: ['Quên đổi về cùng đơn vị trước khi tính.', 'Nhầm chu vi với diện tích.', 'Đặt dấu phẩy sai khi nhân, chia số thập phân.', 'Quên quy đồng mẫu số trước khi cộng, trừ phân số.', 'Trong bài chuyển động, nhầm thời gian đi với giờ đến.', 'Trả lời thiếu, không ghi đáp số.'],
        more: [a(d, journeyDir(lang), 'Sổ lỗi sai', '#mistakes')],
        bring: 'Nếu em dự khảo sát vào trường THCS, bố mẹ đọc kĩ thông báo của trường về giờ có mặt, giấy tờ và đồ dùng được mang.'
      }
    }[x.id];
    const list = (items, tag = 'ul') => '<' + tag + '>' + items.map((t) => '<li>' + t + '</li>').join('') + '</' + tag + '>';
    const you = x.you;
    const body = '<nav class="crumbs" aria-label="Đường dẫn"><a href="' + relDir(d, homeDir(lang)) + '">Trang chủ</a><span aria-hidden="true">›</span><a href="' + relDir(d, hub) + '">Ôn thi</a><span aria-hidden="true">›</span><a href="' + relDir(d, dirOf(x)) + '">' + esc(x.name) + '</a></nav>\n' +
      '<header class="gradehead"><div><p class="eyebrow">Góc ôn thi · ' + esc(x.card) + '</p><h1>' + esc(pack.title) + '</h1><p class="lead">' + esc(pack.lead) + '</p></div></header>\n' +
      pageActions(lang, d) +
      '<div class="prose ec-print">' +
      '<h2>Bảy ngày cuối</h2>' + list([
        'Mỗi ngày làm lại vài câu trong ' + a(d, journeyDir(lang), 'Sổ lỗi sai', '#mistakes') + ' và đọc lại công thức, thay vì học dạng mới.',
        x.id === 'lop-6' ? 'Làm một đề luyện vào cuối tuần, cùng bố mẹ đọc lời giải những câu còn vướng.' : 'Ba hoặc bốn ngày trước kì thi, làm một đề bấm giờ đúng vào khung giờ thi thật, để cơ thể quen nhịp.',
        'Ngủ đủ và đi ngủ cùng một giờ mỗi tối. Chuyên gia khuyên ngủ trước 23 giờ 30 và học từng quãng ngắn, chẳng hạn 25 phút học, 5 phút nghỉ (' + ext(SRC.stress) + ').',
        'So sánh mình với bạn khác chỉ làm thêm lo. Hãy so ' + you + ' của hôm nay với ' + you + ' của tháng trước.'
      ]) +
      '<h2>Tối hôm trước</h2>' + list([pack.bring, 'Xem trước đường đi và giờ có mặt. Đặt báo thức sớm hơn bình thường một chút.', 'Đọc lướt bảng công thức rồi đi ngủ, không thức khuya ôn thêm.']) +
      '<h2>Trong phòng thi</h2>' + list(pack.time, 'ol') +
      '<h2>Những lỗi hay mất điểm oan</h2>' + list(pack.slips) +
      '<h2>Dành cho bố mẹ</h2>' + list([
        'Lo lắng của bố mẹ dễ truyền sang con. Thay vì hỏi về điểm, bố mẹ hỏi con hôm nay có mệt không, cần gì.',
        'Bữa ăn quen thuộc, giấc ngủ đủ và một góc học yên tĩnh giúp con giữ sức trong những ngày cuối.',
        'Tránh so sánh con với anh chị hay bạn bè. Một lời ghi nhận nỗ lực có sức nặng hơn nhiều lời nhắc nhở.'
      ]) +
      '<h2>Đọc kĩ hơn</h2>' + list(pack.more) +
      '<p class="ec-small">Thông tin kiểm tra ngày ' + CHECKED + '. Quy chế và hướng dẫn có thể thay đổi theo năm, hãy đọc thông báo chính thức gần ngày thi.</p></div>';
    put(lang, d, null, shell({
      lang, dir: d, altDir: examsDir('en'), noHreflang: true, title: seoTitle(pack.title), description: clipText(pack.lead), body, level: 'exam',
      styles: ['assets/exam-corner.css'],
      jsonld: [crumbLD([{ name: 'Trang chủ', url: abs(homeDir(lang)) }, { name: 'Ôn thi', url: abs(hub) }, { name: x.name, url: abs(dirOf(x)) }, { name: pack.title, url: abs(d) }])]
    }), modified);
  }

  EXAMS.forEach(corner);
};

function clipText(s) { return s.length <= 160 ? s : s.slice(0, 157).replace(/\s+\S*$/, '') + '…'; }

/* The three cards at the top of the Vietnamese exams page, and the line on each exam chapter page. */
module.exports.hubCards = function hubCards(d, relDir, esc, examsDir) {
  return '<section class="level lvl-exam ec-hub" aria-labelledby="ec-hub-h"><div class="level-head"><h2 id="ec-hub-h">Góc ôn thi cuối cấp</h2>' +
    '<p>Đếm ngược đến ngày thi, việc nên làm mỗi ngày và trang tuần cuối để in.</p></div><div class="cards">' +
    EXAMS.map((x) => '<a class="card" href="' + relDir(d, px.join(examsDir('vi'), x.slug)) + '"><span class="card-num">' + esc(x.card) + '</span><h3>' + esc(x.short) + ' →</h3>' +
      '<p>' + esc(x.id === 'vao-10' ? 'Đề theo từng tỉnh, đề tự luận tự chấm, đề năm 2026 của các Sở.' : x.id === 'tot-nghiep' ? 'Dự kiến thi 11–12/6/2027. Tính điểm mục tiêu theo ba phần của đề.' : 'Ôn trọng tâm tiểu học, lời khuyên cho bố mẹ về khảo sát vào lớp 6.') + '</p></a>').join('') +
    '</div></section>';
};

module.exports.chapterLink = function chapterLink(chapterId, d, relDir, esc, examsDir) {
  const x = EXAMS.find((e) => e.chapter === chapterId);
  if (!x) return '';
  return '<p class="ec-chapter-link"><a href="' + relDir(d, px.join(examsDir('vi'), x.slug)) + '">⏳ ' + esc('Góc ' + x.name.charAt(0).toLowerCase() + x.name.slice(1)) + ': đếm ngược, việc mỗi ngày' + (x.id === 'vao-10' ? ', đề theo tỉnh' : '') + ' →</a></p>';
};

module.exports.EXAMS = EXAMS;
module.exports.provinces = provinces;
