'use strict';
/*
 * Pages for learners outside Vietnam (21/12/2026, owner chose "Đợt A"): data in data/world.json.
 *   Find your level   /find-your-level/  · /vi/tim-lop-phu-hop/   grade ↔ age, US, England, Australia, India, Singapore, IB
 *   Topic index A–Z   /topics/           · /vi/chu-de/            every topic → lessons in each grade, handbooks, exam lessons
 *   Maths glossary    /maths-glossary/   · /vi/tu-dien-toan/      the :::terms boxes of all lessons, how to say maths aloud, UK/US words
 * Each page is one file per language. A lesson id in data/world.json that is not in the curriculum is skipped with a warning.
 */
const fs = require('fs');
const path = require('path');
const px = path.posix;

const DIRS = {
  level: { en: 'find-your-level', vi: 'tim-lop-phu-hop' },
  topics: { en: 'topics', vi: 'chu-de' },
  glossary: { en: 'maths-glossary', vi: 'tu-dien-toan' },
  core: { en: 'common-core', vi: 'chuan-common-core' }
};
const TEXT = {
  en: {
    levelNav: 'Find your level', levelDesc: 'Your country’s school year → Lemonmath grade',
    levelTitle: 'Find your level: Lemonmath grades and school years around the world',
    levelLead: 'Lemonmath’s Grades 1–12 follow Vietnam’s curriculum. Wherever you go to school, this table shows which grade suits your age and school year. Countries teach topics in a slightly different order, so if a lesson looks new, open the topic index and find the same idea in another grade.',
    levelHow: 'How to use it: find your school year in your country’s column, then open the Lemonmath grade on the left. Not sure? Start one grade lower; the first lessons will feel easy, and that is a good way to build confidence.',
    grade: 'Lemonmath', age: 'Age', open: 'Open',
    pathsH: 'Courses and exams', pathsLead: 'If you study a named course or exam, these are the grades and lessons to use.',
    grades: 'Grades', track: 'Exam lessons',
    note: 'Ages are approximate: school starting ages and cut-off dates differ between countries and states.',
    topicsNav: 'Topic index A–Z', topicsDesc: 'Find any topic across Grades 1–12',
    topicsTitle: 'Maths topic index A–Z',
    topicsLead: 'Look up a topic by name and see every Lemonmath lesson on it, from the first idea in primary school to exam level. Useful when your school teaches topics in a different order from Vietnam’s curriculum.',
    filter: 'Type a topic, e.g. fractions', alsoCalled: 'Also called', handbook: 'Handbook', exams: 'Exam lessons',
    glossNav: 'Maths glossary', glossDesc: 'English–Vietnamese maths words, said aloud',
    glossTitle: 'Maths glossary: English and Vietnamese maths words',
    glossLead: 'Every key word from Lemonmath’s lessons in one place, in English and Vietnamese, with a link to the lesson where it is explained. Below the word list: how to read maths aloud in English, and the words that differ between British and American English.',
    glossFilter: 'Type a word in English or Vietnamese', words: (n) => n + ' words', seeLesson: 'lesson',
    sayH: 'How to say maths aloud in English', sayLead: 'Reading a formula aloud helps you remember it and explain your thinking in class.',
    writtenAs: 'Written', said: 'Said', ukUsH: 'British and American English', uk: 'British English', us: 'American English', vi: 'Tiếng Việt',
    gradeLine: (r) => 'Ages ' + r.age + ' · about US ' + r.us + ' · England ' + r.england.replace(/ \(.*\)$/, ''),
    gradeLineMore: 'Other countries',
    byCountryH: 'Guides for your country', byCountryLead: 'Each guide lists the topics of that country’s syllabus and the Lemonmath lessons that teach them.',
    coreNav: 'US Common Core map (K–8)', coreDesc: 'Find lessons by standard code, such as 6.RP.A.3',
    coreTitle: 'Common Core maths standards (K–8) and Lemonmath lessons',
    coreLead: 'If you learn in the United States, look up a Common Core standard by its code and open the Lemonmath lessons that teach it. Lemonmath follows Vietnam’s curriculum, so a standard may be taught in a lower or higher grade than in your school; the content is what matters.',
    coreFilter: 'Type a code or a topic, e.g. 5.NF or fractions', coreCount: (a, b) => a + ' of ' + b + ' standards have lessons', coreNone: 'Not on Lemonmath yet',
    coreGrade: (g) => (g === 'K' ? 'Kindergarten' : 'Grade ' + g), coreCode: 'Code', coreWhat: 'What it asks (in our words)', coreLessons: 'Lemonmath lessons',
    coreSource: 'Standard codes from the Common Core State Standards for Mathematics (Common Core State Standards © 2010 National Governors Association Center for Best Practices and Council of Chief State School Officers). Summaries are written by Lemonmath; read the full wording on the official site.',
    guideFacts: 'About the exam', guideTopics: 'Topics and lessons', guideTips: 'Tips for using Lemonmath', guideNone: 'not on Lemonmath yet',
    guideChecked: (dt) => 'Checked on ' + Number(dt.slice(8)) + ' ' + ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][Number(dt.slice(5, 7)) - 1] + ' ' + dt.slice(0, 4) + ' against',
    guideBack: '← Find your level',
    bankH: 'Practice questions for this exam', bankLead: 'Original questions in the style of the exam, written by Lemonmath, each with a worked solution.',
    contestsH: 'Maths contests', contestsLead: 'Original practice questions in the style of popular maths contests:',
    quizH: 'Not sure where to start? Try 12 quick questions',
    quizLead: 'The questions go from easy to hard, from Grade 2 to Grade 12. Answer the ones you can and leave the rest; it takes about five minutes, and nothing is saved or sent anywhere.',
    quizBtn: 'Show my starting grade', quizAns: 'Answer: ',
    quizResult: 'You got {n} of 12 right. A good place to start is {g}.', quizAll: 'You got all 12 right! Grade 12 and the exam courses are ready for you.',
    quizNote: 'This is only a quick guide: twelve questions cannot see everything you know. If the lessons feel too easy, move up a grade; if they feel hard, step back one.',
    plainN: (n) => n + ' words have a short meaning in plain English'
  },
  vi: {
    levelNav: 'Tìm lớp phù hợp', levelDesc: 'Lớp ở các nước tương ứng lớp nào',
    levelTitle: 'Tìm lớp phù hợp: lớp của Lemonmath và lớp học ở các nước',
    levelLead: 'Lớp 1–12 của Lemonmath theo chương trình Việt Nam, còn bảng dưới giúp bạn học quốc tế hay ở nước ngoài tìm đúng lớp theo tuổi. Khi gặp bài lạ, bạn mở mục lục chủ đề để tìm nội dung tương ứng ở lớp khác.',
    levelHow: 'Cách dùng: tìm năm học của bạn trong cột của nước mình, rồi mở lớp Lemonmath ở cột đầu. Còn băn khoăn thì bắt đầu thấp hơn một lớp: những bài đầu thấy dễ cũng là cách tốt để vững tin.',
    grade: 'Lemonmath', age: 'Tuổi', open: 'Mở',
    pathsH: 'Khoá học và kì thi', pathsLead: 'Nếu bạn học theo một khoá học hay kì thi có tên, đây là các lớp và bài nên dùng.',
    grades: 'Lớp', track: 'Bài ôn thi',
    note: 'Tuổi chỉ là gần đúng: tuổi vào lớp 1 và ngày chốt tuổi khác nhau giữa các nước, các bang.',
    topicsNav: 'Mục lục chủ đề A–Z', topicsDesc: 'Tra một chủ đề ở mọi lớp 1–12',
    topicsTitle: 'Mục lục chủ đề Toán A–Z',
    topicsLead: 'Tra chủ đề theo tên để nối liền mọi bài học trên Lemonmath từ tiểu học đến ôn thi. Cách này rất hữu ích khi bạn học theo bộ sách khác hoặc chương trình nước ngoài.',
    filter: 'Gõ tên chủ đề, ví dụ: phân số', alsoCalled: 'Tên khác (tiếng Anh)', handbook: 'Cẩm nang', exams: 'Bài ôn thi',
    glossNav: 'Từ điển Toán Anh – Việt', glossDesc: 'Thuật ngữ Toán và cách đọc bằng tiếng Anh',
    glossTitle: 'Từ điển Toán Anh – Việt',
    glossLead: 'Toàn bộ thuật ngữ chính trên Lemonmath được xếp gọn theo cặp Việt – Anh kèm đường dẫn bài giải thích, cách đọc công thức và khác biệt Anh – Anh với Anh – Mỹ. Nắm vững từ vựng giúp bạn đọc đề tiếng Anh mạch lạc hơn.',
    glossFilter: 'Gõ một từ tiếng Việt hoặc tiếng Anh', words: (n) => n + ' thuật ngữ', seeLesson: 'bài học',
    sayH: 'Đọc công thức bằng tiếng Anh', sayLead: 'Đọc thành tiếng giúp bạn nhớ công thức và trình bày suy nghĩ trong giờ học bằng tiếng Anh.',
    writtenAs: 'Viết', said: 'Đọc', ukUsH: 'Tiếng Anh – Anh và Anh – Mỹ', uk: 'Anh – Anh', us: 'Anh – Mỹ', vi: 'Tiếng Việt',
    gradeLine: (r) => 'Tuổi ' + r.age + ' · tương đương Grade ' + r.n + ' (Mỹ), Year ' + (r.n + 1) + ' (Anh)',
    gradeLineMore: 'Các nước khác',
    byCountryH: 'Hướng dẫn theo từng nước', byCountryLead: 'Mỗi trang liệt kê các chủ đề trong chương trình của nước đó và những bài Lemonmath dạy chủ đề ấy.',
    coreNav: 'Chuẩn Common Core của Mỹ (K–8)', coreDesc: 'Tra bài theo mã chuẩn, ví dụ 6.RP.A.3',
    coreTitle: 'Chuẩn Toán Common Core (K–8) và các bài của Lemonmath',
    coreLead: 'Học sinh theo chương trình Mỹ có thể tra mã chuẩn Common Core để mở ngay bài tương ứng trên Lemonmath. Vì lộ trình Việt Nam xếp thứ tự khác, bạn cứ chọn theo đúng nội dung đang cần học.',
    coreFilter: 'Gõ mã chuẩn hoặc chủ đề, ví dụ 5.NF hay phân số', coreCount: (a, b) => a + '/' + b + ' chuẩn đã có bài học', coreNone: 'Lemonmath chưa có bài',
    coreGrade: (g) => (g === 'K' ? 'Mẫu giáo lớn (Kindergarten)' : 'Grade ' + g), coreCode: 'Mã', coreWhat: 'Yêu cầu (Lemonmath tóm tắt)', coreLessons: 'Bài Lemonmath',
    coreSource: 'Mã chuẩn lấy từ Common Core State Standards for Mathematics (Common Core State Standards © 2010 National Governors Association Center for Best Practices and Council of Chief State School Officers). Phần tóm tắt do Lemonmath viết; lời văn đầy đủ xem ở trang chính thức.',
    guideFacts: 'Về kì thi', guideTopics: 'Chủ đề và bài học', guideTips: 'Mẹo dùng Lemonmath', guideNone: 'Lemonmath chưa có bài',
    guideChecked: (dt) => 'Đối chiếu ngày ' + Number(dt.slice(8)) + '/' + Number(dt.slice(5, 7)) + '/' + dt.slice(0, 4) + ' với',
    guideBack: '← Tìm lớp phù hợp',
    bankH: 'Câu hỏi luyện tập cho kì thi này', bankLead: 'Câu hỏi theo dạng của kì thi, do Lemonmath tự soạn, câu nào cũng có lời giải từng bước.',
    contestsH: 'Các cuộc thi Toán', contestsLead: 'Câu hỏi luyện tự soạn theo dạng của những cuộc thi Toán quen thuộc:',
    quizH: 'Chưa biết bắt đầu từ đâu? Thử 12 câu hỏi nhanh',
    quizLead: 'Các câu đi từ dễ đến khó, từ lớp 2 đến lớp 12. Bạn cứ làm những câu mình làm được và để trống những câu chưa biết; chỉ mất chừng năm phút, và kết quả không được lưu hay gửi đi đâu cả.',
    quizBtn: 'Xem lớp nên bắt đầu', quizAns: 'Đáp án: ',
    quizResult: 'Bạn làm đúng {n}/12 câu. Lớp nên bắt đầu là {g}.', quizAll: 'Bạn làm đúng cả 12 câu! Lớp 12 và các khoá ôn thi đang chờ bạn.',
    quizNote: 'Đây chỉ là gợi ý nhanh: mười hai câu hỏi không thể thấy hết những gì bạn biết. Nếu thấy bài dễ quá, bạn cứ lên một lớp; thấy khó thì lùi lại một lớp, chẳng có gì phải ngại.',
    plainN: (n) => n + ' từ có lời giải nghĩa ngắn bằng tiếng Anh đơn giản'
  }
};
const VI_MARK = /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹàáãèéìíòóõùúýĐ]/i;

