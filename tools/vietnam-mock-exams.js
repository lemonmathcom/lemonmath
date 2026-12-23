'use strict';

const { esc } = require('./render.js');
const papers = require('../data/exam-mock-vietnam.json');
const mockTopics = require('../data/exam-mock-topics.json');
const { createHash } = require('node:crypto');
const { slim } = require('./slim-math.js');
const { stackWords } = require('./plain-fractions.js');
const { schoolMockProfiles, samplePaper, STEPS } = require('./school-exam-mocks.js');
const { selectPaper } = require('../assets/vietnam-mock-generator.js');
const { asksForParameterM } = require('./parameter-m-filter.js');
const katex = require('../assets/tex-style.js').patch(require('katex'));

/* Questions from the question bank keep their formulas as <span class="tex">TeX</span>, which only the question bank page
 * draws. On the mock pages they showed as raw code (\dfrac{264}{3}), 23/12/2026. drawTex draws them at build time for the
 * page itself; lazyTex hands them to the browser (assets/vietnam-mock-exam.js draws .lm-m) for papers assembled there. */
const TEX_SPAN = /<span class="tex"( data-d="1")?>([^<]*)<\/span>/g;
const unesc = (x) => x.replace(/&quot;/g, '"').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&');
const drawTex = (html) => html.replace(TEX_SPAN, (_, d, x) => katex.renderToString(unesc(x),
  { displayMode: !!d, throwOnError: false, strict: 'ignore', trust: false, output: 'htmlAndMathml' }));
const lazyTex = (html) => html.replace(TEX_SPAN, (_, d, x) => '<span class="lm-m' + (d ? ' lm-d' : '') + '">' + x + '</span>');

const WORDS = {
  vi: {
    title: 'Đề thi thử Toán', paper: (exam) => 'Đề thi thử Toán · ' + exam,
    time: (minutes) => minutes + ' phút', practice: 'thời lượng luyện phần Toán',
    answers: 'Bảng đáp án', solutions: 'Lời giải chi tiết',
    lead: 'Chọn kì thi, làm đề bấm giờ rồi xem điểm và lời giải từng câu. Tập đúng giờ để vào phòng thi thật bình tĩnh.',
    dataset: (first, last) => 'Dữ kiện dùng cho câu ' + first + '–' + last,
    start: 'Bắt đầu làm bài', submit: 'Nộp bài', timeLeft: 'Thời gian còn lại',
    help: 'Đồng hồ bắt đầu khi bạn bấm nút. Hệ thống tự nộp khi hết giờ. Bạn có thể tải lại trang để tiếp tục bài đang làm.',
    written: 'Bài làm tự luận', choose: 'Chọn', true: 'Đúng', false: 'Sai',
    item: 'Mục', part: 'Ý', answerInput: 'Đáp số',
    numberHint: 'Nhập số hoặc phân số, ví dụ 2,5 hoặc 5/2.',
    requireJs: 'Bật JavaScript để làm bài, bấm giờ và xem kết quả.',
    rawScore: 'Điểm luyện tập được tính từ các câu trong đề này.',
    history: 'Lịch sử làm đề', filter: 'Kì thi', allExams: 'Tất cả kì thi',
    historyNote: 'Kết quả được lưu sau mỗi lần nộp, kể cả khi hết giờ. Chọn một kì thi để theo dõi điểm qua các lần làm.',
    syncNote: 'Dùng cùng một mã học tập trên các thiết bị để đồng bộ bài đã nộp, điểm và lời giải.',
    linkCode: 'Tạo hoặc nhập mã học tập', sync: 'Đồng bộ ngay', mistakes: 'Phân tích câu sai',
    topicPractice: 'Luyện theo dạng Toán', roadmap: 'Lộ trình ôn',
    generate: 'Tạo đề mới từ 1.000 câu', generateFor: (exam) => 'Tạo đề mới · ' + exam
  },
  en: {
    title: 'Maths mock exams', paper: (exam) => 'Maths mock exam · ' + exam,
    time: (minutes) => minutes + ' minutes', practice: 'practice time for maths',
    answers: 'Answer key', solutions: 'Worked solutions',
    lead: 'Choose a timed maths mock exam. Submit your answers to see your score and the worked solutions.',
    dataset: (first, last) => 'Information for questions ' + first + '–' + last,
    start: 'Start the exam', submit: 'Hand in', timeLeft: 'Time remaining',
    help: 'The countdown starts when you press Start. Your answers are submitted when time runs out. Reloading the page keeps your attempt.',
    written: 'Written response', choose: 'Choose', true: 'True', false: 'False',
    item: 'Item', part: 'Part', answerInput: 'Answer',
    numberHint: 'Enter a number or a fraction, such as 2.5 or 5/2.',
    requireJs: 'Enable JavaScript to take the timed exam and view your results.',
    rawScore: 'Your practice score is based on the questions in this paper.',
    history: 'Mock exam history', filter: 'Exam', allExams: 'All exams',
    historyNote: 'Results are saved when you submit or time runs out. Choose an exam to track your scores over time.',
    syncNote: 'Use the same learning code on your devices to sync submitted work, scores and solutions.',
    linkCode: 'Create or enter a learning code', sync: 'Sync now', mistakes: 'Mistake analysis',
    topicPractice: 'Practise by topic', roadmap: 'Study plan',
    generate: 'Create a new mock from the question bank', generateFor: (exam) => 'Create a new mock · ' + exam
  }
};

