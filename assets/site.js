/*
 * Lemonmath: small enhancements.
 * Every page is complete HTML and works without this file. It only adds:
 * the light/dark switch, the mobile menu, search, progress ticks and a language hint.
 */
(function () {
  'use strict';

  var d = document;
  var root = d.documentElement;

  function $(s, r) { return (r || d).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var isVi = root.lang === 'vi';

  /* ---------- light / dark ---------- */
  var themeBtn = $('#theme-btn');
  if (themeBtn) {
    themeBtn.hidden = false;
    themeBtn.addEventListener('click', function () {
      var cur = root.getAttribute('data-theme') ||
        (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      var next = cur === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      lsSet('lm-theme', next);
    });
  }

  /* ---------- menu drawer (phones and tablets): main menu + lessons of the grade ---------- */
  var menuBtn = $('#menu-btn');
  var sidebar = $('#sidebar');
  var scrim = $('#scrim');
  var menuClose = $('#menu-close');
  if (menuBtn && sidebar && scrim) {
    menuBtn.hidden = false;
    if (menuClose) menuClose.hidden = false;
    var setMenu = function (open) {
      sidebar.classList.toggle('open', open);
      scrim.hidden = !open;
      d.body.classList.toggle('menu-open', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        var cur = $('a[aria-current="page"]', sidebar);
        if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: 'center' });
      }
    };
    menuBtn.addEventListener('click', function () { setMenu(!sidebar.classList.contains('open')); });
    if (menuClose) menuClose.addEventListener('click', function () { setMenu(false); menuBtn.focus(); });
    scrim.addEventListener('click', function () { setMenu(false); });
    sidebar.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) setMenu(false); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 960 && sidebar.classList.contains('open')) setMenu(false); });
  }

  /* ---------- formulas: never cut in two, never wider than their box ----------
     A formula does not wrap (style.css: .katex nowrap): it moves to the next line whole. One that is wider than its
     whole box (a narrow phone, a long equation):
       1. one that would need to shrink below 85 % is set again on several lines, the way a textbook writes it (only
          when the page has KaTeX in the browser; undone when the box grows). It is cut at the most natural place that
          is enough: between separate statements ("x = 0, y = 3"), then before each ⇒ or ⇔, and only then one "=" per
          line, lined up under each other;
       2. what is still too wide is drawn smaller, down to 72 % of its size;
       3. only past that does it scroll sideways on its own (.katex-wide). The page itself never scrolls sideways. */
  var MATH_MIN = 0.72, MATH_REFLOW = 0.85, reflowed = [];
  /* math rows: start (pure text work, tested by tools/test/math-rows.test.js) */
  var REL = /^(?:=|<|>|\\(?:approx|leq?|geq?|leqslant|geqslant|lt|gt|neq?|to|equiv|simeq|sim)(?![a-zA-Z]))/;
  var INEQ = /^(?:<|>|\\(?:leq?|geq?|leqslant|geqslant|lt|gt)(?![a-zA-Z]))/;
  var ARROW = /^\\(?:Rightarrow|Leftrightarrow|Longrightarrow|Longleftrightarrow|implies|iff)(?![a-zA-Z])/;
  var GAP = /^[,;.]?(?:\s|~|\\[ ,:;!]|\\q?quad(?![a-zA-Z]))*/;
  var WORD = /^\\text\s*\{\s*(?:và|hoặc|hay|nên|suy ra|do đó|tức là|với|khi|nếu|vì|and|or|so|hence|that is|for|if|when|where|with)(?=[\s}])[^{}]*\}(?:\s|~|\\[ ,:;!]|\\q?quad(?![a-zA-Z]))*/;
  // the places at the top level of a formula where a line may end: { at: next line starts here, end: this line ends here,
  // kind: 0 between two statements, 1 before ⇒ ⇔, 2 before = < >, }; null when the formula must stay in one piece
  var mathCuts = function (tex) {
    if (/\\begin|\\\\|&/.test(tex)) return null;
    var cuts = [], depth = 0, i = 0, m, c, rest;
    while (i < tex.length) {
      c = tex.charAt(i); rest = tex.slice(i);
      if ((m = /^\\(left|right)(?![a-zA-Z])\s*(?:\\[a-zA-Z]+|\\.|.)/.exec(rest))) { depth += m[1] === 'left' ? 1 : -1; i += m[0].length; if (depth < 0) return null; continue; }
      if (i > 0 && !depth) {
        if ((m = WORD.exec(rest))) {
          if (!cuts.length || cuts[cuts.length - 1].at !== i) cuts.push({ at: i, end: i, kind: 0 });
          i += m[0].length; continue;
        }
        m = GAP.exec(rest)[0];
        if (/quad/.test(m) || (/^[,;]/.test(m) && !(m.length === 1 && /\d$/.test(tex.slice(0, i)) && /^\d/.test(tex.slice(i + 1))))) {
          cuts.push({ at: i + m.length, end: i + (/^[,;.]/.test(m) ? 1 : 0), kind: 0 });
          i += m.length; continue;
        }
        if (ARROW.test(rest)) cuts.push({ at: i, end: i, kind: 1 });
        else if (REL.test(rest)) cuts.push({ at: i, end: i, kind: 2, ineq: INEQ.test(rest) });
      }
      if (c === '\\') {
        m = (/^\\(?:[a-zA-Z]+|[^])/.exec(rest) || [c])[0];
        if (m === '\\{') depth++; else if (m === '\\}') depth--;
        i += m.length;
      } else {
        if (c === '{' || c === '(' || c === '[') depth++;
        else if (c === '}' || c === ')' || c === ']') depth--;
        i++;
      }
      if (depth < 0) return null;
    }
    if (depth) return null;
    // a comma or a space parts two statements only when each side says something ("x = 1, 2, 3" is one statement)
    var says = function (from, to) { return cuts.some(function (x) { return x.kind && x.at >= from && x.at < to; }); }, last = 0;
    cuts = cuts.filter(function (x, j) {
      if (x.kind) return true;
      var next = tex.length;
      for (var n = j + 1; n < cuts.length; n++) if (!cuts[n].kind) { next = cuts[n].at; break; }
      if (!says(last, x.at) || !says(x.at, next)) return false;
      last = x.at;
      return true;
    });
    return cuts.length < 2 ? null : cuts;
  };
  // steps the writer already lined up, an "aligned" of two columns, A & = B, & = C -> [[A, = B], [, = C]]; null for anything else
  var writtenSteps = function (tex) {
    var m = /^\\begin\{aligned\}([^]*)\\end\{aligned\}$/.exec(tex);
    if (!m || /\\begin|\\&|\\\\\s*\[/.test(m[1])) return null;
    var rows = m[1].replace(/\\\\\s*$/, '').split('\\\\').map(function (r) { return r.split('&').map(function (x) { return x.trim(); }); });
    return rows.every(function (r) { return r.length === 2; }) ? rows : null;
  };
  // a long left side takes the room of every step: give it a line of its own, the steps go under it, a little to the right
  var hang = function (rows) {
    var out = [];
    rows.forEach(function (r) {
      if (r.length === 1) { out.push(r); return; }
      if (r[0]) out.push([r[0]]);
      out.push(['\\quad ' + r[1].replace(/^(?:\\q?quad(?![a-zA-Z])\s*)+/, '')]);
    });
    return out;
  };
  // the ways to write the formula on several lines, fewest lines first. A line is a list of cells: one cell stands at
  // the left edge; two cells are lined up at their "="
  var mathRows = function (tex) {
    var steps = writtenSteps(tex);
    // only one chain, A = B = C: in a list such as "(1; 2) : 4 ≤ 5" every line has a left side that belongs with its right one
    if (steps) return steps.length > 1 && steps[0][0] && steps.every(function (r, i) { return (!i || !r[0]) && (REL.test(r[1]) || ARROW.test(r[1])); }) ? [steps, hang(steps)] : [];
    var cuts = mathCuts(tex), ways = [];
    if (!cuts) return ways;
    var cell = function (from, to) { return tex.slice(from, to).replace(/(?:\\q?quad(?![a-zA-Z])|\\[ ,:;!]|~|\s)+$/, '').replace(/^\s+/, ''); };
    var parts = function (kind) { // the formula cut at every place of this kind or a better one
      var from = 0, out = [];
      cuts.forEach(function (x) { if (x.kind <= kind) { out.push([from, x.end]); from = x.at; } });
      return out.concat([[from, tex.length]]);
    };
    var has = function (kind) { return cuts.some(function (x) { return x.kind === kind; }); };
    if (has(0)) ways.push(parts(0).map(function (p) { return [cell(p[0], p[1])]; }));
    if (has(1)) ways.push(parts(1).map(function (p) { return [cell(p[0], p[1])]; }));
    if (has(2)) {
      var rows = [], clauses = parts(1);
      clauses.forEach(function (p) {
        var rel = cuts.filter(function (x) { return x.kind === 2 && x.at > p[0] && x.at < p[1]; });
        if (!rel.length) { rows.push([cell(p[0], p[1])]); return; }
        if (clauses.length > 1 && rel.length === 2 && rel[0].ineq && rel[1].ineq) rel.pop(); // 0 < x < 15 stays whole
        rel.forEach(function (x, j) { rows.push([j ? '' : cell(p[0], x.at), cell(x.at, j + 1 < rel.length ? rel[j + 1].at : p[1])]); });
      });
      if (!ways.length || rows.length > ways[ways.length - 1].length) ways.push(rows);
      ways.push(hang(rows));
    }
    return ways;
  };
  /* math rows: end */
  // formula k -> { old: what it replaces, els: the ways to write it on several lines }, or null
  var reflow = function (k, display) {
    if (!window.katex) return null;
    var ann = k.querySelector('annotation[encoding="application/x-tex"]');
    var tex = ann && ann.textContent.trim(), st = display ? '' : '\\textstyle ';
    if (!tex) return null;
    if (/^\\displaystyle(?![a-zA-Z])/.test(tex)) { st = '\\displaystyle '; tex = tex.slice(13).trim(); } // keep the size the writer asked for, on every line
    var ways = mathRows(tex);
    if (!ways.length) return null;
    // a formula from inside a sentence becomes a block of its own; the bracket and punctuation glued to it
    // (render.js .mnb) move into the formula, so no line starts with "." or ","
    var old = display ? k.parentNode : k, pre = '', post = '';
    if (!display && k.parentNode.classList.contains('mnb')) {
      old = k.parentNode;
      var a = k.previousSibling, b = k.nextSibling;
      pre = a && a.nodeType === 3 ? a.textContent : '';
      post = b && b.nodeType === 3 ? b.textContent : '';
    }
    var txt = function (x) { return x ? '\\text{' + x.replace(/[\\{}]/g, '') + '}' : ''; };
    var els = [];
    ways.forEach(function (rows) {
      var body = rows.map(function (r, j) {
        var one = r.length === 1, head = j ? '' : txt(pre), tail = j === rows.length - 1 ? txt(post) : '';
        return one ? '&' + head + st + r[0] + tail : head + st + r[0] + '&' + st + r[1] + tail;
      }).join(' \\\\ ');
      try {
        var t = d.createElement('template');
        t.innerHTML = window.katex.renderToString('\\begin{aligned}' + body + '\\end{aligned}',
          { displayMode: true, throwOnError: true, strict: 'ignore', trust: false, output: 'htmlAndMathml' });
        t.content.firstChild.classList.add('katex-reflow');
        els.push(t.content.firstChild);
      } catch (e) { /* this way cannot be drawn: the next one may */ }
    });
    return els.length ? { old: old, els: els, at: -1, fit: [] } : null;
  };
  var showWay = function (r, i) { // put way i on the page
    var now = r.at < 0 ? r.old : r.els[r.at];
    now.parentNode.replaceChild(r.els[i], now);
    r.at = i;
  };
  var mathNeed = function (k) { // [k, available / needed, font size in px, display?] when k is wider than its box
    if (k.closest('.lp-page')) return null; // A4 paper pages are laid out by assets/paper.js
    var host = k.parentNode, avail, need, disp = host.classList.contains('katex-display');
    if (disp) {
      avail = host.clientWidth; need = host.scrollWidth;
    } else {
      var box = host;
      while (box && box !== d.body && getComputedStyle(box).display === 'inline') box = box.parentNode;
      if (!box) return null;
      var cs = getComputedStyle(box);
      avail = box.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
      // (lessons and exams cap an inline formula at its box and let it scroll: its scrollWidth is its real width)
      need = Math.max(k.getBoundingClientRect().width, k.scrollWidth);
    }
    return avail > 0 && need > avail + 1 ? [k, avail / need, parseFloat(getComputedStyle(k).fontSize), disp] : null;
  };
  var fitMath = function () {
    // undo the last pass first: the box may have grown since (phone turned, menu closed)
    reflowed.forEach(function (x) { if (x[0].parentNode) x[0].parentNode.replaceChild(x[1], x[0]); });
    reflowed = [];
    $$('.main .katex-wide, .main .katex-fit').forEach(function (k) { k.classList.remove('katex-wide', 'katex-fit'); k.style.fontSize = ''; });
    // lay out the answer options first (formulas at full size), then fit what still overflows
    fitOpts();
    var todo = [], again = [];
    $$('.main .katex').forEach(function (k) { var t = mathNeed(k); if (t) todo.push(t); }); // read all, then change
    todo = todo.filter(function (t) {
      if (t[1] * 0.985 >= MATH_REFLOW) return true;
      var r = reflow(t[0], t[3]);
      if (!r) return true;
      again.push(r);
      return false;
    });
    // the fewest lines that fit; when none does, the way that needs the least shrinking
    var need = function (r) { return mathNeed(r.els[r.at].querySelector('.katex')); };
    for (var open = again; open.length;) {
      open.forEach(function (r) { showWay(r, r.at + 1); });
      open.forEach(function (r) { var t = need(r); r.fit.push(t ? t[1] * 0.985 : 1); });
      open = open.filter(function (r) { return r.fit[r.at] < MATH_REFLOW && r.at + 1 < r.els.length; });
    }
    again.forEach(function (r) {
      var best = r.at;
      if (r.fit[best] < MATH_REFLOW) { // a way with more lines must earn them
        best = 0;
        r.fit.forEach(function (x, i) { if (x > r.fit[best] + 0.03) best = i; });
      }
      if (best !== r.at) showWay(r, best);
      reflowed.push([r.els[best], r.old]);
    });
    again.forEach(function (r) { var t = need(r); if (t) todo.push(t); });
    todo.forEach(function (t) {
      var k = t[0], r = t[1] * 0.985;
      k.style.fontSize = (t[2] * Math.max(r, MATH_MIN)).toFixed(2) + 'px';
      k.classList.add('katex-fit');
      if (r < MATH_MIN && !t[3]) k.classList.add('katex-wide');
    });
    d.documentElement.classList.add('lm-fit');
  };
  window.lmFitMath = fitMath; // assets/math.js calls it again after drawing the formulas the build left as TeX
  /* answer options that do not fit side by side: four per row -> two per row -> one per row */
  const optionSelector = [
    '.mc-opts', '.qz-opts', '.qb-prompt .qb-options', '.worksheet-choice-list[type="A"]',
    '.mock-choices', '.mpb-choices', '.in-choices', '.jr-plan-options', '.jn-opts', '.ar-opts',
    '.tq-opts', '.lv-opts', '.ws-mc'
  ].join(',');
  function isMultipleChoice(group) {
    if (group.closest('.qb-print, .lp-page')) return false;
    if (group.matches('.jr-plan-options')) return group.children.length === 5; // includes “unsure”
    if (group.children.length !== 4) return false;
    if (group.matches('.mc-opts, .qb-options, .mock-choices')) return group.firstElementChild.querySelector('b')?.textContent === 'A.';
    if (group.matches('.mpb-choices, .in-choices')) return group.firstElementChild.matches('label');
    return true;
  }
  // Let the grid size each track to its longest answer. Test all grids together
  // so a long worksheet needs only one layout pass per candidate column count.
  function fitOpts(groups = d.querySelectorAll(optionSelector)) {
    let pending = Array.from(groups).filter(isMultipleChoice);
    for (const count of [4, 2, 1]) {
      pending.forEach(group => group.dataset.mcColumns = count);
      if (count > 1) pending = pending.filter(group => group.scrollWidth > group.clientWidth);
    }
  }
  const widths = new WeakMap();
  const observer = window.ResizeObserver && new ResizeObserver(entries => {
    const changed = [];
    for (const { target, contentRect } of entries) {
      if (widths.get(target) === contentRect.width) continue;
      widths.set(target, contentRect.width);
      if (contentRect.width) changed.push(target);
    }
    fitOpts(changed);
  });
  function watchOptions(group) {
    if (observer) observer.observe(group);
  }
  d.querySelectorAll(optionSelector).forEach(watchOptions);
  new MutationObserver(records => {
    const changed = new Set();
    for (const record of records) {
      const parent = record.target.parentElement?.closest(optionSelector);
      const group = record.target.matches?.(optionSelector) ? record.target : parent;
      if (group) changed.add(group);
      for (const node of record.addedNodes) {
        if (node.nodeType !== 1 || group || !node.isConnected) continue;
        if (node.matches(optionSelector)) changed.add(node);
        if (node.childElementCount) node.querySelectorAll(optionSelector).forEach(item => changed.add(item));
      }
    }
    changed.forEach(item => {
      watchOptions(item);
      if (!isMultipleChoice(item)) delete item.dataset.mcColumns;
    });
    if (changed.size) fitOpts(changed);
  }).observe(d.body, { subtree: true, childList: true, characterData: true });
  d.addEventListener('load', event => {
    const group = event.target.closest?.(optionSelector);
    if (group) fitOpts([group]);
  }, true);
  if (d.fonts) d.fonts.addEventListener('loadingdone', () => fitOpts());
  var fitT, fitSoon = function () { clearTimeout(fitT); fitT = setTimeout(fitMath, 150); };
  if ($('.main .katex') || $(optionSelector) || $('.lm-m') || !observer) {
    fitMath();
    window.addEventListener('load', fitMath);
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(fitMath);
    window.addEventListener('resize', fitSoon);
    d.addEventListener('toggle', function () { fitMath(); }, true);
  }
  // tools that draw their formulas after the page has loaded (teacher, classroom, homework, arena pages):
  // fit those too. Lesson pages leave that to assets/math.js, which calls lmFitMath itself.
  if (window.MutationObserver && $('.main') && !$('.lm-m')) {
    var mathWatched = false;
    new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        for (var j = 0; j < list[i].addedNodes.length; j++) {
          var n = list[i].addedNodes[j];
          if (n.nodeType === 1 && (n.classList.contains('katex') || n.querySelector('.katex'))) {
            if (!mathWatched) { mathWatched = true; window.addEventListener('resize', fitSoon); }
            fitSoon();
            return;
          }
        }
      }
    }).observe($('.main'), { childList: true, subtree: true });
  }

  /* ---------- progress (saved in this browser only; shared by both languages) ---------- */
  var done = [];
  try {
    done = JSON.parse(lsGet('lm-done') || '[]');
    if (!Array.isArray(done)) done = [];
  } catch (e) { done = []; }
  function isDone(id) { return done.indexOf(id) !== -1; }

  /* ---------- learning journal: every marked test, kept in this browser (the "My progress" page reads it) ----------
     lm-log     [{ id, t: time, l: lesson id, q: test no. on the page, k: 'quiz' | 'test' | 'paper', g: points, m: out of,
                   v: { NB: [right, of], TH, VD, VDC } }]
     lm-done-at { lesson id: time ticked, negative when unticked }  (lets two devices be merged)
     lm-code    the learning code, when the student saved the journey (then changes are sent in the background) */
  var journal = (function () {
    var LESSON = (($('#done-btn') || { getAttribute: function () { return ''; } }).getAttribute('data-lesson')) || '';
    var API = ($('meta[name="lm-api"]') || { getAttribute: function () { return ''; } }).getAttribute('content') || '';
    var syncT = null, syncing = null;
    function read(k, def) { try { var x = JSON.parse(lsGet(k) || 'null'); return x == null ? def : x; } catch (e) { return def; } }
    function rid() { return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); }
    function doc() {
      var at = read('lm-done-at', {}), dn = {};
      done.forEach(function (id) { dn[id] = at[id] > 0 ? at[id] : 1; });        // ticks from before the journal: time unknown
      Object.keys(at).forEach(function (id) { if (at[id] < 0 && !(id in dn)) dn[id] = at[id]; });
      return { v: 1, nick: lsGet('lm-nick') || '', nt: +(lsGet('lm-nick-t') || 0), goal: +(lsGet('lm-goal') || 3), gt: +(lsGet('lm-goal-t') || 0), done: dn, log: read('lm-log', []) };
    }
    function apply(x) {             // a merged copy came back from the server: it becomes this browser's journal
      if (!x || typeof x !== 'object') return;
      var at = {}, ids = [];
      Object.keys(x.done || {}).forEach(function (id) { var t = x.done[id]; if (t !== 1) at[id] = t; if (t > 0) ids.push(id); });
      done = ids; lsSet('lm-done', JSON.stringify(ids)); lsSet('lm-done-at', JSON.stringify(at));
      lsSet('lm-log', JSON.stringify(x.log || []));
      if (x.nick != null) { lsSet('lm-nick', x.nick); lsSet('lm-nick-t', String(x.nt || 0)); }
      if (x.goal) { lsSet('lm-goal', String(x.goal)); lsSet('lm-goal-t', String(x.gt || 0)); }
      paint();
    }
    function sync(now) {
      clearTimeout(syncT);
      syncT = null;
      var code = lsGet('lm-code');
      if (!code || !API || !window.fetch) return Promise.resolve(null);
      var go = function () {
        if (lsGet('lm-code') !== code) return Promise.resolve(null);
        if (syncing) return syncing.then(go);
        var sent = JSON.stringify(doc()), body = '{"code":' + JSON.stringify(code) + ',"data":' + sent + '}';
        syncing = fetch(API + '/v1/journey/sync', {
          method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: body, keepalive: new Blob([body]).size <= 64000
        })
          .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); })
          .then(function (x) {
            if (lsGet('lm-code') !== code) return null;
            if (x.s === 200 && x.j.data) {
              // A result or tick added during the request is still waiting to be sent.
              if (JSON.stringify(doc()) === sent) apply(x.j.data);
              lsSet('lm-synced', String(Date.now()));
              return x.j;
            }
            if (x.s === 404) { lsSet('lm-code', ''); }                 // the journey was deleted (here or on another device)
            return null;
          }, function () { return null; }).finally(function () { syncing = null; });
        return syncing;
      };
      if (now) return go();
      syncT = setTimeout(function () { syncT = null; go(); }, 4000);
      return Promise.resolve(null);
    }
    function add(e) {
      var log = read('lm-log', []); if (!Array.isArray(log)) log = [];
      e.id = e.id || rid(); e.t = e.t || Date.now(); e.l = e.l != null ? e.l : LESSON;
      if (!e.l) e.p = location.pathname;
      var i = -1; log.forEach(function (x, n) { if (x.id === e.id) i = n; });
      if (i >= 0) log[i] = e; else log.push(e);
      if (log.length > 2000) log = log.slice(-2000);
      lsSet('lm-log', JSON.stringify(log));
      sync();
      if (window.lmGroups) window.lmGroups.later();      // study groups see this week's count go up
    }
    function tick(id, on) { var at = read('lm-done-at', {}); at[id] = on ? Date.now() : -Date.now(); lsSet('lm-done-at', JSON.stringify(at)); sync(); }
    // a device linked to a code picks up what was done on the others, at most every 15 minutes
    if (lsGet('lm-code') && Date.now() - +(lsGet('lm-synced') || 0) > 15 * 60e3) setTimeout(function () { sync(true); }, 1500);
    d.addEventListener('visibilitychange', function () { if (d.hidden && syncT) sync(true); });
    return { add: add, tick: tick, doc: doc, apply: apply, sync: sync, api: API, lesson: LESSON, read: read };
  })();
  window.lmJournal = journal;

  /* ---------- study groups (assets/groups.js shows them): the weekly summary this device shares with its groups ----------
     lm-groups      [{ code, mid, key, name }]   the groups this device is in (the member key never leaves this device but for the API)
     lm-group:<code> the last copy of a group, so its page opens at once (and offline)
     lm-groups-at   when the summary was last sent. Sent 5 seconds after a test is marked, after an arena game, and when a
                    page opens if the last time was more than 15 minutes ago. Weeks and days follow Vietnam time, like the server. */
  var groups = (function () {
    var API = journal.api, later0 = 0, VN = 7 * 3600e3, DAY = 864e5;
    var day = function (t) { return new Date(t + VN).toISOString().slice(0, 10); };
    var dow = function (t) { return (new Date(t + VN).getUTCDay() + 6) % 7; };
    function list() { var g = journal.read('lm-groups', []); return Array.isArray(g) ? g.filter(function (x) { return x && x.code && x.mid && x.key; }) : []; }
    function keep(l) { lsSet('lm-groups', JSON.stringify(l)); }
    function stats(now) {
      now = now || Date.now();
      var log = journal.read('lm-log', []), ar = journal.read('lm-arena', {}) || {}, runs = Array.isArray(ar.runs) ? ar.runs : [];
      var ts = (Array.isArray(log) ? log : []).map(function (e) { return +e.t; }).concat(runs.map(function (r) { return +r.t; })).filter(function (t) { return t > 0 && t <= now + 6e4; });
      var wk = day(now - dow(now) * DAY), lwk = day(now - (dow(now) + 7) * DAY), days = '0000000'.split(''), n = 0, lw = 0, seen = {}, ld = '';
      ts.forEach(function (t) { var k = day(t), w = day(t - dow(t) * DAY); seen[k] = 1; if (k > ld) ld = k; if (w === wk) { n++; days[dow(t)] = '1'; } else if (w === lwk) lw++; });
      var st = 0, t = now; if (!seen[day(t)]) t -= DAY; while (seen[day(t)]) { st++; t -= DAY; }
      var out = { wk: wk, n: n, days: days.join(''), lw: lw, st: st, ld: ld }, today = day(now), dc = ar.dc || {}, best = null;
      Object.keys(dc).forEach(function (k) { if (k.slice(0, 10) === today && (!best || dc[k] > best.s)) best = { d: today, k: k.slice(11), s: dc[k] }; });
      if (best) out.dc = best;           // today's challenge: the first go on each deck; the best deck is shown
      return out;
    }
    function call(path, body) {
      return fetch(API + '/v1/groups/' + path, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(body) })
        .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); });
    }
    function cache(code, grp) { lsSet('lm-group:' + code, JSON.stringify(grp)); var l = list(); l.forEach(function (g) { if (g.code === code) g.name = grp.name; }); keep(l); }
    function forget(code) { keep(list().filter(function (g) { return g.code !== code; })); try { localStorage.removeItem('lm-group:' + code); } catch (e) {} }
    function one(g, extra) {
      var body = { code: g.code, mid: g.mid, key: g.key, st: stats() };
      Object.keys(extra || {}).forEach(function (k) { body[k] = extra[k]; });
      return call('sync', body).then(function (x) {
        if (x.s === 404 || x.s === 403) { forget(g.code); return { gone: x.j.error || 'gone' }; }   // deleted, or the leader removed this member
        if (x.s === 200 && x.j.group) { cache(g.code, x.j.group); return x.j; }
        return { error: x.j.error || 'server' };
      });
    }
    function sync() {
      if (!API || !window.fetch) return Promise.resolve([]);
      lsSet('lm-groups-at', String(Date.now()));
      return Promise.all(list().map(function (g) { return one(g).catch(function () { return null; }); }));
    }
    function later(ms) { clearTimeout(later0); if (!list().length || !API) return; later0 = setTimeout(sync, ms || 5000); }
    function room(g, pin, deck) { if (!g || !API) return Promise.resolve(null); return call('room', { code: g.code, mid: g.mid, key: g.key, room: pin, deck: deck }).catch(function () { return null; }); }
    if (API && list().length && !d.getElementById('gr-app') && Date.now() - +(lsGet('lm-groups-at') || 0) > 15 * 60e3) setTimeout(sync, 2500);
    return { list: list, keep: keep, stats: stats, call: call, one: one, sync: sync, later: later, room: room, forget: forget, cache: cache, api: API };
  })();
  window.lmGroups = groups;

  /* ---------- who is learning on this device (Đợt 1, 16/12/2026) ----------
     Several children can share one phone or computer. Each learner keeps their own ticks, tests, nickname, avatar,
     learning code, groups, arena games and practice settings. The learner using the site now keeps their data in the
     usual keys; the others' data waits in "lm-prof:<id>" until someone switches to them, and then the page reloads.
     lm-profiles  [{ id, name, av }]      lm-prof-cur  the id of the learner using the site now
     lm-role      'student' | 'parent' | 'teacher' (asked once on the home page; it belongs to the device)
     lm-grade     the grade this learner chose on the home page ('g10')
     lm-last      { u, t, g, at } the last lesson this learner opened (the home page's "Học tiếp" button) */
  var me = (function () {
    var KEYS = ['lm-done', 'lm-done-at', 'lm-log', 'lm-nick', 'lm-nick-t', 'lm-goal', 'lm-goal-t', 'lm-code', 'lm-synced', 'lm-groups', 'lm-groups-at',
      'lm-groups-cur', 'lm-arena', 'lm-arena-pref', 'lm-arena-room', 'lm-av', 'lm-journey-plan', 'lm-student-report-view', 'lm-grade', 'lm-last', 'lm-aha', 'lm-effort', 'lm-mistakes', 'lm-exam-dates-v1'];
    var PREFIXES = ['lm-group:', 'lm-group-seen:', 'lm-score:', 'lm-paper-end:', 'lm-mock:', 'lm-mock-generated:', 'lm-hw:', 'lm:insight:v1:', 'lm-tl-math-practice:'];
    var AV = ['🍋', '🦊', '🐼', '🐯', '🐸', '🐧', '🦉', '🐳', '🦄', '🐝', '🐢', '🐙', '🌻', '🚀', '⭐', '🎈'];   // the same as the arena and groups
    var T = isVi ? { who: 'Ai đang học?', now: 'đang học', add: '＋ Thêm người học', name: 'Tên hoặc biệt danh', pick: 'Chọn hình đại diện', ok: 'Thêm và chuyển sang',
      cancel: 'Đóng', drop: 'Bỏ', dropQ: function (n) { return 'Bỏ ' + n + ' khỏi máy này? Bài đã đánh dấu và điểm của ' + n + ' trên máy này sẽ mất (bản đã lưu bằng mã học tập vẫn còn).'; },
      note: 'Mỗi người học có tiến độ, điểm và mã học tập riêng. Tất cả chỉ lưu trên máy này.', first: 'Bạn 1', full: 'Tối đa 6 người học trên một máy.' }
      : { who: 'Who is learning?', now: 'learning now', add: '＋ Add a learner', name: 'Name or nickname', pick: 'Choose a picture', ok: 'Add and switch',
      cancel: 'Close', drop: 'Remove', dropQ: function (n) { return 'Remove ' + n + ' from this device? ' + n + '’s ticks and scores on this device will be lost (a copy saved with a learning code stays).'; },
      note: 'Each learner has their own progress, scores and learning code. Everything stays on this device.', first: 'Learner 1', full: 'Up to 6 learners on one device.' };
    function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }
    function mine(k) { return KEYS.indexOf(k) >= 0 || PREFIXES.some(function (p) { return k.indexOf(p) === 0; }); }
    function keys() { var out = []; try { for (var i = 0; i < localStorage.length; i++) out.push(localStorage.key(i)); } catch (e) {} return out.filter(Boolean); }
    function list() { var l = journal.read('lm-profiles', []); return Array.isArray(l) ? l.filter(function (x) { return x && x.id && x.name; }) : []; }
    function save(l) { lsSet('lm-profiles', JSON.stringify(l)); }
    function av() { var a = lsGet('lm-av'); return AV.indexOf(a) >= 0 ? a : AV[0]; }
    function cur() {
      var l = list(), id = lsGet('lm-prof-cur'), c = l.filter(function (x) { return x.id === id; })[0] || l[0] || null;
      // the arena and groups can change the nickname and picture: the list follows them
      if (c && ((lsGet('lm-nick') && lsGet('lm-nick') !== c.name) || av() !== c.av)) { c.name = lsGet('lm-nick') || c.name; c.av = av(); save(l); }
      return c || { id: '', name: lsGet('lm-nick') || '', av: av() };
    }
    function newId() { return 'p' + Math.random().toString(36).slice(2, 8); }
    function ensure() {             // the learner who has used this device so far becomes the first one
      var l = list();
      if (!l.length) { l = [{ id: newId(), name: lsGet('lm-nick') || T.first, av: av() }]; save(l); lsSet('lm-prof-cur', l[0].id); }
      return l;
    }
    function go(to) {
      var l = ensure(), c = cur();
      if (!to || to === c.id || !l.some(function (x) { return x.id === to; })) return;
      // send what is waiting for this learner's learning code first (at most 3 seconds)
      Promise.race([journal.sync(true), new Promise(function (r) { setTimeout(r, 3000); })]).then(function () {
        var o = {};
        keys().forEach(function (k) { if (mine(k)) o[k] = lsGet(k); });
        lsSet('lm-prof:' + c.id, JSON.stringify(o));
        keys().forEach(function (k) { if (mine(k)) lsDel(k); });
        var next = journal.read('lm-prof:' + to, {});
        Object.keys(next || {}).forEach(function (k) { if (mine(k) && typeof next[k] === 'string') lsSet(k, next[k]); });
        lsDel('lm-prof:' + to);
        lsSet('lm-prof-cur', to);
        location.reload();
      });
    }
    function add(name, pic) {
      var l = ensure();
      if (l.length >= 6) return null;
      var p = { id: newId(), name: String(name).trim().slice(0, 24), av: AV.indexOf(pic) >= 0 ? pic : AV[0] };
      l.push(p); save(l);
      lsSet('lm-prof:' + p.id, JSON.stringify({ 'lm-nick': p.name, 'lm-nick-t': String(Date.now()), 'lm-av': p.av }));
      return p;
    }
    function drop(id) {
      if (!id || id === cur().id) return;
      save(list().filter(function (x) { return x.id !== id; })); lsDel('lm-prof:' + id);
    }
    function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    // the "Ai đang học?" box: any page can open it (the home page and the grade pages have a button)
    function open(back) {
      var old = $('#lm-who'); if (old) old.remove();
      var box = d.createElement('dialog'); box.id = 'lm-who'; box.className = 'who-box'; box.setAttribute('aria-labelledby', 'lm-who-h');
      var draw = function (adding) {
        var l = ensure(), c = cur(), pick = AV[(l.length) % AV.length];
        box.innerHTML = '<h2 id="lm-who-h">' + T.who + '</h2><ul class="who-list">' + l.map(function (p) {
          var on = p.id === c.id;
          return '<li><button type="button" class="who-p' + (on ? ' on' : '') + '" data-to="' + esc(p.id) + '"' + (on ? ' aria-current="true"' : '') + '><span class="who-av" aria-hidden="true">' + esc(p.av) + '</span><b>' + esc(p.name) + '</b>' +
            (on ? '<small>' + T.now + '</small>' : '') + '</button>' + (on ? '' : '<button type="button" class="who-drop" data-drop="' + esc(p.id) + '" aria-label="' + T.drop + ' ' + esc(p.name) + '">✕</button>') + '</li>';
        }).join('') + '</ul>' +
          (adding ? '<form class="who-add"><label>' + T.name + '<input id="who-name" maxlength="24" required autocomplete="off"></label><p class="who-pick-h">' + T.pick + '</p><div class="ar-avs">' +
            AV.map(function (a) { return '<button type="button" class="ar-avb' + (a === pick ? ' on' : '') + '" data-av="' + a + '" aria-label="' + a + '">' + a + '</button>'; }).join('') +
            '</div><p><button class="btn" type="submit">' + T.ok + '</button></p></form>'
            : l.length < 6 ? '<p><button type="button" class="btn btn-outline" id="who-add">' + T.add + '</button></p>' : '<p class="who-note">' + T.full + '</p>') +
          '<p class="who-note">' + T.note + '</p><p><button type="button" class="btn btn-outline btn-sm" id="who-close">' + T.cancel + '</button></p>';
        var f = $('.who-add', box);
        if (f) {
          $('#who-name', box).focus();
          $$('.ar-avb', box).forEach(function (b) { b.addEventListener('click', function () { $$('.ar-avb', box).forEach(function (x) { x.classList.toggle('on', x === b); }); }); });
          f.addEventListener('submit', function (e) {
            e.preventDefault();
            var n = $('#who-name', box).value.trim(); if (!n) return;
            var p = add(n, ($('.ar-avb.on', box) || {}).getAttribute ? $('.ar-avb.on', box).getAttribute('data-av') : AV[0]);
            if (p) go(p.id);
          });
        }
      };
      box.addEventListener('click', function (e) {
        var t = e.target.closest ? e.target.closest('button') : null;
        if (!t) return;
        if (t.id === 'who-close') { box.close ? box.close() : box.remove(); return; }
        if (t.id === 'who-add') { draw(true); return; }
        if (t.hasAttribute('data-drop')) {
          var p = list().filter(function (x) { return x.id === t.getAttribute('data-drop'); })[0];
          if (p && window.confirm(T.dropQ(p.name))) { drop(p.id); draw(false); }
          return;
        }
        if (t.hasAttribute('data-to') && !t.classList.contains('on')) go(t.getAttribute('data-to'));
      });
      box.addEventListener('close', function () { box.remove(); if (back && back.focus) back.focus(); });
      d.body.appendChild(box);
      draw(false);
      if (box.showModal) box.showModal(); else box.setAttribute('open', '');
    }
    // remember the last lesson opened, for "Học tiếp" on the home page
    var lessonBtn = $('#done-btn'), h1 = $('.main h1');
    if (lessonBtn && h1) lsSet('lm-last', JSON.stringify({ u: location.pathname, t: h1.textContent.trim().slice(0, 120), g: (($('.side-title') || {}).textContent || '').trim(), at: Date.now() }));
    // G10 (Đợt 2): the phone bar's "Bài học" opens the grade this learner chose on the home page
    var tbg = $('.tabbar a[data-gtpl]'), myG = /^g(\d{1,2})$/.exec(lsGet('lm-grade') || '');
    if (tbg && myG) tbg.href = tbg.getAttribute('data-gtpl').replace('NN', myG[1]);
    // a link from the "today" card goes straight to the lesson's test
    if (location.hash === '#on-tap' || location.hash === '#review') setTimeout(function () { var q = $('[data-quiz]'); if (q) q.scrollIntoView({ block: 'start' }); }, 300);
    $$('[data-who-open]').forEach(function (b) { b.hidden = false; b.addEventListener('click', function () { open(b); }); });
    return { list: list, cur: cur, go: go, add: add, drop: drop, open: open, avatars: AV, read: journal.read };
  })();
  window.lmMe = me;

  /* "Làm bài" (29/12/2026): a link to the folded test box (#lam-bai) opens it and scrolls to it, also on arrival by link */
  function openLive(scroll) { var box = document.getElementById('lam-bai'); if (!box || box.tagName !== 'DETAILS') return; box.open = true; if (scroll) box.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
  $$('a[href="#lam-bai"]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); openLive(true); if (history.replaceState) history.replaceState(null, '', '#lam-bai'); }); });
  if (location.hash === '#lam-bai') openLive(true);

  /* the menu groups (Practice, Resources) close when you click elsewhere or press Escape; opening one closes the other */
  var menus = $$('.nav-more');
  if (menus.length) {
    menus.forEach(function (m) { m.addEventListener('toggle', function () { if (m.open) menus.forEach(function (o) { if (o !== m) o.open = false; }); }); });
    d.addEventListener('click', function (e) { menus.forEach(function (m) { if (m.open && !m.contains(e.target)) m.open = false; }); });
    d.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; menus.forEach(function (m) { if (m.open) { m.open = false; $('summary', m).focus(); } }); });
  }

  function paint() {
    $$('a[data-lesson]').forEach(function (a) {
      var on = isDone(a.getAttribute('data-lesson'));
      var tick = $('.tick', a);
      var label = $('[data-done-label]', a);
      if (tick) tick.classList.toggle('on', on);
      if (label) label.hidden = !on;
    });
    $$('[data-lessons]').forEach(function (card) {
      var ids = card.getAttribute('data-lessons').split(',').filter(Boolean);
      if (!ids.length) return;
      var n = ids.filter(isDone).length;
      var pct = Math.round(100 * n / ids.length);
      var bar = $('.bar', card);
      var meta = $('.card-meta', card);
      if (bar) { bar.hidden = n === 0; $('i', bar).style.width = pct + '%'; }
      if (meta) meta.textContent = meta.getAttribute('data-base') + (n ? ' · ' + pct + '% ' + meta.getAttribute('data-complete') : '');
      var badge = $('.gbadge', card);
      if (badge && n) badge.textContent = pct + '%';
    });
    var start = $('#start-btn');
    if (start && done.length) {
      var links = $$('#nav a[data-lesson]');
      // on the home page there is no sidebar: continue from the first unfinished lesson we know about
      for (var i = 0; i < links.length; i++) {
        if (!isDone(links[i].getAttribute('data-lesson'))) { start.setAttribute('href', links[i].getAttribute('href')); break; }
      }
    }
  }

  var doneBtn = $('#done-btn');
  if (doneBtn) {
    var lessonId = doneBtn.getAttribute('data-lesson');
    var txt = $('.done-text', doneBtn);
    doneBtn.hidden = false;
    var syncBtn = function () {
      var on = isDone(lessonId);
      doneBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (txt) txt.textContent = doneBtn.getAttribute(on ? 'data-on' : 'data-off');
    };
    doneBtn.addEventListener('click', function () {
      var i = done.indexOf(lessonId);
      if (i === -1) done.push(lessonId); else done.splice(i, 1);
      lsSet('lm-done', JSON.stringify(done));
      journal.tick(lessonId, i === -1);
      syncBtn();
      paint();
    });
    syncBtn();
  }
  paint();

  /* ---------- search ---------- */
  var box = $('.searchbox');
  var input = $('#q');
  var list = $('#results');
  if (box && input && list) {
    box.hidden = false;
    var topBar = $('.topbar'), sBtn = $('#search-btn'), sClose = $('#search-close');
    var setSearch = function (open) {
      topBar.classList.toggle('searching', open);
      if (sBtn) sBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) input.focus(); else { list.hidden = true; }
    };
    if (topBar && sBtn && sClose) {
      sBtn.hidden = false; sClose.hidden = false;
      sBtn.addEventListener('click', function () { setSearch(true); });
      sClose.addEventListener('click', function () { setSearch(false); sBtn.focus(); });
      d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && topBar.classList.contains('searching')) setSearch(false); });
    }
    var base = (root.getAttribute('data-root') || '.').replace(/\/$/, '');
    var prefix = base === '.' ? '' : base + '/';
    var index = null, loading = false, active = -1;
    var fold = function (s) {
      return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
    };
    function searchTerms(q) {
      var grade = q.match(isVi ? /\blop\s*(\d{1,2})\b/ : /\bgrade\s*(\d{1,2})\b/);
      var topic = grade ? q.replace(grade[0], ' ').replace(isVi ? /^\s*toan\b/ : /\bmaths?\b/, '') : q;
      return { topic: topic.trim().replace(/\s+/g, ' '), dir: grade && (isVi ? 'lop-' : 'grade-') + grade[1] };
    }
    function titleHits(rows, terms) {
      var topic = terms.topic, dir = terms.dir;
      var words = topic ? topic.split(' ') : [];
      var matches = [];
      rows.forEach(function (r) {
        if (dir && r.u.split('/')[0] !== dir) return;
        if (!words.every(function (w) { return r.k.indexOf(w) !== -1; })) return;
        var t = r.titleKey;
        var score = !topic ? Number(r.u === dir) : t === topic ? 5 : t.indexOf(topic) === 0 ? 4 :
          t.indexOf(topic) !== -1 ? 3 : words.every(function (w) { return t.indexOf(w) !== -1; }) ? 2 : 1;
        matches.push({ row: r, score: score });
      });
      var seen = new Set();
      return matches.sort(function (a, b) { return b.score - a.score; }).filter(function (m) {
        if (seen.has(m.row.u)) return false;
        seen.add(m.row.u); return true;
      }).slice(0, 6).map(function (m) { return m.row; });
    }
    var load = function (cb) {
      if (index) return cb();
      if (loading) return;
      loading = true;
      fetch(prefix + 'search-index.json').then(function (r) { return r.json(); }).then(function (j) {
        index = j.map(function (r) { r.titleKey = fold(r.t); r.k = r.titleKey + ' ' + fold(r.s); return r; });
        loading = false; cb();
      }).catch(function () { loading = false; });
    };
    var show = function () {
      var q = fold(input.value.trim());
      clearTimeout(textT);
      textSeq++;
      list.scrollTop = 0;
      list.innerHTML = '';
      active = -1;
      if (!q || !index) { list.hidden = true; return; }
      var terms = searchTerms(q);
      var hits = titleHits(index, terms);
      if (!hits.length) {
        var none = d.createElement('li'); none.className = 'none';
        none.textContent = isVi ? 'Không tìm thấy kết quả' : 'Nothing found';
        list.appendChild(none);
      }
      hits.forEach(function (r) {
        var li = d.createElement('li'), a = d.createElement('a'), s = d.createElement('small');
        a.href = prefix + r.u + '/'; a.textContent = r.t; s.textContent = r.s; a.appendChild(s); li.appendChild(a); list.appendChild(li);
      });
      list.hidden = false;
      var raw = terms.dir ? terms.topic : input.value.trim();
      if (raw.length >= 3) textT = setTimeout(function () { inText(raw, terms.dir); }, 250);
    };
    /* Full-text search (Pagefind, dist/pagefind/, 26/11/2026): "in lesson text" results under the title matches,
       only while online; offline the title search above still works. Pagefind ignores accents but not đ, so for
       Vietnamese every word typed with a plain "d" is also tried with "đ" ("dao ham" finds "đạo hàm"). */
    var textT = 0, textSeq = 0, pf = null;
    var pagefind = function () {
      if (!pf) {
        pf = new Function('u', 'return import(u)')('/pagefind/pagefind.js').then(function (m) {
          return m.options({ excerptLength: 16 }).then(function () { return m.init(); }).then(function () { return m; });
        });
        pf.catch(function () { pf = null; }); // try again next time (the network may be back)
      }
      return pf;
    };
    var variants = function (q) {
      var w = q.toLowerCase().split(/\s+/), out = [w.join(' ')];
      if (!isVi) return out;
      w.forEach(function (x, i) {
        if (x.charAt(0) !== 'd' || out.length >= 8) return;
        out = out.concat(out.map(function (v) { var p = v.split(' '); p[i] = 'đ' + p[i].slice(1); return p.join(' '); }));
      });
      return out.slice(0, 8);
    };
    var inText = function (raw, dir) {
      var seq = ++textSeq;
      if (!raw || navigator.onLine === false) return;
      pagefind().then(function (m) {
        return Promise.all(variants(raw).map(function (v) { return m.search(v); }));
      }).then(function (all) {
        var best = {};
        all.forEach(function (s) { (s && s.results || []).forEach(function (r) { if (!best[r.id] || best[r.id].score < r.score) best[r.id] = r; }); });
        var top = Object.keys(best).map(function (k) { return best[k]; }).sort(function (a, b) { return b.score - a.score; }).slice(0, 20);
        return Promise.all(top.map(function (r) { return r.data(); }));
      }).then(function (pages) {
        if (seq !== textSeq || list.hidden) return;
        var shown = {}, want = fold(raw).split(/\s+/);
        var plain = function (h) { return String(h || '').replace(/<[^>]*>/g, ''); };
        $$('a', list).forEach(function (a) { shown[a.pathname.replace(/\/?$/, '/')] = 1; });
        pages = pages.filter(function (p) {
          var u = new URL(p.url, location.href).pathname.replace(/\/?$/, '/');
          if (dir && u.indexOf((isVi ? '/vi/' : '/') + dir + '/') !== 0) return false;
          if (shown[u]) return false;
          // the "đ" variants and the accent folding cast a wide net: keep a page only if every word typed is really there
          var k = fold((p.meta && p.meta.title || '') + ' ' + plain(p.excerpt));
          if (!want.every(function (w) { return k.indexOf(w) !== -1; })) return false;
          shown[u] = 1; return true;
        }).slice(0, 5);
        if (!pages.length) return;
        var none = $('.none', list); if (none) none.remove();
        var head = d.createElement('li'); head.className = 'sec'; head.textContent = isVi ? 'Trong nội dung bài' : 'In lesson text'; list.appendChild(head);
        pages.forEach(function (p) {
          var li = d.createElement('li'), a = d.createElement('a'), s = d.createElement('small');
          a.href = p.url; a.textContent = p.meta && p.meta.title || p.url;
          // the excerpt is our own lesson text; keep only Pagefind's <mark> highlights
          var ex = String(p.excerpt || '').replace(/<(?!\/?mark>)[^>]*>/g, '').replace(/([.,;:!?])<\/mark>/g, '</mark>$1').replace(/\s+([,.;:)])/g, '$1').replace(/\(\s*\)/g, '');
          var cut = ex.indexOf('. '); // the excerpt often starts with the end of the title: drop that piece
          if (cut > 0 && fold(a.textContent).indexOf(fold(plain(ex.slice(0, cut))).trim()) !== -1) ex = ex.slice(cut + 2);
          s.innerHTML = ex;
          // which grade and chapter, as in the title results (from search-index.json)
          var key = new URL(p.url, location.href).pathname.replace(/^\//, '').replace(/\/$/, '');
          var row = index && index.filter(function (r) { return r.u === key || 'vi/' + r.u === key; })[0];
          if (row) { var c = d.createElement('span'); c.className = 'ctx'; c.textContent = row.s; s.insertBefore(c, s.firstChild); }
          a.appendChild(s); li.appendChild(a); list.appendChild(li);
        });
      }).catch(function () {});
    };
    input.addEventListener('input', function () { load(show); });
    input.addEventListener('focus', function () { load(show); });
    input.addEventListener('keydown', function (e) {
      var items = $$('a', list);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!items.length) return;
        active = active < 0 ? (e.key === 'ArrowDown' ? 0 : items.length - 1) :
          (active + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
        items.forEach(function (a, i) { a.classList.toggle('active', i === active); });
        items[active].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter' && items.length) {
        e.preventDefault();
        location.href = items[active < 0 ? 0 : active].href;
      } else if (e.key === 'Escape') { list.hidden = true; }
    });
    d.addEventListener('click', function (e) { if (!box.contains(e.target)) list.hidden = true; });
  }


  /* ---------- after a test: level, a friendly remark, likely causes and what to do next ---------- */
  var feedback = (function () {
    var young = d.body.classList.contains('lvl-primary');
    var you = isVi ? (young ? 'em' : 'bạn') : 'you';
    var fill = function (s) { return s.replace(/\{b\}/g, you).replace(/\{B\}/g, you.charAt(0).toUpperCase() + you.slice(1)); };
    var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
    var fmt = function (x) { var t = (Math.round(x * 100) / 100).toString(); return isVi ? t.replace('.', ',') : t; };
    /* bands on the 10-point scale: [from, name, remark, cute lines] */
    var BANDS = isVi ? [
      [0, 'Cần cố gắng nhiều', 'Bài này còn khó với {b}, và điều đó hoàn toàn bình thường khi mới học. Lemon thương sự cố gắng của {b} lắm. Điểm hôm nay chỉ cho biết {b} đang đứng ở đâu, không nói {b} sẽ đi được bao xa.',
        ['Lemon ở ngay đây với {b}. Mình cùng làm lại từng câu một, chậm thôi cũng được, {b} nhé! 🍋', 'Lemon tin {b} lắm: ai giỏi toán cũng từng bắt đầu từ một bài làm sai nhiều như thế này. 🌱', '{B} đã ngồi xuống và làm bài thật nghiêm túc, Lemon quý điều đó hơn cả điểm số. Mai mình thử lại nha! 🤗']],
      [3.5, 'Chưa đạt', '{B} đã làm đúng được một phần rồi đấy, nghĩa là {b} không hề mất gốc. Chỉ còn một đoạn ngắn nữa thôi là qua mức 5, cố thêm chút nữa {b} nhé.',
        ['Gần tới rồi {b} ơi! Lemon đang đứng ở vạch 5 điểm, vẫy tay chờ {b} đây. 👋🍋', 'Lemon thấy {b} đang tiến lên từng chút một. Đừng nản nhé, Lemon luôn cổ vũ {b}! 💛', 'Sai chỗ nào, mai mình giỏi chỗ đó. Lemon học cùng {b} mà! 😊']],
      [5, 'Trung bình', '{B} đã qua mức đạt rồi, Lemon mừng cho {b} lắm! Phần cơ bản của bài {b} đã nắm được. Giờ mình luyện thêm cho thật chắc tay nhé.',
        ['Qua vạch rồi! Lemon tặng {b} một lát chanh mát lạnh nè. 🍋', 'Lemon biết {b} đã cố gắng nhiều. Mỗi ngày thêm một chút, {b} sẽ bất ngờ về chính mình đấy! 🌟', 'Nền móng có rồi, mình cùng xây thêm tầng nữa nha {b}! 🧱💛']],
      [6.5, 'Khá', '{B} hiểu bài khá vững và làm đúng phần lớn các câu, giỏi lắm! Những câu còn sai chính là món quà của hôm nay: sửa xong là {b} tiến thêm một bậc.',
        ['Lemon vỗ tay cho {b} bằng cả hai chiếc lá! 🍃👏', 'Lemon tự hào về {b} lắm. Thêm một chút cẩn thận nữa là lên Giỏi ngay thôi! ✨', 'Ly nước chanh của {b} thơm rồi đấy, thêm chút đường nữa là tuyệt! 🍹']],
      [8, 'Giỏi', '{B} nắm bài rất chắc và làm cẩn thận, Lemon vui quá! Chỉ còn vài chi tiết nhỏ nữa thôi là trọn vẹn.',
        ['Giỏi quá {b} ơi! Lemon phải đeo kính râm vì {b} toả sáng. 😎🍋', 'Lemon tự hào về {b} vô cùng. Công sức luyện tập của {b} đang nở hoa đấy! 🌼', 'Suýt tuyệt đối rồi! Lần sau mình "vắt" nốt những điểm còn lại nha {b}. 🍋💛']],
      [9, 'Xuất sắc', 'Một bài làm xuất sắc! {B} hiểu sâu và gần như không mắc lỗi nào. Lemon biết {b} đã chăm chỉ thế nào để có ngày hôm nay.',
        ['Xuất sắc! Lemon xin ngả mũ trước {b}. 🎩🍋', 'Lemon hãnh diện về {b} lắm lắm! Ngọt như chanh ngâm mật ong. 🍯', 'Chỉ cách điểm 10 một cái chớp mắt thôi. {B} tuyệt lắm! 👀✨']],
      [10, 'Tuyệt đối', 'Điểm tuyệt đối! {B} làm đúng tất cả, không sót một câu nào. Lemon mừng muốn rơi nước mắt luôn rồi!',
        ['10 điểm tròn như một quả chanh! Lemon nhảy múa mừng {b} đây! 💃🍋', 'Hôm nay cả vườn chanh mở hội vì {b}! Lemon tự hào về {b} vô cùng. 🎉', 'Lemon ôm {b} một cái thật chặt nào! {B} xứng đáng lắm. 🤗💛']]
    ] : [
      [0, 'Just getting started', 'This one was tough, and that is normal when a topic is new. Today’s score only shows where you are standing, not how far you can go.',
        ['Lemon is right here with you. Let’s go through it again one question at a time, as slowly as you like! 🍋', 'Lemon believes in you: everyone who is good at maths once got a page full of wrong answers. 🌱', 'You sat down and gave it a real try, and Lemon treasures that more than any score. Let’s try again tomorrow! 🤗']],
      [3.5, 'Not there yet', 'You got part of it right, so the basics are not lost. There is only a short stretch left to reach 5.',
        ['So close! Lemon is waving at you from the 5-point line. 👋🍋', 'Lemon can see you moving forward bit by bit. Don’t lose heart, Lemon is cheering for you! 💛', 'What you got wrong today is what you will be good at tomorrow. Lemon is learning with you! 😊']],
      [5, 'Pass', 'You are over the line: the basics of this lesson are in place. Now it is time to make them steady.',
        ['Over the line! Lemon hands you a cool slice of lemon. 🍋', 'Lemon knows how hard you tried. A little more each day and you will surprise yourself! 🌟', 'The foundation is there. Let’s build the next floor together! 🧱💛']],
      [6.5, 'Good', 'You understand this well and got most questions right. The ones you missed are the best thing to learn from today.',
        ['Lemon is clapping for you with both leaves! 🍃👏', 'Lemon is so proud of you. A bit more care and this becomes “very good”! ✨', 'Your lemonade smells great, one more spoon of sugar and it is perfect. 🍹']],
      [8, 'Very good', 'You know this lesson well and worked carefully. Only a few small details are left.',
        ['Brilliant! Lemon needs sunglasses, you are shining. 😎🍋', 'Lemon is so proud of you. All that practice is coming into bloom! 🌼', 'So close to full marks. Squeeze out the last few points next time! 🍋']],
      [9, 'Excellent', 'An excellent paper: deep understanding and almost no slips.',
        ['Excellent! Lemon takes its hat off to you. 🎩🍋', 'Lemon could not be prouder of you. Sweet as lemon in honey! 🍯', 'Full marks are just a blink away. 👀✨']],
      [10, 'Perfect score', 'Full marks! Every single answer is right.',
        ['A 10 as round as a lemon! Lemon is dancing for you! 💃🍋', 'The whole lemon orchard is having a party today! 🎉', 'Here comes a big hug from Lemon. You earned it! 🤗💛']]
    ];
    /* one closing line that thanks the learner for the time and effort, whatever the score (21/12/2026, owner's request) */
    var THANKS = isVi ? 'Cảm ơn {b} đã dành thời gian tự làm bài này. Mỗi lần tự làm, {b} lại vững thêm một chút.' : 'Thank you for taking the time to work through this on your own. Every try makes you a little steadier.';
    var bandOf = function (s) { var k = 0; for (var i = 0; i < BANDS.length; i++) if (s >= BANDS[i][0] - 1e-9) k = i; return k; };
    var W = isVi ? {
      score: 'Điểm', scale: 'thang 10', level: 'Mức', causes: 'Vì sao điểm chưa cao? (nguyên nhân có thể)', fix: 'Làm gì bây giờ?', aim: 'Hướng đi tiếp theo', how: 'Cách làm',
      last: function (a, b) { return b > a ? 'Lần trước ' + fmt(a) + ', lần này ' + fmt(b) + ': tiến bộ ' + fmt(b - a) + ' điểm. Cứ đà này nhé! 📈' : b < a ? 'Lần trước ' + fmt(a) + ', lần này ' + fmt(b) + '. Không sao cả, có hôm thế này hôm thế khác: xem kĩ câu sai là đủ.' : 'Bằng đúng lần trước (' + fmt(a) + '). Thử đổi cách học một chút xem sao.'; }
    } : {
      score: 'Score', scale: 'out of 10', level: 'Level', causes: 'Why is the score low? (likely causes)', fix: 'What to do now', aim: 'Where to go next', how: 'How to get there',
      last: function (a, b) { return b > a ? 'Last time ' + fmt(a) + ', this time ' + fmt(b) + ': up by ' + fmt(b - a) + '. Keep it going! 📈' : b < a ? 'Last time ' + fmt(a) + ', this time ' + fmt(b) + '. That happens. Go through the wrong answers and you are fine.' : 'The same as last time (' + fmt(a) + '). Try changing how you study a little.'; }
    };
    /* one line for the parent sitting next to the child (primary and lower secondary) */
    var withParent = young || d.body.classList.contains('lvl-middle');
    var PARENT = isVi ? ['Bố mẹ ơi, lúc này con cần một cái ôm hơn là một lời trách. Bố mẹ ngồi cạnh con 15 phút, cùng đọc lại một ví dụ trong bài, rồi để con tự làm lại một câu sai nhé.',
      'Bố mẹ hãy nhờ con giảng lại một câu con làm sai và lắng nghe con nói. Khen sự cố gắng của con trước, chuyện điểm số để sau: con sẽ muốn chia sẻ với bố mẹ nhiều hơn.',
      'Bố mẹ hãy khen một điều cụ thể con đã làm tốt và hỏi con thấy vui nhất ở câu nào. Rồi để con tự chọn bài tiếp theo: được tin tưởng, con sẽ càng thích tự học.']
      : ['Right now your child needs a hug more than a telling-off. Sit with them for 15 minutes, reread one example from the lesson together, then let them redo one wrong question.',
        'Ask your child to explain one question they got wrong, and really listen. Praise the effort first and leave the score for later: they will want to share more with you.',
        'Praise one specific thing your child did well and ask which question they enjoyed most. Then let them choose the next lesson: a child who feels trusted enjoys studying on their own.'];
    var parentsUrl0 = (root.getAttribute('data-root') || '.').replace(/\/$/, '');
    var parentsUrl = (parentsUrl0 === '.' ? '' : parentsUrl0 + '/') + (isVi ? 'phu-huynh/' : 'parents/');
    var base = (root.getAttribute('data-root') || '.').replace(/\/$/, '');
    var examsUrl = (base === '.' ? '' : base + '/') + (isVi ? 'on-thi/' : 'exams/');
    var journeyUrl = (base === '.' ? '' : base + '/') + (isVi ? 'hanh-trinh/' : 'my-progress/');

    /* st: { n, blank, wrong: [labels], tf: {pts, max}, sa: {n, ok}, written: [labels of weak written problems] } */
    /* ctx (from My classes and live tests, optional): { mode: 'home' | 'test' | 'free' | 'live', later: 'time the explanations appear' or '' }
       so the advice never mentions a "Try again" button or explanations that are not on the page. */
    function advice(s, k, st, ctx) {
      var causes = [], steps = [], aim = '';
      ctx = ctx || {};
      var once = ctx.mode === 'test' || ctx.mode === 'live', practise = ctx.mode === 'home' || ctx.mode === 'free';
      var answered = st.n - st.blank, wrongAnswered = st.wrong.length - st.blank;
      var list = st.wrong.slice(0, 12).join(', ') + (st.wrong.length > 12 ? ', …' : '');
      var hasTheory = !!$('.box-example, .box-definition, .box-theorem');
      if (s < 5) {
        if (st.blank >= Math.max(2, 0.3 * st.n)) causes.push(isVi ? '{B} để trống ' + st.blank + ' trên ' + st.n + ' câu. Có thể {b} chưa kịp giờ, hoặc phần đó {b} chưa học tới.' : 'You left ' + st.blank + ' of ' + st.n + ' questions blank. Maybe time ran out, or you have not studied that part yet.');
        if (answered > 0 && wrongAnswered >= 0.5 * answered) causes.push(isVi ? 'Trong các câu đã làm, {b} sai từ một nửa trở lên. Vậy chỗ vướng nằm ở kiến thức nền của bài, chứ chưa hẳn do vội.' : 'Of the questions you answered, at least half are wrong. So the gap is in the basics of the lesson, not just in rushing.');
        else if (answered > 0) causes.push(isVi ? 'Những câu {b} đã làm thì đúng khá nhiều. Điểm thấp chủ yếu vì số câu chưa làm, không phải vì {b} không hiểu.' : 'Most of what you answered is right. The score is low mainly because of the questions you did not do, not because you do not understand.');
        if (st.tf.max && st.tf.pts < 0.4 * st.tf.max) causes.push(isVi ? 'Phần đúng sai mất nhiều điểm. Ở dạng này, sai một ý là điểm cả câu tụt mạnh, nên cần xét kĩ từng ý một.' : 'The true/false part cost a lot. One wrong statement drops the mark for the whole question, so each statement needs checking on its own.');
        if (st.sa.n && st.sa.ok < 0.4 * st.sa.n) causes.push(isVi ? 'Phần trả lời ngắn sai nhiều. Thường là do tính nhầm ở bước cuối hoặc làm tròn chưa đúng yêu cầu của đề.' : 'Many short answers are wrong. The usual reasons are a slip in the last step or rounding differently from what the question asks.');
        if (st.written.length) causes.push(isVi ? 'Bài tự luận số ' + st.written.join(', ') + ' được dưới nửa số điểm: {b} xem lại cách trình bày và các bước lập luận.' : 'Written problems ' + st.written.join(', ') + ' scored under half: look again at the reasoning and how you set it out.');
        causes = causes.slice(0, 3);
        if (st.wrong.length && ctx.later) steps.push(isVi ? 'Khi bài đóng (' + ctx.later + '), mở lại trang này để xem lời giải các câu: ' + list + '. Đọc xong, che lại rồi tự làm lần nữa vào vở.' : 'When it closes (' + ctx.later + '), open this page again to see the explanations for questions ' + list + '. Read them, cover them, then redo the questions in your book.');
        else if (st.wrong.length) steps.push(isVi ? 'Xem lại ngay các câu: ' + list + '. Lời giải thích đã hiện dưới từng câu. Đọc xong, che lại rồi tự làm lần nữa vào vở.' : 'Look again at questions ' + list + ' now. The explanation is shown under each one. Read it, cover it, then redo the question in your notebook.');
        steps.push(hasTheory ? (isVi ? 'Đọc lại phần lí thuyết và các ví dụ ở đầu bài này, đi chậm từng bước, tay cầm bút viết theo.' : 'Reread the theory and the worked examples at the top of this lesson, slowly, pen in hand.')
          : (isVi ? 'Chủ đề nào sai nhiều nhất thì tìm bài học của chủ đề đó (ô tìm kiếm ở đầu trang) và học lại từ ví dụ.' : 'Find the lesson for the topic you missed most (the search box at the top) and study it again from the examples.'));
        var target = isVi ? (k === 0 ? '3,5' : '5') : (k === 0 ? '3.5' : '5');
        steps.push(once ? (isVi ? 'Bài kiểm tra sau, mục tiêu vừa sức: ' + target + ' điểm. Mỗi lần nhích lên một chút là đủ.' : 'Next test, a fair target: ' + target + ' points. A little higher each time is enough.')
          : practise ? (isVi ? 'Bấm “Luyện lại” bên dưới để làm lại các câu (không tính điểm), đến khi tự làm đúng được.' : 'Press “Practise again” below to redo the questions (not scored) until you can get them right on your own.')
          : (isVi ? 'Ngày mai bấm “Làm lại”. Mục tiêu vừa sức: ' + target + ' điểm. Mỗi lần nhích lên một chút là đủ.' : 'Tomorrow press “Try again”. A fair target: ' + target + ' points. A little higher each time is enough.'));
      } else {
        var next = BANDS[k + 1];
        aim = k === 6 ? (isVi ? '{B} đã làm chủ bài này. Việc tiếp theo là giữ phong độ và thử sức ở nội dung khó hơn.' : 'You have mastered this. Next: keep it steady and try something harder.')
          : (isVi ? 'Chặng tiếp theo: lên mức ' + next[1] + ' (từ ' + fmt(next[0]) + ' điểm), tức là cần thêm khoảng ' + fmt(next[0] - s) + ' điểm nữa.' : 'Next stop: “' + next[1] + '” (from ' + fmt(next[0]) + ' points), about ' + fmt(next[0] - s) + ' more.');
        if (st.wrong.length) steps.push(ctx.later
          ? (isVi ? 'Khi bài đóng (' + ctx.later + ') và có lời giải, xem lại các câu còn sai: ' + list + '. Với mỗi câu, tự hỏi: mình sai vì chưa hiểu, vì tính nhầm, hay vì đọc sót đề?' : 'When it closes (' + ctx.later + ') and the explanations appear, look again at the questions you missed: ' + list + '. For each one ask: did I not understand, miscalculate, or misread the question?')
          : (isVi ? 'Sửa các câu còn sai: ' + list + '. Với mỗi câu, tự hỏi: mình sai vì chưa hiểu, vì tính nhầm, hay vì đọc sót đề?' : 'Fix the questions you missed: ' + list + '. For each one ask: did I not understand, miscalculate, or misread the question?'));
        if (st.written.length) steps.push(isVi ? 'Viết lại lời giải bài tự luận số ' + st.written.join(', ') + ' cho đầy đủ các bước, rồi so với lời giải mẫu.' : 'Rewrite the solution to ' + st.written.join(', ') + ' with every step, then compare with the model solution.');
        if (k <= 3) steps.push(hasTheory ? (isVi ? 'Làm thêm các bài tập của bài này: tự làm trước, rồi mới mở lời giải để đối chiếu.' : 'Do the exercises of this lesson: try first, then open the solution to compare.')
          : once ? (isVi ? 'Ôn lại bài học của những chủ đề còn sai (ô tìm kiếm ở đầu trang giúp tìm nhanh).' : 'Review the lessons for the topics you missed (the search box at the top finds them fast).')
          : practise ? (isVi ? 'Bấm “Luyện lại” để làm lại các câu, rồi ôn bài học của những chủ đề còn sai.' : 'Press “Practise again” to redo the questions, then review the lessons for the topics you missed.')
          : (isVi ? 'Ôn lại bài học của những chủ đề còn sai, rồi làm lại đề này sau vài ngày.' : 'Review the lessons for the topics you missed, then redo this paper in a few days.'));
        else steps.push(isVi ? 'Thử sức có bấm giờ với một đề trong <a href="' + examsUrl + '">mục Ôn thi và Kho đề thi</a>.' : 'Try a timed paper from the <a href="' + examsUrl + '">exam prep section and past papers bank</a>.');
        if (k >= 5) steps.push(isVi ? 'Giảng lại một câu khó cho bạn bè. Giảng được cho người khác là lúc mình hiểu sâu nhất.' : 'Explain one hard question to a friend. Teaching it is when you understand it most deeply.');
        var nx = $('.pager-next');
        if (k >= 4 && nx) steps.push((isVi ? 'Sẵn sàng rồi thì sang bài tiếp theo: ' : 'When you are ready, move on: ') + '<a href="' + nx.getAttribute('href') + '">' + $('span', nx).textContent.replace(/</g, '&lt;') + '</a>.');
      }
      return { causes: causes, steps: steps, aim: aim };
    }

    function ul(items) { return '<ul>' + items.map(function (t) { return '<li>' + fill(t) + '</li>'; }).join('') + '</ul>'; }
    /* host: element the panel is placed after; key: where the last score is remembered ('' = do not remember) */
    function show(host, got, max, st, key, ctx) {
      clear(host);
      if (!max) return;
      var s = Math.round(got / max * 1000) / 100, k = bandOf(s), B = BANDS[k], a = advice(s, k, st, ctx);
      var box = d.createElement('section');
      box.className = 'fb fb-' + (s < 5 ? 'low' : k >= 4 ? 'top' : 'mid');
      box.setAttribute('aria-live', 'polite');
      var prev = key ? parseFloat(lsGet(key)) : NaN;
      box.innerHTML = '<div class="fb-head"><span class="fb-art"></span><div><p class="fb-score"><b>' + fmt(s) + '</b><span> / 10</span></p><p class="fb-level">' + W.level + ': <b>' + B[1] + '</b></p></div></div>' +
        '<p class="fb-remark">' + fill(B[2]) + '</p><p class="fb-cute">' + fill(pick(B[3])) + '</p>' +
        (!isNaN(prev) ? '<p class="fb-last">' + W.last(prev, s) + '</p>' : '') +
        (s < 5 ? (a.causes.length ? '<h4>' + W.causes + '</h4>' + ul(a.causes) : '') + '<h4>' + W.fix + '</h4>' + ul(a.steps)
          : '<h4>' + W.aim + '</h4><p>' + fill(a.aim) + '</p><h4>' + W.how + '</h4>' + ul(a.steps)) +
        '<p class="fb-thanks">' + fill(THANKS) + '</p>' +
        (withParent ? '<p class="fb-parent"><b>' + (isVi ? 'Dành cho bố mẹ' : 'For parents') + ':</b> ' + PARENT[s < 5 ? 0 : k >= 4 ? 2 : 1] + ' <a href="' + parentsUrl + '">' + (isVi ? 'Cách đồng hành cùng con' : 'How to support your child') + ' →</a></p>' : '');
      // on the site's own tests (not homework or a live class): where the journey continues
      if (!ctx) { var jr = d.createElement('p'); jr.className = 'fb-jr'; jr.innerHTML = '<a href="' + journeyUrl + '">' + (isVi ? '📈 Hành trình học của tôi' : '📈 My learning journey') + '</a>'; box.appendChild(jr); }
      window.lmSay($('.fb-cute', box));
      host.parentNode.insertBefore(box, host.nextSibling);
      if (key) lsSet(key, String(s));
    }
    function clear(host) { var n = host.nextSibling; if (n && n.classList && n.classList.contains('fb')) n.remove(); }
    return { show: show, clear: clear, bandOf: bandOf, bands: BANDS };
  })();
  window.lmFeedback = feedback;

  /* ---------- mini test: mark like the graduation exam ---------- */
  var miniTests = $('.mini-tests');
  // One shared companion. Move the marker when the learner asks for a more specific tip.
  window.lmSay = function (el) {
    if (!el) return;
    var old = $('.lm-bubble');
    if (old) { old.classList.remove('lm-bubble'); var icon = $('.lm-face', old); if (icon) icon.remove(); }
    var face = d.createElement('span');
    face.className = 'lm-face';
    face.setAttribute('aria-hidden', 'true');
    el.classList.add('lm-bubble');
    el.prepend(face);
  };
  var initialQuiz = miniTests && $('[data-quiz]', miniTests.closest('article'));
  var similarTest = miniTests && $('#mini-test-similar', miniTests);
  var harderTest = miniTests && $('#mini-test-harder', miniTests);

  function recommendMiniTest(qz, got, max, note) {
    // Compare the unrounded percentage using whole hundredths of a point.
    var passed = Math.round(got * 100) * 4 >= Math.round(max * 100) * 3;
    // A lesson can have only one of the two extra tests (each needs new questions), so every target falls back.
    var isHarder = !!harderTest && harderTest.contains(qz);
    var msg = isHarder && passed
      ? (isVi ? 'Bạn đã đạt từ 75% ở đề nâng cao.' : 'You scored at least 75% on the harder test.')
      : passed ? (isVi ? 'Bạn đã đạt từ 75%. ' : 'You scored at least 75%. ')
        : (isVi ? 'Bạn đạt dưới 75%. ' : 'You scored below 75%. ');
    var target, label;
    if (isHarder) {
      target = harderTest;
      if (!passed) label = isVi ? 'Luyện lại đề nâng cao' : 'Practise the harder test again';
    } else if (passed) {
      if (harderTest) {
        target = harderTest;
        label = isVi ? 'Làm đề nâng cao' : 'Take the harder test';
      }
    } else if (qz === initialQuiz && similarTest) {
      target = similarTest;
      label = isVi ? 'Làm đề tương tự' : 'Take a similar test';
    } else if (qz !== initialQuiz) {
      target = initialQuiz;
      label = isVi ? 'Luyện lại đề ban đầu' : 'Practise the first test again';
    }
    note.textContent = msg;
    if (label) {
      var button = d.createElement('button');
      button.type = 'button';
      button.className = 'btn btn-outline';
      button.textContent = label;
      button.addEventListener('click', function () {
        if (target !== initialQuiz) target.open = true;
        var redo = $('.qz-retry', target);
        if (!redo.hidden) redo.click();
        target.scrollIntoView({ block: 'start' });
        $('input', target).focus({ preventScroll: true });
      });
      note.appendChild(button);
    }
    note.hidden = false;
  }

  $$('[data-quiz]').forEach(function (qz) {
    var submit = $('.qz-submit', qz), retry = $('.qz-retry', qz), out = $('.qz-score', qz), keys = $('.qz-keys', qz);
    if (!submit) return;
    var note;
    if (initialQuiz && (harderTest || similarTest) && (qz === initialQuiz || miniTests.contains(qz))) {
      note = d.createElement('span');
      note.className = 'qz-recommendation';
      note.hidden = true;
      note.setAttribute('aria-live', 'polite');
      out.parentNode.appendChild(note);
    }
    submit.hidden = false;
    if (keys) keys.hidden = true;
    var num = function (s) {
      s = String(s).replace(/\s/g, '').replace(/[−–]/g, '-').replace(',', '.');
      var f = /^(-?\d*\.?\d+)\/(\d*\.?\d+)$/.exec(s);
      return s === '' ? NaN : f ? Number(f[1]) / Number(f[2]) : Number(s);
    };
    // A key may list several spellings, "5/3 | 1.667" (tools/render.js SA_KEY). A decimal typed for a fraction that never
    // ends counts when it is cut off or rounded after at least three places, as in the real tests.
    var same = function (typed, key) {
      var v = num(typed), d = (/[.,](\d+)$/.exec(String(typed).trim()) || ['', ''])[1].length;
      return !isNaN(v) && String(key).split('|').some(function (k) {
        var w = num(k);
        return Math.abs(v - w) < 1e-9 || (k.indexOf('/') > 0 && d >= 3 && Math.abs(v - w) < Math.pow(10, -d));
      });
    };
    var fmt = function (x) { var t = (Math.round(x * 100) / 100).toString(); return isVi ? t.replace('.', ',') : t; };
    submit.addEventListener('click', function () {
      var got = 0, max = 0, plain = qz.hasAttribute('data-count');
      var st = { n: 0, blank: 0, wrong: [], tf: { pts: 0, max: 0 }, sa: { n: 0, ok: 0 }, written: [] }, lv = {};
      var tally = function (L, right) { if (!L) return; lv[L] = lv[L] || [0, 0]; lv[L][1]++; if (right) lv[L][0]++; };
      var parts = $$('.qz-part', qz).filter(function (p) { return $('h3', p); });
      $$('.qz-item', qz).forEach(function (it) {
        var t = it.getAttribute('data-type'), key = it.getAttribute('data-key'), ok = false, pts = 0, empty = false;
        var lvs = (it.getAttribute('data-lv') || '').split(' ').filter(Boolean);
        if (t === 'mc') {
          max += 0.25;
          var c = $('input:checked', it); ok = !!c && c.value === key; pts = ok ? 0.25 : 0; empty = !c;
          $$('li', it).forEach(function (li, i) { li.classList.toggle('qz-right', 'ABCD'[i] === key); li.classList.toggle('qz-wrong', !!c && c.parentNode.parentNode === li && c.value !== key); });
        } else if (t === 'tf') {
          max += 1;
          var k = 0;
          // The question may contain a data table. Only mark the answer rows.
          $$(':scope > .qz-tf > tbody > tr', it).forEach(function (tr, i) {
            var c = $('input:checked', tr), r = !!c && c.value === key.charAt(i);
            if (r) k++;
            tally(lvs[i] || lvs[0], r);
            tr.classList.toggle('qz-right', r); tr.classList.toggle('qz-wrong', !r);
          });
          pts = [0, 0.1, 0.25, 0.5, 1][k]; ok = k === 4; empty = !$('input:checked', it);
          st.tf.max += 1; st.tf.pts += pts;
        } else {
          max += 0.5;
          ok = same($('input', it).value, key); pts = ok ? 0.5 : 0; empty = $('input', it).value.trim() === '';
          st.sa.n++; if (ok) st.sa.ok++;
        }
        if (t !== 'tf') tally(lvs[0], ok);
        st.n++; if (empty) st.blank++;
        if (!ok) {
          var lab = (($('.qz-q b', it) || {}).textContent || '').replace(/[^0-9]/g, ''), pi = parts.indexOf(it.parentNode);
          st.wrong.push((parts.length > 1 && pi >= 0 ? ['I', 'II', 'III'][pi] + '.' : '') + lab);
        }
        if (plain) { max += 1 - (t === 'mc' ? 0.25 : t === 'tf' ? 1 : 0.5); pts = ok ? 1 : 0; }
        got += pts;
        it.classList.toggle('qz-ok', ok); it.classList.toggle('qz-no', !ok);
        var e = $('.qz-expl', it); if (e) e.hidden = false;
      });
      if (qz.hasAttribute('data-paper')) { qz.setAttribute('data-got', got); qz.setAttribute('data-max', max); }
      out.textContent = plain ? (isVi ? 'Số câu đúng: ' : 'Correct answers: ') + got + ' / ' + max
        : qz.hasAttribute('data-paper') ? (isVi ? 'Điểm phần trắc nghiệm: ' : 'Objective part: ') + fmt(got) + ' / ' + fmt(max) + (isVi ? ' điểm' : ' points')
        : qz.hasAttribute('data-chapter-review') ? (isVi ? 'Điểm kiểm tra chương: ' : 'Chapter test score: ') + fmt(max ? got / max * 10 : 0) + ' / 10'
        : (isVi ? 'Điểm của bạn: ' : 'Your score: ') + fmt(max ? got / max * 10 : 0) + ' / 10' + (isVi ? ' (được ' : ' (') + fmt(got) + ' / ' + fmt(max) + (isVi ? ' điểm theo cách chấm ở trên)' : ' points as marked above)');
      qz.lmStats = st; qz.lmLv = lv;
      submit.hidden = true; retry.hidden = false;
      if (note && max) recommendMiniTest(qz, got, max, note);
      // Short exam drills keep the local mistake book but never sync a grade.
      if (!qz.matches('[data-paper],[data-nolog]') && !qz.closest('#practice-ab') && max) journal.add({ q: $$('[data-quiz]').indexOf(qz), k: plain ? 'test' : 'quiz', g: Math.round(got * 1000) / 1000, m: max, v: lv });
      if (!qz.matches('[data-paper],[data-nolog]') && !qz.closest('#practice-ab')) feedback.show(submit.parentNode, got, max, st, 'lm-score:' + location.pathname + '#' + $$('[data-quiz]').indexOf(qz));
      d.dispatchEvent(new CustomEvent('lm-quiz-marked', { detail: qz }));
    });
    retry.addEventListener('click', function () {
      $$('input', qz).forEach(function (i) { if (i.type === 'text') i.value = ''; else i.checked = false; });
      $$('.qz-item, li, tr', qz).forEach(function (x) { x.classList.remove('qz-ok', 'qz-no', 'qz-right', 'qz-wrong'); });
      $$('.qz-expl', qz).forEach(function (x) { x.hidden = true; });
      out.textContent = ''; submit.hidden = false; retry.hidden = true;
      if (note) { note.hidden = true; note.textContent = ''; }
      qz.lmStats = null; feedback.clear(submit.parentNode);
    });
  });

  /* ---------- keep the answers being worked on (02/01/2027, owner: the site as a test centre, "tiện dụng") ----------
     Before this, a reload or a closed tab lost every answer chosen in a quiz ("Làm bài ngay" on 300+ papers, mini tests,
     chapter reviews). Answers now stay on this device until the quiz is handed in, for up to 3 days; "Làm lại" clears
     them. Saved by the quiz's place on the page; the note names no one on pages whose grade is unknown (library papers carry lvl-high for every grade); a page whose quiz changed since (other number of fields) starts clean. */
  (function () {
    var DAYS = 3;
    $$('[data-quiz]').forEach(function (qz, n) {
      var submit = $('.qz-submit', qz), retry = $('.qz-retry', qz);
      if (!submit) return;
      var key = 'lm-qz-ans:' + location.pathname + '#' + n;
      var fields = function () {
        return $$('input, select, textarea', qz).filter(function (i) { return !/^(button|submit|reset|hidden)$/.test(i.type) && !i.closest('.paper-self'); });
      };
      var val = function (i) { return i.type === 'radio' || i.type === 'checkbox' ? (i.checked ? 1 : 0) : i.value; };
      var note = null;
      var dropNote = function () { if (note && note.parentNode) note.parentNode.removeChild(note); note = null; };
      function keep() {
        if (submit.hidden) return;
        var v = fields().map(val);
        lsSet(key, v.some(function (x) { return x !== 0 && x !== ''; }) ? JSON.stringify({ t: Date.now(), v: v }) : '');
      }
      qz.addEventListener('change', keep);
      qz.addEventListener('input', keep);
      submit.addEventListener('click', function () { lsSet(key, ''); dropNote(); });
      if (retry) retry.addEventListener('click', function () { lsSet(key, ''); dropNote(); });
      var got = null;
      try { got = JSON.parse(lsGet(key) || 'null'); } catch (e) {}
      if (!got || !Array.isArray(got.v)) return;
      var f = fields();
      if (got.v.length !== f.length || !(Date.now() - got.t < DAYS * 864e5)) { lsSet(key, ''); return; }
      f.forEach(function (i, k) { if (i.type === 'radio' || i.type === 'checkbox') i.checked = got.v[k] === 1; else i.value = got.v[k]; });
      note = d.createElement('p'); note.className = 'qz-kept'; note.setAttribute('role', 'status');
      var kid = d.body.classList.contains('lvl-primary');
      note.textContent = isVi ? (kid ? 'Lemon đã giữ lại những câu em làm dở trên máy này. Em làm tiếp rồi bấm nộp bài nhé.' : 'Lemon đã giữ lại những câu làm dở trên máy này. Làm tiếp rồi bấm nộp bài nhé.')
        : 'Lemon kept the answers you had started on this device. Carry on, then hand in.';
      submit.parentNode.insertBefore(note, submit);
    });
  })();

  /* ---------- real exam papers: timer, hand-in, self-marking of written problems ---------- */
  var ph = $('.paper-head');
  if (ph) (function () {
    var mins = parseFloat(ph.getAttribute('data-min')) || 0, key = 'lm-paper-end:' + location.pathname;
    var startBtn = $('.paper-start', ph), timer = $('.paper-timer', ph), clock = $('.pt-clock', ph), stopBtn = $('.paper-stop', ph);
    var fmt = function (x) { var t = (Math.round(x * 100) / 100).toString(); return isVi ? t.replace('.', ',') : t; };
    var num = function (s) { s = String(s).replace(/\s/g, '').replace(',', '.'); return s === '' ? NaN : Number(s); };
    var tick = null, handed = false, attempt = '';
    // self-marking box under each written problem that states its points
    var qs = $$('.paper-q[data-pts]');
    qs.forEach(function (q) {
      var p = d.createElement('p'); p.className = 'paper-self'; p.hidden = true;
      var lab = d.createElement('label');
      lab.innerHTML = (isVi ? 'Điểm tự chấm: ' : 'Your points: ');
      var inp = d.createElement('input'); inp.type = 'text'; inp.inputMode = 'decimal'; inp.maxLength = 5; inp.size = 4; inp.setAttribute('data-max', q.getAttribute('data-pts'));
      inp.addEventListener('input', total);
      lab.appendChild(inp); lab.appendChild(d.createTextNode(' / ' + fmt(+q.getAttribute('data-pts'))));
      p.appendChild(lab); $('.box-body', q).appendChild(p);
    });
    var sum = d.createElement('p'); sum.className = 'paper-total'; sum.hidden = true; sum.setAttribute('aria-live', 'polite');
    var lastBox = qs.length ? qs[qs.length - 1] : $('[data-quiz]');
    if (lastBox) lastBox.parentNode.insertBefore(sum, lastBox.nextSibling);
    var hint = null;
    if (lastBox && qs.length) { hint = d.createElement('p'); hint.className = 'fb-hint'; hint.hidden = true; hint.textContent = isVi ? 'Nhập điểm tự chấm cho từng bài tự luận để nhận nhận xét và gợi ý cho cả đề.' : 'Enter your own mark for each written problem to get feedback and next steps for the whole paper.'; sum.parentNode.insertBefore(hint, sum.nextSibling); }
    function total() {
      var got = 0, max = 0;
      $$('[data-quiz][data-paper]').forEach(function (qz) { got += +(qz.getAttribute('data-got') || 0); max += +(qz.getAttribute('data-max') || 0); });
      $$('.paper-self input').forEach(function (i) { var v = num(i.value), m = +i.getAttribute('data-max'); max += m; if (!isNaN(v)) got += Math.max(0, Math.min(v, m)); });
      sum.textContent = ph.getAttribute('data-total') + ': ' + fmt(got) + ' ' + ph.getAttribute('data-of') + ' ' + fmt(max);
      // remark on the whole paper: once the objective part is marked and every written problem has its self-mark
      var st = { n: 0, blank: 0, wrong: [], tf: { pts: 0, max: 0 }, sa: { n: 0, ok: 0 }, written: [] }, ready = true;
      $$('[data-quiz][data-paper]').forEach(function (qz) {
        var q = qz.lmStats; if (!q) { ready = false; return; }
        st.n += q.n; st.blank += q.blank; st.wrong = st.wrong.concat(q.wrong); st.tf.pts += q.tf.pts; st.tf.max += q.tf.max; st.sa.n += q.sa.n; st.sa.ok += q.sa.ok;
      });
      $$('.paper-self input').forEach(function (i, n) { var v = num(i.value); if (isNaN(v)) ready = false; else if (v < 0.5 * +i.getAttribute('data-max')) st.written.push(String(n + 1)); });
      if (ready && max) {
        var lv = {};
        $$('[data-quiz][data-paper]').forEach(function (qz) { var x = qz.lmLv || {}; Object.keys(x).forEach(function (L) { lv[L] = lv[L] || [0, 0]; lv[L][0] += x[L][0]; lv[L][1] += x[L][1]; }); });
        attempt = attempt || Math.random().toString(36).slice(2, 12);
        journal.add({ id: attempt, k: 'paper', g: Math.round(got * 1000) / 1000, m: max, v: lv });
      }
      if (ready && max) feedback.show(sum, got, max, st, 'lm-score:' + location.pathname); else { feedback.clear(sum); if (hint) hint.hidden = !$('.paper-self input') || sum.hidden; }
      if (ready && hint) hint.hidden = true;
    }
    function reveal() {
      $$('.paper-self').forEach(function (p) { p.hidden = false; });
      if (qs.length || $('[data-quiz][data-paper]')) { sum.hidden = false; total(); }
    }
    function handIn(timeUp) {
      if (handed) return; handed = true;
      clearInterval(tick); lsSet(key, '');
      root.classList.remove('paper-running');
      timer.hidden = true; startBtn.hidden = false;
      $$('.qz-submit').forEach(function (b) { if (!b.hidden) b.click(); });
      if (timeUp) { var m = d.createElement('p'); m.className = 'paper-up'; m.textContent = ph.getAttribute('data-up'); ph.appendChild(m); }
      reveal();
    }
    function run(end) {
      handed = false; root.classList.add('paper-running');
      startBtn.hidden = true; timer.hidden = false;
      var draw = function () {
        var left = Math.max(0, Math.round((end - Date.now()) / 1000));
        var h = Math.floor(left / 3600), m = Math.floor(left % 3600 / 60), s2 = left % 60;
        clock.textContent = (h ? h + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (s2 < 10 ? '0' : '') + s2;
        timer.classList.toggle('pt-low', left <= 300);
        if (!left) handIn(true);
      };
      draw(); tick = setInterval(draw, 1000);
    }
    if (mins) {
      startBtn.hidden = false;
      startBtn.addEventListener('click', function () {
        $$('.qz-retry').forEach(function (b) { if (!b.hidden) b.click(); });
        $$('.paper-up').forEach(function (x) { x.remove(); });
        var end = Date.now() + mins * 60000; lsSet(key, String(end)); run(end);
        timer.scrollIntoView({ block: 'nearest' });
      });
      stopBtn.addEventListener('click', function () { handIn(false); });
      var saved = +(lsGet(key) || 0);
      if (saved > Date.now()) run(saved);
    }
    d.addEventListener('lm-quiz-marked', function () { reveal(); total(); });
  })();

  /* ---------- remember the chosen language; gently offer Vietnamese ----------
     The choice is kept twice: in localStorage for this script, and in the cookie "lm-lang", which Cloudflare can read.
     The Cloudflare redirect rule (lemonmath.com/ -> /vi/ for visitors in Vietnam, giao-viec/CLOUDFLARE.md) skips
     anyone who has the cookie, so a choice made here is never overridden. */
  function keepLang(v) {
    lsSet('lm-lang', v);
    try { d.cookie = 'lm-lang=' + v + '; Path=/; Max-Age=31536000; SameSite=Lax; Secure'; } catch (e) {}
  }
  var chosenLang = lsGet('lm-lang');
  if (chosenLang && !/(?:^|;\s*)lm-lang=/.test(d.cookie)) keepLang(chosenLang); /* chosen before the cookie existed */
  var langBtn = $('.lang-btn');
  if (langBtn) langBtn.addEventListener('click', function () { keepLang(langBtn.getAttribute('data-lang')); });
  if (!isVi && $('.hero') && !chosenLang && /^vi/i.test(navigator.language || '')) {
    var bar = d.createElement('div');
    bar.className = 'langbar';
    bar.innerHTML = '<span>Bạn muốn xem website bằng tiếng Việt?</span>';
    var a = d.createElement('a'); a.href = langBtn ? langBtn.getAttribute('href') : 'vi/'; a.textContent = 'Xem bằng tiếng Việt';
    a.addEventListener('click', function () { keepLang('vi'); });
    var x = d.createElement('button'); x.type = 'button'; x.textContent = 'Không, cảm ơn';
    x.addEventListener('click', function () { keepLang('en'); bar.remove(); });
    bar.appendChild(a); bar.appendChild(x);
    d.body.insertBefore(bar, d.body.firstChild.nextSibling);
  }
})();