let DATA = null;
function data(ROOT) {
  if (DATA) return DATA;
  const f = path.join(ROOT, 'data', 'world.json');
  DATA = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
  return DATA;
}
const dirOf = (kind, lang) => px.join(lang === 'vi' ? 'vi' : '', DIRS[kind][lang]);

/* menu items for the Resources group in build.js */
function navItems(lang) {
  const T = TEXT[lang];
  return [[dirOf('level', lang), T.levelNav, T.levelDesc], [dirOf('topics', lang), T.topicsNav, T.topicsDesc], [dirOf('glossary', lang), T.glossNav, T.glossDesc]];
}

/* the small line under the heading of each grade page */
function gradeLine(lang, ROOT, g, d, relDir, esc) {
  const D = data(ROOT);
  if (!D || g.exam) return '';
  const r = D.levels.find((x) => x.n === g.n);
  if (!r) return '';
  return '<p class="world-line">🌍 ' + esc(TEXT[lang].gradeLine(r)) + ' · <a href="' + relDir(d, dirOf('level', lang)) + '">' + esc(TEXT[lang].gradeLineMore) + ' →</a></p>\n';
}

/* a topic's anchor on the topic index (22/12/2026): tool pages link straight to it */
const topicId = (en) => 'topic-' + String(en).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
/* a topic for a tool page: its names, anchor and the Vietnamese school grades its lessons sit in */
function topicInfo(ROOT, en, lessons) {
  const D = data(ROOT);
  const t = D && D.topics.find((x) => x.en === en);
  if (!t) return null;
  const set = new Set(t.lessons);
  const ns = lessons.filter((l) => set.has(l.id) && !l.chapter.grade.exam).map((l) => l.chapter.grade.n);
  return { en: t.en, vi: t.vi, id: topicId(t.en), from: ns.length ? Math.min(...ns) : 0, to: ns.length ? Math.max(...ns) : 0 };
}

