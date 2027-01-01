'use strict';
/*
 * Khám phá Toán học / Maths discoveries (sample, 22/12/2026, from the owner's direction "Nuôi dưỡng niềm vui khám phá").
 * One Markdown file per discovery and language, same file name in both: content/<lang>/discover/<id>.md.
 * Frontmatter: title, slug (address in that language), description, grade (1–12), lesson (id of the lesson it extends),
 * order, minutes. Body uses the lesson syntax; the usual shape is: big question (:::guess), try small cases (:::warmup,
 * table or picture), what you found (:::theorem), why it is true, extra challenges (:::exercise), looking back.
 * Pages: /vi/kham-pha/<slug>/ and /discover/<slug>/, index /vi/kham-pha/ and /discover/ (content/<lang>/discover.md,
 * list where it says [[discover-list]]). The lesson it extends gets one "Khám phá thêm" link in its end-of-lesson row.
 * build.js passes its helpers in (make(ctx)) so this file adds pages without new code paths in the lesson builder.
 */
const fs = require('fs');
const path = require('path');
const areaLab = require('../assets/discover-area.js');
const checkLab = require('../assets/discover-checks.js');

const trialLab = require('../assets/discover-trials.js');

const DIR = { vi: 'kham-pha', en: 'discover' };
const TEXT = {
  vi: { nav: 'Khám phá Toán học', grade: (n) => 'Lớp ' + n, mins: (n) => n + ' phút', more: 'Bài khám phá khác', all: 'Tất cả bài khám phá',
    lessonLink: 'Khám phá thêm', levels: { primary: 'Tiểu học', middle: 'Trung học cơ sở', high: 'Trung học phổ thông' } },
  en: { nav: 'Maths discoveries', grade: (n) => 'Grade ' + n, mins: (n) => n + ' min', more: 'More discoveries', all: 'All discoveries',
    lessonLink: 'Discover more', levels: { primary: 'Primary school', middle: 'Lower secondary school', high: 'Upper secondary school' } }
};

