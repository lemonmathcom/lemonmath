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