const GRADE_STEPS = {
  ...STEPS,
  'v-sat': { mc: [0, 600], tf: [0, 100, 200, 300, 600], match: [0, 150, 300, 450, 600], sa: [0, 600] },
  spt: { mc: [0, 25], tf: [0, 10, 25, 50, 100], sa: [0, 25] },
  sp2e: { mc: [0, 25], tf: [0, 25, 50, 75, 100], sa: [0, 25, 50] },
  'h-sca': { multi: [0, 50, 100] }
};

function answerSpec(q, lang, paper) {
  const { no, type } = q;
  const { answer, prompt, options } = q[lang];
  const fail = () => { throw new Error('Invalid online exam answer ' + paper.id + '/' + no + '/' + lang); };
  if (type === 'tl') return { no, type };
  let key;
  let choices;
  if (type === 'match') {
    choices = Array.from(prompt.matchAll(/^\s*(?:-\s+)?(?:\*\*)?([A-F])\./gm), (match) => match[1]);
    const pairs = Array.from(answer.matchAll(/([1-4])\s*[-–]\s*([A-F])/g));
    key = pairs.toSorted((a, b) => Number(a[1]) - Number(b[1])).map((match) => match[2]);
    if (pairs.map((match) => match[1]).sort().join('') !== '1234' || key.some((value) => !choices.includes(value))) fail();
  } else if (type === 'sa') {
    const paired = paper.id === 'sp2e' || (paper.id === 'practice' && /^a\)/.test(answer));
    key = paired ? Array.from(answer.matchAll(/[ab]\)\s*([^;]+)/g), (part) => part[1].trim()) : [answer.trim()];
    const numeric = /^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+|\d+\/[1-9]\d*)$/;
    if (key.length !== (paired ? 2 : 1) || key.some((part) => !numeric.test(part))) fail();
  } else if (type === 'tf') {
    key = answer.trim().split(/\s+/).map((value) => ({ Đ: 'T', S: 'F', T: 'T', F: 'F' })[value]);
    if (key.length !== 4 || options.length !== 4 || key.some((value) => !value)) fail();
  } else {
    key = answer.trim().split(/\s+/).sort();
    if (options.length < 4 || new Set(key).size !== key.length || key.some((value) => !/^[A-E]$/.test(value) || 'ABCDE'.indexOf(value) >= options.length) ||
      (type === 'mc' ? key.length !== 1 : type !== 'multi' || key.length < 2)) fail();
  }
  return { no, type, key, choices, steps: GRADE_STEPS[paper.id]?.[type] || [0, 100] };
}

