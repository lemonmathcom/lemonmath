/* Lemonmath · New materials by email (13/12/2026).
 * The sign-up form (signupBox in tools/build.js) posts to the API's /v1/subscribe; the API mails a link to the page
 * /vi/nhan-tai-lieu/#confirm=<key> (/new-materials/). On that page this script posts the key to /v1/subscribe/confirm,
 * or a #leave=<key> from a later mail to /v1/subscribe/leave. The key travels in the #, so it never reaches a server log,
 * and only a page that runs the script (not a mail scanner opening the link) confirms or unsubscribes.
 */
(function () {
  'use strict';
  var d = document, forms = d.querySelectorAll('form.sg-form');
  if (!forms.length || !window.fetch) return;
  var msgOf = function (f) { try { return JSON.parse(f.getAttribute('data-msg') || '{}'); } catch (e) { return {}; } };
  var post = function (api, path, body) {
    return fetch(api.replace(/\/+$/, '') + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { j.status = r.status; return j; }); });
  };
  var say = function (el, text, kind) { el.textContent = text; el.className = el.className.replace(/\s*sg-(ok|err)\b/g, '') + (kind ? ' sg-' + kind : ''); };

  Array.prototype.forEach.call(forms, function (f) {
    var M = msgOf(f), api = f.getAttribute('data-api'), out = f.querySelector('.sg-msg'), btn = f.querySelector('button[type=submit]'), busy = false;
    var F = {}; ['email', 'grade', 'agree', 'website'].forEach(function (n) { F[n] = f.querySelector('[name="' + n + '"]'); });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy) return;
      var email = F.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { say(out, M.errEmail, 'err'); F.email.focus(); return; }
      if (!F.agree.checked) { say(out, M.errAgree, 'err'); F.agree.focus(); return; }
      busy = true; btn.disabled = true; btn.textContent = M.sending; say(out, '');
      post(api, '/v1/subscribe', { email: email, grade: F.grade.value ? Number(F.grade.value) : null, agree: true, lang: f.getAttribute('data-lang'), website: F.website.value })
        .then(function (j) {
          if (j.ok) { say(out, M.ok, 'ok'); F.email.value = ''; F.agree.checked = false; return; }
          var e = j.error;
          say(out, e === 'bad_email' ? M.errEmail : e === 'need_agree' ? M.errAgree : e === 'too_many' ? M.errMany : e === 'mail_busy' ? M.errBusy : M.errOff, 'err');
        }, function () { say(out, M.errNet, 'err'); })
        .then(function () { busy = false; btn.disabled = false; btn.textContent = M.button; });
    });
  });

  // The page of its own: a link from a mail (#confirm=<key> or #leave=<key>).
  var panel = d.querySelector('.sg-link'), m = /^#(confirm|leave)=([a-z0-9]{24})$/.exec(location.hash);
  if (!panel || !m) return;
  var f0 = forms[0], M = msgOf(f0), api = f0.getAttribute('data-api');
  if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);   // the key leaves the address bar
  panel.hidden = false;
  say(panel, m[1] === 'confirm' ? M.confirming : M.leaving);
  post(api, m[1] === 'confirm' ? '/v1/subscribe/confirm' : '/v1/subscribe/leave', { t: m[2] }).then(function (j) {
    if (!j.ok) { say(panel, j.status ? M.badLink : M.errNet, 'err'); return; }
    if (m[1] === 'leave') { say(panel, M.left, 'ok'); return; }
    say(panel, M.confirmed + ' ', 'ok');
    if (j.leave) {
      var a = d.createElement('a'); a.href = '#leave=' + j.leave; a.textContent = M.leaveLink;
      a.addEventListener('click', function (e) {
        e.preventDefault();
        say(panel, M.leaving);
        post(api, '/v1/subscribe/leave', { t: j.leave }).then(function (r) { say(panel, r.ok ? M.left : M.errNet, r.ok ? 'ok' : 'err'); }, function () { say(panel, M.errNet, 'err'); });
      });
      panel.appendChild(a);
    }
  }, function () { say(panel, M.errNet, 'err'); });
})();
