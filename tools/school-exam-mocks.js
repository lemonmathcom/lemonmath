'use strict';

const { selectPaper } = require('../assets/vietnam-mock-generator.js');
const { BATCH } = require('./question-gen-true-false.js');

const HP_SOURCE = 'https://thcsleichmoc.haiphong.edu.vn/vb-cua-so-gd-dt-hai-phong/ve-viec-ban-hanh-cau-truc-de-thi-ky-thi-tuyen-sinh-vao-lop-10-thpt-tu-nam-hoc-2/vbctmb/42670/479013';
const TN_SOURCE = 'https://vqa.moet.gov.vn/vi/news/thong-bao/cau-truc-dinh-dang-de-thi-tot-nghiep-thpt-tu-nam-2025-74.html';
const STEPS = {
  'vao-10-hai-phong': { mc: [0,25], tf: [0,10,25,50,100], sa: [0,50] },
  'tot-nghiep-thpt': { mc: [0,25], tf: [0,10,25,50,100], sa: [0,50] }
};
const schoolTopics = new Map(Object.entries({
  'g9/review-radical-expressions': 'alg', 'g9/review-circle-geometry': 'geo',
  'g9/review-statistics-probability-g9': 'data', 'g9/review-word-problems-equations': 'model',
  'g9/review-quadratic-vieta': 'quad', 'g9/review-parabola-line': 'quad',
  'g9/review-right-triangle-real-life': 'geo', 'g9/random-experiments-sample-space': 'prob',
  'g9/event-probability-experiments': 'prob', 'g9/grouped-frequency-tables': 'data',
  'g9/line-circle-positions': 'geo', 'g9/cyclic-quadrilaterals': 'geo',
  'g9/cylinders-and-cones': 'geo', 'g9/spheres': 'geo',
  'g12/review-functions-derivatives': 'diff', 'g12/review-optimisation-real-life': 'opt',
  'g12/review-integrals': 'motion', 'g12/review-space-geometry': 'space',
  'g12/review-coordinates-space': 'xyz', 'g12/review-trig-exp-log-sequences': 'exp',
  'g12/review-statistics-probability': 'data', 'g12/grouped-variance-sd': 'data',
  'g12/total-probability-bayes': 'prob', 'g12/conditional-probability-intro': 'prob',
  'g12/definite-integrals': 'int', 'g12/integral-applications': 'area'
}));
const rootProfiles = [
  {
    id: 'vao-10-hai-phong', grade: 9, name: 'Vào lớp 10 Hải Phòng', source: HP_SOURCE,
    number: ['alg','model','quad'], shape: ['geo'], data: ['data','prob'],
    tf: [['alg'], ['geo'], ['data'], ['model']], spread: [5,5,2,3,2,1]
  },
  {
    id: 'tot-nghiep-thpt', grade: 12, name: 'Tốt nghiệp THPT', source: TN_SOURCE,
    number: ['diff','opt','motion','int','area','exp'], shape: ['space','xyz'], data: ['data','prob'],
    tf: [['diff','opt','motion'], ['space'], ['data'], ['prob']], spread: [6,3,3,3,2,1]
  }
];

function sectionPlan(profile) {
  const slots = (sizes) => [profile.number,profile.shape,profile.data]
    .flatMap((topics, i) => Array.from({ length: sizes[i] }, () => ({ count: 1, shared: false, topics })));
  return [
    { type: 'mc', title: 'Phần I. Nhiều lựa chọn', groups: slots(profile.spread.slice(0,3)) },
    { type: 'tf', title: 'Phần II. Đúng hoặc sai', groups: profile.tf.map((topics) => ({ count: 1, shared: false, topics })) },
    { type: 'sa', title: 'Phần III. Trả lời ngắn', groups: slots(profile.spread.slice(3,6)) }
  ];
}

function modelQuestions(all, grade) {
  const used = new Set();
  const counts = new Map();
  return all.flatMap((q) => {
    const lesson = q.tags[0].lesson;
    const topic = schoolTopics.get(lesson);
    if (!topic || q.grade !== grade || q.sourceKind !== 'generated') return [];
    if (!q.prompt || !q.explanation || /câu (hỏi )?(trên|trước|\d)|(bảng|hình|dữ liệu) (ở )?(trên|trước)/i.test(q.prompt)) return [];
    let answer = q.answers[0]?.trim();
    if (q.type === 'tf') {
      if (!q.anchor.startsWith(BATCH + '-') || q.options.length !== 4) return [];
      const flags = answer.match(/Đúng|Sai/g);
      if (flags?.length !== 4) return [];
      answer = flags.map((flag) => flag === 'Đúng' ? 'Đ' : 'S').join(' ');
    } else if (q.type === 'mc') {
      if (!/^[A-D]$/.test(answer) || q.options.length !== 4) return [];
    } else if (q.type === 'sa') {
      if (!/^-?\d{1,3}(?:,\d{1,2})?$/.test(answer) || answer.length > 4) return [];
    } else return [];
    const unique = JSON.stringify([q.type, q.prompt, ...q.options]);
    const bucket = lesson + '/' + q.type;
    if (used.has(unique) || (q.type !== 'tf' && (counts.get(bucket) || 0) >= 12)) return [];
    used.add(unique);
    counts.set(bucket, (counts.get(bucket) || 0) + 1);
    return [{
      type: q.type, lesson, topic, source: q.sourceHref, ref: q.code + '/' + q.anchor,
      vi: { prompt: q.prompt, options: q.options, answer, solution: q.explanation }
    }];
  });
}

function schoolMockProfiles(bank) {
  return rootProfiles.map((profile) => {
    const questions = modelQuestions(bank.questions, profile.grade);
    const sections = sectionPlan(profile);
    const format = 'Đề tự sinh, 90 phút, gồm 12 câu nhiều lựa chọn, 4 chùm đúng/sai (16 ý) và 6 câu trả lời ngắn. ' +
      'Đúng 1, 2, 3 hoặc 4 ý trong một chùm lần lượt được 0,10; 0,25; 0,50 hoặc 1,00 điểm.';
    return {
      id: profile.id, name: { vi: profile.name }, minutes: 90, format: { vi: format },
      sources: [{ url: profile.source, title: { vi: 'Nguồn cấu trúc đề thi' } }],
      pool: { lang: 'vi', exam: profile.id, firstNumber: 1, weights: {}, sections, questions },
      questions
    };
  });
}

function samplePaper(profile, pool) {
  const selected = selectPaper(pool, [], () => 0.5);
  const byId = new Map(profile.questions.map((q) => [q.ref, q]));
  const chosen = [];
  const sections = selected.sections.map(({ title, groups }, i) => ({
    title: { vi: title }, type: pool.sections[i].type,
    count: groups.reduce((count, group) => count + group.items.length, 0),
    groups: groups.map(({ items }) => ({ items: items.map(({ ref }) => chosen.push(byId.get(ref))) }))
  }));
  return { ...profile, school: true, sections, questions: chosen, topics: chosen.map((q) => q.topic) };
}

module.exports = { schoolMockProfiles, samplePaper, STEPS };