/* Share a lesson: the phone's share sheet (Zalo, Messenger, …) or, on a computer, copy the link. */
(function () {
  document.querySelectorAll('.share-lesson').forEach(function (b) {
    b.addEventListener('click', function () {
      var data = { title: document.title, url: location.href.split('#')[0] };
      if (navigator.share) { navigator.share(data).catch(function () {}); return; }
      if (navigator.clipboard) navigator.clipboard.writeText(data.url).then(function () { b.textContent = '✓ ' + b.getAttribute('data-copied'); }, function () {});
    });
  });
  /* Zalo (Vietnamese pages): copy the link first, then let the phone's share sheet offer Zalo, or open Zalo on the web */
  document.querySelectorAll('.zalo-share').forEach(function (b) {
    b.addEventListener('click', function () {
      var url = location.href.split('#')[0];
      var done = function () { b.textContent = '✓ ' + b.getAttribute('data-copied'); };
      var to = b.getAttribute('data-zalo');
      var coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
      if (!to && coarse && navigator.share) { navigator.share({ title: document.title, url: url }).catch(function () {}); return; }
      /* with data-zalo (Lemonmath's own Zalo, 29/12/2026): copy the link, then open that chat to paste it in */
      var web = window.open(to || 'https://chat.zalo.me/', '_blank', 'noopener');
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () {});
      return web;
    });
  });
  /* the closing "pass it on" block: a plain copy button next to the share sheet */
  document.querySelectorAll('.copy-link').forEach(function (b) {
    if (!navigator.clipboard) return;
    b.hidden = false;
    b.addEventListener('click', function () {
      navigator.clipboard.writeText(location.href.split('#')[0]).then(function () { b.textContent = '✓ ' + b.getAttribute('data-copied'); }, function () {});
    });
  });
})();

