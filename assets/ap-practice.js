/* Lemonmath · AP free-response practice (23/12/2026).
 *  - .box-rubric (:::rubric): counts the points a student ticks, per question and for the whole paper;
 *  - [data-frq-min]: one start/pause button per part of the paper;
 *  - .unit-map: after the diagnostic is marked, reads its own table (question numbers | topic | link) and names the topics to
 *    revise first. Everything also works as plain text without this script. Nothing is stored or sent. */
(function () {
  'use strict';
  var d = document, vi = d.documentElement.lang.indexOf('vi') === 0;
  var el = function (tag, cls, text) { var x = d.createElement(tag); if (cls) x.className = cls; if (text != null) x.textContent = text; return x; };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };

  /* ---------- points ---------- */
  var boxes = $$('.box-rubric'), total = d.querySelector('.frq-total');
  function got(b) { return $$('input:checked', b).length; }
  function max(b) { return $$('input[type="checkbox"]', b).length; }
  function linksOf(b) { return $$('.rb-review a', b); }
  function drawTotal() {
    if (!total) return;
    var sum = 0, all = 0, seen = {}, weak = [];
    boxes.forEach(function (b) {
      var g = got(b), m = max(b); sum += g; all += m;
      if (b.dataset.used && g < m * 2 / 3) linksOf(b).forEach(function (a) { if (!seen[a.href]) { seen[a.href] = 1; weak.push(a); } });
    });
    total.replaceChildren();
    total.append(el('p', 'frq-sum', (vi ? 'Tổng điểm tự chấm: ' + sum + ' trong ' + all + ' điểm' : 'Your self-marked total: ' + sum + ' out of ' + all)));
    var list = el('ul', 'frq-rows');
    boxes.forEach(function (b, i) { list.append(el('li', '', (vi ? 'Câu ' : 'Question ') + (i + 1) + ': ' + (b.dataset.used ? got(b) + (vi ? ' điểm' : (got(b) === 1 ? ' point' : ' points')) : (vi ? 'chưa chấm' : 'not marked yet')))); });
    total.append(list);
    if (weak.length) {
      total.append(el('p', 'frq-next', vi ? 'Những bài nên ôn trước (câu dưới 6 điểm):' : 'Revise these first (questions below 6 points):'));
      var ul = el('ul');
      weak.forEach(function (a) { var li = el('li'); li.append(a.cloneNode(true)); ul.append(li); });
      total.append(ul);
    }
  }
  boxes.forEach(function (b) {
    var out = el('p', 'rb-sum'); out.setAttribute('role', 'status');
    b.querySelector('.rb-list').after(out);
    var draw = function () { out.textContent = (vi ? 'Bạn tự chấm: ' : 'Your score: ') + got(b) + (vi ? ' trong ' : ' out of ') + max(b) + (vi ? ' điểm' : ' points'); };
    b.addEventListener('change', function () { b.dataset.used = '1'; draw(); drawTotal(); });
    draw();
  });
  drawTotal();

  /* ---------- timer ---------- */
  var running = null;
  $$('[data-frq-min]').forEach(function (box) {
    var mins = +box.dataset.frqMin, left = mins * 60, end = 0, id = 0;
    var btn = el('button', 'btn btn-outline'), out = el('span', 'frq-clock'); btn.type = 'button'; out.setAttribute('role', 'timer');
    box.replaceChildren(btn, out);
    function show() { var s = Math.max(0, Math.round(left)); out.textContent = Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
    function label() { btn.textContent = id ? (vi ? 'Tạm dừng' : 'Pause') : left < mins * 60 && left > 0 ? (vi ? 'Tiếp tục' : 'Resume') : (vi ? 'Bấm giờ ' + mins + ' phút' : 'Start ' + mins + ' minutes'); }
    function stop() { clearInterval(id); id = 0; if (running === stop) running = null; label(); }
    btn.addEventListener('click', function () {
      if (id) { stop(); return; }
      if (running) running();
      if (left <= 0) { left = mins * 60; box.classList.remove('is-over'); }
      end = Date.now() + left * 1000; running = stop;
      id = setInterval(function () {
        left = (end - Date.now()) / 1000; show();
        if (left <= 0) { left = 0; stop(); box.classList.add('is-over'); out.textContent = vi ? 'Hết giờ. Gạch một đường ngang bài làm rồi viết tiếp nếu muốn.' : 'Time is up. Rule a line across your work, then carry on if you like.'; }
      }, 250);
      label();
    });
    show(); label();
  });

  /* ---------- diagnostic: which topics first, AB or BC ---------- */
  var map = d.querySelector('.unit-map'), quiz = d.querySelector('[data-quiz]');
  if (map && quiz) {
    var res = el('div', 'unit-res'); res.hidden = true; res.setAttribute('aria-live', 'polite');
    map.before(res);
    d.addEventListener('lm-quiz-marked', function (ev) {
      if (ev.detail !== quiz) return;
      var rows = $$('.qz-item', quiz), right = rows.map(function (r) { var c = r.querySelector('input:checked'); return !!c && c.value === r.dataset.key; });
      var topics = $$('tbody tr', map).map(function (tr) {
        var c = tr.children, q = (c[0].textContent.match(/\d+/g) || []).map(Number), miss = q.filter(function (n) { return !right[n - 1]; }).length;
        return { name: c[1].textContent.trim(), a: c[2].querySelector('a'), miss: miss, base: miss < q.length, bc: tr.querySelector('[data-bc]') || /BC/.test(c[1].textContent) };
      });
      var ab = topics.filter(function (t) { return !t.bc; }), bc = topics.filter(function (t) { return t.bc; });
      var abN = 16, abOk = right.slice(0, abN).filter(Boolean).length, bcOk = right.slice(abN).filter(Boolean).length;
      var advice = abOk >= 13 && bcOk >= 1 ? (vi ? 'Bạn có thể nhắm tới BC. Nền AB đã khá chắc, nên phần lớn thời gian còn lại dành cho Unit 9 và Unit 10.' : 'BC is a realistic target. Your AB base is solid, so most of your remaining time can go to Units 9 and 10.') :
        abOk >= 9 ? (vi ? 'Lựa chọn vừa sức lúc này là AB. Nếu còn từ bốn tháng trở lên và bạn học đều, hãy làm lại bài này sau sáu tuần rồi mới quyết định về BC.' : 'AB is the sensible choice right now. With four months or more and steady work, retake this in six weeks before deciding on BC.') :
          (vi ? 'Trước khi chọn AB hay BC, bạn nên dành vài tuần cho các mảng nền bên dưới. Nền chắc rồi thì cả hai kì thi đều gần hơn.' : 'Before choosing AB or BC, give a few weeks to the base topics below. Once they are secure, both exams come closer.');
      res.replaceChildren(el('p', 'unit-h', (vi ? 'Phần AB: đúng ' + abOk + ' trong ' + abN + ' câu. Phần BC: đúng ' + bcOk + ' trong ' + (rows.length - abN) + ' câu.' : 'AB part: ' + abOk + ' of ' + abN + ' correct. BC part: ' + bcOk + ' of ' + (rows.length - abN) + ' correct.')), el('p', '', advice));
      var weak = ab.concat(abOk >= 13 ? bc : []).filter(function (t) { return t.miss; }).sort(function (x, y) { return y.miss - x.miss; }).slice(0, 3);
      if (weak.length) {
        res.append(el('p', 'unit-h', vi ? 'Nên ôn trước:' : 'Revise these first:'));
        var ol = el('ol');
        weak.forEach(function (t) { var li = el('li'); li.append(t.name + ': '); if (t.a) li.append(t.a.cloneNode(true)); ol.append(li); });
        res.append(ol);
      }
      res.hidden = false;
    });
    var retry = quiz.querySelector('.qz-retry');
    if (retry) retry.addEventListener('click', function () { res.hidden = true; });
  }
})();
