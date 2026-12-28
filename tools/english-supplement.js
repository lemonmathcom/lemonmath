'use strict';

const { localize } = require('./question-bank-english');
const id = q => q.code + '#' + q.anchor;

// Match by the stable ID used by saved drafts. Translation must not change the
// selection, grade or order of any existing question in the English bank.
function supplement(vi, core) {
  const old = new Set(core.questions.map(id));
  const questions = vi.questions.filter(q => !old.has(id(q)));
  if (old.size !== core.questions.length || old.size + questions.length !== vi.questions.length)
    throw Error('The English bank has duplicate or unmatched IDs');
  return { papers: Object.fromEntries(questions.map(q => [q.code, vi.papers[q.code]])), questions };
}

function volumeName(name) {
  return name.replace(/^SBT Toán /, 'Maths Workbook, Grade ').replace(/^SGK Toán /, 'Maths Textbook, Grade ')
    .replace('Cánh diều', 'Canh Dieu').replace('Kết nối tri thức', 'Ket Noi Tri Thuc')
    .replace('Chân trời sáng tạo', 'Chan Troi Sang Tao').replace('Tập ', 'Volume ');
}

function complete(vi, core) {
  const source = supplement(vi, core);
  const entries = { ...require('../data/hk5-english.json'), ...require('../data/question-bank-english.json').entries, ...require('../data/english-supplement.json') };
  const translated = localize(source, { entries });
  const books = vi.books.map(b => ({ ...b, name: volumeName(b.name),
    url: b.url.replace('/vi/ngan-hang-cau-hoi/', '/question-bank/') }));
  const volumes = new Map(books.map(b => [b.id, b]));
  const lessons = { ...core.lessons }, papers = { ...core.papers, ...translated.papers };
  for (const [i, q] of translated.questions.entries()) {
    const original = source.questions[i];
    // The seven original papers have no /resources/ equivalent.
    if (original.sourceHref?.startsWith('/vi/tai-lieu/')) q.sourceHref = original.sourceHref;
    if (q.type === 'mc') q.answers = original.answers;
    if (q.type === 'tf') {
      const key = original.answers[0].replace(/Đúng|Sai|\bS\b|Đ/g, s => s.startsWith('Đ') ? 'True' : 'False');
      q.answers = [key];
      if (q.answerHtml) q.answerHtml = '<p>' + key + '</p>';
    }
    if (q.type === 'sa' && /^-?\d+(?:[,.]\d+)?$/.test(original.answers[0])) q.answers = original.answers;
    if (q.book) {
      const b = volumes.get(q.book);
      q.sourceHref = b.url;
      q.originalSource = 'Practice question · ' + b.name;
      papers[q.code] = b.name;
      const lesson = q.tags[0].lesson;
      const title = q.title.replace(/^Question \d+\s*·\s*/, '');
      lessons[lesson] = { title: { en: title + ' · ' + b.name },
        links: { en: b.url + '&bai=' + encodeURIComponent(lesson) } };
    }
    for (const tag of q.tags) {
      if (!lessons[tag.lesson]?.title.en || !lessons[tag.lesson]?.links.en)
        throw Error('No English lesson for ' + id(q) + ': ' + tag.lesson);
    }
  }
  const questions = core.questions.concat(translated.questions);
  const ids = new Map(questions.map(q => [id(q), q]));
  if (ids.size !== questions.length) throw Error('Repeated question ID in the English bank');
  for (const q of vi.questions) {
    const en = ids.get(id(q));
    if (!en || en.grade !== q.grade || en.type !== q.type || en.options.length !== q.options.length)
      throw Error('Question mismatch: ' + id(q));
  }
  return { ...core, books, lessons, papers, questions, counts: { ...vi.counts, questions: questions.length } };
}

module.exports = { supplement, complete };