/* "Report this question" (16/12/2026): under each quiz answer, an email to Lemonmath that already names the page,
   the quiz and the question, so a pupil or parent who spots a mistake can say which one in a tap. */
(function () {
  var foot = document.querySelector('a.report-link'); if (!foot) return;
  var vi = (document.documentElement.lang || '').slice(0, 2) === 'vi';
  var href = foot.getAttribute('href'), mail = href.split('?')[0];
  var subject = (decodeURIComponent((href.match(/subject=([^&]*)/) || [])[1] || '').split(':')[0]) || (vi ? 'Báo lỗi trên Lemonmath' : 'Mistake on Lemonmath');
  var clip = function (t, n) { t = (t || '').replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n - 1) + '…' : t; };
  document.querySelectorAll('[data-quiz] .qz-item').forEach(function (it) {
    var expl = it.querySelector('.qz-expl'); if (!expl) return;
    var qz = it.closest('[data-quiz]'), det = qz.closest('details');
    var box = clip((qz.querySelector('.box-title') || (det && det.querySelector('summary')) || {}).textContent, 60);
    var parts = Array.prototype.slice.call(qz.querySelectorAll('.qz-part')), pi = parts.indexOf(it.closest('.qz-part'));
    var q = it.querySelector('.qz-q'), num = clip((q.querySelector('b') || {}).textContent, 20).replace(/[.:]$/, '');
    var where = (parts.length > 1 && pi >= 0 ? ['I', 'II', 'III'][pi] + ', ' : '') + num;
    var p = document.createElement('p'); p.className = 'qz-report';
    var a = document.createElement('a');
    // the question's words are read at the click, after the formulas are drawn; a drawn formula goes in as its TeX
    var fill = function () {
      var c = q.cloneNode(true);
      Array.prototype.forEach.call(c.querySelectorAll('.katex'), function (k) {
        var tex = k.querySelector('annotation'); k.replaceWith(tex ? tex.textContent : k.textContent);
      });
      var body = (vi ? 'Trang: ' : 'Page: ') + location.href.split('#')[0] + '\n' + (box ? box + ' · ' : '') + where + '\n' + clip(c.textContent, 160) + '\n\n' + (vi ? 'Mình thấy chỗ chưa đúng là: ' : 'What looks wrong: ') + '\n';
      a.href = mail + '?subject=' + encodeURIComponent(subject + ': ' + document.title.split(' | ')[0] + ' · ' + where) + '&body=' + encodeURIComponent(body);
    };
    fill(); a.addEventListener('click', fill);
    a.textContent = vi ? '⚑ Báo lỗi câu này' : '⚑ Report this question';
    p.appendChild(a); expl.appendChild(p);
  });
})();

