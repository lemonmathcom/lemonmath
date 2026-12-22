'use strict';
/*
 * Các tuần trước của Câu đố tuần / Weekly puzzle archive (22/12/2026, owner chose "Làm trang lưu").
 * The current puzzle stays in content/<lang>/weekly-puzzle.md (frontmatter week: YYYY-MM-DD, name: short title).
 * Past weeks: content/<lang>/weekly-puzzles/<YYYY-MM-DD>.md, same file name in both languages, solution open (no "opens").
 * Before replacing weekly-puzzle.md with a new week, run `python3 tools/qa/luu-cau-do.py`: it copies the current puzzle
 * of both languages into weekly-puzzles/<week>.md. Pages: /vi/cau-do-tuan/cac-tuan-truoc/ and /weekly-puzzle/past-weeks/
 * (current week first, then past weeks newest first), one page per past week /vi/cau-do-tuan/<week>/ and
 * /weekly-puzzle/<week>/. The current puzzle page gets a link to the list.
 */
const fs = require('fs');
const path = require('path');

const LIST = { vi: 'cac-tuan-truoc', en: 'past-weeks' };
const TEXT = {
  vi: { listTitle: 'Các tuần trước của Câu đố tuần', listDesc: 'Tất cả Câu đố tuần của Lemonmath kèm lời giải đầy đủ. Mỗi câu đố ai cũng bắt đầu được, ai thích thì đi xa đến đâu cũng được.',
    lead: 'Mỗi tuần Lemonmath đăng một câu đố toán vui, lời giải mở vào tuần sau. Ở đây bạn tìm lại được mọi câu đố đã qua, kèm lời giải.',
    now: 'Tuần này', past: 'Các tuần đã qua', none: 'Câu đố của tuần trước sẽ được lưu ở đây khi câu đố mới lên trang.',
    link: 'Xem các tuần trước', back: 'Câu đố tuần này', all: 'Tất cả các tuần', week: (w) => 'Tuần bắt đầu ' + w.split('-').reverse().join('/') },
  en: { listTitle: 'Past weekly puzzles', listDesc: 'Every Lemonmath weekly puzzle with full solutions. Anyone can make a start, and keen solvers can go as far as they like.',
    lead: 'Each week Lemonmath posts one fun maths puzzle, with the solution the following week. Here you can find every past puzzle, solutions included.',
    now: 'This week', past: 'Past weeks', none: 'Last week’s puzzle will be kept here once a new puzzle goes up.',
    link: 'See past weeks', back: 'This week’s puzzle', all: 'All weeks', week: (w) => 'Week starting ' + new Date(w + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) }
};