function answerFields(q, spec, lang, part) {
  const L = WORDS[lang];
  const { no, type, key, choices } = spec;
  const optionText = (value) => part(value, no + '/option').replace(/^<p>|<\/p>\s*$/g, '');
  const name = 'q' + no;
  const select = (index, items, label) => '<select name="' + name + '-' + index + '" aria-label="' + esc(label) + '">' +
    '<option value="">' + esc(L.choose) + '</option>' +
    items.map(([code, label]) => '<option value="' + code + '">' + esc(label) + '</option>').join('') + '</select>';
  if (type === 'mc' || type === 'multi') {
    const inputType = type === 'mc' ? 'radio' : 'checkbox';
    return '<div class="mock-choices">' + q[lang].options.map((value, i) => {
      const letter = 'ABCDE'[i];
      return '<label class="mock-choice"><input type="' + inputType + '" name="' + name + '" value="' + letter + '">' +
        '<span><b>' + letter + '.</b> ' + optionText(value) + '</span></label>';
    }).join('') + '</div>';
  }
  if (type === 'tf') {
    return '<div class="mock-choices">' + q[lang].options.map((value, i) => {
      const letter = 'abcd'[i];
      return '<label class="mock-choice mock-pair"><span><b>' + letter + ')</b> ' + optionText(value) + '</span>' +
        select(i, [['T', L.true], ['F', L.false]], L.part + ' ' + letter) + '</label>';
    }).join('') + '</div>';
  }
  if (type === 'match') {
    return '<div class="mock-entries">' + key.map((_, i) => '<label>' + esc(L.item + ' ' + (i + 1)) +
      select(i, choices.map((letter) => [letter, letter]), L.item + ' ' + (i + 1)) + '</label>').join('') + '</div>';
  }
  if (type === 'sa') {
    return '<div class="mock-entries">' + key.map((_, i) => '<label>' +
      esc(key.length > 1 ? L.part + ' ' + 'ab'[i] : L.answerInput) + '<input type="text" name="' + name + '-' + i +
      '" maxlength="36" autocomplete="off" spellcheck="false" aria-describedby="mock-number-hint"></label>').join('') + '</div>';
  }
  return '<label class="mock-written">' + esc(L.written) + '<textarea name="' + name + '-0" rows="4" maxlength="8000"></textarea></label>';
}