/* "Em sai vì đâu?" (Đợt 1, N12): under a question the pupil got wrong, four short reasons to pick from.
   A pick shows one plain tip for that kind of mistake. Nothing is marked or saved: it only helps the pupil
   notice how they went wrong, which is the habit that stops the same mistake next time. */
(function () {
  var d = document, vi = (d.documentElement.lang || '').slice(0, 2) === 'vi';
  var R = vi ? [
    ['Chưa hiểu bài', 'Đọc lại phần kiến thức của bài, rồi thử nói lại bằng lời của em. Hiểu rồi hãy làm lại câu này.'],
    ['Quên điều kiện', 'Trước khi giải, viết ra các điều kiện (mẫu khác 0, biểu thức dưới căn không âm…), rồi đối chiếu đáp án với chúng.'],
    ['Tính nhầm', 'Làm lại từng bước thật chậm, rồi thay kết quả vào đề để thử lại.'],
    ['Đọc đề vội', 'Gạch chân điều đề hỏi và các số liệu, đọc lại câu hỏi một lần nữa rồi mới chọn.']
  ] : [
    ['Not clear on the idea', 'Read the lesson part again and try to say it in your own words. Then try this question again.'],
    ['Forgot a condition', 'Before solving, write down the conditions (a denominator is not 0, what is under a root is not negative…) and check the answer against them.'],
    ['Slip in working', 'Redo it one step at a time, slowly, then put your answer back into the question to check it.'],
    ['Read too fast', 'Underline what the question asks and the numbers it gives, read it once more, then choose.']
  ];
  var more = d.getElementById('on-them');
  d.querySelectorAll('[data-quiz] .qz-item').forEach(function (it) {
    var expl = it.querySelector('.qz-expl'); if (!expl) return;
    var box = d.createElement('div'); box.className = 'qz-why';
    var h = d.createElement('p'); h.className = 'qz-why-h'; h.textContent = vi ? 'Em sai vì đâu?' : 'Why did it go wrong?';
    var row = d.createElement('div'); row.className = 'qz-why-row';
    var tip = d.createElement('p'); tip.className = 'qz-why-tip'; tip.hidden = true; tip.setAttribute('aria-live', 'polite');
    R.forEach(function (r) {
      var b = d.createElement('button'); b.type = 'button'; b.textContent = r[0]; b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        row.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        tip.textContent = '💡 ' + r[1]; tip.hidden = false; window.lmSay(tip);
      });
      row.appendChild(b);
    });
    box.appendChild(h); box.appendChild(row); box.appendChild(tip);
    // Ôn thêm (21/12/2026): where to go back to for this lesson (template written by tools/build.js lessonPage)
    if (more) box.appendChild(more.content.cloneNode(true));
    expl.insertBefore(box, expl.firstChild);
    var qz = it.closest('[data-quiz]'), retry = qz.querySelector('.qz-retry');
    if (retry) retry.addEventListener('click', function () {
      tip.hidden = true; row.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
    });
  });
})();

