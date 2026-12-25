'use strict';

/*
 * Lemonmath lesson renderer (runs at build time, in Node).
 *
 * Turns a Markdown lesson into HTML, with:
 *   - $inline$ and $$display$$ math drawn by KaTeX
 *   - ::: boxes (definition, theorem, example, note, tip, warning, practice, solution; answer = "check yourself" box with a typed answer)
 *   - ids on ## and ### headings, plus a list of the ## headings for a table of contents
 *
 * Order matters:
 *   1. Hide code, then math, behind placeholders so Markdown cannot mangle _ * \ | in formulas.
 *   2. Split out ::: boxes and run Markdown on each part.
 *   3. Add heading ids, then put the formulas back, drawn by KaTeX.
 */

const OPEN = '⟦';        // ⟦
const CLOSE = '⟧';       // ⟧
const CODE_OPEN = '⟪';   // ⟪
const CODE_CLOSE = '⟫';  // ⟫

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const figures = require('./figures.js');
const { stackFractions } = require('./plain-fractions.js');
const documentParts = require('../assets/document-parts.js');
const { lmTex } = require('../assets/tex-style.js');

const KINDS = {
  en: { definition: 'Definition', theorem: 'Theorem', example: 'Example', note: 'Note', tip: 'Tip', warning: 'Watch out', practice: 'Practice', goals: 'Learning goals', terms: 'Key terms', game: '5-minute game with a grown-up' },
  vi: { definition: 'Định nghĩa', theorem: 'Định lí', example: 'Ví dụ', note: 'Ghi chú', tip: 'Mẹo', warning: 'Chú ý', practice: 'Luyện tập', goals: 'Mục tiêu bài học', terms: 'Thuật ngữ', game: 'Trò chơi 5 phút với bố mẹ' }
};
// Grades 1–5 (opts.young): a primary pupil remembers a rule, so the "theorem" box gets an everyday name (16/12/2026).
const YOUNG_KINDS = { en: { theorem: 'Remember' }, vi: { theorem: 'Em ghi nhớ' } };
const SOLUTION = { en: 'Show solution', vi: 'Xem lời giải' };
// :::rubric (23/12/2026, AP free response): one line per point, "part | what earns the point | how it is usually lost",
// optional last line "> links to review". :::compare: "::lose" / "::earn" / "::why", a losing answer beside a full-mark one.
const RUBRIC = {
  en: { sum: (n) => 'Score this question: ' + n + ' points', lead: 'Tick a point only when your paper already shows it.', part: 'Part', lose: 'Often lost:', review: 'Review:', apx: 'Points for question' },
  vi: { sum: (n) => 'Tự chấm câu này: ' + n + ' điểm', lead: 'Chỉ tích một điểm khi bài làm trên giấy đã có đúng điều đó.', part: 'Ý', lose: 'Hay mất điểm:', review: 'Ôn lại:', apx: 'Thang điểm câu' }
};
const COMPARE = { en: { lose: 'Loses the point', earn: 'Earns the point', why: 'Why?' }, vi: { lose: 'Bài mất điểm', earn: 'Bài được điểm', why: 'Vì sao?' } };
const WARMUP = { en: { kind: 'Warm-up', sub: (n) => n + ' quick questions, about 30 seconds each', show: 'Show answer' }, vi: { kind: 'Khởi động', sub: (n) => n + ' câu nhanh, mỗi câu khoảng 30 giây', show: 'Xem đáp án' } };
const GUESS = { en: { kind: 'Quick guess', sub: '30 seconds, no working out', reveal: 'Made your guess? See what happens' }, vi: { kind: 'Đoán nhanh', sub: '30 giây, chưa cần tính', reveal: 'Đoán xong rồi? Bấm xem' } };
// ":::quiz kids" (N1/N7, Đợt 2, 16/12/2026): 3–5 picture or number questions for grades 1–5, in the order written, 1 point each.
const KIDS_QZ = { en: { kind: 'Check yourself', note: (n) => n + ' short questions. Pick a picture or type a number, then press the button.', submit: 'Check my answers' },
  vi: { kind: 'Em tự kiểm tra', note: (n) => 'Có ' + n + ' câu ngắn. Em chọn hình đúng hoặc điền số, rồi bấm nút bên dưới nhé.', submit: 'Xem em làm đúng bao nhiêu câu' } };
// ":::objects caption" + lines "<emoji> <per group> <groups>": real things drawn in groups (N1, Đợt 2), e.g. "🥚 6 3" = 3 boxes of 6 eggs.
function objectsBox(title, body, esc) {
  const rows = body.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
    const m = /^(\S+)\s+(\d{1,2})(?:\s+(\d{1,2}))?$/u.exec(l);
    if (!m) throw new Error(':::objects: dòng "' + l + '" phải có dạng "<hình> <số trong mỗi nhóm> [số nhóm]", ví dụ "🥚 6 3"');
    const per = +m[2], n = +(m[3] || 1);
    if (per < 1 || per > 20 || n < 1 || n > 12) throw new Error(':::objects: "' + l + '": mỗi nhóm 1–20 vật, 1–12 nhóm');
    return '<span class="obj-row">' + Array.from({ length: n }, () => '<span class="obj-g">' + m[1].repeat(per) + '</span>').join('') + '</span>';
  });
  return '<figure class="objects" role="img" aria-label="' + esc(title) + '">' + rows.join('') + (title ? '<figcaption>' + esc(title) + '</figcaption>' : '') + '</figure>';
}
const APPENDIX = { en: 'Solutions and answers', vi: 'Lời giải và đáp án', note: {
  // Lời nhắc tự làm trước: đổi câu theo từng bài để không lặp một khuôn (bộ chỉ dẫn văn phong, cặp 3 và 8).
  en: ['Work through each problem on your own scratch paper first; even a rough attempt makes the solution below click much faster.',
    'Give each one an honest try before peeking at the solution; getting stuck for a minute is part of how the idea settles in.',
    'Before you read a solution, jot down the first few lines of your own attempt and see how far your idea carries you.'],
  vi: ['Trước khi mở lời giải, bạn thử tự viết ra vài dòng nháp đầu tiên xem ý tưởng của mình đi được tới đâu nhé.',
    'Dù chưa chắc chắn hết các bước, việc tự nghĩ qua bài một lần vẫn giúp lời giải dưới đây dễ nhớ hơn nhiều.',
    'Bạn cứ thong thả giải trên giấy nháp trước; một lần loay hoay thật sự sẽ làm lời giải sau đó sáng ra hơn hẳn.'],
  young: ['Em thử tự giải trên giấy nháp trước một chút, rồi mình cùng mở ra so xem có giống nhau không nhé.',
    'Em làm thử từng bài trên giấy nháp trước nhé. Làm xong, em mở lời giải ra so lại từng bước.',
    'Chưa cần đúng ngay đâu em. Em cứ tự làm trước, rồi đối chiếu với lời giải ở đây.'] }, quiz: { en: 'Mini test: answers', vi: 'Kiểm tra mini: đáp án' } };
