/*
 * Vectors pasted from Word (29/12/2026). A Word equation pasted into a teacher's own paper arrives as plain text, and a
 * vector arrives as its letter followed by a combining arrow: u⃗, AB⃗, or (AB)⃗ for an arrow over several letters
 * (Word's linear format). The page font does not draw that arrow, so students saw a bare "u". lmArrows.text turns
 * those into TeX for a paper being parsed; lmArrows.fix(root) does the same on a page already filled, which mends
 * papers and homework saved before this fix. Used by classroom-own.js, classroom.js, paper.js and hw.js.
 */
(function () {
  'use strict';
  var MARK = /[\u20d7\u20d1]/, ARROW = /(?:\(([A-Za-z0-9'\u2032_ ]{1,8})\)|([A-Z]{2,3}['\u2032]?|[A-Za-z](?:_?\d{1,2})?['\u2032]?))[ \u00a0]?[\u20d7\u20d1]/g;
  function tex(base) {
    var b = base.replace(/\u2032/g, "'").replace(/\s+/g, ''), m = /^([A-Za-z])_?(\d{1,2})$/.exec(b);
    if (m) return '\\vec{' + m[1] + '}_{' + m[2] + '}';
    return (/^[A-Z][A-Z0-9]/.test(b) ? '\\overrightarrow{' : '\\vec{') + b + '}';
  }
  // [text, tex, text, tex, …, text]
  function split(s) {
    var out = [], last = 0, m;
    s = String(s == null ? '' : s);
    if (!MARK.test(s)) return [s];
    ARROW.lastIndex = 0;
    while ((m = ARROW.exec(s))) { out.push(s.slice(last, m.index), tex(m[1] || m[2])); last = ARROW.lastIndex; }
    out.push(s.slice(last));
    return out;
  }
  function fix(root) {
    if (!root || !root.ownerDocument && root.nodeType !== 9) return;
    var doc = root.ownerDocument || root, w = doc.createTreeWalker(root, 4, null), list = [], n;
    while ((n = w.nextNode())) {
      var p = n.parentNode;
      if (MARK.test(n.nodeValue) && p && !(p.closest && p.closest('.tex, .katex, script, style, textarea'))) list.push(n);
    }
    list.forEach(function (node) {
      var parts = split(node.nodeValue);
      if (parts.length < 2) return;
      var f = doc.createDocumentFragment();
      parts.forEach(function (x, i) {
        if (i % 2 === 0) { if (x) f.appendChild(doc.createTextNode(x)); return; }
        var t = doc.createElement('span'); t.className = 'tex'; t.textContent = x; f.appendChild(t);
      });
      node.parentNode.replaceChild(f, node);
    });
  }
  var api = { split: split, fix: fix, tex: tex };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof window !== 'undefined') window.lmArrows = api;
})();