/* Back to top: appears after a long scroll, on phones, tablets and computers alike. */
(function () {
  var d = document, b = d.createElement('button'), vi = d.documentElement.lang === 'vi', tick = false;
  b.type = 'button'; b.className = 'to-top'; b.textContent = '↑';
  b.setAttribute('aria-label', vi ? 'Lên đầu trang' : 'Back to top'); b.title = vi ? 'Lên đầu trang' : 'Back to top';
  b.addEventListener('click', function () { window.scrollTo(0, 0); var m = d.getElementById('main'); if (m) m.focus({ preventScroll: true }); });
  d.body.appendChild(b);
  var last = window.pageYOffset;
  /* only while scrolling back up, so it never sits on top of what is being read */
  var sync = function () { tick = false; var y = window.pageYOffset; if (Math.abs(y - last) < 6) return; b.classList.toggle('show', y < last && y > Math.max(900, window.innerHeight * 1.5)); last = y; };
  window.addEventListener('scroll', function () { if (!tick) { tick = true; (window.requestAnimationFrame || setTimeout)(sync); } }, { passive: true });
  sync();
})();

/* Install as an app + offline reading. The service worker (/sw.js) keeps the pages already opened. */
(function () {
  var d = document, n = navigator, vi = d.documentElement.lang === 'vi';
  if ('serviceWorker' in n && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () { n.serviceWorker.register('/sw.js').catch(function () {}); });
  }
  var get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var set = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
  var standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || n.standalone === true;
  if (standalone || get('lm-install') === 'no') return;
  /* offer it only to someone who keeps coming back: from the third page on */
  var seen = (parseInt(get('lm-views'), 10) || 0) + 1;
  set('lm-views', String(seen));
  var bar = null;
  function show(text, action) {
    if (bar || seen < 3) return;
    bar = d.createElement('div'); bar.className = 'install-bar'; bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', vi ? 'Cài Lemonmath' : 'Install Lemonmath');
    var p = d.createElement('p'); p.textContent = text; bar.appendChild(p);
    if (action) {
      var b = d.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = vi ? 'Cài đặt' : 'Install';
      b.addEventListener('click', action); bar.appendChild(b);
    }
    var x = d.createElement('button'); x.type = 'button'; x.className = 'install-x'; x.textContent = '✕';
    x.setAttribute('aria-label', vi ? 'Đóng' : 'Close');
    x.addEventListener('click', function () { set('lm-install', 'no'); bar.remove(); });
    bar.appendChild(x);
    d.body.appendChild(bar);
  }
  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); deferred = e;
    show(vi ? 'Mở từ màn hình chính' : 'Open from your home screen', function () {
      if (!deferred) return;
      deferred.prompt();
      deferred.userChoice.then(function (c) { if (c && c.outcome !== 'accepted') set('lm-install', 'no'); }, function () {});
      deferred = null; if (bar) bar.remove();
    });
  });
  window.addEventListener('appinstalled', function () { set('lm-install', 'no'); if (bar) bar.remove(); });
  /* iPhone and iPad have no install prompt: explain the two taps instead */
  var ua = n.userAgent || '';
  var ios = /iPad|iPhone|iPod/.test(ua) || (n.platform === 'MacIntel' && n.maxTouchPoints > 1);
  if (ios && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua)) {
    show(vi ? 'Bấm Chia sẻ, rồi chọn Thêm vào Màn hình chính.' : 'Tap Share, then Add to Home Screen.', null);
  }
})();

