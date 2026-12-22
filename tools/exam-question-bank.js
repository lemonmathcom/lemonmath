'use strict';

const { marked } = require('marked');
const katex = require('katex');
const { esc, render } = require('./render.js');
const { exams: originalExams } = require('../data/question-bank-exams.json');
const vietnamExams = require('../data/question-bank-vietnam.json');
const { mockPages, topicPools, generatedMockPools, schoolGeneratedMocks, mockTitle, hasMock } = require('./vietnam-mock-exams.js');
const { asksForParameterM } = require('./parameter-m-filter.js');
const mockTopics = require('../data/exam-mock-topics.json');
const { collection, collectionId, collectionTitle } = require('./vietnam-math-bank.js');

for (const paper of originalExams) {
  for (const group of Object.values(paper.topics)) {
    for (const question of group.questions) {
      if (asksForParameterM(question.vi.prompt + ' ' + (question.vi.options || []).join(' ')) ||
          asksForParameterM(question.en.prompt + ' ' + (question.en.options || []).join(' '))) {
        throw new Error('Câu tìm tham số m trong ngân hàng ôn thi ' + paper.id + '/' + question.no);
      }
    }
  }
}
for (const paper of vietnamExams) {
  for (const question of paper.questions) {
    if (asksForParameterM(question.vi.prompt + ' ' + (question.vi.options || []).join(' ')) ||
        asksForParameterM(question.en.prompt + ' ' + (question.en.options || []).join(' '))) {
      throw new Error('Câu tìm tham số m trong ngân hàng ôn thi ' + paper.id + '/cau-hoi-moi/' + question.no);
    }
  }
}

const WORDS = {
  en: {
    title: 'Exam question bank', examPrep: 'Exam preparation', question: 'Question',
    solution: 'Answer and solution', answer: 'Answer', topics: 'Topics', sources: 'Reference material',
    bankSource: 'Original question in the Lemonmath bank', type: {
      mc: 'Multiple choice', tf: 'True or false', sa: 'Short answer', tl: 'Written response', match: 'Matching', multi: 'Select all that apply'
    },
    count: (n) => n.toLocaleString('en') + (n === 1 ? ' question' : ' questions')
  },
  vi: {
    title: 'Ngân hàng câu hỏi ôn thi', examPrep: 'Ôn thi', question: 'Câu',
    solution: 'Đáp án và lời giải', answer: 'Đáp án', topics: 'Chủ đề', sources: 'Tài liệu tham khảo',
    bankSource: 'Xem câu gốc trong ngân hàng Lemonmath', type: {
      mc: 'Trắc nghiệm', tf: 'Đúng hoặc sai', sa: 'Trả lời ngắn', tl: 'Tự luận', match: 'Ghép hợp', multi: 'Chọn nhiều đáp án'
    },
    count: (n) => n.toLocaleString('vi') + ' câu'
  }
};

const questionCount = (exam) => Object.values(exam.topics).reduce((sum, topic) => sum + topic.questions.length, 0);
const types = 'ABCDE';

const originalById = new Map(originalExams.map((exam) => [exam.id, exam]));
const practiceById = new Map(vietnamExams.map((exam) => [exam.id, exam]));
function bankQuestion(sourceId, topicId, number) {
  const pool = topicId === 'cau-hoi-moi' ? practiceById.get(sourceId)?.questions :
    (collection[sourceId]?.[topicId] ?? originalById.get(sourceId)?.topics[topicId])?.questions;
  const question = pool?.find((item) => item.no === number);
  if (!question) throw new Error('Missing exam bank question ' + [sourceId, topicId, number].join('/'));
  return { ...question, source: sourceId + '/' + topicId + '/#cau-' + number };
}

function mockPracticeBank() {
  const candidates = [];
  const add = (source, questions, tagString) => {
    const tags = tagString.split(' ');
    if (tags.length !== 1 && tags.length !== questions.length) throw new Error('Incorrect practice tags for ' + source);
    questions.forEach((question, index) => {
      const topic = tags.length === 1 ? tags[0] : tags[index];
      if (!mockTopics.topics[topic]) throw new Error('Unknown practice topic ' + topic);
      candidates.push({ ref: source + '/' + question.no, topic, question });
    });
  };
  for (const [source, tags] of Object.entries(mockTopics.bankTopics)) {
    const [exam, topic] = source.split('/');
    const questions = originalById.get(exam).topics[topic].questions;
    const topicTags = tags.split(' ');
    // Tags are indexed by the original published number, including retired numbers.
    for (const question of questions) {
      const tag = topicTags.length === 1 ? topicTags[0] : topicTags[question.no - 1];
      if (tag) add(source, [question], tag);
    }
  }
  for (const [exam, tags] of Object.entries(mockTopics.newQuestions)) {
    add(exam + '/cau-hoi-moi', practiceById.get(exam).questions, tags);
  }
  for (const [topic, refs] of Object.entries(mockTopics.extra)) {
    for (const ref of refs) {
      const [exam, group, no] = ref.split('/');
      add(exam + '/' + group, [bankQuestion(exam, group, Number(no))], topic);
    }
  }
  for (const [exam, groups] of Object.entries(collection)) {
    for (const [group, { topic, questions }] of Object.entries(groups)) add(exam + '/' + group, questions, topic);
  }
  return candidates;
}
const practiceBank = mockPracticeBank();