function build(lang, x) {
  const D = data(x.ROOT);
  if (!D) return;
  const { UI, shell, put, relDir, esc, abs, crumbLD, homeDir, other, gradeDir, lessonDir, handbookDir, HANDBOOKS, grades, tracks, lessons, warn, katex, seoTitle, clip, examBankDir } = x;
  const T = TEXT[lang], U = UI[lang], L = lang;
  const byId = new Map(lessons.map((ls) => [ls.id, ls]));
  const crumbs = (d) => '<nav class="crumbs" aria-label="' + esc(U.breadcrumb) + '"><a href="' + relDir(d, homeDir(lang)) + '">' + esc(U.home) + '</a></nav>\n';
  const tex = (s) => { try { return katex.renderToString(s, { throwOnError: true, strict: 'ignore' }); } catch (e) { warn('data/world.json: ' + e.message); return esc(s); } };
  // terms may hold inline TeX such as "$n$th root"
  const rich = (str) => String(str).split(/(\$[^$]+\$)/).map((part) => /^\$[^$]+\$$/.test(part) ? tex(part.slice(1, -1)) : esc(part)).join('');
  const plain = (str) => String(str).replace(/\$/g, '').replace(/^[(“"']/, '');
  const filterBox = (ph, target) => '<p class="world-filter"><input type="search" placeholder="' + esc(ph) + '" aria-label="' + esc(ph) + '" data-filter="' + target + '"></p>\n';
  const page = (kind, title, lead, body, extra) => {
    const d = dirOf(kind, lang), alt = dirOf(kind, other(lang));
    put(lang, d, alt, shell(Object.assign({ lang, dir: d, altDir: alt, title: seoTitle(title), description: clip(lead, 160),
      body: '<article class="lesson about world-page">' + crumbs(d) + '<h1>' + esc(title) + '</h1>\n<p class="lead">' + esc(lead) + '</p>\n' + body(d) + '</article>',
      styles: ['assets/world.css'], scripts: ['assets/world.js'],
      jsonld: [crumbLD([{ name: U.home, url: abs(homeDir(lang)) }, { name: title, url: abs(d) }])] }, extra || {})), x.modified);
  };
  const trackOf = (id) => tracks.find((t) => t.exam && t.id === id && t.status === 'full');
  const gradeOf = (n) => grades.find((g) => g.n === n);
  const readJson = (f) => { const file = path.join(x.ROOT, 'data', f); return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : null; };
  const GD = readJson('world-guides.json'), CORE = readJson('common-core.json'), PLAIN = readJson('plain-english.json'), QUIZ = readJson('placement.json');
  /* practice-question banks (data/question-bank-exams.json, tools/exam-question-bank.js) for each guide, 23/12/2026 */
  const BANKS = { singapore: ['psle', 'sec-math'], australia: ['naplan'], india: ['cbse-10', 'jee-main'], england: ['gcse', 'edexcel-igcse'], 'usa-high-school': ['sat', 'act', 'ap-precalculus', 'ap-calculus', 'ap-statistics'] };
  const CONTESTS = ['amc8', 'amc10-12', 'kangaroo'];
  const QB = readJson('question-bank-exams.json'), bankTitle = new Map(((QB && QB.exams) || []).map((e) => [e.id, e.title]));
  const bankLinks = (d, ids) => ids.filter((id) => bankTitle.has(id) && examBankDir).map((id) => '<a href="' + relDir(d, px.join(examBankDir(lang), id)) + '">' + esc(bankTitle.get(id)[L]) + '</a>').join(' · ');
  const guides = () => (GD && GD.guides) || [];
  const guideDir = (g, lg) => px.join(dirOf('level', lg), g.id);
  const lessonLinks = (d, ids, none) => {
    const ls = (ids || []).map((id) => { const l = byId.get(id); if (!l && lang === 'en') warn('world: không có bài "' + id + '"'); return l; }).filter(Boolean);
    return ls.length ? ls.map((l) => '<a href="' + relDir(d, lessonDir(lang, l)) + '">' + esc(l.content[lang].meta.title || l[lang]) + '</a>' +
      (l.chapter.grade.exam ? ' <small>(' + esc(l.chapter.grade[L]) + ')</small>' : ' <small>(' + esc(U.grade(l.chapter.grade.n)) + ')</small>')).join(' · ') : '<span class="world-none">' + esc(none) + '</span>';
  };

  /* quick placement check (data/placement.json, 23/12/2026): graded in the browser by assets/world.js, nothing is stored */
  const quiz = (d) => {
    if (!QUIZ || !QUIZ.questions) return '';
    const urls = {};
    for (let n = 1; n <= 12; n++) { const g = gradeOf(n); if (g) urls[n] = [relDir(d, gradeDir(lang, g)), U.grade(n)]; }
    const words = { result: T.quizResult, all: T.quizAll, ans: T.quizAns };
    return '<section class="world-quiz" id="placement" data-urls="' + esc(JSON.stringify(urls)) + '" data-t="' + esc(JSON.stringify(words)) + '"><h2>' + esc(T.quizH) + '</h2>\n<p>' + esc(T.quizLead) + '</p>\n<ol>' +
      QUIZ.questions.map((q, i) => '<li data-g="' + q.grade + '" data-a="' + q.answer + '"><p>' + rich(q[L]) + '</p><div class="world-opts">' +
        q.options[L].map((o, j) => '<label><input type="radio" name="pq' + i + '" value="' + j + '"> ' + rich(o) + '</label>').join('') + '</div><p class="world-q-ans" hidden></p></li>').join('\n') +
      '</ol>\n<p><button type="button" class="btn btn-primary world-quiz-go">' + esc(T.quizBtn) + '</button></p>\n<p class="world-quiz-out" role="status" aria-live="polite"></p>\n<p class="world-note">' + esc(T.quizNote) + '</p></section>\n';
  };

  /* 1. Find your level */
  page('level', T.levelTitle, T.levelLead, (d) => {
    const sys = D.systems;
    let h = quiz(d) + '<p>' + esc(T.levelHow) + '</p>\n<div class="table-wrap"><table class="world-table"><thead><tr><th>' + esc(T.grade) + '</th><th>' + esc(T.age) + '</th>' +
      sys.map((s) => '<th>' + esc(s[L]) + '</th>').join('') + '</tr></thead><tbody>\n';
    D.levels.forEach((r) => {
      const g = gradeOf(r.n);
      h += '<tr><th scope="row">' + (g ? '<a href="' + relDir(d, gradeDir(lang, g)) + '">' + esc(U.grade(r.n)) + '</a>' : esc(U.grade(r.n))) + '</th><td>' + esc(r.age) + '</td>' +
        sys.map((s) => '<td>' + esc(r[s.id]) + '</td>').join('') + '</tr>\n';
    });
    h += '</tbody></table></div>\n<p class="world-note">' + esc(T.note) + '</p>\n<h2>' + esc(T.pathsH) + '</h2>\n<p>' + esc(T.pathsLead) + '</p>\n<ul class="world-paths">\n';
    D.paths.forEach((p) => {
      const t = p.track && trackOf(p.track);
      if (!p.grades.length && !t) return;
      const gl = p.grades.map((n) => gradeOf(n)).filter(Boolean).map((g) => '<a href="' + relDir(d, gradeDir(lang, g)) + '">' + esc(String(g.n)) + '</a>').join(', ');
      h += '<li><b>' + esc(p[L]) + '</b><span>' + esc(p.note[L]) + '</span><small>' + (gl ? esc(T.grades) + ' ' + gl : '') + (gl && t ? ' · ' : '') +
        (t ? '<a href="' + relDir(d, gradeDir(lang, t)) + '">' + esc(T.track) + ': ' + esc(t[L]) + ' →</a>' : '') + '</small></li>\n';
    });
    const G = guides();
    h += '</ul>\n';
    if (G.length || CORE) h += '<h2>' + esc(T.byCountryH) + '</h2>\n<p>' + esc(T.byCountryLead) + '</p>\n<ul class="world-paths">' +
      G.map((g) => '<li><a href="' + relDir(d, guideDir(g, lang)) + '"><b>' + esc(g[L].title) + '</b></a><span>' + esc(g[L].exam) + '</span></li>').join('') +
      (CORE ? '<li><a href="' + relDir(d, dirOf('core', lang)) + '"><b>' + esc(T.coreNav) + '</b></a><span>' + esc(T.coreDesc) + '</span></li>' : '') + '</ul>\n';
    if (bankLinks(d, CONTESTS)) h += '<h2>' + esc(T.contestsH) + '</h2>\n<p>' + esc(T.contestsLead) + ' ' + bankLinks(d, CONTESTS) + '</p>\n';
    return h + '<p><a href="' + relDir(d, dirOf('topics', lang)) + '">🔎 ' + esc(T.topicsNav) + ' →</a> · <a href="' + relDir(d, dirOf('glossary', lang)) + '">📖 ' + esc(T.glossNav) + ' →</a></p>\n';
  }, { math: true });

  /* 2. Topic index A–Z */
  const coll = new Intl.Collator(lang === 'vi' ? 'vi' : 'en');
  const topics = D.topics.map((t) => {
    const ls = t.lessons.map((id) => { const l = byId.get(id); if (!l && lang === 'en') warn('data/world.json: chủ đề "' + t.en + '": không có bài "' + id + '"'); return l; }).filter(Boolean);
    return Object.assign({}, t, { ls });
  }).filter((t) => t.ls.length).sort((a, b) => coll.compare(a[L], b[L]));
  page('topics', T.topicsTitle, T.topicsLead, (d) => {
    const letter = (s) => s.normalize('NFD').charAt(0).toUpperCase();
    const letters = [...new Set(topics.map((t) => letter(t[L])))];
    let h = filterBox(T.filter, 'world-topic') + '<nav class="world-az" aria-label="A–Z">' + letters.map((c) => '<a href="#t-' + c + '">' + c + '</a>').join('') + '</nav>\n';
    let last = '';
    topics.forEach((t) => {
      const c = letter(t[L]);
      if (c !== last) { h += '<h2 id="t-' + c + '" class="world-letter">' + c + '</h2>\n'; last = c; }
      const school = t.ls.filter((l) => !l.chapter.grade.exam), exam = t.ls.filter((l) => l.chapter.grade.exam);
      const byGrade = [];
      school.forEach((l) => { const n = l.chapter.grade.n; let row = byGrade.find((r) => r.n === n); if (!row) byGrade.push(row = { n, ls: [] }); row.ls.push(l); });
      byGrade.sort((a, b) => a.n - b.n);
      const chs = new Set(school.map((l) => l.chapter));
      const hbs = (HANDBOOKS[lang] || []).filter((hb) => hb.chapters.some((c) => chs.has(c)));
      const link = (l) => '<a href="' + relDir(d, lessonDir(lang, l)) + '">' + esc(l.content[lang].meta.title || l[lang]) + '</a>';
      const keys = [t.en, t.vi].concat(t.also || []).join(' ').toLowerCase();
      h += '<section class="world-topic" id="' + topicId(t.en) + '" data-k="' + esc(keys) + '"><h3>' + esc(t[L]) + (lang === 'vi' ? ' <small lang="en">' + esc(t.en) + '</small>' : '') + '</h3>' +
        (t.also && t.also.length ? '<p class="world-also">' + esc(T.alsoCalled) + ': <span lang="en">' + esc(t.also.join(', ')) + '</span></p>' : '') + '<ul>' +
        byGrade.map((r) => '<li><b>' + esc(U.grade(r.n)) + '</b> ' + r.ls.map(link).join(' · ') + '</li>').join('') +
        (hbs.length ? '<li><b>📘 ' + esc(T.handbook) + '</b> ' + hbs.map((hb) => '<a href="' + relDir(d, handbookDir(lang, hb)) + '">' + esc(hb.meta.title) + ' (' + esc(U.grade(hb.grade.n)) + ')</a>').join(' · ') + '</li>' : '') +
        (exam.length ? '<li><b>🎯 ' + esc(T.exams) + '</b> ' + exam.map((l) => link(l) + ' <small>(' + esc(l.chapter.grade[L]) + ')</small>').join(' · ') + '</li>' : '') +
        '</ul></section>\n';
    });
    return h + '<p><a href="' + relDir(d, dirOf('level', lang)) + '">🌍 ' + esc(T.levelNav) + ' →</a> · <a href="' + relDir(d, dirOf('glossary', lang)) + '">📖 ' + esc(T.glossNav) + ' →</a></p>\n';
  });

  /* 4. Country guides: /find-your-level/<id>/ (data/world-guides.json, 22/12/2026) */
  guides().forEach((g) => {
    const t = g[L], d = guideDir(g, lang), alt = guideDir(g, other(lang)), lvl = dirOf('level', lang);
    const body = '<article class="lesson about world-page"><nav class="crumbs" aria-label="' + esc(U.breadcrumb) + '"><a href="' + relDir(d, homeDir(lang)) + '">' + esc(U.home) + '</a><span aria-hidden="true">›</span><a href="' + relDir(d, lvl) + '">' + esc(T.levelNav) + '</a></nav>\n' +
      '<h1>' + esc(t.title) + '</h1>\n<p class="lead">' + esc(t.lead) + '</p>\n<p>' + esc(t.exam) + '</p>\n' +
      (g.facts && g.facts.length ? '<h2>' + esc(T.guideFacts) + '</h2>\n<ul>' + g.facts.map((f) => '<li>' + esc(f[L]) + '</li>').join('') + '</ul>\n' : '') +
      '<h2>' + esc(T.guideTopics) + '</h2>\n' + filterBox(T.filter, 'world-topic') +
      g.sections.map((sec) => '<h3>' + esc(sec[L]) + '</h3>\n' + sec.items.map((it) => '<section class="world-topic" data-k="' + esc((it.en + ' ' + it.vi).toLowerCase()) + '"><p><b>' + esc(it[L]) + '</b><br>' + lessonLinks(d, it.lessons, T.guideNone) + '</p></section>').join('\n')).join('\n') +
      (g.tips && g.tips.length ? '<h2>' + esc(T.guideTips) + '</h2>\n<ul>' + g.tips.map((f) => '<li>' + esc(f[L]) + '</li>').join('') + '</ul>\n' : '') +
      (BANKS[g.id] && bankLinks(d, BANKS[g.id]) ? '<h2>' + esc(T.bankH) + '</h2>\n<p>' + esc(T.bankLead) + '</p>\n<p class="world-banks">🎯 ' + bankLinks(d, BANKS[g.id]) + '</p>\n' : '') +
      (g.sources && g.sources.length ? '<p class="world-note">' + esc(T.guideChecked(g.checked || '2026-12-22')) + ' ' + g.sources.map((s) => '<a href="' + esc(s.url) + '" rel="noopener">' + esc(s.name) + '</a>').join(', ') + '.</p>\n' : '') +
      '<p><a href="' + relDir(d, lvl) + '">' + esc(T.guideBack) + '</a> · <a href="' + relDir(d, dirOf('topics', lang)) + '">🔎 ' + esc(T.topicsNav) + '</a></p></article>';
    put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: seoTitle(t.title), description: clip(t.lead, 160), body, styles: ['assets/world.css'], scripts: ['assets/world.js'],
      jsonld: [crumbLD([{ name: U.home, url: abs(homeDir(lang)) }, { name: T.levelNav, url: abs(lvl) }, { name: t.title, url: abs(d) }])] }), x.modified);
  });

  /* 5. Common Core K–8 map (data/common-core.json, 22/12/2026) */
  if (CORE) page('core', T.coreTitle, T.coreLead, (d) => {
    const order = ['K', '1', '2', '3', '4', '5', '6', '7', '8'];
    const st = CORE.standards, done = st.filter((s) => (s.lessons || []).some((id) => byId.has(id))).length;
    let h = filterBox(T.coreFilter, 'world-cc') + '<p class="world-count">' + esc(T.coreCount(done, st.length)) + '</p>\n<nav class="world-az" aria-label="Grades">' +
      order.filter((g) => st.some((s) => s.grade === g)).map((g) => '<a href="#cc-' + g + '">' + g + '</a>').join('') + '</nav>\n';
    order.forEach((g) => {
      const rows = st.filter((s) => s.grade === g);
      if (!rows.length) return;
      h += '<h2 id="cc-' + g + '" class="world-letter">' + esc(T.coreGrade(g)) + '</h2>\n';
      [...new Set(rows.map((s) => s.domain))].forEach((dm) => {
        const D2 = (CORE.domains || {})[dm] || {};
        h += '<h3>' + esc(D2[L] || dm) + ' <small>(' + esc(dm) + ')</small></h3>\n<div class="table-wrap"><table class="world-table"><thead><tr><th>' + esc(T.coreCode) + '</th><th>' + esc(T.coreWhat) + '</th><th>' + esc(T.coreLessons) + '</th></tr></thead><tbody>' +
          rows.filter((s) => s.domain === dm).map((s) => '<tr class="world-cc" data-k="' + esc((s.code + ' ' + s.en + ' ' + s.vi).toLowerCase()) + '"><td><b>' + esc(s.code) + '</b></td><td>' + esc(s[L]) + '</td><td>' + lessonLinks(d, s.lessons, T.coreNone) + '</td></tr>').join('') + '</tbody></table></div>\n';
      });
    });
    return h + '<p class="world-note">' + esc(T.coreSource) + ' <a href="' + esc(CORE.source.url) + '" rel="noopener">' + esc(CORE.source.name) + '</a></p>\n<p><a href="' + relDir(d, dirOf('level', lang)) + '">' + esc(T.guideBack) + '</a></p>\n';
  });

  /* 3. Glossary: the :::terms boxes of every school lesson (lowest grade first), then the extra notes */
  const seen = new Map();
  lessons.filter((l) => !l.chapter.grade.exam).sort((a, b) => a.chapter.grade.n - b.chapter.grade.n).forEach((l) => {
    const body = l.content.en.body || '';
    const re = /^:::terms[^\n]*\n([\s\S]*?)^:::\s*$/gm;
    let m;
    while ((m = re.exec(body))) {
      m[1].split('\n').forEach((line) => {
        const p = line.match(/^\s*-\s*(.+?)\s*\|\s*(.+?)\s*$/);
        if (!p) return;
        let [a, b] = [p[1], p[2]];
        if (VI_MARK.test(a) && !VI_MARK.test(b)) [a, b] = [b, a];   // a few lessons write "vi | en"
        const key = a.toLowerCase();
        if (!seen.has(key)) seen.set(key, { en: a, vi: b, l });
      });
    }
  });
  const all = [...seen.values()].concat((D.extraTerms || []).map((t) => ({ en: t.en, vi: t.vi, note: t.note[L] })));
  const first = lang === 'vi' ? 'vi' : 'en', second = lang === 'vi' ? 'en' : 'vi';
  // one row per word in the page's language: on the Vietnamese page "ba điểm thẳng hàng" gathers its English words
  const rows = new Map();
  all.forEach((t) => {
    const k = plain(t[first]).toLowerCase(), row = rows.get(k);
    if (!row) rows.set(k, Object.assign({}, t, { others: [t[second]] }));
    else if (!row.others.some((o) => o.toLowerCase() === t[second].toLowerCase())) row.others.push(t[second]);
  });
  const terms = [...rows.values()].sort((a, b) => coll.compare(plain(a[first]), plain(b[first])));
  const meaning = new Map(Object.entries((PLAIN && PLAIN.terms) || {}).map(([k, v]) => [k.toLowerCase(), v]));
  const meanOf = (t) => (lang === 'en' ? meaning.get(String(t.en).toLowerCase()) : '') || '';
  page('glossary', T.glossTitle, T.glossLead, (d) => {
    const nMean = terms.filter(meanOf).length;
    let h = filterBox(T.glossFilter, 'world-term') + '<p class="world-count">' + esc(T.words(terms.length)) + (nMean ? ' · ' + esc(T.plainN(nMean)) : '') + ' · <a href="#say">' + esc(T.sayH) + '</a> · <a href="#uk-us">' + esc(T.ukUsH) + '</a></p>\n' +
      '<dl class="world-gloss">\n';
    terms.forEach((t) => {
      h += '<div class="world-term" data-k="' + esc(plain(t[first] + ' ' + t.others.join(' ')).toLowerCase()) + '"><dt lang="' + first + '">' + rich(t[first]) + (meanOf(t) ? '<span class="world-mean">' + esc(meanOf(t)) + '</span>' : '') + '</dt><dd><span lang="' + second + '">' + t.others.map(rich).join(' · ') + '</span>' +
        (t.note ? ' <small>' + esc(t.note) + '</small>' : '') +
        (t.l ? ' <a class="world-src" href="' + relDir(d, lessonDir(lang, t.l)) + '" title="' + esc(t.l.content[lang].meta.title || '') + '">' + esc(U.grade(t.l.chapter.grade.n)) + ' ' + esc(T.seeLesson) + '</a>' : '') + '</dd></div>\n';
    });
    h += '</dl>\n<h2 id="say">' + esc(T.sayH) + '</h2>\n<p>' + esc(T.sayLead) + '</p>\n<div class="table-wrap"><table class="world-table"><thead><tr><th>' + esc(T.writtenAs) + '</th><th>' + esc(T.said) + '</th></tr></thead><tbody>' +
      D.sayIt.map((s) => '<tr><td>' + tex(s.tex) + '</td><td lang="en">' + esc(s.en) + '</td></tr>').join('') + '</tbody></table></div>\n' +
      '<h2 id="uk-us">' + esc(T.ukUsH) + '</h2>\n<div class="table-wrap"><table class="world-table"><thead><tr><th>' + esc(T.uk) + '</th><th>' + esc(T.us) + '</th><th>' + esc(T.vi) + '</th></tr></thead><tbody>' +
      D.ukUs.map((r) => '<tr><td lang="en">' + esc(r.uk) + '</td><td lang="en">' + esc(r.us) + '</td><td lang="vi">' + esc(r.vi) + '</td></tr>').join('') + '</tbody></table></div>\n' +
      '<p><a href="' + relDir(d, dirOf('topics', lang)) + '">🔎 ' + esc(T.topicsNav) + ' →</a> · <a href="' + relDir(d, dirOf('level', lang)) + '">🌍 ' + esc(T.levelNav) + ' →</a></p>\n';
    return h;
  }, { math: true });
}

module.exports = { build, navItems, gradeLine, dirOf, topicId, topicInfo };