function make(ctx) {
  const { ROOT, LANGS, LANG, px, puzzleDir, parseFront, render, marked, katex, esc, relDir, homeDir, other, UI, pageActions, resolveLinks,
    put, shell, abs, crumbLD, seoTitle, isoDay, gitDate, maxDay, fail, warn } = ctx;
  const PAST = { vi: [], en: [] };
  const listDir = (lang) => px.join(puzzleDir(lang), LIST[lang]);
  const weekDir = (lang, p) => px.join(puzzleDir(lang), p.week);
  const current = {};

  function load(currentPages) {
    LANGS.forEach((l) => { current[l] = currentPages[l]; });
    const ids = {};
    LANGS.forEach((lang) => {
      const dir = path.join(ROOT, 'content', lang, 'weekly-puzzles');
      if (!fs.existsSync(dir)) return;
      fs.readdirSync(dir).filter((f) => f.endsWith('.md')).forEach((f) => { (ids[f] = ids[f] || []).push(lang); });
    });
    Object.keys(ids).forEach((f) => {
      if (ids[f].length !== LANGS.length) { fail('content/*/weekly-puzzles/' + f + ': cần có đủ bản ở cả hai ngôn ngữ.'); return; }
      if (!/^\d{4}-\d{2}-\d{2}\.md$/.test(f)) { fail('content/*/weekly-puzzles/' + f + ': tên file phải là ngày đầu tuần YYYY-MM-DD.md'); return; }
      const pages = {};
      LANGS.forEach((lang) => {
        const rel = 'content/' + lang + '/weekly-puzzles/' + f;
        const { meta, body } = parseFront(fs.readFileSync(path.join(ROOT, rel), 'utf8'), rel);
        if (!meta.title) { fail(rel + ': cần "title".'); return; }
        try {
          pages[lang] = { week: f.replace(/\.md$/, ''), meta, rel, rendered: render(body, { marked, katex, lang, warn: (m) => warn(rel + ': ' + m) }), modified: isoDay(gitDate(rel)) };
        } catch (e) { fail(rel + ': ' + e.message); }
      });
      if (LANGS.every((l) => pages[l])) LANGS.forEach((l) => { pages[l].pair = pages; PAST[l].push(pages[l]); });
    });
    // the current week is shown on the main page, not again as a past week
    LANGS.forEach((l) => {
      const cw = current[l] && current[l].meta.week;
      PAST[l] = PAST[l].filter((p) => p.week !== cw).sort((a, b) => b.week.localeCompare(a.week));
    });
  }

  function item(lang, d, href, title, sub) {
    return '<p class="dc-item"><a href="' + href + '"><b>' + esc(title) + '</b></a><br><small>' + esc(sub) + '</small></p>';
  }

  function listPage(lang) {
    const T = UI[lang], X = TEXT[lang], d = listDir(lang), alt = listDir(other(lang)), cur = current[lang];
    const nowHtml = cur ? '<h2>' + esc(X.now) + '</h2>' + item(lang, d, relDir(d, puzzleDir(lang)), cur.meta.name || cur.meta.title, cur.meta.week ? X.week(cur.meta.week) : '') : '';
    const pastHtml = '<h2>' + esc(X.past) + '</h2>' + (PAST[lang].length ? PAST[lang].map((p) => item(lang, d, relDir(d, weekDir(lang, p)), p.meta.name || p.meta.title, X.week(p.week))).join('\n') : '<p>' + esc(X.none) + '</p>');
    const body = '<article class="lesson about"><nav class="crumbs" aria-label="' + esc(T.breadcrumb) + '"><a href="' + relDir(d, homeDir(lang)) + '">' + esc(T.home) + '</a> › <a href="' + relDir(d, puzzleDir(lang)) + '">' + esc(cur ? cur.meta.title : X.back) + '</a></nav>\n' +
      '<h1>' + esc(X.listTitle) + '</h1>\n<div class="prose">\n<p>' + esc(X.lead) + '</p>\n' + nowHtml + '\n' + pastHtml + '\n</div></article>';
    put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: seoTitle(X.listTitle), description: X.listDesc, body,
      jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: cur ? cur.meta.title : X.back, url: abs(puzzleDir(lang)) }, { name: X.listTitle, url: abs(d) }])] }),
      maxDay(PAST[lang].map((p) => p.modified).concat(cur ? cur.modified : '')));
  }

  function weekPage(lang, p) {
    const T = UI[lang], X = TEXT[lang], d = weekDir(lang, p), alt = weekDir(other(lang), p.pair[other(lang)]);
    const body = '<article class="lesson about puzzle"><nav class="crumbs" aria-label="' + esc(T.breadcrumb) + '"><a href="' + relDir(d, homeDir(lang)) + '">' + esc(T.home) + '</a> › <a href="' + relDir(d, listDir(lang)) + '">' + esc(X.listTitle) + '</a></nav>\n' +
      '<h1>' + esc(p.meta.title) + '</h1>\n' + pageActions(lang, d) + '<div class="prose">\n' + resolveLinks(p.rendered.html, d, lang, p.rel) + '\n</div>\n' +
      '<p><a href="' + relDir(d, puzzleDir(lang)) + '">→ ' + esc(X.back) + '</a> · <a href="' + relDir(d, listDir(lang)) + '">' + esc(X.all) + '</a></p></article>';
    put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: seoTitle(p.meta.title), description: p.meta.description || X.listDesc, body, math: p.rendered.math > 0,
      scripts: ['assets/learn.js'],
      jsonld: [crumbLD([{ name: T.home, url: abs(homeDir(lang)) }, { name: X.listTitle, url: abs(listDir(lang)) }, { name: p.meta.title, url: abs(d) }])] }), p.modified);
  }

  function build(lang) {
    if (!current[lang]) return;
    listPage(lang);
    PAST[lang].forEach((p) => weekPage(lang, p));
  }

  /* the line under the current puzzle that opens the list of weeks */
  function link(lang, d) {
    return current[lang] ? '<p class="pack-link"><a href="' + relDir(d, listDir(lang)) + '">' + esc(TEXT[lang].link) + ' →</a></p>' : '';
  }

  return { load, build, link };
}

module.exports = { make, LIST };
