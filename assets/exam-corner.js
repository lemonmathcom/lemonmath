/* Lemonmath · Góc ôn thi (tools/exam-corner.js, 22/12/2026).
 * Works out, in the browser and from what this device already keeps, how many days are left, which stage of revision
 * that is, and three things worth doing today:
 *   lm-exam-date:<exam>   the exam date the learner typed (YYYY-MM-DD), else the page's suggested date
 *   lm-tinh               the province picked on the grade 10 corner
 *   window.lmJournal      lessons ticked as done (site.js) and the mistakes notebook (lm-mistakes, mistakes.js)
 * Nothing is sent anywhere. Days follow Vietnam time (UTC+7), like the rest of the site. */
(function () {
  'use strict';
  var d = document, el = d.getElementById('ec-data');
  if (!el) return;
  var D;
  try { D = JSON.parse(el.textContent); } catch (e) { return; }
  var J = window.lmJournal;
  var DAY = 864e5, VN = 7 * 36e5;
  function get(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function set(k, v) { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (e) {} }
  function today() { return Math.floor((Date.now() + VN) / DAY); }
  function dayOf(iso) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ''); return m ? Math.floor(Date.UTC(+m[1], m[2] - 1, +m[3]) / DAY) : null; }
  function vnDate(iso) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso); return m ? (+m[3]) + '/' + (+m[2]) + '/' + m[1] : iso; }
  function $(s, r) { return (r || d).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  var you = D.you || 'bạn';

  /* ---------- province (grade 10 corner) ---------- */
  var tinh = get('lm-tinh');
  var GUESS = { 'ha-noi': ['2027-05-31', 'ước tính theo ngày Hà Nội thi Toán năm 2026 (31/5), chờ Sở công bố lịch năm 2027'],
                'tp-hcm': ['2027-06-01', 'ước tính theo ngày TP.HCM thi năm 2026 (1–2/6), chờ Sở công bố lịch năm 2027'] };
  var pick = $('[data-ec-tinh]');
  function showTinh() {
    $$('[data-tinh]').forEach(function (c) { c.hidden = c.getAttribute('data-tinh') !== tinh; });
  }
  if (pick) {
    $('[data-ec-pick]').hidden = false;
    if (tinh && $('[data-tinh="' + tinh + '"]')) pick.value = tinh; else tinh = '';
    showTinh();
    pick.addEventListener('change', function () { tinh = pick.value; set('lm-tinh', tinh); showTinh(); paint(); });
  }

  /* ---------- the date ---------- */
  var KEY = 'lm-exam-date:' + D.exam;
  function suggested() {
    if (D.date) return [D.date, 'dự kiến theo Bộ GD&ĐT'];
    if (D.exam === 'vao-10' && GUESS[tinh]) return GUESS[tinh];
    return null;
  }
  function current() {
    var own = get(KEY);
    if (dayOf(own) !== null) return [own, 'ngày ' + you + ' đã nhập'];
    return suggested();
  }

  function stage(left) {
    if (left > 120) return 'Giai đoạn xây nền: mỗi tuần học chắc hai chuyên đề, chưa cần làm đề.';
    if (left > 60) return 'Giai đoạn vá lỗ hổng: học nốt chuyên đề còn yếu, cứ hai tuần làm một đề.';
    if (left > 21) return 'Giai đoạn luyện đề: mỗi tuần một đề bấm giờ, sửa hết các câu sai.';
    if (left > 7) return 'Giai đoạn tổng duyệt: một hai đề cuối, ôn công thức và giữ giấc ngủ.';
    return 'Tuần cuối: không học dạng mới, giữ sức và đọc trang Tuần cuối và ngày thi.';
  }

  /* ---------- three things for today ---------- */
  function doneSet() {
    var s = {};
    try { var doc = J && J.doc(); Object.keys((doc && doc.done) || {}).forEach(function (id) { if (doc.done[id] > 0) s[id] = 1; }); } catch (e) {}
    return s;
  }
  function openMistakes() {
    var rows = [];
    try { rows = (J && J.read('lm-mistakes', [])) || []; } catch (e) {}
    var mine = {}; (D.grade || []).forEach(function (id) { mine[id] = 1; });
    return rows.filter(function (x) { return x && mine[x.l] && !x.fixed; }).length;
  }
  function mockFor() {
    if (!D.mock) return null;
    if (D.exam === 'vao-10') return D.mock[tinh] ? [D.mock[tinh], tinh === 'hai-phong' ? 'Làm một đề thi thử vào 10 Hải Phòng, bấm giờ' : 'Làm một đề tự luận theo mẫu ' + (tinh === 'ha-noi' ? 'Hà Nội' : 'TP.HCM') + ' rồi tự chấm theo barem'] : null;
    return D.mock.all ? [D.mock.all, 'Làm một đề thi thử, bấm giờ 90 phút'] : null;
  }
  function learn(t) {
    if (/^Chuyên đề:/i.test(t)) return 'Học c' + t.slice(1);
    if (/^Ôn tập/i.test(t)) return t;
    return 'Học bài: ' + t;
  }
  function li(href, text, note) {
    var item = d.createElement('li'), a = d.createElement('a');
    a.href = href; a.textContent = text; item.appendChild(a);
    if (note) { var s = d.createElement('small'); s.textContent = ' ' + note; item.appendChild(s); }
    return item;
  }
  function todayList(left) {
    var ol = $('[data-ec-today]');
    if (!ol) return;
    var done = doneSet(), steps = [];
    var wrong = openMistakes();
    if (left !== null && left <= 100 && !dailyDone()) steps.push(li(D.daily, 'Làm 5 câu mỗi ngày', 'Khoảng 10 phút, mỗi câu một chương.'));
    if (wrong) steps.push(li(D.mistakes, 'Làm lại ' + wrong + ' câu đã sai trong Sổ lỗi sai', 'Sửa lỗi cũ là cách thêm điểm chắc nhất.'));
    var topics = D.lessons.filter(function (l) { return !l.p; }), papers = D.lessons.filter(function (l) { return l.p; });
    var nextTopic = topics.filter(function (l) { return !done[l.id]; })[0];
    var nextPaper = papers.filter(function (l) { return !done[l.id]; })[0];
    var late = left !== null && left <= 60;
    var mock = mockFor();
    if (left !== null && left <= 7) steps.push(li(D.last, 'Đọc trang Tuần cuối và ngày thi', 'In ra, dán ở góc học tập.'));
    if (nextTopic && !(late && steps.length >= 2) && !(left !== null && left <= 21 && mock)) steps.push(li(nextTopic.u, learn(nextTopic.t), nextTopic.m ? 'Khoảng ' + nextTopic.m + ' phút.' : ''));
    if (late || !nextTopic) {
      if (mock) steps.push(li(mock[0], mock[1]));
      else if (nextPaper) steps.push(li(nextPaper.u, 'Làm ' + nextPaper.t.charAt(0).toLowerCase() + nextPaper.t.slice(1), 'Bấm giờ như thi thật.'));
    }
    if (nextPaper && steps.length < 3 && !late && !nextTopic) steps.push(li(nextPaper.u, 'Làm ' + nextPaper.t.charAt(0).toLowerCase() + nextPaper.t.slice(1)));
    if (steps.length < 3) steps.push(li(D.practice, 'Luyện 10 câu Toán lớp ' + D.g, 'Khoảng 15 phút.'));
    if (steps.length < 3 && !wrong) steps.push(li(D.mistakes, 'Xem lại Sổ lỗi sai', 'Chưa có câu sai nào thì càng tốt.'));
    ol.replaceChildren.apply(ol, steps.slice(0, 3));
  }

  /* ---------- 5 câu mỗi ngày: days handed in (lm-5cau-gN, written by Luyện toán) ---------- */
  function dailyDays() {
    var list = [];
    try { list = JSON.parse(get('lm-5cau-g' + D.g) || '[]'); } catch (e) {}
    return Array.isArray(list) ? list.filter(function (x) { return typeof x === 'number'; }) : [];
  }
  function dailyDone() { return dailyDays().indexOf(today()) >= 0; }
  var WD = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  function paintDaily(left, examDay) {
    var state = $('[data-ec-daily-state]'), week = $('[data-ec-week]'), sprint = $('[data-ec-sprint]');
    if (!state) return;
    var days = dailyDays(), t = today(), has = {};
    days.forEach(function (x) { has[x] = 1; });
    state.textContent = has[t] ? 'Hôm nay ' + you + ' đã làm xong ✓' : '';
    if (days.length) {
      var items = [];
      for (var k = t - 6; k <= t; k++) {
        var item = d.createElement('li'), wd = WD[(k + 4) % 7];
        item.className = has[k] ? 'is-done' : '';
        item.textContent = wd;
        item.setAttribute('aria-label', wd + (has[k] ? ': đã làm' : ': chưa làm'));
        items.push(item);
      }
      week.replaceChildren.apply(week, items);
      week.hidden = false;
    }
    if (left !== null && left > 0 && left <= 100) {
      var start = examDay - 100, n = days.filter(function (x) { return x >= start && x <= t; }).length;
      sprint.textContent = 'Ngày thứ ' + (101 - left) + ' của 100 ngày nước rút' + (n ? '. ' + you.charAt(0).toUpperCase() + you.slice(1) + ' đã làm ' + n + ' ngày.' : '.');
      sprint.hidden = false;
    } else sprint.hidden = true;
  }

  function paint() {
    var c = current(), when = $('[data-ec-when]'), days = $('[data-ec-days]'), phase = $('[data-ec-phase]');
    var left = null;
    if (c) {
      left = dayOf(c[0]) - today();
      days.hidden = false;
      days.textContent = left > 0 ? 'Còn ' + left + ' ngày' : left === 0 ? 'Hôm nay là ngày thi. Chúc ' + you + ' bình tĩnh và tự tin!' : 'Ngày thi đã qua';
      when.textContent = left >= 0 ? 'Ngày thi: ' + vnDate(c[0]) + ' (' + c[1] + ').' : 'Nhập ngày thi mới nếu ' + you + ' còn một kì thi phía trước.';
      phase.hidden = !(left > 0);
      phase.textContent = left > 0 ? stage(left) : '';
    } else {
      days.hidden = true; phase.hidden = true;
      if (D.exam === 'vao-10' && tinh && !GUESS[tinh]) when.textContent = 'Lịch thi năm 2027 của Sở chưa công bố. Khi có lịch, ' + you + ' nhập ngày thi để Lemon đếm ngược cùng ' + you + '.';
    }
    var reset = $('[data-ec-reset]');
    if (reset) reset.hidden = !(get(KEY) && suggested());
    todayList(left !== null && left >= 0 ? left : null);
    paintDaily(left !== null && left >= 0 ? left : null, c ? dayOf(c[0]) : null);
  }

  var box = $('[data-ec-set]'), input = $('[data-ec-date]');
  if (box && input) {
    box.hidden = false;
    var c0 = current(); if (c0) input.value = c0[0];
    $('[data-ec-save]').addEventListener('click', function () {
      if (dayOf(input.value) === null) { input.focus(); return; }
      set(KEY, input.value); box.open = false; paint();
    });
    $('[data-ec-reset]').addEventListener('click', function () {
      set(KEY, ''); var s = suggested(); input.value = s ? s[0] : ''; paint();
    });
  }

  /* ---------- graduation exam: score calculator (hundredths of a point) ---------- */
  var calc = $('[data-ec-calc]');
  if (calc) {
    calc.hidden = false;
    var P2 = [0, 10, 25, 50, 100];
    var p1 = $('[data-ec-p1]'), p3 = $('[data-ec-p3]'), goal = $('[data-ec-goal]'), p2 = $$('[data-ec-p2]');
    var total = $('[data-ec-total]'), gain = $('[data-ec-gain]');
    var num = function (x) { return (x / 100).toLocaleString('vi-VN', { maximumFractionDigits: 2 }); };
    var clamp = function (v, hi) { v = Math.round(+v); return isFinite(v) ? Math.max(0, Math.min(hi, v)) : 0; };
    var saved = {};
    try { saved = JSON.parse(get('lm-tn-diem') || '{}') || {}; } catch (e) {}
    if (saved.p1 != null) p1.value = saved.p1;
    if (saved.p3 != null) p3.value = saved.p3;
    if (saved.g) goal.value = saved.g;
    (saved.p2 || []).forEach(function (v, i) { if (p2[i]) p2[i].value = String(v); });
    var update = function () {
      var a = clamp(p1.value, 12), c = clamp(p3.value, 6), b = p2.map(function (s) { return clamp(s.value, 4); });
      var sum = a * 25 + b.reduce(function (s, k) { return s + P2[k]; }, 0) + c * 50;
      var target = Math.round(Math.max(0, Math.min(10, +String(goal.value).replace(',', '.'))) * 100) || 0;
      set('lm-tn-diem', JSON.stringify({ p1: a, p2: b, p3: c, g: goal.value }));
      total.textContent = 'Tổng: ' + num(sum) + ' điểm. ' + (target ? (sum >= target ? 'Đã đạt mục tiêu ' + num(target) + ' điểm.' : 'Còn thiếu ' + num(target - sum) + ' điểm để đạt ' + num(target) + '.') : '');
      var opts = [];
      b.forEach(function (k, i) { if (k < 4) opts.push([P2[k + 1] - P2[k], 'Phần II, câu ' + (i + 1) + ': đúng thêm 1 ý (' + k + ' lên ' + (k + 1) + ' ý)', i]); });
      if (c < 6) opts.push([50, 'Phần III: đúng thêm 1 câu', 9]);
      if (a < 12) opts.push([25, 'Phần I: đúng thêm 1 câu', 10]);
      opts.sort(function (x, y) { return y[0] - x[0] || x[2] - y[2]; });
      var seen = {}, top = [];
      opts.forEach(function (o) { var k = o[1].slice(0, 9) + o[0]; if (!seen[k] && top.length < 3) { seen[k] = 1; top.push(o); } });
      gain.replaceChildren.apply(gain, top.map(function (o) { var x = d.createElement('li'); x.textContent = o[1] + ': +' + num(o[0]) + ' điểm'; return x; }));
      if (!top.length) { var x = d.createElement('li'); x.textContent = 'Điểm tuyệt đối. Tuyệt vời!'; gain.appendChild(x); }
    };
    $$('input,select', calc).forEach(function (x) { x.addEventListener('input', update); x.addEventListener('change', update); });
    update();
  }

  paint();
  window.addEventListener('storage', function (e) { if (!e.key || /^lm-(done|mistakes|exam-date|tinh|5cau)/.test(e.key)) paint(); });
})();
