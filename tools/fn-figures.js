'use strict';

/*
 * Variation tables and function graphs shown 1/3 smaller (26/12/2026: 25%; 31/12/2026 chủ dự án: "Nhỏ đi 33.33% thay vì 25%, bảo đảm độ sắc nét cao"; first ask chủ dự án: "Hãy giảm kích thước của bảng biến thiên
 * và đồ thị hàm số xuất hiện trên web xuống 25% mà vẫn đảm bảo độ sắc nét, chính xác đầy đủ").
 *
 *   - :::graph pictures are drawn smaller in tools/figures.js (labels keep their pixel size).
 *   - A table with ↗ / ↘ arrows (a variation table typed in Markdown) gets class "lm-bbt"; assets/style.css draws it smaller.
 *   - A picture (<img> or inline <svg>) right after words such as "bảng biến thiên", "bảng xét dấu", "đồ thị", "variation table",
 *     "graph of" is shown at 2/3 of its width on screen (class "lm-fn", width in the CSS variable --lm-w). Pictures and SVG
 *     stay the same files, only the size on the page changes, so
 *     nothing gets blurry. A picture never goes below MIN_PX wide (or its old width if that was smaller), so small ones stay readable.
 *
 * markHtml() is safe to run twice: a picture it has made smaller carries class "lm-fn" and is left alone the second time;
 * one at MIN_PX or below is never changed.
 * build.js runs it over every page and every JSON file written to dist/ (the question bank and other data drawn by scripts).
 */

const fs = require('node:fs');
const path = require('node:path');

const SCALE = 2 / 3;
const MIN_PX = 200;
// words just before a picture that say it is a variation table, a sign table or the graph of a function
const CUE = /bảng biến thiên|bảng xét dấu|bảng dấu|đồ thị|variation table|table of variations?|sign (?:chart|table)|\bgraphs? of\b|(?:has|with) (?:the )?graph\b/i;
// tables with these arrows are variation tables: KaTeX draws \nearrow as ↗; the question bank still holds the TeX
const ARROW = /↗|↘|\\nearrow|\\searrow/;

