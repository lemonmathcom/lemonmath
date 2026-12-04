/* The decimal keyboard on a phone may omit one or more of these keys. */
(function () {
  'use strict';
  var d = document, vi = d.documentElement.lang === 'vi';
  var hint = vi ? 'Dùng dấu chấm hoặc dấu phẩy cho số thập phân, ví dụ -2,5 hoặc -2.5.' :
    'Use a dot or comma for decimals, for example -2.5 or -2,5.';
  var labels = vi ? ['Dấu trừ', 'Dấu chấm', 'Dấu phẩy'] : ['Minus sign', 'Decimal point', 'Decimal comma'];

  function esc(value) {
    return String(value).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function field(number, label, placeholder, value, maxLength) {
    var hintId = 'jn-sa-hint-' + number;
    var keys = ['-', '.', ','].map(function (key, i) {
      return '<button type="button" class="jn-sa-key" data-sign="' + key + '" aria-label="' + labels[i] + '">' + key + '</button>';
    });
    return '<div class="jn-sa"><div class="jn-sa-row">' +
      '<input type="text" inputmode="decimal" maxlength="' + maxLength + '" autocomplete="off" aria-label="' + esc(label) +
      '" aria-describedby="' + hintId + '" placeholder="' + esc(placeholder) + '" value="' + esc(value) + '">' + keys.join('') + '</div>' +
      '<p class="jn-sa-hint" id="' + hintId + '">' + hint + '</p></div>';
  }

  function bind(root) {
    root.addEventListener('mousedown', function (e) {
      var key = e.target.closest('.jn-sa-key');
      if (key && key.parentNode.contains(d.activeElement) && d.activeElement.matches('input')) e.preventDefault();
    });
    root.addEventListener('click', function (e) {
      var key = e.target.closest('.jn-sa-key');
      if (!key) return;
      var input = key.parentNode.querySelector('input');
      var start = input.selectionStart, end = input.selectionEnd;
      input.focus();
      if (input.value.length - (end - start) >= input.maxLength) return;
      input.setRangeText(key.getAttribute('data-sign'), start, end, 'end');
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
  }

  function read(input) {
    return input.value.trim().replace(/−/g, '-').slice(0, input.maxLength);
  }

  window.lmShortAnswer = { field: field, bind: bind, read: read };
})();