/*
 * Learn offline. A family saves a chapter or a whole grade on the device once (cache "lm-pack-<key>"),
 * then every saved lesson opens with the internet off. Lists and sizes come from /offline-data/ (tools/build.js).
 * What is saved is remembered in localStorage "lm-off": { <key>: { t, u, v, all, c: { <chapter id>: 1 } } }.
 */
(function () {
  var d = document, n = navigator, vi = d.documentElement.lang === 'vi';
  var ok = 'caches' in window && 'serviceWorker' in n && window.fetch && /^https?:$/.test(location.protocol);
  var L = vi ? {
    ch: 'Tải chương này', all: 'Tải cả ', how: 'Cách dùng', manage: 'Bài đã tải',
    savedCh: 'Chương này đã lưu trên máy', savedAll: ' đã lưu trên máy', savedTip: 'Tắt mạng vẫn học được.',
    going: 'Đang tải', pages: 'trang', keep: 'Cứ để trang này mở cho đến khi tải xong.',
    fail: 'Mạng chập chờn nên chưa tải hết. Bấm lại để tải tiếp phần còn thiếu.', full: 'Máy không còn đủ chỗ trống để lưu.',
    get: 'Tải về', got: 'Đã lưu', part: 'Đã lưu một phần', rest: 'Tải nốt', upd: 'Cập nhật bản mới', del: 'Xoá', lessons: 'bài',
    used: 'Lemonmath đang dùng khoảng ', onDevice: ' trên máy này.', none: 'Trình duyệt này chưa lưu được bài để học offline. Bạn thử Chrome, Edge hoặc Safari bản mới nhé.',
    chip: 'Mất mạng · bài đã tải vẫn mở được', miss: 'Chưa tải về máy', delAsk: 'Xoá bài đã lưu của ', other: 'Bản tiếng Anh', mb: ' MB'
  } : {
    ch: 'Download this chapter', all: 'Download all of ', how: 'How it works', manage: 'Saved lessons',
    savedCh: 'This chapter is saved on this device', savedAll: ' is saved on this device', savedTip: 'It opens with no internet.',
    going: 'Downloading', pages: 'pages', keep: 'Keep this page open until it finishes.',
    fail: 'The connection dropped before everything was saved. Tap again to fetch the rest.', full: 'There is not enough free space on this device.',
    get: 'Download', got: 'Saved', part: 'Partly saved', rest: 'Download the rest', upd: 'Update', del: 'Remove', lessons: 'lessons',
    used: 'Lemonmath is using about ', onDevice: ' on this device.', none: 'This browser cannot save lessons for offline use. Try a recent Chrome, Edge or Safari.',
    chip: 'No internet · saved lessons still open', miss: 'Not saved on this device', delAsk: 'Remove the saved lessons of ', other: 'Vietnamese edition', mb: ' MB'
  };
  var meta = function () { try { return JSON.parse(localStorage.getItem('lm-off') || '{}') || {}; } catch (e) { return {}; } };
  var setMeta = function (m) { try { localStorage.setItem('lm-off', JSON.stringify(m)); } catch (e) {} };
  var mb = function (b) { var x = b / 1048576; x = x < 10 ? Math.max(0.1, Math.round(x * 10) / 10) : Math.round(x); return String(x).replace('.', vi ? ',' : '.') + L.mb; };
  var el = function (tag, cls, text) { var e = d.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  var indexP = null;
  var index = function () { return indexP || (indexP = fetch('/offline-data/packs.json').then(function (r) { if (!r.ok) throw 0; return r.json(); })); };
  var busy = {};

  /* Save a pack. chapters: array of chapter ids, or null for the whole grade. force: fetch again what is already saved (an update). */
  function download(key, chapters, force, onStep) {
    if (busy[key]) return busy[key];
    var p = Promise.all([index(), fetch('/offline-data/' + key + '.json', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error('net'); return r.json(); }), caches.open('lm-pack-' + key)])
      .then(function (a) {
        var info = a[0][key], pack = a[1], cache = a[2], m = meta(), cur = m[key] || {};
        if (cur.v && cur.v !== pack.v) force = true;               /* the lessons changed since they were saved */
        var ids = chapters || Object.keys(pack.c);
        if (force) Object.keys(cur.c || {}).forEach(function (id) { if (pack.c[id] && ids.indexOf(id) < 0) ids.push(id); });
        var urls = pack.base.slice();
        ids.forEach(function (id) { urls = urls.concat(pack.c[id] || []); });
        var i = 0, done = 0, failed = 0, quota = false;
        if (n.storage && n.storage.persist) n.storage.persist().catch(function () {});
        function one() {
          if (i >= urls.length || quota) return Promise.resolve();
          var u = urls[i++];
          return cache.match(u).then(function (hit) {
            if (hit && !force) return;
            return fetch(u, { cache: 'no-cache' }).then(function (res) {
              if (!res.ok || res.redirected) { failed++; return; }
              return cache.put(u, res);
            });
          }).catch(function (e) { failed++; if (e && e.name === 'QuotaExceededError') quota = true; })
            .then(function () { done++; if (onStep) onStep(done, urls.length); return one(); });
        }
        return Promise.all([one(), one(), one(), one()]).then(function () {
          if (quota) throw new Error('quota');
          if (failed) throw new Error('net');
          m = meta(); cur = m[key] || { c: {} };
          var c = force ? {} : (cur.c || {});
          ids.forEach(function (id) { c[id] = 1; });
          m[key] = { t: info ? info.t : key, u: info ? info.u : '/', v: pack.v, c: c, all: Object.keys(pack.c).every(function (id) { return c[id]; }) };
          setMeta(m);
        });
      });
    busy[key] = p;
    var clear = function () { delete busy[key]; };
    p.then(clear, clear);
    return p;
  }
  function remove(key) { var m = meta(); delete m[key]; setMeta(m); return caches.delete('lm-pack-' + key); }

  function progress(host) {
    var w = el('div', 'off-prog'), bar = el('div', 'bar'), fill = el('i'), txt = el('p', 'off-note', L.going + '…');
    bar.appendChild(fill); w.appendChild(bar); w.appendChild(txt); host.appendChild(w);
    return function (a, b) { fill.style.width = Math.round(100 * a / b) + '%'; txt.textContent = L.going + ' ' + a + '/' + b + ' ' + L.pages + '. ' + L.keep; };
  }
  function errText(e) { return e && e.message === 'quota' ? L.full : L.fail; }

  /* ---- the box on grade, chapter and lesson pages ---- */
  function box(b, idx) {
    var key = b.getAttribute('data-pack'), ch = b.getAttribute('data-ch'), hub = b.getAttribute('data-hub'), info = idx[key];
    var content = b.querySelector('.off-content');
    if (!info || !content) return;
    var chInfo = ch && info.c.filter(function (x) { return x.id === ch; })[0];
    function draw(msg) {
      var m = meta()[key] || {}, haveCh = !!(ch && m.c && m.c[ch]), haveAll = !!m.all, stale = m.v && m.v !== info.v;
      content.textContent = '';
      if (haveAll || haveCh) content.appendChild(el('p', 'off-note', (haveAll ? info.t + L.savedAll : L.savedCh) + '. ' + L.savedTip));
      var row = el('p', 'off-row');
      function btn(label, chapters, force) {
        var x = el('button', 'off-link', label); x.type = 'button';
        x.addEventListener('click', function () {
          row.hidden = true;
          download(key, chapters, force, progress(content)).then(function () { draw(); }, function (e) { draw(errText(e)); });
        });
        row.appendChild(x);
      }
      if (stale) btn(L.upd, null, true);
      else {
        if (chInfo && !haveCh && !haveAll) btn(L.ch + ' · ' + mb(chInfo.w + info.a), [ch]);
        if (!haveAll) btn(L.all + info.t + ' · ' + mb(info.w), null);
      }
      var a = el('a', 'off-how', haveAll || haveCh ? L.manage : L.how); a.href = hub; row.appendChild(a);
      content.appendChild(row);
      if (msg) content.appendChild(el('p', 'off-note off-err', msg));
    }
    draw();
    b.hidden = false;
  }

  /* ---- the list on the "Learn offline" page ---- */
  function hub(h, idx) {
    var lang = vi ? 'vi-' : 'en-';
    var list = el('ul', 'off-list'), foot = el('p', 'off-note');
    h.appendChild(list); h.appendChild(foot);
    function usage() {
      if (!(n.storage && n.storage.estimate)) return;
      n.storage.estimate().then(function (e) { foot.textContent = e && e.usage > 200000 ? L.used + mb(e.usage) + L.onDevice : ''; }, function () {});
    }
    function row(key) {
      var info = idx[key], li = el('li');
      function draw(msg) {
        var m = meta()[key] || {}, some = m.c && Object.keys(m.c).length, stale = m.v && m.v !== info.v;
        li.textContent = ''; li.className = m.all ? 'saved' : '';
        var a = el('a', 'off-name', info.t + (key.indexOf(lang) === 0 ? '' : ' (' + L.other + ')')); a.href = info.u; li.appendChild(a);
        li.appendChild(el('span', 'off-meta', info.n + ' ' + L.lessons + ' · ' + mb(info.w) + (m.all ? ' · ✓ ' + L.got : some ? ' · ' + L.part : '')));
        var acts = el('span', 'off-acts'); li.appendChild(acts);
        function btn(label, fn, cls) { var x = el('button', 'btn ' + (cls || ''), label); x.type = 'button'; x.addEventListener('click', fn); acts.appendChild(x); }
        function go(force) { return function () { acts.hidden = true; download(key, null, force, progress(li)).then(function () { draw(); usage(); }, function (e) { draw(errText(e)); usage(); }); }; }
        if (stale) btn(L.upd, go(true));
        else if (!m.all) btn(some ? L.rest : L.get, go(false));
        if (some) btn(L.del, function () { if (window.confirm(L.delAsk + info.t + '?')) remove(key).then(function () { draw(); usage(); }); }, 'btn-outline');
        if (msg) li.appendChild(el('p', 'off-note off-err', msg));
      }
      draw();
      return li;
    }
    var saved = meta();
    Object.keys(idx).filter(function (k) { return k.indexOf(lang) === 0 || saved[k]; }).forEach(function (k) { list.appendChild(row(k)); });
    usage();
  }

  /* ---- no internet: say so, and grey out the links that are not saved ---- */
  var chip = null;
  function offline() {
    var off = n.onLine === false;
    d.body.classList.toggle('is-offline', off);
    if (!off) { if (chip) { chip.remove(); chip = null; } [].forEach.call(d.querySelectorAll('a.off-miss'), function (a) { a.classList.remove('off-miss'); a.removeAttribute('title'); }); return; }
    if (!chip) { chip = el('div', 'off-chip', L.chip); chip.setAttribute('role', 'status'); d.body.appendChild(chip); }
    if (!ok) return;
    [].slice.call(d.querySelectorAll('.main a[href], .sidebar a[href]'), 0, 500).forEach(function (a) {
      if (a.origin !== location.origin || a.pathname === location.pathname) return;
      caches.match(a.pathname, { ignoreSearch: true }).then(function (hit) { if (!hit) { a.classList.add('off-miss'); a.title = L.miss; } }, function () {});
    });
  }
  window.addEventListener('online', offline); window.addEventListener('offline', offline);
  offline();

  var boxes = [].slice.call(d.querySelectorAll('.off-box')), h = d.getElementById('off-hub');
  if (!boxes.length && !h) return;
  if (!ok) { if (h) h.appendChild(el('p', 'soon-note', L.none)); return; }
  index().then(function (idx) {
    boxes.forEach(function (b) { box(b, idx); });
    if (h) hub(h, idx);
  }, function () {});
})();

