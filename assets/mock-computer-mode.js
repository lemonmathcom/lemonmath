/* Lemonmath · Làm như thi trên máy tính (Góc ôn thi, Đợt 2, 22/12/2026).
 * From 2027 some sites hold the graduation exam on computers. The Ministry has not shown that screen yet, so this is only a
 * practice layout on top of the normal mock (assets/vietnam-mock-exam.js), which still does the timing and the marking:
 * one question per screen, a numbered grid that shows which questions are done or flagged, and a "review later" flag.
 * The choice is kept on this device (lm-may-tinh); flags last for one sitting only. */
(function () {
  'use strict';
  var d = document, exam = d.querySelector('[data-mock-exam]');
  if (!exam) return;
  var params = new URLSearchParams(location.search);
  if (params.has('lan-lam') || params.has('luyen') || params.has('dang')) return;
  var form = exam.querySelector('[data-mock-form]'), box = exam.querySelector('[data-mock-questions]');
  var intro = exam.querySelector('[data-mock-intro]'), result = exam.querySelector('[data-mock-result]');
  if (!form || !box || !intro) return;
  function get() { try { return localStorage.getItem('lm-may-tinh') === '1'; } catch (e) { return false; } }
  function set(on) { try { if (on) localStorage.setItem('lm-may-tinh', '1'); else localStorage.removeItem('lm-may-tinh'); } catch (e) {} }

  /* the switch, under the exam's own instructions */
  var wrap = d.createElement('div');
  wrap.className = 'cm-switch';
  wrap.innerHTML = '<label><input type="checkbox" data-cm-toggle> <b>Làm như thi trên máy tính</b>: mỗi màn hình một câu, có bảng chọn câu và nút đánh dấu để xem lại.</label>' +
    '<p>Từ năm 2027, nơi đủ điều kiện sẽ thi tốt nghiệp trên máy tính. Bộ GD&amp;ĐT chưa công bố giao diện, nên đây chỉ là cách làm quen với việc đọc và trả lời từng câu trên màn hình.</p>';
  var startBtn = intro.querySelector('[data-mock-start]');
  if (startBtn) startBtn.parentNode.insertBefore(wrap, startBtn); else intro.appendChild(wrap);
  var toggle = wrap.querySelector('[data-cm-toggle]');
  toggle.checked = get();

  var nav = d.createElement('nav'), pager = d.createElement('div');
  nav.className = 'cm-nav'; nav.setAttribute('aria-label', 'Chọn câu'); nav.hidden = true;
  pager.className = 'cm-pager'; pager.hidden = true;
  pager.innerHTML = '<p class="cm-where" data-cm-where aria-live="polite"></p><div class="cm-buttons">' +
    '<button type="button" class="btn btn-outline" data-cm-prev>← Câu trước</button>' +
    '<button type="button" class="btn btn-outline" data-cm-flag aria-pressed="false">Đánh dấu xem lại</button>' +
    '<button type="button" class="btn" data-cm-next>Câu sau →</button></div>' +
    '<p class="cm-all"><button type="button" class="cm-link" data-cm-all>Hiện tất cả các câu trên một trang</button></p>';
  box.parentNode.insertBefore(pager, box.nextSibling);
  box.parentNode.insertBefore(nav, pager.nextSibling);
  var toolbar = exam.querySelector('[data-mock-toolbar]');

  var cards = [], parts = [], at = 0, flags = {};
  function vis(x, show) { if (x.hidden === show) x.hidden = !show; }
  function collect() {
    cards = Array.prototype.slice.call(box.querySelectorAll('[id^="cau-"]')).filter(function (c) { return /^cau-\d+$/.test(c.id); });
    parts = Array.prototype.slice.call(box.querySelectorAll('h2'));
  }
  function partOf(card) {
    var name = '';
    parts.forEach(function (h) { if (h.compareDocumentPosition(card) & Node.DOCUMENT_POSITION_FOLLOWING) name = h.textContent; });
    return name;
  }
  function answered(card) {
    var fields = card.querySelectorAll('input, select, textarea');
    for (var i = 0; i < fields.length; i++) {
      var f = fields[i];
      if ((f.type === 'radio' || f.type === 'checkbox') ? f.checked : String(f.value || '').trim()) return true;
    }
    return false;
  }
  function drawNav() {
    nav.replaceChildren();
    var lastPart = null, row = null;
    cards.forEach(function (card, i) {
      var p = partOf(card);
      if (p !== lastPart || !row) {
        lastPart = p;
        var group = d.createElement('div'), title = d.createElement('p');
        group.className = 'cm-group'; title.className = 'cm-part'; title.textContent = p.replace(/\s*\(.*$/, '');
        row = d.createElement('div'); row.className = 'cm-row';
        if (p) group.appendChild(title);
        group.appendChild(row); nav.appendChild(group);
      }
      var b = d.createElement('button');
      b.type = 'button'; b.textContent = card.id.slice(4); b.setAttribute('data-cm-go', i);
      row.appendChild(b);
    });
    paintNav();
  }
  function paintNav() {
    Array.prototype.forEach.call(nav.querySelectorAll('[data-cm-go]'), function (b) {
      var i = +b.getAttribute('data-cm-go'), card = cards[i], done = answered(card), flag = !!flags[card.id];
      b.className = (done ? 'is-done ' : '') + (flag ? 'is-flag ' : '') + (i === at ? 'is-here' : '');
      b.setAttribute('aria-label', 'Câu ' + card.id.slice(4) + (done ? ', đã trả lời' : ', chưa trả lời') + (flag ? ', đánh dấu xem lại' : ''));
      if (i === at) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
  }
  function show(i, focus) {
    if (!cards.length) return;
    at = Math.max(0, Math.min(cards.length - 1, i));
    cards.forEach(function (c, k) { c.classList.toggle('cm-off', k !== at); });
    var card = cards[at], left = cards.filter(function (c) { return !answered(c); }).length;
    pager.querySelector('[data-cm-where]').textContent = 'Câu ' + card.id.slice(4) + ' / ' + cards.length + ' · ' + partOf(card).replace(/\s*\(.*$/, '') +
      (left ? ' · còn ' + left + ' câu chưa trả lời' : ' · đã trả lời đủ các câu');
    pager.querySelector('[data-cm-prev]').disabled = at === 0;
    pager.querySelector('[data-cm-next]').disabled = at === cards.length - 1;
    var fb = pager.querySelector('[data-cm-flag]'), flagged = !!flags[card.id];
    fb.setAttribute('aria-pressed', flagged ? 'true' : 'false');
    fb.textContent = flagged ? 'Bỏ đánh dấu' : 'Đánh dấu xem lại';
    paintNav();
    if (focus) {
      var head = card.querySelector('.box-title, h3') || card;
      if (!head.hasAttribute('tabindex')) head.setAttribute('tabindex', '-1');
      head.focus({ preventScroll: true });
      /* the timer bar sticks under the site's header: land the question just below both */
      var top = toolbar ? (parseFloat(getComputedStyle(toolbar).top) || 0) + toolbar.offsetHeight : 0;
      var y = card.getBoundingClientRect().top + window.pageYOffset - top - 12;
      window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
    }
  }
  function on() {
    collect();
    if (!cards.length) return off();
    if (window.lmMathAll) window.lmMathAll(); // formulas of questions that were hidden until now
    form.classList.add('cm-on'); vis(nav, true); vis(pager, true);
    drawNav(); show(at, false);
  }
  function off() {
    form.classList.remove('cm-on'); vis(nav, false); vis(pager, false);
    cards.forEach(function (c) { c.classList.remove('cm-off'); });
  }
  function sync() {
    var taking = !form.hidden && !(result && !result.hidden);
    if (toggle.checked && taking) on(); else off();
  }

  toggle.addEventListener('change', function () { set(toggle.checked); sync(); });
  nav.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cm-go]');
    if (b) show(+b.getAttribute('data-cm-go'), true);
  });
  pager.addEventListener('click', function (e) {
    if (e.target.closest('[data-cm-prev]')) show(at - 1, true);
    else if (e.target.closest('[data-cm-next]')) show(at + 1, true);
    else if (e.target.closest('[data-cm-all]')) { toggle.checked = false; set(false); sync(); form.scrollIntoView({ block: 'start', behavior: 'instant' }); }
    else if (e.target.closest('[data-cm-flag]')) { var id = cards[at].id; flags[id] = !flags[id]; show(at, false); }
  });
  form.addEventListener('input', function () { if (form.classList.contains('cm-on')) show(at, false); });
  form.addEventListener('change', function () { if (form.classList.contains('cm-on')) show(at, false); });
  /* a new sitting starts each time the instructions show again: flags and the place are cleared */
  var watch = new MutationObserver(function () {
    if (!intro.hidden) { flags = {}; at = 0; }
    sync();
  });
  [intro, form, result].forEach(function (x) { if (x) watch.observe(x, { attributes: true, attributeFilter: ['hidden'] }); });
  watch.observe(box, { childList: true });
  sync();
})();
