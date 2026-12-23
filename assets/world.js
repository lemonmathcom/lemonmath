/* Filter box of the topic index and the maths glossary (tools/world.js): hides the items whose words do not match. */
(function () {
  var fold = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); };
  document.querySelectorAll('input[data-filter]').forEach(function (box) {
    var items = Array.prototype.slice.call(document.querySelectorAll('.' + box.getAttribute('data-filter')));
    var keys = items.map(function (el) { return fold(el.getAttribute('data-k') + ' ' + el.textContent); });
    var heads = Array.prototype.slice.call(document.querySelectorAll('.world-letter'));
    box.addEventListener('input', function () {
      var q = fold(box.value.trim());
      items.forEach(function (el, k) { el.classList.toggle('world-hide', !!q && keys[k].indexOf(q) < 0); });
      heads.forEach(function (h) { h.classList.toggle('world-hide', !!q); });
    });
  });
})();
/* Quick placement check on Find your level (tools/world.js, 23/12/2026): counts the right answers, shows each answer and suggests a grade.
   Questions go from easy to hard; with n right, the suggestion is the grade of question n + 1 (Grade 1 with none, Grade 12 with all). Nothing is stored. */
(function () {
  var box = document.getElementById('placement');
  if (!box) return;
  var urls = JSON.parse(box.getAttribute('data-urls') || '{}'), T = JSON.parse(box.getAttribute('data-t') || '{}');
  var items = Array.prototype.slice.call(box.querySelectorAll('ol > li')), out = box.querySelector('.world-quiz-out');
  box.querySelector('.world-quiz-go').addEventListener('click', function () {
    var n = 0;
    items.forEach(function (li, i) {
      var a = Number(li.getAttribute('data-a')), pick = li.querySelector('input:checked'), ok = !!pick && Number(pick.value) === a;
      if (ok) n++;
      li.classList.toggle('world-q-ok', ok); li.classList.toggle('world-q-no', !ok);
      var ans = li.querySelector('.world-q-ans'), right = li.querySelectorAll('.world-opts label')[a];
      ans.hidden = false;
      ans.innerHTML = (ok ? '✓ ' : '✗ ') + T.ans + (right ? right.innerHTML.replace(/<input[^>]*>/, '') : '');
    });
    var g = n >= items.length ? 12 : n === 0 ? 1 : Number(items[n].getAttribute('data-g'));
    var u = urls[g] || urls[12];
    out.textContent = '';
    if (n >= items.length) out.appendChild(document.createTextNode(T.all + ' '));
    else {
      var parts = String(T.result).replace('{n}', n).split('{g}');
      out.appendChild(document.createTextNode(parts[0]));
      var link = document.createElement('a'); link.href = u[0]; link.textContent = u[1]; out.appendChild(link);
      out.appendChild(document.createTextNode(parts[1] || ''));
    }
    if (n >= items.length && u) { var l2 = document.createElement('a'); l2.href = u[0]; l2.textContent = u[1] + ' →'; out.appendChild(l2); }
    out.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
})();