/* Print with every picture (26/11/2026). Pictures load lazily, so ones the reader has not scrolled to
   yet would be missing on paper. The print buttons call lmPrint(): load them all, then print
   (at most 4 s for images). Wait for web fonts before the print layout is measured.
   Ctrl+P only gets the best-effort switch in 'beforeprint'. */
(function () {
  function lazy() { return [].slice.call(document.querySelectorAll('img[loading="lazy"]')); }
  window.addEventListener('beforeprint', function () { lazy().forEach(function (i) { i.loading = 'eager'; }); });
  window.lmPrint = function () {
    if (window.lmMathAll) window.lmMathAll(); // formulas not drawn yet (assets/math.js)
    var imgs = lazy();
    imgs.forEach(function (i) { i.loading = 'eager'; });
    var waits = imgs.filter(function (i) { return !i.complete; }).map(function (i) {
      return new Promise(function (r) { i.addEventListener('load', r); i.addEventListener('error', r); });
    });
    if (!window.Promise) { window.print(); return; }
    if (waits.length) waits = [Promise.race([Promise.all(waits), new Promise(function (r) { setTimeout(r, 4000); })])];
    if (window.lmDocument) waits.push(window.lmDocument.pageFooterReady());
    if (document.fonts) {
      void document.body.offsetHeight;
      if (document.fonts.status === 'loading') waits.push(document.fonts.ready);
    }
    if (!waits.length) { window.print(); return; }
    Promise.all(waits).then(function () { window.print(); });
  };
})();

