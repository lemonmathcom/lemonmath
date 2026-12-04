'use strict';

const { esc } = require('./render.js');
const papers = require('../data/exam-mock-vietnam.json');

const WORDS = {
  vi: {
    title: 'Đề thi thử Toán', paper: (exam) => 'Đề thi thử Toán · ' + exam,
    time: (minutes) => minutes + ' phút', answers: 'Bảng đáp án', solutions: 'Lời giải chi tiết',
    lead: 'Chọn kỳ thi để làm thử phần Toán. Bảng đáp án và lời giải nằm cuối mỗi đề.',
    jump: 'Đến bảng đáp án', dataset: (first, last) => 'Dữ kiện dùng cho câu ' + first + '–' + last
  },
  en: {
    title: 'Maths mock exams', paper: (exam) => 'Maths mock exam · ' + exam,
    time: (minutes) => minutes + ' minutes', answers: 'Answer key', solutions: 'Worked solutions',
    lead: 'Choose an exam to practise its maths section. The answer key and worked solutions are at the end of each paper.',
    jump: 'Go to the answer key', dataset: (first, last) => 'Information for questions ' + first + '–' + last
  }
};

function prepare(paper, bankQuestion) {
  let number = paper.firstNumber || 1;
  const used = new Set();
  const sections = paper.sections.map((section) => {
    const groups = section.groups.map(({ passage, items }) => ({
      passage,
      questions: items.map((entry) => {
        const reference = typeof entry === 'string' ? entry.split('/') : null;
        const question = reference ? bankQuestion(reference[0], reference[1], Number(reference[2])) : paper.questions[entry - 1];
        if (!question || (section.type && question.type !== section.type) || used.has(entry)) {
          throw new Error('Invalid mock question ' + paper.id + '/' + entry);
        }
        used.add(entry);
        return { ...question, no: number++ };
      })
    }));
    const count = groups.reduce((sum, group) => sum + group.questions.length, 0);
    if (count !== section.count) throw new Error('Incorrect mock section length for ' + paper.id + ' (' + count + ')');
    return { title: section.title, type: section.type, groups };
  });
  return { sections, count: number - (paper.firstNumber || 1) };
}

function mockPage(paper, ctx) {
  const { lang, root, labels, link, linkList, crumb, bankQuestion, markdown, questionOptions } = ctx;
  const L = WORDS[lang];
  const { sections, count } = prepare(paper, bankQuestion);
  const name = typeof paper.name === 'string' ? paper.name : paper.name[lang];
  const title = L.paper(name);
  const duration = paper.minutes ? ' · ' + L.time(paper.minutes) : '';
  const summary = labels.count(count) + duration;
  const key = lang + '/' + paper.id + '/mock/';
  const part = (value, field) => markdown(value, lang, key + field);
  const nav = sections.map((section, i) => link('#phan-' + (i + 1), section.title[lang]));
  const questionHtml = (q, section) => {
    const { no, type } = q;
    const item = q[lang];
    const options = questionOptions(item, type, (value, field) => part(value, no + '/' + field));
    const typeLabel = section.type ? '' : ' ' + esc(labels.type[type]);
    return '<section class="box box-exercise" id="cau-' + no + '"><h3 class="box-title"><span class="box-kind">' +
      esc(labels.question + ' ' + no) + '</span>' + typeLabel + '</h3><div class="box-body">' +
      part(item.prompt, no + '/prompt') + (options ? '<div class="mc-opts cols-1">' + options + '</div>' : '') + '</div></section>';
  };
  const questions = sections.map((section, i) => {
    const groups = section.groups.map(({ passage, questions: group }) => {
      const context = passage ? '<aside class="box box-note"><div class="box-title">' +
        esc(L.dataset(group[0].no, group.at(-1).no)) + '</div><div class="box-body">' +
        part(passage[lang], 'shared data') + '</div></aside>' : '';
      return context + group.map((q) => questionHtml(q, section)).join('');
    }).join('');
    return '<h2 id="phan-' + (i + 1) + '">' + esc(section.title[lang]) + '</h2>' + groups;
  }).join('');
  const all = sections.flatMap((section) => section.groups.flatMap((group) => group.questions));
  const answerKey = '<ul>' + all.map(({ no, [lang]: item }) => '<li>' +
    link('#loi-giai-' + no, labels.question + ' ' + no) + ' ' +
    part(item.answer, no + '/answer').replace(/^<p>|<\/p>\s*$/g, '') + '</li>').join('') + '</ul>';
  const solutions = all.map(({ no, source, [lang]: item }) => {
    const bankLink = source ? ' · ' + link(root + source, labels.bankSource) : '';
    return '<details class="box box-solution" id="loi-giai-' + no + '"><summary>' + esc(labels.question + ' ' + no) +
      '</summary><div class="box-body">' + part('**' + labels.answer + '** ' + item.answer, no + '/answer') +
      part(item.solution, no + '/solution') + '<p>' + link('#cau-' + no, labels.question + ' ' + no) +
      bankLink + '</p></div></details>';
  }).join('');
  const sources = linkList(paper.sources.map(({ url, title }) => link(url, title[lang])));
  return {
    suffix: paper.id + '/de-thi-thu', title, description: summary,
    body: crumb(link(root + 'de-thi-thu/', L.title), link(root + paper.id + '/', name)) +
      '<header class="gradehead"><div><h1>' + esc(title) + '</h1><p class="lead">' + esc(summary) + '</p></div></header>' +
      '<div class="prose">' + part(paper.format[lang], 'format') + '<p>' + link('#dap-an', L.jump) + '</p>' +
      (nav.length > 1 ? linkList(nav) : '') + questions + '<h2 id="dap-an">' + esc(L.answers) + '</h2>' + answerKey +
      '<h2>' + esc(L.solutions) + '</h2>' + solutions + '<h2>' + esc(labels.sources) + '</h2>' + sources + '</div>'
  };
}

function mockPages(ctx) {
  const { lang, root, labels, link, linkList, crumb } = ctx;
  const L = WORDS[lang];
  const entries = papers.map((paper) => mockPage(paper, ctx));
  return [{
    suffix: 'de-thi-thu', title: L.title, description: L.lead,
    body: crumb(link(root, labels.title)) + '<header class="gradehead"><div><h1>' + esc(L.title) +
      '</h1><p class="lead">' + esc(L.lead) + '</p></div></header><div class="prose">' +
      linkList(entries.map((paper) => link(root + paper.suffix + '/', paper.title) + ' · ' + esc(paper.description))) + '</div>'
  }, ...entries];
}

module.exports = { mockPages, mockTitle: (lang) => WORDS[lang].title, hasMock: (id) => papers.some((paper) => paper.id === id) };