const vietnamById = new Map(vietnamExams.map((exam) => {
  const original = originalById.get(exam.id);
  const selected = exam.selected.map(([sourceId, topicId, number], index) => {
    const question = originalById.get(sourceId)?.topics[topicId]?.questions.find((item) => item.no === number);
    if (!question) throw new Error(`Missing exam bank question ${sourceId}/${topicId}/${number}`);
    return { ...question, no: index + 1, source: `${sourceId}/${topicId}/#cau-${number}` };
  });
  const topics = {
    'chon-loc': {
      title: { vi: 'Câu hỏi chọn lọc từ ngân hàng', en: 'Selected questions from the bank' },
      questions: selected
    },
    'cau-hoi-moi': {
      title: { vi: 'Câu hỏi mới theo dạng đề', en: 'New questions in the exam style' },
      questions: exam.questions
    },
    ...original?.topics,
    ...collection[exam.id]
  };
  return [exam.id, { id: exam.id, title: original?.title || exam.title, topics, sources: exam.sources }];
}));
const exams = [
  ...originalExams.map((exam) => vietnamById.get(exam.id) || exam),
  ...[...vietnamById.values()].filter((exam) => !originalById.has(exam.id))
];
const uniqueQuestionCount = originalExams.reduce((sum, exam) => sum + questionCount(exam), 0) +
  vietnamExams.reduce((sum, exam) => sum + exam.questions.length, 0) +
  Object.values(collection).reduce((sum, topics) => sum + questionCount({ topics }), 0);

// Authored question blocks do not include their private CHECK code.
function markdown(value, lang, key) {
  try {
    return render(value, { marked, katex, lang }).html;
  } catch (error) {
    throw new Error(key + ': ' + error.message, { cause: error });
  }
}

function questionOptions(item, type, renderPart) {
  return item.options.map((value, index) => {
    const label = type === 'tf' ? types[index].toLowerCase() + ')' : types[index] + '.';
    return '<div><b>' + label + '</b> <span class="opt-t">' + renderPart(value, 'option ' + label).replace(/^<p>|<\/p>\s*$/g, '') + '</span></div>';
  }).join('');
}

