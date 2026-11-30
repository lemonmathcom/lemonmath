/* Lemonmath · "Check yourself" boxes (:::answer in a lesson, drawn by tools/render.js).
 *
 * The reader types an expression; assets/tools/expr.js compares it with the key by value (x + 1 = (2x + 2)/2,
 * 1/2 = 0,5), so any correct way of writing counts. With "::simplest" in the box, a correct but unsimplified answer
 * is told apart from a finished one. A maths keyboard (MathLive, served from this site) can replace the text box: it
 * is loaded when the reader asks for it, or by itself on touch screens when the box comes into view.
 * Nothing is sent anywhere.
 */
(function () {
  'use strict';
  var d = document, vi = (d.documentElement.lang || '').indexOf('vi') === 0;
  var T = vi ? {
    ok: '✓ Chính xác! Bạn có thể mở lời giải để so cách làm.', no: '✗ Chưa đúng. Hãy kiểm tra lại từng bước, hoặc mở lời giải.',
    syntax: '⚠ Chưa đọc được đáp án. Ví dụ cách gõ: (x - 3)/3, x^2, sqrt(x), -1/(x + 2).', empty: 'Bạn chưa gõ đáp án.',
    half: '◐ Đúng giá trị rồi, nhưng biểu thức còn rút gọn tiếp được.', kbFail: 'Chưa tải được bàn phím toán (cần có mạng). Bạn vẫn gõ đáp án vào ô chữ được.'
  } : {
    ok: '✓ Correct! You can open the solution to compare methods.', no: '✗ Not yet. Check each step again, or open the solution.',
    syntax: '⚠ The answer cannot be read. Examples: (x - 3)/3, x^2, sqrt(x), -1/(x + 2).', empty: 'Type your answer first.',
    half: '◐ The value is right, but the expression can still be simplified.', kbFail: 'The maths keyboard could not load (it needs the internet). You can still type the answer in the box.'
  };
  var mathlive = null;
  function loadMathLive() {
    if (!mathlive) mathlive = new Promise(function (ok, no) {
      var s = d.createElement('script'); s.src = '/assets/vendor/mathlive/mathlive.min.js';
      s.onload = function () {
        var M = window.MathfieldElement;
        M.fontsDirectory = '/assets/vendor/mathlive/fonts'; M.soundsDirectory = null;
        if (vi) M.decimalSeparator = ',';
        customElements.whenDefined('math-field').then(ok, no);
      };
      s.onerror = function (e) { mathlive = null; no(e); };
      d.head.appendChild(s);
    });
    return mathlive;
  }

  function setup(box) {
    var X = window.LMX, form = box.querySelector('.an-form'), input = box.querySelector('.an-input'), msg = box.querySelector('.an-msg'), kb = box.querySelector('.an-kb');
    var key = box.getAttribute('data-key'), tol = parseFloat(box.getAttribute('data-tol')) || 0, simplest = box.hasAttribute('data-simplest'), mf = null;
    if (!X || !form) return;
    function say(cls, text) { msg.className = 'an-msg ' + cls; msg.textContent = text; }
    function typed() {
      if (!mf) return { text: input.value };
      try { return { text: X.fromLatex(mf.value, { decimalComma: vi }) }; } catch (e) { return { text: mf.value ? '?' : '', bad: !!mf.value }; }
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var t = typed(), r;
      if (t.bad) { say('warn', T.syntax); return; }
      try { r = X.equivalent(t.text, key, { decimalComma: vi, tol: tol }); } catch (err) { say('warn', T.syntax); return; }
      if (r.ok && simplest) { try { if (X.size(t.text, { decimalComma: vi }) > X.size(key, { decimalComma: true }) + 2) { say('half', T.half); return; } } catch (err) {} }
      if (r.ok) { say('ok', T.ok); box.classList.add('an-done'); }
      else say(r.reason === 'syntax' ? 'warn' : r.reason === 'empty' ? 'warn' : 'no', T[r.reason === 'syntax' ? 'syntax' : r.reason === 'empty' ? 'empty' : 'no']);
    });
    input.addEventListener('input', function () { if (msg.textContent) say('', ''); });

    function upgrade(showKeyboard) {
      if (mf) { if (showKeyboard) { mf.focus(); if (window.mathVirtualKeyboard) window.mathVirtualKeyboard.show(); } return; }
      kb.disabled = true;
      loadMathLive().then(function () {
        mf = new window.MathfieldElement();
        mf.className = 'an-mf';
        mf.setAttribute('aria-label', input.previousElementSibling ? input.previousElementSibling.textContent : '');
        mf.mathVirtualKeyboardPolicy = 'auto';
        mf.smartFence = true;
        if (input.value.trim()) { try { mf.setValue(input.value, { format: 'ascii-math' }); } catch (e) { mf.value = input.value; } }
        input.parentNode.replaceChild(mf, input);
        mf.addEventListener('input', function () { if (msg.textContent) say('', ''); });
        mf.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event('submit', { cancelable: true })); } });
        kb.hidden = true;
        if (showKeyboard) { mf.focus(); if (window.mathVirtualKeyboard) window.mathVirtualKeyboard.show(); }
      }).catch(function () { kb.disabled = false; say('warn', T.kbFail); });
    }
    kb.hidden = false;
    kb.addEventListener('click', function () { upgrade(true); });
    // touch screens: typing ^ and / is awkward, so bring in the maths keyboard when the box comes into view
    var coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches, saveData = navigator.connection && navigator.connection.saveData;
    if (coarse && !saveData && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es.some(function (x) { return x.isIntersecting; })) { io.disconnect(); upgrade(false); } }, { rootMargin: '200px' });
      io.observe(box);
    }
  }
  function start() { Array.prototype.forEach.call(d.querySelectorAll('.box-answer'), setup); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', start); else start();
})();
