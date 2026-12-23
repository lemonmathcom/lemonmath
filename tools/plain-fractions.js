/*
 * Phân số gõ bằng chữ thường (ngoài $…$) → công thức có tử trên, mẫu dưới.
 * Chủ dự án, 23/12/2026: "đừng bao giờ viết kiểu phân số 16/20"; sửa hết, cả bản tiếng Việt lẫn tiếng Anh.
 *
 *   stackFractions('P(A) = 1/5 và (x² − 4)/(x − 2)', (tex, src) => '$' + tex + '$')
 *     → 'P(A) = $\dfrac{1}{5}$ và $\dfrac{x^{2}-4}{x-2}$'
 *
 * tools/render.js gọi hàm này cho mọi đoạn chữ Markdown (bài học, sổ tay, ngân hàng câu hỏi), sau khi đã cất công thức $…$,
 * mã `…` và trước khi Markdown chạy. tools/figures.js dùng splitFraction cho nhãn trên hình.
 * Không đụng tới: ngày tháng (22/12, tháng 5/2027), đơn vị (km/h, đồng/kg), tên (AMC 10/12, SL/HL), xác suất có điều kiện P(A/B),
 * địa chỉ web, thẻ HTML, số đếm kiểu "0 / 10".
 */
'use strict';

const fs = require('fs');
const path = require('path');

const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', 'ⁿ': 'n', 'ˣ': 'x', '⁻': '-', '⁺': '+', 'ᵏ': 'k', 'ᵐ': 'm', 'ᵗ': 't', '⁽': '(', '⁾': ')' };
const SUB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ₙ': 'n', 'ₖ': 'k', '₊': '+', '₋': '-' };
const GREEK = { π: '\\pi', α: '\\alpha', β: '\\beta', γ: '\\gamma', δ: '\\delta', Δ: '\\Delta', θ: '\\theta', λ: '\\lambda', μ: '\\mu', σ: '\\sigma', φ: '\\varphi', ω: '\\omega', ε: '\\varepsilon', ρ: '\\rho', ℓ: '\\ell' };
const SIGN = { '−': '-', '–': '-', '-': '-', '+': '+', '×': '\\times ', '·': '\\cdot ', '⋅': '\\cdot ', '*': '\\cdot ', '±': '\\pm ', '÷': ':', ':': ':', '=': '=', '∩': '\\cap ', '∪': '\\cup ' };
const FUNC = /^(?:sin|cos|tan|cot|ln|log|lg)(?![a-z])/;
const SUPS = Object.keys(SUP).join(''), SUBS = Object.keys(SUB).join(''), GREEKS = Object.keys(GREEK).join('');
const LETTER = /\p{L}/u;

/* ---- one operand, read as a chain of atoms with no blank between them ---- */
// number: 12 · 1,5 · 2.75 · 12 000 (blank or thin blank before groups of three)
const NUM = /^(?:\d{1,3}(?:[ \u00a0\u202f]\d{3})+(?!\d)|\d+(?:[.,]\d+)*)/;

function script(s, i) {                                    // ², ₁, ′, ^2, ^{…}, ^(…)
  let tex = '', j = i;
  for (;;) {
    let k = j, up = '', down = '';
    while (SUP[s[k]] && s[k] !== '') up += SUP[s[k++]];
    if (up) { tex += '^{' + up + '}'; j = k; continue; }
    while (SUB[s[k]]) down += SUB[s[k++]];
    if (down) { tex += '_{' + down + '}'; j = k; continue; }
    if (s[k] === "'" || s[k] === '′') { tex += "'"; j = k + 1; continue; }
    if (s[k] === '°' && !/[CF]/.test(s[k + 1] || '')) { tex += '^\\circ '; j = k + 1; continue; }
    if (s[k] === '^') {
      const g = s[k + 1] === '(' || s[k + 1] === '{' ? group(s, k + 1, true) : null;
      if (g) { tex += '^{' + g.inner + '}'; j = g.end; continue; }
      const m = /^\^(-?\d+|[a-z])(?![\p{L}])/u.exec(s.slice(k, k + 8));
      if (m) { tex += '^{' + m[1] + '}'; j = k + m[0].length; continue; }
    }
    break;
  }
  return { tex, end: j };
}