const EXERCISE = { en: 'Exercise', vi: 'Bài' };
const HINTS = { en: 'What you need and how to start', vi: 'Kiến thức và gợi ý cách làm' };
// :::answer — a question the reader answers by typing an expression; the page checks it (assets/answer.js, MathLive optional)
const ANSWER = {
  en: { kind: 'Check yourself', check: 'Check', ph: 'Type your answer, e.g. (x - 3)/3', kb: '⌨ Maths keyboard', label: 'Your answer', key: 'Answer' },
  vi: { kind: 'Tự kiểm tra', check: 'Kiểm tra', ph: 'Gõ đáp án, ví dụ (x - 3)/3', kb: '⌨ Bàn phím toán', label: 'Đáp án của bạn', key: 'Đáp án' }
};
const LMX = require('../assets/tools/expr.js');
const QZ = {
  vi: { kind: 'Kiểm tra mini', examKind: 'Đề luyện thi', parts: ['Phần I. Trắc nghiệm nhiều phương án lựa chọn', 'Phần II. Trắc nghiệm đúng sai', 'Phần III. Trắc nghiệm trả lời ngắn'],
    q: 'Câu', T: 'Đúng', F: 'Sai', claim: 'Ý', answer: 'Đáp án', submit: 'Nộp bài và chấm điểm', retry: 'Làm lại', keys: 'Xem đáp án và giải thích',
    saPh: 'Nhập đáp số', noteTest: 'Mỗi câu đúng được 1 điểm, câu sai không bị trừ điểm. Hãy bấm giờ như thi thật rồi mới nộp bài.', note: 'Chấm như đề thi tốt nghiệp THPT: Phần I mỗi câu 0,25 điểm; Phần II mỗi câu tối đa 1 điểm (đúng 1, 2, 3, 4 ý được 0,1; 0,25; 0,5; 1 điểm); Phần III mỗi câu 0,5 điểm.' },
  en: { kind: 'Mini test', examKind: 'Practice paper', parts: ['Part I. Multiple choice', 'Part II. True or false', 'Part III. Short answer'],
    q: 'Question', T: 'True', F: 'False', claim: 'Statement', answer: 'Answer', submit: 'Submit and mark', retry: 'Try again', keys: 'Show answers and explanations',
    saPh: 'Type your answer', noteTest: 'One mark per correct answer and no penalty for wrong answers. Time yourself as in the real exam before you submit.', note: 'Marked like the Vietnamese graduation exam: Part I 0.25 points per question; Part II up to 1 point per question (1, 2, 3, 4 correct statements give 0.1, 0.25, 0.5, 1 point); Part III 0.5 points per question.' }
};

/*
 * Marking note for a practice quiz (13/12/2026): name only the parts the quiz has, so a grade 3 chapter test made of
 * multiple-choice questions no longer talks about Part II and Part III, and say the score is shown out of 10.
 */
function quizNote(L, items, review) {
  const vi = L.q === 'Câu';
  const types = new Set(items.map((i) => i.type));
  if (review) {
    const weights = [];
    if (types.has('mc')) weights.push(vi ? 'mỗi câu nhiều lựa chọn đúng được 0,25 điểm' : '0.25 points per correct multiple-choice answer');
    if (types.has('tf')) weights.push(vi ? 'mỗi câu đúng sai có 1, 2, 3 hoặc 4 ý đúng lần lượt được 0,1 / 0,25 / 0,5 / 1 điểm' : '1, 2, 3 or 4 correct statements in a true/false question earn 0.1, 0.25, 0.5 or 1 point respectively');
    if (types.has('sa')) weights.push(vi ? 'mỗi câu trả lời ngắn đúng được 0,5 điểm' : '0.5 points per correct short answer');
    return (vi ? 'Bài kiểm tra được chấm trên thang 10. Trước khi quy đổi, ' : 'Your score is out of 10. Before scaling, you earn ') + weights.join('; ') + '.';
  }
  if (types.size <= 1) return vi ? 'Mỗi câu đúng được điểm như nhau, câu sai không bị trừ điểm. Điểm được quy ra thang 10.' : 'Every correct answer counts the same and wrong answers lose nothing. Your score is shown out of 10.';
  return (vi ? 'Chấm như đề thi tốt nghiệp THPT: ' : 'Marked like the Vietnamese graduation exam: ') + paperNote(L, items).replace(/^[^:]*: /, '').replace(/\.$/, '') + (vi ? '. Điểm được quy ra thang 10.' : '. Your score is shown out of 10.');
}

/* Marking note for a real paper: only the parts it actually has. */
function paperNote(L, items) {
  const has = (t) => items.some((i) => i.type === t);
  const vi = L.q === 'Câu';
  const bits = [];
  if (has('mc')) bits.push(vi ? 'Phần I mỗi câu 0,25 điểm' : 'Part I 0.25 points per question');
  if (has('tf')) bits.push(vi ? 'Phần II mỗi câu tối đa 1 điểm (đúng 1, 2, 3, 4 ý được 0,1; 0,25; 0,5; 1 điểm)' : 'Part II up to 1 point per question (1, 2, 3, 4 correct statements give 0.1, 0.25, 0.5, 1 point)');
  if (has('sa')) bits.push(vi ? 'Phần III mỗi câu 0,5 điểm' : 'Part III 0.5 points per question');
  return (vi ? 'Cách chấm phần trắc nghiệm: ' : 'How the objective part is marked: ') + bits.join('; ') + '.';
}

/*
 * :::quiz body -> [{type: 'mc'|'tf'|'sa', q, opts: [], key, expl, lv}]
 * Optional cognitive level (Chương trình GDPT 2018) after the type: "::mc VD", "::sa TH",
 * and one level per statement for true/false: "::tf NB TH VD VDC". lv = [] when untagged.
 */
