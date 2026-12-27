'use strict';
const { bank } = require('../data/on-thi-2027.json');
const figures = require('../data/hinh-2027.json');
const types = { trac_nghiem: 'mc', dung_sai: 'tf', tu_luan: 'tl', tra_loi_ngan: 'sa' };
const volumes = Object.entries(bank).flatMap(([key, rows]) =>
  [...new Set(rows.map(q => q.tap))].map(tap => {
    const q = rows[0], id = key + '-tap-' + tap;
    const name = q.sach + ' Toán ' + q.lop + ' · ' + q.bo_sach + ' · Tập ' + tap;
    return { id, name, grade: Number(q.lop), url: '/vi/ngan-hang-cau-hoi/?lop=' + q.lop + '&sach=' + id };
  })).sort((a, b) => a.grade - b.grade || a.name.localeCompare(b.name, 'vi'));

function merge(base, markup, optionMarkup) {
  const lessons = { ...base.lessons }, papers = { ...base.papers };
  const added = [], byLesson = new Map(), ids = new Set(), numbers = new Map();
  for (const [key, rows] of Object.entries(bank)) {
    rows.forEach((q, index) => {
      const book = key + '-tap-' + q.tap, code = 'sach-' + book;
      const { name, grade, url } = volumes.find(v => v.id === book);
      const anchor = q.id.toLowerCase(), type = types[q.loai];
      if (!type || ids.has(anchor)) throw Error('Check question ' + anchor);
      ids.add(anchor);
      const n = (numbers.get(book) || 0) + 1;
      numbers.set(book, n);
      papers[code] = name;
      const group = JSON.stringify([book, q.chuong, q.bai_hoc]);
      if (!byLesson.has(group)) byLesson.set(group, 'g' + grade + '/' + code + '-' + anchor);
      const lesson = byLesson.get(group);
      lessons[lesson] = { title: { vi: q.bai_hoc + ' · ' + name }, links: { vi: url + '&bai=' + encodeURIComponent(lesson) } };
      const html = value => markup(value, code, undefined, true, true);
      const img = figures[key + ':' + index] || '';
      if (q.mo_ta_hinh && !img) throw Error('Missing figure ' + anchor);
      const figure = img + (q.mo_ta_hinh ? '<details><summary>Đọc mô tả hình</summary>' + html(q.mo_ta_hinh) + '</details>' : '');
      const after = ['KNTT-SBT7-T1-0129', 'KNTT-SBT7-T1-0224', 'KNTT-SBT6-T2-0513', 'KNTT-SBT9-T1-0006'].includes(q.id) || /(?:^|\n)(?:[a-z]\) )?Vẽ biểu đồ|Em hãy vẽ tất cả|Trước khi vẽ/i.test(q.de) ||
        q.mo_ta_hinh?.includes('hình đáp án') || /^(Em hãy vẽ|Vẽ |Hãy vẽ)/i.test(q.de);
      added.push({
        code, anchor, grade, type, book, title: 'Câu ' + n + ' · ' + q.bai_hoc,
        sourceKind: 'book', originalSource: 'Câu tương tự · ' + name, sourceHref: url,
        tags: [{ lesson, marker: 'Câu tương tự', skill: q.chuong, levels: [q.muc_do] }],
        prompt: html(q.de) + (after ? '' : figure),
        options: (q.lua_chon || []).map(o => optionMarkup(o.replace(/^[A-D][.)]\s*/, ''), code, undefined, true, true)),
        answers: [q.dap_an], answerHtml: type === 'mc' ? '' : html(q.dap_an),
        explanation: (after ? figure : '') + html(q.loi_giai)
      });
    });
  }
  const questions = base.questions.concat(added);
  return { ...base, books: volumes, questions, lessons, papers,
    counts: { ...base.counts, questions: questions.length, bookQuestions: added.length, lessons: Object.keys(lessons).length } };
}
// Book exercises embed statements in the stem. Only the four-part format
// can be graded automatically. Preserve other formats as written responses.
function forTest(q, markup, optionMarkup) {
  if (q.type !== 'tf' || q.options.length) return q;
  // Keep non-standard sets (including five statements) intact for written marking.
  if (/\be\)/.test(q.answers[0])) return { ...q, type: 'tl' };
  if (q.language === 'en') {
    const parts = q.prompt.split(/<p>[a-d]\)\s*/);
    const answers = [...q.answers[0].matchAll(/([a-d])\)\s*(True|False)/gi)];
    if (parts.length !== 5 || answers.map(m => m[1]).join('') !== 'abcd') return { ...q, type: 'tl' };
    const options = parts.slice(1).map(p => p.split('</p>')[0]);
    const suffix = parts[4].slice(parts[4].indexOf('</p>') + 4);
    return { ...q, prompt: parts[0] + suffix, options,
      answers: [answers.map(m => /^T/i.test(m[2]) ? 'T' : 'F').join('')] };
  }
  const source = statements.get(q.anchor);
  const parts = source?.split(/\n\s*[a-d]\)\s*/);
  const keys = [...q.answers[0].matchAll(/([a-d])\)\s*(Đúng|Sai|Đ|S)/gi)];
  if (parts?.length !== 5 || keys.map(m => m[1]).join('') !== 'abcd') return { ...q, type: 'tl' };
  const stem = markup(source, q.code, undefined, true, true);
  if (!q.prompt.startsWith(stem)) return { ...q, type: 'tl' };
  return { ...q, prompt: markup(parts[0], q.code, undefined, true, true) + q.prompt.slice(stem.length),
    options: parts.slice(1).map(s => optionMarkup(s, q.code, undefined, true, true)),
    answers: [keys.map(m => /^Đ/i.test(m[2]) ? 'T' : 'F').join('')] };
}
const statements = new Map(Object.values(bank).flat().filter(q => q.loai === 'dung_sai').map(q => [q.id.toLowerCase(), q.de]));

// Append chapters so that existing test references retain their file numbers.
function chapters(questions, lang = 'vi', books = volumes) {
  const byChapter = new Map(), seen = new Set();
  for (const q of questions) {
    if (q.sourceKind !== 'book') continue;
    const { lesson, skill } = q.tags[0];
    if (seen.has(lesson)) continue;
    seen.add(lesson);
    const key = JSON.stringify([q.book, skill]);
    const volume = books.find(v => v.id === q.book);
    if (!byChapter.has(key)) byChapter.set(key, {
      grade: q.grade, id: 'sach-' + q.anchor, [lang]: volume.name + ' · ' + skill, lessons: []
    });
    byChapter.get(key).lessons.push({ id: lesson.split('/')[1], content: { [lang]: { meta: {
      title: q.title.replace(/^(?:Câu|Question) \d+ · /, '')
    } } } });
  }
  return [...byChapter.values()];
}
module.exports = { volumes, merge, forTest, chapters };