function prepare(paper, bankQuestion) {
  for (const question of paper.questions) {
    if (asksForParameterM((question.vi?.prompt || '') + ' ' + (question.vi?.options || []).join(' ')) ||
        asksForParameterM((question.en?.prompt || '') + ' ' + (question.en?.options || []).join(' '))) {
      throw new Error('Câu tìm tham số m trong đề thi thử ' + paper.id);
    }
  }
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

const signature = (prompt) => prompt.toLowerCase().replace(/\\(?:dfrac|tfrac)/g, '\\frac').replace(/[^\p{L}\p{N}]/gu, '');
const digest = (text) => createHash('sha256').update(text).digest('hex').slice(0, 12);
function bankSource(ref) {
  const last = ref.lastIndexOf('/');
  return ref.slice(0, last) + '/#cau-' + ref.slice(last + 1);
}

function practiceFor(paper, chapters, questions, practiceBank, root) {
  const groups = new Map();
  const usedLinks = new Set(questions.map((q) => q.source));
  const usedPrompts = new Set(questions.map((q) => signature(q.vi.prompt)));
  for (const [index, id] of chapters.entries()) {
    if (!groups.has(id)) groups.set(id, new Set());
    groups.get(id).add(questions[index].type);
  }
  return Object.fromEntries([...groups].map(([topic, types]) => {
    const seen = new Set(usedPrompts);
    const rank = ({ ref, question }) => (ref.startsWith(paper.id + '/') ? 2 : 0) + (types.has(question.type) ? 1 : 0);
    const hits = practiceBank.filter((entry) => entry.topic === topic).sort((a, b) => rank(b) - rank(a));
    const selected = [];
    for (const candidate of hits) {
      const [exam, , no] = candidate.ref.split('/');
      const source = bankSource(candidate.ref);
      const prompt = signature(candidate.question.vi.prompt);
      if (usedLinks.has(source) || seen.has(prompt)) continue;
      selected.push({ url: root + source, exam, no: Number(no) });
      seen.add(prompt);
      if (selected.length === 3) break;
    }
    if (practiceBank.length && selected.length === 0) throw new Error('No practice questions for ' + paper.id + '/' + topic);
    return [topic, selected];
  }));
}

function topicPools(lang, root, labels, bankQuestion, practiceBank, markdown) {
  const used = new Map(papers.map((paper) => {
    const { sections } = prepare(paper, bankQuestion);
    const questions = sections.flatMap((section) => section.groups.flatMap((group) => group.questions));
    return [paper.id, {
      source: new Set(questions.map((q) => q.source)),
      prompt: new Set(questions.map((q) => signature(q.vi.prompt)))
    }];
  }));
  const pools = Object.fromEntries(Object.keys(mockTopics.topics).map((topic) => [topic, []]));
  for (const { ref, topic, question } of practiceBank) {
    if (question.type === 'tl') continue;
    const prompt = signature(question.vi.prompt);
    const source = bankSource(ref);
    const exclude = [...used].filter(([, match]) => match.source.has(source) || match.prompt.has(prompt)).map(([id]) => id);
    if (exclude.length === papers.length) continue;
    const q = { ...question, no: 1 };
    let spec;
    try {
      const both = Object.fromEntries(['vi', 'en'].map((locale) => [locale, answerSpec(q, locale, { id: 'practice' })]));
      spec = both[lang];
    } catch (error) {
      if (!error.message.startsWith('Invalid online exam answer ')) throw error;
      if (question.level) throw error;
      continue;
    }
    if (['tf', 'match'].includes(spec.type)) spec.steps = [0, 25, 50, 75, 100];
    if (spec.type === 'sa' && spec.key.length === 2) spec.steps = [0, 50, 100];
    const part = (value, field) => slim('<body>' + markdown(value, lang, ref + '/' + field) + '</body>', 0).html.slice(6, -7);
    const version = digest(JSON.stringify(question));
    const [sourceExam, sourceGroup, sourceNo] = ref.split('/');
    const level = question.level ?? (mockTopics.advanced[sourceExam + '/' + sourceGroup]?.includes(Number(sourceNo)) ? 2 : 1);
    pools[topic].push({
      ref, version, variant: digest(prompt), exclude, level, type: q.type, key: spec.key, steps: spec.steps,
      body: part(q[lang].prompt, 'prompt') + answerFields(q, spec, lang, part),
      solution: part('**' + labels.answer + '** ' + q[lang].answer, 'answer') + part(q[lang].solution, 'solution') +
        '<p><a href="' + esc(root + source) + '">' + esc(labels.bankSource) + '</a></p>'
    });
  }
  for (const paper of papers) {
    for (const topic of new Set(mockTopics.papers[paper.id].join(' ').split(' '))) {
      const eligible = pools[topic].filter((question) => !question.exclude.includes(paper.id));
      const variants = new Set(eligible.map((question) => question.variant));
      for (const level of [1, 2]) {
        const atLevel = new Set(eligible.filter((question) => question.level === level).map((question) => question.variant));
        if (atLevel.size < 3) throw new Error('Too few practice questions at level ' + level + ' for ' + paper.id + '/' + topic);
      }
      if (variants.size < 5) throw new Error('Too few gradable practice questions for ' + paper.id + '/' + topic);
    }
  }
  return pools;
}

function mockPage(paper, ctx) {
  const { lang, root, labels, link, linkList, crumb, bankQuestion, markdown } = ctx;
  const L = WORDS[lang];
  const { sections, count } = prepare(paper, bankQuestion);
  const name = typeof paper.name === 'string' ? paper.name : paper.name[lang];
  const title = L.paper(name);
  const minutes = paper.minutes ?? paper.practiceMinutes;
  if (!Number.isInteger(minutes) || minutes <= 0) throw new Error('Missing online exam duration for ' + paper.id);
  const summary = labels.count(count) + ' · ' + L.time(minutes) + (paper.practiceMinutes ? ' (' + L.practice + ')' : '');
  const key = lang + '/' + paper.id + '/mock/';
  const part = (value, field) => paper.school && /\/(?:prompt|option|solution)$/.test(field)
    ? drawTex(value) : markdown(value, lang, key + field);
  const nav = sections.map((section, i) => link('#phan-' + (i + 1), section.title[lang]));
  const all = sections.flatMap((section) => section.groups.flatMap((group) => group.questions));
  const specs = all.map((q) => answerSpec(q, lang, paper));
  const chapters = paper.topics || mockTopics.papers[paper.id].join(' ').split(' ');
  if (chapters.length !== all.length || chapters.some((topic) => !mockTopics.topics[topic])) {
    throw new Error('Incorrect topic map for ' + paper.id);
  }
  const byNumber = new Map(specs.map((spec) => [spec.no, spec]));
  const questionHtml = (q, section) => {
    const { no } = q;
    const typeLabel = section.type ? '' : ' ' + esc(labels.type[q.type]);
    return '<section class="box box-exercise" id="cau-' + no + '"><h3 class="box-title"><span class="box-kind">' +
      esc(labels.question + ' ' + no) + '</span>' + typeLabel + '</h3><div class="box-body">' +
      part(q[lang].prompt, no + '/prompt') + answerFields(q, byNumber.get(no), lang, part) +
      '<p data-mock-feedback hidden></p></div></section>';
  };
  const questions = sections.map((section, i) => {
    const groups = section.groups.map(({ passage, questions: group }) => {
      const context = passage ? '<aside class="box box-note"><div class="box-title">' +
        esc(L.dataset(group[0].no, group.at(-1).no)) + '</div><div class="box-body">' +
        part(passage[lang], 'shared data') + '</div></aside>' : '';
      return '<div data-mock-group>' + context + group.map((q) => questionHtml(q, section)).join('') + '</div>';
    }).join('');
    return '<h2 id="phan-' + (i + 1) + '">' + esc(section.title[lang]) + '</h2>' + groups;
  }).join('');
  const solutions = all.map(({ no, source, [lang]: item }) => {
    const bankLink = source ? ' · ' + link(source.startsWith('/') ? source : root + source, labels.bankSource) : '';
    return '<details class="box box-solution" id="loi-giai-' + no + '"><summary>' + esc(labels.question + ' ' + no) +
      '</summary><div class="box-body">' + part('**' + labels.answer + '** ' + item.answer, no + '/answer') +
      part(item.solution, no + '/solution') + '<p>' + link('#cau-' + no, labels.question + ' ' + no) +
      bankLink + '</p></div></details>';
  }).join('');
  const answerKey = '<details class="box box-solution"><summary>' + esc(L.answers) + '</summary><div class="box-body">' +
    linkList(all.map(({ no, type, [lang]: item }) => link('#loi-giai-' + no, labels.question + ' ' + no) +
      ' · ' + esc(type === 'tl' ? L.written : item.answer))) + '</div></details>';
  const sources = linkList(paper.sources.map(({ url, title }) => link(url, title[lang])));
  const fingerprint = (language) => createHash('sha256').update(JSON.stringify({
    minutes, sections, specs: language === lang ? specs : all.map((q) => answerSpec(q, language, paper))
  })).digest('hex').slice(0, 12);
  const revision = fingerprint(lang);
  const alternateRevision = paper.school ? revision : fingerprint(lang === 'vi' ? 'en' : 'vi');
  const classified = specs.map((spec, index) => ({ ...spec, topic: chapters[index] }));
  const data = JSON.stringify(classified).replace(/</g, '\\u003c');
  const practice = practiceFor(paper, chapters, all, ctx.practiceBank || [], root);
  const studyData = JSON.stringify(Object.fromEntries(Object.keys(practice).map((topic) => [topic, mockTopics.topics[topic][lang]]))).replace(/</g, '\\u003c');
  const submit = '<button class="btn" type="submit">' + esc(L.submit) + '</button>';
  const form = '<div class="mock-intro" data-mock-intro><p>' + esc(L.help) + '</p>' +
    '<button type="button" class="btn" data-mock-start hidden>' + esc(L.start) + '</button></div>' +
    '<noscript><p>' + esc(L.requireJs) + '</p></noscript>' +
    '<section class="box box-note mock-result" data-mock-result tabindex="-1" hidden></section>' +
    '<form data-mock-form autocomplete="off" hidden><div class="mock-toolbar" data-mock-toolbar tabindex="-1">' +
    '<div class="mock-time" role="timer" aria-live="off">' + esc(L.timeLeft) + ' <strong data-mock-clock></strong></div>' +
    '<span data-mock-progress></span>' + submit + '</div><div data-mock-questions>' +
    (nav.length > 1 ? linkList(nav) : '') + '<p id="mock-number-hint" class="mock-number-hint keep-slash">' + esc(L.numberHint) + '</p>' +
    questions + '</div><div data-mock-bottom>' + submit + '</div></form>';
  const historyUrl = root + 'de-thi-thu/?ky-thi=' + paper.id + '#lich-su';
  const generatorUrl = root + paper.id + '/de-thi-thu/?tao-de=mo';
  return {
    id: paper.id, name, suffix: paper.id + '/de-thi-thu', title, online: true,
    // the search result says what the page does, not only its length (22/12/2026)
    description: title + ': ' + summary + (lang === 'vi' ? '. Làm trực tuyến có bấm giờ, nộp bài để xem điểm, đáp án và lời giải từng câu.' : '. Take it online with a timer, then see your score, the answers and a worked solution for each question.'), generatorUrl, viOnly: paper.school,
    topics: {
      maxScore: specs.reduce((total, spec) => total + (spec.steps?.at(-1) || 0), 0),
      revisions: [revision, alternateRevision],
      questions: classified.map(({ no, type, topic }) => ({ no, type, topic })),
      practice
    },
    body: crumb(link(root + 'de-thi-thu/', L.title), paper.school ? link(generatorUrl, name) : link(root + paper.id + '/', name)) +
      '<header class="gradehead"><div><h1>' + esc(title) + '</h1><p class="lead">' + esc(summary) + '</p></div></header>' +
      '<div class="prose" data-mock-exam="' + paper.id + '" data-revision="' + revision + '" data-alternate-revision="' + alternateRevision +
      '" data-minutes="' + minutes + '" data-topic-root="' + esc(root + 'luyen-theo-dang/') +
      '" data-generator-url="' + esc(root + 'tao-de/' + paper.id + '.json') + '">' +
      '<p>' + link(historyUrl, L.history) + ' · ' + link(historyUrl.replace('#lich-su', '#phan-tich'), L.mistakes) +
      ' · ' + link(historyUrl.replace('#lich-su', '#luyen-theo-dang'), L.topicPractice) +
      ' · ' + link(historyUrl.replace('#lich-su', '#lo-trinh'), L.roadmap) + '</p>' +
      '<p data-mock-generate-link><a class="btn btn-ghost" href="' + esc(generatorUrl) + '">' + esc(L.generate) + '</a></p>' +
      '<p data-mock-generate-status role="status" hidden></p><div data-mock-live>' +
      part(paper.format[lang], 'format') + (['vact', 'tsa', 'h-sca'].includes(paper.id) ? '<p>' + esc(L.rawScore) + '</p>' : '') + form +
      '<script type="application/json" data-mock-keys>' + data + '</script><template data-mock-review>' +
      '<section data-mock-solutions id="dap-an"><h2>' + esc(L.solutions) + '</h2>' + answerKey + solutions + '</section></template></div>' +
      '<script type="application/json" data-mock-study-topics>' + studyData + '</script><section data-mock-archive hidden></section>' +
      '<h2>' + esc(labels.sources) + '</h2>' + sources + '</div>'
  };
}

function mockPages(ctx) {
  const { lang, root, labels, link, linkList, crumb, journeyUrl, collectionLink } = ctx;
  const L = WORDS[lang];
  const entries = papers.map((paper) => mockPage(paper, ctx));
  for (const { profile, pool } of ctx.schoolMocks || []) {
    entries.push(mockPage(samplePaper(profile, pool), ctx));
  }
  const topicData = JSON.stringify({
    topics: Object.fromEntries(Object.entries(mockTopics.topics).map(([id, title]) => [id, title[lang]])),
    exams: Object.fromEntries(entries.map((entry) => [entry.id, entry.topics]))
  }).replace(/</g, '\\u003c');
  const sync = journeyUrl ? '<div class="mock-sync"><p>' + esc(L.syncNote) + '</p><div class="mock-actions">' +
    link(journeyUrl, L.linkCode) + '<button type="button" class="btn btn-ghost" data-mock-sync hidden>' +
    esc(L.sync) + '</button></div><p data-mock-sync-status role="status"></p></div>' : '';
  const history = '<section id="lich-su" aria-labelledby="mock-history-title" data-mock-history>' +
    '<h2 id="mock-history-title">' + esc(L.history) + '</h2><p>' + esc(L.historyNote) + '</p>' + sync +
    '<noscript><p>' + esc(L.requireJs) + '</p></noscript>' +
    '<label class="mock-history-filter" hidden>' + esc(L.filter) + ' <select>' +
    '<option value="">' + esc(L.allExams) + '</option>' +
    entries.map((paper) => '<option value="' + paper.id + '" data-url="' + esc(root + paper.suffix + '/') + '">' +
      esc(paper.name) + '</option>').join('') + '</select></label><div id="lo-trinh" data-mock-roadmap></div>' +
      '<section class="mock-weekly" data-mock-weekly hidden></section><div id="phan-tich" data-mock-diagnostics></div>' +
      '<script type="application/json" data-mock-topics>' + topicData + '</script><div id="luyen-theo-dang" data-mock-topic-progress></div>' +
      '<div data-mock-history-items></div></section>';
  return [{
    suffix: 'de-thi-thu', title: L.title, description: L.lead, history: true,
    body: crumb(link(root, labels.title)) + '<header class="gradehead"><div><h1>' + esc(L.title) +
      '</h1><p class="lead">' + esc(L.lead) + '</p></div></header><div class="prose">' +
      '<p>' + link('#lo-trinh', L.roadmap) + ' · ' + link('#lich-su', L.history) + ' · ' + link('#luyen-theo-dang', L.topicPractice) + '</p>' +
      '<p>' + collectionLink + '</p>' +
      (lang === 'vi' ? '<p><a href="/vi/tien-ich/luyen-ky-nang/#ha-noi">Đề tự luận vào 10 Hà Nội</a> · ' +
        '<a href="/vi/tien-ich/luyen-ky-nang/#tp-hcm">Đề tự luận vào 10 TP.HCM</a></p>' : '') +
      '<div id="tao-de-tu-ngan-hang">' +
      linkList(entries.map((paper) => link(root + paper.suffix + '/', paper.title) + ' · ' + esc(paper.description) +
        ' · ' + link(paper.generatorUrl, L.generateFor(paper.name)))) + '</div>' +
      history + '</div>'
  }, ...entries];
}

function schoolGeneratedMocks(bank, markdown) {
  return schoolMockProfiles(bank).map((profile) => ({
    profile,
    pool: {
      ...profile.pool,
      questions: profile.questions.map((q) => {
        const { no, ...spec } = answerSpec({ ...q, no: 0 }, 'vi', profile);
        return {
          ref: q.ref, topic: q.topic, family: q.lesson, spec, context: '',
          prompt: lazyTex(q.vi.prompt), fields: answerFields(q, { ...spec, no }, 'vi', lazyTex),
          answer: q.vi.answer, solution: markdown('**Đáp án** ' + q.vi.answer, 'vi', q.ref) + lazyTex(q.vi.solution),
          url: q.source
        };
      })
    }
  }));
}

function generatedMockPools(lang, root, markdown, collection) {
  return Object.fromEntries(papers.map((paper) => {
    const weights = {};
    for (const topic of mockTopics.papers[paper.id].join(' ').split(' ')) weights[topic] = (weights[topic] || 0) + 1;
    const pool = {
      lang, exam: paper.id, firstNumber: paper.firstNumber || 1, weights,
      sections: paper.sections.map(({ title, type, groups }) => ({
        title: title[lang], type, groups: groups.map(({ passage, items }) => ({ count: items.length, shared: Boolean(passage) }))
      })),
      questions: Object.entries(collection[paper.id]).flatMap(([group, { topic, questions, families }]) =>
        questions.map((q, index) => {
          const ref = paper.id + '/' + group + '/' + q.no;
          const item = q[lang];
          const part = (value, field) => slim('<body>' + markdown(value, lang, ref + '/' + field) + '</body>', 0).html.slice(6, -7);
          const { no, ...spec } = answerSpec({ ...q, no: 0 }, lang, paper);
          const cut = q.type === 'mc' ? item.prompt.lastIndexOf('\n\n') : -1;
          return {
            ref, topic, family: families[index], spec,
            context: cut < 0 ? '' : part(item.prompt.slice(0, cut), 'context'),
            prompt: part(item.prompt.slice(cut < 0 ? 0 : cut + 2), 'prompt'),
            fields: answerFields(q, { ...spec, no }, lang, part),
            answer: item.answer,
            ...(item.answer.includes('/') ? { answerHtml: stackWords(esc(item.answer)) } : {}),
            solution: part('**' + (lang === 'vi' ? 'Đáp án' : 'Answer') + '** ' + item.answer, 'answer') + part(item.solution, 'solution'),
            url: root + bankSource(ref)
          };
        }))
    };
    selectPaper(pool);
    return [paper.id, pool];
  }));
}

module.exports = { mockPages, topicPools, generatedMockPools, schoolGeneratedMocks, mockTitle: (lang) => WORDS[lang].title, hasMock: (id) => papers.some((paper) => paper.id === id) };