const LEVELS = ['NB', 'TH', 'VD', 'VDC'];
function parseQuiz(body) {
  const items = [];
  const parts = body.split(/^::(mc|tf|sa)((?:[ \t]+(?:NB|TH|VD|VDC))*)[ \t]*$/m);
  for (let k = 1; k < parts.length; k += 3) {
    const type = parts[k];
    const lv = parts[k + 1].trim() ? parts[k + 1].trim().split(/\s+/) : [];
    const blk = parts[k + 2];
    const km = /^::key[ \t]+(.+)$/m.exec(blk);
    const main = km ? blk.slice(0, km.index) : blk;
    const expl = km ? blk.slice(km.index + km[0].length).trim() : '';
    const optRe = type === 'mc' ? /^([A-D])\.[ \t]+(.*)$/ : type === 'tf' ? /^([a-d])\)[ \t]+(.*)$/ : null;
    const q = [], opts = [];
    main.split('\n').forEach((line) => { const m = optRe && optRe.exec(line.trim()); if (m) opts.push(m[2]); else if (!opts.length) q.push(line); else opts[opts.length - 1] += ' ' + line.trim(); });
    let key = km ? km[1].trim() : '';
    if (type === 'tf') key = key.toUpperCase().replace(/Đ/g, 'T').replace(/S/g, 'F').replace(/[^TF]/g, '');
    if (type === 'mc') key = key.toUpperCase().replace(/[^A-D]/g, '');
    items.push({ type, q: q.join('\n').trim(), opts, key, expl, lv });
  }
  return items;
}
/*
 * Multiple-choice layout like the Vietnamese national exam paper (đề THPT):
 * short options on one row (4 columns), medium options 2 per row, long options one per line.
 * Width is estimated from the raw text: $math$ or ⟦Mn⟧ placeholders count by their visible size.
 */