/* ( … ) or { … } holding only mathematics; null when a word stands inside */
function group(s, i) {
  const open = s[i], close = { '(': ')', '[': ']', '{': '}' }[open];
  if (!close) return null;
  let depth = 0, j = i;
  for (; j < s.length && j - i < 90; j++) {
    if (s[j] === open) depth++;
    else if (s[j] === close && !--depth) break;
  }
  if (s[j] !== close || depth) return null;
  const inner = expression(s.slice(i + 1, j));
  return inner == null ? null : { inner, end: j + 1, open, close, tall: /\\dfrac/.test(inner) };
}
const wrap = (g) => (g.tall ? '\\left' + g.open + g.inner + '\\right' + g.close : g.open + g.inner + g.close);

/* one atom at s[i]: { tex, end, kind } or null */
function atom(s, i) {
  const c = s[i];
  if (c == null) return null;
  let m, base, end, kind;
  if (/\d/.test(c)) { m = NUM.exec(s.slice(i, i + 24)); base = number(m[0]); end = i + m[0].length; kind = 'n'; }
  else if (c === '√' || c === '∛') {
    const a = s[i + 1] === '(' ? group(s, i + 1) : atom(s, i + 1);
    if (!a) return null;
    return { tex: (c === '∛' ? '\\sqrt[3]{' : '\\sqrt{') + (a.inner != null ? a.inner : a.tex) + '}', end: a.end, kind: 'r' };
  } else if (GREEK[c]) { base = GREEK[c]; end = i + 1; kind = 'l'; }
  else if (c === '(' || c === '[') {
    const g = group(s, i);
    if (!g) return null;
    const t = script(s, g.end);
    return { tex: wrap(g) + t.tex, end: t.end, kind: 'g', alone: t.tex ? null : g.inner };
  } else if (c === '|') {
    const j = s.indexOf('|', i + 1), inner = j > 0 && j - i < 20 ? expression(s.slice(i + 1, j)) : null;
    if (inner == null) return null;
    base = '|' + inner + '|'; end = j + 1; kind = 'g';
  } else if ((m = FUNC.exec(s.slice(i, i + 5)))) {          // sin α, cos 30°
    const at = i + m[0].length, t = script(s, at), k = s[t.end] === ' ' ? t.end + 1 : t.end, a = atom(s, k);
    if (!a) return null;
    return { tex: '\\' + m[0] + t.tex + ' ' + a.tex + (s[a.end] === '°' ? '^\\circ' : ''), end: a.end + (s[a.end] === '°' ? 1 : 0), kind: 'f' };
  } else if (/[a-zA-Z]/.test(c)) {
    m = /^[a-zA-Z]+/.exec(s.slice(i, i + 12));
    const w = m[0], after = s[i + w.length];
    if (after && LETTER.test(after) && !GREEK[after]) return null;                       // the start of a Vietnamese word
    if (!(w.length === 1 || /^[A-Z]{2}$/.test(w) || /^d[a-zS]$/.test(w) || /^(?:ab|bc|ca|ac|ax|bx|cx|xy|yz|zx|ay|by|rh|Sh|Bh|ah|bh|mn|pq|kx|mx|nx|vt|gt|at|Hx)$/.test(w))) return null;
    base = w; end = i + w.length; kind = w.length === 1 ? 'l' : /^[A-Z]{2}$/.test(w) ? 'S' : /^d/.test(w) ? 'd' : 'l';
  } else return null;
  const t = script(s, end);
  return { tex: base + t.tex, end: t.end, kind };
}
const number = (n) => n.replace(/[ \u00a0\u202f]/g, '\\,').replace(/(\d),(?=\d)/g, '$1{,}');

