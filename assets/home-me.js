/* Lemonmath · the home page's first question (Đợt 1, 16/12/2026).
 * "Bạn là…" (learner, parent, teacher), then "Em học lớp mấy?". The answers stay on this device:
 *   lm-role  'student' | 'parent' | 'teacher'   (the device's)
 *   lm-grade 'g10'                              (the learner's: each learner on the device keeps their own, see lmMe in site.js)
 * Next time the card says hello and which grade in one sentence, with one big button: "Học tiếp" (the last lesson opened, lm-last)
 * or "Bắt đầu học Lớp N" (the grade page's "Hôm nay học gì?" box). Plain sentences since 18/12/2026: a pupil could not read "Bạn 1 ⇄ Lớp 12".
 * Without JavaScript the card stays hidden and the three plain links above it do the job.
 * The build writes this file into the home page itself, right after the grade list (16/12/2026, page speed check): the card
 * then shows its right step before the first paint, instead of appearing later and pushing the grade list down. site.js
 * (the learner's name and picture) and the bottom tab bar come later, so the card is drawn once more when the page is ready. */
(function () {
  'use strict';
  var d = document, box = d.getElementById('home-me');
  if (!box) return;
  function $(s, r) { return (r || d).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function read(k) { try { return JSON.parse(get(k) || 'null'); } catch (e) { return null; } }
  var grades = $('#grades'), all = $('.hm-all');

  function gradeLink(g) { return $('.hm-g[data-g="' + g + '"]', box); }
  function show(step) {
    $$('[data-step]', box).forEach(function (s) { s.hidden = s.getAttribute('data-step') !== step; });
  }
  // with a grade chosen, the grade list shows only that school level (one button brings the others back)
  function focusGrade(link) {
    $$('.home-grade, .gtile', grades).forEach(function (a) { a.classList.remove('mine'); });
    if (grades) grades.classList.remove('hm-one');
    if (all) all.hidden = true;
    if (!link || !grades) return;
    var href = link.getAttribute('href'), mine = null;
    $$('.home-grade, .gtile', grades).forEach(function (a) { if (a.getAttribute('href') === href) { a.classList.add('mine'); mine = a; } });
    var level = mine && mine.closest('.home-level');
    if (level) {
      $$('.home-level', grades).forEach(function (l) { l.classList.toggle('hm-keep', l === level); });
      grades.classList.add('hm-one');
      if (all) all.hidden = false;
    }
  }
  function draw() {
    var role = get('lm-role'), g = get('lm-grade'), link = g && gradeLink(g);
    if (role !== 'student' && role !== 'parent' && role !== 'teacher') { show('role'); focusGrade(null); return; }
    if (role === 'teacher') { show('teacher'); focusGrade(null); return; }
    if (!link) {
      var q = $('[data-step="grade"] .hm-q', box);
      q.textContent = q.getAttribute(role === 'parent' ? 'data-q-parent' : 'data-q-student');
      show('grade'); focusGrade(null); return;
    }
    var url = link.getAttribute('href'), name = link.getAttribute('data-name'), soon = link.classList.contains('soon');
    var lessons = $('.tabbar a[data-gtpl]');
    if (lessons) lessons.setAttribute('href', url);
    focusGrade(link);
    if (role === 'parent') {
      show('parent');
      $('[data-step="parent"] .hm-gname', box).textContent = name;
      $('.hm-pgo', box).setAttribute('href', url);
      return;
    }
    show('student');
    // "Chào Minh!" when the learner has a name of their own; the first learner's automatic name ("Bạn 1") just gets "Chào bạn!"
    var me = window.lmMe ? window.lmMe.cur() : { name: '', av: '🍋' }, own = me.name && !/^(Bạn|Learner) \d+$/.test(me.name);
    $('.hm-av', box).textContent = me.av || '🍋';
    $('.hm-hello-t', box).textContent = own ? box.getAttribute('data-hello-name').replace('{n}', me.name) : box.getAttribute('data-hello');
    var whoW = $('.hm-who-w', box); if (whoW) whoW.hidden = !window.lmMe;
    $('[data-step="student"] .hm-gname', box).textContent = name;
    var last = read('lm-last'), go = $('.hm-go', box), today = $('.hm-today', box), goT = $('.hm-go-t', box), goS = $('.hm-go-s', box);
    // one big button: back to the last lesson opened, if it belongs to this grade (the grade page's side title names it);
    // otherwise to the grade page's "Hôm nay học gì?" box, which picks the first lesson. The "today" link then says the same thing, so it hides.
    var fits = !soon && last && last.u && (!last.g || last.g === name);
    if (fits) {
      go.setAttribute('href', last.u); goT.textContent = box.getAttribute('data-go');
      goS.textContent = last.t ? box.getAttribute('data-go-lesson') + last.t : '';
    } else {
      go.setAttribute('href', soon ? url : url + '#hom-nay'); goT.textContent = box.getAttribute('data-go-start').replace('{g}', name);
      goS.textContent = soon ? box.getAttribute('data-soon') : box.getAttribute('data-go-start-sub');
    }
    goS.hidden = !goS.textContent;
    today.parentNode.hidden = soon || !fits;
    today.setAttribute('href', url + '#hom-nay');
  }

  box.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('button, a.hm-g') : null;
    if (!t) return;
    if (t.hasAttribute('data-role')) { set('lm-role', t.getAttribute('data-role')); draw(); var f = $('[data-step]:not([hidden]) a, [data-step]:not([hidden]) button', box); if (f) f.focus(); return; }
    if (t.classList.contains('hm-g')) { e.preventDefault(); set('lm-grade', t.getAttribute('data-g')); draw(); var b = $('[data-step]:not([hidden]) .btn', box); if (b) b.focus(); return; }
    var act = t.getAttribute('data-act');
    if (act === 'role') { set('lm-role', null); draw(); return; }
    if (act === 'grade') { var q = $('[data-step="grade"] .hm-q', box); q.textContent = q.getAttribute(get('lm-role') === 'parent' ? 'data-q-parent' : 'data-q-student'); show('grade'); return; }
  });
  if (all) all.addEventListener('click', function () { grades.classList.remove('hm-one'); all.hidden = true; });

  var aud = $('.home-audiences');
  if (aud) aud.hidden = true;
  box.hidden = false;
  draw();
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', draw);
})();
