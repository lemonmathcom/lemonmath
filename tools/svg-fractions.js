/*
 * Nhãn chữ trong hình SVG có phân số: tử trên, mẫu dưới (chủ dự án, 23/12/2026: "đừng bao giờ viết kiểu phân số 16/20").
 *
 *   stackedLabel('Đỏ: 20/56', { x, y, size, anchor, measure, attrs }) → { svg, box: [trái, trên, phải, dưới] }  hoặc null (không có phân số)
 *
 * measure(chữ, cỡ) trả bề rộng. tools/figures.js dùng widthOf (ước lượng theo từng kí tự); tools/qa/svg-phan-so.py đo thật bằng Chrome
 * để sửa các tệp hình có sẵn. Thanh ngang là <rect> cùng class/fill với chữ, nên theo màu sáng, tối của trang.
 * Muốn giữ dấu gạch chéo trong nhãn (ngày 1/5), viết "1\/5".
 */
'use strict';

const SMALL = 0.84;                                        // cỡ chữ của tử và mẫu so với chữ thường
const n2 = (v) => String(Math.round(v * 100) / 100);
const escText = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const SUPS = { x: 'ˣ', n: 'ⁿ', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };

/* rough advance widths in em, for a sans or serif text face */
function widthOf(text, size) {
  let w = 0;
  for (const c of String(text)) {
    w += /[ilj.,;:'′|!]/.test(c) ? 0.28 : /[()[\]tfrI\s-]/.test(c) ? 0.33 : /[mwMW]/.test(c) ? 0.85 : /[A-ZĐ=+−<>≤≥≈×]/.test(c) ? 0.66 : /[⁰-₎²³¹]/.test(c) ? 0.36 : 0.56;
  }
  return w * size;
}

/* pieces: [{ t: 'chữ' } | { n: 'tử', d: 'mẫu' }] (from fractionPieces in tools/plain-fractions.js) */
function drawPieces(pieces, o) {
  const size = o.size, m = o.measure || widthOf, gap = 0.16 * size, attrs = o.attrs || '';
  let list = pieces.map((p) => Object.assign({}, p));
  list.forEach((p) => { if (p.t != null) p.t = p.t.replace(/\^([xn\d])(?!\w)/g, (q, c) => SUPS[c] || q); });
  // "(" and ")" that hold nothing but a fraction are drawn taller
  const out = [];
  list.forEach((p, i) => {
    const prev = list[i - 1], next = list[i + 1];
    if (p.t == null) { out.push(p); return; }
    let t = p.t, open = false, close = false;
    if (prev && prev.n != null && /^\)/.test(t) && list[i - 2] && list[i - 2].t != null && /\([−-]?$/.test(list[i - 2].t)) { close = true; t = t.slice(1); }
    if (next && next.n != null && /\([−-]?$/.test(t) && list[i + 2] && list[i + 2].t != null && /^\)/.test(list[i + 2].t)) { open = /[−-]$/.test(t) ? '−' : true; t = t.replace(/\([−-]?$/, ''); }
    if (close) out.push({ par: ')' });
    if (t) out.push({ t });
    if (open) { out.push({ par: '(' }); if (open === '−') out.push({ t: '−' }); }
  });
  let w = 0;
  out.forEach((p) => {
    if (p.n != null) { p.nw = m(p.n, size * SMALL); p.dw = m(p.d, size * SMALL); p.w = Math.max(p.nw, p.dw) + 0.18 * size + 2 * gap; }
    else if (p.par) p.w = m('(', size) * 1.05;
    else p.w = m(p.t.replace(/^\s+|\s+$/g, ''), size) + (/^\s/.test(p.t) ? 0.2 * size : 0) + (/\s$/.test(p.t) ? 0.2 * size : 0);
    w += p.w;
  });
  const left = o.anchor === 'start' ? o.x : o.anchor === 'end' ? o.x - w : o.x - w / 2;
  const y = o.y, bar = y - 0.31 * size, thick = Math.max(1, size * 0.075);
  let x = left, svg = '';
  const text = (s, tx, ty, fs, anchor, extra) => '<text x="' + n2(tx) + '" y="' + n2(ty) + '" style="text-anchor:' + anchor + ';font-size:' + n2(fs) + 'px"' + (extra || '') + '>' + escText(s) + '</text>';
  out.forEach((p, i) => {
    if (p.n != null) {
      const c = x + p.w / 2;
      svg += text(p.n, c, bar - 0.2 * size, size * SMALL, 'middle') + '<rect x="' + n2(x + gap) + '" y="' + n2(bar - thick / 2) + '" width="' + n2(p.w - 2 * gap) + '" height="' + n2(thick) + '"' + (o.fill ? ' fill="' + o.fill + '"' : '') + '/>' +
        text(p.d, c, bar + 0.8 * size, size * SMALL, 'middle');
    } else if (p.par) {
      svg += '<text transform="translate(' + n2(x + p.w / 2) + ' ' + n2(bar + 0.52 * size) + ') scale(1 1.95)" style="text-anchor:middle;font-size:' + n2(size) + 'px">' + p.par + '</text>';
    } else {
      // text before the first fraction hangs on its right end, the rest on its left end: a wrong width never opens a hole at the fraction
      const body = p.t.trim(), a = /^\s/.test(p.t) ? 0.2 * size : 0, b = /\s$/.test(p.t) ? 0.2 * size : 0;
      if (body) svg += i === 0 ? text(body, x + p.w - b, y, size, 'end') : i === out.length - 1 ? text(body, x + a, y, size, 'start') : text(body, x + (p.w + a - b) / 2, y, size, 'middle');
    }
    x += p.w;
  });
  return { svg: '<g' + (attrs ? ' ' + attrs : '') + '>' + svg + '</g>', box: [left, bar - 0.85 * size, left + w, bar + 0.88 * size], w };
}

/* one label centred at x: its SVG when it holds a fraction, else null */
function fractionLabel(text, x, y, size, fill, max) {
  const pieces = require('./plain-fractions.js').fractionPieces(text);
  if (!pieces) return null;
  const draw = (fs) => drawPieces(pieces, { x, y, size: fs, anchor: 'middle', attrs: 'class="fr-label" fill="' + fill + '"' });
  const one = draw(size);
  return (max && one.w > max ? draw(size * max / one.w) : one).svg;
}

module.exports = { drawPieces, widthOf, fractionLabel };
