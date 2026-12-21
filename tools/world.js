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
  glossary: { en: 'maths-glossary', vi: 'tu-dien-toan' }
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
    gradeLineMore: 'Other countries'
  },
  vi: {
    levelNav: 'Tìm lớp phù hợp', levelDesc: 'Lớp ở các nước tương ứng lớp nào',
    levelTitle: 'Tìm lớp phù hợp: lớp của Lemonmath và lớp học ở các nước',
    levelLead: 'Lớp 1–12 của Lemonmath theo chương trình Việt Nam. Nếu bạn học ở nước khác hoặc trường quốc tế, bảng dưới đây cho biết lớp nào hợp với tuổi và năm học của bạn. Mỗi nước sắp xếp chủ đề hơi khác nhau, nên khi gặp bài lạ, hãy mở mục lục chủ đề để tìm cùng nội dung ở lớp khác.',
    levelHow: 'Cách dùng: tìm năm học của bạn trong cột của nước mình, rồi mở lớp Lemonmath ở cột đầu. Còn băn khoăn thì bắt đầu thấp hơn một lớp: mấy bài đầu thấy dễ cũng là cách tốt để vững tin.',
    grade: 'Lemonmath', age: 'Tuổi', open: 'Mở',
    pathsH: 'Khoá học và kì thi', pathsLead: 'Nếu bạn học theo một khoá học hay kì thi có tên, đây là các lớp và bài nên dùng.',
    grades: 'Lớp', track: 'Bài ôn thi',
    note: 'Tuổi chỉ là gần đúng: tuổi vào lớp 1 và ngày chốt tuổi khác nhau giữa các nước, các bang.',
    topicsNav: 'Mục lục chủ đề A–Z', topicsDesc: 'Tra một chủ đề ở mọi lớp 1–12',
    topicsTitle: 'Mục lục chủ đề Toán A–Z',
    topicsLead: 'Tra chủ đề theo tên để thấy mọi bài của Lemonmath về chủ đề đó, từ ý đầu tiên ở tiểu học đến mức ôn thi. Rất tiện khi bạn học theo sách khác hoặc chương trình nước ngoài.',
    filter: 'Gõ tên chủ đề, ví dụ: phân số', alsoCalled: 'Tên khác (tiếng Anh)', handbook: 'Cẩm nang', exams: 'Bài ôn thi',
    glossNav: 'Từ điển Toán Anh – Việt', glossDesc: 'Thuật ngữ Toán và cách đọc bằng tiếng Anh',
    glossTitle: 'Từ điển Toán Anh – Việt',
    glossLead: 'Mọi thuật ngữ chính trong các bài học của Lemonmath ở một chỗ, có tiếng Việt và tiếng Anh, kèm đường dẫn đến bài giải thích thuật ngữ đó. Bên dưới danh sách: cách đọc công thức bằng tiếng Anh và những từ khác nhau giữa tiếng Anh – Anh và Anh – Mỹ.',
    glossFilter: 'Gõ một từ tiếng Việt hoặc tiếng Anh', words: (n) => n + ' thuật ngữ', seeLesson: 'bài học',
    sayH: 'Đọc công thức bằng tiếng Anh', sayLead: 'Đọc thành tiếng giúp bạn nhớ công thức và trình bày suy nghĩ trong giờ học bằng tiếng Anh.',
    writtenAs: 'Viết', said: 'Đọc', ukUsH: 'Tiếng Anh – Anh và Anh – Mỹ', uk: 'Anh – Anh', us: 'Anh – Mỹ', vi: 'Tiếng Việt',
    gradeLine: (r) => 'Tuổi ' + r.age + ' · tương đương Grade ' + r.n + ' (Mỹ), Year ' + (r.n + 1) + ' (Anh)',
    gradeLineMore: 'Các nước khác'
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

function build(lang, x) {
  const D = data(x.ROOT);
  if (!D) return;
  const { UI, shell, put, relDir, esc, abs, crumbLD, homeDir, other, gradeDir, lessonDir, handbookDir, HANDBOOKS, grades, tracks, lessons, warn, katex, seoTitle, clip } = x;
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

  /* 1. Find your level */
  page('level', T.levelTitle, T.levelLead, (d) => {
    const sys = D.systems;
    let h = '<p>' + esc(T.levelHow) + '</p>\n<div class="table-wrap"><table class="world-table"><thead><tr><th>' + esc(T.grade) + '</th><th>' + esc(T.age) + '</th>' +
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
    return h + '</ul>\n<p><a href="' + relDir(d, dirOf('topics', lang)) + '">🔎 ' + esc(T.topicsNav) + ' →</a> · <a href="' + relDir(d, dirOf('glossary', lang)) + '">📖 ' + esc(T.glossNav) + ' →</a></p>\n';
  });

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
      h += '<section class="world-topic" data-k="' + esc(keys) + '"><h3>' + esc(t[L]) + (lang === 'vi' ? ' <small lang="en">' + esc(t.en) + '</small>' : '') + '</h3>' +
        (t.also && t.also.length ? '<p class="world-also">' + esc(T.alsoCalled) + ': <span lang="en">' + esc(t.also.join(', ')) + '</span></p>' : '') + '<ul>' +
        byGrade.map((r) => '<li><b>' + esc(U.grade(r.n)) + '</b> ' + r.ls.map(link).join(' · ') + '</li>').join('') +
        (hbs.length ? '<li><b>📘 ' + esc(T.handbook) + '</b> ' + hbs.map((hb) => '<a href="' + relDir(d, handbookDir(lang, hb)) + '">' + esc(hb.meta.title) + ' (' + esc(U.grade(hb.grade.n)) + ')</a>').join(' · ') + '</li>' : '') +
        (exam.length ? '<li><b>🎯 ' + esc(T.exams) + '</b> ' + exam.map((l) => link(l) + ' <small>(' + esc(l.chapter.grade[L]) + ')</small>').join(' · ') + '</li>' : '') +
        '</ul></section>\n';
    });
    return h + '<p><a href="' + relDir(d, dirOf('level', lang)) + '">🌍 ' + esc(T.levelNav) + ' →</a> · <a href="' + relDir(d, dirOf('glossary', lang)) + '">📖 ' + esc(T.glossNav) + ' →</a></p>\n';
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
  page('glossary', T.glossTitle, T.glossLead, (d) => {
    let h = filterBox(T.glossFilter, 'world-term') + '<p class="world-count">' + esc(T.words(terms.length)) + ' · <a href="#say">' + esc(T.sayH) + '</a> · <a href="#uk-us">' + esc(T.ukUsH) + '</a></p>\n' +
      '<dl class="world-gloss">\n';
    terms.forEach((t) => {
      h += '<div class="world-term" data-k="' + esc(plain(t[first] + ' ' + t.others.join(' ')).toLowerCase()) + '"><dt lang="' + first + '">' + rich(t[first]) + '</dt><dd><span lang="' + second + '">' + t.others.map(rich).join(' · ') + '</span>' +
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

module.exports = { build, navItems, gradeLine, dirOf };