const plain = (html) => html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<annotation[\s\S]*?<\/annotation>/gi, ' ')
  .replace(/<[^>]*>/g, ' ').replace(/\\n/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');

/* the words just before position i, in the same question or block (at most 260 letters) */
function before(html, i) {
  let s = html.slice(Math.max(0, i - 1500), i);
  // a new block (a heading, a new question card) starts a new context
  const cut = Math.max(s.lastIndexOf('<h2'), s.lastIndexOf('<h3'), s.lastIndexOf('<h4'), s.lastIndexOf('<article'), s.lastIndexOf('<li'));
  if (cut >= 0) s = s.slice(cut);
  // a picture or table in between belongs to its own words
  const fig = Math.max(s.lastIndexOf('<img'), s.lastIndexOf('</svg>'), s.lastIndexOf('</table>'));
  if (fig >= 0) s = s.slice(s.indexOf('>', fig) + 1);
  return plain(s).slice(-260);
}

/* natural width of a picture file in dist/ or the repository, for <img> without width="" */
const SIZE_CACHE = new Map();
function fileWidth(src, roots) {
  if (!src || /^(?:https?:)?\/\//.test(src) || /^data:/.test(src)) return 0;
  const rel = decodeURIComponent(src.split(/[?#]/)[0]).replace(/^\/+/, '');
  if (SIZE_CACHE.has(rel)) return SIZE_CACHE.get(rel);
  let w = 0;
  for (const root of roots) {
    const p = path.join(root, rel);
    try {
      const b = fs.readFileSync(p);
      if (b.slice(0, 4).toString('hex') === '89504e47') w = b.readUInt32BE(16);
      else if (/\.svg$/i.test(p)) {
        const t = b.slice(0, 2000).toString('utf8');
        const m = /<svg[^>]*?\swidth="([\d.]+)(px)?"/.exec(t) || /<svg[^>]*?viewBox="[-\d.]+[ ,]+[-\d.]+[ ,]+([\d.]+)/.exec(t);
        if (m) w = Math.round(parseFloat(m[1]));
      } else if (b[0] === 0xff && b[1] === 0xd8) {
        for (let o = 2; o < b.length - 9;) {
          if (b[o] !== 0xff) break;
          const mk = b[o + 1], len = b.readUInt16BE(o + 2);
          if (mk >= 0xc0 && mk <= 0xcf && mk !== 0xc4 && mk !== 0xc8 && mk !== 0xcc) { w = b.readUInt16BE(o + 7); break; }
          o += 2 + len;
        }
      } else if (b.slice(0, 4).toString() === 'RIFF' && b.slice(8, 12).toString() === 'WEBP') {
        const k = b.slice(12, 16).toString();
        if (k === 'VP8X') w = 1 + b.readUIntLE(24, 3);
        else if (k === 'VP8 ') w = b.readUInt16LE(26) & 0x3fff;
        else if (k === 'VP8L') w = 1 + (((b[22] & 0x3f) << 8) | b[21]);
      }
      if (w) break;
    } catch { /* not here */ }
  }
  SIZE_CACHE.set(rel, w);
  return w;
}

const smaller = (w) => Math.max(Math.round(w * SCALE), Math.min(Math.round(w), MIN_PX));
const attr = (tag, name) => { const m = new RegExp('\\s' + name + '=(\\\\?["\'])([^"\'\\\\]*)\\1', 'i').exec(tag); return m ? m[2] : null; };
function setAttr(tag, name, value, q) {
  const re = new RegExp('(\\s' + name + '=)(\\\\?["\'])[^"\'\\\\]*\\2', 'i');
  if (re.test(tag)) return tag.replace(re, (m, a, qq) => a + qq + value + qq);
  return tag.replace(/^<(\w+)/, '<$1 ' + name + '=' + q + value + q);
}
function addClass(tag, cls, q) {
  const c = attr(tag, 'class');
  return c != null ? setAttr(tag, 'class', (c + ' ' + cls).trim(), q) : tag.replace(/^<(\w+)/, '<$1 class=' + q + cls + q);
}

/* The new width goes in a CSS variable that assets/style.css uses on screen only (some pages set img { width: auto }, which
   would ignore width=""); print keeps the old size. */
function shown(tag, nw, q) {
  const st = attr(tag, 'style');
  tag = st != null ? setAttr(tag, 'style', st.replace(/;?\s*$/, '') + (st.trim() ? ';' : '') + '--lm-w:' + nw + 'px', q) : tag.replace(/^<(\w+)/, '<$1 style=' + q + '--lm-w:' + nw + 'px' + q);
  return addClass(tag, 'lm-fn', q);
}

/* html: a page, or one string of a question. opts.cue: the question's words already name a graph or a variation table
   (for an answer option that is only a picture). opts.roots: folders to look in for picture files. */
function markHtml(html, opts) {
  if (typeof html !== 'string' || !/<(?:img|svg|table)\b/i.test(html)) return html;
  opts = opts || {};
  const roots = opts.roots || [];
  let out = html;

  // 1. variation tables typed as tables
  out = out.replace(/<table\b[^>]*>(?:(?!<\/?table\b)[\s\S])*<\/table>/gi, (t) => {
    if (!ARROW.test(t)) return t;
    const open = /^<table\b[^>]*>/i.exec(t)[0];
    if (/\blm-bbt\b/.test(open)) return t;
    const q = /=\\"/.test(t) ? '\\"' : '"';
    return addClass(open, 'lm-bbt', q) + t.slice(open.length);
  });

  // 2. pictures: <img> and inline <svg> (not the :::graph pictures, which are drawn small already, nor KaTeX's own svg)
  out = out.replace(/<img\b[^>]*>|<svg\b[^>]*>/gi, (tag, at, whole) => {
    if (/\blm-fn\b|\bfsvg\b/.test(tag)) return tag;
    const isSvg = /^<svg/i.test(tag);
    if (isSvg && !/\swidth=/.test(tag)) return tag;        // icons and KaTeX pieces size themselves with CSS
    const words = before(whole, at) + ' ' + (attr(tag, 'alt') || '') + ' ' + (attr(tag, 'aria-label') || '');
    if (!(CUE.test(words) || (opts.cue && !plain(whole.slice(Math.max(0, at - 300), at)).trim()))) return tag;
    const q = /=\\"/.test(tag) ? '\\"' : '"';
    const wv = attr(tag, 'width'), hv = attr(tag, 'height');
    if (isSvg) {
      const w = /^([\d.]+)(px|pt)?$/.exec(wv || ''), h = /^([\d.]+)(px|pt)?$/.exec(hv || '');
      if (!w) return tag;
      const px = parseFloat(w[1]) * (w[2] === 'pt' ? 4 / 3 : 1);
      const nw = smaller(px);
      if (nw >= px * 0.999) return tag;                    // small already (an icon): left as it is
      if (!/viewBox=/i.test(tag) && h) tag = setAttr(tag, 'viewBox', '0 0 ' + parseFloat(w[1]) + ' ' + parseFloat(h[1]), q);
      return shown(tag, nw, q);
    }
    let w = wv && /^\d+(\.\d+)?$/.test(wv) ? parseFloat(wv) : 0;
    if (!w) w = fileWidth(attr(tag, 'src'), roots);
    if (!w) return tag;
    const nw = smaller(w);
    if (nw >= w) return tag;                               // small already: left as it is
    return shown(tag, nw, q);
  });
  return out;
}

/* every string in a JSON value (the question bank parts and other data drawn in the browser) */
function markJson(value, opts) {
  if (typeof value === 'string') return markHtml(value, opts);
  if (Array.isArray(value)) return value.map((v) => markJson(v, opts));
  if (value && typeof value === 'object') {
    // a question: its options inherit the words of its prompt
    const words = typeof value.prompt === 'string' ? value.prompt : typeof value.q === 'string' ? value.q : '';
    const cue = opts.cue || (words && CUE.test(plain(words)));
    const o = {};
    for (const k of Object.keys(value)) o[k] = markJson(value[k], { ...opts, cue });
    return o;
  }
  return value;
}

/* Pages written without assets/style.css (the HK1 review and exam paper pages carry their own <style>) get the same rules. */
const RULES = '<style id="lm-fn-css">@media screen{img.lm-fn,svg.lm-fn{width:var(--lm-w)!important;height:auto!important}table.lm-bbt{font-size:67%}}</style>';
function withRules(page) {
  if (!/\blm-(?:fn|bbt)\b/.test(page) || /assets\/style\.css|id="lm-fn-css"/.test(page) || !/<\/head>/i.test(page)) return page;
  return page.replace(/<\/head>/i, RULES + '</head>');
}

/* dist/: every .html and .json file below dirs (default: all of it) */
function markDist(out, dirs, roots) {
  roots = [out].concat(roots || []);
  let pages = 0, data = 0;
  const walk = (d) => {
    let list;
    try { list = fs.readdirSync(d, { withFileTypes: true }); } catch { return; }
    for (const e of list) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) { if (!/^(?:vendor|pagefind|node_modules)$/.test(e.name)) walk(p); continue; }
      if (/\.html$/.test(e.name)) {
        const s = fs.readFileSync(p, 'utf8');
        if (!/<(?:img|svg|table)\b/i.test(s)) continue;
        let t = markHtml(s, { roots });
        if (t !== s) { fs.writeFileSync(p, withRules(t)); pages++; }
      } else if (/\.json$/.test(e.name) && !/manifest|sitemap/.test(e.name)) {
        const s = fs.readFileSync(p, 'utf8');
        if (!/<(?:img|svg|table)\b|\\nearrow|\\searrow/i.test(s)) continue;
        let v;
        try { v = JSON.parse(s); } catch { continue; }
        const t = JSON.stringify(markJson(v, { roots }));
        if (t !== JSON.stringify(v)) { fs.writeFileSync(p, t); data++; }
      }
    }
  };
  (dirs && dirs.length ? dirs.map((d) => path.join(out, d)) : [out]).forEach(walk);
  return { pages, data };
}

module.exports = { markHtml, markJson, markDist, withRules, CUE, SCALE, MIN_PX };
