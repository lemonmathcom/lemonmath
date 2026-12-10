'use strict';

const { models, f, m } = require('./vietnam-math-models.js');
const { papers, topics } = require('../data/exam-mock-topics.json');
const { asksForParameterM } = require('./parameter-m-filter.js');

const collectionId = '1000-cau-toan';
const collectionTitle = { vi: '1.000 câu Toán ôn thi', en: '1,000 maths practice questions' };
const allocation = {
  hsa: { mc: 88, sa: 37 },
  vact: { mc: 125 },
  tsa: { mc: 72, tf: 22, multi: 9, match: 9, sa: 13 },
  spt: { mc: 80, tf: 10, sa: 20, tl: 15 },
  'h-sca': { mc: 78, multi: 16, sa: 31 },
  'v-sat': { mc: 30, tf: 45, match: 25, sa: 25 },
  sp2e: { mc: 68, tf: 23, sa: 34 },
  'bo-cong-an': { mc: 107, sa: 18 }
};

function randomStream(seed) {
  let state = seed;
  return (length) => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return Math.floor(state / 2**32 * length);
  };
}

function shuffle(array, draw) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = draw(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function display(value) {
  const [n, d] = String(value).split('/');
  if (!d) return m(n);
  return m((n.startsWith('-') ? '-' : '') + '\\frac{' + n.replace('-', '') + '}{' + d + '}');
}

function distractors(part, draws) {
  const [n, d = 1] = String(part.value).split('/').map(Number);
  if (part.label.vi.startsWith('Xác suất')) {
    return [...new Set([d-n, n+1, n-1, n+2, n-2, d, 0]
      .filter((x) => x >= 0 && x <= d && x !== n).map((x) => f(x,d))
      .concat([f(n+1,d+1),f(n,d+1),f(n,d+2)]))].filter((x) => x !== part.value).slice(0,3);
  }
  const shift = Math.max(1, Math.floor(Math.abs(n/d)/10));
  return (draws(2) ? [-shift, shift, 2*shift] : [shift, -shift, -2*shift])
    .map((x) => f(n + (n >= 0 && n + x <= 0 ? -x+3*shift : x), d));
}

function explain(part, lang) {
  const result = part.work.includes('=') || part.work === String(part.value) ? m(part.work) :
    m(part.work) + (lang === 'vi' ? ' cho kết quả ' : ' gives ') + display(part.value);
  return part.hint[lang] + ' ' + result + '.';
}
const letters = 'ABCDEF';
const numbered = (values) => values.map((v,i) => (i+1) + '. ' + v).join('\n');
const lettered = (values) => values.map((v,i) => '- **' + letters[i] + '.** ' + v).join('\n');

function makeQuestion(exam, topic, type, premise, parts, draw) {
  const items = shuffle(parts, draw);
  const isPair = type === 'tl' || (type === 'sa' && exam === 'sp2e');
  let chosen = items.slice(0, isPair ? 2 : 1);
  let options = [];
  let marks = [];
  if (type === 'mc') {
    const part = chosen[0];
    options = shuffle([part.value, ...distractors(part, draw)], draw);
    marks = [letters[options.indexOf(part.value)]];
  } else if (type === 'tf' || type === 'multi') {
    chosen = items;
    const correctCount = type === 'multi' ? 2 + draw(2) : 1 + draw(3);
    const truth = shuffle(chosen.map((_,i) => i < correctCount), draw);
    options = chosen.map((part,i) => truth[i] ? part.value : distractors(part, draw)[0]);
    marks = truth.flatMap((correct,i) => type === 'tf' ? [correct ? 'T' : 'F'] : correct ? [letters[i]] : []);
  } else if (type === 'match') {
    chosen = items;
    const values = chosen.map((part) => part.value);
    const spare = Math.max(...values.map((value) => {
      const [n,d = 1] = String(value).split('/').map(Number);
      return Math.ceil(n/d);
    })) + draw(4) + 1;
    options = shuffle([...values, spare], draw);
    marks = values.map((value,i) => (i+1) + '–' + letters[options.indexOf(value)]);
  }
  function localize(lang, context) {
    const vi = lang === 'vi';
    const labels = chosen.map((part) => part.label[lang]);
    const solution = chosen.map((part) => explain(part,lang));
    const answers = chosen.map((part) => part.value);
    let prompt, answer, choices = [];
    if (type === 'tf' || type === 'multi') {
      prompt = type === 'tf' ? (vi ? 'Xét tính đúng sai của các mệnh đề sau.' : 'Decide whether each statement is true or false.')
        : (vi ? 'Chọn tất cả mệnh đề đúng.' : 'Select all true statements.');
      choices = labels.map((label,i) => label + (vi ? ' bằng ' : ' equals ') + display(options[i]) + '.');
      answer = type === 'tf' && vi ? marks.map((mark) => mark === 'T' ? 'Đ' : 'S').join(' ') : marks.join(' ');
    } else if (type === 'match') {
      prompt = (vi ? 'Ghép mỗi đại lượng với giá trị tương ứng. Một giá trị sẽ không được dùng.'
        : 'Match each quantity to its value. One value will be unused.') + '\n\n' +
        numbered(labels) + '\n\n' + lettered(options.map(display));
      answer = marks.join(' · ');
    } else {
      const instruction = type === 'tl' ? (vi ? 'Tính các đại lượng sau và trình bày cách làm.' : 'Find the following quantities and show your reasoning.')
        : (vi ? 'Tính ' : 'Find ');
      const lower = (label) => label[0].toLocaleLowerCase(lang) + label.slice(1);
      prompt = type === 'tl' ? instruction + '\n\n' +
        labels.map((label,i) => '**' + 'ab'[i] + ')** ' + label).join('  \n')
        : isPair ? labels.map((label,i) => '**' + 'ab'[i] + ')** ' + instruction + lower(label) + '.').join('  \n')
          : instruction + lower(labels[0]) + '.';
      if (type === 'mc') {
        answer = marks[0];
        choices = options.map(display);
      } else {
        answer = isPair ? answers.map((value,i) => 'ab'[i] + ') ' + value).join('; ') : String(answers[0]);
      }
    }
    let worked = numbered(solution);
    if (type === 'tf' || isPair) {
      worked = solution.map((text,i) => '**' + 'abcd'[i] + ')** ' + text).join('\n\n');
    } else if (type === 'multi') {
      worked = lettered(solution);
    } else if (solution.length === 1) {
      worked = solution[0];
    }
    return { prompt: context + '\n\n' + prompt, options: choices, answer, solution: worked };
  }
  const level = chosen.length > 1 || ['opt','area','prob'].includes(topic) ||
    chosen.some((part) => part.work.length > 36) ? 2 : 1;
  return { type, level, vi: localize('vi',premise[0]), en: localize('en',premise[1]) };
}

function buildCollection() {
  const seen = new Set();
  return Object.fromEntries(Object.entries(allocation).map(([exam,formats], examIndex) => {
    const draw = randomStream(61423 + examIndex * 2371);
    const weighting = papers[exam].join(' ').split(' ');
    // Preserve the priorities of each mock and give every covered topic space.
    const outline = Object.keys(topics).filter((topic) => weighting.includes(topic));
    const weighted = shuffle([...outline,...weighting],draw);
    const groups = Object.fromEntries(outline.map((topic) => [topic, {
      topic, title: { vi: 'Luyện thêm · ' + topics[topic].vi, en: 'Further practice · ' + topics[topic].en },
      questions: [], families: []
    }]));
    for (const [type,count] of Object.entries(formats)) {
      const complex = ['tf','multi','match'].includes(type);
      let left = count;
      const choices = shuffle([...outline,...weighted],draw).filter((topic) =>
        !complex || models[topic].some((model) => model(3,4,5)[1].length === 4));
      const order = type === 'mc' ? [...shuffle(outline,draw),...choices] : choices;
      for (let attempt = 0; left > 0 && attempt < count*200; attempt++) {
        const topic = order[attempt % order.length];
        const family = draw(models[topic].length);
        const maker = models[topic][family];
        const [premise, parts] = maker(draw(9)+2,draw(10)+2,draw(11)+2);
        if (seen.has(premise[0]) || (complex && parts.length !== 4) ||
            (type === 'match' && new Set(parts.map((part) => part.value)).size !== 4)) continue;
        const question = makeQuestion(exam,topic,type,premise,parts,draw);
        if (asksForParameterM(question.vi.prompt) || asksForParameterM(question.en.prompt)) continue;
        const group = groups[topic];
        group.questions.push({ no: group.questions.length+1, ...question });
        group.families.push(topic + '-' + family);
        seen.add(premise[0]);
        left--;
      }
      if (left) throw new Error('Insufficient maths practice models for ' + exam + '/' + type);
    }
    return [exam,Object.fromEntries(Object.entries(groups).map(([topic, group]) => ['luyen-' + topic, group]))];
  }));
}

const collection = buildCollection();
module.exports = { allocation, collection, collectionId, collectionTitle };