let MATH_STORE = [];
let PAPER = false; // true while rendering a real exam paper (type: paper)
function texWidth(tex) {
  let t = lmTex(String(tex)); // measured as printed: (2x-1)/(x-1) is a stacked fraction (assets/tex-style.js)
  for (let k = 0; k < 3; k++) t = t.replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, (m, a, b) => (a.length > b.length ? a : b));
  return t.replace(/\\(left|right|displaystyle|,|;|!|quad)/g, '')
    .replace(/\\(sin|cos|tan|cot|log|ln|lim|sqrt|max|min)\b/g, (m, w) => w)
    .replace(/\\[a-zA-Z]+/g, 'x').replace(/[+\-=<>]|\\le|\\ge/g, '##').replace(/[{}\s^_]/g, '').length;
}
function optWidth(o) {
  return String(o)
    .replace(/⟦M(\d+)⟧/g, (m, i) => 'x'.repeat(texWidth((MATH_STORE[+i] || {}).tex || 'xx')))
    .replace(/\$([^$]+)\$/g, (m, t) => 'x'.repeat(texWidth(t)))
    .replace(/[*_`]/g, '').trim().length;
}
function optCols(opts) {
  const w = Math.max(0, ...opts.map(optWidth));
  return w <= 15 ? 4 : w <= 34 ? 2 : 1;
}

/*
 * Short answers of the English-language packs (24/12/2026): '::key 17/2 | 8.5' lists every accepted way to write the
 * number; a fraction is allowed (shown stacked, like every other fraction). SA_KEY: what one spelling may look like.
 */
const SA_KEY = /^-?\d+(?:[.,]\d+)?(?:\/\d+)?$/;
function saText(key, lang) {
  return key.split(/\s*\|\s*/).join(lang === 'vi' ? ' hoặc ' : ' or ');
}

const TERMS_HEAD = { en: ['English', 'Tiếng Việt'], vi: ['Tiếng Việt', 'English'] };

const CODE_RE = /(```[\s\S]*?```|~~~[\s\S]*?~~~|`[^`\n]+`)/g;

function slugify(s) {
  return String(s)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Display math may span lines. Inline math stays on one line and usually has
// no padding inside the delimiters. A closing $ followed by a digit is treated as money;
// \$ inside a formula is a dollar sign.
function hideMath(text, store, paddedInlineMath) {
  text = text.replace(/\$\$([\s\S]+?)\$\$/g, (m, tex) => {
    store.push({ tex: tex.trim(), display: true });
    return OPEN + 'M' + (store.length - 1) + CLOSE;
  });
  const inlineMath = paddedInlineMath
    ? /(^|[^\\$])\$[^\S\n]*((?:\\\$|[^\s$])(?:(?:\\\$|[^$\n])*?(?:\\\$|[^\s$]))?)[^\S\n]*(?<!\\)\$(?!\d)/g
    : /(^|[^\\$])\$((?:\\\$|[^\s$])(?:(?:\\\$|[^$\n])*(?:\\\$|[^\s$]))?)(?<!\\)\$(?!\d)/g;
  text = text.replace(inlineMath, (m, pre, tex) => {
    store.push({ tex, display: false });
    return pre + OPEN + 'M' + (store.length - 1) + CLOSE;
  });
  return text;
}

// True/false explanation "… a) Đúng: … b) Sai: … c) …" -> one paragraph per statement, letter in bold.
// Only when the letters appear in order (a, b, c, d; at least b and c) after a full stop, semicolon, colon or at the start;
// text inside $…$ is never touched.
function splitTfParts(md) {
  const segs = String(md).split(/(\$[^$\n]*\$)/);
  const hits = [];
  segs.forEach((seg, k) => {
    if (k % 2) return;
    const re = /(^|[.;:]\s+|\n)([a-d])\)[ \t]+/g;
    let m;
    while ((m = re.exec(seg))) {
      if (!m[1] && (k > 0 || m.index > 0)) continue;
      hits.push({ k, at: m.index, len: m[0].length, lead: m[1], l: m[2] });
    }
  });
  const letters = hits.map((h) => h.l).join('');
  if (!/b/.test(letters) || !/c/.test(letters) || letters !== [...new Set(letters)].sort().join('')) return md;
  for (let j = hits.length - 1; j >= 0; j--) {
    const h = hits[j], seg = segs[h.k];
    const lead = h.lead.replace(/\s+$/, '');
    segs[h.k] = seg.slice(0, h.at) + lead + (h.at === 0 && h.k === 0 && !lead ? '' : '\n\n') + '**' + h.l + ')** ' + seg.slice(h.at + h.len);
  }
  return segs.join('');
}

function blocks(text, parse, restoreCode, warn, lang, uid, opts) {
  const words = parse.words;
  const re = /^:::([a-z]+)[ \t]*([^\n]*)\n([\s\S]*?)^:::[ \t]*$/gm;
  const writtenCount = PAPER ? (text.match(/^:::exercise\b/gm) || []).length : 0;
  let out = '';
  let last = 0;
  let m;
  const foldAll = /^:::rubric\b/m.test(text); // a free-response exam: hints stay closed until asked for
  let exNo = 0, egNo = 0, qzNo = 0, anNo = 0, apx = '';
  while ((m = re.exec(text))) {
    out += parse(text.slice(last, m.index));
    let type = m[1];
    const rawTitle = restoreCode(m[2].trim());
    const retry = type === 'quiz' && rawTitle === 'retry';
    const title = retry ? 'test' : rawTitle;
    const body = m[3];
    if (type === 'solution') {
      out += '<details class="box box-solution"><summary>' + esc(title || SOLUTION[lang]) +
        '</summary><div class="box-body">' + parse(body) + '</div></details>';
    } else if (type === 'graph' || type === 'diagram') {
      const raw = restoreCode(body);
      try {
        out += figures[type](raw, { cls: 'fig-' + type, uid: uid.n++, lang, caption: !!title, captionHtml: parse(title).replace(/^<p>|<\/p>\s*$/g, '') });
      } catch (e) {
        throw new Error(':::' + type + ': ' + e.message);
      }
    } else if (type === 'answer') {
      // :::answer [title]  question  ::key <expression>  [::tol 0.01]  [::simplest]  [::solution  worked solution]  :::
      anNo++;
      const A = ANSWER[lang];
      let q = '', key = '', tol = '', simplest = false, sol = '', inSol = false;
      body.split('\n').forEach((l) => {
        const k = /^::(key|tol|simplest|solution)[ \t]*(.*)$/.exec(l);
        if (k && k[1] === 'key') key = k[2].trim();
        else if (k && k[1] === 'tol') tol = k[2].trim().replace(',', '.');
        else if (k && k[1] === 'simplest') simplest = true;
        else if (k && k[1] === 'solution') inSol = true;
        else if (inSol) sol += l + '\n'; else q += l + '\n';
      });
      if (!key) throw new Error(':::answer số ' + anNo + ' thiếu dòng "::key <đáp án>"');
      try { LMX.compile(key, { decimalComma: true }); } catch (e) {
        try { LMX.compile(key); } catch (e2) { throw new Error(':::answer số ' + anNo + ': không đọc được đáp án "' + key + '" (' + e2.message + ')'); }
      }
      if (tol && !(parseFloat(tol) > 0)) throw new Error(':::answer số ' + anNo + ': ::tol phải là số dương');
      const id = 'an-' + anNo;
      out += '<section class="box box-answer" id="' + id + '" data-key="' + esc(key) + '"' + (tol ? ' data-tol="' + esc(tol) + '"' : '') + (simplest ? ' data-simplest' : '') + '><div class="box-title"><span class="box-kind">' + A.kind + '</span>' + (title ? ' ' + words(title) : '') + '</div><div class="box-body">' +
        '<div class="an-q">' + parse(q) + '</div>' +
        '<form class="an-form" novalidate><label class="sr" for="' + id + '-in">' + A.label + '</label><span class="an-field"><input type="text" id="' + id + '-in" class="an-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + esc(A.ph) + '"></span>' +
        '<button type="submit" class="btn an-check">' + A.check + '</button><button type="button" class="btn btn-outline an-kb" hidden>' + A.kb + '</button></form>' +
        '<p class="an-msg" aria-live="polite"></p>' +
        (sol.trim() ? '<details class="ex-sol"><summary>' + SOLUTION[lang] + '</summary><div class="ex-sol-b">' + parse(sol) + '</div></details>' : '') +
        '<div class="ex-write" aria-hidden="true"></div></div></section>';
      apx += '<div class="pa-item"><b>' + A.kind + ' ' + anNo + '.</b> ' + A.key + ': ' + words(key) + '.' + (sol.trim() ? parse(sol) : '') + '</div>';
    } else if (type === 'story') {
      out += '<details class="box box-story"><summary>' + (lang === 'vi' ? 'Câu chuyện toán học' : 'A story from maths') +
        '</summary><div class="box-body">' + parse(body) + '</div></details>';
    } else if (type === 'why') {
      out += '<aside class="box box-why prose"><h2>' + (lang === 'vi' ? 'Toán để làm gì?' : 'What is this for?') + '</h2>' + parse(body) + '</aside>';
    } else if (type === 'quiz') {
      qzNo++;
      // Short A/B practice uses the ordinary quiz, notebook and one-mark scoring.
      const L = retry ? { ...QZ[lang],
        examKind: lang === 'vi' ? 'Luyện nhanh' : 'Quick practice',
        noteTest: lang === 'vi' ? 'Làm cả hai câu rồi xem lời giải. Mỗi câu đúng được một điểm.' : 'Try both questions before checking the solutions. One point per correct answer.'
      } : QZ[lang];
      const items = parseQuiz(body);
      // '::from 30' before the first question: Part B of a practice paper goes on counting from Part A (24/12/2026)
      const first = Number((/^::from[ \t]+(\d+)[ \t]*$/m.exec(body.split(/^::(?:mc|tf|sa)\b/m)[0]) || [])[1] || 1);
      const saShown = (key) => (/[|/]/.test(key) ? words(saText(key, lang)) : esc(key));
      const inl = (md) => { const h = parse(md).trim(); return /^<p>[\s\S]*<\/p>$/.test(h) && h.indexOf('<p>', 1) === -1 ? h.slice(3, -4) : h; };
      let n = 0, html = '', keys = '';
      // international practice tests (":::quiz test") keep the questions in the order written, numbered 1, 2, 3 …
      const kids = title === 'kids', K = KIDS_QZ[lang];
      const groups = title === 'test' || kids ? [['all', -1]] : [['mc', 0], ['tf', 1], ['sa', 2]];
      let position = 0;
      groups.forEach(([g, pi]) => {
        const list = g === 'all' ? items : items.filter((it) => it.type === g);
        if (!list.length) return;
        const partIndex = opts.chapterReview ? position++ : pi;
        html += '<div class="qz-part">' + (pi >= 0 ? documentParts.heading(lang, g, list.length, undefined, partIndex) : '');
        list.forEach((it, j) => {
          const t = it.type;
          n++;
          const name = (opts.quizPrefix || '') + 'qz' + qzNo + '-' + n;
          html += '<div class="qz-item" data-type="' + t + '" data-key="' + esc(t === 'sa' ? it.key.replace(',', '.') : it.key) + '"' + (it.lv && it.lv.length ? ' data-lv="' + esc(it.lv.join(' ')) + '"' : '') + '><div class="qz-q"><b>' + L.q + ' ' + (j + first) + '.</b> ' + inl(it.q) + '</div>';
          if (t === 'mc') html += '<ul class="qz-opts cols-' + optCols(it.opts) + '">' + it.opts.map((o, i) => {
            const c = 'ABCD'[i];
            // Each space in a picture answer separates two boxes, trays, etc.
            const value = o.replace(/\.\s*$/, '').trimEnd();
            const pictures = /^(?:\p{Extended_Pictographic}\uFE0F?)+(?: +(?:\p{Extended_Pictographic}\uFE0F?)+)*$/u.test(value);
            const answer = pictures ? value.split(/ +/).map(group => '<span class="qz-group">' + esc(group) + '</span>').join(' ') : inl(value);
            return '<li><label><input type="radio" name="' + name + '" value="' + c + '"> <b>' + c + '.</b> ' +
              '<span class="qz-option">' + answer + '</span></label></li>';
          }).join('') + '</ul>';
          if (t === 'tf') html += '<table class="qz-tf"><tbody>' + it.opts.map((o, i) => { const c = 'abcd'[i]; return '<tr><td><b>' + c + ')</b> ' + inl(o) + '</td><td><label><input type="radio" name="' + name + c + '" value="T"> ' + L.T + '</label></td><td><label><input type="radio" name="' + name + c + '" value="F"> ' + L.F + '</label></td></tr>'; }).join('') + '</tbody></table>';
          if (t === 'sa') html += '<p class="qz-sa"><input type="text" inputmode="' + (opts.pack ? 'text' : 'decimal') + '" autocomplete="off" maxlength="8" placeholder="' + L.saPh + '" aria-label="' + L.answer + '"><span class="qz-boxes" aria-hidden="true"><i></i><i></i><i></i><i></i></span></p>';
          html += '<div class="qz-expl" hidden><b>' + L.answer + ': ' + esc(t === 'tf' ? it.key.split('').map((x, i) => 'abcd'[i] + ') ' + (x === 'T' ? L.T : L.F)).join('; ') : '').concat(t === 'tf' ? '' : t === 'sa' ? saShown(it.key) : esc(it.key)) + '.</b> ' + parse(t === 'tf' ? splitTfParts(it.expl) : it.expl) + '</div></div>';
          keys += '<li><b>' + (pi >= 0 ? L.parts[partIndex].split('.')[0] + ', ' + L.q.toLowerCase() : L.q) + ' ' + (j + first) + ':</b> ' + (t === 'sa' ? saShown(it.key) : esc(t === 'tf' ? it.key.split('').map((x, i) => 'abcd'[i] + ') ' + (x === 'T' ? L.T : L.F)).join('; ') : it.key)) + '. ' + inl(it.expl) + '</li>';
        });
        html += '</div>';
      });
      const heading = opts.extraQuiz ? '' : '<div class="box-title"><span class="box-kind">' + (kids ? K.kind : title === 'exam' || title === 'test' ? L.examKind : L.kind) + '</span>' + (title && title !== 'exam' && title !== 'test' && title !== 'ready' && !kids ? ' ' + words(title) : '') + '</div>';
      out += '<section class="box box-quiz' + (kids ? ' qz-kids' : '') + '" data-quiz' + (['Tìm lỗi sai', 'Spot the mistake'].includes(title) ? ' data-spot' : '') + (opts.chapterReview ? ' data-chapter-review' : '') + (title === 'test' || kids ? ' data-count' : '') + (PAPER ? ' data-paper' : '') + '>' + heading + '<div class="box-body">' +
        '<p class="qz-note">' + (kids ? K.note(items.length) : title === 'test' ? L.noteTest : PAPER || opts.extraQuiz ? paperNote(L, items) : quizNote(L, items, opts.chapterReview)) + '</p>' + html +
        '<p class="qz-actions"><button type="button" class="btn qz-submit" hidden>' + (kids ? K.submit : L.submit) + '</button> <button type="button" class="btn btn-outline qz-retry" hidden>' + L.retry + '</button> <span class="qz-score" aria-live="polite"></span></p>' +
        '<details class="qz-keys"><summary>' + L.keys + '</summary><ol>' + keys + '</ol></details></div></section>';
      if (!opts.extraQuiz) apx += '<h3>' + (title === 'exam' || title === 'test' ? L.keys : APPENDIX.quiz[lang]) + '</h3><ol class="pa-keys">' + keys + '</ol>';
    } else if (type === 'exercise') {
      // :::exercise [title]  statement  ::hint  knowledge + steps  ::solution  worked solution  :::
      exNo++;
      if (PAPER && exNo === 1) out += documentParts.heading(lang, 'tl', writtenCount);
      const parts = body.split(/^::(hint|solution)[ \t]*$/m);
      let q = parts[0], hint = '', sol = '';
      for (let k = 1; k < parts.length; k += 2) { if (parts[k] === 'hint') hint = parts[k + 1]; else sol = parts[k + 1]; }
      if (!sol.trim()) warn('bài tập số ' + exNo + ' (:::exercise) thiếu phần ::solution');
      if (!hint.trim() && !PAPER && !opts.pack) warn('bài tập số ' + exNo + ' (:::exercise) thiếu phần ::hint (kiến thức và gợi ý các bước)');
      const pm = /\(\s*(\d+(?:[.,]\d+)?)\s*(?:điểm|points?|marks?)\s*\)/i.exec(title);
      const pts = pm ? pm[1].replace(',', '.') : '';
      out += '<section class="box box-exercise' + (PAPER ? ' paper-q' : '') + '" id="ex-' + exNo + '"' + (pts ? ' data-pts="' + pts + '"' : '') + '><div class="box-title">' + (PAPER && title ? '<span class="box-kind">' + esc(title) + '</span>' : '<span class="box-kind">' + EXERCISE[lang] + ' ' + exNo + '</span>' + (title ? ' ' + words(title) : '')) +
        '</div><div class="box-body"><div class="ex-q">' + parse(q) + '</div>' +
        (hint.trim() && (opts.foldHints || foldAll) ? '<details class="ex-sol folded-hint"><summary>' + (lang === 'vi' ? 'Gợi ý' : 'Hint') + '</summary><div class="ex-hint">' + parse(hint) + '</div></details>' :
          hint.trim() ? '<div class="ex-hint"><div class="ex-hint-t">' + HINTS[lang] + '</div>' + parse(hint) + '</div>' : '') +
        (sol.trim() ? '<details class="ex-sol"><summary>' + SOLUTION[lang] + '</summary><div class="ex-sol-b">' + parse(sol) + '</div></details>' : '') +
        '<div class="ex-write" aria-hidden="true"></div></div></section>';
      if (sol.trim()) apx += '<div class="pa-item"><b>' + (PAPER && title ? esc(title) : EXERCISE[lang] + ' ' + exNo) + '.</b>' + parse(sol) + '</div>';
    } else if (type === 'rubric') {
      const R = RUBRIC[lang];
      const bare = (t) => parse(t).replace(/^<p>|<\/p>\s*$/g, '').trim();
      const rows = [], review = [];
      body.split('\n').map((l) => l.trim()).filter(Boolean).forEach((l) => {
        if (/^>\s*/.test(l)) { review.push(l.replace(/^>\s*/, '')); return; }
        const c = l.split(/\s+\|\s+/);
        if (c.length < 2 || c.length > 3) throw new Error(':::rubric: dòng phải có dạng "ý | được điểm khi | hay mất điểm": "' + l + '"');
        rows.push(c);
      });
      const li = (c, i, box) => '<li>' + (box ? '<label><input type="checkbox" autocomplete="off"> ' : '☐ ') + '<b class="rb-p">P' + (i + 1) + (c[0] === '-' ? '' : ' · ' + R.part + ' ' + esc(c[0])) + '</b> <span class="rb-t">' + bare(c[1]) + '</span>' + (box ? '</label>' : '') +
        (c[2] && box ? '<div class="rb-lose"><b>' + R.lose + '</b> ' + bare(c[2]) + '</div>' : '') + '</li>';
      out += '<details class="box box-rubric" data-rubric="' + rows.length + '" data-q="' + exNo + '"><summary>' + esc(title || R.sum(rows.length)) + '</summary><div class="box-body"><p class="rb-lead">' + R.lead + '</p><ol class="rb-list">' +
        rows.map((c, i) => li(c, i, true)).join('') + '</ol>' + (review.length ? '<p class="rb-review"><b>' + R.review + '</b> ' + bare(review.join(' ')) + '</p>' : '') + '</div></details>';
      apx += '<div class="pa-item"><b>' + R.apx + ' ' + exNo + '.</b><ol class="rb-print">' + rows.map((c, i) => li(c, i, false)).join('') + '</ol></div>';
    } else if (type === 'compare') {
      const C = COMPARE[lang], bits = body.split(/^::(lose|earn|why)[ \t]*$/m), P = {};
      for (let k = 1; k < bits.length; k += 2) P[bits[k]] = bits[k + 1];
      if (!P.lose || !P.earn) throw new Error(':::compare cần đủ hai phần ::lose và ::earn');
      out += '<section class="box box-compare"><div class="box-title">' + esc(title) + '</div><div class="box-body">' + (bits[0].trim() ? parse(bits[0]) : '') +
        '<div class="cmp-two"><div class="cmp-side cmp-lose"><p class="cmp-h">✗ ' + C.lose + '</p>' + parse(P.lose) + '</div><div class="cmp-side cmp-earn"><p class="cmp-h">✓ ' + C.earn + '</p>' + parse(P.earn) + '</div></div>' +
        (P.why ? '<div class="cmp-why"><p class="cmp-h">' + C.why + '</p>' + parse(P.why) + '</div>' : '') + '</div></section>';
    } else if (type === 'warmup') {
      // :::warmup  "? question" / "= answer" lines: quick recall questions before the mini test, not marked or logged (N2, Đợt 1)
      const items = [];
      body.split('\n').forEach((l) => {
        const m2 = /^([?=])\s+(.*)$/.exec(l.trim());
        if (!m2) { if (l.trim()) warn(':::warmup: dòng không bắt đầu bằng "? " hoặc "= ": "' + l.trim() + '"'); return; }
        if (m2[1] === '?') items.push({ q: m2[2], a: '' }); else if (items.length) items[items.length - 1].a += (items[items.length - 1].a ? ' ' : '') + m2[2];
      });
      items.forEach((x, i) => { if (!x.a) warn(':::warmup: câu ' + (i + 1) + ' thiếu đáp án "= …"'); });
      const one = (t) => parse(t).replace(/^<p>|<\/p>\s*$/g, '').trim();
      out += '<aside class="box box-warmup"><div class="box-title"><span class="box-kind">' + WARMUP[lang].kind + '</span> ' + words(title || WARMUP[lang].sub(items.length)) +
        '</div><div class="box-body"><ol class="wu-list">' + items.map((x) => '<li><div class="wu-q">' + one(x.q) + '</div><details class="wu-a"><summary>' + WARMUP[lang].show + '</summary><div>' + one(x.a) + '</div></details></li>').join('') + '</ol></div></aside>';
    } else if (type === 'guess') {
      // :::guess  a question to guess in 30 seconds before the lesson  ::reveal  what happens  ::: (N11, Đợt 1, 16/12/2026)
      const parts = body.split(/^::reveal[ \t]*$/m);
      if (parts.length < 2) warn(':::guess thiếu phần ::reveal');
      out += '<aside class="box box-guess"><div class="box-title"><span class="box-kind">' + GUESS[lang].kind + '</span> ' + words(title || GUESS[lang].sub) +
        '</div><div class="box-body">' + parse(parts[0]) + (parts[1] && parts[1].trim() ? '<details class="guess-r"><summary>' + GUESS[lang].reveal + '</summary><div class="guess-b">' + parse(parts.slice(1).join('')) + '</div></details>' : '') + '</div></aside>';
    } else if (type === 'objects') {
      out += objectsBox(title, body, esc);
    } else if (type === 'terms') {
      const rows = body.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
        const parts = l.replace(/^[-*]\s*/, '').split(/\s+\|\s+/);
        if (parts.length < 2) throw new Error('dòng trong :::terms phải có dạng "thuật ngữ | term": "' + l + '"');
        return '<tr><th scope="row">' + parse(parts[0]).replace(/^<p>|<\/p>\s*$/g, '').trim() + '</th><td>' + parse(parts[1]).replace(/^<p>|<\/p>\s*$/g, '').trim() + '</td>' +
          (parts[2] ? '<td>' + parse(parts.slice(2).join(' | ')).replace(/^<p>|<\/p>\s*$/g, '').trim() + '</td>' : '') + '</tr>';
      });
      const three = rows.some((r) => /<td>.*<td>/.test(r));
      out += '<aside class="box box-terms"><div class="box-title"><span class="box-kind">' + KINDS[lang].terms + '</span>' + (title ? ' ' + words(title) : '') +
        '</div><div class="box-body"><table class="terms"><thead><tr><th scope="col">' + TERMS_HEAD[lang][0] + '</th><th scope="col">' + TERMS_HEAD[lang][1] + '</th>' + (three ? '<th scope="col"></th>' : '') + '</tr></thead><tbody>' + rows.join('') + '</tbody></table></div></aside>';
    } else {
      if (!KINDS[lang][type]) {
        warn('hộp ":::' + type + '" không có trong danh sách, sẽ hiển thị như hộp note');
        type = 'note';
      }
      const example = type === 'example' ? ++egNo : 0;
      out += '<aside class="box box-' + type + '"' + (example ? ' id="example-' + example + '"' : '') + '><div class="box-title"><span class="box-kind">' +
        ((opts.young && YOUNG_KINDS[lang][type]) || KINDS[lang][type]) + (example ? ' ' + example : '') + '</span>' + (title ? ' ' + words(title) : '') +
        '</div><div class="box-body">' + parse(body) + '</div></aside>';
    }
    last = re.lastIndex;
  }
  out += parse(text.slice(last));
  // printed lessons: all solutions and answer keys gathered at the end (hidden on screen)
  if (apx) out += '<section class="print-answers" aria-hidden="true"><h2 class="pa-title">' + APPENDIX[lang] + '</h2><p class="pa-note">' + (function () { const v = APPENDIX.note[lang === 'vi' && opts && opts.young ? 'young' : lang] || APPENDIX.note.en; return v[text.length % v.length]; })() + '</p>' + apx + '</section>';
  return out;
}

function addHeadingIds(html, store, list, prefix = '') {
  const seen = {};
  const appendix = html.indexOf('<section class="print-answers"');
  return html.replace(/<h([23])(?:\s[^>]*)?>([\s\S]*?)<\/h\1>/g, (m, level, inner, offset) => {
    const plain = inner
      .replace(/⟦M(\d+)⟧/g, (x, i) => store[+i].src || ' ' + store[+i].tex.replace(/[\\{}^_$]/g, '') + ' ')
      .replace(/<[^>]+>/g, '')
      .replace(/&[a-z]+;/g, ' ');
    const base = slugify(plain) || 'section';
    seen[base] = (seen[base] || 0) + 1;
    const id = prefix + (seen[base] > 1 ? base + '-' + seen[base] : base);
    if (level === '2' && (appendix < 0 || offset < appendix)) {
      // The on-screen contents list already supplies its own numbering.
      const number = /^(\d+)\.\s+/.exec(inner);
      const label = number && Number(number[1]) === list.length + 1 ? inner.slice(number[0].length) : inner;
      list.push({ id, html: label });
    }
    return '<h' + level + ' id="' + id + '">' + inner + '</h' + level + '>';
  });
}

function render(md, opts) {
  const marked = opts.marked;
  const katex = opts.katex;
  const warn = opts.warn || function () {};

  const store = [];
  const codes = [];
  let text = String(md).replace(/\r\n?/g, '\n');

  text = text.replace(CODE_RE, (m) => {
    codes.push(m);
    return CODE_OPEN + 'C' + (codes.length - 1) + CODE_CLOSE;
  });

  const opened = (text.match(/^:::[a-z]+/gm) || []).length;
  const closed = (text.match(/^:::[ \t]*$/gm) || []).length;
  if (opened !== closed) {
    throw new Error('số dòng mở hộp ":::loại" (' + opened + ') khác số dòng đóng ":::" (' + closed + ')');
  }

  text = hideMath(text, store, opts.paddedInlineMath);
  MATH_STORE = store;
  PAPER = !!opts.paper;

  // a fraction typed in the words, 1/2 or (x − 1)/(x + 2), is printed like every other fraction (tools/plain-fractions.js)
  // (opts.stack === false: the question bank does it after its English version is made, tools/question-bank.js stackBank)
  const stack = (s) => opts.stack === false ? s : stackFractions(s, (tex, src) => { store.push({ tex, display: false, src }); return OPEN + 'M' + (store.length - 1) + CLOSE; });
  const restoreCode = (s) => s.replace(/⟪C(\d+)⟫/g, (m, i) => codes[+i]);
  // a line starting "a) ", "b) " … (parts of an exercise) always starts a new paragraph, even without a blank line
  const parts = (s) => s.replace(/([^\n])\n(?=\(?[a-h]\) )/g, '$1\n\n');
  const optStore = [];
  const mcOpts = (s) => s.replace(/(^|\n)A\.[ \t]+([^\n]*?)[ \t]*\nB\.[ \t]+([^\n]*?)[ \t]*\nC\.[ \t]+([^\n]*?)[ \t]*\nD\.[ \t]+([^\n]*?)[ \t]*(?=\n|$)/g, (m, pre, a, b, c, d) => {
    optStore.push([a, b, c, d]);
    return pre + '\n' + OPEN + 'O' + (optStore.length - 1) + CLOSE + '\n';
  });
  const inline = (md) => marked.parseInline(md, { gfm: true });
  const drawOpts = (html) => html.replace(/(?:<p>)?⟦O(\d+)⟧(?:<\/p>)?/g, (m, i) => {
    const o = optStore[+i];
    return '<div class="mc-opts cols-' + optCols(o) + '">' + o.map((x, k) => '<span><b>' + 'ABCD'[k] + '.</b> <span class="opt-t">' + inline(stack(x).replace(/\.\s*$/, '')) + '</span></span>').join('') + '</div>';
  });
  // opts.breaks: every single line break is a new line (text converted from Word, where each line was its own paragraph)
  const parse = (s) => drawOpts(marked.parse(mcOpts(parts(restoreCode(stack(s)))).replace(/[ \t]+\n(?=⟦O)/g, '\n'), { gfm: true, breaks: !!opts.breaks, async: false }));

  const lang = opts.lang === 'vi' ? 'vi' : 'en';
  parse.words = (s) => esc(stack(String(s)));                // a title or a key: words only, but fractions still stacked
  let html = opts.inline ? inline(restoreCode(stack(text))) : blocks(text, parse, restoreCode, warn, lang, opts.uid || { n: 1 }, opts);

  const headings = [];
  html = addHeadingIds(html, store, headings, opts.quizPrefix);

  // An inline formula keeps the bracket before it and the punctuation after it on its own line (.mnb, style.css):
  // the reader never sees a line that starts with "." or "," cut off from its formula.
  const drawMath = (s) => s.replace(/(\(?)⟦M(\d+)⟧([.,;:!?…)\]%]*)/g, (m, pre, i, post) => {
    const item = store[+i];
    let html;
    try {
      html = katex.renderToString(item.tex, {
        displayMode: item.display,
        throwOnError: true,
        strict: 'ignore',
        trust: false,
        output: 'htmlAndMathml'
      });
    } catch (e) {
      throw new Error('công thức LaTeX bị lỗi: ' + item.tex.slice(0, 80) + ' (' + e.message + ')');
    }
    // (only for real KaTeX output: the question bank keeps plain <span class="tex"> for the teacher tools)
    return item.display || (!pre && !post) || html.indexOf('<span class="katex') !== 0 ? pre + html + post : '<span class="mnb">' + pre + html + post + '</span>';
  });

  html = drawMath(html);
  headings.forEach((h) => { h.html = drawMath(h.html); });
  html = markPictureParagraphs(html);
  html = html.replace(/<img /g, '<img loading="lazy" decoding="async" ');
  html = sizeImages(html);

  return { html, headings, math: store.length };
}