function examBankPages(lang, root, examRoot, journeyUrl, schoolMocks) {
  const labels = WORDS[lang];
  const link = (href, title) => '<a href="' + esc(href) + '">' + esc(title) + '</a>';
  const linkList = (entries) => '<ul>' + entries.map((entry) => '<li>' + entry + '</li>').join('\n') + '</ul>';
  const crumb = (...links) => '<nav class="crumbs" aria-label="' + esc(labels.examPrep) + '">' + links.join(' › ') + '</nav>';
  const pages = [];
  const collectionUrl = root + collectionId + '/';
  const collectionLink = link(collectionUrl, collectionTitle[lang]);
  pages.push({
    suffix: '', title: labels.title,
    description: labels.title + ': ' + labels.count(uniqueQuestionCount) + (lang === 'vi'
      ? ' cho các kì thi Toán trong nước và quốc tế, luyện theo chủ đề, mỗi câu có đáp án và lời giải chi tiết.'
      : ' for Vietnamese and international maths exams, by topic, each with an answer and a worked solution.'),
    body: crumb(link(examRoot, labels.examPrep)) + '<header class="gradehead"><div><h1>' + esc(labels.title) + '</h1><p class="lead">' +
      esc(labels.count(uniqueQuestionCount)) + '</p></div></header><div class="prose"><p>' +
      collectionLink + ' · ' + link(root + 'de-thi-thu/', mockTitle(lang)) + '</p>' +
      linkList(exams.map((exam) => link(root + exam.id + '/', exam.title[lang]) + ' · ' + esc(labels.count(questionCount(exam))))) + '</div>'
  });

  const collectionLead = lang === 'vi'
    ? 'Chọn kì thi để mở 125 câu luyện theo chủ đề. Mỗi câu có đáp án và lời giải. Dạng câu được tham khảo từ đề minh họa và hướng dẫn của các đơn vị tổ chức.'
    : 'Choose an exam to browse 125 questions by topic. Each has an answer and a worked solution. Question formats draw on the organisers’ samples and guidance.';
  pages.push({
    suffix: collectionId, title: collectionTitle[lang], description: collectionLead,
    body: crumb(link(examRoot, labels.examPrep), link(root, labels.title)) +
      '<header class="gradehead"><div><h1>' + esc(collectionTitle[lang]) + '</h1><p class="lead">' +
      esc(collectionLead) + '</p></div></header><div class="prose">' +
      linkList(Object.entries(collection).map(([id,topics]) => link(root + id + '/#' + collectionId,
        vietnamById.get(id).title[lang]) + ' · ' + esc(labels.count(questionCount({topics}))))) +
      '<p>' + link(root + 'de-thi-thu/#tao-de-tu-ngan-hang', lang === 'vi' ? 'Tạo đề thi thử từ ngân hàng' : 'Create a mock exam from the bank') + ' · ' +
      link(root + 'de-thi-thu/#luyen-theo-dang', lang === 'vi' ? 'Luyện theo dạng có chấm điểm' : 'Practise by topic with automatic marking') +
      '</p></div>'
  });

  for (const exam of exams) {
    const examUrl = root + exam.id + '/';
    const topics = Object.entries(exam.topics);
    const more = collection[exam.id];
    const topicLinks = (entries) => linkList(entries.map(([id, topic]) =>
      link(examUrl + id + '/', topic.title[lang]) + ' · ' + esc(labels.count(topic.questions.length))));
    const expanded = more ? '<h2 id="' + collectionId + '">' + esc(lang === 'vi' ? '125 câu luyện thêm' : '125 further practice questions') +
      '</h2>' + topicLinks(Object.entries(more)) : '';
    const mockLink = hasMock(exam.id) ? '<p>' + link(examUrl + 'de-thi-thu/', mockTitle(lang)) + '</p>' : '';
    const sources = exam.sources?.length
      ? '<h2>' + esc(labels.sources) + '</h2>' + linkList(exam.sources.map((source) => link(source.url, source.title[lang])))
      : '';
    pages.push({
      suffix: exam.id, title: exam.title[lang], seo: lang === 'vi' ? 'Ngân hàng câu hỏi ' + exam.title.vi : exam.title.en + ' question bank', description: (lang === 'vi'
        ? exam.title[lang] + ': ' + labels.count(questionCount(exam)) + ' luyện theo chủ đề, mỗi câu có đáp án và lời giải chi tiết.'
        : exam.title[lang] + ': ' + labels.count(questionCount(exam)) + ' to practise by topic, each with an answer and a worked solution.'),
      body: crumb(link(root, labels.title)) + '<header class="gradehead"><div><h1>' + esc(exam.title[lang]) +
        '</h1><p class="lead">' + esc(labels.count(questionCount(exam))) + '</p></div></header><div class="prose">' + mockLink + expanded +
        '<h2>' + esc(labels.topics) + '</h2>' + topicLinks(topics.filter(([id]) => !more?.[id])) + sources + '</div>'
    });
    for (const [id, topic] of topics) {
      const key = lang + '/' + exam.id + '/' + id;
      const questions = topic.questions.map((question) => {
        const item = question[lang];
        const renderPart = (value, field) => markdown(value, lang, key + '/' + question.no + '/' + field);
        const options = questionOptions(item, question.type, renderPart);
        const sourceLink = question.source ? '<p>' + link(root + question.source, labels.bankSource) + '</p>' : '';
        return '<section class="box box-exercise" id="cau-' + question.no + '"><h2 class="box-title"><span class="box-kind">' +
          esc(labels.question + ' ' + question.no) + '</span> ' + esc(labels.type[question.type]) + '</h2><div class="box-body">' +
          renderPart(item.prompt, 'prompt') + (options ? '<div class="mc-opts cols-1">' + options + '</div>' : '') +
          '<details class="box box-solution"><summary>' + esc(labels.solution) + '</summary><div class="box-body">' +
          renderPart('**' + labels.answer + ':** ' + item.answer, 'answer') + renderPart(item.solution, 'solution') +
          '</div></details>' + sourceLink + '</div></section>';
      });
      pages.push({
        suffix: exam.id + '/' + id, title: topic.title[lang] + ' · ' + exam.title[lang], description: (lang === 'vi'
          ? exam.title[lang] + ', chủ đề ' + topic.title[lang] + ': ' + labels.count(topic.questions.length) + ' có đáp án và lời giải chi tiết.'
          : exam.title[lang] + ', ' + topic.title[lang] + ': ' + labels.count(topic.questions.length) + ' with answers and worked solutions.'),
        body: crumb(link(root, labels.title), link(examUrl, exam.title[lang])) +
          '<header class="gradehead"><div><h1>' + esc(topic.title[lang]) + '</h1></div></header><div class="prose">' +
          questions.join('\n') + '</div>'
      });
    }
  }
  return pages.concat(mockPages({ lang, root, labels, link, linkList, crumb, bankQuestion, markdown, journeyUrl, practiceBank, collectionLink, schoolMocks }));
}

module.exports = {
  examBankPages, examBankTitle: (lang) => WORDS[lang].title, collectionId, collectionTitle,
  examTopicPools: (lang, root) => topicPools(lang, root, WORDS[lang], bankQuestion, practiceBank, markdown),
  examGeneratedPools: (lang, root) => generatedMockPools(lang, root, markdown, collection),
  schoolGeneratedPools: (bank) => schoolGeneratedMocks(bank, markdown)
};