/* UX2 TC5 (17/12/2026): the four footer groups start folded on phones (they are <details open> in the HTML, so computers and
 * pages without scripts show every link). The footer is below the first screen, so nothing visible moves. */
(function () {
  if (!window.matchMedia || !window.matchMedia('(max-width: 640px)').matches) return;
  Array.prototype.forEach.call(document.querySelectorAll('details.foot-col[open]'), function (x) { x.open = false; });
})();

/* A minus key beside every short-answer box in lessons and papers (25/12/2026, owner: the number keyboard of some phones has
 * no "-" key). It puts a minus in front of the number or takes it away, as in the live test (assets/short-answer.js). */
(function () {
  var vi = document.documentElement.lang === 'vi';
  Array.prototype.forEach.call(document.querySelectorAll('.qz-sa input[inputmode="decimal"]'), function (input) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'qz-minus'; b.textContent = '−';
    b.setAttribute('aria-label', vi ? 'Thêm hoặc bỏ dấu trừ ở đầu số' : 'Toggle leading minus sign');
    b.addEventListener('mousedown', function (e) { if (document.activeElement === input) e.preventDefault(); });   // keep the phone keyboard open
    b.addEventListener('click', function () {
      if (input.disabled || input.readOnly) return;
      var v = input.value, lead = v.match(/^\s*/)[0].length, c = v.charAt(lead);
      if (c === '-' || c === '−') input.value = v.slice(0, lead) + v.slice(lead + 1);
      else if (v.length < (input.maxLength > 0 ? input.maxLength : 99)) input.value = v.slice(0, lead) + '-' + v.slice(lead);
      input.focus();
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    input.insertAdjacentElement('afterend', b);
  });
})();