/* a chain of atoms: 2πr, 5√3, (x+1)(x−1), a²b */
function chain(s, i) {
  let tex = '', end = i, atoms = [];
  for (;;) {
    const a = atom(s, end);
    if (!a) {
      if (end < s.length && LETTER.test(s[end]) && atoms.length) return null;            // "5bạn": not mathematics
      break;
    }
    tex += (/\\[a-zA-Z]+$/.test(tex) && /^[a-zA-Z]/.test(a.tex) ? ' ' : '') + a.tex;
    atoms.push(a); end = a.end;
  }
  if (!atoms.length) return null;
  return { tex, end, atoms };
}

/* everything between brackets: null unless all of it is mathematics */
function expression(s) {
  let out = '', i = 0, any = false;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    if (c === '/') {
      return any ? withSlash(s) : null;
    }
    if (SIGN[c]) { out += SIGN[c]; i++; continue; }
    const a = chain(s, i);
    if (!a) return null;
    out += (/\\[a-zA-Z]+$/.test(out) && /^[a-zA-Z]/.test(a.tex) ? ' ' : '') + a.tex; i = a.end; any = true;
  }
  return any ? out : null;
}
function withSlash(s) {                                    // (a/2 + b/3): fractions first, then the rest
  let bad = false;
  const parts = [];
  const text = replace(s, (tex) => { parts.push(tex); return '\u0002' + (parts.length - 1) + '\u0003'; }, true);
  if (/\//.test(text)) return null;
  let out = '';
  text.split(/(\u0002\d+\u0003)/).forEach((p) => {
    const m = /^\u0002(\d+)\u0003$/.exec(p);
    if (m) { out += parts[+m[1]]; return; }
    if (!p.trim()) return;
    let i = 0;
    while (i < p.length && !bad) {
      if (/\s/.test(p[i])) { i++; continue; }
      if (SIGN[p[i]]) { out += SIGN[p[i++]]; continue; }
      const a = chain(p, i);
      if (!a) { bad = true; break; }
      out += a.tex; i = a.end;
    }
  });
  return bad ? null : out;
}

/* ---- what is not a fraction ---- */
const DATE_WORD = /(?:ngày|sáng|trưa|chiều|tối|đêm|hôm|mồng|mùng|tháng|thứ (?:hai|ba|tư|năm|sáu|bảy)|chủ nhật|tuần(?: lễ)?|lễ|dịp|mới thêm|recently added|cập nhật|updated|quý|học kì|học kỳ|năm học|khóa|khoá|lớp|kì thi|kỳ thi|hạn|hạn chót|vào lúc|january|february|march|april|may|june|july|august|september|october|november|december|week of|week|(?:mon|tues|wednes|thurs|fri|satur|sun)day),?\s*$/i;
const NAME_WORD = /(?:AMC|AIME|Paper|Papers|Component|Đề(?: số)?|đề(?: số)?|Mã đề|mã đề|Trang|trang|Page|page|Phiếu|phiếu số|Tập|Quyển|Số hiệu|QĐ|TT|NĐ|CV|Nghị định|Thông tư|Quyết định|Công văn|Calculus|Calc|Khối|Lớp|Grade|Grades|Year|Years|Unit|Units|Module|Q)\s*$/;
const UNIT = /^(?:[KMGT]B|[KMG]b|km|m|dm|cm|mm|kg|g|mg|kWh|W|J|N|mol|rad|l|L|ml|mL|h|s)[²³]?$/;
const UNIT_LOW = /^(?:h|s|min|ms|m|cm|dm|km|kg|g|l|L|ml|mL|mol|ha|kWh)[²³]?$/;
const NAMES = /^(?:SL\/HL|HL\/SL|AI\/AA|AA\/AI|XL\/XT|TN\/TL|TL\/TN|SA\/SB\/SC|AM\/PM|TV\/PC|IQ\/EQ|QĐ\/TW|IB\/(?:A|AP))$/;
const COUNTED = /^\s*(?:cẩm nang|chuẩn đã|handbooks?\b|standards?\b)/i;                      // 4/4 cẩm nang đã có

function dateLike(a, b) { return /^\d{1,2}$/.test(a) && /^\d{1,2}$/.test(b) && +a >= 1 && +a <= 31 && +b >= 1 && +b <= 12; }

function skip(num, den, before, after, inside) {
  const a = num.src, b = den.src, both = a + '/' + b, ka = num.atoms.map((x) => x.kind).join(''), kb = den.atoms.map((x) => x.kind).join('');
  if (inside) return false;
  if (NAMES.test(both)) return true;
  if (UNIT_LOW.test(b) && (UNIT.test(a.replace(/^[\d.,]+/, '')) || /^[\d.,\u00a0 ]+$/.test(a) && b.length > 1)) return true;      // km/h, 60m/s, 25/kg
  if (/^[A-Z]$/.test(a) && /^[A-Z]$/.test(b) && !/(?:tỉ số|tỷ số|ratio|số liệu|giá trị|values?|nhìn thấy)[^.;:]{0,24}$/i.test(before)) return true;                              // T/F, Đ/S, P(A/B)
  if (ka === 'S' && kb === 'S' && /(?:Calculus|Calc|AP|BC|exam)\s*$/i.test(before)) return true;       // AP Calculus AB/BC
  if (/^\d+$/.test(a) && /^(?:19|20)\d\d$/.test(b) && +a <= 12) return true;            // 5/2027
  if (/^\d+$/.test(a) && /^\d+$/.test(b)) {
    if (/^\s+of\b/.test(after) && /day,?\s*$/i.test(before)) return false;                                            // On Tuesday, 7/8 of the class
    if (DATE_WORD.test(before) && (dateLike(a, b) || /lớp\s*$/i.test(before))) return true;
    if (NAME_WORD.test(before)) return true;
    if (dateLike(a, b) && /(?:HCM|Hà Nội|Hanoi|Minh City)\s*$/.test(before)) return true;                               // kiểm tra chung TP.HCM 22/12
    if (/(?:ngày|sáng|chiều|tối|tháng|hôm)\s[^.;:?!]*\d{1,2}\/\d{1,2}\s*(?:,|và|đến|hoặc|hay|–|-)\s*(?:ngày\s*)?$/i.test(before) && dateLike(a, b)) return true;      // ngày 22/12 và 30/4
    if (both === '24/7' || /^0\d$/.test(a) || /^0\d$/.test(b) || COUNTED.test(after)) return true;                  // 05/03
    if (dateLike(a, b) && +a > 12 && /(?:từ|from)\s*$/i.test(before) && /^\s*(?:đến|to)\s*\d{1,2}\/\d/.test(after)) return true;      // từ 17/2 đến 11/3
    const from = /(?:từ|from)\s*(\d{1,2})\/(\d{1,2})\s*(?:đến|to)\s*$/i.exec(before);
    if (from && +from[1] > 12 && dateLike(from[1], from[2]) && dateLike(a, b)) return true;
    if (/(?<![\d/=+×])\d{1,2}[–-]$/.test(before) && /(?:tuần|week|ngày|sáng|chiều|tối|thi|and|và|,)\s*\d{1,2}[–-]$/i.test(before) && dateLike(a, b)) return true;      // tuần 16–22/12
    if (/^0+$/.test(b) && a !== '0') return true;
    if (dateLike(a, b) && /(?:January|February|March|April|June|July|August|September|October|November|December|Teachers.? Day|Women.?s Day|Children.?s Day|National Day)\b[^.;?!]{0,60}$/.test(before)) return true;
  }
  return false;
}

/* index of the bracket that s[i] closes, or -1 */
function opening(s, i) {
  const close = s[i], open = close === ')' ? '(' : '[';
  for (let j = i, depth = 0; j >= 0 && i - j < 90; j--) {
    if (s[j] === close) depth++;
    else if (s[j] === open && !--depth) return j;
  }
  return -1;
}
/* walk back from the slash: the longest chain that ends right before it */
function numerator(s, slash) {
  let e = slash;
  while (e > 0 && s[e - 1] === ' ') e--;
  const spaced = e < slash;
  let best = null;
  for (let i = e - 1, n = 0; i >= 0 && n < 60; i--, n++) {
    if (s[i] === ')' || s[i] === ']') {                    // (x − 2)(x + 1)/…: over the whole bracket, blanks included
      const open = opening(s, i);
      if (open < 0) break;
      i = open;
    }
    const c = s[i];
    if (c === '\n') break;
    if (i > 0 && /[a-zA-Z]/.test(c) && LETTER.test(s[i - 1]) && !GREEK[s[i - 1]]) continue;            // inside a word
    if (/\d/.test(c) && i > 0 && (/\d/.test(s[i - 1]) || /[.,]/.test(s[i - 1]) && i > 1 && /\d/.test(s[i - 2]))) continue;      // inside a number
    if (SUP[c] || SUB[c] || c === '^' || c === "'" || c === '′') continue;
    if (i > 0 && s[i - 1] === '^') continue;
    const a = chain(s, i);
    if (a && a.end === e) best = Object.assign(a, { start: i, src: s.slice(i, e) });
    else if (/\s/.test(c) && best) {
      // 12 000/5: a blank inside a number; "2 125/1000" is a mixed number
      if (/\d/.test(s[i - 1] || '') && /^\d{3}(?!\d)/.test(s.slice(i + 1, e)) && e - i - 1 === 3) continue;
      break;
    } else if (/[=+−×·,;:<>≤≥≈~]/.test(c) && best) break;
  }
  if (best) {
    const fn = /(?<!\p{L})(?:sin|cos|tan|cot|ln|lg|log)[²³]? $/u.exec(s.slice(0, best.start));      // sin 30°/2 is (sin 30°)/2
    const f = fn && chain(s, best.start - fn[0].length);
    if (f && f.end === e) best = Object.assign(f, { start: best.start - fn[0].length, src: s.slice(best.start - fn[0].length, e) });
    best.spaced = spaced;
  }
  return best;
}
function denominator(s, slash) {
  let i = slash + 1;
  while (s[i] === ' ') i++;
  const first = atom(s, i);
  if (!first) return null;
  let d = chain(s, i);
  if (first.kind === 'n' || !d) {                           // 3/4x is three quarters of x
    const next = s[first.end];
    if (!d && next && LETTER.test(next) && first.kind !== 'n') return null;
    d = { tex: first.tex, end: first.end, atoms: [first] };
  }
  return Object.assign(d, { start: i, src: s.slice(i, d.end), spaced: i > slash + 1 });
}
const unwrap = (o) => (o.atoms.length === 1 && o.atoms[0].alone != null && /^[([].*[)\]]$/.test(o.src) ? o.src.slice(1, -1) : o.src);
const plain = (o) => (o.atoms.length === 1 && o.atoms[0].alone != null ? o.atoms[0].alone : o.tex);

/* the slash at k stands in a bracket that is itself divided: ( … / … )/ */
function innerOfRatio(s, k) {
  for (let j = k + 1, depth = 0; j < s.length && j - k < 60; j++) {
    if (s[j] === '(') depth++;
    else if (s[j] === ')' && --depth < 0) return /^ ?\/ ?[^/ ]/.test(s.slice(j + 1, j + 5)) && opening(s, j) >= 0 && group(s, opening(s, j)) != null;
  }
  return false;
}
function replace(s, make, inside, raw, lead) {
  let out = '', pos = 0;
  for (let k = s.indexOf('/'); k >= 0; k = s.indexOf('/', Math.max(k + 1, pos))) {
    if (s[k + 1] === '/' || s[k - 1] === '/' || s[k - 1] === '<' || s[k - 1] === '\\') continue;
    if (innerOfRatio(s, k)) continue;                      // (9/40)/(15/40): the outer slash takes both brackets
    const seg = s.slice(pos), at = k - pos;
    const num = numerator(seg, at), den = num && denominator(seg, at);
    if (!num || !den) continue;
    if (num.spaced !== den.spaced) continue;
    if (num.spaced && (/\/\s*$/.test(s.slice(0, pos + num.start)) || /^\s*\//.test(s.slice(pos + den.end)))) continue;      // 0,1 / 0,25 / 0,5 / 1 điểm
    let a = pos + num.start, b = pos + den.end;
    const before = s.slice(Math.max(0, a - 40), a), after = s.slice(b, b + 20);
    if (/[\p{L}\d_/.%=&?#@°]$/u.test(before) && !/[=]$/.test(before) || /^[/_]/.test(after) || /^[.,]\d/.test(after) && num.atoms[0].kind !== 'n') continue;
    if (num.atoms.length === 1 && num.atoms[0].kind === 'l' && /[\p{L}]$/u.test(before)) continue;
    if (/^\p{L}/u.test(after) && den.atoms[den.atoms.length - 1].kind !== 'n') continue;
    if (skip(num, den, lead && a < 40 ? (lead + before).slice(-60) : before, after, inside)) { continue; }
    if (num.spaced && !inside && /^\d+$/.test(num.src) && /^\d+$/.test(den.src) && !/[=+−×÷(≈]\s*$/.test(before) && !/^\s*[=+−×÷)≈]/.test(after)) continue;      // "0 / 10"
    let tex = '\\dfrac{' + plain(num) + '}{' + plain(den) + '}';
    // the bracket, root or exponent that holds the fraction belongs to the formula
    if (!inside && !raw) {
      const o = s[a - 1], neg = /[−-]/.test(o || '') && '([√^'.includes(s[a - 2] || '\u0001');
      const openAt = neg ? a - 2 : a - 1;
      if (/[([]/.test(s[openAt] || '')) {
        const g = group(s, openAt);
        if (g && g.end > b - 1 && openAt >= pos) {
          let fn, t = script(s, g.end), lead = '', start = openAt, body = wrap(g) + t.tex;
          if (s[openAt - 1] === '√' && s[openAt] === '(') { start = openAt - 1; body = '\\sqrt{' + g.inner + '}'; t = { end: g.end }; }
          else if (s[openAt - 1] === '^' && s[openAt] === '(') {
            const m = /(?:\d+(?:[.,]\d+)?|\([^()]*\)|[a-zA-Z])\^$/.exec(s.slice(pos, openAt));
            const base = m && !/\p{L}$/u.test(s.slice(pos, openAt - m[0].length)) ? expression(m[0].slice(0, -1)) : null;
            if (base != null) { start = openAt - m[0].length; body = base.replace(/^(.*)$/, '$1') + '^{' + g.inner.replace(/\\dfrac/g, '\\frac') + '}'; if (/^\(/.test(m[0])) body = '(' + base.replace(/^\(|\)$/g, '') + ')^{' + g.inner.replace(/\\dfrac/g, '\\frac') + '}'; t = { end: g.end }; }
          } else if (s[openAt] === '(' && (fn = /(?<!\p{L})(ln|lg|log|sin|cos|tan|cot|exp)$/u.exec(s.slice(pos, openAt)))) {
            start = openAt - fn[1].length; body = '\\' + fn[1] + wrap(g) + t.tex;
          } else if (/[.,;]/.test(s.slice(openAt + 1, g.end - 1)) && /;/.test(s.slice(openAt, g.end))) t = null;
          if (t && (g.open === '(' || start !== openAt)) { tex = lead + body; a = start; b = t.end; }
        }
      }
    }
    out += s.slice(pos, a) + make(tex, s.slice(a, b), unwrap(num), unwrap(den));
    pos = b;
  }
  return out + s.slice(pos);
}

const PROTECT = /<\/?[a-z!][^>]*>|\]\([^)\s]*(?:\s+"[^"]*")?\)|https?:\/\/[^\s)<]+|⟦[A-Z]\d+⟧|⟪C\d+⟫|(?:[a-z0-9-]+\/){2,}[a-z0-9-]*|&[a-z#0-9]+;/gi;

const SINGLE = { '½': [1, 2], '¼': [1, 4], '¾': [3, 4], '⅓': [1, 3], '⅔': [2, 3], '⅕': [1, 5], '⅖': [2, 5], '⅗': [3, 5], '⅘': [4, 5], '⅙': [1, 6], '⅚': [5, 6], '⅛': [1, 8], '⅜': [3, 8], '⅝': [5, 8], '⅞': [7, 8] };      // one character, drawn slanted by most fonts
const SINGLES = new RegExp('[' + Object.keys(SINGLE).join('') + ']', 'g');
const NOTHING = (s) => s.indexOf('/') < 0 && s.search(SINGLES) < 0;
const IDLE = (s) => NOTHING(s) && !/sqrt\(|\^/.test(s);         // nor a typed root or power
const singles = (s, make) => s.replace(SINGLES, (c) => { const [n, d] = SINGLE[c].map(String); return make('\\dfrac{' + n + '}{' + d + '}', c, n, d); });

function stackFractions(text, make, raw, lead) {
  const read = raw ? (t) => t : typed;                    // raw: only slashes, the powers stay as typed
  text = String(text);
  if (IDLE(text)) return text;
  let out = '', pos = 0, m;
  PROTECT.lastIndex = 0;
  while ((m = PROTECT.exec(text))) {
    if (/^(?:\d+\/)+\d*$/.test(m[0]) && !/^\d+\/\d+\/\d+$/.test(m[0])) continue;
    out += singles(replace(read(text.slice(pos, m.index)), make, false, raw, pos ? '' : lead), make) + m[0];
    pos = m.index + m[0].length;
  }
  return out + singles(replace(read(text.slice(pos)), make, false, raw, pos ? '' : lead), make);
}

/* sqrt(x), x^2, 2024^2025, x^{10} typed as words: √x, x², 2024²⁰²⁵, x¹⁰ */
const POWER = Object.assign(Object.create(null), { '-': '⁻', '+': '⁺', n: 'ⁿ' });
Object.keys(SUP).forEach((k) => { if (/\d/.test(SUP[k])) POWER[SUP[k]] = k; });
function typed(text) {
  if (text.includes('sqrt(')) text = text.replace(/(?<![\\\p{L}])sqrt\(([^()]*)\)/gu, (all, t) => '√' + (/^\w+$/.test(t) ? t : '(' + t + ')'));
  if (!text.includes('^')) return text;
  return text.replace(/(?<=[\p{L}\d)\]])\^(?:(\d{1,4})(?![\d.,]*\d)|\{([-+]?(?:\d{1,4}|n)(?:[-+]\d)?)\}|(n)(?![\p{L}\d]))/gu, (all, a, b, c) => [...(a || b || c)].map((x) => POWER[x]).join(''));
}

/* ---- HTML already rendered: only the words between tags; formulas, code, pictures, menus (<select>) are left alone ---- */
const VOID = /^(?:area|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/i;
const LEFT_ALONE = /^(?:head|script|style|svg|math|code|pre|kbd|samp|textarea|select|option|title|time|iframe|object|lm-fr)$/i;
const LEFT_CLASS = /\bclass="(?:[^"]*\s)?(?:katex|katex-display|lm-m|tex|keep-slash|crumbs|edition)(?:\s[^"]*)?"/;
const BLOCK = /^(?:p|div|li|ol|ul|h[1-6]|td|th|tr|section|article|figure|figcaption|summary|details|legend|button|label|dt|dd|br)$/i;
/* index just after the tag that closes the <name …> opened just before `from` */
function closing(html, name, from) {
  const re = new RegExp('<(/?)' + name + '(?=[\\s>/])[^>]*>', 'gi');
  re.lastIndex = from;
  let depth = 1, m;
  while ((m = re.exec(html))) if (!(depth += m[1] ? -1 : 1)) return re.lastIndex;
  return html.length;
}
/* lead: what stands just before in the same paragraph ("ngày <b>22/12</b>" is a date) */
function eachWords(html, change, all) {                     // all: every piece of words, not only those with a slash, a root or a power
  html = String(html);
  if (!all && IDLE(html)) return html;
  const tag = /<!--[\s\S]*?-->|<(\/?)([a-z][a-z0-9-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>/gi;
  let out = '', pos = 0, lead = '', m;
  const words = (s) => { const r = !all && IDLE(s) ? s : change(s, lead); if (s.trim()) lead = (lead + s).slice(-60); return r; };
  while ((m = tag.exec(html))) {
    if (m.index > pos) out += words(html.slice(pos, m.index));
    let end = tag.lastIndex;
    if (m[2] && !m[1] && !VOID.test(m[2]) && !/\/$/.test(m[3]) && (LEFT_ALONE.test(m[2]) || LEFT_CLASS.test(m[3]))) { end = closing(html, m[2], end); lead = ''; }
    else if (m[2] && BLOCK.test(m[2])) lead = '';
    out += html.slice(m.index, end);
    tag.lastIndex = pos = end;
  }
  return out + (pos < html.length ? words(html.slice(pos)) : '');
}
/* a power that has no single raised character: 100 × 2^t, (x + 1)^(n + 1) → <sup> */
const raised = (s) => s.includes('^') ? s.replace(/(?<=[\p{L}\d)\]⁆])\^(?:\{([-+−]?[\p{L}\d]+(?:\s?[-+−]\s?[\p{L}\d]+)?)\}|\(([-+−]?[\p{L}\d]+(?:\s?[-+−]\s?[\p{L}\d]+)?)\)|([-−]?\d+|[a-z])(?![\p{L}\d]))/gu, (_, a, b, c) => '<sup>' + (a || b || c) + '</sup>') : s;
/* the fractions become formulas: make(tex) returns their HTML */
const stackHtml = (html, make) => eachWords(eachWords(html, (s, lead) => stackFractions(s, make, false, lead)), raised);

/*
 * The same fractions drawn with a little HTML instead of a formula, so a page without KaTeX, a data file or a script that reads
 * textContent ("2/5") keeps working. Style: lm-fr in assets/style.css; Word files: assets/document-word.js.
 *   'Cần 2/5 lít' → 'Cần <lm-fr><lm-n>2</lm-n><lm-s>/</lm-s><lm-d>5</lm-d></lm-fr> lít'
 * tools/build.js runs stackWords over every finished page (slimFile). class="keep-slash" on an element keeps its slashes.
 */
function wordFractions(text, lead) {
  const found = [];
  const s = stackFractions(text, (tex, src, n, d) => {
    found.push('<lm-fr><lm-n>' + wordFractions(n) + '</lm-n><lm-s>/</lm-s><lm-d>' + wordFractions(d) + '</lm-d></lm-fr>');
    return '\u0002' + (found.length - 1) + '\u0003';
  }, true, lead);
  if (!found.length) return raised(typed(text));
  return raised(typed(s.replace(/\^\((\u0002\d+\u0003)\)/g, '<sup>$1</sup>').replace(/\((\u0002\d+\u0003)\)\^(\d+|[a-z])(?![\p{L}\d])/gu, '($1)<sup>$2</sup>'))).replace(/\((\u0002\d+\u0003)\)/g, '<lm-fb>(</lm-fb>$1<lm-fb>)</lm-fb>').replace(/\u0002(\d+)\u0003/g, (_, i) => found[+i]);
}
const stackWords = (html) => eachWords(html, wordFractions);

/* for labels in pictures: [{ t: 'Đỏ: ' }, { n: '20', d: '56' }], or null when there is no fraction. "1\\/5" keeps its slash. */
function fractionPieces(text) {
  const found = [], keep = (tex, src, n, d) => { found.push({ n, d }); return '\u0002' + (found.length - 1) + '\u0003'; };
  const s = singles(replace(String(text), keep, false, true), keep);
  if (!found.length) return null;
  const out = [];
  s.split(/\u0002(\d+)\u0003/).forEach((t, i) => { if (i % 2) out.push(found[+t]); else if (t) out.push({ t: t.replace(/\\\//g, '/') }); });
  return out;
}

/* the lm-fr rules of assets/style.css, for a file that does not load it */
const fractionCss = () => fs.readFileSync(path.join(__dirname, '../assets/style.css'), 'utf8').match(/^lm-[^\n]+/gm).join('');

module.exports = { eachWords, fractionCss, stackFractions, stackHtml, wordFractions, stackWords, fractionPieces };