/* A picture with its width and height written in the page keeps its place while it loads, so the text under it
 * does not jump (16/12/2026, page speed check: an unsized figure in "Nhị thức Newton" moved the page). The size is
 * read from the file itself (SVG width/height or viewBox, PNG header); CSS keeps it responsive (img { max-width: 100%; height: auto }). */
const imgSizes = new Map();
function imageSize(src) {
  if (imgSizes.has(src)) return imgSizes.get(src);
  let size = null;
  try {
    const fs = require('fs'), path = require('path');
    const file = path.join(__dirname, '..', decodeURIComponent(src.split(/[?#]/)[0]));
    if (/\.svg$/i.test(file)) {
      const head = fs.readFileSync(file, 'utf8').slice(0, 2000), tag = (head.match(/<svg\b[^>]*>/i) || [''])[0];
      const num = (name) => { const m = tag.match(new RegExp('\\s' + name + '="\\s*([0-9.]+)\\s*(px)?\\s*"')); return m ? +m[1] : 0; };
      let w = num('width'), h = num('height');
      if (!(w && h)) { const vb = tag.match(/viewBox="\s*[-0-9.]+[\s,]+[-0-9.]+[\s,]+([0-9.]+)[\s,]+([0-9.]+)\s*"/); if (vb) { w = +vb[1]; h = +vb[2]; } }
      if (w > 0 && h > 0) size = [Math.round(w), Math.round(h)];
    } else if (/\.png$/i.test(file)) {
      const b = Buffer.alloc(24), fd = fs.openSync(file, 'r');
      fs.readSync(fd, b, 0, 24, 0); fs.closeSync(fd);
      if (b.readUInt32BE(12) === 0x49484452) size = [b.readUInt32BE(16), b.readUInt32BE(20)];
    }
  } catch (e) { size = null; }
  imgSizes.set(src, size);
  return size;
}
function sizeImages(html) {
  return html.replace(/<img\b[^>]*>/g, (tag) => {
    if (/\s(width|height)=/.test(tag)) return tag;
    const m = tag.match(/\ssrc="(\/assets\/[^"]+)"/), size = m && imageSize(m[1]);
    return size ? tag.replace(/^<img\b/, '<img width="' + size[0] + '" height="' + size[1] + '"') : tag;
  });
}

/* A paragraph holding only pictures is a figure: it gets class "img-p" so print sheets and exam
 * pages can centre it, while a picture inside a sentence (a formula picture from Word) stays in
 * the line. A picture written as raw HTML outside any paragraph (an HTML block, which marked does
 * not wrap and may glue to the next tag) is wrapped the same way. */
const PICTURE_HOLDERS = new Set(['p', 'pre', 'li', 'td', 'th', 'span', 'a', 'em', 'strong', 'b', 'i', 'u', 'label', 'button',
  'figure', 'figcaption', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'dt', 'dd', 'summary', 'caption', 'sup', 'sub', 'svg', 'math',
  'code', 'table', 'select', 'textarea']);
function markPictureParagraphs(html) {
  const onlyPictures = (inner) => /<img\b/.test(inner) && /^(?:\s|<br\s*\/?>|<img\b[^>]*>)+$/.test(inner);
  html = html.replace(/<p>([\s\S]*?)<\/p>/g, (m, inner) => onlyPictures(inner) ? '<p class="img-p">' + inner.trim() + '</p>' : m);
  const runs = [];
  const tagRe = /<(\/?)([a-zA-Z][a-zA-Z0-9-]*)\b[^>]*?(\/?)>/g;
  let depth = 0, m;
  while ((m = tagRe.exec(html))) {
    const close = m[1], name = m[2].toLowerCase(), selfClosing = m[3];
    if (name === 'img') {
      if (depth) continue;
      const last = runs[runs.length - 1];
      if (last && /^\s*$/.test(html.slice(last[1], m.index))) last[1] = tagRe.lastIndex;
      else runs.push([m.index, tagRe.lastIndex]);
    } else if (PICTURE_HOLDERS.has(name) && !selfClosing) {
      depth = Math.max(0, depth + (close ? -1 : 1));
    }
  }
  for (let k = runs.length - 1; k >= 0; k--) {
    const [a, b] = runs[k];
    html = html.slice(0, a) + '<p class="img-p">' + html.slice(a, b).trim() + '</p>' + html.slice(b);
  }
  return html;
}

module.exports = { parseQuiz, render, esc, slugify, optCols, LEVELS, SA_KEY };