function make(ctx) {
  const { ROOT, LANGS, LANG, px, grades, lessons, parseFront, render, marked, katex, esc, relDir, homeDir, lessonDir, other,
    UI, pageActions, resolveLinks, put, shell, abs, crumbLD, seoTitle, clip, isoDay, gitDate, maxDay, loadPage, fail, warn } = ctx;
  const ITEMS = { vi: [], en: [] };
  const hubDir = (lang) => px.join(LANG[lang].prefix, DIR[lang]);
  const itemDir = (lang, it) => px.join(hubDir(lang), it.meta.slug);
  const hub = {};

  function load() {
    const ids = {};
    LANGS.forEach((lang) => {
      const dir = path.join(ROOT, 'content', lang, 'discover');
      if (!fs.existsSync(dir)) return;
      fs.readdirSync(dir).filter((f) => f.endsWith('.md')).forEach((f) => { (ids[f] = ids[f] || []).push(lang); });
    });
    Object.keys(ids).forEach((f) => {
      if (ids[f].length !== LANGS.length) { fail('content/*/discover/' + f + ': cần có đủ bản ở cả hai ngôn ngữ.'); return; }
      const pages = {};
      LANGS.forEach((lang) => {
        const rel = 'content/' + lang + '/discover/' + f;
        const { meta, body } = parseFront(fs.readFileSync(path.join(ROOT, rel), 'utf8'), rel);
        const grade = grades.find((g) => !g.exam && String(g.n) === String(meta.grade));
        const lesson = lessons.find((l) => l.id === meta.lesson && l.chapter.grade === grade);
        if (!meta.title || !meta.slug || !/^[a-z0-9-]+$/.test(meta.slug)) { fail(rel + ': cần "title" và "slug" (chữ thường, số, gạch nối).'); return; }
        if (!grade) { fail(rel + ': "grade" phải là một lớp 1–12 có trong data/curriculum.json.'); return; }
        if (meta.lesson && !lesson) { fail(rel + ': "lesson" ' + meta.lesson + ' không phải bài của lớp ' + meta.grade + '.'); return; }
        try {
          pages[lang] = { id: f.replace(/\.md$/, ''), meta, rel, grade, lesson, order: Number(meta.order) || 99, minutes: Number(meta.minutes) || 0,
            rendered: render(body, { marked, katex, lang, young: grade.n <= 5, warn: (m) => warn(rel + ': ' + m) }), modified: isoDay(gitDate(rel)) };
        } catch (e) { fail(rel + ': ' + e.message); }
      });
      if (LANGS.every((l) => pages[l])) LANGS.forEach((l) => { pages[l].pair = pages; ITEMS[l].push(pages[l]); });
    });
    LANGS.forEach((l) => {
      ITEMS[l].sort((a, b) => a.grade.n - b.grade.n || a.order - b.order || a.id.localeCompare(b.id));
      if (ITEMS[l].length) hub[l] = loadPage(l, 'discover');
    });
  }

  function list(lang, d, skip) {
    const X = TEXT[lang];
    let level = '';
    const items = ITEMS[lang].filter((it) => it !== skip);
    return items.map((it) => {
      const head = !skip && it.grade.level !== level ? '<h2 class="dc-level">' + esc(X.levels[it.grade.level] || '') + '</h2>\n' : '';
      level = it.grade.level;
      return head + '<p class="dc-item"><a href="' + relDir(d, itemDir(lang, it)) + '"><b>' + esc(it.meta.title) + '</b></a><br><small>' +
        esc(X.grade(it.grade.n) + (it.minutes ? ' · ' + X.mins(it.minutes) : '')) + '</small> ' + esc(it.meta.description || '') + '</p>';
    }).join('\n');
  }

  function areaRoute(lang, dir) {
    const entries = ITEMS[lang].filter(it => it.meta.area);
    if (!entries.length) return '';
    const title = lang === 'vi' ? 'Khám phá diện tích qua hình vẽ tương tác' : 'Explore area with interactive diagrams';
    const links = entries.map(it => '<a href="' + relDir(dir, itemDir(lang, it)) + '" title="' + esc(it.meta.title) + '">' +
      esc(TEXT[lang].grade(it.grade.n)) + '</a>');
    return '<nav id="area" class="area-route" aria-label="' + title + '"><b>' + title + '</b><div>' + links.join('') + '</div></nav>';
  }

  function trialRoute(lang, dir) {
    const entries = ITEMS[lang].filter(it => it.meta.trial);
    if (!entries.length) return '';
    const title = lang === 'vi' ? 'Thử sức với Toán lớp 6–8' : 'Hands-on maths for grades 6–8';
    const links = entries.map(it => '<a href="' + relDir(dir, itemDir(lang, it)) + '" title="' + esc(it.meta.title) + '">' +
      esc(TEXT[lang].grade(it.grade.n) + ' · ' + it.meta.short) + '</a>');
    return '<nav id="trials" class="area-route" aria-label="' + title + '"><b>' + title + '</b><div>' + links.join('') + '</div></nav>';
  }

  function checkRoute(lang, dir) {
    const entries = ITEMS[lang].filter(it => it.meta.check);
    if (!entries.length) return '';
    const title = lang === 'vi' ? 'Dự đoán rồi kiểm tra' : 'Predict and check';
    const short = {
      brackets: ['Dấu trừ trước ngoặc', 'Subtracting brackets'],
      square: ['Bình phương', 'Squares'],
      parabola: ['Parabol', 'Parabolas'],
      quartiles: ['Tứ phân vị', 'Quartiles']
    };
    const links = entries.map(it => '<a href="' + relDir(dir, itemDir(lang, it)) + '" title="' + esc(it.meta.title) + '">' +
      esc(TEXT[lang].grade(it.grade.n) + ' · ' + short[it.meta.check][lang === 'vi' ? 0 : 1]) + '</a>');
    return '<nav id="predict" class="area-route" aria-label="' + title + '"><b>' + title + '</b><div>' + links.join('') + '</div></nav>';
  }

  function hubPage(lang) {
    const page = hub[lang];
    if (!page) return;
    const T = UI[lang], d = hubDir(lang), alt = hubDir(other(lang));
    const html = resolveLinks(page.rendered.html, d, lang, 'discover').replace('<p>[[discover-list]]</p>', () => trialRoute(lang, d) + checkRoute(lang, d) + areaRoute(lang, d) + list(lang, d));
    const body = '<article class="lesson about dc-hub"><nav class="crumbs" aria-label="' + esc(T.breadcrumb) + '"><a href="' + relDir(d, homeDir(lang)) + '">' + esc(T.home) + '</a></nav>\n' +
      '<h1>' + esc(page.meta.title) + '</h1>\n<div class="prose">\n' + html + '\n</div></article>';
    put(lang, d, alt, shell({ lang, dir: d, altDir: alt, styles: ['assets/discover-area.css'], title: page.meta.seotitle || seoTitle(page.meta.title), description: page.meta.description || clip(page.meta.title, 160), body,
      jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: page.meta.title, url: abs(d) }])] }),
      maxDay(ITEMS[lang].map((it) => it.modified).concat(page.modified)));
  }

  function itemPage(lang, it) {
    const T = UI[lang], X = TEXT[lang], d = itemDir(lang, it), alt = itemDir(other(lang), it.pair[other(lang)]), hd = hubDir(lang);
    const title = hub[lang] ? hub[lang].meta.title : X.nav;
    const labs = [
      ['area', areaLab, 'area', 'area', 'Xem các bài khác về diện tích', 'Explore more area diagrams'],
      ['check', checkLab, 'checks', 'predict', 'Thử các bài dự đoán khác', 'Try more predictions'],
      ['trial', trialLab, 'trials', 'trials', 'Thử các bài khác cho lớp 6–8', 'Try more activities for grades 6–8']
    ].filter(([key]) => it.meta[key]);
    let asset = '';
    let article = resolveLinks(it.rendered.html, d, lang, it.rel);
    if (labs.length) {
      const [key, lab, name, route, vi, en] = labs[0];
      asset = 'assets/discover-' + name;
      const marker = '<p>[[' + key + '-lab]]</p>';
      if (article.split(marker).length !== 2 || labs.length !== 1) fail(it.rel + ': expected a single interactive diagram');
      article = article.replace(marker, () => lab.html(it.meta[key], lang));
      article += '<p><a href="' + relDir(d, hd) + '#' + route + '">' + (lang === 'vi' ? vi : en) + '</a></p>';
    }
    const body = '<article class="lesson about dc-item-page"><nav class="crumbs" aria-label="' + esc(T.breadcrumb) + '"><a href="' + relDir(d, homeDir(lang)) + '">' + esc(T.home) + '</a> › <a href="' + relDir(d, hd) + '">' + esc(title) + '</a></nav>\n' +
      '<h1>' + esc(it.meta.title) + '</h1>\n<p class="meta">' + esc(X.grade(it.grade.n) + (it.minutes ? ' · ' + X.mins(it.minutes) : '')) + '</p>\n' + pageActions(lang, d) +
      '<div class="prose">\n' + article + '\n</div>\n' +
      (ITEMS[lang].length > 1 ? '<section class="dc-more"><h2>' + esc(X.more) + '</h2>' + list(lang, d, it) + '</section>\n' : '') +
      '<p><a href="' + relDir(d, hd) + '">← ' + esc(X.all) + '</a></p></article>';
    put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: it.meta.seotitle || seoTitle(it.meta.title), description: it.meta.description, body, ogType: 'article',
      math: it.rendered.math > 0, styles: asset ? [asset + '.css'] : [],
      scripts: ['assets/learn.js'].concat(asset ? [asset + '.js'] : []),
      jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: title, url: abs(hd) }, { name: it.meta.title, url: abs(d) }])] }), it.modified);
  }

  function build(lang) {
    if (!ITEMS[lang].length) return;
    hubPage(lang);
    ITEMS[lang].forEach((it) => itemPage(lang, it));
  }

  /* one short link in the end-of-lesson row of the lesson a discovery extends (the row does not wrap on phones, so no title in the label) */
  function lessonLink(lang, d, lessonId) {
    return ITEMS[lang].filter((it) => it.lesson && it.lesson.id === lessonId).map((it) =>
      ' <a class="jr-link" href="' + relDir(d, itemDir(lang, it)) + '" title="' + esc(it.meta.title) + '">🔭 ' + esc(TEXT[lang].lessonLink) + '</a>').join('');
  }
  const footLink = (lang) => (ITEMS[lang].length ? [hubDir(lang), TEXT[lang].nav] : null);

  return { load, build, lessonLink, footLink, hubDir, items: ITEMS };
}

module.exports = { make, DIR };
