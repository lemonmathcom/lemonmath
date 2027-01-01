#!/usr/bin/env node
'use strict';

/*
 * Lemonmath site builder (bilingual).
 *
 * Reads data/curriculum.json and the Markdown lessons in content/, and writes a
 * ready-to-publish website into dist/:
 *
 *   English  (root)        /   /grade-10/   /grade-10/<chapter>/   /grade-10/<chapter>/<lesson>/
 *   Vietnamese (/vi/)      /vi/   /vi/lop-10/   /vi/lop-10/<chapter>/   /vi/lop-10/<chapter>/<lesson>/
 *   sitemap.xml, robots.txt, 404.html, search-index.json (per language), assets/
 *   manifest.webmanifest (per language), sw.js, offline.html (install as an app, read offline)
 *
 * Lessons live in content/en/g<N>/<lesson-id>.md and content/vi/g<N>/<lesson-id>.md.
 */

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const crypto = require('crypto');
const zlib = require('zlib');
const katex = require('../assets/tex-style.js').patch(require('katex')); // SGK style: a/b -> stacked fraction, range under max/min/lim
const { marked } = require('marked');
const { render, esc, parseQuiz, optCols } = require('./render.js');
const { renderMiniTests } = require('./lesson-mini-tests.js');
const recovery = require('./recovery');
const { mascot, icon } = require('./art.js');
const { UI } = require('./ui.js');
const world = require('./world.js');   // pages for learners outside Vietnam (21/12/2026)
const examCorner = require('./exam-corner.js');   // Góc ôn thi vào 10, tốt nghiệp, lên lớp 6 (22/12/2026)
const { lessonMeta } = require('./lesson-meta');
const { gradeMeta, chapterMeta } = require('./curriculum-meta');
const { worksheet, chapterPack, PACK_DIR, qrSvg, WS_DIR, WS_LABEL } = require('./worksheet.js');
const { libraryDir, libraryText, renderLibrary, onlineWorksheets, onlineWorksheetDir, onlineWorksheetCredit, worksheetDownload,
  pastPaperCount, pastPapersText, renderPastPapers, latestDocuments, documentByCode } = require('./library.js');
const { PDF_PREVIEW_STYLES, PDF_PREVIEW_SCRIPT, renderPreviewPanel } = require('./library-pdf-preview.js');
const { dropboxPages, dropboxPageDescription, hasDropboxPreviews, renderDropboxCollections, renderDropboxPage } = require('./library-dropbox.js');
const { questionBankDir, questionBankText, prepareQuestionBank, translationSource, writeQuestionBank, renderQuestionBank, teacherBankItems, renderOnlineWorksheet } = require('./question-bank.js');
const { missingFigure, CHECKED_FILE, checkedImagesFile } = require('./figure-rules.js');
const practiceBank = require('./practice-bank.js');
const { authoredHints } = require('./authored-hints.js');
const { journeyDiagnostic } = require('./journey-diagnostic.js');
const { examBankPages, examBankTitle, examTopicPools, examGeneratedPools, schoolGeneratedPools, collectionId, collectionTitle } = require('./exam-question-bank.js');
const skillPractice = require('./skill-practice.js');
const coreSkills = require('./core-skills.js');
const whyMaths = require('./why-maths.js');
const whyChapters = require('./why-chapters.js');
const whyLessons = require('./why-lessons.js');
const labs = require('./labs/index.cjs');
function whyMathsPage(lang) {
  const d = whyMaths.dir(lang), altDir = whyMaths.dir(other(lang));
  const article = PARENT_ARTICLES[lang].find(a => a.id === 'why-learn-maths');
  const page = whyMaths.render(lang, relDir(d, articleDir(lang, article)),
    id => relDir(d, lessonDir(lang, byId[id])),
    n => whyChapters.links(lang, grades.find(g => g.n === n).chapters, ch => relDir(d, chapterDir(lang, ch))));
  put(lang, d, altDir, shell({ ...page, title: seoTitle(page.title), lang, dir: d, altDir, noCalc: true,
    styles: ['assets/why-maths.css'], scripts: ['assets/why-maths.js']
  }), maxDay(['tools/why-maths.js', 'data/why-grades.json', 'data/why-chapters.json'].map(f => isoDay(gitDate(f)))));
}

const spot = require('./spot-error.js');
const discoverMod = require('./discover.js');   // Khám phá Toán học (mẫu 22/12/2026)
let discover = null;
const puzzlesMod = require('./puzzles.js');   // Các tuần trước của Câu đố tuần (22/12/2026)
let puzzles = null;

function spotLink(lang, d, vi, en) {
  return '<a href="' + relDir(d, spot.dir(lang)) + '">' + (lang === 'vi' ? vi : en) + ' →</a>';
}
function notebookHref(lang, d) {
  return relDir(d, journeyDir(lang)) + '#mistakes';
}
function spotHref(lang, d, g, ch, lesson) {
  const hash = lesson ? spot.lessonKey(g.n, lesson.id) : ch ? spot.key(g.n, ch.id) : 'g' + g.n;
  return relDir(d, spot.dir(lang)) + '#' + hash;
}
function spotInvite(lang, d, g, ch, lesson) {
  if (g.exam) return '';
  const label = lang === 'vi' ? 'Tìm bước sai' : 'Spot the error';
  return '<p class="pack-link"><a href="' + spotHref(lang, d, g, ch, lesson) + '">' + label + ' →</a></p>\n';
}
function spotPage(lang) {
  const d = spot.dir(lang), altDir = spot.dir(other(lang));
  const page = spot.render(lang, item => {
    const found = lessons.filter(l => l.id === item.lesson);
    if (found.length !== 1 || found[0].chapter.grade.n !== item.grade) throw Error('Check lesson for grade ' + item.grade);
    return relDir(d, lessonDir(lang, found[0]));
  }, notebookHref(lang,d), (chapter, sheets) => {
    const markup = stackWords(sheets);
    const hash = crypto.createHash('sha256').update(markup).digest('hex').slice(0,12);
    const file = chapter + '-' + hash + '.json';
    fs.mkdirSync(path.join(OUT, d), { recursive:true });
    fs.writeFileSync(path.join(OUT, d, file), JSON.stringify(markup));
    return file;
  });
  put(lang,d,altDir,shell({...page, title: page.title + ' | ' + site.name, lang, dir:d, altDir, noCalc:true, lightPrint:true,
    styles:['assets/spot-error.css'], scripts:['assets/spot-error.js']
  }), maxDay(['data/spot-error.json','data/spot-topics.json','data/spot-lessons.json'].map(f => isoDay(gitDate(f)))));
}
const { mockTitle } = require('./vietnam-mock-exams.js');
const { slim, addScripts } = require('./slim-math.js');
const { stackWords, fractionCss } = require('./plain-fractions.js');
const checks = require('./quick-checks.js');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.resolve(ROOT, process.env.OUT_DIR || 'dist');
const STRICT = process.env.LM_STRICT === '1'; // normally a lesson that has no files yet is simply skipped
const px = path.posix;
const paperFontFaces = ['regular', 'bold', 'italic', 'bolditalic'];
const paperFonts = paperFontFaces
  .map((face) => '/assets/fonts/tex-gyre-schola-2.005/texgyreschola-' + face + '.otf');
const wordFonts = paperFontFaces
  .map((face) => '/assets/fonts/tex-gyre-schola-2.005/schola-print-' + face + '.ttf');

const errors = [];
const warnings = [];
const fail = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const relDir = (from, to) => {
  const r = px.relative(from || '.', to || '.');
  return r ? r + '/' : './';
};
const relFile = (from, file) => px.relative(from || '.', file);
const rel0 = (from, to) => px.relative(from || '.', to || '.') || '.';

function clip(s, n) {
  n = n || 155;
  if (s.length <= n) return s;
  return s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…';
}

function gitDate(file) {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', file], { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    return out || null;
  } catch (e) { return null; }
}
// the day a file first came into the repository (the home page's "Mới bổ sung" box, 20/12/2026)
function gitAdded(file) {
  try {
    const out = execFileSync('git', ['log', '--diff-filter=A', '--follow', '--format=%cI', '--', file], { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim().split('\n');
    return out[out.length - 1] || null;
  } catch (e) { return null; }
}
// the day each content file first came into the repository, in one git call (datePublished in the lesson data, 22/12/2026)
const ADDED = (() => {
  const map = {};
  try {
    const out = execFileSync('git', ['log', '--diff-filter=A', '--format=@%cI', '--name-only', '--', 'content'], { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 256 * 1024 * 1024 }).toString();
    let day = '';
    out.split('\n').forEach((l) => { if (l[0] === '@') day = l.slice(1, 11); else if (l) map[l] = day; });   // newest first: the last one seen is the oldest
  } catch (e) { /* shallow clone or no git: no datePublished */ }
  return map;
})();
/*
 * What a lesson teaches, for its LearningResource data (GEO/AEO, 22/12/2026): the :::goals list, the :::terms box as
 * DefinedTerms (with the other language's word) and the summary list. Plain text with the TeX kept as $...$.
 */
function lessonFacts(body) {
  const block = (name) => { const m = body.match(new RegExp('^:::' + name + '[^\\n]*\\n([\\s\\S]*?)^:::\\s*$', 'm')); return m ? m[1] : ''; };
  const items = (txt) => txt.split('\n').filter((l) => /^- /.test(l)).map((l) => l.slice(2).replace(/\*\*/g, '').trim()).filter(Boolean);
  const goals = items(block('goals'));
  const terms = items(block('terms')).map((l) => l.split('|').map((x) => x.trim())).filter((x) => x[0]);
  const sm = body.match(/^## (?:Tóm tắt|Summary|Ghi nhớ|Em ghi nhớ|Remember)[^\n]*\n([\s\S]*?)(?=^## |^:::|(?![\s\S]))/m);
  const summary = sm ? items(sm[1]) : [];
  return { goals, terms, summary };
}
const isoDay = (iso) => { if (!iso) return ''; const t = new Date(iso); return isNaN(t) ? '' : t.toISOString().slice(0, 10); };
const maxDay = (days) => days.filter(Boolean).sort().pop() || '';
const ldTag = (obj) => '<script type="application/ld+json">' + JSON.stringify(obj).replace(/</g, '\\u003c') + '</script>';
const crumbLD = (items) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url }))
});

function parseFront(md, file) {
  const m = /^---\n([\s\S]*?)\n---\n?/.exec(md.replace(/\r\n?/g, '\n'));
  const meta = {};
  let body = md.replace(/\r\n?/g, '\n');
  if (m) {
    body = body.slice(m[0].length);
    m[1].split('\n').forEach((line) => {
      const kv = /^([a-z]+):\s*(.*)$/.exec(line.trim());
      if (kv) meta[kv[1]] = kv[2].replace(/^["']|["']$/g, '');
    });
  } else fail(file + ': thiếu phần đầu "---" (title, description, minutes). Xem _templates/lesson-template.md');
  return { meta, body };
}

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

let cfg;
try {
  cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'curriculum.json'), 'utf8'));
} catch (e) {
  console.error('LỖI: không đọc được data/curriculum.json: ' + e.message);
  process.exit(1);
}
const site = Object.assign({ name: 'Lemonmath', url: '' }, cfg.site);
site.url = String(site.url || '').replace(/\/+$/, '');
if (!/^https:\/\/[^\s/]+$/.test(site.url)) fail('data/curriculum.json: "url" phải có dạng "https://lemonmath.com".');

const LANGS = ['en', 'vi'];
const LANG = {
  en: { prefix: '', gradeSlug: (n) => 'grade-' + n, about: 'about', privacy: 'privacy', terms: 'teacher-terms', contact: 'contact', ai: 'learning-with-ai', history: 'history-of-maths', paper: 'learn-on-paper', parents: 'parents', news: 'new-materials', week: 'this-week', puzzle: 'weekly-puzzle', offline: 'offline', exams: 'exams', teachers: 'teachers', join: 'join', classroom: 'classroom', homework: 'homework', journey: 'my-progress', formulas: 'formulas', arena: 'arena', groups: 'study-groups', calc: 'calculator', tools: 'tools', levels: { primary: 'primary', middle: 'middle-school', high: 'high-school' }, htmlLang: 'en', locale: 'en-US', name: 'English' },
  vi: { prefix: 'vi', gradeSlug: (n) => 'lop-' + n, about: 'gioi-thieu', privacy: 'bao-mat', terms: 'dieu-khoan-giao-vien', contact: 'lien-he', ai: 'hoc-cung-ai', history: 'lich-su-toan-hoc', paper: 'hoc-tren-giay', parents: 'phu-huynh', news: 'nhan-tai-lieu', week: 'bai-cua-tuan', puzzle: 'cau-do-tuan', offline: 'hoc-offline', exams: 'on-thi', teachers: 'giao-vien', join: 'vao-lop', classroom: 'lop-hoc', homework: 'lam-bai', journey: 'hanh-trinh', formulas: 'cong-thuc', arena: 'dau-truong', groups: 'nhom-hoc', calc: 'may-tinh', tools: 'tien-ich', levels: { primary: 'tieu-hoc', middle: 'thcs', high: 'thpt' }, htmlLang: 'vi', locale: 'vi-VN', name: 'Tiếng Việt' }
};
const LEVEL = (n) => (n <= 5 ? 'primary' : n <= 9 ? 'middle' : 'high');
const ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const grades = cfg.grades || [];
// Exam tracks (SAT, AP, IB ...) behave like extra "grades" that live under /exams/<id>/ (vi: /vi/on-thi/<id>/).
// An exam with "link" only points at a chapter that already exists inside a grade (grade 10 entrance, THPT).
const exams = cfg.exams || [];
const examTracks = exams.filter((e) => !e.link);
// "only": "vi" (24/12/2026): questions written in one language; the other language keeps the pages for the language switch, but does not list or index them
const otherOnly = (lang, g) => !!g.only && g.only !== lang;
examTracks.forEach((e) => { e.exam = true; e.n = e.id; if (!ID_RE.test(e.id)) fail('kì thi "' + e.id + '": id không hợp lệ.'); });
const tracks = grades.concat(examTracks);
/* Search results show about 60 characters of a title: keep the subject (what people type), drop the brand when there is no room. */
const seoTitle = (t) => (t.length + 3 + site.name.length <= 62 ? t + ' | ' + site.name : t);
const gName = (lang, g) => (g.exam ? g[lang] : UI[lang].grade(g.n));
const gFolder = (g) => (g.exam ? 'exams/' + g.id : 'g' + g.n);
const lessons = []; // only lessons that have content in both languages
const byId = {};

tracks.forEach((g) => {
  g.level = g.exam ? 'exam' : LEVEL(g.n);
  g.chapters.forEach((ch, ci) => {
    if (!ID_RE.test(ch.id)) fail('chương "' + ch.id + '": id không hợp lệ.');
    ch.number = ci + 1;
    ch.grade = g;
    ch.lessons = ch.lessons || [];
    ch.planned = ch.lessons.slice();
    ch.lessons.forEach((ls, li) => {
      if (!ID_RE.test(ls.id)) fail('bài "' + ls.id + '": id không hợp lệ.');
      if (byId[ls.id]) fail('trùng id bài "' + ls.id + '".');
      ls.number = (ci + 1) + '.' + (li + 1);
      ls.chapter = ch;
      ls.grade = g;
      byId[ls.id] = ls;
    });
  });
});

const homeDir = (lang) => LANG[lang].prefix;
const examsDir = (lang) => px.join(LANG[lang].prefix, LANG[lang].exams);
const examBankDir = (lang) => px.join(examsDir(lang), lang === 'vi' ? 'ngan-hang' : 'question-bank');
const PUZZLE_NAV = { en: '🧩 Weekly puzzle', vi: '🧩 Câu đố tuần' };
const TABBAR = { en: { label: 'Quick links', learn: 'Lessons', practice: 'Practice', tools: 'Tools', journey: 'Journey' },
  vi: { label: 'Lối tắt', learn: 'Bài học', practice: 'Luyện tập', tools: 'Tiện ích', journey: 'Hành trình' } };
const gradeDir = (lang, g) => (g.exam ? px.join(examsDir(lang), g.id) : px.join(LANG[lang].prefix, LANG[lang].gradeSlug(g.n)));
const chapterDir = (lang, ch) => px.join(gradeDir(lang, ch.grade), ch.id);
const lessonDir = (lang, ls) => px.join(chapterDir(lang, ls.chapter), ls.id);
const aboutDir = (lang) => px.join(LANG[lang].prefix, LANG[lang].about);
const privacyDir = (lang) => px.join(LANG[lang].prefix, LANG[lang].privacy);
const termsDir = (lang) => px.join(LANG[lang].prefix, LANG[lang].terms);   // terms for teachers (My classes)
const contactDir = (lang) => px.join(LANG[lang].prefix, LANG[lang].contact);
const aiDir = (lang) => px.join(LANG[lang].prefix, LANG[lang].ai);   // Learning maths with AI (content/<lang>/learning-with-ai.md)
const historyTasksDir = (lang) => px.join(historyDir(lang), lang === 'vi' ? 'thu-thach' : 'challenges');
const historyDir = (lang) => px.join(LANG[lang].prefix, LANG[lang].history);   // A history of maths (content/<lang>/history-of-maths.md, 17/12/2026)
const paperDir = (lang) => px.join(LANG[lang].prefix, LANG[lang].paper);
const parentsDir = (lang) => px.join(LANG[lang].prefix, LANG[lang].parents);
const newsDir = (lang) => px.join(LANG[lang].prefix, LANG[lang].news);
const weekDir = (lang) => px.join(LANG[lang].prefix, LANG[lang].week);
const puzzleDir = (lang) => px.join(LANG[lang].prefix, LANG[lang].puzzle);   // N4 (Đợt 2): Câu đố tuần
const teachersDir = (lang) => px.join(LANG[lang].prefix, LANG[lang].teachers);
const offlineDir = (lang) => px.join(LANG[lang].prefix, LANG[lang].offline);
const levelDir = (lang, lvl) => px.join(LANG[lang].prefix, LANG[lang].levels[lvl]);
/* Offline packs: one per language and grade (or exam track), e.g. "vi-g9", "en-sat". See writePwa(). */
const packKey = (lang, g) => lang + '-' + (g.exam ? g.id : 'g' + g.n);
const isFull = (g) => g.status === 'full' && g.chapters.some((c) => c.lessons.length);
/* Download controls opened from the same prompt shown on the home page. */
function offBox(lang, d, g, ch) {
  const T = UI[lang];
  return '<details class="off-box" data-pack="' + packKey(lang, g) + '"' + (ch ? ' data-ch="' + ch.id + '"' : '') + ' data-hub="' + relDir(d, offlineDir(lang)) + '" hidden>' +
    '<summary class="off-promo"><span class="off-link">' + esc(T.offHome[0]) + '</span> ' + esc(T.offHome[1]) + '</summary>' +
    '<div class="off-content"></div></details>\n';
}
const joinDir = (lang) => px.join(LANG[lang].prefix, LANG[lang].join);
/* Live class test: address of the realtime database (Firebase Realtime Database, used through its REST API). Empty = the tool stays hidden. */
const LIVE_DB = String(process.env.LIVE_DB || (cfg.site.live && cfg.site.live.firebase) || '').replace(/\/+$/, '');
/* My classes and homework with a time window: address of the classroom API (api/, a Cloudflare Worker). Empty = both pages stay out of the site.
 * The two pages sit at the same depth as the teachers' corner, so the question bank's relative links work the same there. */
const API_URL = String(process.env.API_URL || cfg.site.api || '').replace(/\/+$/, '');
const classroomDir = (lang) => px.join(LANG[lang].prefix, LANG[lang].classroom);
const homeworkDir = (lang) => px.join(LANG[lang].prefix, LANG[lang].homework);
const studentResultsDir = (lang) => px.join(LANG[lang].prefix, lang === 'vi' ? 'ket-qua-cua-em' : 'my-class-results');
const journeyDir = (lang) => px.join(LANG[lang].prefix, LANG[lang].journey);
const insightDir = (lang) => px.join(LANG[lang].prefix, 'insight');
const INSIGHT = {
  vi: { name: 'Bài luyện của bạn', desc: 'Toán lớp 1–12. Bài luyện vừa sức, gợi ý từng bước.', headline: 'Luyện toán theo sức mình', menu: 'Bài luyện theo sức học của bạn' },
  en: { name: 'Your practice', desc: 'Math for grades 1–12. Practice at your level, with step-by-step hints.', headline: 'Practise at your pace', menu: 'Practice that adapts to you' }
};
const formulasDir = (lang) => px.join(LANG[lang].prefix, LANG[lang].formulas);
const arenaDir = (lang) => px.join(LANG[lang].prefix, LANG[lang].arena);
const groupsDir = (lang) => px.join(LANG[lang].prefix, LANG[lang].groups);
const toolsDir = (lang) => px.join(LANG[lang].prefix, LANG[lang].tools);
const toolDir = (lang, t) => px.join(toolsDir(lang), t.slug[lang]);
/* Lemon Calculator (assets/calc.js, loaded by the small assets/calc-btn.js): the round button on lesson, chapter and grade pages from grade 8 up and on exam pages
   (owner's decision 26/11/2026: only students from grade 8 up get it), and the full-size page /vi/may-tinh/, /calculator/.
   "site" → "calc": false in data/curriculum.json turns the button off everywhere (the page stays). */
const calcDir = (lang) => px.join(LANG[lang].prefix, LANG[lang].calc);
const CALC_FROM = 8;
const calcOn = (o) => cfg.site.calc !== false && !o.noCalc && (o.level === 'exam' || !!(o.side && o.side.grade && (o.side.grade.exam || o.side.grade.n >= CALC_FROM)));
const abs = (dir) => site.url + '/' + (dir ? dir + '/' : '');
const documentLinks = new Map();

function documentLink(dir, lang, shortName) {
  const url = abs(dir);
  if (!shortName && url.replace(/^https:\/\//, '').replace(/\/$/, '').length <= 42) return '';

  // Include a stable suffix for automatic aliases so a new page cannot take over a printed link.
  const suffix = crypto.createHash('sha256').update(dir).digest('hex').slice(0, 7);
  const topic = dir.split('/').at(-1).slice(0, 15).replace(/[^a-z0-9-]/g, '').replace(/-+$/, '');
  const slug = shortName ? (lang === 'en' ? 'en-' : '') + shortName : `${topic || 'tai-lieu'}-${suffix}`;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 25) throw new Error('Invalid document link: ' + slug);
  const alias = 'mo/' + slug;
  if (documentLinks.has(alias) && documentLinks.get(alias).dir !== dir) throw new Error('Duplicate document link: ' + alias);
  documentLinks.set(alias, { dir, lang });
  return abs(alias);
}

// Short links printed on sheets (lemonmath.com/mo/<slug>/) live in one table, dist/mo/links.json, instead of one
// redirect page each (2.633 pages on 19/12/2026, owner chose "Làm cả 1 và 2" to stay under the Workers file limit).
// The Worker answers /mo/* from the table (site/document-links.mjs); the 404 page does the same on the GitHub Pages
// backup. Keys never change once printed: documentLink() keeps them stable.
function writeDocumentLinks() {
  const table = {};
  for (const [alias, { dir }] of documentLinks) {
    const target = '/' + dir + '/';
    if (!fs.existsSync(path.join(OUT, dir, 'index.html'))) throw new Error('Missing document link target: ' + target);
    table[alias.slice('mo/'.length)] = target;
  }
  fs.mkdirSync(path.join(OUT, 'mo'), { recursive: true });
  // sheets that only exist as a PDF have no page of their own: their QR code opens the Library on the sheet's card,
  // where the PDF and its solutions are (22/12/2026)
  for (const row of require('../data/library-print.json')) {
    if (table[row.ma]) throw new Error('Duplicate document link: mo/' + row.ma);
    table[row.ma] = '/' + libraryDir('vi') + '/?kho=all&q=' + encodeURIComponent(row.tieu_de);
  }
  fs.writeFileSync(path.join(OUT, 'mo', 'links.json'), JSON.stringify(table));
}
const other = (lang) => (lang === 'en' ? 'vi' : 'en');
const checkDate = Object.fromEntries(['vi', 'en'].map(lang =>
  [lang, isoDay(gitDate('data/quick-checks-' + lang + '.json'))]));

function checkHref(lang, from) {
  return id => {
    const target = byId[id];
    if (!target || !lessons.includes(target)) throw new Error('Missing quick check link: ' + id);
    return relDir(from, lessonDir(lang, target));
  };
}

/*
 * How formulas reach the reader (26/11/2026), "site" → "math" in data/curriculum.json:
 *   "mode": "prerender"  every formula drawn at build time (as before)
 *   "mode": "hybrid"     only the first "keep" formulas of each page are drawn at build time; the rest stay as TeX
 *                        and assets/math.js draws them in the browser (tools/slim-math.js). Pages ~6× smaller.
 *   "pilot": [10]        also writes a hybrid copy of those grades at <grade folder>-thu (noindex, not in the
 *                        sitemap), to compare with the normal pages on a real phone before switching.
 */
const MATH = Object.assign({ mode: 'prerender', keep: 25, pilot: [] }, cfg.site.math || {});
const HYBRID = MATH.mode === 'hybrid';
/* Size fuse: GitHub Pages officially takes sites up to 1 GB. Warn from 800 MB; stop at 950 MB (the site online stays as it was). */
const SIZE_WARN_MB = 800, SIZE_STOP_MB = 950;
/*
 * Hosting ("site" → "hosting" in data/curriculum.json, 26/11/2026). The same dist/ goes to GitHub Pages and to
 * Cloudflare Workers (site/wrangler.jsonc). "pages": false once lemonmath.com is served by Cloudflare and GitHub
 * Pages is switched off: the 1 GB fuse above then no longer applies. Cloudflare Workers takes "maxFiles" files per
 * version (20,000 on the free plan, 100,000 on Workers Paid, 5 USD/month) and 25 MiB per file. Stage 3 starts when the
 * build warns at 75% of maxFiles: switch to Workers Paid (set maxFiles to 100000) or build the exam pages from data on
 * request instead of as files.
 */
const HOST = Object.assign({ pages: true, maxFiles: 20000 }, cfg.site.hosting || {});
const R2_FOLDERS = require('../site/r2-images.json').folders;
const FILE_MAX_BYTES = 25 * 1048576;

const missing = [];
function loadLessons() {
  tracks.forEach((g) => {
    g.chapters.forEach((ch) => {
      ch.lessons = ch.lessons.filter((ls) => {
        ls.content = {};
        let ok = true;
        LANGS.forEach((lang) => {
          const rel = 'content/' + lang + '/' + gFolder(g) + '/' + ls.id + '.md';
          const file = path.join(ROOT, rel);
          if (!fs.existsSync(file)) {
            ok = false;
            if (STRICT) fail('thiếu file ' + rel); else missing.push(rel);
            return;
          }
          const { meta, body } = parseFront(fs.readFileSync(file, 'utf8'), rel);
          const quick = checks.copy[lang].checks[ls.id];
          if (quick) meta.description = quick.description;
          if (!meta.title) fail(rel + ': thiếu "title" ở phần đầu.');
          if (!meta.description) fail(rel + ': thiếu "description" ở phần đầu.');
          else if (meta.description.length > 160) warn(rel + ': "description" dài ' + meta.description.length + ' ký tự (nên ≤ 160).');
          if (/!\[\s*\]\(/.test(body)) warn(rel + ': có hình ảnh chưa có mô tả.');
          let rendered;
          try {
            rendered = render(body, { marked, katex, lang, young: g.n >= 1 && g.n <= 5, paper: meta.type === 'paper', pack: meta.type === 'pack', warn: (m) => warn(rel + ': ' + m) });
          } catch (e) { fail(rel + ': ' + e.message); return; }
          const modified = maxDay([isoDay(gitDate(rel)), quick && checkDate[lang], !g.exam && lessonStoriesDate, !g.exam && labDate]);
          ls.content[lang] = { meta, rendered, rel, body, modified, words: body.length };
        });
        return ok && ls.content.en && ls.content.vi;
      });
      ch.lessons.forEach((ls) => lessons.push(ls));
    });
    if (g.exam) g.status = g.chapters.some((c) => c.lessons.length) ? 'full' : 'roadmap';
  });
  if (missing.length) console.log('Chưa có file cho ' + Math.ceil(missing.length / 2) + ' bài (bỏ qua, sẽ hiện "sắp ra mắt"): các bài còn thiếu sẽ tự xuất hiện khi bạn tải file lên.');
  // parity: the two languages must teach the same thing
  lessons.forEach((ls) => {
    const a = ls.content.en.rendered, b = ls.content.vi.rendered;
    if (a.headings.length !== b.headings.length) warn('bài "' + ls.id + '": số mục ## khác nhau giữa EN (' + a.headings.length + ') và VI (' + b.headings.length + ').');
    const ratio = Math.abs(a.math - b.math) / Math.max(a.math, b.math, 1);
    if (ratio > 0.25) warn('bài "' + ls.id + '": số công thức khác nhau nhiều giữa EN (' + a.math + ') và VI (' + b.math + ').');
  });
}

function offlinePage(lang, page) {
  const T = UI[lang], d = offlineDir(lang), alt = offlineDir(other(lang));
  const body = '<article class="lesson about"><nav class="crumbs" aria-label="' + esc(T.breadcrumb) + '"><a href="' + relDir(d, homeDir(lang)) + '">' + esc(T.home) + '</a></nav>\n<h1>' + esc(page.meta.title) + '</h1>\n' +
    '<p class="lead">' + esc(page.meta.lead || page.meta.description) + '</p>\n' +
    '<section id="off-hub" class="off-hub" aria-labelledby="off-hub-h"><h2 id="off-hub-h">' + esc(T.offHubH) + '</h2><noscript><p>' + esc(T.offNoJs) + '</p></noscript></section>\n' +
    '<div class="prose">\n' + resolveLinks(page.rendered.html, d, lang, 'offline') + '\n</div></article>';
  put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: page.meta.title + ' | ' + site.name, description: page.meta.description, body, math: false,
    jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: page.meta.title, url: abs(d) }])] }), page.modified);
}
/*
 * "Formulas to remember": the bilingual formula cards (data/formulas.json, images in assets/img/formulas/).
 * Formulas are drawn with KaTeX on the page; each card also has its picture (1080x1350) to save, print or share.
 */
const FC_STRANDS = { M: ['Số và nền tảng', 'Number and foundations'], A: ['Đại số', 'Algebra'], B: ['Hình học', 'Geometry'], C: ['Lượng giác', 'Trigonometry'], D: ['Giải tích', 'Calculus'], E: ['Thống kê và xác suất', 'Statistics and probability'] };
function formulasPage(lang) {
  const file = path.join(ROOT, 'data', 'formulas.json');
  if (!fs.existsSync(file)) return;
  const cards = JSON.parse(fs.readFileSync(file, 'utf8'));
  const T = UI[lang], d = formulasDir(lang), alt = formulasDir(other(lang)), L = lang === 'vi' ? 0 : 1;
  const tex = (x) => { try { return katex.renderToString(x, { displayMode: true, throwOnError: true, strict: 'ignore' }); } catch (e) { fail('data/formulas.json: ' + e.message); return ''; } };
  const groups = Object.keys(FC_STRANDS).map((k) => ({ k, name: FC_STRANDS[k][L], cards: cards.filter((c) => c.code[0] === k) })).filter((g) => g.cards.length);
  let body = '<article class="lesson about fc-page"><nav class="crumbs" aria-label="' + esc(T.breadcrumb) + '"><a href="' + relDir(d, homeDir(lang)) + '">' + esc(T.home) + '</a></nav>\n<h1>' + esc(T.fcTitle) + '</h1>\n' +
    '<p class="lead">' + esc(T.fcLead) + '</p>\n' + pageActions(lang, d) +
    '<nav class="fc-toc" aria-label="' + esc(T.fcTitle) + '">' + groups.map((g) => '<a href="#fc-' + g.k + '">' + esc(g.name) + ' <span>(' + g.cards.length + ')</span></a>').join('') + '</nav>\n';
  groups.forEach((g) => {
    body += '<section class="fc-strand" id="fc-' + g.k + '"><h2>' + esc(g.name) + '</h2>\n<div class="fc-grid">\n';
    g.cards.forEach((c) => {
      const img = '/assets/img/formulas/' + c.code + '-' + c.slug + '_' + lang.toUpperCase() + '.webp';
      body += '<section class="fc-card" id="' + esc(c.code) + '"><header><span class="fc-code">' + esc(c.code) + '</span> <span class="fc-level">' + esc(c['level_' + lang]) + '</span><h3>' + esc(c['title_' + lang]) + '</h3></header>\n<dl>' +
        c.items.map((it) => { const t = it['tex_' + lang] || it.tex; return '<dt>' + esc(it['label_' + lang]) + '</dt><dd>' + (Array.isArray(t) ? t : [t]).map(tex).join('') + '</dd>'; }).join('') +
        '</dl>\n<p class="fc-tip">🍋 ' + esc(c['tip_' + lang]) + '</p>\n<p class="fc-img"><a href="' + img + '" target="_blank" rel="noopener">🖼 ' + esc(T.fcImage) + '</a></p></section>\n';
    });
    body += '</div></section>\n';
  });
  body += '</article>';
  put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: T.fcTitle + ' | ' + site.name, description: T.fcLead, body, math: true,
    jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: T.fcTitle, url: abs(d) }])] }), isoDay(gitDate('data/formulas.json')));
}
function loadPage(lang, name, options = {}) {
  const rel = 'content/' + lang + '/' + name + '.md';
  const file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) { fail('thiếu file ' + rel); return null; }
  const { meta, body } = parseFront(fs.readFileSync(file, 'utf8'), rel);
  try {
    return { meta, rendered: render(body, { ...options, marked, katex, lang, warn: (m) => warn(rel + ': ' + m) }), modified: isoDay(gitDate(rel)) };
  } catch (e) { fail(rel + ': ' + e.message); return null; }
}

/* ------------------------------------------------------------------ */
/* Page frame                                                          */
/* ------------------------------------------------------------------ */

const YEAR = new Date().getUTCFullYear();
const THEME_ICON = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg>';

/*
 * Visitor statistics (optional). In data/curriculum.json, under "site":
 *   "analytics": { "cloudflare": "<token>" }   Cloudflare Web Analytics: free, no cookies
 *   "analytics": { "ga4": "G-XXXXXXXXXX" }     Google Analytics 4
 * Nothing is added to the pages while both are empty.
 * Google Search Console (which Google searches bring people in): "verify": { "google": "<code>" }
 * adds the ownership meta tag to the two home pages.
 */
const GVERIFY = (function () {
  const v = (site.verify || {}).google;
  if (!v) return '';
  if (!/^[A-Za-z0-9_-]{20,100}$/.test(v)) { fail('data/curriculum.json: "verify.google" chỉ là đoạn mã trong content="…" của thẻ google-site-verification.'); return ''; }
  return '<meta name="google-site-verification" content="' + v + '">';
})();
const { beacon, checkPages } = require('./page-analytics');
const CF_BEACON = beacon(site.analytics?.cloudflare);
const ANALYTICS = (function () {
  const a = site.analytics || {};
  let out = CF_BEACON;
  if (a.ga4) {
    if (!/^G-[A-Z0-9]{6,14}$/.test(a.ga4)) fail('data/curriculum.json: "analytics.ga4" phải có dạng "G-XXXXXXXXXX".');
    else out += '<script async src="https://www.googletagmanager.com/gtag/js?id=' + a.ga4 + '"></script>\n<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","' + a.ga4 + '");</script>\n';
  }
  return out;
})();

function resolveLinks(html, dir, lang, where) {
  const assetsPrefix = px.relative(dir || '.', 'assets') + '/';
  html = html.replace(/(src|href)="\/?assets\//g, (m, attr) => attr + '="' + assetsPrefix);
  return html.replace(/href="(lesson|grade|exam|review|tool):([^"]*)"/g, (m, kind, id) => {
    let target;
    if (kind === 'tool') { // [..](tool:<id>) or (tool:<id>#<tab>): a LemonMath tool page
      const [tid, hash] = id.split('#'), t = TOOLS && TOOLS.live.find((x) => x.id === tid);
      if (t) return 'href="' + relDir(dir, toolDir(lang, t)) + (hash ? '#' + hash : '') + '"';
    }
    if (kind === 'lesson' && byId[id] && lessons.indexOf(byId[id]) !== -1) target = lessonDir(lang, byId[id]);
    if (kind === 'grade') { const g = grades.find((x) => String(x.n) === id); if (g) target = gradeDir(lang, g); }
    if (kind === 'exam') { const e = exams.find((x) => x.id === id); if (id === '') target = examsDir(lang); else if (e) target = examTarget(lang, e); }
    if (kind === 'review') { const ch = [].concat(...grades.map((x) => x.chapters)).find((c) => c.id === id); if (ch && hasReview(ch)) target = reviewDir(lang, ch); }
    if (target === undefined) {
      fail(where + ': liên kết "' + kind + ':' + id + '" trỏ tới trang không tồn tại.');
      return 'href="#"';
    }
    return 'href="' + relDir(dir, target) + '"';
  });
}

function navHtml(lang, d, g, currentLesson, currentChapter) {
  const T = UI[lang];
  return g.chapters.map((ch) => {
    const open = ch.id === currentChapter;
    const items = ch.lessons.map((ls) => {
      const cur = ls.id === currentLesson ? ' aria-current="page"' : '';
      return '<li><a href="' + relDir(d, lessonDir(lang, ls)) + '" data-lesson="' + ls.id + '"' + cur + '>' +
        '<span class="tick" aria-hidden="true"></span><span class="nav-title">' + esc(ls.content[lang].meta.title) + '</span>' +
        '<span class="sr" data-done-label hidden> ' + T.completed + '</span></a></li>';
    }).join('');
    return '<details class="nav-ch"' + (open ? ' open' : '') + '><summary><span class="nav-num">' + ch.number + '</span>' + esc(ch[lang]) + '</summary><ul>' + items + '</ul></details>';
  }).join('\n');
}

const urls = []; // for the sitemap: {dir, alt:{en,vi}, lastmod}

/*
 * o: { lang, dir, title, description, body, altDir (same page in the other language), grade, level,
 *      side: {grade, lesson, chapter} | null, math, noindex, ogType, jsonld }
 */
/* Print and share buttons shown near the top of every page (lessons also get the worksheet link). */
function pageActions(lang, d, o) {
  const T = UI[lang]; o = o || {};
  return '<p class="ws-link">' + (o.before || '') +
    '<button type="button" class="btn btn-outline print-lesson" onclick="window.lmPrint?lmPrint():print()">' + (o.before ? '📄 ' : '🖨 ') + esc(o.lesson ? T.printLesson : o.printLabel || T.printPage) + '</button>' +
    // Gọn nút (18/12/2026, owner: as few buttons as possible): sharing lives only in the closing block of every page, and
    // "Vì sao nên in?" only in the Resources menu ("Học trên giấy"). No footer checkbox (20/12/2026): every printed page
    // carries the Lemonmath footer with its QR code and link (assets/document-settings.js).
    '</p>\n';
}

/* Closing block of every page: an invitation to pass the page on (works without JavaScript through the plain links). */
// Zalo của Lemonmath (29/12/2026, chủ dự án: "Đổi zalo thành zalo của số điện thoại 0919814268", chọn "Cả hai"): the
// "Gửi qua Zalo" button copies the page link and opens this Zalo chat; the Contact page shows it too (site.contact.social.zalo).
const ZALO_TO = ((site.contact || {}).social || {}).zalo || '';
function spreadHtml(lang, url, title) {
  const T = UI[lang];
  const fb = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
  const mail = 'mailto:?subject=' + encodeURIComponent(T.spreadSubject) + '&body=' + encodeURIComponent(T.spreadBody + '\n' + title + '\n' + url);
  // Gọn gàng (27/12/2026): the owner found the big yellow band too large on a phone ("nên nhỏ gọn tinh tế hơn"), so it is
  // now one slim row: a small lemon and the question, then the share button and the small menu. No paragraph.
  return '<section class="spread" data-nosnippet aria-labelledby="spread-h">\n  <div class="spread-in"><div class="spread-t">' + mascot({ cls: 'spread-mark' }) + '<h2 id="spread-h">' + esc(T.spreadH) + '</h2></div>\n' +
    // Gọn nút (18/12/2026): one share button (the phone's share sheet, or copy the link on a computer); Zalo, Facebook,
    // Email and "copy the link" wait in a small menu beside it instead of five buttons in a row.
    // Zalo (16/12/2026): Vietnamese parents and teachers mostly pass links on through Zalo, which has no simple
    // share address; the button copies the link, then opens the phone's share sheet or Zalo on the web (site.js).
    '  <div class="spread-actions"><button type="button" class="btn share-lesson" data-copied="' + esc(T.copied) + '">🔗 ' + esc(T.spreadShare) + '</button>' +
    '<details class="spread-more"><summary>' + esc(T.spreadMore) + '</summary><div class="spread-pop">' +
    (T.spreadZalo ? '<button type="button" class="zalo-share" data-copied="' + esc(T.spreadZaloDone) + '"' + (ZALO_TO ? ' data-zalo="' + esc(ZALO_TO) + '"' : '') + '>' + esc(T.spreadZalo) + '</button>' : '') +
    '<a href="' + esc(fb) + '" target="_blank" rel="noopener nofollow">Facebook</a>' +
    '<a href="' + esc(mail) + '">✉ ' + esc(T.spreadMail) + '</a>' +
    '<button type="button" class="copy-link" data-copied="' + esc(T.copied) + '" hidden>' + esc(T.spreadCopy) + '</button></div></details></div></div>\n</section>\n';
}

// "Report a mistake" in the footer: an email to Lemonmath with the page's title and address filled in, so a parent or
// student can report a mistake without a GitHub account (13/12/2026; before, the link went to GitHub issues).
function reportHref(lang, url, title) {
  const mail = (site.contact && site.contact.email) || 'support@lemonmath.com';
  return 'mailto:' + mail + '?subject=' + encodeURIComponent(UI[lang].reportSubject + ': ' + title) + '&body=' + encodeURIComponent(UI[lang].reportBody + '\n' + url + '\n\n');
}

// Menus, footer, share box and the phone tab bar carry data-nosnippet (18/12/2026, after a Gemini review of Google results):
// Google was quoting menu words ("Skip to content", "Menu ✕ All grades", "Facebook Email Sao chép liên kết") as a page's
// search snippet. The wrapper uses display: contents (.ns in style.css), so the layout does not change.
const NOSNIP = (html) => '<div class="ns" data-nosnippet>' + html + '</div>';

// Every page with a link to one of the site's PDF or Word files gets the document viewer (01/01/2027, chủ dự án: "click vào
// pdf hay word thì cần mở ra một link xem đề và có lựa chọn làm đề trực tiếp trên web"): assets/doc-open.js.
const DOC_LINK = /href="(?![a-z]+:)[^"]+\.(?:pdf|docx)"/i;
function withDocViewer(o) {
  if (!o.body || !DOC_LINK.test(o.body)) return o;
  const scripts = (o.scripts || []).slice(), styles = (o.styles || []).slice();
  let body = o.body;
  if (!body.includes('id="dropbox-preview"')) body += renderPreviewPanel(o.lang);
  if (!scripts.includes(PDF_PREVIEW_SCRIPT)) scripts.push(PDF_PREVIEW_SCRIPT);
  scripts.push('assets/doc-open.js');
  PDF_PREVIEW_STYLES.forEach((f) => { if (!styles.includes(f)) styles.push(f); });
  return Object.assign({}, o, { body, scripts, styles });
}
function shell(o) {
  o = withDocViewer(o);
  const lang = o.lang, d = o.dir, T = UI[lang], L = LANG[lang];
  const A = (f) => relFile(d, f);
  const canonical = abs(d);
  const footerUrl = documentLink(d, lang, o.documentSlug);
  // Only these export tools use lmDocumentParts. Keep their dependencies in defer order.
  const exportTools = ['assets/teacher.js', 'assets/classroom.js', 'assets/question-bank.js', 'assets/tools/worksheet-generator.js'];
  const exportsDocuments = (o.scripts || []).some(script => exportTools.includes(script));
  const printMode = o.lightPrint ? ' data-print-on-demand' : exportsDocuments ? '' : ' data-print-idle';
  const ogImage = site.url + (o.sharePhoto?.src || (lang === 'vi' ? '/assets/og-image-vi.png' : '/assets/og-image.png'));
  const altLang = other(lang);
  // A page with no twin in the other language keeps its language switch but has no hreflang (22/12/2026: a one-way
  // hreflang pointing at a page that does not point back is ignored by Google and shows up as an error).
  const alternates = o.noindex || o.noHreflang ? '' : (lang === 'en'
    ? [['en', d], ['vi', o.altDir], ['x-default', d]]
    : [['en', o.altDir], ['vi', d], ['x-default', o.altDir]]
  ).map((a) => '<link rel="alternate" hreflang="' + a[0] + '" href="' + esc(abs(a[1])) + '">').join('\n');

  const head = [
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    '<title>' + esc(o.title) + '</title>',
    '<meta name="description" content="' + esc(o.description) + '">',
    API_URL ? '<meta name="lm-api" content="' + esc(API_URL) + '">' : '',
    o.noindex ? '<meta name="robots" content="noindex,follow">' : '',
    '<link rel="canonical" href="' + esc(canonical) + '">',
    alternates,
    '<meta name="theme-color" content="#FFD43B">',
    '<meta property="og:site_name" content="' + esc(site.name) + '">',
    '<meta property="og:type" content="' + (o.ogType || 'website') + '">',
    '<meta property="og:locale" content="' + L.locale.replace('-', '_') + '">',
    o.noindex ? '' : '<meta property="og:locale:alternate" content="' + LANG[altLang].locale.replace('-', '_') + '">',
    '<meta property="og:title" content="' + esc(o.title) + '">',
    '<meta property="og:description" content="' + esc(o.description) + '">',
    '<meta property="og:url" content="' + esc(canonical) + '">',
    '<meta property="og:image" content="' + esc(ogImage) + '">',
    '<meta property="og:image:type" content="image/png">',
    '<meta property="og:image:width" content="' + (o.sharePhoto?.width || 1200) + '">',
    '<meta property="og:image:height" content="' + (o.sharePhoto?.height || 630) + '">',
    '<meta property="og:image:alt" content="' + esc(o.sharePhoto?.alt || T.shareImageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image">',
    (d === L.prefix ? GVERIFY : ''),
    '<link rel="icon" type="image/png" sizes="192x192" href="' + A('assets/icons/icon-192.png') + '">',
    '<link rel="manifest" href="' + relFile(d, px.join(L.prefix, 'manifest.webmanifest')) + '">',
    '<link rel="apple-touch-icon" href="' + A('assets/icons/apple-touch-icon.png') + '">',
    '<meta name="apple-mobile-web-app-title" content="' + esc(site.name) + '">',
    '<meta name="mobile-web-app-capable" content="yes">',
    '<link rel="preload" as="font" type="font/woff2" crossorigin href="' + A('assets/fonts/be-vietnam-pro-latin-400-normal.woff2') + '">',
    (lang === 'vi' ? '<link rel="preload" as="font" type="font/woff2" crossorigin href="' + A('assets/fonts/be-vietnam-pro-vietnamese-400-normal.woff2') + '">' : ''),
    '<link rel="stylesheet" href="' + A('assets/fonts.css') + '">',
    '<link rel="stylesheet" href="' + A('assets/style.css') + '">',
    // headings (700) and menus and buttons (600) start loading with the page too, after the style sheets: text no longer
    // changes width and pushes lines down when the bold letters arrive late (16/12/2026, page speed check)
    ...['600', '700'].flatMap((w) => ['latin'].concat(lang === 'vi' ? ['vietnamese'] : []).map((sub) =>
      '<link rel="preload" as="font" type="font/woff2" crossorigin href="' + A('assets/fonts/be-vietnam-pro-' + sub + '-' + w + '-normal.woff2') + '">')),
    ...(o.styles || []).map((file) => '<link rel="stylesheet" href="' + A(file) + '">'),
    '<link rel="stylesheet" href="' + A('assets/document-settings.css') + '">' +
      (exportsDocuments ? '<script src="' + A('assets/document-parts.js') + '" defer></script>' : '') +
      '<script src="' + A('assets/document-settings.js') + '" defer' + printMode + '></script>',
    o.math ? '<link rel="stylesheet" href="' + A('assets/katex/katex.min.css') + '">' : '',
    '<script>(function(){var r=document.documentElement;r.classList.add("js");if("serviceWorker"in navigator&&"caches"in window)r.classList.add("sw");try{var t=localStorage.getItem("lm-theme");if(t)r.setAttribute("data-theme",t)}catch(e){}})()</script>'
  ].concat((o.jsonld || []).map(ldTag)).filter(Boolean).join('\n');

  const switchLink = '<a class="lang-btn" href="' + relDir(d, o.altDir) + '" hreflang="' + altLang + '" lang="' + altLang + '" data-lang="' + altLang + '" title="' + esc(T.switchTitle) + '">' + icon('globe', 18) + '<span data-nosnippet>' + LANG[altLang].name + '</span><b class="lang-short" aria-hidden="true" data-nosnippet>' + altLang.toUpperCase() + '</b></a>';

  // the top menu shows the main places and keeps the rest under "More"; the drawer (phones, tablets) lists everything.
  // The maths tools sit in the top menu itself (owner's request, 01/12/2026: under "More" they were hard to find).
  // The top menu is grouped by what people want to do, each group with a plain name (owner's request, 01/12/2026: no "More",
  // and the maths tools must be easy to find): Grades · Exams · Practice ▾ · Resources ▾ · Tools · Parents · Teachers.
  // The drawer (phones, tablets) lists the same groups with small headings.
  const practiceTool = TOOLS && TOOLS.live.find((t) => t.id === 'math-practice');
  const worksheetTool = TOOLS && TOOLS.live.find((t) => t.id === 'worksheet-generator');
  const D = T.navDesc;
  // Which top-menu group holds this page (14/12/2026): the longest menu address that contains it wins, so the practice
  // tool (under Tools) lights up "Practice" and a lesson lights up "Grades". The group gets class "here"; the link to
  // this very page gets aria-current="page".
  const within = (dir) => dir === d || (dir !== homeDir(lang) && d.startsWith(dir + '/'));
  const here = (() => {
    const owners = [['grades', levelDir(lang, 'primary')], ['grades', levelDir(lang, 'middle')], ['grades', levelDir(lang, 'high')], ['exams', examsDir(lang)], ['tools', toolsDir(lang)],
      ['parents', parentsDir(lang)], ['teach', teachersDir(lang)], ['teach', questionBankDir(lang)], ['practice', insightDir(lang)], ['practice', journeyDir(lang)], ['practice', arenaDir(lang)],
      ['resources', libraryDir(lang)], ['resources', formulasDir(lang)], ['resources', paperDir(lang)], ['resources', offlineDir(lang)], ['resources', handbooksDir(lang)]].concat(world.navItems(lang).map((w) => ['resources', w[0]]))
      .concat(grades.map((g) => ['grades', gradeDir(lang, g)]))
      .concat(API_URL ? [['practice', studentResultsDir(lang)], ['practice', groupsDir(lang)], ['teach', classroomDir(lang)], ['parents', newsDir(lang)]] : [])
      .concat(practiceTool ? [['practice', toolDir(lang, practiceTool)]] : []).concat(worksheetTool ? [['resources', toolDir(lang, worksheetTool)]] : []);
    let best = null;
    owners.forEach(([k, dir]) => { if (within(dir) && (!best || dir.length > best[1].length)) best = [k, dir]; });
    return best ? best[0] : '';
  })();
  const cur = (dir, hash) => (!hash && dir === d ? ' aria-current="page"' : '');
  const item = (dir, text, desc, hash) => '<a href="' + relDir(d, dir) + (hash || '') + '"' + cur(dir, hash) + '><b>' + esc(text) + '</b><small>' + esc(desc) + '</small></a>';
  const NLh = (key, dir, text, extra) => '<a href="' + relDir(d, dir) + (extra || '') + '"' + cur(dir, extra) + (here === key ? ' class="here"' : '') + '>' + esc(text) + '</a>';
  // Grades open as a panel with the three school levels side by side (14/12/2026), so any grade is two clicks away from every page.
  const gradeCols = ['primary', 'middle', 'high'].map((lvl) => '<div class="nav-col"><a class="nav-col-h" href="' + relDir(d, levelDir(lang, lvl)) + '"' + cur(levelDir(lang, lvl)) + '>' + esc(T.levels[lvl][0]) + '</a>' +
    grades.filter((g) => g.level === lvl).map((g) => '<a href="' + relDir(d, gradeDir(lang, g)) + '"' + cur(gradeDir(lang, g)) + '>' + esc(gName(lang, g)) + '</a>').join('') + '</div>').join('');
  const gradesMenu = '<details class="nav-more' + (here === 'grades' ? ' here' : '') + '"><summary>' + esc(T.allGrades) + '</summary><div class="nav-pop nav-grades">' + gradeCols +
    '<a class="nav-all" href="' + relDir(d, homeDir(lang)) + '#grades">' + esc(T.navGradesAll) + ' →</a></div></details>';
  // Practice is for students only; things to download, print or make sit under Resources (14/12/2026).
  // G2 (Đợt 1, 16/12/2026): five items, the journey first since it says what to do today; "Kết quả của em" moved to the footer
  // (students reach it from their teacher's link) and stays in the drawer.
  const practiceItems = [item(journeyDir(lang), T.jrNav, D.journey), practiceTool ? item(toolDir(lang, practiceTool), practiceTool.name[lang], D.practice) : '',
    item(insightDir(lang), INSIGHT[lang].name, INSIGHT[lang].menu), item(arenaDir(lang), T.arNav, D.arena), API_URL ? item(groupsDir(lang), T.grNav, D.groups) : ''].filter(Boolean);
  const examBank = pastPaperTrack ? examTarget(lang, pastPaperTrack) : null;
  const resourceItems = [item(pressDir(lang), 'News', lang === 'vi' ? 'Phân tích đề và tư vấn ôn tập' : 'Exam reviews and study advice'), item(handbooksDir(lang), HB_TEXT[lang].nav, HB_TEXT[lang].navDesc), item(libraryDir(lang), libraryText[lang].nav, D.library), examBank ? item(examBank, pastPaperTrack[lang], T.navExamBank) : '',
    item(questionBankDir(lang), questionBankText[lang].title, D.bank), item(formulasDir(lang), T.fcTitle, D.formulas), item(...world.navItems(lang)[0]),
    worksheetTool ? item(toolDir(lang, worksheetTool), worksheetTool.name[lang], D.worksheet) : '', item(paperDir(lang), T.paper, D.paper), item(offlineDir(lang), T.offlineNav, D.offline)].filter(Boolean);
  const group = (key, label, items, right) => '<details class="nav-more' + (here === key ? ' here' : '') + '"><summary>' + esc(label) + '</summary><div class="nav-pop' + (right ? ' nav-pop-r' : '') + '">' + items.join('') + '</div></details>';
  const teach = teachParts(lang);
  const packItem = { dir: teachersDir(lang), name: T.review.packIndexH, desc: T.review.packNote, hash: lang === 'vi' ? '#goi-in' : '#print-packs' };
  // G2: the Teachers menu keeps the four parts used most and one link to every tool on the Teachers page (it was eight items).
  const teachItems = teach.filter((x) => ['home', 'test', 'classes', 'bank'].includes(x.k)).concat([{ dir: teachersDir(lang), name: T.teachAll, desc: T.teachAllDesc, hash: '#teach-all' }]);
  const topLinks = gradesMenu + NLh('exams', examsDir(lang), T.examsNav) + group('practice', T.navPractice, practiceItems) + group('resources', T.navResources, resourceItems) +
    (TOOLS ? NLh('tools', toolsDir(lang), T.tlTop) : '') + NLh('parents', parentsDir(lang), T.parents) + group('teach', T.teachMenuH, teachItems.map((x) => item(x.dir, x.name, x.desc, x.hash)), true);   // "About" stays in the footer
  const sideHead = (text) => '<p class="side-h">' + esc(text) + '</p>';
  const NL = (dir, text, extra) => '<a href="' + relDir(d, dir) + (extra || '') + '"' + cur(dir, extra) + '>' + esc(text) + '</a>';
  const mainLinks = NL(homeDir(lang), T.allGrades, '#grades') + NL(examsDir(lang), T.examsNav) + (TOOLS ? NL(toolsDir(lang), T.tlNav) : '') +
    sideHead(T.navPractice) + NL(insightDir(lang), INSIGHT[lang].name) + (practiceTool ? NL(toolDir(lang, practiceTool), practiceTool.name[lang]) : '') +
    NL(journeyDir(lang), T.jrNav) + NL(arenaDir(lang), T.arNav) + (API_URL ? NL(groupsDir(lang), T.grNav) + NL(studentResultsDir(lang), T.studentResults) : '') +
    sideHead(T.navResources) + NL(pressDir(lang), 'News') + NL(handbooksDir(lang), HB_TEXT[lang].nav) + NL(libraryDir(lang), libraryText[lang].nav) + (examBank ? NL(examBank, pastPaperTrack[lang]) : '') + NL(questionBankDir(lang), questionBankText[lang].title) +
    NL(formulasDir(lang), T.fcTitle) + NL(world.navItems(lang)[0][0], world.navItems(lang)[0][1]) + (worksheetTool ? NL(toolDir(lang, worksheetTool), worksheetTool.name[lang]) : '') + NL(paperDir(lang), T.paper) + NL(offlineDir(lang), T.offlineNav) +
    sideHead(T.navFor) + NL(parentsDir(lang), T.parents) + teachItems.map((x) => x.k === 'home' ? NL(x.dir, x.name) : '<a class="side-sub" href="' + relDir(d, x.dir) + x.hash + '">' + esc(x.name) + '</a>').join('');
  // Footer in four labelled columns (14/12/2026, grouped links read faster than one long row); the report link and print button stay.
  // UX2 TC5 (17/12/2026): each group is a <details>, open by default (no script, computers); assets/site.js closes them on
  // phones, where the four groups stacked made the footer almost two screens long
  const fcol = (title, links) => '<details class="foot-col" open><summary class="foot-h">' + esc(title) + '</summary><div class="foot-links">' + links.filter(Boolean).join('') + '</div></details>';
  const FL = (dir, text, extra) => '<a href="' + relDir(d, dir) + (extra || '') + '">' + esc(text) + '</a>';
  const footCols = '<nav class="foot-cols" aria-label="' + esc(T.aboutNav) + '">' +
    fcol(T.footCols[0], [FL(pressDir(lang), 'News'), FL(homeDir(lang), T.allGrades, '#grades'), FL(handbooksDir(lang), HB_TEXT[lang].nav), FL(historyDir(lang), HIST_TEXT[lang].nav), FL(examsDir(lang), T.examsNav), examBank ? FL(examBank, pastPaperTrack[lang]) : '', FL(libraryDir(lang), libraryText[lang].nav), FL(formulasDir(lang), T.fcTitle)].concat(world.navItems(lang).map((w) => FL(w[0], w[1]))).concat([FL(offlineDir(lang), T.offlineNav)])) +
    fcol(T.footCols[1], [practiceTool ? FL(toolDir(lang, practiceTool), practiceTool.name[lang]) : '', FL(insightDir(lang), INSIGHT[lang].name), FL(journeyDir(lang), T.jrNav), FL(arenaDir(lang), T.arNav), FL(puzzleDir(lang), PUZZLE_NAV[lang]), discover && discover.footLink(lang) ? FL(discover.footLink(lang)[0], discover.footLink(lang)[1]) : '', API_URL ? FL(studentResultsDir(lang), T.studentResults) : '', TOOLS ? FL(toolsDir(lang), T.tlNav) : '']) +
    fcol(T.footCols[2], [FL(parentsDir(lang), T.parents), FL(teachersDir(lang), T.teachMenuH), FL(packItem.dir, packItem.name, packItem.hash), API_URL ? FL(newsDir(lang), '📬 ' + T.sub.nav) : '']) +
    fcol(T.footCols[3], [FL(aboutDir(lang), T.about), FL(aiDir(lang), T.aiNav), FL(contactDir(lang), T.contact), FL(privacyDir(lang), T.privacy), '<a class="report-link" href="' + esc(reportHref(lang, canonical, o.title)) + '">' + esc(T.report) + '</a>']) + '</nav>';
  // the drawer (phones, tablets held upright): the main menu first, then the lessons of this grade
  const drawerTop = '<div class="side-top"><span>Menu</span><button id="menu-close" class="icon-btn side-close" type="button" aria-label="' + esc(T.closeMenu) + '" hidden>✕</button></div>\n<nav class="side-main" aria-label="' + esc(T.mainNav) + '">' + mainLinks + '</nav>\n';
  const side = (o.side
    ? '<aside id="sidebar" class="sidebar" aria-label="' + esc(T.lessonsLabel) + '">\n' + NOSNIP(drawerTop + '<p class="side-title">' + esc(gName(lang, o.side.grade)) + '</p>\n<nav id="nav" aria-label="' + esc(T.chaptersAndLessons) + '">\n' + navHtml(lang, d, o.side.grade, o.side.lesson, o.side.chapter) + '\n</nav>\n') + '</aside>\n'
    : '<aside id="sidebar" class="sidebar nav-only" aria-label="' + esc(T.mainNav) + '">\n' + NOSNIP(drawerTop) + '</aside>\n') + '<div id="scrim" class="scrim" hidden></div>\n';

  // G10 (Đợt 2, 16/12/2026): on phones a bar of four big buttons at the bottom, in reach of a thumb.
  // "Bài học" opens this grade (or, via site.js, the grade the learner chose on the home page).
  const TB = TABBAR[lang], tbHere = (dir) => (d === dir ? ' aria-current="page"' : '');
  const tbLearn = o.side && o.side.grade && !o.side.grade.exam ? relDir(d, gradeDir(lang, o.side.grade)) : relDir(d, homeDir(lang)) + '#grades';
  const tabbar = '<nav class="tabbar" aria-label="' + esc(TB.label) + '"><div class="ns" data-nosnippet>' +
    '<a href="' + tbLearn + '"' + (o.side ? '' : ' data-gtpl="' + esc(relDir(d, px.join(LANG[lang].prefix, LANG[lang].gradeSlug('NN')))) + '"') + '><span aria-hidden="true">📚</span>' + esc(TB.learn) + '</a>' +
    (practiceTool ? '<a href="' + relDir(d, toolDir(lang, practiceTool)) + '"' + tbHere(toolDir(lang, practiceTool)) + '><span aria-hidden="true">✏️</span>' + esc(TB.practice) + '</a>' : '') +
    (TOOLS ? '<a href="' + relDir(d, toolsDir(lang)) + '"' + tbHere(toolsDir(lang)) + '><span aria-hidden="true">🧰</span>' + esc(TB.tools) + '</a>' : '') +
    '<a href="' + relDir(d, journeyDir(lang)) + '"' + tbHere(journeyDir(lang)) + '><span aria-hidden="true">📈</span>' + esc(TB.journey) + '</a></div></nav>\n';
  const bodyCls = ['lvl-' + (o.level || 'home'), o.side ? 'has-side' : '', 'has-tabbar'].filter(Boolean).join(' ');
  return '<!doctype html>\n<html lang="' + L.htmlLang + '" data-root="' + esc(rel0(d, L.prefix)) + '">\n<head>\n' + head + '\n</head>\n<body class="' + bodyCls + '"' + (o.documentCredit ? ' data-doc-credit="' + esc(o.documentCredit) + '"' : '') +
    (footerUrl ? ' data-doc-url="' + esc(footerUrl) + '"' : '') + '>\n' +
    '<a class="skip" href="#main"><span data-nosnippet>' + esc(T.skip) + '</span></a>\n' +
    '<header class="topbar">\n' +
    '  <button id="menu-btn" class="icon-btn" type="button" aria-label="' + esc(o.side ? T.menu : T.openMenu) + '" aria-expanded="false" aria-controls="sidebar" hidden><span data-nosnippet>☰</span></button>\n' +
    '  <a class="brand" href="' + relDir(d, homeDir(lang)) + '" aria-label="Lemonmath – ' + esc(T.home) + '">' + mascot({ cls: 'brand-mark' }) + '<span data-nosnippet>Lemon<b>math</b></span></a>\n' +
    '  <nav class="topnav" aria-label="' + esc(T.mainNav) + '">' + NOSNIP(topLinks) + '</nav>\n' +
    '  <div class="spacer"></div>\n' +
    '  <button id="search-btn" class="icon-btn" type="button" aria-label="' + esc(T.search) + '" aria-expanded="false" hidden>' + icon('search', 20) + '</button>\n' +
    '  <div class="searchbox" hidden><label class="sr" for="q"><span data-nosnippet>' + esc(T.search) + '</span></label>' + icon('search', 18) + '<input id="q" type="search" placeholder="' + esc(T.searchPh) + '" autocomplete="off" aria-controls="results"><ul id="results" class="results" hidden></ul></div>\n' +
    '  <button id="search-close" class="icon-btn" type="button" aria-label="' + esc(T.closeSearch) + '" hidden><span data-nosnippet>✕</span></button>\n' +
    '  ' + switchLink + '\n' +
    '</header>\n' +
    '<div class="layout">\n' + side +
    '  <main id="main" class="main" tabindex="-1">\n    <div class="page' + (o.wide ? ' wide' : '') + '">\n' + o.body + '\n    </div>\n  </main>\n</div>\n' +
    spreadHtml(lang, canonical, o.title) +
    '<footer class="footer">\n  <div class="ns" data-nosnippet>' + footCols + '\n  <div class="foot-base">' + '<img class="foot-mark" src="' + A('assets/lemonmath-mark.svg') + '" alt="" aria-hidden="true">' + '<p class="foot-slogan">' + esc(T.slogan) + '</p><p>© ' + YEAR + ' ' + esc(site.name) + '</p>' +
    '<button type="button" class="foot-print" onclick="window.lmPrint?lmPrint():print()">🖨 ' + esc(T.printPage) + '</button>' +
    // Gọn nút (18/12/2026): light/dark moved here from the top bar; the print button hides on pages that have their own (style.css)
    '<button id="theme-btn" class="foot-theme" type="button" aria-label="' + esc(T.theme) + '" hidden>' + THEME_ICON + '<span class="foot-theme-t">' + esc(T.themeShort) + '</span></button></div></div>\n</footer>\n' +
    tabbar +
    '<script src="' + A('assets/site.js') + '" defer></script>\n' + (o.scripts || []).concat(calcOn(o) ? ['assets/calc-btn.js'] : []).map((f) => '<script src="' + A(f) + '" defer></script>\n').join('') + ANALYTICS + '</body>\n</html>\n';
}

// title and description of every page written, for llms.txt (GEO/AEO, 22/12/2026)
const PAGE_INFO = {};
const unHtml = (s) => String(s || '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
function put(lang, dir, altDir, html, lastmod, noindex) {
  const file = path.join(OUT, dir ? dir + '/index.html' : 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  if (!noindex) urls.push({ lang, dir, altDir, lastmod: lastmod || '' });
  if (!noindex) {
    // match on the page itself and keep fresh copies: a slice or match of a big string keeps the whole page in memory
    const t = html.match(/<title>([^<]*)<\/title>/), m = html.match(/<meta name="description" content="([^"]*)"/);
    const copy = (x) => JSON.parse(JSON.stringify(unHtml(x)));
    PAGE_INFO[dir || ''] = { title: t ? copy(t[1]) : '', desc: m ? copy(m[1]) : '' };
  }
}

/* ------------------------------------------------------------------ */
/* Pages                                                               */
/* ------------------------------------------------------------------ */

function gradeTile(lang, d, g, compact = false) {
  const T = UI[lang];
  const full = g.status === 'full' && g.chapters.some((c) => c.lessons.length);
  const ids = [].concat(...g.chapters.map((c) => c.lessons.map((l) => l.id)));
  if (compact && full) {
    return '<a class="home-grade" href="' + relDir(d, gradeDir(lang, g)) + '" data-lessons="' + ids.join(',') + '">' +
      '<span class="sr">' + esc(gName(lang, g)) + '</span><span aria-hidden="true">' + g.n + '</span>' +
      '<span class="gbadge"></span></a>';
  }
  return '<a class="gtile lvl-' + g.level + (full ? ' full' : '') + '" href="' + relDir(d, gradeDir(lang, g)) + '" data-lessons="' + ids.join(',') + '">' +
    '<span class="sr">' + esc(gName(lang, g)) + '</span>' +
    '<span class="gnum" aria-hidden="true">' + g.n + '</span><span class="glabel" aria-hidden="true">' + esc(T.gradeWord) + '</span>' +
    ' <span class="gbadge">' + esc(full ? T.fullBadge : T.roadmapBadge) + '</span></a>';
}

function chapterCard(lang, d, ch, linkTo) {
  const T = UI[lang];
  const n = ch.lessons.length;
  const tag = linkTo ? 'a' : 'div';
  const ids = ch.lessons.map((l) => l.id);
  return '<' + tag + ' class="card ccard"' + (linkTo ? ' href="' + relDir(d, chapterDir(lang, ch)) + '" data-lessons="' + ids.join(',') + '"' : '') + '>' +
    '<span class="cicon">' + icon(ch.icon, 28) + '</span>' +
    '<span class="card-num">' + esc(T.chapterN(ch.number)) + '</span>' +
    '<h3>' + esc(ch[lang]) + '</h3>' +
    (ch.summary ? '<p>' + esc(ch.summary[lang]) + '</p>' : '') +
    (ch.grade.exam && !n ? '<ul class="planned">' + ch.planned.map((l) => '<li>' + esc(l[lang]) + '</li>').join('') + '</ul>' : '') +
    (n ? '<div class="bar" hidden><i></i></div><span class="card-meta" data-base="' + esc(T.lessonCount(n)) + '" data-complete="' + esc(T.pctComplete) + '">' + esc(T.lessonCount(n)) + '</span>' : '<span class="card-meta soon">' + esc(T.soon) + '</span>') +
    '</' + tag + '>';
}

const linkedCh = (e) => grades.find((g) => g.n === e.link.grade).chapters.find((c) => c.id === e.link.chapter);
const examTarget = (lang, e) => (e.link ? (linkedCh(e).lessons.length && linkedCh(e).grade.status === 'full' ? chapterDir(lang, linkedCh(e)) : gradeDir(lang, linkedCh(e).grade)) : gradeDir(lang, e));
const examLessons = (e) => (e.link ? linkedCh(e).lessons : [].concat(...e.chapters.map((c) => c.lessons)));
const pastPaperTrack = exams.find((e) => e.id === 'kho-de-thi');
function examCard(lang, d, e) {
  const T = UI[lang];
  const ls = examLessons(e), n = ls.length;
  const papers = e === pastPaperTrack && pastPaperCount > 0;
  const status = n ? '<div class="bar" hidden><i></i></div><span class="card-meta" data-base="' + esc(T.lessonCount(n)) + '" data-complete="' + esc(T.pctComplete) + '">' + esc(T.lessonCount(n)) + '</span>' : '<span class="card-meta soon">' + esc(T.examRoadmap) + '</span>';
  return '<a class="card ccard ecard" href="' + relDir(d, examTarget(lang, e)) + '" data-lessons="' + ls.map((l) => l.id).join(',') + '">' +
    '<span class="cicon">' + icon(e.icon, 28) + '</span>' +
    '<h3>' + esc(e[lang]) + '</h3><p class="efacts">' + esc(papers ? pastPapersText[lang].lead : e.facts[lang]) + '</p>' +
    (papers ? '<span class="card-meta">' + esc(pastPapersText[lang].count(pastPaperCount)) + '</span>' : '<p>' + esc(e.summary[lang]) + '</p>' + status) +
    '</a>';
}

function levelPage(lang, lvl) {
  const T = UI[lang], d = levelDir(lang, lvl), alt = levelDir(other(lang), lvl);
  const gs = grades.filter((g) => g.level === lvl);
  const others = ['primary', 'middle', 'high'].filter((l) => l !== lvl);
  const body = '<nav class="crumbs" aria-label="' + esc(T.breadcrumb) + '"><a href="' + relDir(d, homeDir(lang)) + '">' + esc(T.home) + '</a></nav>\n' +
    '<header class="gradehead"><div><p class="eyebrow">' + esc(T.levels[lvl][1].split(' · ')[0]) + '</p><h1>' + esc(T.levels[lvl][0]) + '</h1>' +
    '<p class="lead">' + esc(T.levelLead[lvl]) + '</p></div>' + mascot({ cls: 'grade-mascot', mood: 'happy' }) + '</header>\n' + pageActions(lang, d) +
    '<div class="gtiles">' + gs.map((g) => gradeTile(lang, d, g)).join('') + '</div>\n' +
    '<nav class="level-jump" aria-label="' + esc(T.pickGrade) + '">' + others.map((l) => '<a class="btn btn-ghost" href="' + relDir(d, levelDir(lang, l)) + '">' + esc(T.levels[l][0]) + '</a>').join('') + '</nav>';
  put(lang, d, alt, shell({
    lang, dir: d, altDir: alt, title: T.levels[lvl][0] + ' | ' + site.name, description: T.levelLead[lvl], body, level: lvl, wide: true,
    jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: T.levels[lvl][0], url: abs(d) }])]
  }), maxDay(gs.flatMap((g) => g.chapters.flatMap((c) => c.lessons.map((l) => l.content[lang].modified)))));
}

const examDrills = [
  { id: 'v-act-huong-dan', exam: 'V-ACT', mins: 5, vi: 'Đọc bảng và so sánh tỉ lệ', en: 'Compare rates in a table' },
  { id: 'sat-overview', exam: 'SAT Math', mins: 4, vi: 'Đọc đúng “at most” và “at least”', en: 'Read “at most” and “at least”' },
  { id: 'apcalc-frq-strategies', exam: 'AP Calculus', mins: 7, vi: 'Tự chấm lời giải về cực trị', en: 'Check your reasoning about extrema' }
];

const reviewSkills = {
  'sat.bounds': ['sat-linear-functions-inequalities', 'Đổi “at most” và “at least” thành bất phương trình rồi thử hai số nguyên kề nhau', 'Translate the bound into an inequality and test both neighbouring integers'],
  'sat.base': ['sat-ratios-percentages-units', 'Tìm đại lượng ứng với 100% trước khi tính ngược', 'Identify the original 100% before working backwards'],
  'vact.rates': ['ratio-percentage-problems', 'Tính tỉ lệ trong từng nhóm trước khi trừ hai tỉ lệ', 'Calculate each group’s rate before subtracting the percentages'],
  'vact.evidence': ['apstats-collecting-data', 'Phân biệt điều quan sát được với kết luận về nguyên nhân', 'Distinguish an observed difference from a causal claim'],
  'calc.accumulate': ['apcalc-accumulation-ftc', 'Cộng tích phân có dấu vào giá trị ban đầu và kiểm tra đơn vị', 'Add the signed integral to the initial value and check units'],
  'calc.extrema': ['apcalc-analytical-applications', 'Xét dấu đạo hàm hai bên điểm tới hạn để giải thích cực trị', 'Justify the extremum using the derivative’s sign on each side']
};

function linkReviewSkills(html, lang, d, id) {
  const href = checkHref(lang, d);
  html = html.replace('id="practice-ab"', 'id="practice-ab" data-exam-id="' + esc(id) + '"');
  return html.replace(/data-drill-skill="([^"]+)"/g, (tag, skill) => {
    const [id, vi, en] = reviewSkills[skill];
    return tag + ' data-review-url="' + esc(href(id)) + '" data-review-title="' + esc(lang === 'vi' ? vi : en) + '"';
  });
}

const diagnosticDir = lang => px.join(examsDir(lang), lang === 'vi' ? 'chan-doan' : 'diagnostic');
const diagnosticTitle = lang => lang === 'vi' ? 'Chẩn đoán kỹ năng ôn thi' : 'Exam skills check';
function diagnosticPage(lang) {
  const d = diagnosticDir(lang), altDir = diagnosticDir(other(lang));
  const title = diagnosticTitle(lang);
  const body = '<nav class="crumbs"><a href="' + relDir(d, examsDir(lang)) + '">' + esc(UI[lang].examsNav) + '</a><span>›</span>' +
    esc(title) + '</nav>' + require('./exam-diagnostic').diagnostic(lang, reviewSkills, checkHref(lang, d)) + pageActions(lang, d);
  put(lang, d, altDir, shell({
    lang, dir: d, altDir, title: title + ' | ' + site.name, body, level: 'exam', lightPrint: true, noCalc: true,
    description: lang === 'vi' ? 'Thử 12 câu SAT Math, V-ACT và AP Calculus để chọn kỹ năng cần ôn. Có lời giải từng câu.' :
      'Try 12 SAT Math, V-ACT and AP Calculus questions with worked answers and a suggested review plan.',
    scripts: ['assets/exam-diagnostic.js'], styles: ['assets/exam-diagnostic.css']
  }), isoDay(gitDate('tools/exam-diagnostic.js')));
}

function examDrillLinks(lang, d) {
  const vi = lang === 'vi';
  const href = checkHref(lang, d);
  return '<section class="level lvl-exam" data-exam-hub aria-labelledby="drills-title"><div class="level-head"><h2 id="drills-title">' +
    (vi ? 'Luyện nhanh theo lỗi thường gặp' : 'Practise common trouble spots') + '</h2><p>' +
    (vi ? 'Làm bài A hôm nay, thử bài B sau 3 ngày.' : 'Try A today and B in three days.') + '</p></div><div class="cards">' +
    examDrills.map(item => '<a class="card" data-round="' + item.id + '" data-name="' + item.exam + '" href="' + href(item.id) + '#practice-ab"><span class="card-num">' +
      esc(item.exam) + ' · ' + item.mins + (vi ? ' phút' : ' min') + '</span><h3>' + esc(item[lang]) + ' →</h3></a>').join('') +
    '</div></section>';
}

function examsPage(lang, intro) {
  const T = UI[lang], d = examsDir(lang), alt = examsDir(other(lang));
  const block = (key) => {
    const list = exams.filter((e) => e.group === key && !otherOnly(lang, e));
    return '<section class="level lvl-exam" aria-labelledby="eg-' + key + '"><div class="level-head"><h2 id="eg-' + key + '">' + esc(T.examGroups[key][0]) + '</h2><p>' + esc(T.examGroups[key][1]) + '</p></div>' +
      '<div class="cards">' + list.map((e) => examCard(lang, d, e)).join('\n') + '</div></section>';
  };
  const body = '<nav class="crumbs" aria-label="' + esc(T.breadcrumb) + '"><a href="' + relDir(d, homeDir(lang)) + '">' + esc(T.home) + '</a></nav>\n' +
    '<header class="gradehead"><div><p class="eyebrow">' + esc(T.examsEyebrow) + '</p><h1>' + esc(intro.meta.title) + '</h1><p class="lead">' + esc(intro.meta.lead || intro.meta.description) + '</p></div>' + mascot({ cls: 'grade-mascot', mood: 'wow' }) + '</header>\n' + pageActions(lang, d) +
    '<p class="hero-actions">' +
    (lang === 'vi' ? '<a class="btn" href="/vi/on-thi/2027/">Ôn thi 2027 theo mốc điểm và 34 Sở</a> ' : '') +
    (lang === 'vi' ? '<a class="btn" href="/assets/luyen-de-moi/index.html">Bộ 5 đề mới có lời giải</a> ' : '') +
    (lang === 'vi' ? '<a class="btn" href="/assets/on-toan-12-1226/index.html">Toán 12 · 14 chuyên đề và 3 đề học kỳ I</a> ' : '') +
    (lang === 'vi' ? '<a class="btn btn-ghost" href="' + relDir(d, 'vi/on-hk1') + '">Ôn học kì I · Lớp 5, 9, 12</a> ' : '') +
    '<a class="btn" href="' + relDir(d, diagnosticDir(lang)) + '">' + (lang === 'vi' ? 'Làm đề chẩn đoán · 12 câu' : 'Try the 12-question skills check') + '</a> ' +
    '<a class="btn btn-ghost" href="' + relDir(d, examBankDir(lang)) + '">' + esc(examBankTitle(lang)) + '</a> ' +
    '<a class="btn btn-ghost" href="' + relDir(d, px.join(examBankDir(lang), 'de-thi-thu')) + '">' + esc(mockTitle(lang)) + '</a> ' +
    '<a class="btn btn-ghost" href="' + relDir(d, px.join(examBankDir(lang), collectionId)) + '">' + esc(collectionTitle[lang]) + '</a></p>' +
    (lang === 'vi' ? examCorner.hubCards(d, relDir, esc, examsDir) : '') +
    examDrillLinks(lang, d) + ['bank', 'vn', 'intl', 'uni', 'sets', 'skills'].map(block).join('\n') +
    '\n<div class="prose">\n' + resolveLinks(intro.rendered.html, d, lang, 'exams') + '\n</div>';
  put(lang, d, alt, shell({
    lang, dir: d, altDir: alt, title: intro.meta.title + ' | ' + site.name, description: intro.meta.description, body, wide: true, level: 'exam',
    lightPrint: true, scripts: ['assets/exam-reminder.js'],
    jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: T.examsNav, url: abs(d) }])]
  }), intro.modified);
}


// Record the first appearance of each paper, not the last change to the shared file.
let schoolList;
function hkiPaperCount() {
  const root = path.join(ROOT, 'tools', 'hki-files');
  if (!fs.existsSync(root)) return 0;
  return fs.readdirSync(root).map((id) => path.join(root, id, 'info.json')).filter((f) => fs.existsSync(f))
    .reduce((n, f) => n + (JSON.parse(fs.readFileSync(f, 'utf8')).items || []).length, 0);
}
function recentSchoolDocs() {
  if (schoolList) return schoolList;
  const days = new Map();
  const file = 'data/bo-sung-2612.json';
  const vietnamDay = stamp => new Date(Date.parse(stamp) + 7 * 3600000).toISOString().slice(0, 10);
  try {
    const log = execFileSync('git', ['log', '--format=@%cI', '-U0', '--no-color', '--', file],
      { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore','pipe','ignore'] });
    let day;
    for (const line of log.split('\n')) {
      if (/^@\d{4}-/.test(line)) day = vietnamDay(line.slice(1));
      const match = /^\+\s*"href"\s*:\s*"([^"]+)"/.exec(line);
      if (day && match) days.set(match[1], day);
    }
  } catch (err) { console.warn('Paper history unavailable:', err.message); }
  const initial = new Set(['ptkhta','badinh','tn5tnh','tn26fc','tn26fd','tn26fe','tn26ff']);
  const dec28 = new Set(['ldhkia','cthkia','ntkhia','tvqhia','tqhkia','nbkhia','vnblla']);
  const stamp = gitDate(file);
  const fallback = stamp ? vietnamDay(stamp) : '2026-12-28';
  schoolList = Object.entries(schoolDocs()).reverse().map(([code, doc]) => {
    const first = days.get(doc.href);
    const date = doc.added || first || (dec28.has(code) ? '2026-12-28' :
      initial.has(code) ? '2026-12-26' : fallback);
    return { ...doc, date };
  }).sort((a,b) => b.date.localeCompare(a.date));
  return schoolList;
}
const paperPolicy = require('./bank-only');
function schoolDocs() { return paperPolicy.publicPapers(require('../data/bo-sung-2612.json').documents); }
function schoolPaperLinks() {
  return '<p><a href="/vi/on-hk1/toan-5/">60 đề luyện cuối học kì I Toán lớp 5</a> · <a href="/vi/giua-hk2/toan-9-ha-noi/">15 đề giữa học kì II Toán 9 Hà Nội</a></p><details class="box"><summary>Đề Toán lớp 5, 8, 9, 10, 11, 12 có lời giải · Mới nhất trước</summary><ul>' +
    recentSchoolDocs().map(doc => '<li><a href="' + doc.href + '">' + esc(doc.title) + ' + đáp án</a></li>').join('') + '</ul></details>';
}
/* "Tải đề về máy" on the papers of bo-sung-2612.json and the 60 grade 5 papers (28/12/2026, chủ dự án: "Có tính năng làm và
 * xuất file pdf dàn trang giống đề gốc khi xuất hiện đề mới trên trang web"). Every paper added to those lists gets it at
 * the next build: assets/paper-download.js lays the questions on the page out on A4 pages with the heading of an exam
 * paper (authority and page count on the left, paper, subject, grade and time on the right, candidate name and number,
 * test code), the answers and solutions on pages of their own, and makes the PDF or Word file in the browser. No file is
 * added to the site. The authority (Sở, Trường) is written only on the papers of that Sở or school, never on the
 * Lemonmath practice papers written "theo cấu trúc đề …". */
const schoolPaperHeads = {
  tn5tnh: { authority: 'Sở GD&ĐT Tây Ninh', exam: 'Đề kiểm tra cuối học kì I năm học 2026–2027', grade: '5' }
};
function schoolPaperHead(code, doc, info) {
  const fixed = schoolPaperHeads[code] || {};
  const own = /^LemonMath\b/i.test(doc.title) || /^(LemonMath|Đề luyện tập)\b/i.test(info);
  const first = info.split(' · ')[0].trim();
  const authority = fixed.authority || (!own && /^(Sở|Trường|Phòng)\s/.test(first) ? first : '');
  let parts = doc.title.replace(/^LemonMath\s*·\s*/i, '').split(' · ').map(x => x.trim());
  let head = parts.shift(), grade = doc.grade ? String(doc.grade) : '', year = '', paperCode = '';
  head = head.replace(/\s*\bToán\s+(?:lớp\s+)?(\d+)\b/i, (_, g) => { grade = grade || g; return ''; });
  const yearAt = /\s*(?:năm học\s+)?(\d{4}\s*[–-]\s*\d{4})\s*$/i;
  head = head.replace(yearAt, (_, y) => { year = y; return ''; }).trim();
  parts = parts.filter(part => {
    let m;
    if ((m = /^(?:năm học\s+)?(\d{4}\s*[–-]\s*\d{4})$/i.exec(part))) { year = year || m[1]; return false; }
    if (!own && (m = /^Mã(?: đề)?\s+(\d{2,4})$/i.exec(part))) { paperCode = m[1]; return false; }
    if (authority && authority.toLocaleLowerCase('vi').includes(part.toLocaleLowerCase('vi'))) return false;
    return true;
  });
  year = year || (/Năm học (\d{4}\s*[–-]\s*\d{4})/i.exec(info) || [])[1] || '';
  let basis = '';
  const theo = head.search(/\stheo\s/i);
  if (theo > 0) { basis = head.slice(theo + 1); head = head.slice(0, theo); basis = basis.charAt(0).toUpperCase() + basis.slice(1); }
  if (!/^(Đề|Khảo sát|Bài)/i.test(head)) head = 'Đề ' + head.charAt(0).toLowerCase() + head.slice(1);
  const exam = fixed.exam || head + (year ? ' năm học ' + year : '');
  grade = fixed.grade || grade;
  const minutes = (/(\d+)\s*phút/.exec(info) || [])[1] || '';
  const sub = [grade ? 'Lớp ' + grade : '', basis, ...parts].filter(Boolean).join(' · ');
  // the file keeps the page's own title, without the site name in front (25/12/2026: tên file có dấu, không tên trang web)
  const file = doc.title.replace(/^LemonMath\s*·\s*/i, '').replace(/^Luyện\b/, 'Đề luyện');
  return { authority, exam, sub, minutes, code: paperCode, file };
}
/* "Làm bài ngay" at the top of the same papers (29/12/2026, chủ dự án: "Phải có lựa chọn vào làm bài luôn ở phía trên cùng,
 * và học sinh có thể làm bài như là bài kiểm tra mini ở cuối mỗi bài học"): the multiple-choice, true/false and short-answer
 * questions of the paper as one quiz box, marked on the page like the lesson mini tests (assets/site.js), inside a box
 * that opens from the top of the page. Written questions cannot be marked by the page: the box says how many there are
 * and points to the worked solutions. A paper with written questions only gets no box. */
function schoolPaperQuiz(code, doc) {
  const raw = require('../data/bo-sung-2612.json').questions.concat(require('./hk5-papers').questions);
  const rows = raw.filter(q => q.code === code);
  const tag = /^\[(?:NB|TH|VD|VDC)\]\s*/;
  const live = rows.filter(q => q.answer && (q.type === 'sa' ? !q.options.length :
    (q.type === 'mc' || q.type === 'tf') && q.options.length === 4));
  if (!live.length) return '';
  // grades 1–5: one mark a question, as in the primary papers (the THPT scale would read "0,75 / 1,5 điểm")
  const primary = doc && doc.grade >= 1 && doc.grade <= 5;
  const md = (primary ? ':::quiz test\n' : ':::quiz\n') + live.map(q => {
    const levels = (q.levels || []).filter(l => ['NB', 'TH', 'VD', 'VDC'].includes(l));
    const lv = levels.length === (q.type === 'tf' ? 4 : 1) ? levels : [];
    const letters = q.type === 'tf' ? 'abcd' : 'ABCD';
    const options = q.options.map((o, i) => letters[i] + (q.type === 'tf' ? ') ' : '. ') + String(o).replace(tag, '').replace(/\s*\n\s*/g, ' ').trim());
    return ['::' + [q.type, ...lv].join(' '), q.prompt.trim(), ...options, '::key ' + q.answer, (q.solution || '').trim()].join('\n');
  }).join('\n\n') + '\n:::\n';
  const r = render(md, { marked, katex, lang: 'vi', quizPrefix: 'lam-bai-', extraQuiz: true, warn: m => warn(code + ' (làm bài ngay): ' + m) });
  const written = rows.length - live.length;
  return '<details class="box mini-test paper-live no-print" id="lam-bai"><summary>✍ Làm bài ngay · ' + live.length + ' câu, chấm điểm ngay trên trang</summary>' +
    r.html + (written ? '<p class="paper-live-note">Đề còn ' + written + ' câu tự luận. Em làm ra giấy, rồi so với <a href="#loi-giai">lời giải tham khảo</a> ở cuối trang nhé.</p>' : '') + '</details>';
}
function schoolPaperDownload(dir, code, doc, info) {
  const revised = require('./hki-downloads').link(code);
  if (revised) return '<section class="box no-print" id="tai-de"><h2>Tải tài liệu</h2>' + revised + '</section>';
  const T = paperDownloadText.vi, h = schoolPaperHead(code, doc, info);
  const bank = pastPaperTrack ? relDir(dir, examTarget('vi', pastPaperTrack)) : '';
  const attr = (name, value) => value ? ' ' + name + '="' + esc(value) + '"' : '';
  return '<section class="paper-dl no-print" id="tai-de" aria-labelledby="tai-de-h"' + attr('data-title', h.file) + attr('data-exam', h.exam) +
    attr('data-sub', h.sub) + attr('data-authority', h.authority) + attr('data-code', h.code) + attr('data-minutes', h.minutes) + '>' +
    '<h2 id="tai-de-h">' + esc(T.h) + '</h2><p>' + esc(T.p) + '</p>' +
    '<p class="paper-dl-actions"><button type="button" class="btn" data-paper-open>' + esc(T.btn) + '</button>' +
    (bank ? ' <a class="btn btn-ghost" href="' + bank + '">' + esc(T.more) + '</a>' : '') + '</p>' +
    '<p class="paper-dl-free">' + esc(T.free) + '</p><p class="paper-dl-note" role="status" hidden></p><div class="paper-dl-out" hidden></div></section>';
}
const ddDownloads = {"m3ktya": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải đề 01 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/HS-01.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/HS-01.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/GV-01.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/GV-01.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 3 đề · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/de-kiem-tra-toan-10-bat-phuong-trinh-ham-bac-hai-m3/\">Đề 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/de-kiem-tra-toan-11-day-so-chuyen-dong-tron-m3/\">Đề 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/de-kiem-tra-toan-12-toa-do-va-xac-suat-m3/\">Đề 03 · Lớp 12</a></p></section>", "m3ktyb": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải đề 02 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/HS-02.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/HS-02.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/GV-02.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/GV-02.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 3 đề · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/de-kiem-tra-toan-10-bat-phuong-trinh-ham-bac-hai-m3/\">Đề 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/de-kiem-tra-toan-11-day-so-chuyen-dong-tron-m3/\">Đề 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/de-kiem-tra-toan-12-toa-do-va-xac-suat-m3/\">Đề 03 · Lớp 12</a></p></section>", "m3ktyc": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải đề 03 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/HS-03.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/HS-03.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/GV-03.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/GV-03.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 3 đề · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b06/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/de-kiem-tra-toan-10-bat-phuong-trinh-ham-bac-hai-m3/\">Đề 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/de-kiem-tra-toan-11-day-so-chuyen-dong-tron-m3/\">Đề 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/de-kiem-tra-toan-12-toa-do-va-xac-suat-m3/\">Đề 03 · Lớp 12</a></p></section>","m3ktxa": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải đề 01 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/HS-01.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/HS-01.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/GV-01.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/GV-01.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 3 đề · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/de-kiem-tra-toan-10-tap-hop-to-hop-xac-suat-m3/\">Đề 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/de-kiem-tra-toan-11-day-so-va-tang-truong-m3/\">Đề 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/de-kiem-tra-toan-12-xac-suat-kiem-dinh-chat-luong-m3/\">Đề 03 · Lớp 12</a></p></section>", "m3ktxb": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải đề 02 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/HS-02.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/HS-02.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/GV-02.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/GV-02.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 3 đề · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/de-kiem-tra-toan-10-tap-hop-to-hop-xac-suat-m3/\">Đề 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/de-kiem-tra-toan-11-day-so-va-tang-truong-m3/\">Đề 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/de-kiem-tra-toan-12-xac-suat-kiem-dinh-chat-luong-m3/\">Đề 03 · Lớp 12</a></p></section>", "m3ktxc": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải đề 03 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/HS-03.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/HS-03.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/GV-03.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/GV-03.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 3 đề · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b05/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/de-kiem-tra-toan-10-tap-hop-to-hop-xac-suat-m3/\">Đề 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/de-kiem-tra-toan-11-day-so-va-tang-truong-m3/\">Đề 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/de-kiem-tra-toan-12-xac-suat-kiem-dinh-chat-luong-m3/\">Đề 03 · Lớp 12</a></p></section>","m3ddta": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải phiếu 01 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/HS-01.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/HS-01.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/GV-01.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/GV-01.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 3 phiếu · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-he-thuc-trong-tam-giac-m3/\">Phiếu 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-11-goc-quay-do-dai-cung-m3/\">Phiếu 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-12-toa-do-trong-khong-gian-m3/\">Phiếu 03 · Lớp 12</a></p></section>", "m3ddtb": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải phiếu 02 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/HS-02.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/HS-02.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/GV-02.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/GV-02.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 3 phiếu · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-he-thuc-trong-tam-giac-m3/\">Phiếu 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-11-goc-quay-do-dai-cung-m3/\">Phiếu 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-12-toa-do-trong-khong-gian-m3/\">Phiếu 03 · Lớp 12</a></p></section>", "m3ddtc": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải phiếu 03 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/HS-03.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/HS-03.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/GV-03.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/GV-03.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 3 phiếu · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b04/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-he-thuc-trong-tam-giac-m3/\">Phiếu 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-11-goc-quay-do-dai-cung-m3/\">Phiếu 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-12-toa-do-trong-khong-gian-m3/\">Phiếu 03 · Lớp 12</a></p></section>","m3cdta": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải phiếu 01 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/HS-01.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/HS-01.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/GV-01.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/GV-01.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 3 phiếu · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-chon-va-sap-xep-m3/\">Phiếu 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-11-cong-va-nhan-xac-suat-m3/\">Phiếu 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-12-chuyen-dong-va-toi-uu-m3/\">Phiếu 03 · Lớp 12</a></p></section>", "m3cdtb": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải phiếu 02 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/HS-02.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/HS-02.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/GV-02.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/GV-02.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 3 phiếu · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-chon-va-sap-xep-m3/\">Phiếu 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-11-cong-va-nhan-xac-suat-m3/\">Phiếu 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-12-chuyen-dong-va-toi-uu-m3/\">Phiếu 03 · Lớp 12</a></p></section>", "m3cdtc": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải phiếu 03 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/HS-03.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/HS-03.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/GV-03.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/GV-03.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 3 phiếu · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b03/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-chon-va-sap-xep-m3/\">Phiếu 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-11-cong-va-nhan-xac-suat-m3/\">Phiếu 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-12-chuyen-dong-va-toi-uu-m3/\">Phiếu 03 · Lớp 12</a></p></section>","m3bdta": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải phiếu 01 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/HS-01.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/HS-01.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/GV-01.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/GV-01.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 3 phiếu · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-thong-ke-mau-so-lieu-m3/\">Phiếu 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-11-cap-so-cong-va-cap-so-nhan-m3/\">Phiếu 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-12-xac-suat-co-dieu-kien-m3/\">Phiếu 03 · Lớp 12</a></p></section>", "m3bdtb": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải phiếu 02 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/HS-02.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/HS-02.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/GV-02.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/GV-02.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 3 phiếu · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-thong-ke-mau-so-lieu-m3/\">Phiếu 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-11-cap-so-cong-va-cap-so-nhan-m3/\">Phiếu 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-12-xac-suat-co-dieu-kien-m3/\">Phiếu 03 · Lớp 12</a></p></section>", "m3bdtc": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải phiếu 03 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/HS-03.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/HS-03.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/GV-03.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/GV-03.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 3 phiếu · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-math3-b02/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-thong-ke-mau-so-lieu-m3/\">Phiếu 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-11-cap-so-cong-va-cap-so-nhan-m3/\">Phiếu 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-12-xac-suat-co-dieu-kien-m3/\">Phiếu 03 · Lớp 12</a></p></section>","m3thop": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải phiếu 01 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-tohop/HS-01.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-tohop/HS-01.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-tohop/GV-01.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-tohop/GV-01.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 1 phiếu · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-tohop/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-tohop/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-tohop/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-tohop/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-tohop/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-tohop/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-tohop/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-tohop/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-quy-tac-dem-trong-thuc-te/\">Phiếu 01 · Lớp 10</a></p></section>","nhltma": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải phiếu 01 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/HS-01.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/HS-01.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/GV-01.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/GV-01.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 3 phiếu · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-toan-10-hoc-ky-mot-3012-sang/\">Phiếu 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-toan-11-hoc-ky-mot-3012-sang/\">Phiếu 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-toan-12-hoc-ky-mot-3012-sang/\">Phiếu 03 · Lớp 12</a></p></section>", "nhltmb": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải phiếu 02 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/HS-02.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/HS-02.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/GV-02.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/GV-02.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 3 phiếu · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-toan-10-hoc-ky-mot-3012-sang/\">Phiếu 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-toan-11-hoc-ky-mot-3012-sang/\">Phiếu 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-toan-12-hoc-ky-mot-3012-sang/\">Phiếu 03 · Lớp 12</a></p></section>", "nhltmc": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải phiếu 03 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/HS-03.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/HS-03.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/GV-03.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/GV-03.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 3 phiếu · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261230-07-a/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-toan-10-hoc-ky-mot-3012-sang/\">Phiếu 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-toan-11-hoc-ky-mot-3012-sang/\">Phiếu 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-toan-12-hoc-ky-mot-3012-sang/\">Phiếu 03 · Lớp 12</a></p></section>","nhdpma": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải phiếu 01 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-16-b/HS-01.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-16-b/HS-01.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-16-b/GV-01.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-16-b/GV-01.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 2 phiếu · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-16-b/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-16-b/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-16-b/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-16-b/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-16-b/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-16-b/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-16-b/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-16-b/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-toan-12-on-thi-ham-so-hinh-hoc-2912/\">Phiếu 01 · Lớp 12</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-toan-12-tich-phan-va-ung-dung-2912/\">Phiếu 02 · Lớp 12</a></p></section>", "nhdpmb": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải phiếu 02 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-16-b/HS-02.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-16-b/HS-02.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-16-b/GV-02.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-16-b/GV-02.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 2 phiếu · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-16-b/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-16-b/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-16-b/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-16-b/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-16-b/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-16-b/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-16-b/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-16-b/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-toan-12-on-thi-ham-so-hinh-hoc-2912/\">Phiếu 01 · Lớp 12</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-toan-12-tich-phan-va-ung-dung-2912/\">Phiếu 02 · Lớp 12</a></p></section>","nhdeca": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải phiếu 01 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-14-a/HS-01.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-14-a/HS-01.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-14-a/GV-01.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-14-a/GV-01.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 2 phiếu · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-14-a/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-14-a/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-14-a/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-14-a/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-14-a/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-14-a/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-14-a/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-14-a/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-toan-10-minh-khai-hk1-2912/\">Phiếu 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-toan-12-ca-mau-hk1-2912/\">Phiếu 02 · Lớp 12</a></p></section>", "nhdecb": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải phiếu 02 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-14-a/HS-02.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-14-a/HS-02.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-14-a/GV-02.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-14-a/GV-02.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 2 phiếu · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-14-a/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-14-a/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-14-a/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-14-a/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-14-a/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-14-a/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-14-a/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-14-a/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-toan-10-minh-khai-hk1-2912/\">Phiếu 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-toan-12-ca-mau-hk1-2912/\">Phiếu 02 · Lớp 12</a></p></section>","nhtsta": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải phiếu 01 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-1352-test/HS-01.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-1352-test/HS-01.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-1352-test/GV-01.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-1352-test/GV-01.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 2 phiếu · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-1352-test/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-1352-test/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-1352-test/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-1352-test/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-1352-test/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-1352-test/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-1352-test/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-1352-test/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-toan-10-dem-to-hop-2912/\">Phiếu 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-toan-12-ung-dung-tich-phan-2912/\">Phiếu 02 · Lớp 12</a></p></section>", "nhtstb": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải phiếu 02 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-1352-test/HS-02.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-1352-test/HS-02.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-1352-test/GV-02.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-1352-test/GV-02.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 2 phiếu · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-1352-test/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-1352-test/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-1352-test/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-1352-test/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-1352-test/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-1352-test/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-1352-test/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/nh-20261229-1352-test/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-toan-10-dem-to-hop-2912/\">Phiếu 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-toan-12-ung-dung-tich-phan-2912/\">Phiếu 02 · Lớp 12</a></p></section>","phltma": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải phiếu 01 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/HS-01.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/HS-01.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/GV-01.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/GV-01.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 3 phiếu · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-luyen-hk1-toan-10-2912/\">Phiếu 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-luyen-hk1-toan-11-2912/\">Phiếu 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-luyen-hk1-toan-12-2912/\">Phiếu 03 · Lớp 12</a></p></section>", "phltmb": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải phiếu 02 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/HS-02.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/HS-02.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/GV-02.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/GV-02.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 3 phiếu · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-luyen-hk1-toan-10-2912/\">Phiếu 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-luyen-hk1-toan-11-2912/\">Phiếu 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-luyen-hk1-toan-12-2912/\">Phiếu 03 · Lớp 12</a></p></section>", "phltmc": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải phiếu 03 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/HS-03.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/HS-03.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/GV-03.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/GV-03.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 3 phiếu · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/phieu-hk1-2912/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-luyen-hk1-toan-10-2912/\">Phiếu 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-luyen-hk1-toan-11-2912/\">Phiếu 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/phieu-luyen-hk1-toan-12-2912/\">Phiếu 03 · Lớp 12</a></p></section>","hhhtma": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải đề 01 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-01.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-01.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-01.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-01.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 7 đề · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-huong-hoa-2026-2027-de-1/\">Đề 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-11-hk1-huong-hoa-2026-2027-de-2/\">Đề 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-12-hk1-huong-hoa-2026-2027-de-3/\">Đề 03 · Lớp 12</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-4/\">Đề 04 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-5/\">Đề 05 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-6/\">Đề 06 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-7/\">Đề 07 · Lớp 10</a></p></section>", "hhhtmb": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải đề 02 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-02.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-02.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-02.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-02.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 7 đề · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-huong-hoa-2026-2027-de-1/\">Đề 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-11-hk1-huong-hoa-2026-2027-de-2/\">Đề 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-12-hk1-huong-hoa-2026-2027-de-3/\">Đề 03 · Lớp 12</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-4/\">Đề 04 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-5/\">Đề 05 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-6/\">Đề 06 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-7/\">Đề 07 · Lớp 10</a></p></section>", "hhhtmc": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải đề 03 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-03.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-03.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-03.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-03.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 7 đề · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-huong-hoa-2026-2027-de-1/\">Đề 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-11-hk1-huong-hoa-2026-2027-de-2/\">Đề 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-12-hk1-huong-hoa-2026-2027-de-3/\">Đề 03 · Lớp 12</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-4/\">Đề 04 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-5/\">Đề 05 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-6/\">Đề 06 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-7/\">Đề 07 · Lớp 10</a></p></section>", "qvhtma": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải đề 04 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-04.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-04.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-04.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-04.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 7 đề · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-huong-hoa-2026-2027-de-1/\">Đề 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-11-hk1-huong-hoa-2026-2027-de-2/\">Đề 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-12-hk1-huong-hoa-2026-2027-de-3/\">Đề 03 · Lớp 12</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-4/\">Đề 04 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-5/\">Đề 05 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-6/\">Đề 06 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-7/\">Đề 07 · Lớp 10</a></p></section>", "qvhtmb": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải đề 05 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-05.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-05.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-05.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-05.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 7 đề · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-huong-hoa-2026-2027-de-1/\">Đề 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-11-hk1-huong-hoa-2026-2027-de-2/\">Đề 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-12-hk1-huong-hoa-2026-2027-de-3/\">Đề 03 · Lớp 12</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-4/\">Đề 04 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-5/\">Đề 05 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-6/\">Đề 06 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-7/\">Đề 07 · Lớp 10</a></p></section>", "qvhtmc": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải đề 06 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-06.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-06.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-06.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-06.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 7 đề · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-huong-hoa-2026-2027-de-1/\">Đề 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-11-hk1-huong-hoa-2026-2027-de-2/\">Đề 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-12-hk1-huong-hoa-2026-2027-de-3/\">Đề 03 · Lớp 12</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-4/\">Đề 04 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-5/\">Đề 05 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-6/\">Đề 06 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-7/\">Đề 07 · Lớp 10</a></p></section>", "qvhtmd": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải đề 07 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-07.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-07.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-07.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-07.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 7 đề · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/hh-qv-2026-hk1/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-huong-hoa-2026-2027-de-1/\">Đề 01 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-11-hk1-huong-hoa-2026-2027-de-2/\">Đề 02 · Lớp 11</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-12-hk1-huong-hoa-2026-2027-de-3/\">Đề 03 · Lớp 12</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-4/\">Đề 04 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-5/\">Đề 05 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-6/\">Đề 06 · Lớp 10</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-que-vo-2-2026-2027-de-7/\">Đề 07 · Lớp 10</a></p></section>","ddhkia": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải đề 01 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-01.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-01.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-01.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-01.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 5 đề · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-dong-da-2026-2027-de-1/\">Đề 01</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-dong-da-2026-2027-de-2/\">Đề 02</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-dong-da-2026-2027-de-3/\">Đề 03</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-dong-da-2026-2027-de-4/\">Đề 04</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-dong-da-2026-2027-de-5/\">Đề 05</a></p></section>", "ddhkib": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải đề 02 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-02.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-02.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-02.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-02.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 5 đề · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-dong-da-2026-2027-de-1/\">Đề 01</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-dong-da-2026-2027-de-2/\">Đề 02</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-dong-da-2026-2027-de-3/\">Đề 03</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-dong-da-2026-2027-de-4/\">Đề 04</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-dong-da-2026-2027-de-5/\">Đề 05</a></p></section>", "ddhkic": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải đề 03 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-03.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-03.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-03.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-03.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 5 đề · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-dong-da-2026-2027-de-1/\">Đề 01</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-dong-da-2026-2027-de-2/\">Đề 02</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-dong-da-2026-2027-de-3/\">Đề 03</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-dong-da-2026-2027-de-4/\">Đề 04</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-dong-da-2026-2027-de-5/\">Đề 05</a></p></section>", "ddhkid": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải đề 04 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-04.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-04.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-04.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-04.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 5 đề · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-dong-da-2026-2027-de-1/\">Đề 01</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-dong-da-2026-2027-de-2/\">Đề 02</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-dong-da-2026-2027-de-3/\">Đề 03</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-dong-da-2026-2027-de-4/\">Đề 04</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-dong-da-2026-2027-de-5/\">Đề 05</a></p></section>", "ddhkie": "<section class=\"box no-print\" id=\"tai-de\"><h2>Tải đề 05 và hướng dẫn chấm</h2><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-05.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-05.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-05.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-05.pdf\" download>Giáo viên · PDF</a></p><details><summary>Tải trọn bộ 5 đề · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-Tong-hop.docx\" download>Học sinh · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-Tong-hop.pdf\" download>Học sinh · PDF</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-Tong-hop.docx\" download>Giáo viên · Word</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-Tong-hop.pdf\" download>Giáo viên · PDF</a></p><h3>Tệp ZIP gồm từng đề và bản tổng hợp</h3><p><a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-docx.zip\" download>Học sinh · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/HS-pdf.zip\" download>Học sinh · PDF (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-docx.zip\" download>Giáo viên · Word (.zip)</a> <a class=\"btn btn-ghost\" href=\"/assets/de-kiem-tra/dd10-2026-hk1/GV-pdf.zip\" download>Giáo viên · PDF (.zip)</a></p></details><p><a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-dong-da-2026-2027-de-1/\">Đề 01</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-dong-da-2026-2027-de-2/\">Đề 02</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-dong-da-2026-2027-de-3/\">Đề 03</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-dong-da-2026-2027-de-4/\">Đề 04</a> <a class=\"btn btn-ghost\" href=\"/vi/tai-lieu/toan-10-hk1-dong-da-2026-2027-de-5/\">Đề 05</a></p></section>"};
function schoolPapers(pairedDownloads) {
  const papers = schoolDocs();
  const files5 = require('./hk5-downloads');
  files5.prepare(OUT);
  const hk5 = require('./hk5-papers').documents;
  const list = Object.values(hk5);
  const hub = 'vi/on-hk1/toan-5';
  const heading = '60 đề luyện cuối học kì I Toán lớp 5';
  const intro = 'Mỗi bộ gồm 20 đề có đáp án và lời giải. Làm xong một đề, em có thể chọn đề có số thứ tự lớn hơn 20 đơn vị để luyện lại các dạng toán đó.';
  const grid = [0,1,2].map(k => '<h2>Bộ ' + (k+1) + '</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(8rem,1fr));gap:.65rem">' +
    list.slice(k*20,k*20+20).map((doc,i) => '<a class="btn btn-ghost" href="' + doc.href + '">Đề ' + String(20*k+i+1).padStart(2,'0') + ' · ' + (doc.parts[0][1]+doc.parts[1][1]) + ' câu</a>').join('') + '</div>').join('');
  put('vi',hub,null,shell({lang:'vi',dir:hub,altDir:libraryDir('en'),noHreflang:true,title:seoTitle(heading),description:intro,level:'primary',
    body:'<nav class="crumbs"><a href="/vi/on-hk1/">Ôn học kì I</a> · <a href="/vi/ngan-hang-cau-hoi/">Ngân hàng câu hỏi</a></nav><h1>'+heading+'</h1><p class="lead">'+intro+'</p>'+files5.downloads()+grid}), '2026-12-28');
  /* 15 đề giữa học kì II Toán 9 của các trường ở Hà Nội (29/12/2026, chủ dự án gửi tuyển tập: "đưa bộ đề này lên web").
   * Đề gõ lại từ đề của trường, lời giải Lemonmath, dữ liệu và hình do tools/goi-luyen/gk2_hn9_de.py, gk2_hn9.py ghi. */
  const hn9 = Object.entries(papers).filter(([code]) => code.startsWith('gkhn')).map(([, doc]) => doc);
  if (hn9.length) {
    const hn9Dir = 'vi/giua-hk2/toan-9-ha-noi', hn9Title = hn9.length + ' đề giữa học kì II Toán 9 Hà Nội có lời giải';
    const hn9Lead = 'Đề của các trường ở Hà Nội, gõ lại đầy đủ, mỗi câu có lời giải chi tiết do LemonMath biên soạn và đã giải lại. Bạn chọn một đề, bấm giờ làm trên giấy như một buổi thi thật, rồi tự chấm theo lời giải ở cuối trang.';
    const year = doc => (/(\d{4})\s*[–-]\s*(\d{4})/.exec(doc.title) || [, '', ''])[0];
    const years = [...new Set(hn9.map(year))].sort().reverse();
    const hn9List = years.map(y => '<h2>Năm học ' + esc(y) + '</h2><ul>' + hn9.filter(d => year(d) === y).map(d =>
      '<li><a href="' + d.href + '">' + esc(d.title.replace(/ · \d{4}\s*[–-]\s*\d{4}/, '')) + '</a></li>').join('') + '</ul>').join('');
    put('vi', hn9Dir, null, shell({ lang: 'vi', dir: hn9Dir, altDir: libraryDir('en'), noHreflang: true, title: seoTitle(hn9Title), description: hn9Lead, level: 'middle',
      body: '<nav class="crumbs"><a href="/vi/tai-lieu/">Thư viện</a> · <a href="/vi/giua-hk2/tai-ve/">Đề giữa học kì II</a></nav><h1>' + esc(hn9Title) + '</h1><p class="lead">' + esc(hn9Lead) + '</p>' +
        '<p>Mỗi trang đề có nút tải đề về máy (PDF, Word) dàn trang như đề thi. Một số đề trường ra theo dạng riêng, ghi rõ ở đầu trang.</p>' + hn9List }), '2026-12-29');
  }
  const { questions } = require('./question-bank').vietnamesePapers(grades, true);
  for (const [code, doc] of Object.entries({...papers, ...hk5})) {
    const dir = doc.href.slice(1, -1), lang = 'vi', primary = code === 'tn5tnh';
    const info = doc.info || (primary ? 'Sở GD&ĐT Tây Ninh · Ngày 24/12/2026 · 40 phút · 10 câu, mỗi câu 1 điểm.' :
      'Đề luyện tập năm học 2025–2026 theo cấu trúc đề tốt nghiệp THPT 2025. Đây là đề thi thử, không phải đề thi chính thức của Bộ GDĐT. Thời gian gợi ý 90 phút.');
    const rows = questions.filter(q => q.code === code);
    if (rows.length !== (doc.parts ? doc.parts.reduce((sum, part) => sum + part[1], 0) : primary ? 10 : 22)) throw Error('Thiếu câu ' + code);
    const parts = primary ? [['tl','Đề bài']] : [['mc','Phần I. Trắc nghiệm nhiều lựa chọn'],['tf','Phần II. Đúng hay sai'],['sa','Phần III. Trả lời ngắn']];
    const groups = doc.parts ? doc.parts.map(([label, count], i) => {
      const start = doc.parts.slice(0, i).reduce((n, p) => n + p[1], 0);
      const title = hk5[code] ? label + ' · ' + doc.scoring.totals[i] + ' điểm' : label;
      return [title, rows.slice(start, start + count)];
    }) : parts.map(([type, label]) => [label, rows.filter(q => q.type === type)]);
    // Each part in the markup of the online practice papers (.library-paper-part, h3.lm-doc-part, section[data-question-type],
    // the answer in its own <div>), so assets/paper-download.js can lay the paper out on A4 pages like an exam paper (28/12/2026).
    const renderParts = answers => groups.map(([label, group]) => '<div class="library-paper-part"><h3 class="lm-doc-part">' + label + '</h3>' +
      group.map((q,i) => {
        const type = q.type;
        const mark = (hk5[code] || ddDownloads[code]) && doc.scoring.marks[q.anchor];
        const number = mark ? (i + 1) + ' (' + mark.points + ' điểm)' : doc.labels?.[q.anchor] || (code === 'badinh' ? (label.startsWith('Bài V.') ? ['1','2a','2b','2c'][i] : i + 1) : i + 1);
        const id = q.anchor, ref = answers ? 'giai-' : 'de-', other = answers ? 'de-' : 'giai-';
        const list = q.options.length ? '<ol class="worksheet-choice-list" type="' + (type === 'tf' ? 'a' : 'A') + '">' +
          q.options.map(x => '<li>' + x + '</li>').join('') + '</ol>' : '';
        return '<section id="' + ref + id + '" data-question-type="' + esc(type) + '"' + (String(number) !== String(i + 1) ? ' data-label="' + number + '"' : '') + '><h4>Câu ' + number + '.</h4>' +
          (answers ? '<div><strong>Đáp án</strong> ' + (q.answerHtml || esc(q.answers[0])) + '</div>' + q.explanation +
            (mark?.guide ? '<p class="hk5-guide"><strong>Hướng dẫn chấm</strong> · ' + esc(mark.guide) + '</p>' : '') : q.prompt + list) +
          '<a class="no-print" href="#' + other + id + '">' + (answers ? 'Về câu hỏi' : 'Xem lời giải') + '</a></section>';
      }).join('') + '</div>').join('');
    const scans = doc.scans ? '<details class="no-print"><summary>' +
      (code === 'badinh' ? 'Xem đề gốc và bốn trang hướng dẫn chấm' : 'Xem bốn trang đề gốc') + '</summary>' +
      doc.scans.map((file,i) => '<img loading="lazy" style="display:block;max-width:100%;height:auto;margin:1rem auto" src="/assets/img/ngan-hang/' + esc(file) +
      '" alt="' + (code === 'badinh' && i ? 'Hướng dẫn chấm trang ' + i : 'Đề gốc trang ' + (i+1)) + '">').join('') + '</details>' : primary ? '<details class="no-print"><summary>Xem hai trang đề gốc</summary>' + [1,2].map(i =>
      '<img loading="lazy" width="1080" height="1440" style="max-width:100%;height:auto" src="/assets/img/ngan-hang/tay-ninh-lop-5-trang-' + i + '.jpg" alt="Đề gốc trang ' + i + '">').join('') + '</details>' : '';
    const body = '<nav class="crumbs"><a href="/vi/tai-lieu/">Thư viện</a> · <a href="/vi/ngan-hang-cau-hoi/">Ngân hàng câu hỏi</a></nav>' +
      (hk5[code] ? '<p><a href="/vi/on-hk1/toan-5/">← Xem cả 60 đề Toán lớp 5</a></p>' + files5.downloads(doc.href.slice(-3,-1)) : '') +
      '<h1>' + esc(doc.title) + ' + đáp án</h1><p class="lead">' + info + '</p>' + pageActions(lang,dir) + (pairedDownloads[code] || '') + schoolPaperQuiz(code, doc) +
      '<div class="prose paper-prose online-worksheet">' + scans + '<p><a href="#loi-giai">Đến đáp án và lời giải</a>' +
      (pairedDownloads[code] ? '' : ' · <a href="#tai-de">Tải đề về máy (PDF, Word)</a>') + '</p>' +
      renderParts(false) + '<h2 id="loi-giai">Đáp án và lời giải tham khảo</h2>' + renderParts(true) + '</div>' +
      (ddDownloads[code] ? '' : schoolPaperDownload(dir, code, doc, info)) + schoolPaperLinks();
    const head = schoolPaperHead(code, doc, info);
    put(lang,dir,null,shell({ lang,dir,altDir:libraryDir('en'),noHreflang:true,title:seoTitle(doc.title + ' + đáp án'),
      description:info,body,math:true,level:primary||hk5[code]?'primary':code==='badinh'?'middle':'high',
      documentCredit: head.authority, scripts: ['assets/paper-download.js'] }), doc.added || '2026-12-26');
  }
}

function libraryPage(lang, bank) {
  const T = UI[lang], L = libraryText[lang], d = libraryDir(lang), alt = libraryDir(other(lang));
  const body = '<nav class="crumbs" aria-label="' + esc(T.breadcrumb) + '"><a href="' + relDir(d, homeDir(lang)) + '">' + esc(T.home) + '</a></nav>\n' +
    (lang === 'vi' ? '<p><a class="btn" href="/vi/cuoi-hk2/tai-ve/">Tải đề cuối học kì II và hướng dẫn chấm · Word, PDF, ZIP</a> <a class="btn" href="/vi/giua-hk2/tai-ve/">Tải đề giữa học kì II và hướng dẫn chấm · Word, PDF, ZIP</a> <a class="btn" href="/vi/giua-hk1/tai-ve/">Tải đề giữa học kì I và hướng dẫn chấm · Word, PDF, ZIP</a> <a class="btn" href="/vi/on-hk1/tai-ve/">Tải đề cuối học kì I lớp 1–12 và hướng dẫn chấm · Word, PDF, ZIP</a></p>' + schoolPaperLinks() : '') + renderLibrary(lang, relDir(d, questionBankDir(lang)), questionBankText[lang].title,
      relDir(d, examTarget(lang, pastPaperTrack)), pastPaperTrack[lang], renderDropboxCollections(lang, d, 'library'), bank.papers);
  put(lang, d, alt, shell({
    lang, dir: d, altDir: alt, title: seoTitle(L.title), description: L.lead, body, wide: true, level: 'middle',
    scripts: [PDF_PREVIEW_SCRIPT, 'assets/library.js', 'assets/library-catalog.js'], styles: ['assets/library.css', 'assets/library-catalog.css', ...PDF_PREVIEW_STYLES],
    jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: L.nav, url: abs(d) }])]
  }), maxDay(['data/library.json', 'data/library-web-papers.json', 'data/library-online.json', 'data/library-print.json',
    'data/library-dropbox-titles.json', 'data/library-dropbox-classified.json', 'data/library-pdf.json', 'data/library-word.json']
    .map((file) => isoDay(gitDate(file)))));
}

// "Tải đề về máy": the footer that invites a download at the end of every online practice paper (18/12/2026, chủ dự án:
// "Tạo ra các bộ đề thi đăng web và đính chân trang kêu gọi tải về"). assets/paper-download.js turns the questions and
// solutions on the page into A4 pages (PDF or Word, test and answers or test only), each page with the Lemonmath QR footer.
const paperDownloadText = {
  vi: {
    h: 'Tải đề về máy, luyện trên giấy',
    p: 'Ngồi vào bàn, bấm giờ và làm hết đề trên giấy như một buổi thi thật là cách luyện tốt nhất trước mỗi kì thi. Bạn tải đề về, in ra hoặc gửi cho bạn bè cùng luyện nhé. Đáp án và lời giải nằm ở các trang cuối để bạn tự chấm sau khi làm xong, mỗi trang có mã QR dẫn về đây.',
    btn: '⬇ Tải đề về máy (PDF, Word)', more: 'Xem thêm đề trong Kho đề thi', free: 'Miễn phí, không cần đăng kí. File được tạo ngay trên máy của bạn.'
  },
  en: {
    h: 'Download the paper and practise on paper',
    p: 'Sitting down with a timer and working through the whole paper by hand, just like the real exam, is the best rehearsal there is. Download it, print it or send it to a friend to practise together. The answers and worked solutions are on the last pages so you can mark your own work afterwards, and every page has a QR code that leads back here.',
    btn: '⬇ Download the paper (PDF, Word)', more: 'More papers in the past papers bank', free: 'Free, no sign-up. The file is made right on your device.'
  }
};
function paperDownloadFooter(lang, d, sheet, title) {
  if (sheet.loai !== 'de-luyen') return '';
  const T = paperDownloadText[lang];
  const bank = pastPaperTrack ? relDir(d, examTarget(lang, pastPaperTrack)) : '';
  // Lemonmath's own review papers get a plain heading on the file (23/12/2026, chủ dự án: "Bỏ chữ lemonmath ở trên đầu trang
  // bên trái, không để Kiểm tra định kì… tiêu đề đầu trang nên là Đề ôn tập số 4 - Kiểm tra học kì 1"): the title in the
  // middle, then subject, grade and time, then name and class. No exam-board table, candidate number or test code.
  let own = '';
  if (sheet.nguon_chan_trang === 'Lemonmath') {
    const m = title.match(lang === 'vi' ? /^(.*?) · Toán (\d+)$/ : /^(.*?) · Mathematics (\d+)$/);
    const heading = m ? m[1] : title, grade = m ? m[2] : sheet.lop;
    const sub = lang === 'vi' ? `Môn Toán, lớp ${grade}${sheet.phut ? ` · Thời gian làm bài: ${sheet.phut} phút` : ''}`
      : `Mathematics, Grade ${grade}${sheet.phut ? ` · Time allowed: ${sheet.phut} minutes` : ''}`;
    const scale = lang === 'vi' && /Thang điểm: (.+)$/.exec(sheet.nguon || '');
    // written questions only (the grade 10 entrance papers): the downloaded key is a mark scheme table (paper-download.js)
    const marks = sheet.questions.length && sheet.questions.every((q) => q.type === 'tl') ? ' data-key-table' : '';
    own = ` data-heading="${esc(heading)}" data-sub="${esc(sub)}"${scale ? ` data-scale="${esc(scale[1])}"` : ''}${marks}`;
  }
  return `<section class="paper-dl no-print" id="tai-de" aria-labelledby="tai-de-h" data-title="${esc(title)}" data-file="${esc(sheet.slug)}"${sheet.phut ? ` data-minutes="${esc(sheet.phut)}"` : ''}${own}>
    <h2 id="tai-de-h">${esc(T.h)}</h2>
    <p>${esc(T.p)}</p>
    <p class="paper-dl-actions"><button type="button" class="btn" data-paper-open>${esc(T.btn)}</button>${bank ? ` <a class="btn btn-ghost" href="${bank}">${esc(T.more)}</a>` : ''}</p>
    <p class="paper-dl-free">${esc(T.free)}</p>
    <p class="paper-dl-note" role="status" hidden></p>
    <div class="paper-dl-out" hidden></div>
  </section>`;
}

/* "Làm bài" on the Thư viện worksheets and practice papers (29/12/2026, chủ dự án: "ở các phiếu, đề, chuyên đề như thế này nên
 * có nút làm bài cạnh chữ đề bài để người học bấm vào đó và thực hiện làm bài với giao diện tương tự như ở mục Kiểm tra mini
 * và có thể check xem kết quả luôn được"): a button beside the "Đề bài" heading opens a box just under it with the
 * multiple-choice, true/false and short-answer questions as one quiz, marked on the page like the lesson mini tests
 * (assets/site.js). The quiz is built by render.js from placeholders, then each placeholder takes the question's own HTML
 * from the worksheet (so the English page shows the English question); keys come from data/library-online.json.
 * Written questions are not marked: the box says how many there are. A sheet with written questions only gets no button. */
function worksheetQuiz(sheet, lang, questions) {
  const en = lang === 'en';
  const tag = (i, part) => 'LMQZ' + i + part + 'X';
  const strip = (h) => { const t = String(h || '').trim(); return /^<p>[\s\S]*<\/p>$/.test(t) && t.indexOf('<p>', 1) === -1 ? t.slice(3, -4) : t; };
  const fill = new Map();
  const live = questions.filter((q) => {
    const raw = sheet.questions[Number(q.anchor.replace('cau-', '')) - 1];
    if (!raw || raw.type !== q.type || !raw.answer) return false;
    if (q.type === 'sa') return !raw.options.length && /^-?\d+(?:[.,]\d+)?$/.test(String(raw.answer).trim()) && String(raw.answer).trim().length <= 8;
    return (q.type === 'mc' || q.type === 'tf') && raw.options.length === 4 && q.options.length === 4;
  });
  if (!live.length) return {};
  const md = (Number(sheet.lop) <= 5 ? ':::quiz test\n' : ':::quiz\n') + live.map((q, i) => {
    const raw = sheet.questions[Number(q.anchor.replace('cau-', '')) - 1];
    const levels = (raw.levels || []).filter((l) => ['NB', 'TH', 'VD', 'VDC'].includes(l));
    const lv = levels.length === (q.type === 'tf' ? 4 : 1) ? levels : [];
    fill.set(tag(i, 'Q'), strip(q.prompt));
    fill.set(tag(i, 'E'), q.explanation || '');
    q.options.forEach((o, j) => fill.set(tag(i, 'O' + j), strip(o)));
    const letters = q.type === 'tf' ? 'abcd' : 'ABCD';
    const options = q.options.map((o, j) => letters[j] + (q.type === 'tf' ? ') ' : '. ') + tag(i, 'O' + j));
    return ['::' + [q.type, ...lv].join(' '), tag(i, 'Q'), ...options, '::key ' + String(raw.answer).trim(), tag(i, 'E')].join('\n');
  }).join('\n\n') + '\n:::\n';
  const r = render(md, { marked, katex, lang, quizPrefix: 'lam-bai-', extraQuiz: true, warn: (m) => warn(sheet.ma + ' (làm bài): ' + m) });
  const html = r.html.replace(/<p>(LMQZ\d+EX)<\/p>/g, (all, t) => fill.get(t) ?? all).replace(/LMQZ\d+[A-Z]\d?X/g, (t) => fill.get(t) ?? t);
  const written = questions.length - live.length;
  const T = en
    ? { btn: '✍ Take the test', sum: '✍ Take the test · ' + live.length + ' question' + (live.length > 1 ? 's' : '') + ', marked right here',
      note: written + ' written question' + (written > 1 ? 's are' : ' is') + ' not marked here. Work ' + (written > 1 ? 'them' : 'it') + ' out on paper, then compare with the <a href="#loi-giai">worked solutions</a>.' }
    : { btn: '✍ Làm bài ngay', sum: '✍ Làm bài ngay · ' + live.length + ' câu, chấm điểm ngay trên trang',
      note: (sheet.loai === 'de-luyen' ? 'Đề' : 'Phiếu') + ' còn ' + written + ' câu tự luận. ' + (Number(sheet.lop) <= 5 ? 'Em' : 'Bạn') + ' làm ra giấy, rồi so với <a href="#loi-giai">lời giải</a> ở cuối trang nhé.' };
  return {
    button: '<a class="btn btn-ghost paper-live-open no-print" href="#lam-bai">' + T.btn + '</a>',
    box: '<details class="box mini-test paper-live no-print" id="lam-bai"><summary>' + T.sum + '</summary>' + html +
      (written ? '<p class="paper-live-note">' + T.note + '</p>' : '') + '</details>'
  };
}

function onlineWorksheetPage(lang, sheet, bank) {
  const d = onlineWorksheetDir(lang, sheet), alt = onlineWorksheetDir(other(lang), sheet);
  const library = relDir(d, libraryDir(lang));
  const title = lang === 'en' ? bank.papers[sheet.ma] : sheet.tieu_de;
  const count = (sheet.questions || []).length;
  const lead = lang === 'vi'
    ? `Phiếu luyện Toán lớp ${sheet.lop}${count ? ' gồm ' + count + ' câu' : ''} có đáp án và lời giải từng bước.`
    : `Grade ${sheet.lop} maths worksheet${count ? ' with ' + count + ' questions,' : ''} answers and step-by-step solutions in English.`;
  // the meta description names the sheet and its source, so search results tell the sheets apart (13/12/2026)
  const description = title + ': ' + lead.charAt(0).toLowerCase() + lead.slice(1) +
    (lang === 'vi' && sheet.nguon_chan_trang && sheet.nguon_chan_trang !== title ? ' Nguồn: ' + sheet.nguon_chan_trang + '.' : '');
  const downloads = [
    [sheet.pdf_in, libraryText[lang].pdf],
    [sheet.tep_word, lang === 'vi' ? 'Tải bản Word' : 'Download Word file'],
  ].filter(([file]) => file).map(([file, label]) =>
    `<a class="btn btn-ghost" href="${esc(worksheetDownload(file))}" download>${esc(label)}</a>`);
  const body = `<nav class="crumbs" aria-label="${esc(UI[lang].breadcrumb)}"><a href="${library}">${esc(libraryText[lang].nav)}</a></nav>
    <header class="gradehead"><div><h1 class="paper-title" lang="${lang}">${esc(title)}</h1><p class="lead">${esc(lead)}</p></div></header>
    ${pageActions(lang, d)}${downloads.length ? `<p class="library-actions">${downloads.join(' ')}</p>` : ''}${renderOnlineWorksheet(sheet, lang, bank, (questions) => worksheetQuiz(sheet, lang, questions))}${paperDownloadFooter(lang, d, sheet, title)}`;
  put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: seoTitle(title), description, body, math: true, level: 'high',
    documentCredit: onlineWorksheetCredit(sheet), documentSlug: sheet.duong_dan_ngan, scripts: sheet.loai === 'de-luyen' ? ['assets/paper-download.js'] : [] }),
    isoDay(gitDate('data/library-online.json')));
}

function dropboxRoots(lang) {
  return { library: libraryDir(lang), exam: examTarget(lang, pastPaperTrack) };
}

function dropboxLibraryPages(lang) {
  const local = dropboxRoots(lang), alternate = dropboxRoots(other(lang));
  const archiveModified = maxDay(['data/library-dropbox.json', 'data/library-dropbox-titles.json',
    'data/library-dropbox-classified.json', 'data/library-dropbox-placements.json'].map((file) => isoDay(gitDate(file))));
  for (const page of dropboxPages(lang, local)) {
    const d = page.dir;
    const root = local[page.section];
    const alt = alternate[page.section] + d.slice(root.length);
    const rootTitle = page.section === 'exam' ? pastPaperTrack[lang] : libraryText[lang].nav;
    const title = page.name;
    const pageNumber = page.page > 1 ? (lang === 'vi' ? ' · Trang ' : ' · Page ') + page.page : '';
    const description = dropboxPageDescription(lang, page) + pageNumber;
    const parent = page.parentDir ? '<a href="/' + page.parentDir + '/">' + esc(page.parentName) + '</a>' : '';
    const body = '<nav class="crumbs" aria-label="' + esc(UI[lang].breadcrumb) + '"><a href="/' + root + '/">' + esc(rootTitle) + '</a>' + parent + '</nav>' +
      '<header class="gradehead"><div><h1>' + esc(title + pageNumber) + '</h1></div></header>' + renderDropboxPage(lang, page);
    const previewAssets = hasDropboxPreviews(page)
      ? { styles: PDF_PREVIEW_STYLES, scripts: [PDF_PREVIEW_SCRIPT] }
      : {};
    put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: seoTitle(title + pageNumber), description, body, ...previewAssets }),
      archiveModified);
  }
}

// "Làm như thi trên máy tính" (Góc ôn thi, 22/12/2026): only the Vietnamese graduation mock, the exam that moves to computers in 2027
const computerMode = (lang, page) => lang === 'vi' && page.online && page.id === 'tot-nghiep-thpt';
function writeExamBank(lang, questionBank) {
  const dir = examBankDir(lang), alternate = examBankDir(other(lang));
  const bankFiles = ['data/question-bank-exams.json', 'data/question-bank-vietnam.json', 'tools/exam-question-bank.js',
    'tools/vietnam-math-bank.js', 'tools/vietnam-math-models.js'];
  const bankLastmod = maxDay(bankFiles.map((file) => isoDay(gitDate(file))));
  const mockScript = 'assets/vietnam-mock-exam.js', mockStyle = 'assets/vietnam-mock-exam.css';
  const generatorScript = 'assets/vietnam-mock-generator.js';
  const historyScript = 'assets/vietnam-mock-history.js';
  const roadmapScript = 'assets/vietnam-mock-roadmap.js';
  const weeklyScript = 'assets/vietnam-mock-weekly.js';
  const mockFiles = ['data/exam-mock-vietnam.json', 'data/exam-mock-topics.json', 'tools/vietnam-mock-exams.js',
    'tools/school-exam-mocks.js', 'tools/question-gen-true-false.js',
    mockScript, generatorScript, mockStyle, historyScript, roadmapScript, weeklyScript];
  const mockLastmod = maxDay([bankLastmod, ...mockFiles.map((file) => isoDay(gitDate(file)))]);
  const journeyUrl = API_URL ? '/' + journeyDir(lang) + '/#jr-save' : '';
  const schoolMocks = lang === 'vi' ? schoolGeneratedPools(questionBank) : [];
  for (const page of examBankPages(lang, '/' + dir + '/', '/' + examsDir(lang) + '/', journeyUrl, schoolMocks)) {
    const d = px.join(dir, page.suffix), alt = px.join(alternate, page.viOnly ? 'de-thi-thu' : page.suffix);
    put(lang, d, page.viOnly ? null : alt, shell({
      lang, dir: d, altDir: alt, noHreflang: !!page.viOnly, title: seoTitle(page.seo || page.title), description: page.description,
      body: page.body, level: 'exam', math: true, wide: true,
      scripts: page.online ? ['assets/katex/katex.min.js', 'assets/vendor/dompurify/purify.min.js', roadmapScript, historyScript, generatorScript, mockScript]
        .concat(computerMode(lang, page) ? ['assets/mock-computer-mode.js'] : []) :
        page.history ? [roadmapScript, weeklyScript, historyScript] : [],
      styles: page.online || page.history ? [mockStyle].concat(computerMode(lang, page) ? ['assets/mock-computer-mode.css'] : []) : []
    }), page.suffix.includes('de-thi-thu') ? mockLastmod : bankLastmod);
  }
  const topicDir = path.join(OUT, dir, 'luyen-theo-dang');
  fs.mkdirSync(topicDir, { recursive: true });
  for (const [topic, questions] of Object.entries(examTopicPools(lang, '/' + dir + '/'))) {
    fs.writeFileSync(path.join(topicDir, topic + '.json'), JSON.stringify(questions));
  }
  const generatedDir = path.join(OUT, dir, 'tao-de');
  fs.mkdirSync(generatedDir, { recursive: true });
  for (const [exam, pool] of Object.entries(examGeneratedPools(lang, '/' + dir + '/'))) {
    fs.writeFileSync(path.join(generatedDir, exam + '.json'), JSON.stringify(pool));
  }
  for (const { pool } of schoolMocks) {
    fs.writeFileSync(path.join(generatedDir, pool.exam + '.json'), JSON.stringify(pool));
  }
}

function questionBankPage(lang, bank) {
  const T = UI[lang], Q = questionBankText[lang], d = questionBankDir(lang), alt = questionBankDir(other(lang));
  const library = relDir(d, libraryDir(lang));
  const body = '<nav class="crumbs" aria-label="' + esc(T.breadcrumb) + '"><a href="' + relDir(d, homeDir(lang)) + '">' + esc(T.home) + '</a><span aria-hidden="true">›</span><a href="' + library + '">' + esc(libraryText[lang].nav) + '</a></nav>\n' +
    '<p class="hero-actions"><a class="btn btn-ghost" href="' + relDir(d, examBankDir(lang)) + '">' + esc(examBankTitle(lang)) + '</a></p>' +
    (lang === 'vi' ? '<p><a class="btn" href="/vi/ngan-hang-cau-hoi/cuoi-hk2/">Câu hỏi cuối học kì II · Lọc và in phiếu</a></p>' : '') +
    renderQuestionBank(lang, bank, relFile(d, lang === 'en' ? 'assets/question-bank-data-en.json' : 'assets/question-bank-data.json'), library,
      API_URL && API_URL + '/v1/worksheet-image');
  put(lang, d, alt, shell({
    lang, dir: d, altDir: alt, title: seoTitle(Q.title), description: Q.lead(bank.counts.papers, bank.counts.lessons), body, wide: true, level: 'middle', math: true,
    scripts: ['assets/katex/katex.min.js', 'assets/question-bank.js'], styles: ['assets/question-bank.css'],
    jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: libraryText[lang].nav, url: abs(libraryDir(lang)) }, { name: Q.title, url: abs(d) }])]
  }), isoDay(gitDate('tools/question-bank-sources.json')));
}

// assets/home-me.js goes into the home page itself (see homePage); "</" cannot end the script early
const HOME_ME_JS = fs.readFileSync(path.join(__dirname, '..', 'assets', 'home-me.js'), 'utf8').replace(/<\//g, '<\\/');
/* "Mới bổ sung" (20/12/2026, owner: "danh sách các tài liệu mới được bổ sung ở một góc nhỏ hơn, hiển thị được nhiều nhất các
 * tài liệu, bài viết mới bổ sung mà không làm rối trang đầu"): one small box under the grades, newest first, one line each
 * (date + title), about six lines high; the rest scrolls inside the box. Sources: the library (ngay_dang), articles for
 * parents (date), handbooks (the day their file came in), the Hanoi papers and news (18/12), the TP.HCM papers (19/12),
 * the Hai Phong papers (24/12). */
function newBox(lang, d, latestCount, totalCount) {
  let bankNotice = '';
  const vi = lang === 'vi', items = [];
  const add = (date, title, href, titleLang) => { if (/^\d{4}-\d{2}-\d{2}$/.test(date || '') && title && href) items.push({ date, title, href, titleLang }); };
  const hn = require('./hn18/render');
  if (vi && hn.available) add('2026-12-18', 'Đề và lời giải Toán Hà Nội 18/12/2026 · Lớp 5, 9, 12', '/vi/on-hk1/ha-noi-2026/');
  add('2026-12-18', vi ? '20 góc nhìn về đề Toán Hà Nội ngày 18/12' : 'Hanoi maths exams, 18 December: 20 articles', '/' + pressDir(lang) + '/');
  if (vi) add('2026-12-19', '10 đề ôn kiểm tra chung TP.HCM 22/12 · Lớp 5, 9, 12 + đáp án', '/' + require('./hcm22/page').ROOT + '/');
  if (vi) add('2026-12-24', '10 đề ôn Toán Hải Phòng, kiểm tra ngày 29/12 · Lớp 5, 9, 12 + đáp án', '/' + require('./hp29/page').ROOT + '/');
  // These collections have their own pages outside the library. Use the publication day in Vietnam.
  const updated = (...paths) => paths.map(file => {
    const stamp = gitDate(file);
    return stamp ? new Date(Date.parse(stamp) + 7 * 3600000).toISOString().slice(0, 10) : '2026-12-26';
  }).sort().pop();
  // Vietnamese papers show on the English home page too, marked as Vietnamese, like the library's documents (28/12/2026).
  const viOnly = vi ? '' : 'vi';
  for (const doc of recentSchoolDocs()) add(doc.date, doc.title + ' + đáp án', doc.href, viOnly);
  const hki = hkiPaperCount();
  add(updated('tools/hki-downloads.js'), 'Đề cuối học kì II môn Toán · Word, PDF và hướng dẫn chấm', '/vi/cuoi-hk2/tai-ve/', viOnly);
  add(updated('tools/hki-downloads.js'), 'Đề giữa học kì II môn Toán · Word, PDF và hướng dẫn chấm', '/vi/giua-hk2/tai-ve/', viOnly);
  add(updated('tools/hki-downloads.js'), 'Đề giữa học kì I môn Toán · Word, PDF và hướng dẫn chấm', '/vi/giua-hk1/tai-ve/', viOnly);
  if (hki) add(updated('tools/hki-downloads.js'), hki + ' đề cuối học kì I Toán lớp 1–12 · Word, PDF + đáp án', '/vi/on-hk1/tai-ve/', viOnly);
  if (!vi && latestCount) {
    bankNotice = '<div class="hn-counts"><span><a class="hn-bank" href="/' + questionBankDir('en') + '/?moi=1" title="See the questions added most recently"><strong>' +
      latestCount.toLocaleString('en-GB') + '&nbsp;new questions</strong></a>.</span><span>The question bank now has <strong>' + totalCount.toLocaleString('en-GB') + '&nbsp;questions</strong>.</span>' +
      (TOOLS && TOOLS.live.find((t) => t.id === 'worksheet-generator') ? '<span><a class="hn-bank hn-pick" href="/' + toolDir('en', TOOLS.live.find((t) => t.id === 'worksheet-generator')) + '/?chon=tung-cau" title="Make a worksheet by picking each question from the bank">Make a worksheet</a></span>' : '') + '</div>';
  }
  if (vi) {
    const root = '/vi/on-thi/2027/';
    const { docs } = require('../data/on-thi-2027.json');
    const exams = Object.keys(require('../data/de-vao-10-2027.json'));
    const practice = Object.keys(docs).filter(k => /-de-luyen-\d+$/.test(k));
    const provinces = practice.filter(k => k.endsWith('-01')).length;
    const count = latestCount.toLocaleString('vi-VN');
    const day = updated('data/on-thi-2027.json', 'data/hinh-2027.json');
    add(updated('data/de-vao-10-2027.json'), exams.length + ' đề Toán vào lớp 10 năm 2025 và 2026 · Bản cập nhật', root + 'de-cu/');
    const total = totalCount.toLocaleString('vi-VN');
    const recent = latestCount ? '<span><a class="hn-bank" href="/vi/ngan-hang-cau-hoi/?moi=1" title="Xem các câu vừa bổ sung">Mới có thêm <strong>' + count + '&nbsp;câu</strong></a>.</span>' : '';
    // "Chọn từng câu" (01/01/2027, owner: the button also after "Ngân hàng hiện có … câu"): the worksheet tool, picking by hand
    const ws = TOOLS && TOOLS.live.find((t) => t.id === 'worksheet-generator');
    bankNotice = '<div class="hn-counts">' + recent +
      '<span>Ngân hàng hiện có <strong>' + total + '&nbsp;câu</strong>.</span>' +
      (ws ? '<span><a class="hn-bank hn-pick" href="/' + toolDir('vi', ws) + '/?chon=tung-cau" title="Tạo phiếu bằng cách tự chọn từng câu trong ngân hàng">Tạo phiếu</a></span>' : '') + '</div>';
    add(day, practice.length + ' đề luyện vào lớp 10 theo ' + provinces + ' tỉnh, thành · 2027 + đáp án', root + '#so');
    add(day, 'Ôn thi vào lớp 10 theo mốc 7–10 điểm · 2027 + đáp án', root + '#vao10');
    add(day, 'Ôn thi tốt nghiệp THPT theo mốc 7–10 điểm · 2027 + đáp án', root + '#thpt');
    require('./on-thi-2027').topics.forEach((t) => add(updated('data/nbv12-cd' + t.file + '.md'), t.count + ' câu về ' + t.name[0].toLowerCase() + t.name.slice(1) + ' · Toán 12 + đáp án', root + t.key + '/'));
  }
  // Series and pages that live outside the library (01/01/2027, chủ dự án: "mục này không thấy update được các bài mới
  // nhất ở mọi nội dung của web"). Pages added from now on come in by themselves through freshPages() at the end of the build.
  if (vi) {
    const addedDay = (file) => isoDay(gitAdded(file));
    add(addedDay('tools/doc-de-2025.json'), '10 bài đọc đề Toán tuyển sinh 2025 của 7 nước', '/vi/news/doc-de-toan-2025/');
    add(addedDay('tools/vn-2025.json'), 'So sánh đề Toán tốt nghiệp THPT 2025 với 7 nước · 10 bài', '/vi/news/viet-nam-va-7-nuoc-2025/');
    add(addedDay('tools/phan-i-2025.json'), '12 câu trắc nghiệm Toán 2025 qua đề thi 7 nước', '/vi/news/trac-nghiem-toan-2025/');
    add(addedDay('tools/toan-de-2025.json'), 'So sánh toàn đề Toán 2025 với từng nước · 7 bài', '/vi/news/so-sanh-toan-de-2025/');
    add(addedDay('assets/toan-tuyen-sinh-2025-tiep-theo/05-an-do-jee-1-hoc-sinh.pdf'), 'Đề Toán tuyển sinh đại học 2025 của 7 nước · 10 bản dịch + đáp án', '/vi/on-thi/kho-de-thi/toan-tuyen-sinh-2025/');
    add(addedDay('tools/goi-luyen/hinh_vao10.py'), 'Chuyên đề hình học ôn thi vào lớp 10 · 123 bài + đáp án', '/vi/on-thi/hinh-vao-10/');
    add(addedDay('content/vi/discover/trial-sale.md'), 'Khám phá Toán học · 6 bài mới cho lớp 6–8', '/vi/kham-pha/');
    add(addedDay('tools/scenery-puzzles.js'), 'Câu đố video · 10 bài mới có gợi ý và lời giải', '/vi/do-video/');
  }
  PARENT_ARTICLES[lang].forEach((a) => add(a.meta.date || a.modified, (vi ? 'Bố mẹ đọc: ' : 'For parents: ') + a.meta.title, '/' + articleDir(lang, a) + '/'));
  HANDBOOKS[lang].forEach((h) => add(isoDay(gitAdded(h.rel)) || h.modified, (vi ? 'Cẩm nang: ' : 'Handbook: ') + h.meta.title, '/' + handbookDir(lang, h) + '/'));
  latestDocuments(lang, 40).forEach((x) => add(x.date, x.title, x.href, lang === x.titleLang ? '' : x.titleLang));
  if (!items.length) return '';
  NEW_ITEMS[lang] = items;
  return '<section class="home-new" aria-labelledby="new-h"><div class="hn-head"><h2 id="new-h">' + (vi ? 'Mới bổ sung' : 'Recently added') + '</h2>' + bankNotice + '</div>' + newList(lang, items) +
    '<p class="hn-all"><a href="' + relDir(d, libraryDir(lang)) + '">' + (vi ? 'Xem tất cả tài liệu' : 'See all resources') + ' →</a></p></section>\n';
}
const NEW_ITEMS = {};
function newList(lang, items) {
  const vi = lang === 'vi';
  const seen = new Set();
  const list = items.map((x, i) => ({ x, i })).sort((a, b) => b.x.date.localeCompare(a.x.date) || a.i - b.i).map(({ x }) => x)
    .filter((x) => !seen.has(x.href) && seen.add(x.href)).slice(0, 40);
  const itemTitle = title => title.endsWith(' + đáp án')
    ? '<span class="hn-title">' + esc(title.slice(0, -' + đáp án'.length)) + '</span> <span class="hn-answer">+ đáp án</span>'
    : esc(title);
  const day = (iso) => iso.slice(8, 10) + '/' + iso.slice(5, 7);
  return '<ul class="hn-list" tabindex="0" aria-label="' + (vi ? 'Mới bổ sung' : 'Recently added') + '">' +
    list.map((x) => '<li><time datetime="' + x.date + '">' + day(x.date) + '</time> <a href="' + esc(x.href) + '" title="' + esc(x.title) + '"' + (x.titleLang ? ' lang="' + x.titleLang + '"' : '') + '>' + itemTitle(x.title) + '</a></li>').join('') +
    '</ul>';
}

/* Every new page of the site in "Mới bổ sung" by itself (01/01/2027, chủ dự án: "mục này không thấy update được các bài mới
 * nhất ở mọi nội dung của web"). The site keeps a list of its pages with the day each one first went live
 * (/ngay-dang-trang.json). Each build reads the live list, gives today's date (Vietnam) to the pages that are not on it,
 * writes the new list, and puts the pages of the last 60 days into the home page's box. Many new pages under one parent on
 * the same day show as one line: the parent page with the count. No live list (first run, offline build): nothing is new. */
const FIRST_SEEN = 'ngay-dang-trang.json';
async function freshPages() {
  const today = new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10);
  let old = null;
  if (process.env.LM_FIRST_SEEN !== '0') {
    try {
      const r = await fetch(site.url + '/' + FIRST_SEEN, { signal: AbortSignal.timeout(20000) });
      if (r.ok) { const j = await r.json(); if (j && j.pages && typeof j.pages === 'object') old = j.pages; }
    } catch (e) { /* offline build: nothing counts as new */ }
  }
  const pages = {};
  for (const u of urls) {
    const dir = u.dir || '';
    if (dir in pages) continue;
    pages[dir] = old ? (Object.prototype.hasOwnProperty.call(old, dir) ? old[dir] : today) : '2000-01-01';   // first run: every page counts as old
  }
  // pages that left the site keep no date; pages on the old list that this point of the build does not see keep theirs
  if (old) for (const [dir, day] of Object.entries(old)) if (!(dir in pages)) pages[dir] = day;
  fs.writeFileSync(path.join(OUT, FIRST_SEEN), JSON.stringify({ updated: today, pages }));
  const since = new Date(Date.parse(today) - 60 * 86400000).toISOString().slice(0, 10);
  const title = (dir) => ((PAGE_INFO[dir] || {}).title || '').replace(/\s*\|\s*(LemonMath|Lemonmath)\s*$/i, '').trim();
  let added = 0;
  for (const lang of LANGS) {
    const base = NEW_ITEMS[lang];
    if (!base) continue;
    const home = homeDir(lang);
    const fresh = urls.filter((u) => u.lang === lang && pages[u.dir || ''] && pages[u.dir || ''] >= since && (u.dir || '') !== home && title(u.dir));
    const groups = new Map();
    for (const u of fresh) {
      const parent = px.dirname(u.dir) === '.' ? '' : px.dirname(u.dir), key = pages[u.dir] + ' ' + parent;
      if (!groups.has(key)) groups.set(key, { date: pages[u.dir], parent, dirs: [] });
      groups.get(key).dirs.push(u.dir);
    }
    const vi = lang === 'vi', extra = [];
    for (const g of groups.values()) {
      if (g.dirs.length > 3 && g.parent && title(g.parent) && g.parent !== home) {
        extra.push({ date: g.date, title: title(g.parent) + (vi ? ' · ' + g.dirs.length + ' trang mới' : ' · ' + g.dirs.length + ' new pages'), href: '/' + g.parent + '/' });
      } else g.dirs.forEach((dir) => extra.push({ date: g.date, title: title(dir), href: '/' + dir + '/' }));
    }
    const known = new Set(base.map((x) => x.href));
    const more = extra.filter((x) => !known.has(x.href));
    added += more.length;
    const file = path.join(OUT, home ? home + '/index.html' : 'index.html');
    if (!more.length || !fs.existsSync(file)) continue;
    const html = fs.readFileSync(file, 'utf8');
    const next = html.replace(/<ul class="hn-list"[\s\S]*?<\/ul>/, () => newList(lang, base.concat(more)));
    fs.writeFileSync(file, next);
  }
  console.log('Mới bổ sung: ' + (old ? added + ' trang mới trong 60 ngày' : 'chưa có danh sách ngày đăng trên trang thật, lần này không thêm trang nào') + '.');
}
function homeMathOlympiad(lang) {
  const dir = require('./hsgqg-2026-hub').paper.dir;
  const vi = lang === 'vi';
  const label = vi ? 'THPT · Cả hai ngày thi' : 'Both days · In Vietnamese';
  const title = vi ? 'Đề Toán HSG quốc gia' : 'Vietnam Mathematical Olympiad';
  const info = vi ? 'Lời giải và hướng dẫn chấm · 10 bài bình luận · 10 đề luyện' : 'Solutions and marking guides · 10 articles · 10 practice papers';
  return '<a class="home-olympiad" href="/' + dir + '/" hreflang="vi">' +
    '<svg class="ho-cup" aria-hidden="true" viewBox="0 0 84 80" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M24 19H10q1 23 24 23m25-23h15q-1 23-24 23" stroke="#FFD74D" stroke-width="4.5"/>' +
      '<path d="M38 43h8v14l8 6H30l8-6z" fill="#F6AA22"/>' +
      '<path d="M22 12h40c0 20-5 38-20 38S22 32 22 12" fill="#FFD74D"/>' +
      '<path d="M27 19q.6 11 4 16" stroke="#FFF6BC" stroke-width="3"/>' +
      '<path d="M42 20l3.1 6.3 7 1-5.1 4.9 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5.1-4.9 7-1z" fill="#9A510C"/>' +
      '<path d="M21 12h42" stroke="#FFF3A5" stroke-width="5"/>' +
      '<rect x="25" y="62" width="34" height="9" rx="3" fill="#FFF9DD"/>' +
      '<path d="M10 2v9M5.5 6.5h9M67 54v10M62 59h10M11 46v5M8.5 48.5h5" stroke="#86DDBD" stroke-width="2.5"/>' +
    '</svg><span class="ho-copy"><span class="ho-kicker">' + esc(label) + '</span>' +
      '<strong>' + esc(title) + ' <span>2026–2027</span></strong><span class="ho-info">' + esc(info) + '</span></span>' +
    '<span class="ho-cta"><span>' + (vi ? 'Xem ngay' : 'View') + '</span>' +
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.6" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></span></a>';
}

function homePage(lang, latestCount, totalCount) {
  const T = UI[lang], d = homeDir(lang), alt = homeDir(other(lang));
  const g10 = grades.find((g) => g.n === 10);
  const levelBlock = (lvl) => {
    const gs = grades.filter((g) => g.level === lvl);
    return '<section class="home-level lvl-' + lvl + '" id="cap-' + lvl + '" aria-labelledby="lv-' + lvl + '">' +
      '<h3 id="lv-' + lvl + '"><a href="' + relDir(d, levelDir(lang, lvl)) + '">' + esc(T.levels[lvl][0]) + ' <span aria-hidden="true">›</span></a></h3>' +
      '<div class="home-numbers">' + gs.map((g) => gradeTile(lang, d, g, true)).join('') + '</div></section>';
  };
  const shortcut = (dir, label, symbol) => '<a href="' + relDir(d, dir) + '">' + icon(symbol, 24) + '<span>' + esc(label) + '</span></a>';
  const toolShortcut = (id, symbol, label) => {
    const t = TOOLS && TOOLS.live.find((tool) => tool.id === id);
    return t ? shortcut(toolDir(lang, t), label || (t.nameShort || t.name)[lang], symbol) : '';
  };
  const quickLinks = '<nav class="home-quick" id="quick-links" tabindex="-1" aria-label="' + esc(T.quickLinks) + '">' +
    shortcut(examTarget(lang, pastPaperTrack), pastPaperTrack[lang], 'search') +
    // the same names as the menu (17/12/2026, UX2 ĐH1): "Luyện theo chủ đề" opened Luyện toán and "Tài liệu có sẵn" opened Thư viện
    toolShortcut('math-practice', 'target') + toolShortcut('worksheet-generator', 'ruler') +
    (lang === 'vi' ? shortcut('sai-lam-o-dau', 'Sai lầm ở đâu?', 'search') : '') +
    shortcut(libraryDir(lang), libraryText[lang].nav, 'shapes') + '</nav>';
  // The past papers bank already has a direct shortcut above the exam tracks.
  const featured = new Set(['vao-10', 'thpt', 'danh-gia-nang-luc']);
  const examCards = (list) => '<div class="cards">' + list.map((e) => examCard(lang, d, e)).join('\n') + '</div>';
  const more = exams.filter((e) => e !== pastPaperTrack && !featured.has(e.id));
  const examSection = '<section id="exams" class="grades home-exams" aria-labelledby="exams-h">' +
    '<div class="home-heading"><h2 id="exams-h">' + esc(T.examsHome) + '</h2><a href="' + relDir(d, examsDir(lang)) + '">' + esc(T.examsAll) + ' →</a></div>' +
    (lang === 'vi' ? '<p><a class="btn" href="/vi/on-thi/2027/">Ôn thi 2027 · Vào lớp 10 và tốt nghiệp THPT</a></p>' : '') +
    examCards(exams.filter((e) => featured.has(e.id))) +
    (more.length ? '<details class="home-more"><summary>' + esc(T.moreExams(more.length)) + '</summary>' + examCards(more) + '</details>' : '') +
    '</section>\n';

  const aiRole = '<section class="features ai-role" aria-labelledby="ai-h"><h2 id="ai-h">' + esc(T.aiH) + '</h2><p class="lead">' + esc(T.aiLead) + '</p><ul class="feat-grid">' +
    T.aiCards.map((c) => '<li class="feat"><span class="feat-ico" aria-hidden="true">' + c[0] + '</span><h3>' + esc(c[1]) + '</h3><p>' + esc(c[2]) + '</p></li>').join('') + '</ul>' +
    // the mistakes notebook is one tap away in the card at the top of the page (Gọn nút, 18/12/2026)
    '<p class="loop-teach">' + spotLink(lang, d, 'Tìm bước sai · Lớp 1–12', 'Spot the error · Grades 1–12') + '</p>' +
    '<p class="loop-teach">' + esc(T.aiMore) + ' <a href="' + relDir(d, aiDir(lang)) + '">' + esc(T.aiMoreLink) + ' →</a></p></section>\n';
  // What the site offers, counted at build time (14/12/2026, owner asked the home page to show Lemonmath's strengths).
  // Each item links to where it is; an item with nothing to count is left out.
  const num = (n) => Number(n || 0).toLocaleString(lang === 'vi' ? 'vi-VN' : 'en-GB');
  const practice = TOOLS && TOOLS.live.find((t) => t.id === 'math-practice');
  const packs = tracks.reduce((a, g) => a + g.chapters.filter((c) => c.pack && c.pack[lang]).length, 0);
  const qTotal = totalCount;
  const counts = { lessons: num(lessons.length), questions: num(qTotal), papers: num(pastPaperCount), packs: num(packs), tools: num(TOOLS ? TOOLS.live.length : 0) };
  const targets = [[homeDir(lang), '#grades', lessons.length], [questionBankDir(lang), '', qTotal], [pastPaperTrack ? examTarget(lang, pastPaperTrack) : null, '', pastPaperCount],
    [teachersDir(lang), lang === 'vi' ? '#goi-in' : '#print-packs', packs], [TOOLS ? toolsDir(lang) : null, '', TOOLS && TOOLS.live.length], [offlineDir(lang), '', 1]];
  const strengths = '<section class="home-strengths" aria-labelledby="st-h"><h2 id="st-h">' + esc(T.strengthsH) + '</h2><ul>' +
    T.strengths(counts).map(([big, small], i) => {
      const [to, hash, n] = targets[i];
      if (!n) return '';
      const inner = '<b>' + esc(big) + '</b><small>' + esc(small) + '</small>';
      return '<li>' + (to ? '<a href="' + relDir(d, to) + hash + '">' + inner + '</a>' : '<span>' + inner + '</span>') + '</li>';
    }).join('') + '</ul></section>\n';
  const audienceLink = (dir, [title, task]) => '<a href="' + relDir(d, dir) + '"><strong>' + esc(title) +
    '</strong><span class="sr"> ' + esc(task) + '</span><b aria-hidden="true">→</b></a>';
  // Đợt 1 (16/12/2026): one question first, "Bạn là…", then "Em học lớp mấy?"; the answer stays on the device and next time the
  // card offers "Học tiếp" (assets/home-me.js). Without JavaScript the three plain links stay.
  const M = T.me;
  const meGrades = grades.map((g) => '<a class="hm-g' + (isFull(g) ? '' : ' soon') + '" data-g="g' + g.n + '" data-name="' + esc(gName(lang, g)) + '" href="' + relDir(d, gradeDir(lang, g)) + '">' + g.n + '<span class="sr"> ' + esc(gName(lang, g)) + '</span></a>').join('');
  const meTeach = [[teachersDir(lang), teachParts(lang)[0].name, ''], [teachersDir(lang), T.teachParts.test[0], '#tq-app'], API_URL ? [classroomDir(lang), T.teachParts.classes[0], ''] : null,
    [spot.dir(lang), lang === 'vi' ? 'Tìm bước sai' : 'Spot the error', ''],
    [questionBankDir(lang), questionBankText[lang].title, ''], [teachersDir(lang), T.review.packIndexH, lang === 'vi' ? '#goi-in' : '#print-packs']].filter(Boolean);
  const meCard = '<div id="home-me" class="home-me" hidden data-journey="' + relDir(d, journeyDir(lang)) + '" data-today="' + esc(M.today) + '" data-go="' + esc(M.go) + '" data-go-start="' + esc(M.goStartG) + '" data-go-start-sub="' + esc(M.goStartSub) + '" data-go-lesson="' + esc(M.goLesson) + '" data-hello="' + esc(M.hello) + '" data-hello-name="' + esc(M.helloName) + '" data-soon="' + esc(M.soon) + '">' +
    '<div data-step="role"><p class="hm-q">' + esc(M.hi) + '</p><div class="hm-roles">' + M.roles.map(([k, ic, name]) => '<button type="button" class="hm-role" data-role="' + k + '"><span aria-hidden="true">' + ic + '</span> ' + esc(name) + '</button>').join('') + '</div></div>' +
    '<div data-step="grade" hidden><p class="hm-q" data-q-student="' + esc(M.qStudent) + '" data-q-parent="' + esc(M.qParent) + '">' + esc(M.qStudent) + '</p><div class="hm-grades">' + meGrades + '</div>' +
    '<p class="hm-small"><button type="button" class="hm-link" data-act="role">← ' + esc(M.changeRole) + '</button></p></div>' +
    // the returning learner's card (18/12/2026): who and which grade in one plain sentence, one big button that says where it goes,
    // two links that say what they open, and the changes in small print (before: "Bạn 1 ⇄ Lớp 12", two buttons to the same page)
    '<div data-step="student" hidden><p class="hm-hello"><span class="hm-av" aria-hidden="true"></span> <span class="hm-hello-t">' + esc(M.hello) + '</span></p>' +
    '<p class="hm-in">' + esc(M.inGrade) + '<b class="hm-gname"></b>.</p>' +
    '<p class="hm-acts"><a class="btn hm-go hm-big" href="#grades"><span class="hm-go-t">' + esc(M.go) + '</span> <small class="hm-go-s"></small></a></p>' +
    '<ul class="hm-more"><li><a class="hm-today" href="#grades"><span aria-hidden="true">📅</span> ' + esc(M.todayLink) + ' →</a></li>' +
    '<li><a href="' + notebookHref(lang,d) + '"><span aria-hidden="true">📝</span> ' + esc(M.mistakes) + ' →</a></li></ul>' +
    '<p class="hm-small hm-change"><button type="button" class="hm-link" data-act="grade">' + esc(M.changeGrade) + '</button>' +
    '<span class="hm-who-w" hidden> · <button type="button" class="hm-link" data-who-open hidden>' + esc(M.who) + '</button></span>' +
    ' · <button type="button" class="hm-link" data-act="role">' + esc(M.changeRole) + '</button></p></div>' +
    '<div data-step="parent" hidden><p class="hm-in">' + esc(M.parentInGrade) + '<b class="hm-gname"></b>.</p><p class="hm-acts"><a class="btn hm-pgo" href="#grades">' + esc(M.parentGo) + '</a> <a class="btn btn-outline" href="' + relDir(d, parentsDir(lang)) + '">' + esc(M.parentCorner) + '</a></p>' +
    '<p class="hm-small"><a href="' + relDir(d, journeyDir(lang)) + '">' + esc(M.parentJourney) + ' →</a></p>' +
    '<p class="hm-small hm-change"><button type="button" class="hm-link" data-act="grade">' + esc(M.changeGrade) + '</button> · <button type="button" class="hm-link" data-act="role">' + esc(M.changeRole) + '</button></p></div>' +
    '<div data-step="teacher" hidden><p class="hm-q">' + esc(M.teacherIntro) + '</p><p class="hm-teach">' + meTeach.map(([dir, name, hash]) => '<a href="' + relDir(d, dir) + hash + '">' + esc(name) + '</a>').join('') + '</p>' +
    '<p class="hm-small"><button type="button" class="hm-link" data-act="role">' + esc(M.changeRole) + '</button></p></div></div>';
  // Đầu trang chủ thật gọn (20/12/2026, owner: "cả trang đầu chỉ nên để biểu tượng quả Chanh, các mục Học sinh, Giáo viên,
  // Phụ huynh và các lớp"; no grade chosen in advance, no "Dạy và học Toán lớp 1–12", no slogan, no "Chào bạn" card).
  // The "Bạn là…" card (meCard, assets/home-me.js) is no longer put on the page; the grade pages keep "Hôm nay học gì?".
  const body = '<div class="home-start home-simple">' +
    '<h1 class="sr">' + esc(T.h1) + '</h1>' + mascot({ cls: 'home-lemon', mood: 'wow' }) +
    // "Học tiếp" (20/12/2026, owner: "học sinh có thể nhanh nhất vào được chỗ đang luyện tập tiếp của họ bằng một lối nhỏ"):
    // one small button back to the last lesson this learner opened (lm-last, written by site.js); hidden on a new device.
    // Only the words "Học tiếp", no lesson title after them (20/12/2026, owner: "không cần nội dung đằng sau")
    // Under the "Học sinh" button with a nudging arrow (20/12/2026, owner: "chữ học tiếp nên bố trí dưới chân mục học sinh, có dấu
    // mũi tên"), as a plain text link, not a button ("học tiếp chỉ nên là 1 đường link"); CSS puts it in column 1, row 2 of the grid.
    '<nav class="home-audiences" aria-label="' + esc(T.audiences) + '">' + audienceLink(insightDir(lang), T.studentLink) +
    audienceLink(teachersDir(lang), T.teacherLink) + audienceLink(parentsDir(lang), T.parentLink) +
    '<a class="home-continue" href="#grades" hidden><span class="hc-leaf" aria-hidden="true">🍋</span>' + esc(lang === 'vi' ? 'Học tiếp' : 'Continue') + ' <span class="hc-arrow" aria-hidden="true">➜</span></a>' +
    '<script>(function(){try{var l=JSON.parse(localStorage.getItem("lm-last")||"null");if(!l||typeof l.u!=="string"||l.u.charAt(0)!=="/")return;var a=document.currentScript.previousElementSibling;a.setAttribute("href",l.u);if(l.t)a.setAttribute("title",l.t);a.hidden=false;}catch(e){}})();</script>' +
    '</nav>' +
    homeMathOlympiad(lang) +
    '<section id="grades" tabindex="-1" class="home-grades" aria-labelledby="grades-h"><h2 id="grades-h">' + esc(T.homeGrades) + '</h2>' +
    '<a class="skip" href="#quick-links">' + esc(T.skipGrades) + '</a>' +
    ['primary', 'middle', 'high'].map(levelBlock).join('\n') + '</section></div>\n' +
    // the six numbers come after the exams (Đợt 1): a visitor first chooses where to learn, then sees what else is here
    newBox(lang, d, latestCount, totalCount) +
    quickLinks + (lang === 'vi' ? '<p class="loop-teach"><a class="btn" href="' + relDir(d, 'ao-thuat-toan') + '">Ảo thuật toán học · 10 màn biểu diễn →</a></p>' : '') + '<p class="loop-teach"><a class="btn" href="' + relDir(d, lang === 'vi' ? 'vi/do-ca-nha' : 'family-quiz') + '">' + (lang === 'vi' ? 'Đố cả nhà · 78 câu đố trực quan' : 'Family puzzles · 78 visual challenges') + ' →</a></p>' + examSection + strengths + toolsHome(lang, d) +
    '<p class="lead fc-home"><a href="' + relDir(d, whyMaths.dir(lang)) + '">' + whyMaths.title[lang] + '</a> ' +
    (lang === 'vi' ? 'Chọn tình huống của em từ lớp 1 đến lớp 12.' : 'Choose a real-life problem for your grade, from 1 to 12.') + '</p>' +
    // Gọn nút (18/12/2026): the formula sheets (Resources menu) and learning offline (footer and grade pages) left the home page
    // "Học cùng nhau" and "Bốn bước tự học" left the home page (14/12/2026, owner: "có"): the arena and groups stay in the Practice menu,
    // parents and teachers have their own links at the top of the page.
    aiRole +
    '<details class="featured home-more"><summary id="g10-h">' + esc(T.featuredG10) + '</summary><div class="cards">' + g10.chapters.map((ch) => chapterCard(lang, d, ch, true)).join('\n') + '</div></details>';
  put(lang, d, alt, shell({
    lang, dir: d, altDir: alt, title: T.homeTitle, description: T.homeDesc, body, wide: true,
    jsonld: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: abs(homeDir('en')), inLanguage: LANGS },
      { '@context': 'https://schema.org', '@type': 'EducationalOrganization', '@id': site.url + '/#organization', name: site.name, alternateName: ['Lemonmath.com', 'Lemon Math'],
        description: UI.en.homeDesc, url: site.url + '/', logo: site.url + '/assets/icons/icon-512.png', areaServed: 'VN', knowsLanguage: ['vi', 'en'],
        email: (site.contact || {}).email, sameAs: Object.entries((site.contact || {}).social || {}).filter(([k]) => ['facebook', 'x'].includes(k)).map(([, v]) => v) }]
  }), maxDay(lessons.map((l) => l.content[lang].modified)));
}

const lc = (t) => (/^\p{Lu}\p{Ll}/u.test(t) && !/^(Oxyz|Bayes|Viète|Pythag)/.test(t) ? t.charAt(0).toLocaleLowerCase('vi') + t.slice(1) : t);
function pastPapersPage(lang, g) {
  const T = UI[lang], d = gradeDir(lang, g), alt = gradeDir(other(lang), g);
  const title = g[lang], lead = pastPapersText[lang].lead;
  const interactive = g.chapters.filter((ch) => ch.lessons.length > 0);
  const internationalDir = px.join(d, 'toan-tuyen-sinh-2025');
  if (lang === 'vi') {
    const heading = 'Đề Toán tuyển sinh đại học 2025 của 7 nước';
    const content = fs.readFileSync(path.join(ROOT, 'tools', 'toan-tuyen-sinh-2025.html'), 'utf8');
    const back = '<nav class="crumbs" aria-label="Điều hướng"><a href="../">' + esc(title) + '</a></nav>';
    put(lang, internationalDir, null, shell({
      lang, dir: internationalDir, altDir: alt, noHreflang: true, title: seoTitle(heading),
      description: 'Tải 8 đề Toán dịch đầy đủ, 2 phiếu học tập và lời giải chi tiết 10 đề tuyển sinh năm 2025 của 7 nước. Có bản Word, PDF và thang điểm 10.',
      body: back + content, level: 'exam', wide: true, styles: ['assets/toan-tuyen-sinh-2025.css'],
      jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: title, url: abs(d) }, { name: heading, url: abs(internationalDir) }])]
    }), isoDay(gitDate('tools/toan-tuyen-sinh-2025.html')));
  }
  const body = '<nav class="crumbs" aria-label="' + esc(T.breadcrumb) + '"><a href="' + relDir(d, homeDir(lang)) + '">' + esc(T.home) + '</a>' +
    '<span aria-hidden="true">›</span><a href="' + relDir(d, examsDir(lang)) + '">' + esc(T.examsNav) + '</a></nav>\n' +
    '<header class="gradehead library-head"><div><h1>' + esc(title) + '</h1><p class="lead">' + esc(lead) + '</p></div>' +
    mascot({ cls: 'grade-mascot', mood: 'wow' }) + '</header>\n' +
    (lang === 'vi' ? '<p><a class="btn btn-ghost" href="toan-tuyen-sinh-2025/">Đề Toán tuyển sinh đại học 2025 của 7 nước, có 8 bản dịch đầy đủ và lời giải 10 đề</a></p>' : '') +
    renderDropboxCollections(lang, d, 'exam') + renderPastPapers(lang) + (interactive.length ? '\n<div class="cards">' + interactive.map((ch) => chapterCard(lang, d, ch, true)).join('\n') + '</div>' : '');
  put(lang, d, alt, shell({
    lang, dir: d, altDir: alt, title: seoTitle(title), description: lead, body, level: 'exam', wide: true,
    scripts: ['assets/library.js', PDF_PREVIEW_SCRIPT], styles: ['assets/library.css', ...PDF_PREVIEW_STYLES],
    jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: T.examsNav, url: abs(examsDir(lang)) }, { name: title, url: abs(d) }])]
    }), maxDay(['data/library.json', 'data/library-web-papers.json'].map((file) => isoDay(gitDate(file)))));
}

const MIX_LABEL = { en: '🔀 Mixed review: 10 questions', vi: '🔀 Ôn trộn 10 câu' };
function gradeTools(lang, d, g) {
  if (!TOOLS || g.exam) return '';
  const T = UI[lang];
  function link(id, label, cls, query) {
    const tool = TOOLS.live.find(t => t.id === id);
    return tool ? '<a class="btn' + cls + '" href="' + relDir(d, toolDir(lang, tool)) + '?grade=g' + g.n + query + '">' + esc(label) + '</a>' : '';
  }
  // T2 (Đợt 2, 16/12/2026): "Ôn trộn 10 câu" mixes the chapters this learner has studied (assets/tools/math-practice-bank.js)
  // Gọn nút (18/12/2026): "Tạo phiếu" is a teachers' tool (Resources and Teachers menus); "Tìm bước sai" joins this row
  const links = link('math-practice', T.gradePractice(g.n), '', '&amp;level=') + link('math-practice', MIX_LABEL[lang], ' btn-outline', '&amp;mix=1') +
    '<a class="btn btn-outline" href="' + spotHref(lang, d, g) + '">' + (lang === 'vi' ? 'Tìm bước sai' : 'Spot the error') + '</a>';
  return links ? '<nav class="grade-tools" aria-label="' + esc(T.quickLinks) + '">' + links + '</nav>' : '';
}

/* Vietnamese words written for primary learners ("em") turned into the words for grade 6 and up ("bạn"). Only the pronoun
 * itself changes: "em" between spaces or punctuation, never inside a word (xem, kem). */
const ban = (s) => String(s).replace(/(^|[\s(“"'])([Ee])m(?=$|[\s,.!?…:;)”"'])/g, (m, pre, e) => pre + (e === 'E' ? 'Bạn' : 'bạn'));

/* "Hôm nay học gì?" (Đợt 1, 16/12/2026): an empty box that assets/today.js fills from this browser's journal (grades with lessons only). */
function todayBox(lang, d, g, full) {
  if (!full || g.exam) return '';
  const X = UI[lang].today, practice = TOOLS && TOOLS.live.find((t) => t.id === 'math-practice');
  const t = { young: g.n <= 5, h: X.h, review: X.review, next: X.next, start: X.start, practise: X.practise, all: X.all, who: X.who, whyReview: X.whyReview('{x}'), whyFresh: X.whyFresh('{x}'), whyFresh1: X.whyFresh1,
    whyStart: X.whyStart, whyPractise: X.whyPractise('{x}'), allDone: X.allDone, empty: X.empty };
  // the words say "em"; from grade 6 up Lemonmath says "bạn" (17/12/2026, UX2 BH4)
  if (lang === 'vi' && !t.young) Object.keys(t).forEach((k) => { if (typeof t[k] === 'string') t[k] = ban(t[k]); });
  const journey = relDir(d, journeyDir(lang)), practiceUrl = practice ? relDir(d, toolDir(lang, practice)) + '?grade=g' + g.n + '&level=' : '';
  // The card is written here as assets/today.js draws it for a learner who has not started yet (16/12/2026, page speed check):
  // with JavaScript on it shows from the first paint (.js .today-card[hidden] in style.css), so it no longer appears late and
  // pushes the chapter list down; today.js then draws it again from this learner's own journal. Keep the two in step.
  const ch0 = g.chapters.find((c) => c.lessons.length), ls0 = ch0 && ch0.lessons[0];
  let inner = '';
  if (ls0) {
    const href = relDir(d, lessonDir(lang, ls0)), chName = ch0[lang];
    const card = (icon, label, title, why, url) => '<a class="jr-step" href="' + esc(url) + '"><span class="jr-ico" aria-hidden="true">' + icon + '</span><span class="jr-st"><small>' + esc(label) +
      '</small><b>' + esc(title) + '</b><span>' + esc(why) + '</span></span><span class="jr-go" aria-hidden="true">→</span></a>';
    const who = g.n <= 5 ? 'em' : 'bạn';
    inner = '<div class="today-head"><h2 id="hom-nay-h">📅 ' + esc(t.h) + '</h2></div>' +   // "Đổi người học" is added by today.js only when this device has two learners or more
      '<div class="jr-steps">' + card('🚀', t.start, ls0.content[lang].meta.title, t.whyStart, href) +
      (practiceUrl ? card('🎯', t.practise, chName, t.whyPractise.replace('{x}', chName), practiceUrl + '&chapter=' + encodeURIComponent(href.split('/')[0])) : '') + '</div>' +
      '<p class="tool-mini lm-bubble"><span class="lm-face" aria-hidden="true"></span>' + esc(t.empty) + '</p>' +
      '<a class="week-link" href="' + esc(journey) + '#jr-week">' + esc(lang === 'vi' ? 'Tuần mới bắt đầu rồi, ' + who + ' học một bài là đã có ngày đầu tiên!' : 'A fresh week! One lesson gives you your first study day.') + '</a>';
  }
  return '<section id="hom-nay" class="today-card" hidden aria-labelledby="hom-nay-h" data-journey="' + journey + '"' +
    (practiceUrl ? ' data-practice="' + esc(practiceUrl) + '"' : '') + " data-t='" + JSON.stringify(t).replace(/&/g, '&amp;').replace(/'/g, '&#39;').replace(/</g, '&lt;') + "'>" + inner + '</section>\n';
}

/* The lesson's bar "1 Học · 2 Ví dụ · 3 Luyện tập · Mục lục · Tập trung" is made by assets/learn.js after the page loads.
 * When the lesson will get one (three or more headings, an example, then an exercise or quiz), the page keeps its place
 * from the first paint with a still copy of the same bar, so the lesson does not move down when the real bar arrives
 * (16/12/2026, page speed check). learn.js puts the real bar in its place, or takes the copy away. Keep the words in step with learn.js. */
const PARTS_BAR = {
  vi: { parts: ['Học', 'Ví dụ', 'Luyện tập'], toc: 'Mục lục', focus: '🎯 Tập trung' },
  en: { parts: ['Learn', 'Examples', 'Practice'], toc: 'Contents', focus: '🎯 Focus' }
};
function partsBarSlot(lang, html, young) {
  let depth = 0, heads = 0;
  html.replace(/<(\/?)(section|aside|div|details|figure|blockquote|table)\b[^>]*>|<h2 id=/g, (m, close) => {
    if (m === '<h2 id=') { if (!depth) heads++; } else depth = Math.max(0, depth + (close ? -1 : 1));
    return m;
  });
  if (young) {
    // learn.js splits at top-level headings, with one initial screen for the goals.
    const count = heads < 2 ? 0 : heads + Number(!html.trimStart().startsWith('<h2 '));
    const dots = Array.from({ length: count }, (_, i) => '<li><button type="button" tabindex="-1">' + (i + 1) + '</button></li>');
    return '<div class="lp-bar ly-bar lp-wait" aria-hidden="true" inert hidden>' +
      (count ? '<ol class="ly-dots">' + dots.join('') + '</ol>' : '') +
      '<button type="button" class="lp-focus" tabindex="-1">' + esc(PARTS_BAR[lang].focus) + '</button></div>\n';
  }
  const ex = html.search(/class="box box-example\b/), pr = html.search(/class="box box-(?:exercise|quiz)\b/);
  if (heads < 3 || ex < 0 || pr < ex) return '';
  const B = PARTS_BAR[lang];
  return '<div class="lp-bar lp-wait" aria-hidden="true" inert hidden><ol class="lp-parts">' + B.parts.map((t, i) => '<li><a><b>' + (i + 1) + '</b> ' + esc(t) + '</a><i></i></li>').join('') +
    '</ol><details class="lp-toc"><summary>' + esc(B.toc) + '</summary></details><button type="button" class="lp-focus" tabindex="-1">' + esc(B.focus) + '</button></div>\n';
}

/* One line under a grade's chapters: the topic sets made for that grade (track "forGrades" in data/curriculum.json, 24/12/2026) */
function topicSetsLine(lang, d, g) {
  const sets = g.exam ? [] : examTracks.filter((e) => (e.forGrades || []).includes(g.n) && !otherOnly(lang, e) && isFull(e));
  return sets.map((e) => '<p class="pack-link"><a href="' + relDir(d, gradeDir(lang, e)) + '">🧩 ' + esc(e[lang]) + '</a> <small>' + esc(e.summary[lang]) + '</small></p>\n').join('');
}
function renderTopic(html, katex) {
  if (/[\u20d0-\u20ff\ufffd\u25a1]/u.test(html)) throw Error('Use TeX for vector arrows');
  if (!html.includes('/assets/katex/katex.min.css')) return html;
  return html.replace(/\$\$([^$]+)\$\$|\$([^$]+)\$/g, (_, block, inline) => {
    const tex = block || inline;
    if (tex.includes('/')) throw Error('Use a stacked fraction in ' + tex);
    return katex.renderToString(tex, { displayMode: !!block, throwOnError: true, strict: 'error', trust: false });
  });
}
const grade12Topics = [["tam-ti-cu","Tâm tỉ cự"],["to-hop-vecto","Tổ hợp vectơ"],["hop-khong-nap","Tối ưu thể tích"],["cong-parabol","Cổng parabol"],["rao-vuon-ven-song","Rào vườn ven sông"],["lon-hinh-tru","Lon hình trụ"]];
function gradePage(lang, g) {
  if (lang === 'vi' && !g.exam && g.n === 12) {
    for (const [slug] of grade12Topics) {
      const dir = 'vi/' + slug;
      fs.mkdirSync(path.join(OUT, dir), { recursive: true });
      const source = fs.readFileSync(path.join(ROOT, 'tools', slug + '.html'), 'utf8');
      fs.writeFileSync(path.join(OUT, dir, 'index.html'), renderTopic(source, katex));
      urls.push({ lang, dir, altDir: null });
    }
  }
  if (lang === 'vi' && !g.exam && g.n === 5) {
    require('./primary-methods')(OUT, urls);
    const topic = path.join(OUT, 'vi', 'so-phan-bang-nhau');
    fs.mkdirSync(topic, { recursive: true });
    fs.copyFileSync(path.join(ROOT, 'tools', 'so-phan-bang-nhau.html'), path.join(topic, 'index.html'));
    urls.push({ lang: 'vi', dir: 'vi/so-phan-bang-nhau', altDir: null });
  }
  if (g === pastPaperTrack && pastPaperCount) return pastPapersPage(lang, g);
  const T = UI[lang], d = gradeDir(lang, g), alt = gradeDir(other(lang), g);
  const full = g.status === 'full' && g.chapters.some((c) => c.lessons.length);
  // Gọn nút (18/12/2026): the why-maths line stays on the home page and in chapter pages, not above the chapter list
  const actions = full ? gradeTools(lang, d, g) : '';
  // Try a worked example on the English Grade 10 index only.
  const vectors = full && !g.exam && lang === 'en' && g.n === 10 &&
    g.chapters.find(c => c.id === 'vectors')?.lessons.find(l => l.id === 'vector-sum-difference');
  const skills = full && g.id === 'study-skills';
  const starter = skills ? { html: checks.study(lang, checkHref(lang, d)), description: checks.copy[lang].hubDesc }
    : vectors && require('./grade-10-starter.js')(esc(relDir(d, lessonDir(lang, vectors))));
  const shown = examTracks.filter((e) => e === g || !otherOnly(lang, e)), ix = shown.indexOf(g);
  const prev = g.exam ? shown[ix - 1] : grades.find((x) => x.n === g.n - 1), next = g.exam ? shown[ix + 1] : grades.find((x) => x.n === g.n + 1);
  const total = [].concat(...g.chapters.map((c) => c.lessons)).length;
  const heading = g.exam ? gName(lang, g) : lang === 'vi' ? 'Toán lớp ' + g.n : 'Grade ' + g.n + ' Maths';
  const jump = full && !g.exam ? '<details class="chapter-jump"><summary>' +
    (lang === 'vi' ? 'Chọn nhanh chương và bài ôn tập' : 'Jump to a chapter or review') + '</summary><ol>' +
    g.chapters.filter(ch => ch.lessons.length).map(ch => {
      const review = lang === 'vi' ? 'Ôn tập' : 'Review';
      return '<li><a href="' + relDir(d, chapterDir(lang, ch)) + '">' + esc(ch.number + '. ' + ch[lang]) + '</a>' +
        (hasReview(ch) ? '<a href="' + relDir(d, reviewDir(lang, ch)) + '">' + review +
          '<span class="sr"> ' + esc(ch[lang]) + '</span></a>' : '') + '</li>';
    }).join('') + '</ol></details>\n' : '';
  const upCrumb = g.exam ? '<span aria-hidden="true">›</span><a href="' + relDir(d, examsDir(lang)) + '">' + esc(T.examsNav) + '</a>' : '';
  const body = '<nav class="crumbs" aria-label="' + esc(T.breadcrumb) + '"><a href="' + relDir(d, homeDir(lang)) + '">' + esc(T.home) + '</a>' + upCrumb + '</nav>\n' +
    '<header class="gradehead' + (actions ? ' grade-with-tools' : '') + '"><div><p class="eyebrow">' + esc(T.levels[g.level][0]) + '</p><h1>' + esc(heading) + '</h1>' +
    '<p class="lead">' + esc(g.exam ? g.facts[lang] + ' ' + g.summary[lang] : full ? T.gradeFullLead(total, g.chapters.length, lc(g.chapters[0][lang]), lc(g.chapters.filter((c) => c.lessons.length).slice(-1)[0][lang])) : T.gradeRoadmapLead(g.chapters.length)) + '</p>' + world.gradeLine(lang, ROOT, g, d, relDir, esc) + '</div>' + '<img class="grade-mascot" src="' + relDir(d, 'assets') + 'lemonmath-mark.svg" alt="" aria-hidden="true">' + '</header>\n' + actions + (full ? offBox(lang, d, g) : '') +
    (full ? '' : g.exam ? '<p class="soon-note">' + esc(T.examSoonNote) + '</p>\n' : '<p class="soon-note">' + esc(T.soonNote) + ' <a href="' + relDir(d, gradeDir(lang, grades.find((x) => x.status === 'full'))) + '">' + esc(T.tryG10) + '</a></p>\n') +
    (lang === 'vi' && !g.exam ? require('./hn18/render').gradeLink(g.n) : '') +
    (lang === 'vi' && !g.exam && [2, 3, 4, 5].includes(g.n) ? '<p class="lead"><a href="../phuong-phap-tieu-hoc/"><strong>55 chuyên đề giải toán tiểu học</strong> · Tự thử, xem cách giải và luyện tập</a></p>' : '') +
    (lang === 'vi' && !g.exam && g.n === 12 ? '<p class="pack-link">Chuyên đề tự luyện · ' +
      grade12Topics.map(([slug, label]) => '<a href="../' + slug + '/">' + esc(label) + '</a>').join(' · ') + '</p>' : '') +
    (lang === 'vi' && !g.exam && [4, 5].includes(g.n) ? '<p class="lead"><a href="../so-phan-bang-nhau/"><strong>Chuyên đề số phần bằng nhau</strong> · Tô sơ đồ, giải toán tổng – tỉ và hiệu – tỉ, khám phá 6 cách học trên thế giới</a></p>' : '') +
    jump + (starter ? starter.html : '') + todayBox(lang, d, g, full) +
    '<div class="cards">' + g.chapters.map((ch) => chapterCard(lang, d, ch, full && ch.lessons.length > 0)).join('\n') + '</div>\n' +
    topicSetsLine(lang, d, g) +
    // Gọn nút (18/12/2026): no print-and-share row here any more; the footer's print button and the closing share block do it,
    // and "Tìm bước sai" is in the row of buttons at the top (only shown here when that row is missing)
    (actions ? '' : spotInvite(lang, d, g)) +
    '<nav class="pager" aria-label="' + esc(T.gradeNav) + '">' +
    (prev ? '<a class="pager-prev" href="' + relDir(d, gradeDir(lang, prev)) + '"><small>← ' + esc(g.exam ? T.prev : T.prevGrade) + '</small><span>' + esc(gName(lang, prev)) + '</span></a>' : '<span></span>') +
    (next ? '<a class="pager-next" href="' + relDir(d, gradeDir(lang, next)) + '"><small>' + esc(g.exam ? T.next : T.nextGrade) + ' →</small><span>' + esc(gName(lang, next)) + '</span></a>' : '<span></span>') + '</nav>';
  const meta = full && !g.exam && gradeMeta(lang, g, total);
  const gTitle = meta ? meta.title : g.exam ? T.examTitle(g[lang]) : T.gradeTitle(g.n);
  const title = gTitle + ' | ' + site.name;
  const desc = meta ? meta.description : starter ? starter.description : g.exam ? clip(g.facts[lang] + ' ' + g.summary[lang], 160) : full ? T.gradeFullDesc(g.n, total, g.chapters.length) : T.gradeRoadmapDesc(g.n, g.chapters.length);
  put(lang, d, g.only ? null : alt, shell({
    lang, dir: d, altDir: alt, title, description: desc, body, level: g.level, noindex: !full || otherOnly(lang, g), noHreflang: !!g.only,
    styles: skills ? [checks.style] : [], scripts: full && !g.exam ? ['assets/plan.js', 'assets/path.js', 'assets/today.js'] : [],
    side: full ? { grade: g } : null,
    jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: gName(lang, g), url: abs(d) }])].concat(full ? [{
      '@context': 'https://schema.org', '@type': 'Course', name: gTitle, description: desc, url: abs(d), inLanguage: LANG[lang].htmlLang,
      provider: { '@type': 'Organization', name: site.name, url: abs(homeDir(lang)) }
    }] : [])
  }), maxDay([vectors && isoDay(gitDate('tools/grade-10-starter.js'))].concat(...g.chapters.map((c) => c.lessons.map((l) => l.content[lang].modified)))), !full || otherOnly(lang, g));
}

function chapterIntro(lang, ch, d) {
  const rel = 'content/' + lang + '/chapters/g' + ch.grade.n + '/' + ch.id + '.md';
  const file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) return '';
  const { body } = parseFront(fs.readFileSync(file, 'utf8'), rel);
  const { html } = render(body, { marked, katex, lang, warn: m => warn(rel + ': ' + m) });
  const quiz = html.indexOf('<section class="box box-quiz"');
  if (quiz < 0) return resolveLinks(html, d, lang, rel);
  const heading = lang === 'vi' ? 'Bạn đã sẵn sàng cho chương này? · 5 câu, khoảng 3 phút' : 'Ready for this chapter? · 5 questions, about 3 minutes';
  return resolveLinks(html.slice(0, quiz) + '<details class="ready prose"><summary>🧭 ' + heading + '</summary>' +
    html.slice(quiz).replace('data-quiz', 'data-quiz data-nolog data-ready') + '</details>', d, lang, rel);
}

const examplesDate = isoDay(gitDate('data/why-chapters.json'));
const lessonStoriesDate = isoDay(gitDate('data/why-lessons.json'));
const labDate = isoDay(gitDate('tools/labs'));
function chapterPage(lang, ch) {
  const T = UI[lang], d = chapterDir(lang, ch), alt = chapterDir(other(lang), ch), g = ch.grade;
  const formulas = checks.chapter(lang, ch.id, checkHref(lang, d));
  const skills = ch.id === 'skills-core';
  const extra = chapterIntro(lang, ch, d);
  const practice = levelPractice(lang, d, ch, 'lp-chapter');
  const intro = skills ? checks.copy[lang].chapterDesc : ch.summary[lang];
  const items = ch.lessons.map((l) =>
    '<li><a href="' + relDir(d, lessonDir(lang, l)) + '" data-lesson="' + l.id + '"><span class="tick" aria-hidden="true"></span>' +
    '<span class="ll-title"><b>' + l.number + '</b> ' + esc(l.content[lang].meta.title) +
    (skills ? '<small class="qc-preview">' + esc(checks.copy[lang].checks[l.id].title) + '</small>' : '') + '</span>' +
    '<span class="ll-meta">' + (l.content[lang].meta.minutes ? l.content[lang].meta.minutes + ' ' + T.min : '') + '</span>' +
    '<span class="sr" data-done-label hidden> ' + T.completed + '</span></a></li>').join('\n');
  const body = '<nav class="crumbs" aria-label="' + esc(T.breadcrumb) + '"><a href="' + relDir(d, homeDir(lang)) + '">' + esc(T.home) + '</a><span aria-hidden="true">›</span><a href="' + relDir(d, gradeDir(lang, g)) + '">' + esc(gName(lang, g)) + '</a></nav>\n' +
    '<header class="chaphead"><span class="cicon big">' + icon(ch.icon, 40) + '</span><div><p class="eyebrow">' + esc(T.chapterN(ch.number)) + '</p><h1>' + esc(ch[lang]) + '</h1><p class="lead">' + esc(intro) + '</p></div></header>\n' + pageActions(lang, d) +
    (lang === 'vi' ? examCorner.chapterLink(ch.id, d, relDir, esc, examsDir) : '') +
    (g.exam ? '' : '<a class="wc-jump" href="#thuc-te">' + (lang === 'vi' ? 'Toán này dùng ở đâu? ↓' : 'Where can I use this maths? ↓') + '</a>') +
    formulas + extra +
    // the lessons come first, then review and practice for the whole chapter, then printing and offline (14/12/2026)
    '<ol class="lesson-list path">\n' + items +
    (hasReview(ch) ? '<li><a href="' + relDir(d, reviewDir(lang, ch)) + '"><span class="tick" aria-hidden="true"></span><span class="ll-title">📝 ' + esc(T.review.cardH) + '</span></a></li>' : '') + '</ol>\n' +
    (g.exam ? '' : whyChapters.examples(lang, ch, relDir(d, whyMaths.dir(lang)) + '#' + whyMaths.storyId(lang, g.n),
      whyLessons.menu(lang, ch.lessons, ls => relDir(d, lessonDir(lang, ls))))) +
    spotInvite(lang, d, g, ch) + practice +
    chapterHandbookLinks(lang, d, ch) +
    (ch.pack && ch.pack[lang] ? '<p class="pack-link"><a href="' + relDir(d, packDir(lang, ch)) + '">🖨 ' + esc(T.review.packLink) + '</a> <small>' + esc(T.review.packNote) + '</small></p>\n' : '') +
    offBox(lang, d, g, ch);
  const count = !g.exam && practice ? PRACTICE_COUNTS[lang].get('g' + g.n + '/' + ch.id)?.all : 0;
  const meta = !g.exam && chapterMeta(lang, ch, count);
  const title = seoTitle(meta ? meta.title : ch[lang] + ' | ' + g[lang]);
  const description = meta ? meta.description : formulas ? checks.copy[lang].identityDesc : clip(intro + ' ' + g[lang] + '.', 160);
  put(lang, d, g.only ? null : alt, shell({
    lang, dir: d, altDir: alt, title, description, body, level: g.level, noindex: otherOnly(lang, g), noHreflang: !!g.only,
    math: !!extra, scripts: ['assets/plan.js', 'assets/path.js'],
    styles: (formulas || skills ? [checks.style] : []).concat(g.exam ? [] : ['assets/why-chapters.css']),
    side: { grade: g, chapter: ch.id },
    jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: gName(lang, g), url: abs(gradeDir(lang, g)) }, { name: ch[lang], url: abs(d) }])]
  }), maxDay(ch.lessons.map((l) => l.content[lang].modified).concat(g.exam ? [] : [examplesDate])), otherOnly(lang, g));
}

/*
 * Chapter review page (13/12/2026, owner asked for content and features that help learners): one page per chapter at
 * <chapter>/on-tap/ (vi) and <chapter>/review/ (en) that gathers, from the chapter's own lessons, the key ideas
 * ("## Tóm tắt" / "## Summary" lists), the common mistakes (:::warning boxes) and a chapter test made of questions
 * taken from the lessons' mini tests (one easier NB/TH and one harder VD/VDC question per lesson, the same questions
 * in both languages). Nothing new is written here, so the page stays as checked as the lessons it comes from.
 */
const REVIEW_SLUG = { vi: 'on-tap', en: 'review' };
const reviewDir = (lang, ch) => px.join(chapterDir(lang, ch), REVIEW_SLUG[lang]);
const hasReview = (ch) => {
  if (ch._hasReview === undefined) ch._hasReview = !ch.grade.exam && ch.lessons.length >= 2 &&
    ['vi', 'en'].every((l) => ch.lessons.some((ls) => ls.content[l] && (() => { const p = reviewParts(ls.content[l].body); return p.summary || p.mistakes; })()));
  return ch._hasReview;
};
function reviewParts(body) {
  const lines = body.split('\n');
  // key ideas: the list right under "## Tóm tắt" / "## Summary"
  const summary = [];
  const si = lines.findIndex((l) => /^## (Tóm tắt|Summary)\s*$/.test(l));
  if (si >= 0) {
    let started = false;
    for (let i = si + 1; i < lines.length && !/^#{1,2} /.test(lines[i]); i++) {
      const l = lines[i];
      if (/^- /.test(l) || (started && /^\s{2,}\S/.test(l))) { summary.push(l); started = true; }
      else if (started && l.trim() !== '') break;
    }
  }
  // common mistakes: every line inside the first :::warning box
  const mistakes = [];
  const wi = lines.findIndex((l) => /^:::warning\b/.test(l));
  if (wi >= 0) for (let i = wi + 1; i < lines.length && !/^:::\s*$/.test(lines[i]); i++) mistakes.push(lines[i]);
  // mini test questions: chunks of the first :::quiz box after "## Kiểm tra mini" / "## Mini test"
  const questions = [];
  const qh = lines.findIndex((l) => /^## (Kiểm tra mini|Mini test|Em tự kiểm tra|Check yourself)\s*$/.test(l));   // the last two: primary lessons (Đợt 2)
  const qi = qh >= 0 ? lines.findIndex((l, i) => i > qh && /^:::quiz(?:[ \t]+kids)?\s*$/.test(l)) : -1;
  if (qi >= 0) {
    let cur = null;
    for (let i = qi + 1; i < lines.length && !/^:::\s*$/.test(lines[i]); i++) {
      const m = /^::(mc|tf|sa)\b(.*)$/.exec(lines[i]);
      if (m) { cur = { type: m[1], levels: m[2].trim().split(/\s+/).filter(Boolean), lines: [lines[i]] }; questions.push(cur); }
      else if (cur) cur.lines.push(lines[i]);
    }
  }
  return { summary: summary.join('\n').trim(), mistakes: mistakes.join('\n').trim(), questions };
}
function reviewPick(ls) {
  const qs = { vi: reviewParts(ls.content.vi.body).questions, en: reviewParts(ls.content.en.body).questions };
  if (!qs.vi.length || qs.vi.length !== qs.en.length) return [];
  const ok = (i) => [qs.vi[i], qs.en[i]].every((q) => { const t = q.lines.join('\n'); return !/!\[/.test(t) && !BANK_CONTEXT.test(t); });
  const idx = qs.vi.map((q, i) => i).filter(ok);
  const hard = (i) => qs.vi[i].levels.some((v) => v === 'VD' || v === 'VDC');
  const easy = idx.find((i) => !hard(i)), harder = idx.find((i) => hard(i));
  const pick = [easy, harder].filter((i) => i !== undefined);
  if (pick.length < 2) { const more = idx.find((i) => !pick.includes(i)); if (more !== undefined) pick.push(more); }
  return pick.sort((a, b) => a - b).map((i) => ({ vi: qs.vi[i].lines.join('\n').trim(), en: qs.en[i].lines.join('\n').trim() }));
}
function chapterReviewPage(lang, ch) {
  const T = UI[lang], R = T.review, d = reviewDir(lang, ch), alt = reviewDir(other(lang), ch), g = ch.grade;
  const parts = ch.lessons.map((ls) => ({ ls, ...reviewParts(ls.content[lang].body), pick: reviewPick(ls) }));
  const head = (p) => '### [' + p.ls.number + '. ' + p.ls.content[lang].meta.title.replace(/[\[\]]/g, '') + '](lesson:' + p.ls.id + ')';
  const ideas = parts.filter((p) => p.summary);
  const errs = parts.filter((p) => p.mistakes);
  const quiz = parts.flatMap((p) => p.pick.map((q) => q[lang]));
  let md = '';
  if (ideas.length) md += '## ' + R.ideasH + '\n\n' + ideas.map((p) => head(p) + '\n\n' + p.summary).join('\n\n') + '\n\n';
  if (errs.length) md += '## ' + R.mistakesH + '\n\n' + R.mistakesLead + '\n\n' + errs.map((p) => head(p) + '\n\n' + p.mistakes).join('\n\n') + '\n\n';
  if (quiz.length >= 4) md += '## ' + R.testH + '\n\n' + R.testLead(quiz.length) + '\n\n:::quiz ' + R.quizTitle + '\n' + quiz.join('\n\n') + '\n:::\n\n';
  md += '## ' + R.nextH + '\n\n' + R.next + '\n';
  let r;
  try { r = render(md, { marked, katex, lang, chapterReview: true, young: g && g.n >= 1 && g.n <= 5, warn: (m) => warn(d + ': ' + m) }); } catch (e) { fail(d + ': ' + e.message); return false; }
  const name = T.chapterN(ch.number) + ': ' + ch[lang];
  const toc = r.headings.length >= 2 ? '<nav class="toc" aria-label="' + esc(T.onThisPage) + '"><p class="toc-title">' + esc(T.onThisPage) + '</p><ol>' + r.headings.map((h) => '<li><a href="#' + h.id + '">' + h.html + '</a></li>').join('') + '</ol></nav>' : '';
  const body = '<article class="lesson chapter-review" data-pagefind-body>\n<nav class="crumbs" aria-label="' + esc(T.breadcrumb) + '"><a href="' + relDir(d, homeDir(lang)) + '">' + esc(T.home) + '</a><span aria-hidden="true">›</span><a href="' + relDir(d, gradeDir(lang, g)) + '">' + esc(gName(lang, g)) + '</a><span aria-hidden="true">›</span><a href="' + relDir(d, chapterDir(lang, ch)) + '">' + esc(name) + '</a></nav>\n' +
    '<h1>' + esc(R.h1(ch.number, ch[lang])) + '</h1>\n<p class="lead">' + esc(R.lead(ch.lessons.length, quiz.length >= 4 ? quiz.length : 0)) + '</p>\n' +
    pageActions(lang, d, ch.pack && ch.pack[lang] ? { before: '<a class="btn btn-outline" href="' + relDir(d, packDir(lang, ch)) + '">🖨 ' + esc(R.packLink) + '</a> ' } : undefined) + toc + '\n<div class="prose">\n' + resolveLinks(r.html, d, lang, d) + '\n</div>\n' + levelPractice(lang, d, ch) +
    '<div class="lesson-actions"><a class="jr-link" href="' + relDir(d, journeyDir(lang)) + '">📈 ' + esc(T.jrNav) + '</a></div>\n</article>';
  put(lang, d, alt, shell({
    lang, dir: d, altDir: alt, title: seoTitle(R.title(ch.number, ch[lang], g.n)), description: clip(R.desc(ch[lang], g.n), 160), body,
    math: true, level: g.level, side: { grade: g, chapter: ch.id },
    jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: gName(lang, g), url: abs(gradeDir(lang, g)) }, { name: ch[lang], url: abs(chapterDir(lang, ch)) }, { name: R.short, url: abs(d) }])]
  }), maxDay(ch.lessons.map((l) => l.content[lang].modified)));
  return true;
}

/* Real exam paper (type: paper): how long it takes, and a timer to sit it like the real exam. */
const PAPER_UI = {
  vi: { time: 'Thời gian làm bài', min: 'phút', start: 'Bắt đầu làm bài và bấm giờ', left: 'Còn lại', stop: 'Nộp bài', up: 'Hết giờ! Bài trắc nghiệm đã được tự động nộp. Hãy dừng bút và tự chấm phần tự luận theo lời giải.',
    how: 'Chuẩn bị giấy nháp rồi bấm “Bắt đầu làm bài và bấm giờ”. Viết bài tự luận trên giấy và chọn đáp án trắc nghiệm ngay trên trang. Khi hết giờ hoặc khi bạn bấm “Nộp bài”, trang sẽ hiện điểm trắc nghiệm, đáp án và lời giải. Đối chiếu từng bài tự luận với hướng dẫn chấm rồi nhập điểm vào ô dưới bài đó.',
    rights: 'Đề thi thuộc về đơn vị ra đề; Lemonmath trình bày lại để học sinh luyện tập, kèm lời giải và hướng dẫn chấm. Nếu bạn là tác giả và muốn gỡ đề, hãy liên hệ Lemonmath.', total: 'Tổng điểm tự chấm', of: 'trên' },
  en: { time: 'Time allowed', min: 'minutes', start: 'Start the paper and the timer', left: 'Time left', stop: 'Hand in', up: 'Time is up! The objective part has been handed in automatically. Put your pen down and mark the written part using the solutions.',
    how: 'Have paper ready and press “Start the paper and the timer”. Write your solutions on paper and select your answers to the objective questions on this page. When time runs out or you press “Hand in”, you will see your objective score, the answers and worked solutions. Use the marking guide to score each written problem and enter the mark in the box below it.',
    rights: 'The paper belongs to the body that set it; Lemonmath presents it for practice, with worked solutions and a marking guide. If you are the author and want it removed, please contact Lemonmath.', total: 'Your total (self-marked)', of: 'out of' }
};
function paperHead(lang, meta) {
  const P = PAPER_UI[lang];
  return '<aside class="paper-head" data-min="' + esc(meta.minutes || '') + '" data-up="' + esc(P.up) + '" data-left="' + esc(P.left) + '" data-total="' + esc(P.total) + '" data-of="' + esc(P.of) + '">' +
    '<p class="paper-time"><b>' + P.time + ':</b> ' + esc(meta.minutes || '') + ' ' + P.min + '</p>' +
    '<p class="paper-how">' + P.how + '</p>' +
    '<p class="paper-actions"><button type="button" class="btn paper-start" hidden>⏱ ' + P.start + '</button></p>' +
    '<div class="paper-timer" hidden role="timer" aria-live="off"><span class="pt-label">' + P.left + '</span> <b class="pt-clock">--:--</b> <button type="button" class="btn btn-outline paper-stop">' + P.stop + '</button></div>' +
    '<p class="paper-rights">' + P.rights + '</p></aside>\n';
}

function textbookLine(lang, id) {
  if (lang !== 'vi') return '';
  const row = require('../data/textbooks.json')[id];
  if (!row) return '';
  const series = { kntt: 'Kết nối tri thức', ctst: 'Chân trời sáng tạo', cd: 'Cánh Diều' };
  const text = Object.keys(series).filter(k => row[k]).map(k => series[k] + ' – ' + esc(row[k])).join(' · ');
  if (!text) return '';
  return '<div class="textbook"><small>📚 Trong sách giáo khoa · ' + text +
    '</small><details><summary>📚 Bài này trong sách giáo khoa</summary>' + text + '</details></div>';
}

// free-response practice boxes (:::rubric, :::compare), the timer and the diagnostic's topic table (23/12/2026)
const AP_BOXES = /data-rubric|box-compare|class="unit-map"|data-frq-min/;
/* Vòng 2 (23/12/2026): English lessons whose stories use Vietnamese money or units get one short note for learners abroad */
function localNote(lang, body) {
  if (lang !== 'en' || !body) return '';
  const notes = [];
  if (/(^|[^\p{L}])(dong|đồng)(?![\p{L}])/iu.test(body)) notes.push('Prices here are in đồng, the money of Vietnam. The amounts look large because one đồng is worth very little, and the steps work the same way with dollars, pounds, rupees or any other money.');
  if (/(^|[^\p{L}])(yến|tạ)(?![\p{L}])/u.test(body)) notes.push('A yến is 10 kg and a tạ is 100 kg: two units of mass that people use in Vietnam.');
  return notes.length ? '<p class="local-note">🌏 ' + notes.map(esc).join(' ') + '</p>\n' : '';
}
function lessonPage(lang, ls) {
  const hasLab = !ls.grade.exam && labs.has(ls.id);
  const T = UI[lang], d = lessonDir(lang, ls), alt = lessonDir(other(lang), ls), ch = ls.chapter, g = ls.grade;
  const C = ls.content[lang], r = C.rendered, meta = C.meta;
  const inGrade = lessons.filter((x) => x.grade === g);
  const idx = inGrade.indexOf(ls);
  const prev = inGrade[idx - 1], next = inGrade[idx + 1];
  const link = (to) => relDir(d, to);

  const young = meta.young === 'true'; // N1 (Đợt 2): primary lesson, one idea per screen (assets/learn.js), no long table of contents or extra tests
  const toc = !young && r.headings.length >= 3
    ? '<nav class="toc" aria-label="' + esc(T.onThisPage) + '"><p class="toc-title">' + esc(T.onThisPage) + '</p><ol>' + r.headings.map((h) => '<li><a href="#' + h.id + '">' + h.html + '</a></li>').join('') + '</ol></nav>'
    : '';
  const isPaper = meta.type === 'paper';
  const paperText = isPaper || meta.type === 'test' || meta.type === 'exam';
  const pack = meta.type === 'pack'; // practice packs (tools/goi-luyen/chuyen.py, 24/12/2026)
  const miniTests = paperText || pack || young || meta.type === 'guide' ? null : renderMiniTests(C.body.split(/^:::quiz (?:Tìm lỗi sai|Spot the mistake)/m)[0], gFolder(g) + '/' + ls.id, {
    marked, katex, lang, warn: (m) => warn(C.rel + ' (mini test): ' + m)
  });
  // New quizzes follow even the generated tests, preserving journal indices.
  const spot = r.html.indexOf('<section class="box box-quiz" data-quiz data-spot');
  const splitAt = spot < 0 ? r.html.length : spot;
  const lessonHtml = r.html.slice(0, splitAt) + (miniTests ? miniTests.html : '') + r.html.slice(splitAt);
  const quizCount = (lessonHtml.match(/<section class="box box-quiz(?: qz-kids)?" data-quiz\b/g) || []).length;
  C.practiceCount = isPaper ? Number(quizCount > 0 || /class="box box-exercise paper-q"[^>]*\bdata-pts=/.test(lessonHtml)) : quizCount;
  const metaLine = esc(isPaper ? (lang === 'vi' ? 'Đề' : 'Paper') : T.lesson) + ' ' + ls.number + (meta.minutes && !isPaper ? ' · ' + meta.minutes + ' ' + T.minRead : '') +
    (C.modified ? ' · ' + esc(T.updated) + ' <time datetime="' + C.modified + '">' + new Date(C.modified + 'T00:00:00Z').toLocaleDateString(LANG[lang].locale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }) + '</time>' : '');
  const pager = '<nav class="pager" aria-label="' + esc(T.lessonNav) + '">\n' +
    (prev ? '<a class="pager-prev" href="' + link(lessonDir(lang, prev)) + '"><small>← ' + esc(T.prev) + '</small><span>' + esc(prev.content[lang].meta.title) + '</span></a>' : '<span></span>') + '\n' +
    (next ? '<a class="pager-next" href="' + link(lessonDir(lang, next)) + '"><small>' + esc(T.next) + ' →</small><span>' + esc(next.content[lang].meta.title) + '</span></a>'
      : '<a class="pager-next" href="' + link(gradeDir(lang, g)) + '"><small>' + esc(T.end) + '</small><span>' + esc(T.backToGrade) + '</span></a>') + '\n</nav>';
  const video = coreSkills.lessonVideo(lang, ls.id);
  const quick = checks.lesson(lang, ls.id, checkHref(lang, d));
  const drill = examDrills.find(item => item.id === ls.id);
  if (drill && !lessonHtml.includes('id="practice-ab"')) fail(C.rel + ': missing practice-ab anchor');
  // Gọn nút (18/12/2026): the parts bar's "Mục lục" holds the same headings as the long contents list, so with the bar
  // the list is drawn for readers without JavaScript only (toc-nojs; learn.js shows it again if the bar is not made)
  const bar = isPaper ? '' : partsBarSlot(lang, lessonHtml, young);
  // Ôn thêm (21/12/2026): one line at the end of the lesson, and the same links (plus the lesson's first part) in a
  // template that assets/site.js puts under "Em sai vì đâu?" when a question goes wrong
  const on = paperText || pack || meta.type === 'guide' ? null : onThem(lang, ls);
  const onEnd = on ? onThemLinks(lang, d, on) : [];
  const onQuiz = on ? onThemLinks(lang, d, on, young ? '' : r.headings[0]?.id) : [];
  const onThemEnd = (onEnd.length ? '<p class="on-them"><b>' + esc(ON_THEM[lang].end) + '</b> ' + onEnd.join(' ') + '</p>\n' : '') +
    (onQuiz.length && quizCount ? '<template id="on-them"><p class="on-them"><b>' + esc(ON_THEM[lang].label) + '</b> ' + onQuiz.join(' ') + '</p></template>\n' : '');
  const body = '<article class="lesson' + (young ? ' lesson-young' : '') + '"' + (g.exam ? '' : ' data-grade="' + g.n + '"') + (meta.textlang ? '' : ' data-pagefind-body') + '>\n<nav class="crumbs" aria-label="' + esc(T.breadcrumb) + '"><a href="' + link(homeDir(lang)) + '">' + esc(T.home) + '</a><span aria-hidden="true">›</span><a href="' + link(gradeDir(lang, g)) + '">' + esc(gName(lang, g)) + '</a><span aria-hidden="true">›</span><a href="' + link(chapterDir(lang, ch)) + '">' + esc(T.chapterN(ch.number) + ': ' + ch[lang]) + '</a></nav>\n' +
    '<h1' + (paperText ? ' class="paper-title paper-exam"' : '') + '>' + esc(meta.title) + '</h1>' + textbookLine(lang, ls.id) + '\n<p class="meta">' + metaLine + '</p>\n' + (isPaper ? paperHead(lang, meta) : '') +
    (g.exam ? '' : whyLessons.show(lang, ls, link(chapterDir(lang, ch)), hasLab)) +
    (hasLab ? labs.render(ls.id, lang) : '') +
    pageActions(lang, d, { lesson: true, before: ls.ws && ls.ws[lang] ? '<a class="btn btn-outline" href="' + WS_DIR[lang] + '/">🖨 ' + esc(isPaper ? WS_LABEL.paper[lang] : WS_LABEL[lang]) + '</a> ' : '' }) + quick + (bar ? toc.replace('<nav class="toc"', '<nav class="toc toc-nojs"') : toc) + '\n' +
    video + bar + localNote(lang, C.body) +
    '<div class="prose' + (paperText ? ' paper-prose paper-exam' : '') + '">\n' + resolveLinks(drill ? linkReviewSkills(lessonHtml, lang, d, ls.id) : lessonHtml, d, lang, C.rel) + '\n</div>\n' +
    (lang === 'vi' ? skillPractice.lessonLinks(gFolder(g) + '/' + ls.id) : '') +
    coreSkills.link(lang, ls.id, relDir(d, coreSkills.dir(lang))) +
    historyLessonLink(lang, d, ls.id) +
    (g.exam ? '' : '<a class="wl-return" href="#wl-thuc-te">' + (lang === 'vi' ? '↑ Quay lại câu hỏi đầu bài' : '↑ Revisit the opening question') + '</a>') +
    onThemEnd +
    '<div class="lesson-actions"><button id="done-btn" class="btn btn-outline" type="button" aria-pressed="false" data-lesson="' + ls.id + '" data-on="' + esc(T.markedDone) + '" data-off="' + esc(T.markDone) + '" hidden><span class="chk" aria-hidden="true"></span><span class="done-text">' + esc(T.markDone) + '</span></button>' +
    // Gọn nút (18/12/2026): one row at the end of the lesson; the journey is in the bottom bar, "Tìm bước sai" moved into this row
    (g.exam ? '' : ' <a class="jr-link" href="' + spotHref(lang, d, g, ch, ls) + '">🔎 ' + (lang === 'vi' ? 'Tìm bước sai' : 'Spot the error') + '</a>') + (discover && !g.exam ? discover.lessonLink(lang, d, ls.id) : '') + (ch && hasReview(ch) ? ' <a class="jr-link" href="' + relDir(d, reviewDir(lang, ch)) + '">📝 ' + esc(T.review.short) + '</a>' : '') + chapterPracticeLink(lang, d, ch) + '</div>\n' + offBox(lang, d, g, ch) +
    '</article>\n' + pager;
  const search = lessonMeta(lang, ls);
  const learning = {
    '@context': 'https://schema.org', '@type': 'LearningResource', name: meta.title, description: search.description, url: abs(d),
    inLanguage: LANG[lang].htmlLang, learningResourceType: isPaper ? 'exam paper' : 'lesson', educationalLevel: gName(lang, g),
    author: { '@type': 'Organization', name: site.name, url: site.url + '/' },
    isPartOf: { '@type': 'Course', name: ch[lang], url: abs(chapterDir(lang, ch)), provider: { '@type': 'Organization', name: site.name, url: abs(homeDir(lang)) } }
  };
  if (meta.minutes) learning.timeRequired = 'PT' + meta.minutes + 'M';
  if (C.modified) learning.dateModified = C.modified;
  // GEO/AEO (22/12/2026): who publishes it, that it is free, the licence, when it first appeared, what it teaches
  learning.publisher = { '@type': 'Organization', '@id': site.url + '/#organization', name: site.name, url: site.url + '/' };
  learning.isAccessibleForFree = true;
  if (!isPaper) learning.license = 'https://creativecommons.org/licenses/by-nc/4.0/';
  if (ADDED[C.rel] && (!C.modified || ADDED[C.rel] <= C.modified)) learning.datePublished = ADDED[C.rel];
  if (!isPaper) {
    const F = lessonFacts(C.body || '');
    if (F.goals.length) learning.teaches = F.goals.slice(0, 8);
    if (F.terms.length) learning.about = F.terms.slice(0, 12).map((t) => Object.assign({ '@type': 'DefinedTerm', name: t[0] }, t[1] ? { alternateName: t[1] } : {}));
    if (F.summary.length) learning.abstract = clip(F.summary.join(' '), 600);
  }
  put(lang, d, g.only ? null : alt, shell({
    lang, dir: d, altDir: alt, title: seoTitle(search.title), description: search.description, ogType: 'article', body, noindex: otherOnly(lang, g), noHreflang: !!g.only,
    math: r.math > 0 || !!miniTests?.math, level: g.level, side: { grade: g, lesson: ls.id, chapter: ch.id },
    documentCredit: meta.source && meta.source + (meta.year ? ' (' + meta.year + ')' : ''),
    // function graphs can be opened as interactive JSXGraph pictures; "Check yourself" boxes check typed answers (MathLive optional)
    styles: (video ? ['assets/skill-video/player.css'] : []).concat(quick ? [checks.style] : [], drill ? ['assets/exam-drill.css'] : [], AP_BOXES.test(r.html) ? ['assets/ap-practice.css'] : [], g.exam ? [] : ['assets/why-lessons.css'], hasLab ? ['assets/lesson-labs.css'] : []),
    lightPrint: !!drill,
    scripts: (video ? ['assets/skill-video/player.js'] : []).concat(isPaper ? [] : ['assets/mistakes.js', 'assets/learn.js'], r.html.indexOf('data-graph=') >= 0 ? ['assets/graph.js'] : [], r.html.indexOf('box-answer') >= 0 ? ['assets/tools/expr.js', 'assets/answer.js'] : [], /data-rubric|class="unit-map"|data-frq-min/.test(r.html) ? ['assets/ap-practice.js'] : [], drill ? ['assets/exam-drill.js', 'assets/exam-reminder.js'] : [], hasLab ? ['assets/lesson-labs.js'] : []),
    jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: gName(lang, g), url: abs(gradeDir(lang, g)) }, { name: ch[lang], url: abs(chapterDir(lang, ch)) }, { name: meta.title, url: abs(d) }]), learning]
  }), C.modified, otherOnly(lang, g));
}

/* Printable chapter pack for teachers (13/12/2026, see chapterPack in tools/worksheet.js). Returns true when written. */
const packDir = (lang, ch) => px.join(chapterDir(lang, ch), PACK_DIR[lang]);
function chapterPackPage(lang, ch) {
  if (!hasReview(ch)) return false;
  const d = packDir(lang, ch), cd = chapterDir(lang, ch);
  const quizMd = ch.lessons.flatMap((ls) => reviewPick(ls).map((q) => q[lang])).join('\n\n');
  const r = chapterPack({
    lang, title: ch[lang], number: ch.number, gradeLabel: gName(lang, ch.grade), canonical: abs(reviewDir(lang, ch)), backHref: '../',
    footerUrl: documentLink(cd, lang), assets: relFile(d, 'assets') + '/', quizMd,
    lessons: ch.lessons.map((ls) => ({ number: ls.number, title: ls.content[lang].meta.title, md: ls.content[lang].body, summary: reviewParts(ls.content[lang].body).summary })),
    renderMd: (md) => resolveLinks(render(md, { marked, katex, lang, warn: (m) => warn(d + ' (gói in): ' + m) }).html, d, lang, d + ' (gói in)')
  });
  if (!r) return false;
  fs.mkdirSync(path.join(OUT, d), { recursive: true });
  fs.writeFileSync(path.join(OUT, d, 'index.html'), r.html);
  return true;
}
function worksheetPage(lang, ls) {
  const C = ls.content[lang], d = lessonDir(lang, ls);
  const r = worksheet({
    lang, md: C.body, meta: C.meta, grade: ls.grade.n, gradeLabel: gName(lang, ls.grade), number: ls.number, lessonUrl: abs(d), backHref: '../',
    footerUrl: documentLink(d, lang),
    assets: relFile(px.join(d, WS_DIR[lang]), 'assets') + '/',
    renderMd: (md) => resolveLinks(render(md, { marked, katex, lang, young: ls.grade.n >= 1 && ls.grade.n <= 5, paper: C.meta.type === 'paper', warn: (m) => warn(C.rel + ' (phiếu in): ' + m) }).html, px.join(d, WS_DIR[lang]), lang, C.rel + ' (phiếu in)')
  });
  if (!r) return false;
  const file = path.join(OUT, d, r.dir, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, r.html);
  return true;
}

/*
 * Contact block for the Contact page: email, phone and messaging icons, from site.contact in data/curriculum.json.
 * Write [[contact]] on its own line in a page. Icons (Simple Icons, CC0) live in data/social-icons.json;
 * a service with an empty link is not shown.
 */
const SOCIAL = fs.existsSync(path.join(ROOT, 'data', 'social-icons.json')) ? JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'social-icons.json'), 'utf8')).icons : {};
function contactBlock(lang) {
  const T = UI[lang], c = site.contact || {};
  let h = '<div class="ct-box">';
  if (c.email) h += '<p class="ct-line"><span class="ct-k">' + esc(T.ctEmail) + '</span><a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a></p>';
  if (c.phone) h += '<p class="ct-line"><span class="ct-k">' + esc(T.ctPhone) + '</span><a href="tel:' + esc(c.phone) + '">' + esc(c.phoneShow || c.phone) + '</a></p>';
  const links = Object.keys(c.social || {}).filter((k) => c.social[k] && SOCIAL[k]);
  if (links.length) {
    h += '<p class="ct-k ct-k2">' + esc(T.ctChat) + '</p><ul class="ct-social">' + links.map((k) => {
      const i = SOCIAL[k];
      return '<li><a href="' + esc(c.social[k]) + '" target="_blank" rel="noopener" aria-label="' + esc(i.title) + '"><span class="ct-ic"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="#' + i.hex + '" d="' + i.path + '"/></svg></span><span class="ct-n">' + esc(i.title) + '</span></a></li>';
    }).join('') + '</ul>';
  }
  return h + '</div>';
}

/*
 * New materials by email (13/12/2026, chủ dự án: "Làm ô đăng ký"): a form that posts to the API's /v1/subscribe
 * (api/migrations/0022_subscribers.sql). The API mails a link to /vi/nhan-tai-lieu/#confirm=<key> (/new-materials/),
 * whose script (assets/signup.js) confirms; every later mail carries #leave=<key>. Only when the site has an API.
 * The box sits on the parents page and on its own page; the footer and the Teachers page link to it.
 */
const SUB_MSG = (S) => { const o = {}; ['button', 'sending', 'ok', 'errEmail', 'errAgree', 'errMany', 'errBusy', 'errOff', 'errNet', 'confirming', 'confirmed', 'leaveLink', 'leaving', 'left', 'badLink'].forEach((k) => { o[k] = S[k]; }); return o; };
function signupBox(lang, d, own) {
  if (!API_URL) return '';
  const S = UI[lang].sub, id = own ? 'sg-h' : 'sg-h2';
  const grades = '<option value="">' + esc(S.gradeAny) + '</option>' + Array.from({ length: 12 }, (_, i) => '<option value="' + (i + 1) + '">' + esc(S.gradeN(i + 1)) + '</option>').join('');
  return '<section class="sg-box" id="' + (own ? 'dang-ky' : 'nhan-tai-lieu') + '" aria-labelledby="' + id + '">' + (own ? '' : '<h2 id="' + id + '">📬 ' + esc(S.h) + '</h2><p>' + esc(S.lead) + '</p>') +
    '<form class="sg-form" data-api="' + esc(API_URL) + '" data-lang="' + lang + '" data-msg="' + esc(JSON.stringify(SUB_MSG(S))) + '" novalidate' + (own ? ' aria-labelledby="' + id + '"' : '') + '>' +
    '<label class="sg-f"><span>' + esc(S.email) + '</span><input type="email" name="email" required autocomplete="email" inputmode="email" maxlength="254"></label>' +
    '<label class="sg-f sg-g"><span>' + esc(S.grade) + '</span><select name="grade">' + grades + '</select></label>' +
    '<label class="sg-hp" aria-hidden="true">Website <input type="text" name="website" tabindex="-1" autocomplete="off"></label>' +
    '<label class="sg-agree"><input type="checkbox" name="agree" required> <span>' + esc(S.agreeA) + '<a href="' + relDir(d, privacyDir(lang)) + '">' + esc(S.agreeLink) + '</a>' + esc(S.agreeB) + '</span></label>' +
    '<button type="submit" class="btn sg-btn">' + esc(S.button) + '</button><p class="sg-msg" role="status" aria-live="polite"></p></form>' +
    (own ? '' : '<p class="sg-more"><a href="' + relDir(d, newsDir(lang)) + '">' + esc(S.more) + '</a></p>') + '</section>\n';
}
function pressDir(lang) { return lang === 'vi' ? 'vi/news' : 'news'; }

function newsPage(lang) {
  const T = UI[lang], S = T.sub, d = newsDir(lang), alt = newsDir(other(lang));
  const list = (h, xs) => '<h2>' + esc(h) + '</h2><ul>' + xs.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>';
  const body = '<article class="lesson about news"><nav class="crumbs" aria-label="' + esc(T.breadcrumb) + '"><a href="' + relDir(d, homeDir(lang)) + '">' + esc(T.home) + '</a> › <a href="' + relDir(d, parentsDir(lang)) + '">' + esc(T.parents) + '</a></nav>\n' +
    '<h1 id="sg-h">📬 ' + esc(S.title) + '</h1>\n<p class="lead">' + esc(S.pageLead) + '</p>\n<noscript><p class="soon-note">' + esc(T.noJs) + '</p></noscript>\n' +
    '<div class="sg-link" role="status" aria-live="polite" hidden></div>\n' + signupBox(lang, d, true) +
    '<div class="prose">' + list(S.whatH, S.what) + list(S.promiseH, S.promise) + '</div></article>';
  put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: S.title + ' | ' + site.name, description: S.desc, body, scripts: ['assets/signup.js'],
    jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: T.parents, url: abs(parentsDir(lang)) }, { name: S.title, url: abs(d) }])] }), null);
}

function familyStart(lang, d, dashboard) {
  const vi = lang === 'vi';
  const anchor = vi ? 'chon-lop-cua-con' : 'choose-your-child-39-s-grade';
  const tool = TOOLS && TOOLS.live.find((t) => t.id === 'worksheet-generator');
  const links = grades.map((g) => '<a href="' + relDir(d, gradeDir(lang, g)) + '">' + esc(gName(lang, g)) + '</a>').join('');
  return '<section class="family-start" aria-labelledby="' + anchor + '">' +
    (dashboard ? '<a class="family-jump" href="#pa-app">' + (vi ? 'Xem kết quả và giao bài bằng mã' : 'Use a parent code to see results and set work') + ' <span aria-hidden="true">↓</span></a>' : '') +
    '<h2 id="' + anchor + '">' + (vi ? 'Chọn lớp của con' : 'Choose your child’s grade') + '</h2>' +
    '<p>' + (vi ? 'Mở bài con đang học ở trường. Không cần mã.' : 'Find the lesson your child is studying. No code needed.') + '</p>' +
    '<div class="family-grades">' + links + '</div>' +
    '<div class="family-guide"><h3>' + (vi ? '15 phút học cùng con' : '15 minutes together') + '</h3>' +
    (vi ? '<p><b>5 phút</b> Cùng đọc một ví dụ. Hỏi con “Con sẽ bắt đầu từ đâu?”</p><p><b>10 phút</b> Để con tự làm rồi cùng xem lời giải.</p>'
        : '<p><b>5 min</b> Read an example together. Ask “Where would you start?”</p><p><b>10 min</b> Let your child try, then check the solution together.</p>') +
    '<div class="family-links">' +
    (tool ? '<a class="btn" href="' + relDir(d, toolDir(lang, tool)) + '">' + (vi ? 'Tạo phiếu bài tập' : 'Make a worksheet') + '</a>' : '') +
    '<a href="#' + (vi ? 'kem-con-15-phut-moi-ngay' : 'fifteen-minutes-a-day') + '">' + (vi ? 'Cách kèm con' : 'How to help') + '</a></div></div></section>';
}

// FAQPage data from a "## Câu hỏi thường gặp" / "## Questions parents ask" section written as
// "**Question?** Answer" paragraphs (22/12/2026). Only text that is shown on the page goes into it.
function faqLD(html) {
  const m = /<h2 id="(?:cau-hoi-thuong-gap|questions-parents-ask|frequently-asked-questions|faq)">[\s\S]*?(?=<h2|<\/div>|$)/.exec(html || '');
  if (!m) return null;
  const plain = (t) => t.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
  const qa = [...m[0].matchAll(/<p><strong>([\s\S]*?)<\/strong>([\s\S]*?)<\/p>/g)].map((x) => [plain(x[1]), plain(x[2])]).filter(([q, a]) => /\?$/.test(q) && a);
  if (!qa.length) return null;
  return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
}

function aboutPage(lang, page, dirFn) {
  dirFn = dirFn || aboutDir;
  const T = UI[lang], d = dirFn(lang), alt = dirFn(other(lang));
  const family = dirFn === parentsDir && API_URL;
  const dashboard = family ? '<section id="pa-app" class="pa-panel" data-api="' + esc(API_URL) + '" data-bank="' + relDir(d, teachersDir(lang)) + 'bank/" data-journey="' + relDir(d, journeyDir(lang)) + '" aria-label="' + (lang === 'vi' ? 'Bảng theo dõi của gia đình' : 'Family learning dashboard') + '"><noscript><p>' + esc(T.noJs) + '</p></noscript></section>' : '';
  // N4: the solution of last week's puzzle stays folded until the date in "opens:" (assets/learn.js shows a note before then)
  const gate = (html) => dirFn === puzzleDir && page.meta.opens ? html.replace(/<details class="box box-solution">/g, '<details class="box box-solution pz-sol" data-from="' + esc(page.meta.opens) + '">') : html;
  const body = '<article class="lesson about' + (dirFn === puzzleDir ? ' puzzle' : '') + '"><nav class="crumbs" aria-label="' + esc(T.breadcrumb) + '"><a href="' + relDir(d, homeDir(lang)) + '">' + esc(T.home) + '</a></nav>\n<h1>' + esc(page.meta.title) + '</h1>\n' + (dirFn === parentsDir ? familyStart(lang, d, dashboard) : '') +
    (dirFn === parentsDir || dirFn === aiDir ? '<p class="core-invite">' +
      (dirFn === parentsDir ? spotLink(lang,d,'Cùng con tìm bước sai trong lời giải','Spot the error with your child') :
        spotLink(lang,d,'Thử kiểm tra một lời giải · Tìm bước sai','Check a worked solution · Spot the error')) + '</p>' : '') + dashboard + pageActions(lang, d) + '<div class="prose">\n' + gate(resolveLinks(page.rendered.html, d, lang, 'about')).replace('<p>[[contact]]</p>', () => contactBlock(lang)).replace('<p>[[parent-articles]]</p>', () => parentArticlesBlock(lang, d)) + '\n</div>' + (family ? signupBox(lang, d) : '') + (dirFn === puzzleDir && puzzles ? puzzles.link(lang, d) : '') + '</article>';
  put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: page.meta.seotitle || (page.meta.title + ' | ' + site.name), description: page.meta.description, body, math: !!family || (dirFn === puzzleDir && page.rendered.math > 0),
    styles: dirFn === parentsDir ? ['assets/family.css'] : [], scripts: family ? ['assets/katex/katex.min.js', 'assets/family-paper.js', 'assets/family-topics.js', 'assets/family-plan.js', 'assets/family-recap.js', 'assets/parents.js', 'assets/signup.js'] : dirFn === puzzleDir ? ['assets/learn.js'] : [],
    jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: page.meta.title, url: abs(d) }]), faqLD(page.rendered.html)].filter(Boolean) }), page.modified);
}

/*
 * A history of maths (17/12/2026, owner: "Làm nghiên cứu về lịch sử toán đăng lên web"): one researched article per
 * language, content/<lang>/history-of-maths.md (frontmatter title, seotitle, description, date), with the lesson syntax
 * (:::example, :::story, :::exercise ::hint ::solution) and lesson:<id> links. Pages /vi/lich-su-toan-hoc/ and
 * /history-of-maths/, linked from the "Learn" column of the footer. Every fact carries a source at the end of the article.
 */
const historyLab = require('../assets/history-lab');
const people = require('../data/history-people.json');
const portraits = require('../assets/history-people');
const personDir = (lang, person) => px.join(historyDir(lang), person.id);
const meaningDir = () => px.join(historyDir('vi'), 'y-nghia-cac-buoc-tien');
const relatedIdeas = { 'liu-hui': 'chung-minh', 'al-khwarizmi': 'dai-so', euler: 'cau-truc', 'hoang-tuy': 'viet-nam' };

function portraitShelf(lang, d) {
  const vi=lang==='vi';
  const title=vi?'Gặp '+people.length+' nhà toán học Việt Nam':'Meet '+people.length+' Vietnamese mathematicians';
  const eras=vi?{early:'Thời Lê và Nguyễn',modern:'Thế kỉ XX',today:'Thế kỉ XXI'}:
    {early:'Lê and Nguyễn dynasties',modern:'20th century',today:'21st century'};
  return `<section class="vp-shelf" id="viet-nam"><h3>${title}</h3>` +
    people.map((p,i) => (people[i-1]?.era!==p.era?`<h4>${eras[p.era]}</h4>`:'')+
      `<a href="${relDir(d,personDir(lang,p))}"><span>${String(i+1).padStart(2,'0')}</span><div><strong>${esc(p.name)}</strong><br>${esc(p[lang].title)}<small>${p.tale?(vi?'Thế kỉ XV':'15th century'):p.date} · ${esc(p[lang].game)}</small></div></a>`).join('') + '</section>';
}
const worldPeople = require('../data/history-world.json');
const worldScenes = require('../assets/history-world');
const worldDir = lang => px.join(historyDir(lang),lang==='vi'?'the-gioi':'world');
const worldPersonDir = (lang,p) => px.join(worldDir(lang),p.id);
function worldShelf(lang) {
  const vi=lang==='vi', d=worldDir(lang), parent=historyDir(lang);
  const eras=vi?{ancient:'Thế giới cổ đại',medieval:'Thế kỉ IX–XIII',earlyModern:'Thế kỉ XVII–XVIII',modern:'Thế kỉ XIX–XXI'}:
    {ancient:'The ancient world',medieval:'9th–13th centuries',earlyModern:'17th–18th centuries',modern:'19th–21st centuries'};
  const title=vi?'Chuyện các nhà toán học thế giới':'Stories of world mathematicians';
  const description=vi?'Từ lớp học của Euclid đến đường bay của Katherine Johnson. Chọn một câu chuyện rồi thử làm toán bằng chính đôi tay em.':
    'From Euclid’s classroom to Katherine Johnson’s flight checks. Pick a story and try a puzzle with your own hands.';
  const body=`<article class="lesson about hist-page wp-shelf" data-pagefind-body>
    <nav class="crumbs"><a href="${relDir(d,parent)}">${HIST_TEXT[lang].nav}</a> › ${vi?'Thế giới':'World'}</nav>
    <h1>${title}</h1><p>${description}</p>
    <nav class="ht-menu">${Object.entries(eras).map(([key,label])=>`<a href="#${key}">${label}</a>`).join('')}</nav>`+
    Object.entries(eras).map(([key,label])=>`<section><h2 id="${key}">${label}</h2><div class="wp-grid">`+
      worldPeople.filter(p=>p.era===key).map(p=>`<a class="wp-card" href="${relDir(d,worldPersonDir(lang,p))}">
        ${worldScenes.draw(p.id,p.preview,lang).art}<div><small>${esc(p[lang].date)}</small>
        <strong>${esc(p[lang].name||p.name)}</strong>${esc(p[lang].game)} →</div></a>`).join('')+'</div></section>').join('')+
    `<nav class="ht-menu"><a href="${relDir(d,parent)}#viet-nam">${vi?'Gặp các nhà toán học Việt Nam':'Meet Vietnamese mathematicians'} →</a></nav></article>`;
  put(lang,d,worldDir(other(lang)),shell({lang,dir:d,altDir:worldDir(other(lang)),title:seoTitle(title),
    description,body,styles:['assets/history.css'],jsonld:[crumbLD([{name:UI[lang].home,url:abs(homeDir(lang))},
      {name:HIST_TEXT[lang].nav,url:abs(parent)},{name:title,url:abs(d)}])]}),'2026-12-17');
}

function historyPeople(lang, world=false) {
  const list=world?worldPeople:people, renderer=world?worldScenes:portraits;
  const directory=world?worldPersonDir:personDir;
  const vi = lang==='vi', parent = historyDir(lang), nav = HIST_TEXT[lang].nav;
  list.forEach((p,i) => {
    const story=p[lang], d=directory(lang,p), alt=directory(other(lang),p);
    const back=relDir(d,parent), next=list[(i+1)%list.length];
    const shelf=world?relDir(d,worldDir(lang)):back+"#viet-nam";
    const first=renderer.draw(p.id,0,lang);
    const title=(story.name||p.name)+' · '+story.title;
    const trail=[{name:UI[lang].home,url:abs(homeDir(lang))},{name:nav,url:abs(parent)},
      ...(world?[{name:vi?'Thế giới':'World',url:abs(worldDir(lang))}]:[]),{name:title,url:abs(d)}];
    const body=`<article class="lesson about hist-page vp-page" data-pagefind-body>
      <nav class="crumbs" aria-label="${esc(UI[lang].breadcrumb)}"><a href="${back}">${esc(nav)}</a> › <a href="${shelf}">${world?(vi?'Thế giới':'World'):(vi?'Toán Việt Nam':'Vietnam')}</a></nav>
      <div class="vp-tag">${vi?'Chuyện nhà toán học':'Maths stories'} · ${String(i+1).padStart(2,'0')} / ${list.length} · ${world?story.date:p.tale?(vi?'Thế kỉ XV':'15th century'):p.date}${p.tale?(vi?' · Giai thoại':' · Folk tale'):''}</div>
      <h1>${esc(story.name||p.name)}<span>${esc(story.title)}</span></h1>
      <div class="prose"><p><strong>${esc(story.hook)}</strong></p><p>${esc(story.first)}</p><p>${esc(story.second)}</p></div>
      <section class="vp-play" data-portrait="${p.id}" aria-labelledby="play">
        <h2 id="play">${esc(story.game)}</h2><p>${esc(story.goal)}</p>
        <div class="ht-scene">${first.art}</div>
        <div class="ht-buttons"></div><div class="ht-note" role="status" aria-atomic="true">${esc(first.note)}</div>
        <p class="vp-paper"><b>${vi?'Thử trên giấy':'On paper'}</b> · ${esc(story.paper)}</p>
      </section>
      <details class="hl-reading"><summary>${esc(story.question)}</summary><div>${esc(story.answer)}</div></details>
      <nav class="ht-menu"><a href="${shelf}">← ${vi?'Chọn câu chuyện':'All stories'}</a>
      ${vi ? '<a href="'+relDir(d,meaningDir())+'#bom-'+p.id+'">Chơi cùng Bờm →</a>' : ''}
      ${vi && relatedIdeas[p.id] ? '<a href="'+relDir(d,meaningDir())+'#'+relatedIdeas[p.id]+'">Ý nghĩa của bước tiến này</a>' : ''}
      <a href="${relDir(d,directory(lang,next))}">${vi?'Đọc tiếp':'Next'} · ${esc(next[lang].name||next.name)} →</a></nav>
      <div class="vp-sources"><strong>${vi?'Tư liệu cho câu chuyện':'Story sources'}</strong>
      ${p.sources.map(s=>'<a href="'+esc(s.url)+'">'+esc(s.label)+' ↗</a>').join('')}</div>
      ${pageActions(lang,d)}
    </article>`;
    put(lang,d,alt,shell({lang,dir:d,altDir:alt,title:seoTitle(title),description:story.hook+' '+story.goal,
      body,styles:['assets/history.css'],scripts:[world?'assets/history-world.js':'assets/history-people.js'],jsonld:[crumbLD(trail)]}),'2026-12-17');
  });
}
const HIST_TEXT = {
  vi: { nav: 'Lịch sử Toán học', by: 'Lemonmath', mins: (n) => n + ' phút đọc', type: 'bài đọc lịch sử toán học' },
  en: { nav: 'History of maths', by: 'Lemonmath', mins: (n) => n + ' min read', type: 'history of mathematics reading' }
};
// Each challenge has one lesson link. Index these before rendering lessons so the links work both ways.
const historyLinks = { vi: new Map(), en: new Map() };
function indexHistoryTasks(lang, page) {
  const sections = page.rendered.html.split(/<h2 id="/).slice(1, page.rendered.headings.length + 1);
  for (const [i, heading] of page.rendered.headings.entries()) {
    const lesson = sections[i].match(/href="lesson:([^"]+)"/);
    if (!lesson || historyLinks[lang].has(lesson[1])) fail('history-challenges: expected one distinct lesson for ' + heading.id);
    else historyLinks[lang].set(lesson[1], heading);
  }
}
function historyLessonLink(lang, d, lesson) {
  const task = historyLinks[lang].get(lesson);
  if (!task) return '';
  return '<p class="ai-tip"><a href="' + relDir(d, historyTasksDir(lang)) + '#' + task.id + '">' +
    (lang === 'vi' ? 'Thử thách lịch sử Toán học · ' : 'Maths history challenge · ') + task.html + ' →</a></p>';
}
function historyPage(lang, page, practice = false) {
  if (!practice) { historyPeople(lang); worldShelf(lang); historyPeople(lang,true); }
  const showMeaning = lang === 'vi' && !practice;
  if (showMeaning) {
    const source = path.join(ROOT, 'content', 'vi');
    const pdf = 'toan-hoc-qua-cac-thoi-ky.pdf';
    // a page of its own (no shell): the QR footer for its printed pages is added here (tools/print-footer.js, 20/12/2026)
    const meaningFooter = require('./print-footer').printFooter(abs(meaningDir()), 'vi');
    put(lang, meaningDir(), null, fs.readFileSync(path.join(source, 'history-meaning.html'), 'utf8')
      .replace('</head>', () => '<style>' + meaningFooter.css + '</style></head>').replace(/<\/body>(?![\s\S]*<\/body>)/, () => meaningFooter.html + '</body>'), '2026-12-18');
    fs.copyFileSync(path.join(source, pdf), path.join(OUT, meaningDir(), pdf));
    const stories = 'bom-ke-chuyen-v4';
    fs.cpSync(path.join(source, stories), path.join(OUT, meaningDir(), stories), { recursive: true });
  }
  const dir = practice ? historyTasksDir : historyDir;
  const file = practice ? 'history-challenges.md' : 'history-of-maths.md';
  const T = UI[lang], H = HIST_TEXT[lang], d = dir(lang), alt = dir(other(lang)), r = page.rendered, meta = page.meta;
  const date = meta.date || page.modified;
  const day = (x) => new Date(x + 'T00:00:00Z').toLocaleDateString(LANG[lang].locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  // reading time from the source text, formulas and link addresses left out (rendered formulas are long runs of tags)
  const src = fs.readFileSync(path.join(ROOT, 'content', lang, file), 'utf8').replace(/^---[\s\S]*?\n---\n/, '').split(/\n## (?:Nguồn tham khảo|Sources)\n/)[0];
  const words = src.replace(/\$\$[\s\S]*?\$\$|\$[^$\n]*\$/g, ' ').replace(/\]\([^)]*\)/g, ']').split(/\s+/).filter(Boolean).length;
  const toc = r.headings.length >= 3 ? '<nav class="toc" aria-label="' + esc(T.onThisPage) + '"><p class="toc-title">' + esc(T.onThisPage) + '</p><ol>' + r.headings.map((x) => '<li><a href="#' + x.id + '">' + x.html + '</a></li>').join('') + '</ol></nav>' : '';
  const jump = practice ? '' : '<p class="history-jump"><a href="' + relDir(d, historyTasksDir(lang)) + '">' +
    (lang === 'vi' ? 'Thử sức với 8 bài toán lịch sử' : 'Try 8 maths history challenges') + ' →</a></p>';
  const parent = practice ? '<span aria-hidden="true">›</span><a href="' + relDir(d, historyDir(lang)) + '">' + H.nav + '</a>' : '';
  const intro = practice ? '' : '<nav class="ht-menu">' +
    (showMeaning ? '<a href="' + relDir(d,meaningDir()) + '">Toán học thay đổi cách ta suy nghĩ thế nào? · 13 mô phỏng và 68 màn chơi có lời kể →</a><a href="' + relDir(d,meaningDir()) + '#nha-toan-hoc">Cùng Bờm gặp 29 nhà toán học →</a>' : '') +
    '<a href="' + relDir(d,worldDir(lang)) + '">' +
    worldPeople.length + (lang === 'vi' ? ' chuyện nhà toán học thế giới' : ' world maths stories') +
    ' →</a><a href="#vn-tour">' +
    (lang === 'vi' ? 'Toán Việt Nam · 5 hoạt động' : 'Vietnam · 5 activities') + ' ↓</a><a href="#viet-nam">' +
    (lang === 'vi' ? people.length + ' chuyện nhà toán học Việt Nam' : people.length + ' Vietnamese maths stories') + ' ↓</a></nav>' +
    historyLab.render('g6-add-subtract-fractions', lang);
  const lessonsForTasks = [...historyLinks[lang].keys()];
  let taskIndex = 0;
  const reading = practice ? r.html.replace(/<section class="box box-exercise"/g, start =>
    historyLab.render(lessonsForTasks[taskIndex++], lang) + start) : historyLab.chapters(r.html, lang).replace('<div id="sim-farm">', () => portraitShelf(lang,d) + '<div id="sim-farm">');
  const body = '<article class="lesson about hist-page' + (practice ? ' hist-tasks' : '') + '" data-pagefind-body><nav class="crumbs" aria-label="' + esc(T.breadcrumb) + '"><a href="' + relDir(d, homeDir(lang)) + '">' + esc(T.home) + '</a>' + parent + '</nav>\n' +
    '<h1>' + esc(practice ? meta.title : H.nav) + '</h1>' + intro + '\n<p class="meta">' + esc(H.by) + (date ? ' · <time datetime="' + esc(date) + '">' + esc(day(date)) + '</time>' : '') + ' · ' + esc(H.mins(Math.max(5, Math.round(words / (lang === 'vi' ? 280 : 220)))))  /* Vietnamese counts syllables */ + '</p>\n' +
    jump + pageActions(lang, d) + (practice ? toc : '<details class="hl-toc"><summary>' +
      (lang === 'vi' ? 'Chọn một chặng lịch sử' : 'Choose a stop in history') + '</summary>' + toc + '</details>') + '\n<div class="prose">\n' + resolveLinks(reading, d, lang, 'content/' + lang + '/' + file) + '\n</div></article>';
  const article = { '@context': 'https://schema.org', '@type': 'Article', headline: meta.title, description: meta.description, inLanguage: LANG[lang].htmlLang,
    datePublished: date || undefined, dateModified: page.modified || date || undefined, mainEntityOfPage: abs(d), learningResourceType: practice ? 'Exercise' : H.type,
    author: { '@type': 'Organization', name: site.name, url: site.url }, publisher: { '@type': 'Organization', name: site.name, url: site.url } };
  put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: meta.seotitle || seoTitle(meta.title), description: meta.description, body, ogType: 'article', math: r.math > 0, styles: ['assets/history.css'], scripts: practice ? ['assets/history-lab.js'] : ['assets/history-lab.js', 'assets/history-tour.js'],
    jsonld: [article, crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, ...(practice ? [{ name: H.nav, url: abs(historyDir(lang)) }] : []), { name: meta.title, url: abs(d) }])] }), page.modified || date);
}

/*
 * Articles for parents (13/12/2026): content/<lang>/parent-articles/<id>.md, one file per article with the same <id> in
 * both languages. Frontmatter: title, seotitle, description, slug (the address in that language, under the parents
 * page: /vi/phu-huynh/<slug>/, /parents/<slug>/), order (position in the list), date (YYYY-MM-DD, first published).
 * The parents page lists them where it says [[parent-articles]], together with the printable guide for parents
 * (assets/guides/, made by tools/guide/make_guide.py). Each article ends with the guide and the other articles.
 */
const GUIDE_PDF = { vi: 'assets/guides/cam-nang-dong-hanh-cung-con-hoc-toan.pdf', en: 'assets/guides/parents-guide-to-maths-at-home.pdf' };
const PARENT_ARTICLES = { vi: [], en: [] };
function loadParentArticles() {
  const ids = {};
  LANGS.forEach((lang) => {
    const dir = path.join(ROOT, 'content', lang, 'parent-articles');
    if (!fs.existsSync(dir)) return;
    fs.readdirSync(dir).filter((f) => f.endsWith('.md')).forEach((f) => { (ids[f] = ids[f] || []).push(lang); });
  });
  Object.keys(ids).forEach((f) => {
    if (ids[f].length !== LANGS.length) { fail('content/*/parent-articles/' + f + ': cần có đủ bản ở cả hai ngôn ngữ.'); return; }
    const pages = {};
    LANGS.forEach((lang) => {
      const rel = 'content/' + lang + '/parent-articles/' + f;
      const { meta, body } = parseFront(fs.readFileSync(path.join(ROOT, rel), 'utf8'), rel);
      if (!meta.title || !meta.slug || !/^[a-z0-9-]+$/.test(meta.slug)) { fail(rel + ': cần "title" và "slug" (chữ thường, số, gạch nối).'); return; }
      try {
        pages[lang] = { id: f.replace(/\.md$/, ''), meta, rel, words: body.split(/\s+/).length, order: Number(meta.order) || 99,
          rendered: render(body, { marked, katex, lang, warn: (m) => warn(rel + ': ' + m) }), modified: isoDay(gitDate(rel)) };
      } catch (e) { fail(rel + ': ' + e.message); }
    });
    if (LANGS.every((l) => pages[l])) LANGS.forEach((l) => { pages[l].pair = pages; PARENT_ARTICLES[l].push(pages[l]); });
  });
  LANGS.forEach((l) => PARENT_ARTICLES[l].sort((a, b) => a.order - b.order || a.id.localeCompare(b.id)));
}
const articleDir = (lang, a) => px.join(parentsDir(lang), a.meta.slug);
const PA_TEXT = {
  vi: { listH: 'Bài viết cho bố mẹ', listP: 'Mỗi bài trả lời một câu hỏi bố mẹ hay gặp khi kèm con học Toán, dựa trên nghiên cứu có nguồn rõ ràng.',
    guideH: 'Cẩm nang “Đồng hành cùng con học Toán”', guideP: '4 trang A4, in hai mặt trên 2 tờ giấy: nếp 15 phút mỗi ngày, câu hỏi gợi mở khi con bí bài, lời khen đúng cách, lịch ôn và bảng theo dõi tuần.',
    guideBtn: 'Tải cẩm nang (PDF)', moreH: 'Bố mẹ đọc thêm', back: 'Tất cả bài viết cho bố mẹ', mins: (n) => n + ' phút đọc', by: 'Lemonmath' },
  en: { listH: 'Articles for parents', listP: 'Each article answers one question parents often have when helping with maths at home, built on research with clear sources.',
    guideH: 'The guide “Maths at home with your child”', guideP: '4 A4 pages, two sheets printed on both sides: a 15-minute daily habit, questions to ask when your child is stuck, praise that helps, a review schedule and a weekly tracker.',
    guideBtn: 'Download the guide (PDF)', moreH: 'More for parents', back: 'All articles for parents', mins: (n) => n + ' min read', by: 'Lemonmath' }
};
function guideCard(lang, d) {
  const P = PA_TEXT[lang];
  return '<div class="par-guide"><span class="par-guide-ic" aria-hidden="true">📘</span><div><h3>' + esc(P.guideH) + '</h3><p>' + esc(P.guideP) + '</p>' +
    '<p><a class="btn" href="' + esc(relFile(d, GUIDE_PDF[lang])) + '" download>⬇ ' + esc(P.guideBtn) + '</a></p></div></div>\n';
}
function articleList(lang, d, skip) {
  const P = PA_TEXT[lang];
  return '<ul class="par-list">' + PARENT_ARTICLES[lang].filter((a) => a !== skip).map((a) =>
    '<li><a href="' + relDir(d, articleDir(lang, a)) + '"><b>' + esc(a.meta.title) + '</b><span>' + esc(a.meta.description || '') + '</span><small>' + esc(P.mins(Math.max(3, Math.round(a.words / 220)))) + '</small></a></li>').join('') + '</ul>\n';
}
function parentArticlesBlock(lang, d) {
  const P = PA_TEXT[lang];
  return '<section class="par-articles" id="bai-viet"><h2>' + esc(P.listH) + '</h2><p>' + esc(P.listP) + '</p>' + guideCard(lang, d) + articleList(lang, d) + '</section>';
}
function parentArticlePage(lang, a) {
  const T = UI[lang], P = PA_TEXT[lang], d = articleDir(lang, a), alt = articleDir(other(lang), a.pair[other(lang)]), pd = parentsDir(lang);
  const meta = a.meta, date = meta.date || a.modified;
  const dateText = date ? new Date(date + 'T00:00:00Z').toLocaleDateString(LANG[lang].locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : '';
  const body = '<article class="lesson about par-article"><nav class="crumbs" aria-label="' + esc(T.breadcrumb) + '"><a href="' + relDir(d, homeDir(lang)) + '">' + esc(T.home) + '</a> › <a href="' + relDir(d, pd) + '">' + esc(T.parents) + '</a></nav>\n' +
    '<h1>' + esc(meta.title) + '</h1>\n<p class="par-meta">' + esc(P.by) + (dateText ? ' · ' + esc(dateText) : '') + ' · ' + esc(P.mins(Math.max(3, Math.round(a.words / 220)))) + '</p>\n' + pageActions(lang, d) +
    (a.id === 'why-learn-maths' ? '<p><a class="btn" href="' + relDir(d, whyMaths.dir(lang)) + '">' +
      (lang === 'vi' ? 'Cùng con chọn tình huống theo lớp →' : 'Choose a problem for your child’s grade →') + '</a></p>' : '') +
    '<div class="prose">\n' + resolveLinks(a.rendered.html, d, lang, a.rel) + '\n</div>\n' +
    '<section class="par-more"><h2>' + esc(P.moreH) + '</h2>' + guideCard(lang, d) + articleList(lang, d, a) + '<p><a href="' + relDir(d, pd) + '#bai-viet">← ' + esc(P.back) + '</a></p></section></article>';
  const article = { '@context': 'https://schema.org', '@type': 'Article', headline: meta.title, description: meta.description, inLanguage: LANG[lang].htmlLang,
    datePublished: date || undefined, dateModified: a.modified || date || undefined, mainEntityOfPage: abs(d),
    author: { '@type': 'Organization', name: site.name, url: site.url }, publisher: { '@type': 'Organization', name: site.name, url: site.url } };
  put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: meta.seotitle || (meta.title + ' | ' + site.name), description: meta.description, body, ogType: 'article', math: a.rendered.math > 0,
    jsonld: [article, crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: T.parents, url: abs(pd) }, { name: meta.title, url: abs(d) }])] }), a.modified || date);
}

/*
 * Topic handbooks (cẩm nang chuyên đề, 14/12/2026, owner: "cẩm nang tứ giác, phương trình, dãy số… gồm kiến thức hệ thống,
 * các dạng toán, ví dụ minh họa và bài luyện tập có kèm lời giải", grade by grade). One Markdown file per handbook and
 * language, same file name in both: content/<lang>/handbooks/<id>.md, frontmatter title, slug, grade (1–12), optional
 * chapter (curriculum chapter id, links the handbook from that chapter page and back), order, description.
 * Body uses the lesson syntax (:::definition, :::theorem, :::example, :::warning, :::exercise ::hint ::solution).
 * Pages: /vi/cam-nang/<slug>/ and /handbooks/<slug>/, index /vi/cam-nang/ and /handbooks/ grouped by grade.
 * The printable PDF, when present, is assets/handbooks/<lang>/<id>.pdf (tools/guide/make_handbooks.py).
 */
const HB_DIR = { vi: 'cam-nang', en: 'handbooks' };
const handbooksDir = (lang) => px.join(LANG[lang].prefix, HB_DIR[lang]);
const handbookDir = (lang, h) => px.join(handbooksDir(lang), h.meta.slug);
const HANDBOOKS = { vi: [], en: [] };
/* The list of handbooks, written or planned (data/handbooks.json: [{ id, grade, chapter, vi, en }]); the index shows planned ones as "being written". */
const HB_PLAN = (() => { const f = path.join(ROOT, 'data', 'handbooks.json'); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')).handbooks || [] : []; })();
const HB_TEXT = {
  vi: { nav: 'Cẩm nang chuyên đề', navDesc: 'Kiến thức hệ thống, các dạng toán, bài luyện có lời giải', title: 'Cẩm nang Toán theo chuyên đề',
    lead: 'Mỗi cẩm nang gói trọn một chuyên đề: kiến thức cốt lõi, dạng toán hay gặp, lỗi dễ mắc và bài luyện có lời giải để bạn đọc ngay hoặc in PDF. Hãy tự làm trước khi mở đáp án, vì hiểu sâu một dạng luôn quý hơn lướt qua mười dạng.',
    how: 'Đọc phần cần nhớ, che lời giải và tự thử từng ví dụ, làm hết bài luyện rồi mới đối chiếu. Ghi lại lỗi sai để lần sau tránh.',
    gradeH: (n) => 'Toán lớp ' + n, levels: { primary: 'Tiểu học', middle: 'Trung học cơ sở', high: 'Trung học phổ thông' },
    read: 'Đọc cẩm nang', pdf: 'Tải PDF để in', count: (n, all) => n + '/' + all + ' cẩm nang đã có', soon: 'Đang soạn', all: 'Tất cả cẩm nang', lesson: 'Bài học của chương', review: 'Ôn tập chương',
    chapterLink: 'Cẩm nang chuyên đề', chapterNote: 'kiến thức hệ thống, dạng toán và bài luyện có lời giải', prev: 'Cẩm nang trước', next: 'Cẩm nang tiếp theo',
    meta: (n) => 'Cẩm nang · Toán lớp ' + n, exercises: (n) => n + ' bài luyện tập có lời giải', jump: 'Chọn lớp' },
  en: { nav: 'Topic handbooks', navDesc: 'Key ideas in one place, problem types, practice with solutions', title: 'Maths topic handbooks',
    lead: 'Each handbook covers one topic: the key ideas gathered in one place, the usual problem types with a method and fully worked examples, common mistakes, then practice questions with complete solutions to check your work. Read it online or download the PDF to print.',
    how: 'How to get the most out of it: read the key ideas, cover each worked example and try it yourself, do all the practice before opening the solutions, and keep a notebook of your mistakes.',
    gradeH: (n) => 'Grade ' + n + ' maths', levels: { primary: 'Primary school', middle: 'Lower secondary school', high: 'Upper secondary school' },
    read: 'Read the handbook', pdf: 'Download the PDF', count: (n, all) => n + ' of ' + all + ' handbooks ready', soon: 'Being written', all: 'All handbooks', lesson: 'Lessons of this chapter', review: 'Chapter review',
    chapterLink: 'Topic handbook', chapterNote: 'key ideas, problem types and practice with solutions', prev: 'Previous handbook', next: 'Next handbook',
    meta: (n) => 'Handbook · Grade ' + n + ' maths', exercises: (n) => n + ' practice questions with solutions', jump: 'Choose a grade' }
};
function loadHandbooks() {
  const ids = {};
  LANGS.forEach((lang) => {
    const dir = path.join(ROOT, 'content', lang, 'handbooks');
    if (!fs.existsSync(dir)) return;
    fs.readdirSync(dir).filter((f) => f.endsWith('.md')).forEach((f) => { (ids[f] = ids[f] || []).push(lang); });
  });
  const chapters = new Map([].concat(...grades.map((g) => g.chapters)).map((c) => [c.id, c]));
  Object.keys(ids).forEach((f) => {
    if (ids[f].length !== LANGS.length) { fail('content/*/handbooks/' + f + ': cần có đủ bản ở cả hai ngôn ngữ.'); return; }
    const pages = {};
    LANGS.forEach((lang) => {
      const rel = 'content/' + lang + '/handbooks/' + f;
      const { meta, body } = parseFront(fs.readFileSync(path.join(ROOT, rel), 'utf8'), rel);
      const grade = grades.find((g) => String(g.n) === String(meta.grade));
      if (!meta.title || !meta.slug || !/^[a-z0-9-]+$/.test(meta.slug)) { fail(rel + ': cần "title" và "slug" (chữ thường, số, gạch nối).'); return; }
      if (!grade) { fail(rel + ': "grade" phải là một lớp có trong data/curriculum.json (1–12).'); return; }
      const chIds = [meta.chapter].concat(String(meta.chapters || '').replace(/[\[\]"']/g, '').split(/[\s,]+/)).filter((c, k, a) => c && a.indexOf(c) === k);
      const badCh = chIds.find((c) => !chapters.has(c));
      if (badCh) { fail(rel + ': chương "' + badCh + '" (chapter/chapters) không có trong data/curriculum.json.'); return; }
      const id = f.replace(/\.md$/, ''), pdf = 'assets/handbooks/' + lang + '/' + id + '.pdf';
      try {
        const rendered = render(body, { marked, katex, lang, warn: (m) => warn(rel + ': ' + m) });
        pages[lang] = { id, meta, rel, grade, chapter: chIds.length ? chapters.get(chIds[0]) : null, chapters: chIds.map((c) => chapters.get(c)), order: Number(meta.order) || 99, rendered,
          exercises: (body.match(/^:::exercise\b/gm) || []).length, pdf: fs.existsSync(path.join(ROOT, pdf)) ? pdf : '', modified: isoDay(gitDate(rel)) };
      } catch (e) { fail(rel + ': ' + e.message); }
    });
    if (LANGS.every((l) => pages[l])) LANGS.forEach((l) => { pages[l].pair = pages; HANDBOOKS[l].push(pages[l]); });
  });
  const planAt = (id) => { const k = HB_PLAN.findIndex((p) => p.id === id); return k < 0 ? 1e6 : k; };
  LANGS.forEach((l) => HANDBOOKS[l].sort((a, b) => a.grade.n - b.grade.n || planAt(a.id) - planAt(b.id) || a.order - b.order || a.id.localeCompare(b.id)));
  HB_PLAN.forEach((p) => { if (!grades.some((g) => String(g.n) === String(p.grade)) || (p.chapter && !chapters.has(p.chapter)) || !p.vi || !p.en) fail('data/handbooks.json: mục ' + p.id + ' cần grade, vi, en và chapter có thật.'); });
}
const hbGradeId = (lang, n) => (lang === 'vi' ? 'lop-' : 'grade-') + n;
/* "📘 Topic handbook" links on a chapter page (chapterPage) */
function chapterHandbookLinks(lang, d, ch) {
  const H = HB_TEXT[lang], list = HANDBOOKS[lang].filter((h) => h.chapters.includes(ch));
  return list.map((h) => '<p class="pack-link hb-link"><a href="' + relDir(d, handbookDir(lang, h)) + '">📘 ' + esc(H.chapterLink + ': ' + h.meta.title) + '</a> <small>' + esc(H.chapterNote) + '</small></p>\n').join('');
}
function handbookCard(lang, d, h) {
  const H = HB_TEXT[lang];
  if (h.planned) return '<li class="hb-card hb-soon"><span class="hb-main"><b>' + esc(h.title) + '</b><small>' + esc(H.soon) + '</small></span></li>';
  return '<li class="hb-card"><a class="hb-main" href="' + relDir(d, handbookDir(lang, h)) + '"><b>' + esc(h.meta.title) + '</b><span>' + esc(h.meta.description || '') + '</span>' +
    (h.exercises ? '<small>' + esc(H.exercises(h.exercises)) + '</small>' : '') + '</a>' +
    (h.pdf ? '<a class="hb-pdf" href="' + esc(relFile(d, h.pdf)) + '" download>⬇ PDF</a>' : '') + '</li>';
}
function handbooksHub(lang) {
  const T = UI[lang], H = HB_TEXT[lang], d = handbooksDir(lang), alt = handbooksDir(other(lang));
  // every handbook of the plan, in its order, then any written handbook the plan does not list yet
  const byGrade = grades.filter((g) => !g.exam).map((g) => {
    const plan = HB_PLAN.filter((p) => String(p.grade) === String(g.n));
    const written = HANDBOOKS[lang].filter((h) => h.grade === g);
    const list = plan.map((p) => written.find((h) => h.id === p.id) || { planned: true, title: p[lang] }).concat(written.filter((h) => !plan.some((p) => p.id === h.id)));
    return { g, list, done: written.length };
  }).filter((x) => x.list.length);
  const jump = '<nav class="hb-jump" aria-label="' + esc(H.jump) + '">' + byGrade.map((x) => '<a href="#' + hbGradeId(lang, x.g.n) + '">' + esc(gName(lang, x.g)) + '</a>').join('') + '</nav>\n';
  let lastLevel = '';
  const sections = byGrade.map((x) => {
    const head = x.g.level !== lastLevel ? '<h2 class="hb-level">' + esc(H.levels[x.g.level] || '') + '</h2>\n' : '';
    lastLevel = x.g.level;
    return head + '<section class="hb-grade" id="' + hbGradeId(lang, x.g.n) + '"><h3>' + esc(H.gradeH(x.g.n)) + ' <small>' + esc(H.count(x.done, x.list.length)) + '</small></h3><ul class="hb-list">' +
      x.list.map((h) => handbookCard(lang, d, h)).join('') + '</ul></section>\n';
  }).join('');
  const body = '<article class="lesson about hb-hub"><nav class="crumbs" aria-label="' + esc(T.breadcrumb) + '"><a href="' + relDir(d, homeDir(lang)) + '">' + esc(T.home) + '</a></nav>\n' +
    '<h1>📘 ' + esc(H.title) + '</h1>\n<p class="lead">' + esc(H.lead) + '</p>\n<p class="hb-how">' + esc(H.how) + '</p>\n' + jump + sections + '</article>';
  put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: seoTitle(H.title), description: clip(H.lead, 160), body, styles: ['assets/handbooks.css'],
    jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: H.title, url: abs(d) }])] }), maxDay(HANDBOOKS[lang].map((h) => h.modified).concat(isoDay(gitDate('data/handbooks.json')))));
}
function handbookPage(lang, h) {
  const T = UI[lang], H = HB_TEXT[lang], d = handbookDir(lang, h), alt = handbookDir(other(lang), h.pair[other(lang)]), hub = handbooksDir(lang), g = h.grade, r = h.rendered;
  const same = HANDBOOKS[lang].filter((x) => x.grade === g), i = same.indexOf(h), prev = same[i - 1], next = same[i + 1];
  const toc = r.headings.length >= 3 ? '<nav class="toc" aria-label="' + esc(T.onThisPage) + '"><p class="toc-title">' + esc(T.onThisPage) + '</p><ol>' + r.headings.map((x) => '<li><a href="#' + x.id + '">' + x.html + '</a></li>').join('') + '</ol></nav>' : '';
  const ch = h.chapter;
  const related = ch ? '<p class="hb-related"><a href="' + relDir(d, chapterDir(lang, ch)) + '">📚 ' + esc(H.lesson) + ': ' + esc(ch[lang]) + '</a>' +
    (hasReview(ch) ? ' <a href="' + relDir(d, reviewDir(lang, ch)) + '">📝 ' + esc(H.review) + '</a>' : '') + '</p>\n' : '';
  const pager = '<nav class="pager" aria-label="' + esc(H.all) + '">\n' +
    (prev ? '<a class="pager-prev" href="' + relDir(d, handbookDir(lang, prev)) + '"><small>← ' + esc(H.prev) + '</small><span>' + esc(prev.meta.title) + '</span></a>' : '<span></span>') + '\n' +
    (next ? '<a class="pager-next" href="' + relDir(d, handbookDir(lang, next)) + '"><small>' + esc(H.next) + ' →</small><span>' + esc(next.meta.title) + '</span></a>'
      : '<a class="pager-next" href="' + relDir(d, hub) + '#' + hbGradeId(lang, g.n) + '"><small>' + esc(T.end) + '</small><span>' + esc(H.all) + '</span></a>') + '\n</nav>';
  const date = h.modified ? ' · ' + esc(T.updated) + ' <time datetime="' + h.modified + '">' + new Date(h.modified + 'T00:00:00Z').toLocaleDateString(LANG[lang].locale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }) + '</time>' : '';
  const body = '<article class="lesson hb-page" data-pagefind-body>\n<nav class="crumbs" aria-label="' + esc(T.breadcrumb) + '"><a href="' + relDir(d, homeDir(lang)) + '">' + esc(T.home) + '</a><span aria-hidden="true">›</span><a href="' + relDir(d, hub) + '">' + esc(H.title) + '</a><span aria-hidden="true">›</span><a href="' + relDir(d, hub) + '#' + hbGradeId(lang, g.n) + '">' + esc(gName(lang, g)) + '</a></nav>\n' +
    '<h1>' + esc(h.meta.title) + '</h1>\n<p class="meta">' + esc(H.meta(g.n)) + date + '</p>\n' +
    pageActions(lang, d, { before: h.pdf ? '<a class="btn" href="' + esc(relFile(d, h.pdf)) + '" download>⬇ ' + esc(H.pdf) + '</a> ' : '' }) + related + toc + '\n' +
    '<div class="prose">\n' + resolveLinks(r.html, d, lang, h.rel) + '\n</div>\n' + (ch ? levelPractice(lang, d, ch) : '') + '</article>\n' + pager;
  const learning = { '@context': 'https://schema.org', '@type': 'LearningResource', name: h.meta.title, description: h.meta.description, url: abs(d), inLanguage: LANG[lang].htmlLang,
    learningResourceType: lang === 'vi' ? 'cẩm nang chuyên đề' : 'topic handbook', educationalLevel: gName(lang, g), author: { '@type': 'Organization', name: site.name, url: site.url + '/' } };
  if (h.modified) learning.dateModified = h.modified;
  Object.assign(learning, { publisher: { '@type': 'Organization', '@id': site.url + '/#organization', name: site.name, url: site.url + '/' },
    isAccessibleForFree: true, license: 'https://creativecommons.org/licenses/by-nc/4.0/' });   // GEO/AEO, 22/12/2026
  if (ADDED[h.rel] && (!h.modified || ADDED[h.rel] <= h.modified)) learning.datePublished = ADDED[h.rel];
  put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: seoTitle(h.meta.seotitle || (lang === 'vi' ? 'Cẩm nang Toán lớp ' + g.n + ': ' + h.meta.title : 'Grade ' + g.n + ' maths handbook: ' + h.meta.title)), description: h.meta.description, ogType: 'article', body,  // "Cẩm nang" keeps the title apart from the chapter page of the same name (22/12/2026)
    math: r.math > 0, level: g.level, styles: ['assets/handbooks.css'],
    jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: H.title, url: abs(hub) }, { name: h.meta.title, url: abs(d) }]), learning] }), h.modified);
}

/*
 * Teachers' corner: a test builder fed by a question bank, and a class score analyser (assets/teacher.js).
 * The bank is every :::quiz question of the lessons (real exam papers are left out: they belong to their schools).
 * Formulas stay as TeX inside <span class="tex"> and are drawn in the browser, which keeps the files small.
 * bank/<grade>.json (lesson questions) is also read by My classes, the Arena and the live class page, so it keeps its
 * shape and size. The Vietnamese test builder adds the questions of the Ngân hàng câu hỏi page (exam papers, outlines,
 * revision sheets of grades 6–12; tools/question-bank.js teacherBankItems) from bank/nh/: <grade>.json lists every
 * chapter and lesson with questions from either source (i = lesson number in the builder, b = its number in
 * bank/<grade>.json or -1, f = 1 when the chapter has a file) and the source documents (src); bank/nh/<grade>-<chapter>.json
 * holds that chapter's questions, so a live class test only makes students download the chapters it uses.
 */
const BANK_FIXED = /\b(cả|both|all of|none of|neither|either|above)\b|[A-D]\s*(và|and|hoặc|or|,)\s*[A-D]\b|đáp án|phương án|(ý|câu|khẳng định) trên|option/i;
const CONTEXT_WORDS = /câu (hỏi )?(trên|trước|\d)|(ở|nói|kể|nêu) trên|(bảng|hình|mẫu số liệu|dữ liệu|đề bài|bài toán) (ở )?(trên|trước)|previous|preceding|above|earlier|question \d|same (data|table|situation)/i;
// A lesson question taken out of its lesson (teacher bank, practice, arena, journey check) must not lean on another
// question nor on a chart, table or figure that only the lesson shows ("theo biểu đồ trên", "như hình vẽ" without a
// picture in the question itself; tools/figure-rules.js, 09/12/2026). Same .test() shape as the old regular expression.
const BANK_CONTEXT = { test: (q) => CONTEXT_WORDS.test(q) || !!missingFigure(q) };
const PRACTICE_COUNTS = { vi: new Map(), en: new Map() }, BANK_TOTALS = {};
/* Practice by level for one chapter (13/12/2026): links into the self-paced practice tool, opened on this chapter and level. */
/* One link from the end of a lesson to practice on its whole chapter (14/12/2026), when the chapter has enough questions. */
/* Ôn thêm (21/12/2026, chủ dự án chọn "Ôn thêm theo bài học"): for each lesson, the few places to go back to when a
 * question goes wrong: the lesson itself, the chapter's handbook, 10 more questions of this lesson in Luyện toán
 * (?lesson=) and the library document with the most questions of this lesson. Shown under "Em sai vì đâu?" and at the
 * end of a lesson, in the review of Luyện toán / Ôn trộn and in the mistakes notebook. Data only: no new pages.
 * LESSON_PRACTICE is filled by writeBank, LESSON_DOC by bankExtra, both before the lesson pages are written. */
const LESSON_PRACTICE = { vi: new Map(), en: new Map() }, LESSON_DOC = new Map();
const ON_THEM = {
  vi: { label: 'Ôn thêm:', end: 'Ôn thêm bài này:', know: 'Đọc lại phần kiến thức', lesson: 'Xem lại bài', hb: 'Cẩm nang', more: (n) => 'Luyện thêm ' + n + ' câu bài này', doc: 'Tài liệu' },
  en: { label: 'Review more:', end: 'Review this lesson:', know: 'Reread the key ideas', lesson: 'Back to the lesson', hb: 'Handbook', more: (n) => 'Practise ' + n + ' more from this lesson', doc: 'Document' }
};
function onThem(lang, ls) {
  const g = ls.grade;
  if (g.exam) return null;
  const key = 'g' + g.n + '/' + ls.id;
  const hb = HANDBOOKS[lang].find((h) => h.chapters.includes(ls.chapter));
  const tool = TOOLS && TOOLS.live.find((t) => t.id === 'math-practice');
  const n = LESSON_PRACTICE[lang].get(key) || 0;
  const doc = LESSON_DOC.get(key) && documentByCode(LESSON_DOC.get(key), lang);
  return {
    t: ls.content[lang].meta.title, dir: lessonDir(lang, ls),
    hb: hb ? [hb.meta.title, handbookDir(lang, hb)] : null,
    pr: tool && n >= 5 ? [toolDir(lang, tool), '?grade=g' + g.n + '&lesson=' + encodeURIComponent(ls.id), Math.min(10, n)] : null,
    doc: doc ? [doc.title, doc.href] : null
  };
}
/* the same, with site-root addresses, for the JSON files read by Luyện toán and the mistakes notebook */
function onThemData(lang, ls) {
  const o = onThem(lang, ls);
  if (!o) return null;
  const out = { u: '/' + o.dir + '/' };
  if (o.hb) out.hb = [o.hb[0], '/' + o.hb[1] + '/'];
  if (o.pr) out.pr = ['/' + o.pr[0] + '/' + o.pr[1], o.pr[2]];
  if (o.doc) out.doc = o.doc;
  return out;
}
/* the links as HTML for the page at d; know = the anchor of the lesson's first part, on the lesson page itself */
function onThemLinks(lang, d, o, know) {
  const O = ON_THEM[lang], a = (href, text) => '<a href="' + esc(href) + '">' + text + '</a>';
  return [
    know ? a('#' + know, '📖 ' + esc(O.know)) : '',
    o.pr ? a(relDir(d, o.pr[0]) + o.pr[1], '🎯 ' + esc(O.more(o.pr[2]))) : '',
    o.hb ? a(relDir(d, o.hb[1]), '📘 ' + esc(O.hb + ': ' + o.hb[0])) : '',
    o.doc ? a(o.doc[1], '📄 <span lang="vi">' + esc(o.doc[0]) + '</span>' + (lang === 'en' ? ' <small>(in Vietnamese)</small>' : '')) : ''
  ].filter(Boolean);
}

function chapterPracticeLink(lang, d, ch) {
  const tool = TOOLS && TOOLS.live.find((t) => t.id === 'math-practice');
  const n = ch && !ch.grade.exam && PRACTICE_COUNTS[lang].get('g' + ch.grade.n + '/' + ch.id);
  if (!tool || !n || n.all < 5) return '';
  return ' <a class="jr-link" href="' + relDir(d, toolDir(lang, tool)) + '?grade=g' + ch.grade.n + '&chapter=' + encodeURIComponent(ch.id) + '">🎯 ' + esc(UI[lang].review.practiceShort) + '</a>';
}
function levelPractice(lang, d, ch, cls) {
  const tool = TOOLS && TOOLS.live.find((t) => t.id === 'math-practice');
  const n = !ch.grade.exam && PRACTICE_COUNTS[lang].get('g' + ch.grade.n + '/' + ch.id);
  if (!tool || !n || n.all < 5) return '';
  const R = UI[lang].review, base = relDir(d, toolDir(lang, tool)) + '?grade=g' + ch.grade.n + '&chapter=' + encodeURIComponent(ch.id);
  const links = ['NB', 'TH', 'VD', 'VDC'].filter((lv) => n[lv] >= 3).map((lv, i) =>
    '<a class="lp-level lp-' + lv.toLowerCase() + '" href="' + base + '&level=' + lv + '"><b>' + esc(R.levels[lv]) + '</b><span>' + esc(R.count(n[lv])) + '</span></a>');
  links.push('<a class="lp-level lp-all" href="' + base + '"><b>' + esc(R.allLevels) + '</b><span>' + esc(R.count(n.all)) + '</span></a>');
  return '<section class="level-practice' + (cls ? ' ' + cls : '') + '" aria-labelledby="lp-' + ch.id + '"><h2 id="lp-' + ch.id + '">' + esc(R.practiceH) + '</h2><p>' + esc(R.practiceLead) + '</p><div class="lp-grid">' + links.join('') + '</div></section>\n';
}
function writeBank(lang, questionBank) {
  const dir = teachersDir(lang);
  const extra = questionBank ? { ...teacherBankItems(questionBank, BANK_FIXED), titles: questionBank.papers,
    books: require('./book-questions').chapters(questionBank.questions, lang, questionBank.books) } : null, used = new Set();
  const fake = { renderToString: (tex, o) => '<span class="tex"' + (o && o.displayMode ? ' data-d="1"' : '') + '>' + esc(tex) + '</span>' };
  const uid = { n: 9000 };
  const md = (t, where) => resolveLinks(render(t, { marked, katex: fake, lang, uid, warn: () => {} }).html, dir, lang, where + ' (ngân hàng câu hỏi)').trim();
  const one = (t, where) => { const h = md(t, where); return /^<p>[\s\S]*<\/p>$/.test(h) && h.indexOf('<p>', 3) === -1 ? h.slice(3, -4) : h; };
  // A word such as "above" can describe height or refer to another exercise.
  // Use published quiz IDs for English school lessons, keeping old live-test
  // positions readable and appending newly eligible questions at the end.
  const published = lang === 'en' && questionBank ? require('./question-bank').lessonQuizIds(questionBank) : null;
  const index = [];
  tracks.forEach((g) => {
    const out = { name: gName(lang, g), chapters: [], items: [] }, baseOf = new Map();
    const added = [], align = published && !g.exam;
    let li = 0;
    g.chapters.forEach((ch) => {
      const rows = [];
      ch.lessons.forEach((ls) => {
        const C = ls.content[lang];
        if (C.meta.type === 'paper' || C.meta.textlang) return;
        const n = { mc: 0, tf: 0, sa: 0 };
        const re = /^:::quiz[ \t]*[^\n]*\n([\s\S]*?)^:::[ \t]*$/gm;
        let m, number = 0;
        while ((m = re.exec(C.body))) {
          // A/B rounds may rely on a table outside the quiz. Keep the pair in its lesson.
          const quiz = parseQuiz(m[1]);
          if (/^:::quiz[ \t]+retry[ \t]*$/m.test(m[0])) { number += quiz.length; continue; }
          quiz.forEach((it) => {
            number++;
            if (!it.key || !it.q || (it.type !== 'sa' && it.opts.length !== 4)) return;
            if (it.type === 'sa' && /[|/]/.test(it.key)) return; // a fraction answer: only the lesson page can mark it
            const previouslyIncluded = !BANK_CONTEXT.test(it.q);
            const selectable = align ? published.delete('g' + g.n + '/' + ls.id + '#cau-' + number) : previouslyIncluded;
            if (!selectable && !previouslyIncluded) return;
            try {
              const row = { l: li, y: it.type, q: md(it.q, C.rel), k: it.key, e: it.expl ? md(it.expl, C.rel) : '' };
              if (it.type !== 'sa') row.o = it.opts.map((o) => one(it.type === 'mc' ? o.replace(/\.\s*$/, '') : o, C.rel));
              if (it.type === 'mc') { row.c = optCols(it.opts); if (it.opts.some((o) => BANK_FIXED.test(o))) row.x = 1; }
              if (it.lv.length) row.v = it.type === 'tf' ? it.lv : it.lv[0]; // cognitive level(s): NB, TH, VD, VDC
              if (!selectable) { row.legacy = true; row.l = -1; }
              (previouslyIncluded ? out.items : added).push(row);
              if (selectable) n[it.type]++;
            } catch (e) { warn(C.rel + ': bỏ qua một câu khi lập ngân hàng câu hỏi (' + e.message + ').'); }
          });
        }
        if (n.mc + n.tf + n.sa) { baseOf.set(ls.id, li); rows.push({ i: li, id: ls.id, t: C.meta.title, n: [n.mc, n.tf, n.sa] }); li++; }
      });
      if (rows.length) out.chapters.push({ id: ch.id, t: ch[lang], lessons: rows });
    });
    out.items.push(...added);
    const key = g.exam ? g.id : 'g' + g.n;
    const extended = extra && !g.exam ? bankExtra(g, key, out.name, baseOf, extra, used, lang, dir) : null;
    const nh = extended?.total || 0;
    if (!out.items.length && !nh) return;
    fs.mkdirSync(path.join(OUT, dir, 'bank'), { recursive: true });
    const json = JSON.stringify(out);
    fs.writeFileSync(path.join(OUT, dir, 'bank', key + '.json'), json);
    if (!g.exam) {
      const practiceDir = path.join(OUT, dir, 'bank', 'practice');
      fs.mkdirSync(practiceDir, { recursive: true });
      const practice = practiceBank(out, extended, BANK_CONTEXT);
      // Ôn thêm (21/12/2026): count the questions of each lesson, then give each lesson its review links (o)
      practice.chapters.forEach((pc) => pc.lessons.forEach((pl) => { if (pl.id) LESSON_PRACTICE[lang].set(key + '/' + pl.id, new Set(pl.items.map((it) => it.id)).size); }));
      practice.chapters.forEach((pc) => pc.lessons.forEach((pl) => {
        const ls = pl.id && lessons.find((x) => x.grade === g && x.id === pl.id), o = ls && onThemData(lang, ls);
        if (o) pl.o = o;
      }));
      // Hints and "why this option is wrong" written by hand (data/hints/), in a file of their own: only a grade that has them asks for it
      const answers = new Map();
      practice.chapters.forEach((pc) => pc.lessons.forEach((pl) => pl.items.forEach((it) => {
        const row = (it.file === 'base' ? out.items : extended.files.find(([n]) => String(n) === it.file)[1])[it.at];
        if (row.y === 'mc') answers.set(it.key, row.k);
      })));
      const written = authoredHints(lang, key, answers, warn);
      if (written) { practice.hints = true; fs.writeFileSync(path.join(practiceDir, key + '-hints.json'), JSON.stringify(written)); }
      fs.writeFileSync(path.join(practiceDir, key + '.json'), JSON.stringify(practice));
      practice.chapters.forEach((pc) => {
        const seen = new Map();
        pc.lessons.forEach((pl) => pl.items.forEach((it) => { if (!seen.has(it.id)) seen.set(it.id, it.level); }));
        const n = { NB: 0, TH: 0, VD: 0, VDC: 0, all: seen.size };
        seen.forEach((lv) => { if (lv in n) n[lv]++; });
        PRACTICE_COUNTS[lang].set(key + '/' + pc.id, n);
      });
    }
    // a teacher's tool downloads the whole file of a grade: past 1 MB it is time to split it by chapter or serve it from D1 (stage 2)
    if (lang === 'vi' && Buffer.byteLength(json) > 1048576) warn('ngân hàng câu hỏi ' + key + '.json nặng ' + (Buffer.byteLength(json) / 1048576).toFixed(1) + ' MB (trên 1 MB): nên chia theo chương hoặc đưa vào D1.');
    index.push({ id: key, name: out.name, n: out.items.filter(it => !it.legacy).length, ...(nh ? { nh } : {}), ...(g.exam ? { exam: true } : {}) });
  });
  if (extra) {
    const left = [...extra.byLesson.keys()].filter((k) => !used.has(k));
    if (left.length) warn('Ngân hàng câu hỏi: ' + left.length + ' bài học không có trong mục lục, câu của các bài này chưa vào công cụ tạo đề (' + left.slice(0, 5).join(', ') + ').');
    if (extra.skipped) console.log('Công cụ tạo đề: bỏ qua ' + extra.skipped + ' câu của Ngân hàng câu hỏi thiếu phương án hoặc đáp án đọc được.');
  }
  fs.mkdirSync(path.join(OUT, dir, 'bank'), { recursive: true });
  fs.writeFileSync(path.join(OUT, dir, 'bank', 'index.json'), JSON.stringify(index));
  if (published?.size) throw Error('Unmatched English lesson questions: ' + [...published].slice(0, 10).join(', '));
  const school = index.filter(g => !g.exam);
  if (questionBank) {
    const byGrade = new Map();
    for (const q of questionBank.questions) byGrade.set('g' + q.grade, (byGrade.get('g' + q.grade) || 0) + 1);
    for (const g of school) {
      const size = g.n + (g.nh || 0);
      if (size !== byGrade.get(g.id)) throw Error('Số câu tạo đề ' + g.id + ' (' + size + ') khác ngân hàng (' + byGrade.get(g.id) + ')');
      byGrade.delete(g.id);
    }
    if (byGrade.size) throw Error('Thiếu lớp trong công cụ tạo đề: ' + [...byGrade.keys()].join(', '));
  }
  return { n: school.reduce((a, b) => a + b.n, 0), nh: school.reduce((a, b) => a + (b.nh || 0), 0) };
}

/* bank/nh/ for one grade (see above); keep the index and rows for the practice index */
function bankExtra(g, key, name, baseOf, extra, used, lang, dir) {
  const idx = { name, chapters: [], src: [] }, srcAt = new Map(), files = [];
  let ui = 0, total = 0;
  g.chapters.concat(extra.books.filter(ch => ch.grade === g.n)).forEach((ch) => {
    const lessons = [], items = [];
    ch.lessons.forEach((ls) => {
      const C = ls.content[lang], id = 'g' + g.n + '/' + ls.id;
      const b = baseOf.has(ls.id) ? baseOf.get(ls.id) : -1, mine = extra.byLesson.get(id) || [];
      if (b < 0 && !mine.length) return;
      used.add(id);
      if (!LESSON_DOC.has(id)) {   // Ôn thêm: the library document with the most questions of this lesson
        const per = new Map();
        mine.forEach((it) => { const code = (/^\/d\/([a-z0-9]+)/.exec(it.h || '') || [])[1] || it.s; if (code && documentByCode(code, lang)) per.set(code, (per.get(code) || 0) + 1); });
        const best = [...per].sort((a, b) => b[1] - a[1])[0];
        if (best && best[1] >= 3) LESSON_DOC.set(id, best[0]);
      }
      mine.forEach((it) => {
        if (!srcAt.has(it.s)) { srcAt.set(it.s, idx.src.length); idx.src.push(extra.titles[it.s] || it.s); }
        const item = key === 'g10' ? require('./practice-steps')(it, ls.id, lang) : it;
        items.push({ ...item, l: ui, s: srcAt.get(it.s) });
      });
      lessons.push({ i: ui, id: ls.id, t: C.meta.title, b });
      ui++;
    });
    if (!lessons.length) return;
    const row = { id: ch.id, t: ch[lang], lessons };
    if (items.length) { row.f = 1; files.push([idx.chapters.length, items]); total += items.length; }
    idx.chapters.push(row);
  });
  if (!total) return null;
  const nhDir = path.join(OUT, dir, 'bank', 'nh');
  fs.mkdirSync(nhDir, { recursive: true });
  files.forEach(([ci, items]) => {
    // Older links, parents and worksheets use the original full chapter and offsets.
    const json = JSON.stringify({ items });
    fs.writeFileSync(path.join(nhDir, key + '-' + ci + '.json'), json);
  });
  fs.writeFileSync(path.join(nhDir, key + '.json'), JSON.stringify(idx));
  const practiceFiles = require('./practice-parts')(files, (part, json) => {
    fs.writeFileSync(path.join(nhDir, key + '-' + part + '.json'), json);
  });
  return { idx, files: practiceFiles, total };
}

// a few maths tools on the home page, so they are easy to find (owner's request, 01/12/2026)
const HOME_TOOLS = ['graphing-calculator', 'fraction-calculator', 'variation-table', 'probability-simulator'];
const TEACH_TOOLS = ['whiteboard', 'worksheet-generator', 'graph-paper-generator', 'variation-table', 'equation-editor', 'classroom-timer', 'random-name-picker', 'random-group-maker'];
function toolsHome(lang, d) {
  if (!TOOLS || !TOOLS.live.length) return '';
  const T = UI[lang], list = HOME_TOOLS.map((id) => TOOLS.live.find((t) => t.id === id)).filter(Boolean);
  return '<section class="tl-home" aria-labelledby="tlh-h"><h2 id="tlh-h">' + esc(T.tlHomeH) + '</h2><p class="lead">' + esc(T.tlHomeLead) + '</p><div class="tl-home-grid">' +
    list.map((t) => '<a class="tl-home-tile" href="' + relDir(d, toolDir(lang, t)) + '"><span aria-hidden="true">' + esc(t.icon) + '</span><b>' + esc((t.nameShort || t.name)[lang]) + '</b></a>').join('') +
    '</div><p class="tl-home-all"><a class="btn btn-outline" href="' + relDir(d, toolsDir(lang)) + '">' + esc(T.tlHomeAll(TOOLS.live.length)) + ' →</a></p></section>\n';
}
/* The parts of the Maths Teaching Assistant (owner's request, 01/12/2026: the teachers' page and the "Teachers" menu must
   show its parts). Same list for the top menu, the phone menu and the cards at the top of the page; hash = a place on the page. */
const TEACH_LIVE = {};   // id of the "run a test live" heading in content/<lang>/teachers.md (filled in main)
function teachParts(lang) {
  const P = UI[lang].teachParts, td = teachersDir(lang);
  return [
    { k: 'home', icon: '🧑‍🏫', dir: td, hash: '' },
    { k: 'test', icon: '📝', dir: td, hash: '#tq-app' },
    LIVE_DB ? { k: 'live', icon: '📲', dir: td, hash: '#' + (TEACH_LIVE[lang] || 'tq-app') } : null,
    { k: 'scores', icon: '📊', dir: td, hash: '#sc-app' },
    API_URL ? { k: 'classes', icon: '🏫', dir: classroomDir(lang), hash: '' } : null,
    { k: 'bank', icon: '🗂️', dir: questionBankDir(lang), hash: '' },
    TOOLS ? { k: 'tools', icon: '🧰', dir: td, hash: '#teach-tools' } : null
  ].filter(Boolean).map((x) => Object.assign(x, { name: P[x.k][0], desc: P[x.k][1], badge: P[x.k][2] || '' }));
}
function toolsChips(lang, d, ids, label, id) {
  if (!TOOLS) return '';
  const list = ids.map((id) => TOOLS.live.find((t) => t.id === id)).filter(Boolean);
  return list.length ? '<p class="tl-chips"' + (id ? ' id="' + id + '"' : '') + '><b>' + esc(label) + '</b> ' + list.map((t) => '<a href="' + relDir(d, toolDir(lang, t)) + '"><span aria-hidden="true">' + esc(t.icon) + '</span> ' + esc((t.nameShort || t.name)[lang]) + '</a>').join('') + '</p>\n' : '';
}

/* The printable chapter packs by grade on the Teachers page (13/12/2026, owner's request): one closed <details> per grade. */
function packIndex(lang, d) {
  const R = UI[lang].review;
  const rows = tracks.filter((g) => !g.exam && g.status === 'full').map((g) => {
    const chs = g.chapters.filter((c) => c.pack && c.pack[lang]);
    if (!chs.length) return '';
    return '<details class="pk-grade"><summary>' + esc(gName(lang, g)) + ' <small>' + esc(R.packCount(chs.length)) + '</small></summary><ol class="pk-list">' +
      chs.map((c) => '<li><a href="' + relDir(d, packDir(lang, c)) + '">' + esc(UI[lang].chapterN(c.number) + ': ' + c[lang]) + '</a> <a class="pk-review" href="' + relDir(d, reviewDir(lang, c)) + '">' + esc(R.short) + '</a></li>').join('') +
      '</ol></details>';
  }).filter(Boolean);
  if (!rows.length) return '';
  return '<section class="pack-index" id="' + (lang === 'vi' ? 'goi-in' : 'print-packs') + '" aria-labelledby="pk-h"><h2 id="pk-h">🖨 ' + esc(R.packIndexH) + '</h2><p>' + esc(R.packIndexLead) + '</p>' + rows.join('\n') + '</section>\n';
}
function teacherTasks(lang, d, packs) {
  const vi = lang === 'vi';
  const parts = teachParts(lang);
  const tool = TOOLS && TOOLS.live.find((t) => t.id === 'worksheet-generator');
  const tasks = [
    ['test', 'Soạn đề kiểm tra', 'Create a test'],
    ['classes', 'Giao bài cho lớp', 'Set classwork'],
    ['sheet', 'Tự tạo phiếu', 'Make a worksheet', tool && relDir(d, toolDir(lang, tool))],
    ['packs', 'Gói in có sẵn', 'Ready-to-print packs', packs && (vi ? '#goi-in' : '#print-packs')],
    ['live', 'Cả lớp làm bài trực tiếp', 'Run a live test'],
    ['scores', 'Phân tích điểm lớp', 'Analyse class scores'],
    ['bank', 'Ngân hàng đề', 'Question bank'],
    ['tools', 'Công cụ khác', 'More tools']
  ];
  const links = tasks.map(([key, label, english, url]) => {
    const part = parts.find((p) => p.k === key);
    if (!part && !url) return '';
    const href = url || (part.dir === d ? '' : relDir(d, part.dir)) + part.hash;
    const style = key === 'test' ? ' tp-main' : key === 'classes' ? ' tp-class' : '';
    return '<a class="tp-card' + style + '" href="' + href + '">' + esc(vi ? label : english) + '</a>';
  });
  return '<nav class="teach-parts" id="teach-all" tabindex="-1" aria-labelledby="tp-h"><h2 id="tp-h">' + (vi ? 'Thầy cô muốn làm gì?' : 'What would you like to do?') +
    '</h2><div class="tp-grid">' + links.join('') + '</div></nav>';
}

function teachersPage(lang, page, questionBank) {
  const T = UI[lang], d = teachersDir(lang), alt = teachersDir(other(lang));
  const total = BANK_TOTALS[lang] || writeBank(lang, questionBank);
  const packs = packIndex(lang, d);
  const body = '<article class="lesson about teach"><nav class="crumbs" aria-label="' + esc(T.breadcrumb) + '"><a href="' + relDir(d, homeDir(lang)) + '">' + esc(T.home) + '</a></nav>\n<h1>' + esc(page.meta.title) + '</h1>\n' +
    (page.meta.subtitle ? '<p class="teach-sub">' + esc(page.meta.subtitle) + '</p>\n' : '') +   // the line under the title (owner's wording, 01/12/2026: "Trợ lý Giảng dạy Toán")
    '<noscript><p class="soon-note">' + esc(T.noJs) + '</p></noscript>\n' +
    teacherTasks(lang, d, packs) +
    '<p class="core-invite">' + spotLink(lang,d,'Tìm bước sai · Gửi liên kết hoặc in phiếu đầu giờ','Spot the error · Share or print a lesson starter') + '</p>' +
    coreSkills.link(lang, null, relDir(d, coreSkills.dir(lang))) +
    '<section id="tq-app" class="tool" data-bank="bank/" data-public="' + questionBank.questions.length + '" data-total="' + total.n + '" data-nh="' + total.nh + '"' + (API_URL ? ' data-api="' + esc(API_URL) + '"' : '') +
    (LIVE_DB ? ' data-live="' + esc(LIVE_DB) + '" data-join="' + esc(abs(joinDir(lang))) + '"' : '') + ' hidden></section>\n' +
    (LIVE_DB ? '<template id="lv-qr">' + qrSvg(abs(joinDir(lang))) + '</template>\n' : '') +
    '<section id="sc-app" class="tool" hidden></section>\n' +
    toolsChips(lang, d, TEACH_TOOLS.filter((id) => id !== 'worksheet-generator'), T.tlTeach, 'teach-tools') +
    packs +
    (API_URL ? '<p>' + esc(T.teachClassLead) + ' <a href="' + relDir(d, classroomDir(lang)) + '#/dang-ki">' + esc(T.teachClassSignup) + '</a></p>\n' : '') +
    (API_URL ? '<p class="sg-teach">📬 <a href="' + relDir(d, newsDir(lang)) + '">' + esc(T.sub.h) + '</a></p>\n' : '') +
    '<div class="prose">\n' + resolveLinks(page.rendered.html, d, lang, 'teachers') + '\n</div></article>\n<div id="tq-out" hidden></div>';
  put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: page.meta.seotitle || page.meta.title + ' | ' + site.name, description: page.meta.description, body, math: true, scripts: ['assets/katex/katex.min.js', 'assets/paper.js', 'assets/question-pick.js', 'assets/teacher.js'],
    jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: page.meta.title, url: abs(d) }])] }), page.modified);
}

/* The page students open on their phones to join a live class test (assets/live.js). */
function joinPage(lang) {
  const T = UI[lang], d = joinDir(lang), alt = joinDir(other(lang));
  const body = '<article class="lesson about join"><h1>' + esc(T.joinTitle) + '</h1>\n<noscript><p class="soon-note">' + esc(T.noJs) + '</p></noscript>\n' +
    '<div id="jn-app" data-db="' + esc(LIVE_DB) + '" data-arena="' + relDir(d, arenaDir(lang)) + '" data-bank-en="' + relDir(d, teachersDir('en')) + 'bank/" data-bank-vi="' + relDir(d, teachersDir('vi')) + 'bank/" hidden></div></article>';
  put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: T.joinTitle + ' | ' + site.name, description: T.joinDesc, body, math: true, noindex: true, scripts: ['assets/katex/katex.min.js', 'assets/short-answer.js', 'assets/live.js'] }), null, true);
}

/* My classes: teacher accounts, classes, homework with a time window, results (assets/classroom.js). */
function classroomPage(lang) {
  const T = UI[lang], d = classroomDir(lang), alt = classroomDir(other(lang));
  const body = '<article class="lesson about teach"><nav class="crumbs" aria-label="' + esc(T.breadcrumb) + '"><a href="' + relDir(d, homeDir(lang)) + '">' + esc(T.home) + '</a> › <a href="' + relDir(d, teachersDir(lang)) + '">' + esc(T.teachers) + '</a></nav>\n<h1>' + esc(T.crTitle) + '</h1>\n' +
    '<p class="lead">' + esc(T.crDesc) + '</p>\n<noscript><p class="soon-note">' + esc(T.noJs) + '</p></noscript>\n' +
    '<p><a href="' + relDir(d, studentResultsDir(lang)) + '">' + esc(T.studentResults) + '</a></p>\n' +
    '<div id="cr-app" data-api="' + esc(API_URL) + '" data-bank="' + relDir(d, teachersDir(lang)) + 'bank/" data-hw="' + esc(abs(homeworkDir(lang))) + '" data-sc="' + relDir(d, teachersDir(lang)) + '" hidden></div>\n' +
    '<template id="cr-qr">' + qrSvg(abs(homeworkDir(lang))) + '</template></article>';
  put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: T.crTitle + ' | ' + site.name, description: T.crDesc, body, math: true, scripts: ['assets/katex/katex.min.js', 'assets/paper.js', 'assets/student-report.js', 'assets/ink.js', 'assets/vec-arrows.js', 'assets/classroom-own.js', 'assets/question-pick.js', 'assets/teacher.js', 'assets/classroom.js'],
    jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: T.teachers, url: abs(teachersDir(lang)) }, { name: T.crTitle, url: abs(d) }])] }), null);
}

/* Homework set in My classes, done on the students' phones (assets/hw.js). */
function homeworkPage(lang) {
  const T = UI[lang], d = homeworkDir(lang), alt = homeworkDir(other(lang));
  const body = '<article class="lesson about join"><h1 id="hw-title" tabindex="-1">' + esc(T.hwTitle) + '</h1>\n<noscript><p class="soon-note">' + esc(T.noJs) + '</p></noscript>\n' +
    '<div id="hw-app" data-api="' + esc(API_URL) + '" data-home="' + relDir(d, homeDir(lang)) + '" data-journey="' + relDir(d, journeyDir(lang)) + '" hidden></div>\n' +
    '<p class="hw-results-link"><a href="' + relDir(d, studentResultsDir(lang)) + '">' + esc(T.studentResults) + '</a></p></article>';
  put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: T.hwTitle + ' | ' + site.name, description: T.hwDesc, body, math: true, noindex: true, scripts: ['assets/katex/katex.min.js', 'assets/short-answer.js', 'assets/classwork-priority.js', 'assets/ink.js', 'assets/vec-arrows.js', 'assets/hw.js'] }), null, true);
}

function studentResultsPage(lang) {
  const T = UI[lang], d = studentResultsDir(lang), alt = studentResultsDir(other(lang));
  const body = '<article class="lesson about"><h1>' + esc(T.studentResults) + '</h1>\n<noscript><p class="soon-note">' +
    esc(T.noJs) + '</p></noscript>\n<div id="cr-app" data-api="' + esc(API_URL) + '" data-hw="' + relDir(d, homeworkDir(lang)) + '" data-student-report hidden></div></article>';
  put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: T.studentResults + ' | ' + site.name,
    description: T.studentResultsDesc, body, noindex: true, scripts: ['assets/student-report.js', 'assets/vec-arrows.js', 'assets/classroom.js'] }), null, true);
}

/* "My progress": the student's journey, worked out in the browser from what this browser kept (assets/journey.js).
   lessons.json lists every track in order, so the page can say what comes next and how far each chapter is done. */
function journeyPage(lang) {
  const T = UI[lang], d = journeyDir(lang), alt = journeyDir(other(lang));
  const makeWorksheet = TOOLS?.live.find((tool) => tool.id === 'worksheet-generator');
  const roots = dropboxRoots(lang);
  const examPages = new Set(dropboxPages(lang, roots).filter((page) => page.section === 'exam').map((page) => page.dir));
  const diagnostic = {};
  for (const grade of grades) {
    const forms = journeyDiagnostic(grade, lang, BANK_CONTEXT, (text) =>
      render(text, { marked, katex, lang, inline: true }).html.trim());
    if (!forms) continue;
    const id = 'g' + grade.n;
    const exam = ['kiem-tra-hoc-ki', 'de-luyen'].map((category) =>
      px.join(roots.exam, category, 'lop-' + grade.n)).find((dir) => examPages.has(dir));
    diagnostic[id] = {
      url: 'diagnostic/' + id + '.json',
      papers: relDir(d, exam || (makeWorksheet ? toolDir(lang, makeWorksheet) : roots.exam)),
      makePaper: !exam && !!makeWorksheet
    };
    fs.mkdirSync(path.join(OUT, d, 'diagnostic'), { recursive: true });
    fs.writeFileSync(path.join(OUT, d, diagnostic[id].url), JSON.stringify(forms));
  }
  const data = { tracks: tracks.filter((g) => !otherOnly(lang, g) && g.chapters.some((c) => c.lessons.length)).map((g) => ({
    id: g.exam ? g.id : 'g' + g.n, name: gName(lang, g), exam: !!g.exam, url: relDir(d, gradeDir(lang, g)),
    ch: g.chapters.filter((c) => c.lessons.length).map((c) => ({ id: c.id, n: c.number, t: c[lang], url: relDir(d, chapterDir(lang, c)),
      ls: c.lessons.map((ls) => { const o = onThemData(lang, ls); return [ls.id, ls.content[lang].meta.title, relDir(d, lessonDir(lang, ls)), ls.content[lang].practiceCount].concat(o && (o.hb || o.pr || o.doc) ? [o] : []); }) }))
  })), diagnostic };
  fs.mkdirSync(path.join(OUT, d), { recursive: true });
  fs.writeFileSync(path.join(OUT, d, 'lessons.json'), JSON.stringify(data));
  const body = '<article class="lesson about journey"><h1>' + esc(T.jrTitle) + '</h1>\n<p class="lead">' + esc(T.jrLead) + '</p>\n<p class="jr-more">🏟️ <a href="' + relDir(d, arenaDir(lang)) + '">' + esc(T.arTitle) + '</a>' + (API_URL ? ' · 👥 <a href="' + relDir(d, groupsDir(lang)) + '">' + esc(T.grTitle) + '</a>' : '') + '</p>\n<noscript><p class="soon-note">' + esc(T.noJs) + '</p></noscript>\n' +
    (API_URL ? '<section id="jr-family" class="pa-panel" hidden></section>\n' : '') +
    '<section class="jr-sec jr-planner" id="jr-planner" aria-labelledby="jr-plan-title" hidden></section>\n' +
    '<section id="aha-book" class="jr-sec aha-book" hidden></section>\n' +   // T12 (Đợt 2): the lines the learner wrote at the end of lessons (assets/learn.js)
    '<div id="jr-app" data-api="' + esc(API_URL) + '" data-home="' + relDir(d, homeDir(lang)) + '" data-parents="' + relDir(d, parentsDir(lang)) +
    '" data-mocks="' + relDir(d, px.join(examBankDir(lang), 'de-thi-thu')) + '#lich-su"' +
    (API_URL ? ' data-classwork="' + relDir(d, homeworkDir(lang)) + '"' : '') + ' hidden></div></article>';
  put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: T.jrTitle + ' | ' + site.name, description: T.jrDesc, body, math: true, noindex: true,
    styles: API_URL ? ['assets/family.css'] : [],
    scripts: API_URL ? ['assets/katex/katex.min.js', 'assets/family-paper.js', 'assets/family-journey.js', 'assets/vietnam-mock-history.js', 'assets/student-report.js', 'assets/classwork-priority.js', 'assets/journey-planner.js', 'assets/mistakes.js', 'assets/plan.js', 'assets/week-note.js', 'assets/journey.js', 'assets/learn.js'] : ['assets/journey-planner.js', 'assets/mistakes.js', 'assets/plan.js', 'assets/week-note.js', 'assets/journey.js', 'assets/learn.js'] }), null, true);
}

/* A small box on the students' page for the 6-digit code of a live test (26/12/2026, owner: "ô nổi nhỏ, gọn, tinh tế 'Nhập mã bài
   kiểm tra của bạn' ở trong mục học sinh"; it was on the home page for a day and made the first screen busier). The join page opens
   with the code filled in and asks only for the name. */
/* The test-code box sits small at the end of the page: most learners practise on their own and never need it
   (28/12/2026, chủ dự án: "nhỏ gọn và ở cuối mục học sinh"). */
function codeBox(lang, d) {
  const vi = lang === 'vi', ph = vi ? 'Mã 6 số' : '6-digit code', label = vi ? 'Thầy cô cho mã bài kiểm tra?' : 'Got a test code from your teacher?';
  return '<div class="in-code-row"><span id="in-code-l">' + esc(label) + '</span><form class="in-code" action="' + relDir(d, joinDir(lang)) + '" method="get" aria-labelledby="in-code-l">' +
    '<input name="m" inputmode="numeric" autocomplete="off" maxlength="7" required pattern="\\s*[0-9]{3}\\s?[0-9]{3}\\s*" placeholder="' + esc(ph) + '" aria-label="' + esc(vi ? 'Nhập mã bài kiểm tra' : 'Enter your test code') + '">' +
    '<button type="submit" aria-label="' + esc(vi ? 'Vào bài' : 'Join') + '" title="' + esc(vi ? 'Vào bài' : 'Join') + '"><span aria-hidden="true">→</span></button></form></div>';
}
function insightPage(lang) {
  const d = insightDir(lang), alt = insightDir(other(lang)), copy = INSIGHT[lang];
  const body = `<article class="insight">
    <header class="in-hero">
      <div class="in-intro"><h1>${esc(copy.headline)}</h1><p>${lang === 'vi' ? 'Chọn lớp để nhận bài gợi ý hoặc tự chọn chủ đề.' : 'Choose a grade for suggested practice or pick a topic.'}</p></div>
      <div class="in-art" aria-hidden="true"><div class="in-orbit"></div><span class="in-formula">y = x²</span><span class="in-pi">π</span><span class="in-sqrt">√</span><span class="in-spark">✧</span></div>
    </header>
    <noscript><p>${esc(UI[lang].noJs)} <a href="${relDir(d, homeDir(lang))}">${esc(UI[lang].home)}</a></p></noscript>
    <div id="insight-app" data-bank="${relDir(d, teachersDir(lang))}bank/" data-api="${esc(API_URL)}"></div>
    ${LIVE_DB ? codeBox(lang, d) : ''}
  </article>`;
  put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: copy.name + ' | ' + site.name,
    description: copy.desc, body, wide: true, math: true, styles: ['assets/insight.css'],
    scripts: ['assets/katex/katex.min.js', 'assets/short-answer.js', 'assets/tools/hint-steps.js', 'assets/insight-core.js', 'assets/insight.js'] }), null);
}

/* Lemon Arena: quick maths games, today's challenge, rooms with friends (assets/arena.js). Rooms use the live-class
   Firebase database (LIVE_DB); without it the page still works on its own. The page sits at the same depth as the
   teachers' corner, so the question bank's relative links work the same here. */
function arenaPage(lang) {
  const T = UI[lang], d = arenaDir(lang), alt = arenaDir(other(lang));
  const body = '<article class="lesson about arena"><h1>' + esc(T.arTitle) + '</h1>\n<p class="lead">' + esc(T.arLead) + '</p>\n<noscript><p class="soon-note">' + esc(T.noJs) + '</p></noscript>\n' +
    '<div id="ar-app" data-db="' + esc(LIVE_DB) + '" data-api="' + esc(API_URL) + '" data-bank="' + relDir(d, teachersDir(lang)) + 'bank/" data-groups="' + (API_URL ? relDir(d, groupsDir(lang)) : '') + '" data-join="' + (LIVE_DB ? relDir(d, joinDir(lang)) : '') + '" hidden></div>\n' +
    '<template id="ar-qr">' + qrSvg(abs(d)) + '</template></article>';
  put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: T.arSeo || T.arTitle + ' | ' + site.name, description: T.arDesc, body, math: true, scripts: ['assets/katex/katex.min.js', 'assets/arena.js'],
    jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: T.arTitle, url: abs(d) }])] }), null);
}

/* Lemon Calculator, full size: the same calculator as the round button, mounted in the page (assets/calc.js finds #lmc-page). */
function calcPage(lang) {
  const T = UI[lang], d = calcDir(lang), alt = calcDir(other(lang));
  const body = '<article class="lesson about calc-page"><h1>' + esc(T.calcTitle) + '</h1>\n<p class="lead">' + esc(T.calcLead) + '</p>\n<noscript><p class="soon-note">' + esc(T.noJs) + '</p></noscript>\n' +
    '<div id="lmc-page" hidden></div>\n<h2>' + esc(T.calcAboutH) + '</h2>\n<p>' + esc(T.calcAbout) + '</p>\n<h2>' + esc(T.calcHowH) + '</h2>\n<ul>' + T.calcHow.map((x) => '<li>' + x + '</li>').join('') + '</ul>\n<p class="soon-note">' + esc(T.calcNote) + '</p></article>';
  put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: T.calcTitle + ' | ' + site.name, description: T.calcDesc, body, scripts: ['assets/calc.js'],
    jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: T.calcTitle, url: abs(d) }])] }), null);
}

/* Study groups: a weekly goal for a group of friends, cheers, today's challenge (assets/groups.js, API /v1/groups/*). */
function groupsPage(lang) {
  const T = UI[lang], d = groupsDir(lang), alt = groupsDir(other(lang));
  const body = '<article class="lesson about groups"><h1>' + esc(T.grTitle) + '</h1>\n<p class="lead">' + esc(T.grLead) + '</p>\n<noscript><p class="soon-note">' + esc(T.noJs) + '</p></noscript>\n' +
    '<div id="gr-app" data-arena="' + relDir(d, arenaDir(lang)) + '" data-privacy="' + relDir(d, privacyDir(lang)) + '" data-journey="' + relDir(d, journeyDir(lang)) + '" hidden></div></article>';
  put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: T.grTitle + ' | ' + site.name, description: T.grDesc, body, scripts: ['assets/groups.js'],
    jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: T.grTitle, url: abs(d) }])] }), null);
}

/* ------------------------------------------------------------------ */
/* LemonMath Tools (26/11/2026): the hub /tools/ (vi: /vi/tien-ich/) and one page per live tool.            */
/* Registry: data/tools.json. Guide under each tool: content/<lang>/tools/<id>.md (optional).               */
/* Scripts: assets/tools/core.js (shared: fair random, class lists, saving on the device, fullscreen, sound) */
/* and assets/tools/<id>.js, loaded only on that tool's page. Plan and rules: giao-viec/TIEN-ICH.md.         */
/* ------------------------------------------------------------------ */
const TOOLS = (function () {
  const file = path.join(ROOT, 'data', 'tools.json');
  if (!fs.existsSync(file)) return null;
  let reg;
  try { reg = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { fail('data/tools.json: ' + e.message); return null; }
  const cats = reg.categories || [], all = reg.tools || [], seen = {};
  all.forEach((t) => {
    const who = 'data/tools.json, tiện ích "' + t.id + '"';
    if (!ID_RE.test(t.id || '')) fail(who + ': id không hợp lệ.');
    if (seen[t.id]) fail(who + ': trùng id.');
    seen[t.id] = true;
    if (!cats.some((c) => c.id === t.cat)) fail(who + ': danh mục "' + t.cat + '" không có trong "categories".');
    LANGS.forEach((l) => { if (!t.name || !t.name[l] || !t.short || !t.short[l]) fail(who + ': thiếu "name" hoặc "short" bản ' + l + '.'); });
    if (t.status !== 'live') return;
    LANGS.forEach((l) => { if (!t.slug || !ID_RE.test(t.slug[l] || '')) fail(who + ': thiếu "slug" bản ' + l + ' (chữ thường, số, gạch ngang).'); });
    if (!fs.existsSync(path.join(ROOT, 'assets', 'tools', t.id + '.js'))) fail(who + ': thiếu file assets/tools/' + t.id + '.js.');
    (t.related || []).forEach((r) => { if (!all.some((x) => x.id === r)) fail(who + ': "related" trỏ tới tiện ích không có "' + r + '".'); });
    (t.deps || []).forEach((f) => { if (!/^assets\/[\w\/.-]+\.js$/.test(f) || (f !== 'assets/katex/katex.min.js' && !fs.existsSync(path.join(ROOT, f)))) fail(who + ': "deps" có file không tồn tại "' + f + '".'); });
  });
  return { cats, all, live: all.filter((t) => t.status === 'live') };
})();
const NEW_DAYS = 14; // a tool shows the "New" badge for this many days after "added" (45 until 17/12/2026: every tool wore it)

function toolCard(lang, d, t) {
  const T = UI[lang], c = TOOLS.cats.find((x) => x.id === t.cat);
  const kw = [t.name[lang], t.short[lang], c.name[lang]].concat((t.kw && t.kw[lang]) || []).join(' ');
  const fresh = t.added && Date.now() - Date.parse(t.added) < NEW_DAYS * 864e5;
  return '<article class="tl-card" data-id="' + t.id + '" data-cat="' + t.cat + '" data-kw="' + esc(kw) + '"><span class="tl-ico" aria-hidden="true">' + esc(t.icon) + '</span>' +
    '<div class="tl-body"><h3><a href="' + relDir(d, toolDir(lang, t)) + '">' + esc(t.name[lang]) + '</a>' + (fresh ? ' <span class="tl-new">' + esc(T.tlNew) + '</span>' : '') + '</h3>' +
    '<p>' + esc(t.short[lang]) + '</p><span class="tl-cat">' + esc(c.icon + ' ' + c.name[lang]) + '</span></div>' +
    '<button type="button" class="tl-star" aria-pressed="false" aria-label="' + esc(T.tlFavAdd + ': ' + t.name[lang]) + '" hidden>☆</button></article>';
}

function toolsHubPage(lang) {
  const T = UI[lang], d = toolsDir(lang), alt = toolsDir(other(lang));
  const live = TOOLS.live, soon = TOOLS.all.filter((t) => t.status !== 'live');
  const chips = '<div class="tl-chips" role="group" aria-label="' + esc(T.tlFilter) + '" hidden><button type="button" class="tl-chip" data-cat="" aria-pressed="true">' + esc(T.tlAll) + ' <span>' + live.length + '</span></button>' +
    TOOLS.cats.map((c) => { const n = live.filter((t) => t.cat === c.id).length; return n ? '<button type="button" class="tl-chip" data-cat="' + c.id + '" aria-pressed="false">' + esc(c.icon + ' ' + c.name[lang]) + ' <span>' + n + '</span></button>' : ''; }).join('') + '</div>';
  const sections = TOOLS.cats.map((c) => {
    const ts = live.filter((t) => t.cat === c.id);
    return ts.length ? '<section class="tl-sec tl-catsec" data-cat="' + c.id + '" aria-labelledby="tl-c-' + c.id + '"><h2 id="tl-c-' + c.id + '">' + esc(c.icon + ' ' + c.name[lang]) + '</h2><p class="tl-catdesc">' + esc(c.desc[lang]) + '</p><div class="tl-grid">' + ts.map((t) => toolCard(lang, d, t)).join('') + '</div></section>' : '';
  }).join('\n');
  const body = '<article class="lesson about tl-hub"><nav class="crumbs" aria-label="' + esc(T.breadcrumb) + '"><a href="' + relDir(d, homeDir(lang)) + '">' + esc(T.home) + '</a></nav>\n' +
    '<h1>' + esc(T.tlTitle) + '</h1>\n<p class="lead">' + esc(T.tlLead) + '</p>\n<p class="tl-motto">' + T.tlMotto.map((x) => esc(x)).join(' <span aria-hidden="true">·</span> ') + '</p>\n' +
    '<div class="tl-find" hidden><label class="sr" for="tl-q">' + esc(T.tlSearch) + '</label>' + icon('search', 18) + '<input id="tl-q" type="search" placeholder="' + esc(T.tlSearchPh) + '" autocomplete="off"></div>\n' + chips + '\n' +
    '<section id="tl-favs" class="tl-sec" hidden><h2>⭐ ' + esc(T.tlFavs) + '</h2><div class="tl-grid"></div></section>\n' +
    '<section id="tl-recent" class="tl-sec" hidden><h2>🕘 ' + esc(T.tlRecent) + '</h2><div class="tl-grid"></div></section>\n' +
    '<div id="tl-all">\n' + sections + '\n</div>\n<p id="tl-none" class="tl-none" hidden>' + esc(T.tlNone) + '</p>\n' +
    (soon.length ? '<section class="tl-sec tl-soon"><h2>🛠 ' + esc(T.tlSoon) + '</h2><ul>' + soon.map((t) => '<li><span aria-hidden="true">' + esc(t.icon) + '</span> <b>' + esc(t.name[lang]) + '</b>: ' + esc(t.short[lang]) + '</li>').join('') + '</ul>' +
      '<p>' + esc(T.tlIdea) + ' <a href="' + relDir(d, contactDir(lang)) + '">' + esc(T.tlIdeaLink) + '</a></p></section>\n' : '') +
    '<p class="tl-privacy">🔒 ' + esc(T.tlPrivacy) + ' <button type="button" class="tl-clear" data-scope="" hidden>' + esc(T.tlClearAll) + '</button></p>\n</article>';
  put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: seoTitle(T.tlTitle), description: T.tlDesc, body, wide: true, styles: ['assets/tools/tools.css'], scripts: ['assets/tools/core.js', 'assets/tools/hub.js'],
    jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: T.tlTitle, url: abs(d) }]),
      { '@context': 'https://schema.org', '@type': 'ItemList', name: T.tlTitle, itemListElement: live.map((t, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(toolDir(lang, t)), name: t.name[lang] })) }] }), isoDay(gitDate('data/tools.json')));
}

/* Dẫn link và nhúng (21/12/2026): every tool page offers a ready link to copy and an <iframe> code, so teachers can
   put the tool on a school site, a blog or a class page. The embed address is the tool's own address + "?embed=1":
   TOOL_EMBED_SWITCH (an inline script that runs before the page paints) then hides the site's menus, footer and guide
   and shows only the tool and one plain credit link back to its page. The credit link is the tool's name and
   "Lemonmath", never keywords: Google treats keyword links spread through widgets as link spam. The canonical tag
   still points at the page without "?embed=1", so search engines see one page. */
const TOOL_EMBED_SWITCH = '<script>if(/[?&]embed=1(&|$)/.test(location.search)){document.documentElement.classList.add("tl-embed");' +
  'var b=document.createElement("base");b.target="_blank";document.head.appendChild(b)}</script>';
function toolShare(lang, t, d) {
  const url = abs(d), name = t.name[lang];
  const S = lang === 'vi'
    ? { h: 'Dẫn link hoặc nhúng công cụ này', p: 'Thầy cô cứ thoải mái dẫn link hoặc đặt công cụ này lên trang web của trường, blog hay trang lớp học. Công cụ vẫn miễn phí và không cần đăng nhập.',
        link: 'Link để dẫn', embed: 'Mã nhúng (dán vào trang web)', copy: 'Chép', note: 'Mã nhúng hiện công cụ gọn trong khung, kèm một dòng ghi nguồn về trang này.' }
    : { h: 'Link to or embed this tool', p: 'You are welcome to link to this tool or put it on your school website, blog or class page. It stays free, with no sign-in.',
        link: 'Link', embed: 'Embed code (paste into your page)', copy: 'Copy', note: 'The embed code shows just the tool in a frame, with one credit line linking back to this page.' };
  const linkHtml = '<a href="' + url + '">' + name + ' · Lemonmath</a>';
  const frame = '<iframe src="' + url + '?embed=1" title="' + name + ' · Lemonmath" width="100%" height="760" style="border:0;max-width:960px" loading="lazy"></iframe>\n' +
    '<p><a href="' + url + '">' + name + ' · Lemonmath</a></p>';
  const row = (id, label, val, rows) => '<label class="tl-share-l" for="' + id + '">' + esc(label) + '</label><div class="tl-share-row"><textarea id="' + id + '" class="tl-share-code" rows="' + rows + '" readonly spellcheck="false">' + esc(val) + '</textarea>' +
    '<button type="button" class="btn btn-outline btn-sm tl-share-copy" data-for="' + id + '">' + esc(S.copy) + '</button></div>';
  return '<details class="tl-sec tl-share" data-nosnippet><summary>🔗 ' + esc(S.h) + '</summary><p class="tl-help">' + esc(S.p) + '</p>' +
    row('tl-share-link', S.link, linkHtml, 2) + row('tl-share-embed', S.embed, frame, 4) + '<p class="tl-help">' + esc(S.note) + '</p></details>\n';
}
/* Dùng cho chương trình nào? (22/12/2026): a short, honest list of the parts of the Vietnamese and other curricula a tool
   serves (data/tools.json "learn"), with links to the topic index, the Common Core page and "find your level". The same
   lines go into the page's structured data as schema.org educationalAlignment, so search engines can tell which
   curricula and grades the tool is for. Tools for running a lesson (audience: teacher) make no curriculum claims.
   No star ratings are written: the site has no real reviews to show. */
const LEARN_SYS = {
  vn: { vi: 'Việt Nam (Chương trình GDPT 2018)', en: 'Vietnam (2018 national curriculum)', fw: 'Chương trình giáo dục phổ thông 2018 – môn Toán (Việt Nam)' },
  us: { vi: 'Mỹ (Common Core)', en: 'United States (Common Core)', fw: 'Common Core State Standards for Mathematics' },
  ap: { vi: 'Mỹ (AP, College Board)', en: 'United States (AP, College Board)', fw: 'AP Calculus AB/BC (College Board)' },
  uk: { vi: 'Anh (National Curriculum, GCSE, A-level)', en: 'England (National Curriculum, GCSE, A-level)', fw: 'National Curriculum in England, GCSE and A-level Mathematics' },
  igcse: { vi: 'Cambridge IGCSE', en: 'Cambridge IGCSE', fw: 'Cambridge IGCSE Mathematics (0580)' },
  ib: { vi: 'Tú tài quốc tế IB', en: 'International Baccalaureate (IB)', fw: 'International Baccalaureate (IB) Mathematics' },
};
function toolLearn(lang, t) {
  const L = t.learn;
  if (!L) return null;
  const topics = (L.topics || []).map((en) => world.topicInfo(ROOT, en, lessons)).filter(Boolean);
  let from = L.grades ? L.grades[0] : 0, to = L.grades ? L.grades[1] : 0;
  topics.forEach((x) => { if (x.from && (!from || x.from < from)) from = x.from; if (x.to > to) to = x.to; });
  return { topics, from, to, core: L.core, align: L.align || [] };
}
function toolLearnHtml(lang, t, d) {
  const x = toolLearn(lang, t);
  if (!x) return '';
  const vi = lang === 'vi', U = UI[lang];
  const S = vi ? { h: '📚 Dùng cho phần nào của chương trình?', grades: (a, b) => (a === b ? 'Phù hợp lớp ' + a : 'Phù hợp từ lớp ' + a + ' đến lớp ' + b) + ' theo chương trình Việt Nam.',
      topics: 'Bài học cùng chủ đề:', core: 'Đối chiếu chuẩn Common Core', level: 'Học ở nước khác? Tìm lớp phù hợp' }
    : { h: '📚 Which part of the curriculum is it for?', grades: (a, b) => (a === b ? 'Fits Grade ' + a : 'Fits Grades ' + a + ' to ' + b) + ' of the Vietnamese curriculum that Lemonmath follows.',
      topics: 'Lessons on the same topic:', core: 'Compare with the Common Core standards', level: 'Studying in another country? Find your level' };
  const topicsDir = world.dirOf('topics', lang);
  const links = [];
  if (x.core) links.push('<a href="' + relDir(d, world.dirOf('core', lang)) + (x.core === 'K' ? '' : '#cc-' + x.core) + '">' + esc(S.core) + ' →</a>');
  links.push('<a href="' + relDir(d, world.dirOf('level', lang)) + '">🌍 ' + esc(S.level) + ' →</a>');
  return '<section class="tl-sec tl-learn"><h2>' + esc(S.h) + '</h2>' +
    (x.from ? '<p>' + esc(S.grades(x.from, x.to)) + '</p>' : '') +
    '<ul class="tl-align">' + x.align.map((a) => '<li><b>' + esc(LEARN_SYS[a[0]][lang]) + ':</b> ' + esc(vi ? a[1] : a[2]) + '</li>').join('') + '</ul>' +
    (x.topics.length ? '<p>' + esc(S.topics) + ' ' + x.topics.map((tp) => '<a href="' + relDir(d, topicsDir) + '#' + tp.id + '">' + esc(vi ? tp.vi : tp.en) + '</a>').join(' · ') + '</p>' : '') +
    '<p class="tl-help">' + links.join(' · ') + '</p></section>\n';
}
function toolLD(lang, t, d, title, description) {
  const x = toolLearn(lang, t), vi = lang === 'vi';
  const ld = { '@context': 'https://schema.org', '@type': ['WebApplication', 'LearningResource'], name: t.name[lang], alternateName: title !== t.name[lang] ? title : undefined,
    url: abs(d), description, inLanguage: vi ? 'vi' : 'en', applicationCategory: 'EducationalApplication', operatingSystem: 'Any (web browser)',
    browserRequirements: 'Requires JavaScript', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    learningResourceType: t.audience === 'teacher' ? (vi ? 'Công cụ dạy học' : 'Teaching tool') : (vi ? 'Công cụ học toán' : 'Math learning tool'),
    educationalUse: t.audience === 'teacher' ? 'classroom' : 'practice',
    audience: t.audience === 'teacher' ? { '@type': 'EducationalAudience', educationalRole: 'teacher' } : [{ '@type': 'EducationalAudience', educationalRole: 'student' }, { '@type': 'EducationalAudience', educationalRole: 'teacher' }],
    about: { '@type': 'Thing', name: vi ? 'Toán học' : 'Mathematics' },
    publisher: { '@type': 'Organization', name: site.name, url: abs(homeDir(lang)) } };
  if (x) {
    if (x.from) ld.educationalLevel = x.from === x.to ? 'Grade ' + x.from : 'Grades ' + x.from + '–' + x.to;
    if (x.topics.length) ld.teaches = x.topics.map((tp) => (vi ? tp.vi : tp.en));
    ld.educationalAlignment = x.align.map((a) => ({ '@type': 'AlignmentObject', alignmentType: 'educationalSubject', educationalFramework: LEARN_SYS[a[0]].fw, targetName: vi ? a[1] : a[2] }));
  }
  return JSON.parse(JSON.stringify(ld));
}
function toolPage(lang, t) {
  const T = UI[lang], d = toolDir(lang, t), alt = toolDir(other(lang), t);
  const guideRel = 'content/' + lang + '/tools/' + t.id + '.md';
  const guide = fs.existsSync(path.join(ROOT, guideRel)) ? loadPage(lang, 'tools/' + t.id) : null;
  const related = (t.related || []).map((id) => TOOLS.live.find((x) => x.id === id)).filter(Boolean);
  const bank = ['worksheet-generator', 'math-practice'].includes(t.id) ? ' data-bank="' + relDir(d, teachersDir(lang)) + 'bank/"' : '';
  const body = TOOL_EMBED_SWITCH + '<article class="lesson about tl-page"><p class="tl-embed-credit" hidden><a href="' + esc(abs(d)) + '" target="_blank" rel="noopener">' + esc(t.name[lang]) + ' · Lemonmath ↗</a></p><nav class="crumbs" aria-label="' + esc(T.breadcrumb) + '"><a href="' + relDir(d, homeDir(lang)) + '">' + esc(T.home) + '</a> › <a href="' + relDir(d, toolsDir(lang)) + '">' + esc(T.tlNav) + '</a></nav>\n' +
    '<header class="tl-head"><span class="tl-ico" aria-hidden="true">' + esc(t.icon) + '</span><div><h1>' + esc(t.name[lang]) + '</h1><p class="lead">' + esc(t.short[lang]) + '</p></div>' +
    '<button type="button" id="tl-fav" class="btn btn-outline tl-favbtn" aria-pressed="false" data-on="' + esc(T.tlFavOn) + '" data-off="' + esc(T.tlFavAdd) + '" hidden>☆ ' + esc(T.tlFavAdd) + '</button></header>\n' +
    (lang === 'vi' && t.id === 'math-practice' ? '<p><a class="btn btn-outline" href="' +
      skillPractice.url + '">Luyện theo từng bước và thao tác</a></p>' : '') +
    '<noscript><p class="soon-note">' + esc(T.noJs) + '</p></noscript>\n' +
    '<section id="tl-app" class="tl-app" data-tool="' + t.id + '"' + bank + ' aria-label="' + esc(t.name[lang]) + '" hidden></section>\n' +
    (guide ? '<div class="prose tl-guide">\n' + resolveLinks(guide.rendered.html, d, lang, guideRel) + '\n</div>\n' : '') +
    toolLearnHtml(lang, t, d) +
    (related.length ? '<section class="tl-sec tl-related"><h2>' + esc(T.tlRelated) + '</h2><div class="tl-grid">' + related.map((x) => toolCard(lang, d, x)).join('') + '</div>' +
      '<p><a href="' + relDir(d, toolsDir(lang)) + '">' + esc(T.tlAllLink) + ' →</a></p></section>\n' : '') +
    toolShare(lang, t, d) +
    '<p class="tl-privacy">🔒 ' + esc(T.tlPrivacy) + ' <button type="button" class="tl-clear" data-scope="' + t.id + '" hidden>' + esc(T.tlClear) + '</button></p>\n</article>';
  const title = (guide && guide.meta.title) || t.name[lang];
  const description = (guide && guide.meta.description) || t.short[lang];
  put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: seoTitle(title), description, body, wide: true, math: !!((guide && guide.rendered.html.indexOf('class="katex') >= 0) || (t.deps || []).indexOf('assets/katex/katex.min.js') >= 0), styles: ['assets/tools/tools.css'], scripts: ['assets/tools/core.js'].concat(t.deps || [], ['assets/tools/' + t.id + '.js']),   // deps: shared scripts a tool needs first (e.g. assets/graph.js)
    jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: T.tlTitle, url: abs(toolsDir(lang)) }, { name: t.name[lang], url: abs(d) }]), toolLD(lang, t, d, title, description)] }),
  maxDay([isoDay(gitDate('assets/tools/' + t.id + '.js')), guide && guide.modified]));
}

function searchIndex(lang) {
  const T = UI[lang];
  const rows = [];
  if (lang === 'vi') rows.push({ t: 'Luyện Toán theo kỹ năng', s: 'Theo bước, thao tác và tự luận', u: skillPractice.directory.slice(3) });
  rows.push({ t: whyMaths.title[lang], s: lang === 'vi' ? 'Toán trong đời sống · Lớp 1–12' : 'Everyday maths · Grades 1–12', u: whyMaths.dir(lang).slice(lang === 'vi' ? 3 : 0) });
  rows.push({ t: T.examsNav, s: T.examsHome, u: examsDir(lang).slice(LANG[lang].prefix ? LANG[lang].prefix.length + 1 : 0) });
  rows.push({ t: diagnosticTitle(lang), s: 'SAT Math · V-ACT · AP Calculus', u: diagnosticDir(lang).slice(lang === 'vi' ? 3 : 0) });
  rows.push({ t: lang === 'vi' ? 'Tìm bước sai' : 'Spot the error', s: T.aiNav, u: spot.dir(lang).slice(lang === 'vi' ? 3 : 0) });
  rows.push({ t: T.teachTitle, s: T.teachers, u: teachersDir(lang).slice(LANG[lang].prefix ? LANG[lang].prefix.length + 1 : 0) });
  if (API_URL) rows.push({ t: T.crTitle, s: T.teachers, u: classroomDir(lang).slice(LANG[lang].prefix ? LANG[lang].prefix.length + 1 : 0) });
  if (API_URL) rows.push({ t: T.studentResults, s: T.navPractice, u: studentResultsDir(lang).slice(LANG[lang].prefix ? LANG[lang].prefix.length + 1 : 0) });
  rows.push({ t: INSIGHT[lang].name, s: INSIGHT[lang].menu, u: 'insight' });
  rows.push({ t: T.jrTitle, s: T.jrNav, u: journeyDir(lang).slice(LANG[lang].prefix ? LANG[lang].prefix.length + 1 : 0) });
  rows.push({ t: T.arTitle, s: T.arNav, u: arenaDir(lang).slice(LANG[lang].prefix ? LANG[lang].prefix.length + 1 : 0) });
  if (API_URL) rows.push({ t: T.grTitle, s: T.grNav, u: groupsDir(lang).slice(LANG[lang].prefix ? LANG[lang].prefix.length + 1 : 0) });
  if (TOOLS) {
    const cut = (dir) => dir.slice(LANG[lang].prefix ? LANG[lang].prefix.length + 1 : 0);
    rows.push({ t: T.tlTitle, s: T.tlNav, u: cut(toolsDir(lang)) });
    TOOLS.live.forEach((t) => rows.push({ t: t.name[lang], s: T.tlNav, u: cut(toolDir(lang, t)) }));
  }
  tracks.filter((g) => !otherOnly(lang, g)).forEach((g) => {
    const full = g.status === 'full' && g.chapters.some((c) => c.lessons.length);
    rows.push({ t: gName(lang, g), s: T.levels[g.level][0], u: gradeDir(lang, g).slice(LANG[lang].prefix ? LANG[lang].prefix.length + 1 : 0) });
    g.chapters.forEach((ch) => {
      const base = LANG[lang].prefix ? LANG[lang].prefix.length + 1 : 0;
      rows.push({ t: ch[lang], s: gName(lang, g) + ' · ' + T.chapterN(ch.number), u: (full && ch.lessons.length ? chapterDir(lang, ch) : gradeDir(lang, g)).slice(base) });
      ch.lessons.forEach((ls) => rows.push({ t: ls.content[lang].meta.title, s: gName(lang, g) + ' · ' + ch[lang], u: lessonDir(lang, ls).slice(base) }));
      if (full && hasReview(ch)) rows.push({ t: (lang === 'vi' ? 'Ôn tập ' : 'Review · ') + ch[lang], s: gName(lang, g) + ' · ' + T.chapterN(ch.number), u: reviewDir(lang, ch).slice(base) });
    });
  });
  fs.mkdirSync(path.join(OUT, LANG[lang].prefix), { recursive: true });
  fs.writeFileSync(path.join(OUT, LANG[lang].prefix, 'search-index.json'), JSON.stringify(rows));
}

/* ------------------------------------------------------------------ */
/* Static files                                                        */
/* ------------------------------------------------------------------ */

function copyAssets() {
  const src = path.join(ROOT, 'assets');
  const hidden = paperPolicy.privateDownloads(require('../data/bo-sung-2612.json').documents, ddDownloads);
  if (fs.existsSync(src)) fs.cpSync(src, path.join(OUT, 'assets'), {
    recursive: true,
    filter: file => !hidden.has('/assets/' + path.relative(src, file).split(path.sep).join('/'))
  });
  fs.writeFileSync(path.join(OUT, 'assets', 'lemonmath-mark.svg'), mascot({ mood: 'wow' }).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));

  // KaTeX styles and fonts are served from this site, not from a third-party CDN.
  const dist = path.dirname(require.resolve('katex'));
  const cssFile = path.join(dist, 'katex.min.css');
  const fontsDir = path.join(dist, 'fonts');
  if (!fs.existsSync(cssFile) || !fs.existsSync(fontsDir)) { fail('không tìm thấy file CSS/font của KaTeX trong node_modules (chạy "npm ci" trước).'); return; }
  const dest = path.join(OUT, 'assets', 'katex');
  fs.mkdirSync(path.join(dest, 'fonts'), { recursive: true });
  const css = fs.readFileSync(cssFile, 'utf8').replace(/,url\(fonts\/[^)]*\.(?:woff|ttf)\) format\("[a-z]+"\)/g, '');
  fs.writeFileSync(path.join(dest, 'katex.min.css'), css);
  // KaTeX + assets/tex-style.js in one file: every page that draws formulas in the browser writes them the way the build does
  fs.writeFileSync(path.join(dest, 'katex.min.js'), fs.readFileSync(path.join(dist, 'katex.min.js'), 'utf8') + '\n' + fs.readFileSync(path.join(ROOT, 'assets', 'tex-style.js'), 'utf8'));
  fs.readdirSync(fontsDir).filter((f) => f.endsWith('.woff2')).forEach((f) => fs.copyFileSync(path.join(fontsDir, f), path.join(dest, 'fonts', f)));
  const lic = path.join(dist, '..', 'LICENSE');
  if (fs.existsSync(lic)) fs.copyFileSync(lic, path.join(dest, 'LICENSE.txt'));

  // JSXGraph (interactive graphs), MathLive (typing maths) and MathJax (formula -> SVG/PNG in the Equation Editor):
  // served from this site, never from a CDN, and loaded only by the pages that use them.
  const vendor = (pkg, files, dir) => {   // files: 'same/path' or ['from/path', 'to/path']
    const base = path.join(ROOT, 'node_modules', pkg);
    if (!fs.existsSync(base)) { fail('thiếu thư viện ' + pkg + ' (chạy "npm ci" trước).'); return; }
    const to = path.join(OUT, 'assets', 'vendor', dir);
    files.forEach((f) => {
      const from = Array.isArray(f) ? f[0] : f, dest = path.join(to, Array.isArray(f) ? f[1] : f), src = path.join(base, from);
      if (!fs.existsSync(src)) { fail('thiếu ' + pkg + '/' + from); return; }
      if (fs.statSync(src).isDirectory()) {
        fs.mkdirSync(dest, { recursive: true });
        fs.readdirSync(src).filter((x) => /\.(js|woff2)$/.test(x)).forEach((x) => fs.copyFileSync(path.join(src, x), path.join(dest, x)));
      } else { fs.mkdirSync(path.dirname(dest), { recursive: true }); fs.copyFileSync(src, dest); }
    });
  };
  vendor('jsxgraph', [['distrib/jsxgraphcore.js', 'jsxgraphcore.js'], ['distrib/jsxgraph.css', 'jsxgraph.css'], 'LICENSE.MIT'], 'jsxgraph');
  vendor('mathlive', ['mathlive.min.js', 'fonts', 'LICENSE.txt'], 'mathlive');
  // MathJax piece by piece (core, TeX input, SVG output): the ready-made "tex-svg" bundle also starts a speech worker we do not need
  vendor('mathjax', ['startup.js', 'core.js', 'input/tex.js', 'input/tex/extensions', 'output/svg.js', 'LICENSE'], 'mathjax');
  vendor('@mathjax/mathjax-newcm-font', ['svg.js', 'svg/dynamic', 'package.json'], 'mathjax-newcm-font');   // licence (Apache-2.0) is in package.json
  // PDF and Word export libraries (loaded on demand by assets/document-settings.js).
  vendor('jspdf', [['dist/jspdf.umd.min.js', 'jspdf.umd.min.js'], ['LICENSE', 'LICENSE-jspdf.txt']], 'pdf');
  vendor('html2canvas-pro', [['dist/html2canvas-pro.min.js', 'html2canvas-pro.min.js'], ['LICENSE', 'LICENSE-html2canvas-pro.txt']], 'pdf');
  vendor('fflate', [['esm/browser.js', 'browser.js'], 'LICENSE'], 'fflate');
  vendor('dompurify', [['dist/purify.min.js', 'purify.min.js'], 'LICENSE'], 'dompurify');
  // The archive's scrollable PDF viewer loads only when a preview opens.
  vendor('pdfjs-dist', [
    ['legacy/build/pdf.mjs', 'build/pdf.mjs'],
    ['legacy/build/pdf.worker.mjs', 'build/pdf.worker.mjs'],
    ['legacy/web/pdf_viewer.mjs', 'web/pdf_viewer.mjs'],
    ['legacy/web/pdf_viewer.css', 'web/pdf_viewer.css'],
    ['legacy/web/images/loading-icon.gif', 'web/images/loading-icon.gif'], 'LICENSE'
  ], 'pdfjs');
  for (const dir of ['cmaps', 'standard_fonts', 'wasm', 'iccs']) {
    fs.cpSync(path.join(ROOT, 'node_modules', 'pdfjs-dist', dir), path.join(OUT, 'assets', 'vendor', 'pdfjs', dir), { recursive: true });
  }
  // Whiteboard: Fabric.js (objects, selection, zoom; MIT) and perfect-freehand (pen strokes with pressure; MIT).
  // perfect-freehand ships only as a module, so it is wrapped here into one global, window.PerfectFreehand.
  vendor('fabric', [['dist/index.min.js', 'fabric.min.js'], ['LICENSE', 'LICENSE.txt']], 'fabric');
  vendor('perfect-freehand', [['LICENSE', 'LICENSE.txt']], 'freehand');
  (() => {
    const src = path.join(ROOT, 'node_modules', 'perfect-freehand', 'dist', 'cjs', 'index.js');
    if (!fs.existsSync(src)) { fail('thiếu perfect-freehand/dist/cjs/index.js'); return; }
    const code = fs.readFileSync(src, 'utf8').replace(/\n\/\/# sourceMappingURL=.*$/m, '');
    if (/\brequire\(/.test(code)) { fail('perfect-freehand cần thư viện khác, không bọc được'); return; }
    fs.writeFileSync(path.join(OUT, 'assets', 'vendor', 'freehand', 'perfect-freehand.js'),
      '/* perfect-freehand ' + require(path.join(ROOT, 'node_modules', 'perfect-freehand', 'package.json')).version + ' (MIT, Steve Ruiz), wrapped by Lemonmath */\n(function () {\nvar exports = {};\n' + code + '\nwindow.PerfectFreehand = exports;\n})();\n');
  })();

  // Screen font (04/12/2026, owner chose "phương án B"): Be Vietnam Pro for menus, buttons, headings and lesson text;
  // Latin + Vietnamese only, self-hosted, woff2 only. Printed papers keep their own fonts (tools/paper-fonts.css).
  const fdest = path.join(OUT, 'assets', 'fonts');
  fs.mkdirSync(fdest, { recursive: true });
  let fontCss = '';
  const take = (pkg, cssName, keep) => {
    const base = path.join(ROOT, 'node_modules', pkg);
    if (!fs.existsSync(base)) { fail('thiếu font ' + pkg + ' (chạy "npm ci" trước).'); return; }
    const text = fs.readFileSync(path.join(base, cssName), 'utf8');
    // Overlapping letters (ă, đ, ơ, ư…) should come from the preloaded Vietnamese
    // subset. Browsers prefer the last matching face; retain all other scripts.
    const faces = text.match(/\/\* [^*]+ \*\/\s*@font-face \{[\s\S]*?\}/g) || [];
    faces.sort((a, b) => Number(a.includes('-vietnamese-')) - Number(b.includes('-vietnamese-'))).forEach((block) => {
      const name = /\/\* ([^ ]+) \*\//.exec(block)[1];
      if (!keep.test(name)) return;
      const file = /url\(\.\/files\/([^)]+\.woff2)\)/.exec(block)[1];
      fs.copyFileSync(path.join(base, 'files', file), path.join(fdest, file));
      fontCss += block.replace(/\/\* [^*]+ \*\/\s*/, '')
        .replace(/,\s*url\(\.\/files\/[^)]+\.woff\)\s*format\('woff'\)/, '')
        .replace(/url\(\.\/files\//, 'url(fonts/') + '\n';
    });
  };
  ['400', '600', '700', '400-italic'].forEach((w) => take('@fontsource/be-vietnam-pro', w + '.css',
    /^be-vietnam-pro-(latin|latin-ext|vietnamese)-(400|600|700)-(normal|italic)$/));
  paperFonts.concat(wordFonts).forEach((file) => { if (!fs.existsSync(path.join(OUT, file))) fail('thiếu font ' + file); });
  fs.writeFileSync(path.join(OUT, 'assets', 'fonts.css'), fontCss + fs.readFileSync(path.join(__dirname, 'paper-fonts.css'), 'utf8'));
}

/* ------------------------------------------------------------------ */
/* Install as an app (PWA): manifest, offline page, service worker     */
/* ------------------------------------------------------------------ */

const T_ch = (lang, ch) => UI[lang].chapterN(ch.number) + ': ' + ch[lang];
function writePwa() {
  const icons = [
    { src: '/assets/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: '/assets/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: '/assets/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
  ];
  icons.forEach((i) => { if (!fs.existsSync(path.join(OUT, i.src))) fail('thiếu icon ứng dụng: ' + i.src.slice(1)); });
  LANGS.forEach((lang) => {
    const T = UI[lang], home = '/' + (LANG[lang].prefix ? LANG[lang].prefix + '/' : '');
    const m = {
      id: home, name: T.appName, short_name: site.name, description: T.appDesc, lang: LANG[lang].htmlLang, dir: 'ltr',
      start_url: home, scope: '/', display: 'standalone', orientation: 'any',
      background_color: '#FFFBEA', theme_color: '#FFD43B', categories: ['education'], icons,
      shortcuts: [
        { name: T.allGrades, url: home + '#grades' },
        { name: T.examsNav, url: '/' + examsDir(lang) + '/' },
        { name: T.weekNav || T.paper, url: '/' + (T.weekNav ? weekDir(lang) : paperDir(lang)) + '/' }
      ]
    };
    fs.writeFileSync(path.join(OUT, LANG[lang].prefix, 'manifest.webmanifest'), JSON.stringify(m, null, 1));
  });
  fs.writeFileSync(path.join(OUT, 'offline.html'), recovery(site.name, true));
  // Hash the final HTML for cached worksheets, review packs and the offline fallback.
  checkPages(OUT, htmlFiles(OUT), CF_BEACON);

  /*
   * Offline packs. For every language and every grade (or exam track) that has lessons:
   *   /offline-data/<key>.json  { v, base: [urls], c: { <chapter id>: [urls] } }   what to save
   *   /offline-data/packs.json  { <key>: { t, u, v, w, n, c: [{ id, t, w, n }] } } names and download sizes (w = bytes over the wire)
   * A pack holds the grade page, the chapter pages, the lessons and their printable sheets, plus the pictures and maths fonts they use.
   */
  const gz = (file) => zlib.gzipSync(fs.readFileSync(file), { level: 6 }).length;
  const fileOf = (u) => path.join(OUT, u.endsWith('/') ? u + 'index.html' : u);
  const katexFonts = fs.readdirSync(path.join(OUT, 'assets', 'katex', 'fonts')).filter((f) => f.endsWith('.woff2')).map((f) => '/assets/katex/fonts/' + f);
  const index = {};
  fs.mkdirSync(path.join(OUT, 'offline-data'), { recursive: true });
  LANGS.forEach((lang) => {
    tracks.filter((g) => isFull(g) && !otherOnly(lang, g)).forEach((g) => {
      const key = packKey(lang, g), h = crypto.createHash('sha1');
      const assets = new Set(HYBRID ? katexFonts.concat(['/assets/katex/katex.min.js', '/assets/math.js']) : katexFonts);
      let wire = 0;
      const take = (dir) => {
        const u = '/' + dir + '/', f = fileOf(u);
        if (!fs.existsSync(f)) return null;
        const html = fs.readFileSync(f, 'utf8');
        h.update(u); h.update(html);
        if (html.includes(checks.style)) assets.add('/' + checks.style);
        ['ap-practice.js', 'ap-practice.css'].forEach((f) => { if (html.includes('assets/' + f)) assets.add('/assets/' + f); });
        if (html.includes('assets/exam-drill.js')) {
          assets.add('/assets/exam-reminder.js');
          assets.add('/assets/exam-drill.js');
          assets.add('/assets/exam-drill.css');
        }
        html.replace(/src="([^"#?]+\.(?:svg|png|jpe?g|webp|gif))"/g, (m, src) => { if (!/^[a-z]+:/.test(src)) assets.add(px.join('/', dir, src)); return m; });
        const w = gz(f); wire += w;
        return { u, w };
      };
      const base = [take(gradeDir(lang, g))].filter(Boolean).map((x) => x.u);
      const c = {}, rows = [];
      g.chapters.filter((ch) => ch.lessons.length).forEach((ch) => {
        const pages = [take(chapterDir(lang, ch))];
        ch.lessons.forEach((ls) => {
          pages.push(take(lessonDir(lang, ls)));
          if (ls.ws && ls.ws[lang]) {
            pages.push(take(px.join(lessonDir(lang, ls), WS_DIR[lang])));
            paperFonts.forEach((file) => assets.add(file));
          }
        });
        const ok = pages.filter(Boolean);
        c[ch.id] = ok.map((x) => x.u);
        rows.push({ id: ch.id, t: T_ch(lang, ch), w: ok.reduce((a, x) => a + x.w, 0), n: ch.lessons.length });
      });
      let aw = 0;
      // bytes over the wire: scripts and SVG travel compressed; fonts and photos are already compressed
      [...assets].forEach((a) => { const f = fileOf(a); if (fs.existsSync(f)) aw += /\.(js|svg)$/.test(a) ? gz(f) : fs.statSync(f).size; else assets.delete(a); });
      const v = h.digest('hex').slice(0, 10);
      fs.writeFileSync(path.join(OUT, 'offline-data', key + '.json'), JSON.stringify({ v, base: base.concat([...assets]), c }));
      index[key] = { t: g.exam ? g[lang] : (lang === 'vi' ? 'Toán lớp ' + g.n : 'Grade ' + g.n + ' maths'), u: '/' + gradeDir(lang, g) + '/', v, w: wire + aw, a: aw, n: rows.reduce((a, r) => a + r.n, 0), c: rows };
    });
  });
  fs.writeFileSync(path.join(OUT, 'offline-data', 'packs.json'), JSON.stringify(index));

  // Files saved on the device at install time, so the app opens with no network.
  const core = ['/', '/vi/', '/offline.html', '/' + offlineDir('en') + '/', '/' + offlineDir('vi') + '/', '/' + journeyDir('en') + '/', '/' + journeyDir('vi') + '/', '/' + journeyDir('en') + '/lessons.json', '/' + journeyDir('vi') + '/lessons.json', '/assets/journey.js', '/assets/plan.js', '/assets/today.js', '/assets/path.js', '/assets/mistakes.js', '/assets/week-note.js', '/offline-data/packs.json', '/assets/style.css', '/assets/print.css', '/assets/site.js', '/assets/fonts.css', '/assets/katex/katex.min.css',
    ...['400', '600', '700'].flatMap((w) => ['latin', 'vietnamese'].map((s) => '/assets/fonts/be-vietnam-pro-' + s + '-' + w + '-normal.woff2')),
    '/assets/document-settings.css', '/assets/document-parts.js', '/assets/document-settings.js', '/assets/lemonmath-mark.svg', '/assets/question-bank-qr.js',
    '/assets/icons/icon-192.png', '/search-index.json', '/vi/search-index.json', '/assets/calc.js', '/assets/calc-btn.js'];
  if (API_URL) core.push('/assets/student-report.js', '/assets/classwork-priority.js',
    '/assets/family-journey.js', '/assets/family-paper.js', '/assets/vietnam-mock-history.js');
  core.push('/assets/lesson-labs.css', '/assets/lesson-labs.js', '/assets/why-lessons.css', '/assets/why-chapters.css', '/assets/why-maths.css');
  core.push('/assets/family.css',
    ...['400', '600', '700'].map(w => '/assets/fonts/be-vietnam-pro-latin-ext-' + w + '-normal.woff2'),
    ...['latin', 'latin-ext', 'vietnamese'].map(s => '/assets/fonts/be-vietnam-pro-' + s + '-400-italic.woff2'));
  core.push('/assets/learn.js', '/assets/journey-planner.js', '/assets/graph.js', '/assets/drag.js', '/assets/tools/expr.js');
  if (HYBRID) core.push('/assets/katex/katex.min.js', '/assets/math.js'); // pages draw part of their formulas in the browser, also offline
  const h = crypto.createHash('sha1');
  const tpl = fs.readFileSync(path.join(__dirname, 'sw.template.js'), 'utf8');
  h.update(tpl);
  core.forEach((u) => {
    const f = path.join(OUT, u.endsWith('/') ? u + 'index.html' : u);
    if (!fs.existsSync(f)) { fail('service worker: không thấy file ' + u); return; }
    h.update(u); h.update(fs.readFileSync(f));
  });
  fs.writeFileSync(path.join(OUT, 'sw.js'), tpl.replace('__VERSION__', h.digest('hex').slice(0, 10)).replace('__CORE__', JSON.stringify(core)));
}

/* ------------------------------------------------------------------ */
/* Lighter pages: formulas drawn in the browser (tools/slim-math.js)   */
/* ------------------------------------------------------------------ */

function htmlFiles(dir) {
  const out = [];
  (function walk(d) {
    fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p); else if (/\.html?$/i.test(e.name)) out.push(p);
    });
  })(dir);
  return out;
}
/* Slims one page in place; returns [bytes before, bytes after, formulas left as TeX]. */
function slimFile(file, noindex) {
  let html = fs.readFileSync(file, 'utf8');
  const before = Buffer.byteLength(html);
  const r = slim(html, MATH.keep);
  html = r.html;
  html = withFractionStyle(stackWords(html)); // fractions still typed with a slash in the words of the page: numerator above denominator
  if (r.left) html = addScripts(html, relDir(px.dirname(path.relative(OUT, file).split(path.sep).join('/')), ''));
  if (noindex && html.indexOf('name="robots"') < 0) html = html.replace('<head>\n', '<head>\n<meta name="robots" content="noindex,follow">\n');
  fs.writeFileSync(file, html);
  return [before, Buffer.byteLength(html), r.left];
}
/* a page with its own style (no assets/style.css) still needs the few lm-… rules; some of them have no </head> tag */
function withFractionStyle(html) {
  if (!html.includes('<lm-fr') || /assets\/style\.css|lm-fr\s*\{/.test(html)) return html;
  const css = '<style>' + fractionCss() + '</style>';
  const at = html.search(/<\/head>|<style[\s>]/i);
  return at < 0 ? html.replace(/<lm-fr/, css + '<lm-fr') : html.slice(0, at) + css + html.slice(at);
}
/* the pages of semester 1 papers are written after slimPages, with their own style */
function stackLatePages(dir) {
  htmlFiles(path.join(OUT, dir)).forEach((file) => {
    const html = fs.readFileSync(file, 'utf8');
    const stacked = stackWords(html);
    if (stacked === html) return;
    fs.writeFileSync(file, withFractionStyle(stacked));
  });
}
/* The exam pages that do not go through shell(): share image and tags, so a link sent on Zalo or Facebook shows a picture. */
function shareTagsForLatePages() {
  const { withShareTags } = require('./share/cards');
  [...htmlFiles(path.join(OUT, 'vi/on-hk1')), ...htmlFiles(path.join(OUT, 'vi/lich-su-toan-hoc/y-nghia-cac-buoc-tien'))].forEach((file) => {
    const html = fs.readFileSync(file, 'utf8');
    const tagged = withShareTags(html, path.relative(OUT, path.dirname(file)).split(path.sep).join('/'), site.url);
    if (tagged !== html) fs.writeFileSync(file, tagged);
  });
}
function slimPages() {
  const sum = (rows) => rows.reduce((a, r) => [a[0] + r[0], a[1] + r[1], a[2] + r[2]], [0, 0, 0]);
  const mb = (b) => (b / 1048576).toFixed(1) + ' MB';
  if (HYBRID) {
    const t = sum(htmlFiles(OUT).map((f) => slimFile(f)));
    console.log('Công thức vẽ trên trình duyệt (math: hybrid): trang HTML ' + mb(t[0]) + ' -> ' + mb(t[1]) + ', ' + t[2] + ' công thức để trình duyệt vẽ.');
    return;
  }
  // pilot: a hybrid copy of some grades next to the normal pages, e.g. /grade-10-thu/ and /vi/lop-10-thu/
  (MATH.pilot || []).forEach((n) => {
    const g = grades.find((x) => x.n === n);
    if (!g || !isFull(g)) { warn('"math" → "pilot": lớp ' + n + ' chưa có bài, bỏ qua.'); return; }
    LANGS.forEach((lang) => {
      const src = path.join(OUT, gradeDir(lang, g)), dst = src + '-thu';
      if (!fs.existsSync(src)) return;
      fs.cpSync(src, dst, { recursive: true });
      const t = sum(htmlFiles(dst).map((f) => slimFile(f, true)));
      console.log('Bản thử ' + path.relative(OUT, dst) + '/: trang HTML ' + mb(t[0]) + ' -> ' + mb(t[1]) + ' (' + t[2] + ' công thức để trình duyệt vẽ).');
    });
  });
}
/*
 * Full-text search (26/11/2026): Pagefind indexes the text of every lesson (the <article data-pagefind-body>
 * of lessonPage) into dist/pagefind/, split into small pieces so a search downloads only a few KB. One index per
 * language (from <html lang>); accents are ignored (đ is handled in assets/site.js). The quick title search
 * (search-index.json) stays: it is instant and works offline; site.js adds "in lesson text" results under it when
 * the network is there. Formulas, buttons and page furniture are left out of the index.
 */
const SEARCH_SKIP = ['.katex', '.lm-m', '.crumbs', '.meta', '.ws-link', '.ws-why', '.toc', '.lesson-actions', '.off-box', '.on-them', 'template', '.btn', 'button', '.box-title', '.box-kind'];
async function fullTextSearch() {
  try {
    const pagefind = await import('pagefind');
    const { index, errors: e1 } = await pagefind.createIndex({ excludeSelectors: SEARCH_SKIP });
    if (!index) throw new Error((e1 || []).join('; '));
    const r = await index.addDirectory({ path: OUT });
    if (r.errors && r.errors.length) throw new Error(r.errors.join('; '));
    const w = await index.writeFiles({ outputPath: path.join(OUT, 'pagefind') });
    if (w.errors && w.errors.length) throw new Error(w.errors.join('; '));
    await pagefind.close();
    const frag = path.join(OUT, 'pagefind', 'fragment');
    console.log('Tìm kiếm toàn văn (Pagefind): ' + (fs.existsSync(frag) ? fs.readdirSync(frag).length : 0) + ' trang bài học được đưa vào chỉ mục.');
  } catch (e) {
    warn('không dựng được chỉ mục tìm kiếm toàn văn (Pagefind): ' + e.message + '. Ô tìm kiếm vẫn tìm theo tên bài.');
  }
}

/* Size fuse: returns the size of the built site in MB. */
function sizeFuse() {
  let bytes = 0, files = 0, stored = 0;
  const big = [];
  (function walk(d) {
    fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
      const p = path.join(d, e.name);
      if (e.isDirectory()) return walk(p);
      const n = fs.statSync(p).size;
      bytes += n; files++;
      if (R2_FOLDERS.some((folder) => path.relative(OUT, p).split(path.sep).join('/').startsWith(folder))) stored++;
      if (n > FILE_MAX_BYTES) big.push(path.relative(OUT, p) + ' (' + (n / 1048576).toFixed(1) + ' MB)');
    });
  })(OUT);
  const mb = bytes / 1048576;
  const note = (m) => { warn(m); if (process.env.GITHUB_ACTIONS) console.log('::warning::' + m); };
  if (HOST.pages && mb > SIZE_STOP_MB) {
    fail('website nặng ' + mb.toFixed(0) + ' MB, vượt ngưỡng dừng ' + SIZE_STOP_MB + ' MB (GitHub Pages nhận tối đa 1 GB). Bản đang chạy trên mạng được giữ nguyên. Bật "math": { "mode": "hybrid" } hoặc chuyển file lớn ra ngoài trước khi đăng tiếp.');
  } else if (HOST.pages && mb > SIZE_WARN_MB) {
    note('website nặng ' + mb.toFixed(0) + ' MB, đã quá ngưỡng cảnh báo ' + SIZE_WARN_MB + ' MB (GitHub Pages nhận tối đa 1 GB). Cần chuyển hẳn sang Cloudflare ("hosting": { "pages": false }).');
  }
  // Cloudflare Workers: number of files per version, size of one file
  if (big.length) fail('file quá 25 MB (Cloudflare Workers không nhận): ' + big.join(', ') + '. Đưa file lớn lên R2 (tai-lieu.lemonmath.com).');
  // (the picture folders of site/r2-images.json go to R2 when the site is published, so they do not count)
  const kept = files - stored;
  if (kept > HOST.maxFiles * 0.975) {
    fail('website có ' + kept + ' file, sát giới hạn ' + HOST.maxFiles + ' file mỗi phiên bản của Cloudflare Workers. Bản đang chạy được giữ nguyên. Giai đoạn 3: nâng Workers Paid rồi đặt "hosting": { "maxFiles": 100000 }, hoặc sinh trang đề từ dữ liệu.');
  } else if (kept > HOST.maxFiles * 0.75) {
    note('website có ' + kept + ' file (giới hạn ' + HOST.maxFiles + ' file của Cloudflare Workers): đã đến lúc chuẩn bị giai đoạn 3.');
  }
  return { mb, files, stored };
}

function writeSitemap() {
  const byKey = {};
  urls.forEach((u) => { byKey[u.lang + ':' + u.dir] = u; });
  const rows = urls.map((u) => {
    // A standalone article with no corresponding translation has no alternate URL.
    if (u.altDir === null) return '  <url><loc>' + esc(u.isFile ? site.url + '/' + u.dir : abs(u.dir)) + '</loc>' + (u.lastmod ? '<lastmod>' + u.lastmod + '</lastmod>' : '') + '</url>';
    const en = u.lang === 'en' ? u.dir : u.altDir, vi = u.lang === 'vi' ? u.dir : u.altDir;
    return '  <url><loc>' + esc(abs(u.dir)) + '</loc>' + (u.lastmod ? '<lastmod>' + u.lastmod + '</lastmod>' : '') +
      '<xhtml:link rel="alternate" hreflang="en" href="' + esc(abs(en)) + '"/><xhtml:link rel="alternate" hreflang="vi" href="' + esc(abs(vi)) + '"/>' +
      '<xhtml:link rel="alternate" hreflang="x-default" href="' + esc(abs(en)) + '"/></url>';
  }).join('\n');
  fs.writeFileSync(path.join(OUT, 'sitemap.xml'),
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + rows + '\n</urlset>\n');
  writeRobots();
}

/*
 * GEO/AEO (22/12/2026, owner sent "Kế hoạch triển khai GEO/AEO cho Lemonmath" and said "Triển khai đi nha"):
 * robots.txt names the search and AI-answer crawlers one by one (all allowed, same as "*"), llms.txt lists the main
 * sections for AI assistants, and the IndexNow key file lets Bing (Microsoft Copilot) and other IndexNow engines take
 * the URLs that .github/workflows/deploy.yml sends after each deploy (tools/indexnow.js). The key is public by design.
 */
const AI_BOTS = [
  ['Google Search, AI Overviews, Gemini', ['Googlebot', 'Google-Extended']],
  ['Bing, Microsoft Copilot', ['Bingbot']],
  ['OpenAI, ChatGPT', ['OAI-SearchBot', 'GPTBot', 'ChatGPT-User']],
  ['Anthropic, Claude', ['ClaudeBot', 'Claude-SearchBot', 'Claude-User']],
  ['Perplexity', ['PerplexityBot', 'Perplexity-User']],
  ['Apple', ['Applebot', 'Applebot-Extended']],
  ['DuckDuckGo', ['DuckAssistBot']]
];
function writeRobots() {
  const rows = ['# Lemonmath: lessons, practice and tools are open to search engines and AI assistants.', ''];
  AI_BOTS.forEach(([who, bots]) => { rows.push('# ' + who); bots.forEach((b) => rows.push('User-agent: ' + b, 'Allow: /', '')); });
  rows.push('User-agent: *', 'Allow: /', '', 'Sitemap: ' + site.url + '/sitemap.xml', '');
  fs.writeFileSync(path.join(OUT, 'robots.txt'), rows.join('\n'));
  if (site.indexnow) {
    if (!/^[a-zA-Z0-9-]{8,128}$/.test(site.indexnow)) fail('data/curriculum.json: site.indexnow phải là 8–128 chữ, số hoặc dấu gạch ngang.');
    else fs.writeFileSync(path.join(OUT, site.indexnow + '.txt'), site.indexnow);
  }
}

function writeLlms() {
  const info = (dir) => PAGE_INFO[dir || ''];
  const line = (dir, label) => {
    const p = info(dir);
    if (!p) return null;
    const name = label || p.title.replace(/ \| Lemonmath$/, '');
    return '- [' + name.replace(/[\[\]]/g, '') + '](' + abs(dir) + ')' + (p.desc ? ': ' + p.desc : '');
  };
  const sec = (title, lines) => { lines = lines.filter(Boolean); return lines.length ? ['## ' + title, ''].concat(lines, ['']) : []; };
  const worldDir = (lang, en, vi) => (lang === 'vi' ? 'vi/' + vi : en);
  const forLang = (lang) => {
    const vi = lang === 'vi';
    const H = vi ? { start: 'Bắt đầu', grades: 'Bài học theo lớp (chương trình GDPT 2018)', ref: 'Công thức, cẩm nang chuyên đề, từ điển', exams: 'Ôn thi', more: 'Tiện ích và hướng dẫn' }
      : { start: 'Start here', grades: 'Lessons by grade (Vietnam 2018 curriculum)', ref: 'Formula sheets, topic handbooks, glossary', exams: 'Exam preparation', more: 'Tools and guides' };
    return [].concat(
      sec(H.start, [line(homeDir(lang)), line(aboutDir(lang)), line(worldDir(lang, 'find-your-level', 'tim-lop-phu-hop')), line(worldDir(lang, 'topics', 'chu-de'))]),
      sec(H.grades, grades.filter((g) => g.status === 'full').map((g) => line(gradeDir(lang, g)))),
      sec(H.ref, [line(formulasDir(lang)), line(handbooksDir(lang)), line(worldDir(lang, 'maths-glossary', 'tu-dien-toan')), line(worldDir(lang, 'common-core', 'chuan-common-core'))]
        .concat(HANDBOOKS[lang].map((h) => line(handbookDir(lang, h))))),
      sec(H.exams, [line(examsDir(lang))].concat(tracks.filter((g) => g.exam).map((g) => line(gradeDir(lang, g))))),
      sec(H.more, [line(toolsDir(lang)), line(parentsDir(lang)), line(teachersDir(lang)), line(px.join(LANG[lang].prefix, vi ? 'kham-pha' : 'discover')), line(aiDir(lang))])
    );
  };
  const text = [
    '# Lemonmath',
    '',
    '> Lemonmath (' + site.url + ') is a free, bilingual (English and Vietnamese) maths learning site for grades 1–12. Lessons have worked examples with full solutions, common mistakes to avoid, a bilingual glossary, a summary and practice questions that mark themselves. The lessons follow the Vietnamese 2018 curriculum; there are also exam tracks for SAT, ACT, AP, IB, IGCSE, GCSE and A-level, a Common Core guide and a find-your-level guide for other countries.',
    '',
    'Lemonmath là trang học Toán miễn phí, song ngữ Việt – Anh, cho học sinh lớp 1–12: bài học có ví dụ giải chi tiết, những sai lầm thường gặp, thuật ngữ hai thứ tiếng, tóm tắt và bài luyện tự chấm; kèm đề ôn thi, cẩm nang chuyên đề và tiện ích cho thầy cô, phụ huynh.',
    '',
    'Lessons, exercises and print packs written by Lemonmath are shared under CC BY-NC 4.0 (https://creativecommons.org/licenses/by-nc/4.0/); exam papers from schools and education departments keep their own source and rights. When you quote a lesson, please name Lemonmath and link the lesson page. Every English page has a Vietnamese version under /vi/.',
    ''
  ].concat(['# English', ''], forLang('en'), ['# Tiếng Việt', ''], forLang('vi'), ['## Optional', '', '- [Sitemap](' + site.url + '/sitemap.xml): every page with its English and Vietnamese address', '']);
  fs.writeFileSync(path.join(OUT, 'llms.txt'), text.join('\n'));
}

/* ------------------------------------------------------------------ */
/* Main                                                                */
/* ------------------------------------------------------------------ */

function report() {
  warnings.forEach((w) => console.warn('CẢNH BÁO: ' + w));
  if (errors.length) {
    errors.forEach((e) => console.error('LỖI: ' + e));
    console.error('\nDựng website thất bại (build failed): ' + errors.length + ' lỗi. Sửa các lỗi ở trên rồi Commit lại.');
    process.exit(1);
  }
}

/* Questions left out of the bank because their figure is missing (tools/figure-rules.js): listed in the build log so
   the owner can see them; nothing is published about them. */
function figureReport(bank) {
  const list = bank.missingFigures || [];
  if (list.length) {
    const byKind = {};
    list.forEach((x) => { byKind[x.sourceKind || 'de-thi'] = (byKind[x.sourceKind || 'de-thi'] || 0) + 1; });
    console.log('Ngân hàng câu hỏi: bỏ ' + list.length + ' câu thiếu hình (' + Object.entries(byKind).map(([k, n]) => k + ' ' + n).join(', ') + '):');
    list.slice(0, 60).forEach((x) => console.log('  - ' + x.code + '#' + x.anchor + ': ' + x.why));
    if (list.length > 60) console.log('  … và ' + (list.length - 60) + ' câu nữa.');
  }
  const loose = bank.selfChecked || [];
  if (loose.length) {
    warn('Ngân hàng câu hỏi: ' + loose.length + ' câu trả lời ngắn lớp 6–12 chưa tô vừa 4 ô hoặc chưa ghi hàng làm tròn, tạm đăng dạng tự luận (tools/short-answer.js):');
    loose.slice(0, 40).forEach((x) => console.log('  - ' + x.code + '#' + x.anchor + ': ' + x.why));
  }
  if (bank.unchecked) warn('Ngân hàng câu hỏi: chưa kiểm được ' + bank.unchecked + ' hình qua mạng (mất mạng hoặc LM_FIGURE_CHECK=0); các câu đó vẫn được giữ.');
}

async function main() {
  console.log('Loading bilingual lessons…');
  loadLessons();
  console.log(`Loaded ${lessons.length} lessons. Preparing bilingual questions…`);
  const historyTasks = {};
  for (const lang of LANGS) {
    historyTasks[lang] = loadPage(lang, 'history-challenges', { foldHints: true });
    if (historyTasks[lang]) indexHistoryTasks(lang, historyTasks[lang]);
  }
  const about = {}, privacy = {}, terms = {}, contact = {}, aiGuide = {}, history = {};
  const paper = {}, parents = {}, week = {}, puzzle = {}, teach = {}, offline = {};
  LANGS.forEach((l) => { about[l] = loadPage(l, 'about'); privacy[l] = loadPage(l, 'privacy'); terms[l] = loadPage(l, 'teacher-terms'); contact[l] = loadPage(l, 'contact'); aiGuide[l] = loadPage(l, 'learning-with-ai'); history[l] = loadPage(l, 'history-of-maths'); paper[l] = loadPage(l, 'learn-on-paper'); parents[l] = loadPage(l, 'parents'); week[l] = loadPage(l, 'this-week'); puzzle[l] = loadPage(l, 'weekly-puzzle'); teach[l] = loadPage(l, 'teachers'); offline[l] = loadPage(l, 'offline'); });
  loadParentArticles();
  loadHandbooks();
  discover = discoverMod.make({ ROOT, LANGS, LANG, px, grades, lessons, parseFront, render, marked, katex, esc, relDir, homeDir, lessonDir, other,
    UI, pageActions, resolveLinks, put, shell, abs, crumbLD, seoTitle, clip, isoDay, gitDate, maxDay, loadPage, fail, warn });
  discover.load();
  puzzles = puzzlesMod.make({ ROOT, LANGS, LANG, px, puzzleDir, parseFront, render, marked, katex, esc, relDir, homeDir, other, UI, pageActions, resolveLinks,
    put, shell, abs, crumbLD, seoTitle, isoDay, gitDate, maxDay, fail, warn });
  puzzles.load(puzzle);
  const examsIntro = {};
  LANGS.forEach((l) => { examsIntro[l] = loadPage(l, 'exams'); });
  LANGS.forEach((l) => { const m = teach[l] && /<h2 id="([^"]+)"[^>]*>[^<]*(trực tiếp|live)/i.exec(teach[l].rendered.html); TEACH_LIVE[l] = m ? m[1] : 'tq-app'; });
  if (errors.length) report();

  const typedBank = await prepareQuestionBank(grades);
  const { stackBank, distinctSchoolBank, addBookQuestions } = require('./question-bank.js');
  const englishSource = stackBank(require('./question-bank-english').localize(translationSource(typedBank)));
  const questionBank = stackBank(typedBank);
  const englishCore = distinctSchoolBank({ ...englishSource, questions: englishSource.questions.slice(0, questionBank.questions.length) });
  console.log(`Validated ${questionBank.questions.length} questions in both languages.`);
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  copyAssets();
  const pairedDownloads = await require('./paired-downloads').prepare(OUT, schoolDocs(), ddDownloads);
  // read by the next build, so that it only asks the network about new images (tools/figure-rules.js, 23/12/2026)
  fs.writeFileSync(path.join(OUT, CHECKED_FILE), checkedImagesFile());
  const viSchoolBank = require('./question-bank').addVietnamesePapers(questionBank, grades);
  const viPublicBank = distinctSchoolBank(addBookQuestions(viSchoolBank));
  const englishQuestionBank = require('./english-supplement').complete(viPublicBank, englishCore);
  await writeQuestionBank(OUT, grades, 'vi', viPublicBank);
  let latestCount = 0;
  try {
    latestCount = await require('./question-bank-updates').update(OUT, viPublicBank);
  } catch (err) {
    console.warn('Cannot verify the previous question bank. Omitting the notice:', err.message);
  }
  await writeQuestionBank(OUT, grades, 'en', englishQuestionBank);
  // The English bank shows the same "recently added" questions as the Vietnamese one (28/12/2026).
  let latestCountEn = 0;
  try {
    const viIndex = JSON.parse(fs.readFileSync(path.join(OUT, 'assets', 'question-bank-data.json'), 'utf8'));
    const enFile = path.join(OUT, 'assets', 'question-bank-data-en.json');
    const enIndex = JSON.parse(fs.readFileSync(enFile, 'utf8'));
    const enKeys = new Set(englishQuestionBank.questions.map((q) => q.code + '#' + q.anchor));
    const keys = (viIndex.latestKeys || []).filter((k) => enKeys.has(k));
    fs.writeFileSync(enFile, JSON.stringify({ ...enIndex, latestKeys: keys }));
    latestCountEn = latestCount ? keys.length : 0;
  } catch (err) { console.warn('English recently added questions unavailable:', err.message); }
  figureReport(questionBank);

  LANGS.forEach((lang) => {
    console.log(`Writing ${lang} pages and practice data…`);
    const localizedBank = lang === 'en' ? englishCore : viSchoolBank;
    spotPage(lang);
    whyMathsPage(lang);
    coreSkills.write({ lang, lessons, lessonDir, relDir, other, put, shell });
    if (lang === 'vi') schoolPapers(pairedDownloads);
    libraryPage(lang, localizedBank);
    if (lang === 'vi') {
      const { paper, body } = require('./hsgqg-2026');
      put(lang, paper.dir, null, shell({
        lang, dir: paper.dir, altDir: libraryDir('en'), noHreflang: true, level: 'exam',
        title: seoTitle(paper.tieu_de), description: paper.description, body: body(katex),
          math: true, styles: ['assets/hsgqg-2026.css']
      }), paper.ngay_dang);
      for (const item of require('./hsgqg-2026-more.js').additional(katex)) {
        put(lang, item.dir, null, shell({
          lang, dir: item.dir, altDir: libraryDir('en'), noHreflang: true, level: 'exam',
          title: seoTitle(item.title), description: item.description, body: item.body,
          math: true, styles: ['assets/hsgqg-2026.css']
        }), '2026-12-30');
      }
      const bothDays = require('./hsgqg-2026-hub');
      put(lang, bothDays.paper.dir, null, shell({
        lang, dir: bothDays.paper.dir, altDir: libraryDir('en'), noHreflang: true, level: 'exam',
        title: seoTitle(bothDays.paper.tieu_de), description: bothDays.paper.description,
        body: bothDays.body(katex), math: true,
        styles: ['assets/hsgqg-2026.css', 'assets/hsgqg-2026-hub.css'],
        scripts: ['assets/hsgqg-2026-hub.js']
      }), bothDays.paper.ngay_dang);
      const dayTwo = require('./hsgqg-2026-day2');
      for (const item of dayTwo.pages(katex)) {
        put(lang, item.dir, null, shell({
          lang, dir: item.dir, altDir: libraryDir('en'), noHreflang: true, level: 'exam',
          title: seoTitle(item.title), description: item.description, body: item.body,
          math: true, styles: ['assets/hsgqg-2026.css']
        }), dayTwo.paper.ngay_dang);
      }
    }
    dropboxLibraryPages(lang);
    onlineWorksheets.forEach((sheet) => onlineWorksheetPage(lang, sheet, lang === 'en' ? englishSource : questionBank));
    const publicBank = lang === 'vi' ? viPublicBank : englishQuestionBank;
    questionBankPage(lang, publicBank);
    if (lang === 'vi') require('./on-thi-2027')({put,shell,examsDir});
    examsPage(lang, examsIntro[lang]);
    if (lang === 'vi') examCorner({ shell, put, relDir, esc, abs, crumbLD, homeDir, examsDir, journeyDir, toolsDir, lessons, lessonDir, chapterDir, seoTitle, pageActions, modified: isoDay(gitDate('tools/exam-corner.js')), ROOT });
    diagnosticPage(lang);
    writeExamBank(lang, questionBank);
    if (lang === 'vi') {
      const dir = skillPractice.directory, alt = px.join(toolsDir('en'), 'math-practice');
      put(lang, dir, null, shell({
        lang, dir, altDir: alt, noHreflang: true, title: seoTitle('Luyện Toán theo kỹ năng'),
        description: 'Bài luyện Toán theo từng bước, công cụ thao tác và đề tự luận vào lớp 10.',
        body: skillPractice.practiceBody(), wide: true, styles: ['assets/skill-practice.css'], scripts: ['assets/skill-practice.js']
      }), isoDay(gitDate('data/skill-practice.json')));
      fs.writeFileSync(path.join(OUT, dir, 'bai-luyen.json'), JSON.stringify(skillPractice.bank()));
    }
    // the practice data is written before the chapter pages, which link into it by level
    if (teach[lang]) BANK_TOTALS[lang] = writeBank(lang, publicBank);
    ['primary', 'middle', 'high'].forEach((l) => levelPage(lang, l));
    tracks.forEach((g) => {
      gradePage(lang, g);
      if (g.status === 'full') g.chapters.filter((c) => c.lessons.length).forEach((c) => { c.pack = c.pack || {}; c.pack[lang] = chapterPackPage(lang, c); if (hasReview(c)) chapterReviewPage(lang, c); chapterPage(lang, c); });
    });
    lessons.forEach((ls) => { ls.ws = ls.ws || {}; ls.ws[lang] = worksheetPage(lang, ls); lessonPage(lang, ls); });
    if (about[lang]) aboutPage(lang, about[lang]);
    if (privacy[lang]) aboutPage(lang, privacy[lang], privacyDir);
    if (terms[lang]) aboutPage(lang, terms[lang], termsDir);
    if (contact[lang]) aboutPage(lang, contact[lang], contactDir);
    if (aiGuide[lang]) aboutPage(lang, aiGuide[lang], aiDir);
    if (history[lang]) historyPage(lang, history[lang]);
    if (historyTasks[lang]) historyPage(lang, historyTasks[lang], true);
    if (paper[lang]) aboutPage(lang, paper[lang], paperDir);
    if (parents[lang]) { aboutPage(lang, parents[lang], parentsDir); PARENT_ARTICLES[lang].forEach((a) => parentArticlePage(lang, a)); }
    if (week[lang]) aboutPage(lang, week[lang], weekDir);
    if (puzzle[lang]) aboutPage(lang, puzzle[lang], puzzleDir);
    if (puzzles) puzzles.build(lang);
    require('./family-quiz')({ lang, put, shell, relDir, esc });
    require('./video-puzzles')({ lang, put, shell, esc });
    if (HB_PLAN.length || HANDBOOKS[lang].length) { handbooksHub(lang); HANDBOOKS[lang].forEach((h) => handbookPage(lang, h)); }
    if (discover) discover.build(lang);
    if (teach[lang]) teachersPage(lang, teach[lang], publicBank);
    if (teach[lang] && LIVE_DB) joinPage(lang);
    if (API_URL) studentResultsPage(lang);
    if (teach[lang] && API_URL) { classroomPage(lang); homeworkPage(lang); }
    journeyPage(lang);
    insightPage(lang);
    arenaPage(lang);
    calcPage(lang);
    if (API_URL) { groupsPage(lang); newsPage(lang); }
    formulasPage(lang);
    world.build(lang, { examBankDir, ROOT, UI, shell, put, relDir, esc, abs, crumbLD, homeDir, other, gradeDir, lessonDir, handbookDir, HANDBOOKS, grades, tracks, lessons, warn, katex, seoTitle, clip, modified: isoDay(gitDate('data/world.json')) });
    if (TOOLS) { toolsHubPage(lang); TOOLS.live.forEach((t) => toolPage(lang, t)); }
    if (offline[lang]) offlinePage(lang, offline[lang]);
    const worldFeature = lang === 'vi'
      ? require('./doc-de-2025')({ shell, esc, put, abs, katex, whole: true, date: isoDay(gitDate('tools/toan-de-2025.json')), firstDate: isoDay(gitAdded('tools/toan-de-2025.json')), essayDate: isoDay(gitDate('tools/bai-hoc-2025.json')) }) +
        require('./doc-de-2025')({ shell, esc, put, abs, katex, partOne: true, date: isoDay(gitDate('tools/phan-i-2025.json')), firstDate: isoDay(gitAdded('tools/phan-i-2025.json')) }) +
        require('./doc-de-2025')({ shell, esc, put, abs, katex, vietnam: true, date: isoDay(gitDate('tools/vn-2025.json')), firstDate: isoDay(gitAdded('tools/vn-2025.json')) }) +
        require('./doc-de-2025')({ shell, esc, put, abs, katex, date: isoDay(gitDate('tools/doc-de-2025.json')), firstDate: isoDay(gitAdded('tools/doc-de-2025.json')) }) +
        require('./world-exams')({ shell, esc, put, abs })
      : '';
    require('./exam-news')(lang, { pressDir, other, shell, relDir, esc, put, abs, worldFeature });
    homePage(lang, lang === 'vi' ? latestCount : latestCountEn, publicBank.questions.length);   // last: the home page counts lessons, practice questions and print packs made above
    searchIndex(lang);
  });
  await freshPages();

  fs.writeFileSync(path.join(OUT, '404.html'), recovery(site.name, false));
  writeDocumentLinks();
  // variation tables and function graphs 1/3 smaller on every page and in every data file (tools/fn-figures.js, 26/12/2026)
  const fnFigures = require('./fn-figures.js'), fnMarked = fnFigures.markDist(OUT, [], [ROOT]);
  console.log('Bảng biến thiên, đồ thị nhỏ đi 1/3: ' + fnMarked.pages + ' trang, ' + fnMarked.data + ' tệp dữ liệu.');
  slimPages(); // before writePwa: offline packs measure and hash the pages as they will be served
  await fullTextSearch();
  writePwa();
  const reviewDir = await require('./hk1')(OUT, ANALYTICS, site.url);
  urls.push({lang: 'vi', dir: reviewDir, altDir: null});
  for (const dir of [require('./hcm22/page').ROOT, ...['5', '9', '12'].map(g => require('./hcm22/page').ROOT + '/' + g)]) urls.push({lang: 'vi', dir, altDir: null});
  for (const g of ['', '/5', '/9', '/12']) urls.push({lang: 'vi', dir: require('./hp29/page').ROOT + g, altDir: null});
  urls.push(...require('./hcm22/de-that/page')(OUT, ANALYTICS, site.url).map((dir) => ({lang: 'vi', dir, altDir: null})));
  require('./hn18/render')(OUT, ANALYTICS);
  fs.mkdirSync(path.join(OUT, 'sai-lam-o-dau'), {recursive: true});
  fs.copyFileSync(path.join(__dirname, 'sai-lam.html'), path.join(OUT, 'sai-lam-o-dau', 'index.html'));
  urls.push({lang: 'vi', dir: 'sai-lam-o-dau', altDir: null});
  fs.mkdirSync(path.join(OUT, 'ao-thuat-toan'), {recursive: true});
  fs.copyFileSync(path.join(__dirname, 'ao-thuat-toan.html'), path.join(OUT, 'ao-thuat-toan', 'index.html'));
  urls.push({lang: 'vi', dir: 'ao-thuat-toan', altDir: null});
  urls.push(...require('./hn18/render').sitemap(OUT));
  stackLatePages('vi/on-hk1');
  urls.push({lang:'vi', dir:require('./hki-downloads').build(OUT, ANALYTICS), altDir:null});
  urls.push({lang:'vi', dir:require('./final2-bank.js')(OUT), altDir:null});
  urls.push({lang:'vi', dir:require('./hki-downloads').buildFinal2(OUT, ANALYTICS), altDir:null});
  urls.push({lang:'vi', dir:require('./hki-downloads').buildSecondMidterm(OUT, ANALYTICS), altDir:null});
  urls.push({lang:'vi', dir:require('./hki-downloads').buildMidterm(OUT, ANALYTICS), altDir:null});
  fnFigures.markDist(OUT, [], [ROOT]); // the pages written after the first pass (HK1 review, HCM, Hải Phòng, Hà Nội papers)
  for (const g of ['5', '9', '12']) urls.push({lang: 'vi', dir: 'vi/on-hk1/luyen-2026/' + g, altDir: null}); // 23/12/2026: the 30 practice papers were in no sitemap
  shareTagsForLatePages();
  writeSitemap();
  writeLlms();
  // Recheck the entire output including pages written after the offline packs.
  checkPages(OUT, htmlFiles(OUT), CF_BEACON);
  const size = sizeFuse();
  report();
  console.log('Dựng xong: ' + lessons.length + ' bài × 2 ngôn ngữ, ' + grades.length + ' lớp, ' + exams.length + ' kì thi -> ' + path.relative(process.cwd(), OUT) + '/ (' + size.mb.toFixed(0) + ' MB, ' + size.files + ' file, trong đó ' + size.stored + ' hình nằm ở kho R2 khi đăng)');
}

main().catch((e) => { console.error('LỖI: ' + (e && e.stack || e)); process.exit(1); });
