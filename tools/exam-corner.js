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
    lead: 'Chọn tỉnh, thành nơi bạn thi để xem đề thi trông thế nào, còn bao nhiêu ngày và hôm nay nên ôn gì.',
    description: 'Góc ôn thi vào lớp 10 môn Toán: cấu trúc đề theo từng tỉnh, đếm ngược đến ngày thi, việc nên làm mỗi ngày, đề tự luận tự chấm theo barem.',
    noDate: 'Lịch thi năm 2027 chưa được công bố. Chọn tỉnh, thành hoặc nhập ngày thi khi Sở công bố.'
  },
  {
    id: 'tot-nghiep', slug: 'tot-nghiep-thpt', grade: 12, chapter: 'exam-prep-thpt', you: 'bạn',
    name: 'Ôn thi tốt nghiệp THPT', short: 'Thi tốt nghiệp THPT', card: 'Lớp 12',
    lead: 'Còn bao nhiêu ngày, hôm nay nên ôn gì, và muốn đạt điểm mục tiêu thì cần làm đúng bao nhiêu câu ở mỗi phần.',
    description: 'Góc ôn thi tốt nghiệp THPT môn Toán 2027: đếm ngược đến ngày thi dự kiến 11/6/2027, việc nên làm mỗi ngày, tính điểm theo ba phần của đề.',
    date: '2027-06-11',
    dateNote: 'Ngày thi dự kiến 11–12/6/2027 theo Bộ GD&ĐT (' + linkText(SRC.tn2027) + ').'
  },
  {
    id: 'lop-6', slug: 'len-lop-6', grade: 5, chapter: 'g5-ready-for-grade6', you: 'em',
    name: 'Sẵn sàng lên lớp 6', short: 'Lên lớp 6', card: 'Lớp 5',
    lead: 'Em ôn lại những gì quan trọng nhất của tiểu học, để bước vào lớp 6 thật vững vàng và tự tin.',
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
      last: relDir(d, px.join(dirOf(x), 'tuan-cuoi'))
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
        '<ul><li><a href="' + essay(d, 'ha-noi') + '">Đề tự luận theo mẫu Hà Nội, tự chấm theo barem</a></li>',
      'TP.HCM': '<p>Năm 2026, TP.HCM thi ngày 1–2/6, môn Toán làm bài 120 phút theo cấu trúc tự luận Sở công bố (' + ext(SRC.hcmDate) + ', ' + ext(SRC.hcmFormat) + '). ' +
        'Thành phố dự kiến xét tuyển ở một số khu vực đủ điều kiện từ năm học 2027–2028 (' + ext(SRC.hcmAdmit) + ').</p>' +
        '<ul><li><a href="' + essay(d, 'tp-hcm') + '">Đề tự luận theo mẫu TP.HCM, tự chấm theo barem</a></li>',
      'Hải Phòng': '<p>Hải Phòng giữ hình thức thi tuyển vào lớp 10 cho năm học 2027–2028 (' + ext(SRC.hp2027) + '). ' +
        'Đề thi thử trên Lemonmath theo ' + ext(SRC.hpFormat) + ', 22 câu trong 90 phút, chấm ngay khi nộp.</p>' +
        '<ul><li><a href="' + mock(d, 'vao-10-hai-phong') + '">Đề thi thử vào 10 Hải Phòng, bấm giờ và chấm điểm</a></li>'
    };
    const cards = PROV.map((p) => {
      const papers = '<li><a href="' + kho(d, p.query) + '">Đề năm 2026–2027 của Sở ' + esc(p.name) + ' trong Kho đề thi</a> <small>(' + p.papers + ' đề' + (p.special ? ', có đề chuyên' : '') + ')</small></li>';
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

  function corner(x) {
    const d = dirOf(x), ch = chapterOf(x);
    let main = countBox(x) + todayBox(x, d);
    if (x.id === 'vao-10') main += provinceCards(d);
    if (x.id === 'tot-nghiep') {
      main += calculator() +
        '<section aria-labelledby="ec-tn-h"><h2 id="ec-tn-h">Đề và cách làm bài</h2><ul>' +
        '<li>' + a(d, lessonDir(lang, lessonAt('exam-format-strategy')), 'Cấu trúc đề thi và cách làm bài') + ': ba phần, cách tính điểm, cách ghi đáp số vào 4 ô.</li>' +
        '<li><a href="' + mock(d, 'tot-nghiep-thpt') + '">Đề thi thử tốt nghiệp THPT</a>: 22 câu, 90 phút, bấm giờ, chấm ngay, mỗi lần làm là một đề mới.</li>' +
        '<li><a href="' + kho(d, '').replace('dot=vao-10', 'dot=tn') + '">Đề tốt nghiệp và đề thi thử của các trường, các Sở</a> trong Kho đề thi.</li>' +
        '<li>' + a(d, px.join(hub, 'danh-gia-nang-luc'), 'Các kì thi đánh giá năng lực và tư duy') + ', nếu bạn xét tuyển đại học bằng các kì thi này.</li></ul>' +
        '<p class="ec-small">Từ năm 2027, nơi nào đủ điều kiện sẽ tổ chức thi trên máy tính, song song với thi trên giấy; đề thi trên máy tính rút từ ngân hàng câu hỏi lớn và có cùng nội dung với đề giấy (' + ext(SRC.computer) + '). Cách làm bài và cách tính điểm không đổi, nên các đề luyện ở đây vẫn dùng được.</p></section>';
    }
    if (x.id === 'lop-6') {
      main += '<section aria-labelledby="ec-g6-h"><h2 id="ec-g6-h">Dành cho bố mẹ: khảo sát vào lớp 6</h2>' +
        '<p>Phần lớn các con vào lớp 6 theo tuyến, không phải thi. Một số trường THCS tổ chức khảo sát riêng. Năm 2026, năm trường ở TP.HCM khảo sát cùng ngày 1/7: bài 90 phút có trắc nghiệm và tự luận, gồm Toán, tư duy logic, đọc hiểu và tiếng Anh (' + ext(SRC.grade6) + ').</p>' +
        '<p>Các bài ôn trên trang này giúp con vững phần Toán. Bố mẹ có thể cùng con làm một đề luyện vào cuối tuần, rồi cùng đọc lời giải những câu con còn vướng.</p></section>';
    }
    main += chapterList(x, d) +
      '<p class="ec-last">' + a(d, px.join(d, 'tuan-cuoi'), (x.id === 'lop-6' ? 'Tuần cuối trước khi lên lớp 6' : 'Tuần cuối và ngày thi') + ': những việc cần nhớ →') + '</p>';
    const body = '<nav class="crumbs" aria-label="Đường dẫn"><a href="' + relDir(d, homeDir(lang)) + '">Trang chủ</a><span aria-hidden="true">›</span><a href="' + relDir(d, hub) + '">Ôn thi</a></nav>\n' +
      '<header class="gradehead"><div><p class="eyebrow">Góc ôn thi · ' + esc(x.card) + '</p><h1>' + esc(x.name) + '</h1><p class="lead">' + esc(x.lead) + '</p></div></header>\n' +
      main + clientData(x, d);
    put(lang, d, px.join(examsDir('en')), shell({
      lang, dir: d, altDir: examsDir('en'), title: seoTitle(x.name + ': đếm ngược, việc mỗi ngày'), description: x.description, body, level: 'exam',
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
        lead: 'Một trang để in và dán ở góc học tập. Bảy ngày cuối không phải lúc học dạng mới, mà là lúc giữ sức và làm chắc những gì bạn đã có.',
        time: ['Năm phút đầu đọc lướt cả đề, đánh dấu bài chắc chắn làm được.', 'Làm các bài quen trước: thống kê, rút gọn biểu thức, giải phương trình và hệ.', 'Bài hình: vẽ hình to, rõ, đúng giả thiết trước khi chứng minh. Ý khó nhất để sau cùng.', 'Bài tối ưu hoặc bài thực tế cuối đề: viết được bước nào, ghi bước đó.', 'Mười phút cuối: đọc lại câu hỏi từng ý và soát kết luận, đơn vị.'],
        slips: ['Quên điều kiện xác định khi rút gọn biểu thức chứa căn.', 'Dùng định lí Viète mà chưa kiểm tra phương trình có nghiệm.', 'Đặt ẩn nhưng không nêu điều kiện, rồi quên đối chiếu nghiệm với điều kiện.', 'Giải ra nghiệm mà không trả lời đúng câu hỏi của bài toán thực tế.', 'Thiếu đơn vị, hoặc làm tròn sai so với yêu cầu của đề.', 'Vẽ hình nhỏ, sai giả thiết, nên nhìn nhầm quan hệ.', 'Chép sai số hay dấu khi chuyển từ nháp vào bài.', 'Bỏ trống cả bài khi chỉ vướng một ý, dù các ý trước làm được.'],
        more: [L('exam-day-strategy', 'Chiến thuật trong phòng thi'), L('calm-under-pressure', 'Giữ bình tĩnh: giấc ngủ, căng thẳng và phong độ')],
        bring: 'Giấy tờ, phiếu dự thi theo hướng dẫn của Sở; bút, thước kẻ, compa, êke, bút chì và tẩy; máy tính cầm tay không có chức năng soạn thảo văn bản và không có thẻ nhớ (thay pin nếu cần). Không mang điện thoại hay đồng hồ thông minh vào phòng thi.'
      },
      'tot-nghiep': {
        title: 'Tuần cuối và ngày thi tốt nghiệp THPT',
        lead: 'Một trang để in và dán ở góc học tập. Bảy ngày cuối không phải lúc học dạng mới, mà là lúc giữ sức và làm chắc những gì bạn đã có.',
        time: ['Phần I trước, không bỏ trống câu nào vì chọn sai không bị trừ điểm.', 'Phần II: đọc kĩ phần dẫn chung, tính sẵn những gì dùng nhiều lần, xét từng ý độc lập.', 'Phần III: làm tròn đúng yêu cầu ở bước cuối; mỗi dấu trừ, dấu phẩy chiếm một ô.', 'Câu nào quá ba phút chưa ra hướng, đánh dấu rồi đi tiếp, lượt hai quay lại.', 'Mười phút cuối: soát phiếu, mã đề và những câu còn trống.'],
        slips: ['Ghi đáp số Phần III quá 4 kí tự, hoặc quên làm tròn theo đề.', 'Làm tròn ở bước giữa, khiến kết quả cuối lệch.', 'Đọc lướt chữ nhỏ ở câu đúng/sai: "phân biệt", "trên khoảng", "lớn nhất", đơn vị.', 'Nhầm giá trị cực đại với điểm cực đại.', 'Tìm giá trị lớn nhất mà quên xét hai đầu mút của đoạn.', 'Quên điều kiện của logarit hoặc mẫu số.', 'Tô phiếu sai, tẩy chưa sạch khi đổi đáp án.', 'Dành quá nhiều thời gian cho một câu khó ở Phần III.'],
        more: [L('exam-format-strategy', 'Cấu trúc đề thi và cách làm bài'), L('exam-day-strategy', 'Chiến thuật trong phòng thi'), L('calm-under-pressure', 'Giữ bình tĩnh: giấc ngủ, căng thẳng và phong độ')],
        bring: 'Căn cước hoặc hộ chiếu cùng giấy báo dự thi; bút, thước kẻ, êke, bút chì đen và tẩy để tô phiếu; máy tính cầm tay không có chức năng soạn thảo văn bản và không có thẻ nhớ. Điện thoại, đồng hồ thông minh, tai nghe và mọi thiết bị lưu, truyền thông tin đều bị cấm (theo quy chế năm 2026, ' + ext(SRC.rules) + '; hãy xem lại hướng dẫn của năm 2027).'
      },
      'lop-6': {
        title: 'Tuần cuối trước khi lên lớp 6',
        lead: 'Một trang để em và bố mẹ cùng đọc. Những ngày cuối, mình ôn nhẹ nhàng những gì đã học và giữ tinh thần thật thoải mái.',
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
    put(lang, d, examsDir('en'), shell({
      lang, dir: d, altDir: examsDir('en'), title: seoTitle(pack.title), description: clipText(pack.lead), body, level: 'exam',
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
