'use strict';

const { esc } = require('./render.js');

function catalogFilters(lang, T, archive) {
  const vi = lang === 'vi';
  const labels = (v, e) => vi ? v : e;
  const types = {
    ...T.types,
    'phieu-bai-tap': labels('Phiếu bài tập', 'Practice worksheets'),
    'chuyen-de': labels('Chuyên đề và đề cương', 'Topics and guides'),
    'giao-an-bai-giang': labels('Giáo án và bài giảng', 'Lesson plans and lectures'),
    'ke-hoach-day-hoc': labels('Kế hoạch dạy học', 'Curriculum plans'),
    'sach-tham-khao': labels('Sách', 'Books'),
    'tai-lieu-khac': labels('Tài liệu khác', 'Other resources')
  };
  const periods = vi ? {
    gk1: 'Giữa HK1', ck1: 'Cuối HK1', gk2: 'Giữa HK2', ck2: 'Cuối HK2',
    'vao-10': 'Thi vào 10', tn: 'Tốt nghiệp THPT', hsg: 'Học sinh giỏi',
    start: 'Đầu năm', assessment: 'Khảo sát khác', topic: 'Theo bài hoặc chuyên đề'
  } : { ...T.periods, 'vao-10': 'Grade 10 entrance', tn: 'Graduation exam', hsg: 'Maths competitions' };
  const grades = { 0: labels('Dùng chung', 'Multiple grades') };
  for (let i = 1; i <= 12; i++) grades[i] = T.gradeName(i);
  const groups = vi
    ? { de: 'Đề thi và đề luyện', phieu: 'Phiếu bài tập', cd: 'Chuyên đề và đề cương', gv: 'Giáo án và kế hoạch', sach: 'Sách' }
    : { de: 'Exams and practice tests', phieu: 'Worksheets', cd: 'Topics and guides', gv: 'Teaching resources', sach: 'Books' };
  // Lesson plans, teaching plans and books left the library on 17/12/2026 (owner: "Gỡ hết và xóa bỏ"): a filter with
  // nothing behind it is not offered.
  const present = new Set((archive || []).map((row) => row[1]));
  ['giao-an-bai-giang', 'ke-hoach-day-hoc', 'sach-tham-khao'].forEach((k) => { if (!present.has(k)) delete types[k]; });
  if (!present.has('giao-an-bai-giang') && !present.has('ke-hoach-day-hoc')) delete groups.gv;
  if (!present.has('sach-tham-khao')) delete groups.sach;
  const buttons = (key, map) => Object.entries(map).map(([id, label]) =>
    `<button type="button" data-pick="${key}" value="${id}" aria-pressed="false" aria-controls="library-results">${esc(label)}</button>`).join('');
  const select = (label, name, options) => `<label>${esc(label)}<select name="${name}" aria-controls="library-results">
    <option value="">${labels('Tất cả', 'All')}</option>${Object.entries(options).map(([key, value]) =>
      `<option value="${key}">${esc(value)}</option>`).join('')}</select></label>`;
  const levels = [[labels('Tiểu học', 'Primary'), 1, 5], [labels('THCS', 'Middle'), 6, 9], [labels('THPT', 'High'), 10, 12]];
  const levelRows = levels.map(([name, from, to]) =>
    `<div class="lc-level"><span>${name}</span>${Array.from({ length: to - from + 1 }, (_, i) =>
      `<button type="button" data-pick="lop" aria-label="${grades[from+i]}" aria-pressed="false" value="${from+i}">${from+i}</button>`).join('')}</div>`).join('');
  const json = JSON.stringify({ archive, grades, groups, types, periods }).replaceAll('<', '\\u003c');
  return `<script type="application/json" id="library-data">${json}</script>
  <form id="library-catalog" class="library-filters" aria-label="${T.filters}" inert>
    <label class="library-search">${labels('Tìm trong thư viện', 'Search the library')}
      <input name="q" type="search" aria-controls="library-results" placeholder="${labels('Ví dụ: vectơ, giữa HK1 lớp 8, đề vào 10', 'Topic, school, year or exam')}">
    </label>
    <div class="lc-quick">${buttons('dot', Object.fromEntries(['vao-10','tn','hsg'].map(k => [k, periods[k]])))}</div>
    <div class="lc-choice" hidden data-choice>${labels('Bạn cần tìm loại đề nào?', 'Which papers do you need?')}
      <button type="button" data-intent="grade">${labels('Kiểm tra Toán lớp 10', 'Grade 10 tests')}</button>
      <button type="button" data-intent="exam">${periods['vao-10']}</button>
    </div>
    <fieldset><legend>${labels('Theo lớp', 'By grade')}</legend>${levelRows}${buttons('lop', { 0: grades[0] })}</fieldset>
    <fieldset><legend>${labels('Theo loại tài liệu', 'By resource type')}</legend><div class="lc-groups">${buttons('nhom', groups)}</div></fieldset>
    <div class="lc-controls">
      ${select(labels('Kì thi và thời điểm', 'Exam or period'), 'dot', periods)}
      ${select(labels('Loại cụ thể', 'Specific type'), 'loai', types)}
      ${select(labels('Định dạng', 'Format'), 'dinhdang', { PDF:'PDF', Word:'Word', web:labels('Trang web','Web page') })}
      <button class="btn btn-ghost" type="reset">${T.clear}</button>
    </div>
    <div class="lc-active" aria-label="${T.filters}"></div>
  </form>`;
}

module.exports = { catalogFilters };
