/* Lemonmath · LemonMath Tools · Math Practice.
 *
 * Unlimited practice from the shared generator (assets/tools/exgen.js), no sign-in. Three modes: Learning (hint on hand,
 * a second try, the explanation every time), Practice (one try, the explanation and the usual mistake when wrong) and
 * Challenge (3 minutes, no hints, best score kept). Counts right and wrong answers, accuracy, time and streak; remembers
 * which question types go wrong most and offers to practise them again. Everything is kept on this device only.
 */
(function (root) {
  'use strict';
  var L = root.LMT, d = root.document, E = root.EXG;
  if (!L || !E) return;
  L.tool('math-practice', function (app, ctx) {
    if (!root.LMPracticeBank || !app.dataset.bank) {
      generatedPractice(app, ctx);
      return;
    }
    var bank = ctx.vi ? 'Ngân hàng câu hỏi' : 'Question bank';
    var generated = ctx.vi ? 'Bài tự sinh' : 'Generated practice';
    app.innerHTML =
      '<div class="tl-seg mp-source" role="group" aria-label="' + (ctx.vi ? 'Nguồn câu hỏi' : 'Question source') + '">' +
      '<button type="button" aria-pressed="true">' + bank + '</button>' +
      '<button type="button" aria-pressed="false">' + generated + '</button></div>' +
      '<div class="mp-bank"></div><div class="mp-generated" hidden></div>';
    var buttons = app.querySelectorAll('.mp-source button');
    var bankPanel = app.querySelector('.mp-bank');
    var generatedPanel = app.querySelector('.mp-generated');
    root.LMPracticeBank(bankPanel, ctx, app.dataset.bank);
    buttons.forEach(function (button, index) {
      button.onclick = function () {
        bankPanel.hidden = Boolean(index);
        generatedPanel.hidden = !index;
        buttons.forEach(function (b) { b.setAttribute('aria-pressed', b === button); });
        if (index && !generatedPanel.hasChildNodes()) generatedPractice(generatedPanel, ctx);
      };
    });
  });

  function generatedPractice(app, ctx) {
    var vi = ctx.vi, esc = L.esc, store = ctx.store, lang = vi ? 'vi' : 'en';
    var S = vi ? {
      grade: 'Lớp', all: 'Tất cả', topic: 'Chủ đề', kind: 'Dạng bài', level: 'Mức độ', levels: ['Dễ', 'Vừa', 'Khó'], mode: 'Chế độ',
      modes: { learn: ['📘 Học có hướng dẫn', 'Có gợi ý, được thử lại, luôn xem lời giải.'], practice: ['✏️ Luyện tập', 'Luyện không giới hạn, chấm ngay, sai thì xem lời giải.'], challenge: ['⏱ Thử thách 3 phút', 'Làm được bao nhiêu câu đúng trong 3 phút? Không có gợi ý.'] },
      check: 'Kiểm tra', hint: '💡 Gợi ý', skip: 'Bỏ qua', next: 'Câu tiếp →', show: 'Xem lời giải', start: '▶ Bắt đầu thử thách', again: '↻ Thử thách lại', yours: 'Đáp án của bạn',
      ok: ['Đúng rồi! 🎉', 'Chính xác! 👏', 'Giỏi quá! 🌟', 'Đúng! Tiếp tục nào 💪'], no: 'Chưa đúng.', tryAgain: 'Chưa đúng, bạn thử lại một lần nữa nhé. Đọc gợi ý bên dưới.', answer: 'Đáp án:', steps: 'Lời giải',
      half: { simplify: 'Đúng giá trị rồi! Bạn rút gọn phân số đến tối giản nhé.', form: 'Đúng giá trị! Đề bài muốn bạn viết kết quả dưới dạng một luỹ thừa, ví dụ 2^8.' },
      read: 'Mình chưa đọc được đáp án này.', empty: 'Bạn gõ đáp án vào ô trước đã nhé.',
      typing: { num: 'Gõ số: 12, -3, 2,5 hoặc phân số 3/4.', set: 'Gõ các nghiệm, cách nhau bởi dấu chấm phẩy: 2; -3. Nếu vô nghiệm, gõ: vô nghiệm.', pow: 'Gõ luỹ thừa bằng dấu ^, ví dụ 2^8.', pct: 'Gõ số phần trăm, ví dụ 25 hoặc 25%.' },
      right: 'Đúng', wrong: 'Sai', acc: 'Tỉ lệ đúng', time: 'Thời gian', streak: 'Chuỗi đúng', reset: 'Đặt lại số liệu', left: 'Còn lại',
      over: function (n, best) { return 'Hết giờ! Bạn làm đúng ' + n + ' câu.' + (best ? ' Kỉ lục của bạn ở dạng này: ' + best + ' câu.' : ''); }, newBest: '🏆 Kỉ lục mới!', missed: 'Các câu chưa đúng',
      weak: 'Dạng bạn hay sai', weakNone: 'Chưa có dạng nào sai nhiều. Cứ luyện tiếp nhé!', weakGo: 'Luyện dạng này', weakLine: function (r, w) { return 'đúng ' + r + ', sai ' + w; },
      common: { add: 'Lỗi hay gặp: quên nhớ sang hàng bên trái khi tổng một hàng từ 10 trở lên.', sub: 'Lỗi hay gặp: lấy số lớn trừ số bé ở mỗi hàng mà quên mượn.', mul: 'Lỗi hay gặp: viết sai hàng khi nhân, hoặc quên cộng phần nhớ.', div: 'Lỗi hay gặp: bỏ sót chữ số 0 ở thương.', dec: 'Lỗi hay gặp: đặt sai vị trí dấu phẩy.', frac: 'Lỗi hay gặp: cộng tử với tử, mẫu với mẫu mà không quy đồng; hoặc chưa rút gọn đến tối giản.', int: 'Lỗi hay gặp: quên đổi dấu khi trừ một số âm.', pow: 'Lỗi hay gặp: nhân số mũ với nhau thay vì cộng (hoặc trừ), hoặc nhân cơ số với số mũ.', pct: 'Lỗi hay gặp: chia cho 100 khi cần nhân, hoặc ngược lại.', lin: 'Lỗi hay gặp: chuyển một hạng tử sang vế kia mà không đổi dấu.', quad: 'Lỗi hay gặp: tính sai $\\Delta$ khi $b$ âm (nhớ $(-b)^2 = b^2$) hoặc quên chia cho $2a$.', seq: 'Lỗi hay gặp: nhân với $n$ thay cho $n - 1$ trong $u_n = u_1 + (n - 1)d$ hay $u_n = u_1 \\cdot q^{n - 1}$.', log: 'Lỗi hay gặp: viết $\\log_a M + \\log_a N = \\log_a (M + N)$; đúng phải là $\\log_a (MN)$.', expeq: 'Lỗi hay gặp: quên đặt điều kiện cho biểu thức dưới dấu logarit, hoặc chưa đưa hai vế về cùng cơ số đã cho hai số mũ bằng nhau.', deriv: 'Lỗi hay gặp: quên hạ số mũ xuống làm hệ số, hoặc đạo hàm của hằng số không bằng $0$.', ext: 'Lỗi hay gặp: chỉ so sánh giá trị tại điểm cực trị mà quên hai đầu mút của đoạn, hoặc lấy cả nghiệm nằm ngoài đoạn.', integ: 'Lỗi hay gặp: tính $F(a) - F(b)$ thay cho $F(b) - F(a)$, hoặc quên chia cho $n + 1$ khi lấy nguyên hàm của $x^n$.' }
    } : {
      grade: 'Grade', all: 'All', topic: 'Topic', kind: 'Question type', level: 'Level', levels: ['Easy', 'Medium', 'Hard'], mode: 'Mode',
      modes: { learn: ['📘 Learning', 'Hints on hand, a second try, and the explanation every time.'], practice: ['✏️ Practice', 'Unlimited questions, marked at once, explanation when wrong.'], challenge: ['⏱ 3-minute challenge', 'How many can you get right in 3 minutes? No hints.'] },
      check: 'Check', hint: '💡 Hint', skip: 'Skip', next: 'Next →', show: 'Show the working', start: '▶ Start the challenge', again: '↻ Try again', yours: 'Your answer',
      ok: ['Correct! 🎉', 'Spot on! 👏', 'Brilliant! 🌟', 'Right! Keep going 💪'], no: 'Not quite.', tryAgain: 'Not quite. Have another go, with the hint below.', answer: 'Answer:', steps: 'Working',
      half: { simplify: 'Right value! Now simplify the fraction fully.', form: 'Right value! The question wants a single power, for example 2^8.' },
      read: 'That answer could not be read.', empty: 'Type your answer in the box first.',
      typing: { num: 'Type a number: 12, -3, 2.5 or a fraction like 3/4.', set: 'Type the solutions separated by semicolons: 2; -3. If there are none, type: no solution.', pow: 'Type a power with ^, for example 2^8.', pct: 'Type the percentage, for example 25 or 25%.' },
      right: 'Right', wrong: 'Wrong', acc: 'Accuracy', time: 'Time', streak: 'Streak', reset: 'Reset the numbers', left: 'Time left',
      over: function (n, best) { return 'Time is up! You got ' + n + ' right.' + (best ? ' Your record for this type: ' + best + '.' : ''); }, newBest: '🏆 New record!', missed: 'Questions to look at again',
      weak: 'Types you often get wrong', weakNone: 'No type stands out yet. Keep practising!', weakGo: 'Practise this', weakLine: function (r, w) { return r + ' right, ' + w + ' wrong'; },
      common: { add: 'A common slip: forgetting to carry when a column adds up to 10 or more.', sub: 'A common slip: taking the smaller digit from the larger in a column instead of exchanging.', mul: 'A common slip: putting a partial product in the wrong column, or forgetting what was carried.', div: 'A common slip: leaving out a 0 in the answer.', dec: 'A common slip: putting the decimal point in the wrong place.', frac: 'A common slip: adding tops and bottoms without a common denominator, or not simplifying fully.', int: 'A common slip: forgetting that subtracting a negative means adding.', pow: 'A common slip: multiplying the exponents instead of adding (or subtracting) them, or multiplying the base by the exponent.', pct: 'A common slip: dividing by 100 when you should multiply, or the other way round.', lin: 'A common slip: moving a term across without changing its sign.', quad: 'A common slip: getting $\\Delta$ wrong when $b$ is negative (remember $(-b)^2 = b^2$), or forgetting to divide by $2a$.', seq: 'A common slip: using $n$ instead of $n - 1$ in $u_n = u_1 + (n - 1)d$ or $u_n = u_1 \\cdot q^{n - 1}$.', log: 'A common slip: writing $\\log_a M + \\log_a N = \\log_a (M + N)$; it is $\\log_a (MN)$.', expeq: 'A common slip: forgetting the condition on what is inside a logarithm, or equating exponents before both sides have the same base.', deriv: 'A common slip: not bringing the power down as a coefficient, or forgetting that the derivative of a constant is $0$.', ext: 'A common slip: comparing only the turning points and forgetting both ends of the interval, or using a turning point outside it.', integ: 'A common slip: working out $F(a) - F(b)$ instead of $F(b) - F(a)$, or not dividing by $n + 1$ when integrating $x^n$.' }
    };
    var o = Object.assign({ grade: 0, topic: 'add', kind: 'mix', level: 1, mode: 'practice' }, store.get('opts', {}) || {});
    var stats = store.get('stats', {}) || {}, best = store.get('best', {}) || {};
    var ses = { r: 0, w: 0, streak: 0, t0: Date.now() }, cur = null, tries = 0, phase = 'ask', chal = null, missed = [];
    function opt(v, t, on) { return '<option value="' + esc(v) + '"' + (on ? ' selected' : '') + '>' + esc(t) + '</option>'; }
    app.innerHTML =
      '<div class="tl-panel mp-set"><div class="mp-grid">' +
      '<label class="mp-f">' + esc(S.grade) + '<select id="mp-grade">' + opt(0, S.all, !o.grade) + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (g) { return opt(g, (vi ? 'Lớp ' : 'Grade ') + g, o.grade === g); }).join('') + '</select></label>' +
      '<label class="mp-f">' + esc(S.topic) + '<select id="mp-topic"></select></label><label class="mp-f">' + esc(S.kind) + '<select id="mp-kind"></select></label>' +
      '<div class="mp-f"><span>' + esc(S.level) + '</span><div class="tl-seg" role="group" aria-label="' + esc(S.level) + '" id="mp-level">' + S.levels.map(function (t, i) { return '<button type="button" data-l="' + (i + 1) + '">' + esc(t) + '</button>'; }).join('') + '</div></div></div>' +
      '<div class="mp-modes" role="group" aria-label="' + esc(S.mode) + '">' + ['learn', 'practice', 'challenge'].map(function (m) { return '<button type="button" class="mp-mode" data-m="' + m + '"><b>' + esc(S.modes[m][0]) + '</b><small>' + esc(S.modes[m][1]) + '</small></button>'; }).join('') + '</div></div>' +
      '<div class="mp-stats" aria-live="off"><span><b id="mp-r">0</b> ' + esc(S.right) + '</span><span><b id="mp-w">0</b> ' + esc(S.wrong) + '</span><span><b id="mp-acc">–</b> ' + esc(S.acc) + '</span><span><b id="mp-t">0:00</b> <span id="mp-tl">' + esc(S.time) + '</span></span><span><b id="mp-s">0</b> ' + esc(S.streak) + '</span><button type="button" class="mp-reset" id="mp-reset">' + esc(S.reset) + '</button></div>' +
      '<div class="tl-panel mp-card" id="mp-card">' +
      '<div class="mp-q" id="mp-q" aria-live="polite"></div>' +
      '<form class="mp-form" id="mp-form" novalidate><label class="mp-sr" for="mp-in">' + esc(S.yours) + '</label><input type="text" id="mp-in" autocomplete="off" spellcheck="false" inputmode="text" aria-describedby="mp-type">' +
      '<button type="submit" class="btn" id="mp-check">' + esc(S.check) + '</button><button type="button" class="btn btn-outline" id="mp-next" hidden>' + esc(S.next) + '</button></form>' +
      '<p class="tl-help" id="mp-type"></p>' +
      '<div class="mp-tools"><button type="button" class="btn btn-outline btn-sm" id="mp-hint">' + esc(S.hint) + '</button><button type="button" class="btn btn-outline btn-sm" id="mp-skip">' + esc(S.skip) + '</button><button type="button" class="btn btn-sm" id="mp-start" hidden>' + esc(S.start) + '</button></div>' +
      '<p class="mp-hintbox" id="mp-hintbox" hidden></p>' +
      '<div class="mp-fb" id="mp-fb" role="status"></div></div>' +
      '<div class="tl-panel mp-end" id="mp-end" hidden></div>' +
      '<div class="tl-panel"><h2>' + esc(S.weak) + '</h2><div id="mp-weak"></div></div>';
    var $ = function (id) { return d.getElementById(id); };
    function tex(s, disp) { return root.katex ? root.katex.renderToString(s, { displayMode: !!disp, throwOnError: false, strict: 'ignore' }) : esc(s); }
    function para(p) { return String(p).split('$').map(function (x, i) { return i % 2 ? tex(x) : esc(x); }).join(''); }
    function qhtml(q) { return q.charAt(0) === '$' && q.lastIndexOf('$') === q.length - 1 && q.split('$').length === 3 ? tex(q.slice(1, -1), true) : '<p>' + para(q) + '</p>'; }
    function steps(p) { return '<ol class="mp-steps">' + p.steps.map(function (s) { return '<li><p>' + para(s.p) + '</p>' + (s.m || []).map(function (m) { return '<div class="mp-m">' + tex(m, true) + '</div>'; }).join('') + '</li>'; }).join('') + '</ol>'; }
    function topics() { return E.TOPICS.filter(function (t) { return !o.grade || (o.grade >= t.grades[0] && o.grade <= t.grades[1]); }); }
    function fill() {
      var list = topics(); if (!list.some(function (t) { return t.id === o.topic; })) o.topic = list[0].id;
      $('mp-topic').innerHTML = list.map(function (t) { return opt(t.id, E.NAMES[lang][t.id], t.id === o.topic); }).join('');
      var tp = E.topic(o.topic), kinds = tp.kinds.length > 1 ? ['mix'].concat(tp.kinds) : tp.kinds;
      if (kinds.indexOf(o.kind) < 0) o.kind = kinds[0];
      $('mp-kind').innerHTML = kinds.map(function (k) { return opt(k, E.kindName(o.topic, k, lang), k === o.kind); }).join('');
      app.querySelectorAll('#mp-level button').forEach(function (b) { b.setAttribute('aria-pressed', Number(b.getAttribute('data-l')) === o.level); });
      app.querySelectorAll('.mp-mode').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-m') === o.mode); });
      store.set('opts', o);
    }
    function key(p) { return p.topic + '|' + p.kind; }
    function record(p, ok) {
      var k = key(p), s = stats[k] || { r: 0, w: 0 };
      if (ok) s.r++; else s.w++;
      stats[k] = s; store.set('stats', stats);
      if (ok) { ses.r++; ses.streak++; } else { ses.w++; ses.streak = 0; }
      if (!ok && o.mode === 'challenge') missed.push(p);
      bar(); weak();
    }
    function bar() {
      $('mp-r').textContent = ses.r; $('mp-w').textContent = ses.w; $('mp-s').textContent = ses.streak;
      $('mp-acc').textContent = ses.r + ses.w ? Math.round(100 * ses.r / (ses.r + ses.w)) + '%' : '–';
    }
    function weak() {
      var list = Object.keys(stats).map(function (k) { var s = stats[k]; return { k: k, r: s.r, w: s.w, rate: s.w / (s.r + s.w) }; })
        .filter(function (x) { return x.w >= 2 && x.rate >= 0.25 && E.topic(x.k.split('|')[0]); }).sort(function (a, b) { return b.rate - a.rate || b.w - a.w; }).slice(0, 3);
      $('mp-weak').innerHTML = list.length ? '<ul class="mp-weak">' + list.map(function (x) {
        var tp = x.k.split('|')[0], k = x.k.split('|')[1];
        return '<li><span><b>' + esc(E.NAMES[lang][tp]) + '</b>' + (E.topic(tp).kinds.length > 1 ? ' · ' + esc(E.kindName(tp, k, lang)) : '') + ' <small>(' + esc(S.weakLine(x.r, x.w)) + ')</small></span><button type="button" class="btn btn-outline btn-sm" data-weak="' + esc(x.k) + '">' + esc(S.weakGo) + '</button></li>';
      }).join('') + '</ul>' : '<p class="tl-help">' + esc(S.weakNone) + '</p>';
    }
    function ask() {
      cur = E.make(E.rng(1 + L.randInt(2147483646)), { topic: o.topic, kind: o.kind, level: o.level, nice: true, lang: lang });
      tries = 0; phase = 'ask';
      $('mp-q').innerHTML = qhtml(cur.q);
      $('mp-in').value = ''; $('mp-in').disabled = false; $('mp-in').classList.remove('mp-okin', 'mp-noin');
      $('mp-type').textContent = cur.a.t === 'none' || cur.a.t === 'set' ? S.typing.set : cur.a.t === 'pow' ? S.typing.pow : cur.a.pct ? S.typing.pct : S.typing.num;
      $('mp-fb').innerHTML = ''; $('mp-hintbox').hidden = true;
      $('mp-check').hidden = false; $('mp-next').hidden = true;
      $('mp-hint').hidden = o.mode === 'challenge'; $('mp-skip').hidden = o.mode !== 'practice';
      if (root.matchMedia('(pointer: fine)').matches) $('mp-in').focus();
    }
    function feedback(kind, msg, showSteps) {
      var ansLine = '<p class="mp-ans"><b>' + esc(S.answer) + '</b> ' + tex(cur.ans) + '</p>';
      $('mp-fb').className = 'mp-fb mp-' + kind;
      $('mp-fb').innerHTML = '<p class="mp-msg">' + para(msg) + '</p>' + (kind !== 'ok' && kind !== 'retry' ? ansLine : '') + (kind === 'no' && S.common[cur.topic] ? '<p class="mp-common">' + para(S.common[cur.topic]) + '</p>' : '') +
        (showSteps ? '<details class="mp-det"' + (o.mode === 'learn' || kind === 'no' ? ' open' : '') + '><summary>' + esc(S.steps) + '</summary>' + steps(cur) + '</details>' : '');
    }
    function done() { phase = 'done'; $('mp-in').disabled = true; $('mp-check').hidden = true; $('mp-next').hidden = false; $('mp-skip').hidden = true; $('mp-next').focus(); }
    function submit() {
      if (phase !== 'ask' || !cur) return;
      if (o.mode === 'challenge' && !chal) return;
      var res = E.check(cur, $('mp-in').value, lang);
      if (res.why === 'empty') { feedback('warn', S.empty, false); return; }
      if (res.why === 'read') { feedback('warn', S.read + ' ' + $('mp-type').textContent, false); return; }
      if (res.ok === 'half') { feedback('warn', S.half[res.why], false); return; }
      if (o.mode === 'challenge') {
        record(cur, res.ok === true);
        $('mp-in').classList.add(res.ok === true ? 'mp-okin' : 'mp-noin');
        setTimeout(function () { if (chal) ask(); }, 350);
        return;
      }
      if (res.ok === true) { record(cur, true); feedback('ok', S.ok[L.randInt(S.ok.length)], o.mode === 'learn'); done(); return; }
      tries++;
      if (o.mode === 'learn' && tries < 2) { feedback('retry', S.tryAgain, false); $('mp-hintbox').innerHTML = para(cur.hint); $('mp-hintbox').hidden = false; $('mp-in').select(); return; }
      record(cur, false); feedback('no', S.no, true); done();
    }
    // challenge: 3 minutes
    function tick() {
      if (chal) {
        var left = Math.max(0, chal.end - Date.now()), s = Math.ceil(left / 1000);
        $('mp-t').textContent = Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2);
        if (!left) endChallenge();
      } else { var e = Math.floor((Date.now() - ses.t0) / 1000); $('mp-t').textContent = Math.floor(e / 60) + ':' + ('0' + e % 60).slice(-2); }
    }
    function startChallenge() {
      ses = { r: 0, w: 0, streak: 0, t0: Date.now() }; missed = []; bar();
      chal = { end: Date.now() + 180000 }; $('mp-tl').textContent = S.left; $('mp-start').hidden = true; $('mp-end').hidden = true; $('mp-card').classList.remove('mp-idle');
      ask(); tick();
    }
    function endChallenge() {
      chal = null; $('mp-tl').textContent = S.time;
      var k = o.topic + '|' + o.kind + '|' + o.level, prev = best[k] || 0, rec = ses.r > prev;
      if (rec) { best[k] = ses.r; store.set('best', best); }
      phase = 'done'; $('mp-in').disabled = true; $('mp-check').hidden = true;
      $('mp-start').textContent = S.again; $('mp-start').hidden = false;
      $('mp-end').hidden = false;
      $('mp-end').innerHTML = '<h2>' + esc(S.over(ses.r, rec ? 0 : prev)) + '</h2>' + (rec && ses.r ? '<p class="mp-rec">' + esc(S.newBest) + '</p>' : '') +
        (missed.length ? '<h3>' + esc(S.missed) + '</h3><ol class="mp-missed">' + missed.map(function (p) { return '<li>' + qhtml(p.q) + '<p><b>' + esc(S.answer) + '</b> ' + tex(p.ans) + '</p><details><summary>' + esc(S.show) + '</summary>' + steps(p) + '</details></li>'; }).join('') + '</ol>' : '');
      L.chime && L.chime('end');
    }
    function setMode(m) {
      o.mode = m; fill(); chal = null; $('mp-tl').textContent = S.time; $('mp-end').hidden = true;
      if (m === 'challenge') { $('mp-start').textContent = S.start; $('mp-start').hidden = false; $('mp-card').classList.add('mp-idle'); cur = null; $('mp-q').innerHTML = '<p class="tl-help">' + esc(S.modes.challenge[1]) + '</p>'; $('mp-in').disabled = true; $('mp-check').hidden = false; $('mp-next').hidden = true; $('mp-hint').hidden = true; $('mp-skip').hidden = true; $('mp-fb').innerHTML = ''; $('mp-type').textContent = ''; }
      else { $('mp-start').hidden = true; $('mp-card').classList.remove('mp-idle'); ask(); }
    }
    $('mp-form').onsubmit = function (e) { e.preventDefault(); if (phase === 'done' && o.mode !== 'challenge') ask(); else submit(); };
    $('mp-next').onclick = ask;
    $('mp-skip').onclick = function () { if (phase === 'ask') { feedback('skip', S.answer, true); $('mp-fb').querySelector('.mp-msg').innerHTML = ''; done(); } };
    $('mp-hint').onclick = function () { if (cur) { $('mp-hintbox').innerHTML = para(cur.hint); $('mp-hintbox').hidden = false; } };
    $('mp-start').onclick = startChallenge;
    $('mp-reset').onclick = function () { stats = {}; best = {}; store.set('stats', stats); store.set('best', best); ses = { r: 0, w: 0, streak: 0, t0: Date.now() }; bar(); weak(); };
    d.addEventListener('keydown', function (e) { if (e.key === 'Enter' && phase === 'done' && o.mode !== 'challenge' && d.activeElement === $('mp-next')) { e.preventDefault(); ask(); } });
    app.querySelector('.mp-set').addEventListener('change', function (e) {
      if (e.target.id === 'mp-grade') o.grade = Number(e.target.value) || 0;
      if (e.target.id === 'mp-topic') { o.topic = e.target.value; o.kind = 'mix'; }
      if (e.target.id === 'mp-kind') o.kind = e.target.value;
      fill(); setMode(o.mode);
    });
    $('mp-level').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; o.level = Number(b.getAttribute('data-l')); fill(); setMode(o.mode); };
    app.querySelector('.mp-modes').onclick = function (e) { var b = e.target.closest('.mp-mode'); if (b) setMode(b.getAttribute('data-m')); };
    $('mp-weak').onclick = function (e) { var b = e.target.closest('[data-weak]'); if (!b) return; var p = b.getAttribute('data-weak').split('|'); o.grade = 0; $('mp-grade').value = '0'; o.topic = p[0]; o.kind = p[1]; fill(); if (o.mode === 'challenge') o.mode = 'learn'; setMode(o.mode); $('mp-card').scrollIntoView({ block: 'center', behavior: L.reduced() ? 'auto' : 'smooth' }); };
    setInterval(tick, 500);
    fill(); weak(); setMode(o.mode);
  }
})(window);
