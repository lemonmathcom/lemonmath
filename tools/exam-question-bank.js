'use strict';

const { marked } = require('marked');
const katex = require('katex');
const { esc, render } = require('./render.js');
const { exams } = require('../data/question-bank-exams.json');

const WORDS = {
  en: {
    title: 'Exam question bank', examPrep: 'Exam preparation', question: 'Question',
    solution: 'Answer and solution', answer: 'Answer', topics: 'Topics', type: {
      mc: 'Multiple choice', tf: 'True or false', sa: 'Short answer', tl: 'Written response'
    },
    count: (n) => n.toLocaleString('en') + (n === 1 ? ' question' : ' questions')
  },
  vi: {
    title: 'Ngân hàng câu hỏi ôn thi', examPrep: 'Ôn thi', question: 'Câu',
    solution: 'Đáp án và lời giải', answer: 'Đáp án', topics: 'Chủ đề', type: {
      mc: 'Trắc nghiệm', tf: 'Đúng hoặc sai', sa: 'Trả lời ngắn', tl: 'Tự luận'
    },
    count: (n) => n.toLocaleString('vi') + ' câu'
  }
};

const questionCount = (exam) => Object.values(exam.topics).reduce((sum, topic) => sum + topic.questions.length, 0);
const types = 'ABCDE';

// Authored question blocks do not include their private CHECK code.
function markdown(value, lang, key) {
  try {
    return render(value, { marked, katex, lang }).html;
  } catch (error) {
    throw new Error(key + ': ' + error.message, { cause: error });
  }
}

function examBankPages(lang, root, examRoot) {
  const labels = WORDS[lang];
  const link = (href, title) => '<a href="' + esc(href) + '">' + esc(title) + '</a>';
  const linkList = (entries) => '<ul>' + entries.map((entry) => '<li>' + entry + '</li>').join('\n') + '</ul>';
  const crumb = (...links) => '<nav class="crumbs" aria-label="' + esc(labels.examPrep) + '">' + links.join(' › ') + '</nav>';
  const pages = [];
  const total = exams.reduce((acc, exam) => acc + questionCount(exam), 0);
  pages.push({
    suffix: '', title: labels.title,
    description: labels.count(total),
    body: crumb(link(examRoot, labels.examPrep)) + '<header class="gradehead"><div><h1>' + esc(labels.title) + '</h1><p class="lead">' +
      esc(labels.count(total)) + '</p></div></header><div class="prose">' +
      linkList(exams.map((exam) => link(root + exam.id + '/', exam.title[lang]) + ' · ' + esc(labels.count(questionCount(exam))))) + '</div>'
  });

  for (const exam of exams) {
    const examUrl = root + exam.id + '/';
    const topics = Object.entries(exam.topics);
    pages.push({
      suffix: exam.id, title: exam.title[lang], description: labels.count(questionCount(exam)),
      body: crumb(link(root, labels.title)) + '<header class="gradehead"><div><h1>' + esc(exam.title[lang]) +
        '</h1><p class="lead">' + esc(labels.count(questionCount(exam))) + '</p></div></header><div class="prose"><h2>' +
        esc(labels.topics) + '</h2>' + linkList(topics.map(([id, topic]) =>
          link(examUrl + id + '/', topic.title[lang]) + ' · ' + esc(labels.count(topic.questions.length)))) + '</div>'
    });
    for (const [id, topic] of topics) {
      const key = lang + '/' + exam.id + '/' + id;
      const questions = topic.questions.map((question) => {
        const item = question[lang];
        const renderPart = (value, field) => markdown(value, lang, key + '/' + question.no + '/' + field);
        const options = item.options.map((value, index) => {
          const label = question.type === 'tf' ? types[index].toLowerCase() + ')' : types[index] + '.';
          return '<div><b>' + label + '</b> ' + renderPart(value, 'option ' + label).replace(/^<p>|<\/p>\s*$/g, '') + '</div>';
        }).join('');
        return '<section class="box box-exercise" id="cau-' + question.no + '"><h2 class="box-title"><span class="box-kind">' +
          esc(labels.question + ' ' + question.no) + '</span> ' + esc(labels.type[question.type]) + '</h2><div class="box-body">' +
          renderPart(item.prompt, 'prompt') + (options ? '<div class="mc-opts cols-1">' + options + '</div>' : '') +
          '<details class="box box-solution"><summary>' + esc(labels.solution) + '</summary><div class="box-body">' +
          renderPart('**' + labels.answer + ':** ' + item.answer, 'answer') + renderPart(item.solution, 'solution') +
          '</div></details></div></section>';
      });
      pages.push({
        suffix: exam.id + '/' + id, title: topic.title[lang], description: exam.title[lang] + ' · ' + labels.count(topic.questions.length),
        body: crumb(link(root, labels.title), link(examUrl, exam.title[lang])) +
          '<header class="gradehead"><div><h1>' + esc(topic.title[lang]) + '</h1></div></header><div class="prose">' +
          questions.join('\n') + '</div>'
      });
    }
  }
  return pages;
}

module.exports = { examBankPages, examBankTitle: (lang) => WORDS[lang].title };
