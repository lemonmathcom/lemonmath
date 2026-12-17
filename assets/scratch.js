/* Lemonmath · Giấy nháp (scratchpad) on pages with questions to work out: lessons, chapter tests, exams, the practice tool.
 * A round "✏️" button opens a see-through sheet over the page; the student writes with a finger, a pen or the mouse right
 * next to the question. Strokes are kept in page coordinates, so they stay beside their question when the page scrolls,
 * and are drawn on one canvas the size of the window (light on phones, even on long lessons).
 * Tools: pen, eraser (removes whole strokes), undo, clear, and "scroll" (the page can be scrolled and answered while the
 * notes stay visible). Notes are kept for this tab only (sessionStorage), never sent anywhere, and never printed.
 * Idea learned from Khan Academy's scratchpad (17/12/2026); Lemonmath's own design and code.
 */
(function () {
  'use strict';
  var d = document, w = window, vi = /^vi/i.test(d.documentElement.lang || '');
  var T = vi ? { open: 'Giấy nháp', pen: 'Bút', eraser: 'Tẩy', undo: 'Hoàn tác', clear: 'Xoá hết', scroll: 'Kéo trang', close: 'Ẩn giấy nháp',
    hint: 'Viết nháp ngay trên trang. Bấm "Kéo trang" để cuộn hoặc chọn đáp án mà nét nháp vẫn còn.', sure: 'Xoá hết nét nháp trên trang này?' } :
    { open: 'Scratchpad', pen: 'Pen', eraser: 'Eraser', undo: 'Undo', clear: 'Clear all', scroll: 'Scroll page', close: 'Hide scratchpad',
      hint: 'Write your working right on the page. Tap "Scroll page" to scroll or pick an answer while your notes stay.', sure: 'Clear all notes on this page?' };
  var KEY = 'lm-scratch:' + location.pathname, QUESTIONS = '.qz-item,.box-exercise,.box-answer,.an-q,.pa-item,.ex-write,.box-warmup,.box-guess,#tl-app,[data-skill-practice],[data-scratch]';
  var CSS = '.lms-fab{position:fixed;right:14px;bottom:calc(72px + env(safe-area-inset-bottom,0px));z-index:26;width:52px;height:52px;padding:0;border-radius:50%;border:2px solid #2B2A33;background:#fff;color:#2B2A33;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:24px;line-height:1;box-shadow:0 3px 0 #2B2A33,0 8px 20px rgba(0,0,0,.18)}' +
    '.lms-fab.lms-up{bottom:calc(136px + env(safe-area-inset-bottom,0px))}.lms-fab:active{transform:translateY(2px);box-shadow:0 1px 0 #2B2A33}.lms-fab[aria-pressed="true"]{background:#FFD43B}' +
    '.lms-sheet{position:fixed;inset:0;z-index:24;touch-action:none;cursor:crosshair}.lms-sheet.lms-pass{pointer-events:none}.lms-sheet[hidden]{display:none}' +
    '.lms-bar{position:fixed;left:50%;transform:translateX(-50%);top:calc(64px + env(safe-area-inset-top,0px));z-index:27;display:flex;gap:4px;padding:5px;border-radius:999px;background:#fff;border:2px solid #2B2A33;box-shadow:0 6px 18px rgba(0,0,0,.18);max-width:calc(100vw - 16px);overflow-x:auto}' +
    '.lms-bar[hidden]{display:none}.lms-bar button{flex:none;display:flex;align-items:center;gap:4px;border:0;border-radius:999px;background:transparent;color:#2B2A33;font:600 13px/1 inherit;padding:8px 10px;min-height:38px;cursor:pointer;white-space:nowrap}' +
    '.lms-bar button[aria-pressed="true"]{background:#FFD43B}.lms-bar button:focus-visible{outline:3px solid #3684ed;outline-offset:1px}.lms-bar .lms-t{display:inline}' +
    '@media (max-width:520px){.lms-bar .lms-t{display:none}.lms-bar button{padding:8px 11px;font-size:18px}}' +
    '.lms-tip{position:fixed;left:50%;transform:translateX(-50%);top:calc(116px + env(safe-area-inset-top,0px));z-index:27;max-width:min(420px,calc(100vw - 24px));background:#2B2A33;color:#fff;border-radius:12px;padding:8px 12px;font-size:14px;line-height:1.4;text-align:center}' +
    '.lms-tip[hidden]{display:none}@media print{.lms-fab,.lms-sheet,.lms-bar,.lms-tip{display:none!important}}';
  var strokes = [], cur = null, mode = 'pen', on = false, canvas, ctx, bar, fab, tip, dpr = 1, raf = 0;

  function load() { try { var s = JSON.parse(sessionStorage.getItem(KEY) || '[]'); if (Array.isArray(s)) strokes = s; } catch (e) { strokes = []; } }
  function save() { try { if (strokes.length) sessionStorage.setItem(KEY, JSON.stringify(strokes)); else sessionStorage.removeItem(KEY); } catch (e) { /* full or private mode: notes stay on screen */ } }
  function ink() {
    var c = getComputedStyle(d.body).color || '#2B2A33';
    return c;
  }
  function size() {
    dpr = Math.min(w.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w.innerWidth * dpr); canvas.height = Math.round(w.innerHeight * dpr);
    canvas.style.width = w.innerWidth + 'px'; canvas.style.height = w.innerHeight + 'px';
    draw();
  }
  function line(s) {
    var p = s.p, sx = w.scrollX, sy = w.scrollY;
    if (!p.length) return;
    ctx.strokeStyle = s.c; ctx.lineWidth = s.wd; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(p[0][0] - sx, p[0][1] - sy);
    if (p.length === 1) ctx.lineTo(p[0][0] - sx + 0.1, p[0][1] - sy);
    for (var i = 1; i < p.length - 1; i++) {        // smooth the line through the middle of each pair of points
      var mx = (p[i][0] + p[i + 1][0]) / 2 - sx, my = (p[i][1] + p[i + 1][1]) / 2 - sy;
      ctx.quadraticCurveTo(p[i][0] - sx, p[i][1] - sy, mx, my);
    }
    if (p.length > 1) ctx.lineTo(p[p.length - 1][0] - sx, p[p.length - 1][1] - sy);
    ctx.stroke();
  }
  function draw() {
    raf = 0;
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w.innerWidth, w.innerHeight);
    var top = w.scrollY - 50, bottom = w.scrollY + w.innerHeight + 50;
    strokes.forEach(function (s) { if (s.b[1] <= bottom && s.b[3] >= top) line(s); });
    if (cur) line(cur);
  }
  function soon() { if (!raf) raf = requestAnimationFrame(draw); }
  function at(ev) { return [Math.round((ev.clientX + w.scrollX) * 10) / 10, Math.round((ev.clientY + w.scrollY) * 10) / 10]; }
  function bounds(s) {
    var b = [Infinity, Infinity, -Infinity, -Infinity];
    s.p.forEach(function (q) { b[0] = Math.min(b[0], q[0]); b[1] = Math.min(b[1], q[1]); b[2] = Math.max(b[2], q[0]); b[3] = Math.max(b[3], q[1]); });
    s.b = b; return s;
  }
  function erase(pt) {
    var r = 14, before = strokes.length;
    strokes = strokes.filter(function (s) {
      if (pt[0] < s.b[0] - r || pt[0] > s.b[2] + r || pt[1] < s.b[1] - r || pt[1] > s.b[3] + r) return true;
      return !s.p.some(function (q) { return Math.abs(q[0] - pt[0]) < r && Math.abs(q[1] - pt[1]) < r; });
    });
    if (strokes.length !== before) { save(); soon(); }
  }
  var down = null;
  function start(ev) {
    if (ev.pointerType === 'mouse' && ev.button !== 0) return;
    if (down !== null && down !== ev.pointerId) { cur = null; soon(); return; }   // a second finger: ignore, keep the first
    down = ev.pointerId;
    canvas.setPointerCapture && canvas.setPointerCapture(ev.pointerId);
    ev.preventDefault();
    if (mode === 'eraser') { erase(at(ev)); return; }
    var pen = ev.pointerType === 'pen' && ev.pressure > 0;
    cur = { c: ink(), wd: pen ? 1.6 + ev.pressure * 2.4 : 2.6, p: [at(ev)] };
    soon();
  }
  function move(ev) {
    if (down !== ev.pointerId) return;
    ev.preventDefault();
    var list = ev.getCoalescedEvents ? ev.getCoalescedEvents() : [ev];
    if (!list.length) list = [ev];
    if (mode === 'eraser') { list.forEach(function (e) { erase(at(e)); }); return; }
    if (!cur) return;
    list.forEach(function (e) {
      var q = at(e), last = cur.p[cur.p.length - 1];
      if (Math.abs(q[0] - last[0]) + Math.abs(q[1] - last[1]) >= 1.5) cur.p.push(q);
    });
    soon();
  }
  function end(ev) {
    if (down !== ev.pointerId) return;
    down = null;
    if (cur && cur.p.length) { strokes.push(bounds(cur)); if (strokes.length > 600) strokes.shift(); save(); }
    cur = null; soon();
  }
  function button(icon, text, fn, toggle) {
    var b = d.createElement('button');
    b.type = 'button'; b.title = text; b.setAttribute('aria-label', text);
    if (toggle) b.setAttribute('aria-pressed', 'false');
    b.innerHTML = '<span aria-hidden="true">' + icon + '</span><span class="lms-t">' + text + '</span>';
    b.addEventListener('click', fn);
    bar.appendChild(b);
    return b;
  }
  var bPen, bEraser, bScroll;
  function setMode(m) {
    mode = m;
    bPen.setAttribute('aria-pressed', String(m === 'pen'));
    bEraser.setAttribute('aria-pressed', String(m === 'eraser'));
    bScroll.setAttribute('aria-pressed', String(m === 'scroll'));
    canvas.classList.toggle('lms-pass', m === 'scroll');
    canvas.style.cursor = m === 'eraser' ? 'cell' : '';
  }
  function build() {
    canvas = d.createElement('canvas'); canvas.className = 'lms-sheet'; canvas.hidden = true; canvas.setAttribute('aria-hidden', 'true');
    ctx = canvas.getContext('2d');
    canvas.addEventListener('pointerdown', start);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
    bar = d.createElement('div'); bar.className = 'lms-bar'; bar.hidden = true; bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', T.open);
    bPen = button('✏️', T.pen, function () { setMode('pen'); }, true);
    bEraser = button('🧽', T.eraser, function () { setMode('eraser'); }, true);
    button('↶', T.undo, function () { strokes.pop(); save(); soon(); });
    button('🗑', T.clear, function () { if (strokes.length && w.confirm(T.sure)) { strokes = []; save(); soon(); } });
    bScroll = button('✋', T.scroll, function () { setMode(mode === 'scroll' ? 'pen' : 'scroll'); }, true);
    button('✕', T.close, function () { toggle(false); });
    tip = d.createElement('p'); tip.className = 'lms-tip'; tip.hidden = true; tip.textContent = T.hint;
    d.body.appendChild(canvas); d.body.appendChild(bar); d.body.appendChild(tip);
    w.addEventListener('scroll', function () { if (on) soon(); }, { passive: true });
    w.addEventListener('resize', function () { if (on) size(); });
    d.addEventListener('keydown', function (ev) { if (on && ev.key === 'Escape') toggle(false); });
  }
  function toggle(want) {
    on = want;
    if (on && !canvas) build();
    if (!canvas) return;
    canvas.hidden = bar.hidden = !on;
    fab.setAttribute('aria-pressed', String(on));
    if (on) {
      setMode('pen'); size();
      var seen = false; try { seen = localStorage.getItem('lm-scratch-tip') === '1'; localStorage.setItem('lm-scratch-tip', '1'); } catch (e) { /* */ }
      if (!seen) { tip.hidden = false; setTimeout(function () { tip.hidden = true; }, 5000); }
    } else tip.hidden = true;
  }
  function init() {
    if (d.querySelector('.lms-fab') || !d.querySelector(QUESTIONS) || !w.HTMLCanvasElement) return;
    load();
    var st = d.createElement('style'); st.textContent = CSS; d.head.appendChild(st);
    fab = d.createElement('button');
    fab.type = 'button'; fab.className = 'lms-fab'; fab.title = T.open; fab.setAttribute('aria-label', T.open); fab.setAttribute('aria-pressed', 'false');
    fab.innerHTML = '<span aria-hidden="true">📝</span>';
    fab.addEventListener('click', function () { toggle(!on); });
    d.body.appendChild(fab);
    // sit above the calculator button when the page has one (it is added by assets/calc-btn.js, also deferred)
    var lift = function () { fab.classList.toggle('lms-up', !!d.querySelector('.lmc-fab')); };
    lift(); setTimeout(lift, 400); w.addEventListener('load', lift);
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', init); else init();
})();
