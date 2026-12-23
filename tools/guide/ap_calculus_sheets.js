'use strict';
/*
 * One-page A4 summaries for AP Calculus AB and BC, Vietnamese and English (23/12/2026).
 * node tools/guide/ap_calculus_sheets.js <folder>   writes four HTML files (formulas by KaTeX, fonts embedded, footer with the
 * QR code from tools/print-footer.js). tools/guide/make_ap_sheets.py runs this and prints the PDFs into assets/guides/.
 * Change the text here, run the Python script again and check that every PDF still has exactly one page.
 */
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..');
const katex = require('../../assets/tex-style.js').patch(require('katex'));
const { printFooter } = require('../print-footer.js');
const out = process.argv[2];
const b64 = (f) => fs.readFileSync(path.join(ROOT, 'node_modules', f)).toString('base64');
const font = (sub, w) => `@font-face{font-family:BV;font-weight:${w};src:url(data:font/woff2;base64,${b64(`@fontsource/be-vietnam-pro/files/be-vietnam-pro-${sub}-${w}-normal.woff2`)}) format("woff2");${sub === 'vietnamese' ? 'unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB' : ''}}`;
const kcss = fs.readFileSync(path.join(ROOT, 'node_modules/katex/dist/katex.min.css'), 'utf8')
  .replace(/src:url\(fonts\/([\w-]+)\.woff2\) format\("woff2"\)[^}]*/g, (m, f) => `src:url(data:font/woff2;base64,${b64('katex/dist/fonts/' + f + '.woff2')}) format("woff2")`);
// a formula keeps the punctuation after it on its line; **bold** may contain formulas
const tx = (s) => String(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').split(/\$([^$]+)\$([.,;:]?)/)
  .map((x, i, all) => (i % 3 === 0 ? x : i % 3 === 1 ? '<span class="m">' + katex.renderToString(x, { throwOnError: true, strict: 'ignore', output: 'html' }) + all[i + 1] + '</span>' : '')).join('');
const box = (h, rows) => `<section><h2>${tx(h)}</h2>${rows.map((r) => (Array.isArray(r) ? `<div class="g g${r[0]}" style="grid-template-columns:repeat(${r[0]},auto)">${r.slice(1).map((x) => `<span>${tx(x)}</span>`).join('')}</div>` : `<p>${tx(r)}</p>`)).join('')}</section>`;

function AB(v) {
  const t = (a, b) => (v ? a : b);
  return [
    box(t('Giới hạn và liên tục', 'Limits and continuity'), [
      t('$f$ liên tục tại $c$ khi $\\displaystyle\\lim_{x\\to c}f(x)=f(c)$.', '$f$ is continuous at $c$ when $\\displaystyle\\lim_{x\\to c}f(x)=f(c)$.'),
      [2, '$\\displaystyle\\lim_{x\\to0}\\dfrac{\\sin x}{x}=1$', '$\\displaystyle\\lim_{x\\to0}\\dfrac{1-\\cos x}{x}=0$'],
      t('**L\'Hôpital:** viết riêng $\\lim f(x)=0$ và $\\lim g(x)=0$ (hoặc cùng ra vô cực), rồi $\\lim\\dfrac{f(x)}{g(x)}=\\lim\\dfrac{f\'(x)}{g\'(x)}$.', '**L\'Hôpital:** write $\\lim f(x)=0$ and $\\lim g(x)=0$ separately (or both infinite), then $\\lim\\dfrac{f(x)}{g(x)}=\\lim\\dfrac{f\'(x)}{g\'(x)}$.')]),
    box(t('Đạo hàm', 'Derivatives'), [
      '$f\'(x)=\\displaystyle\\lim_{h\\to0}\\dfrac{f(x+h)-f(x)}{h}$',
      [2, '$(uv)\'=u\'v+uv\'$', '$\\left(\\dfrac uv\\right)\'=\\dfrac{u\'v-uv\'}{v^2}$', '$\\big(f(g(x))\\big)\'=f\'(g(x))\\,g\'(x)$', '$\\big(f^{-1}\\big)\'(a)=\\dfrac{1}{f\'\\big(f^{-1}(a)\\big)}$'],
      [3, '$(\\sin x)\'=\\cos x$', '$(\\cos x)\'=-\\sin x$', '$(\\tan x)\'=\\sec^2x$', '$(\\sec x)\'=\\sec x\\tan x$', '$(\\csc x)\'=-\\csc x\\cot x$', '$(\\cot x)\'=-\\csc^2x$', '$(e^x)\'=e^x$', '$(a^x)\'=a^x\\ln a$', '$(\\ln x)\'=\\dfrac1x$'],
      [3, '$(\\arcsin x)\'=\\dfrac{1}{\\sqrt{1-x^2}}$', '$(\\arctan x)\'=\\dfrac{1}{1+x^2}$', '$(\\log_ax)\'=\\dfrac{1}{x\\ln a}$'],
      t('**Hàm ẩn:** lấy đạo hàm hai vế theo $x$, mỗi lần gặp $y$ thì nhân $\\dfrac{dy}{dx}$.', '**Implicit:** differentiate both sides with respect to $x$; each $y$ brings a factor $\\dfrac{dy}{dx}$.'),
      t('**Tiếp tuyến:** $y=f(a)+f\'(a)(x-a)$. Đồ thị lõm lên: tiếp tuyến cho giá trị nhỏ hơn. Lõm xuống: lớn hơn.', '**Tangent line:** $y=f(a)+f\'(a)(x-a)$. Concave up: underestimate. Concave down: overestimate.')]),
    box(t('Ba định lí và điều kiện', 'Three theorems and their conditions'), [
      t('**IVT** · $f$ liên tục trên $[a,b]$, $k$ nằm giữa $f(a)$ và $f(b)$ $\\Rightarrow$ có $c$ với $f(c)=k$.', '**IVT** · $f$ continuous on $[a,b]$, $k$ between $f(a)$ and $f(b)$ $\\Rightarrow$ some $c$ has $f(c)=k$.'),
      t('**MVT** · liên tục trên $[a,b]$, khả vi trên $(a,b)$ $\\Rightarrow$ có $c$ với $f\'(c)=\\dfrac{f(b)-f(a)}{b-a}$.', '**MVT** · continuous on $[a,b]$, differentiable on $(a,b)$ $\\Rightarrow$ some $c$ has $f\'(c)=\\dfrac{f(b)-f(a)}{b-a}$.'),
      t('**EVT** · liên tục trên $[a,b]$ $\\Rightarrow$ có giá trị lớn nhất và nhỏ nhất: so sánh hai đầu mút với mọi điểm tới hạn.', '**EVT** · continuous on $[a,b]$ $\\Rightarrow$ an absolute maximum and minimum exist: compare both endpoints and every critical point.'),
      t('Đề cho "khả vi" thì viết: khả vi **nên** liên tục.', 'Given "differentiable"? Write: differentiable, **therefore** continuous.')]),
    box(t('Chuyển động', 'Motion'), [
      [2, '$v(t)=x\'(t)$', '$a(t)=v\'(t)$'],
      t('Tốc độ $=|v(t)|$, tăng khi $v$ và $a$ **cùng dấu**, giảm khi trái dấu.', 'Speed $=|v(t)|$; it increases when $v$ and $a$ have the **same sign**.'),
      t('Vị trí: $x(b)=x(a)+\\displaystyle\\int_a^bv(t)\\,dt$. Tổng quãng đường: $\\displaystyle\\int_a^b|v(t)|\\,dt$.', 'Position: $x(b)=x(a)+\\displaystyle\\int_a^bv(t)\\,dt$. Total distance: $\\displaystyle\\int_a^b|v(t)|\\,dt$.')]),
    box(t('Tích phân', 'Integrals'), [
      '$\\displaystyle\\int_a^bf\'(x)\\,dx=f(b)-f(a)$', [1, '$\\dfrac{d}{dx}\\displaystyle\\int_a^{u(x)}f(t)\\,dt=f(u(x))\\,u\'(x)$'],
      t('Giá trị trung bình của $f$: $\\dfrac{1}{b-a}\\displaystyle\\int_a^bf(x)\\,dx$. Khác với tốc độ thay đổi trung bình $\\dfrac{f(b)-f(a)}{b-a}$.', 'Average value of $f$: $\\dfrac{1}{b-a}\\displaystyle\\int_a^bf(x)\\,dx$. Not the average rate of change $\\dfrac{f(b)-f(a)}{b-a}$.'),
      t('**Hình thang**, khoảng không đều: cộng từng $\\big(x_{i+1}-x_i\\big)\\cdot\\dfrac{f(x_i)+f(x_{i+1})}{2}$.', '**Trapezoids**, unequal widths: add each $\\big(x_{i+1}-x_i\\big)\\cdot\\dfrac{f(x_i)+f(x_{i+1})}{2}$.'),
      [2, '$\\displaystyle\\int x^n\\,dx=\\dfrac{x^{n+1}}{n+1}+C$', '$\\displaystyle\\int\\dfrac1x\\,dx=\\ln|x|+C$', '$\\displaystyle\\int\\sec^2x\\,dx=\\tan x+C$', '$\\displaystyle\\int\\tan x\\,dx=-\\ln|\\cos x|+C$', '$\\displaystyle\\int\\dfrac{dx}{a^2+x^2}=\\dfrac1a\\arctan\\dfrac xa+C$', '$\\displaystyle\\int\\dfrac{dx}{\\sqrt{a^2-x^2}}=\\arcsin\\dfrac xa+C$'],
      t('**Đổi biến** $u=g(x)$: đổi luôn cả hai cận sang $u$.', '**Substitution** $u=g(x)$: change both limits to $u$ as well.')]),
    box(t('Phương trình vi phân', 'Differential equations'), [
      t('Tách biến $\\rightarrow$ nguyên hàm hai vế $\\rightarrow$ $+C$ ngay $\\rightarrow$ thay điều kiện đầu $\\rightarrow$ giải ra $y$.', 'Separate $\\rightarrow$ antidifferentiate both sides $\\rightarrow$ $+C$ at once $\\rightarrow$ use the initial condition $\\rightarrow$ solve for $y$.'),
      '$\\dfrac{dy}{dt}=ky\\ \\Rightarrow\\ y=y_0e^{kt}$']),
    box(t('Diện tích và thể tích', 'Area and volume'), [
      t('Diện tích, đồ thị $f$ ở trên $g$: $\\displaystyle\\int_a^b\\big(f(x)-g(x)\\big)\\,dx$. Thiết diện: $\\displaystyle\\int_a^bA(x)\\,dx$.', 'Area, with $f$ above $g$: $\\displaystyle\\int_a^b\\big(f(x)-g(x)\\big)\\,dx$. Cross sections: $\\displaystyle\\int_a^bA(x)\\,dx$.'),
      t('Quay quanh $y=k$: $\\pi\\displaystyle\\int_a^b\\left(R^2-r^2\\right)dx$, với $R$, $r$ là khoảng cách từ mỗi đường tới $y=k$.', 'About $y=k$: $\\pi\\displaystyle\\int_a^b\\left(R^2-r^2\\right)dx$, where $R$ and $r$ are the distances from each curve to $y=k$.')]),
    box(t('Mẫu câu được điểm', 'Sentences that score'), [
      '**Rel. max:** $f\'$ changes from positive to negative at $x=a$.',
      '**Abs. max on $[a,b]$:** $f$ is continuous; candidates are the endpoints and critical points; table; compare.',
      '**Inflection:** $f\'\'$ changes sign at $x=a$ (or: $f\'$ changes from increasing to decreasing).',
      '**Overestimate (tangent):** $f\'\'<0$ on the interval, so the graph of $f$ is concave down.',
      '**Meaning of $R\'(3)$:** at time $t=3$, the rate … is increasing at … units per hour per hour.']),
    box(t('Trước khi nộp bài', 'Before you hand it in'), [
      t('Radian · ba chữ số thập phân · đơn vị · $dx$ và cận · gọi đúng tên hàm, không viết "nó" hay "đồ thị".', 'Radians · three decimals · units · $dx$ and limits · name the function; never just "it" or "the graph".')])
  ];
}
function BC(v) {
  const t = (a, b) => (v ? a : b);
  const row = (a, b, c) => `<tr><td>${tx(a)}</td><td>${tx(b)}</td><td>${tx(c)}</td></tr>`;
  const table = (h, r) => `<section><h2>${h[0]}</h2><table><thead><tr>${h.slice(1).map((x) => `<th>${tx(x)}</th>`).join('')}</tr></thead><tbody>${r.map((x) => row(...x)).join('')}</tbody></table></section>`;
  return [
    box(t('Kĩ thuật tích phân', 'Integration techniques'), [
      t('**Từng phần:** $\\displaystyle\\int u\\,dv=uv-\\int v\\,du$. Thường chọn $u$ theo thứ tự: $\\ln$, đa thức, rồi $e^x$ hoặc $\\sin x$, $\\cos x$.', '**By parts:** $\\displaystyle\\int u\\,dv=uv-\\int v\\,du$. Usual choice of $u$: $\\ln$ first, then a polynomial, then $e^x$ or $\\sin x$, $\\cos x$.'),
      t('**Phân thức đơn giản:** $\\dfrac{1}{(x-a)(x-b)}=\\dfrac{A}{x-a}+\\dfrac{B}{x-b}$.', '**Partial fractions:** $\\dfrac{1}{(x-a)(x-b)}=\\dfrac{A}{x-a}+\\dfrac{B}{x-b}$.'),
      t('**Suy rộng:** luôn viết giới hạn, $\\displaystyle\\int_a^\\infty f(x)\\,dx=\\lim_{b\\to\\infty}\\int_a^bf(x)\\,dx$.', '**Improper:** always write the limit, $\\displaystyle\\int_a^\\infty f(x)\\,dx=\\lim_{b\\to\\infty}\\int_a^bf(x)\\,dx$.')]),
    box(t('Euler và logistic', 'Euler and logistic'), [
      t('**Euler:** $y_{n+1}=y_n+h\\cdot\\dfrac{dy}{dx}\\Big|_{(x_n,\\,y_n)}$. Trình bày thành bảng $x$, $y$, $\\dfrac{dy}{dx}$, $\\Delta y$.', '**Euler:** $y_{n+1}=y_n+h\\cdot\\dfrac{dy}{dx}\\Big|_{(x_n,\\,y_n)}$. Show a table of $x$, $y$, $\\dfrac{dy}{dx}$, $\\Delta y$.'),
      t('**Logistic:** $\\dfrac{dy}{dt}=ky\\left(1-\\dfrac yL\\right)$, $y\\to L$, tăng nhanh nhất khi $y=\\dfrac L2$.', '**Logistic:** $\\dfrac{dy}{dt}=ky\\left(1-\\dfrac yL\\right)$; $y\\to L$; growth is fastest when $y=\\dfrac L2$.')]),
    box(t('Tham số và véc-tơ', 'Parametric and vector-valued'), [
      [2, '$\\dfrac{dy}{dx}=\\dfrac{y\'(t)}{x\'(t)}$', '$\\dfrac{d^2y}{dx^2}=\\dfrac{\\dfrac{d}{dt}\\left(\\dfrac{dy}{dx}\\right)}{x\'(t)}$'],
      t('Tốc độ: $\\sqrt{x\'(t)^2+y\'(t)^2}$. Quãng đường, cũng là độ dài cung: $\\displaystyle\\int_a^b\\sqrt{x\'(t)^2+y\'(t)^2}\\,dt$.', 'Speed: $\\sqrt{x\'(t)^2+y\'(t)^2}$. Distance, also arc length: $\\displaystyle\\int_a^b\\sqrt{x\'(t)^2+y\'(t)^2}\\,dt$.'),
      t('Độ dài cung $y=f(x)$: $\\displaystyle\\int_a^b\\sqrt{1+f\'(x)^2}\\,dx$. Vị trí: $x(b)=x(a)+\\displaystyle\\int_a^bx\'(t)\\,dt$, tương tự cho $y$.', 'Arc length of $y=f(x)$: $\\displaystyle\\int_a^b\\sqrt{1+f\'(x)^2}\\,dx$. Position: $x(b)=x(a)+\\displaystyle\\int_a^bx\'(t)\\,dt$, same for $y$.')]),
    box(t('Toạ độ cực', 'Polar curves'), [
      [2, '$x=r\\cos\\theta,\\quad y=r\\sin\\theta$', '$\\dfrac{dy}{dx}=\\dfrac{r\'\\sin\\theta+r\\cos\\theta}{r\'\\cos\\theta-r\\sin\\theta}$'],
      t('Diện tích: $\\dfrac12\\displaystyle\\int_\\alpha^\\beta r^2\\,d\\theta$. Giữa hai đường: $\\dfrac12\\displaystyle\\int_\\alpha^\\beta\\left(r_1^2-r_2^2\\right)d\\theta$, không phải $(r_1-r_2)^2$.', 'Area: $\\dfrac12\\displaystyle\\int_\\alpha^\\beta r^2\\,d\\theta$. Between curves: $\\dfrac12\\displaystyle\\int_\\alpha^\\beta\\left(r_1^2-r_2^2\\right)d\\theta$, not $(r_1-r_2)^2$.'),
      t('Với $r>0$: $\\dfrac{dr}{d\\theta}<0$ thì điểm lại gần gốc. Xa trục $y$ nhất: xét $x(\\theta)=r\\cos\\theta$ và so cả hai đầu mút.', 'With $r>0$: if $\\dfrac{dr}{d\\theta}<0$, the point moves toward the origin. Farthest from the $y$-axis: use $x(\\theta)=r\\cos\\theta$ and compare the endpoints.')]),
    table(t(['Tiêu chuẩn hội tụ', 'Tiêu chuẩn', 'Dùng cho', 'Kết luận'], ['Convergence tests', 'Test', 'Series', 'Conclusion']), [
      [t('Số hạng thứ $n$', '$n$th term'), '$\\sum a_n$', t('$\\lim a_n\\ne0$: phân kì', '$\\lim a_n\\ne0$: diverges')],
      [t('Hình học', 'Geometric'), '$\\sum ar^n$', t('$|r|<1$: hội tụ, tổng bằng số hạng đầu chia $1-r$', '$|r|<1$: converges to the first term divided by $1-r$')],
      ['$p$', '$\\sum\\dfrac{1}{n^p}$', t('$p>1$: hội tụ; $p\\le1$: phân kì', '$p>1$: converges; $p\\le1$: diverges')],
      [t('Tích phân', 'Integral'), t('$f$ dương, liên tục, giảm', '$f$ positive, continuous, decreasing'), t('$\\sum f(n)$ và $\\displaystyle\\int_1^\\infty f$ cùng hội tụ hoặc cùng phân kì', '$\\sum f(n)$ and $\\displaystyle\\int_1^\\infty f$ behave alike')],
      [t('So sánh giới hạn', 'Limit comparison'), t('số hạng dương', 'positive terms'), t('$0<\\lim\\dfrac{a_n}{b_n}<\\infty$: cùng tính chất', '$0<\\lim\\dfrac{a_n}{b_n}<\\infty$: same behavior')],
      [t('Đan dấu', 'Alternating'), '$\\sum(-1)^nb_n$', t('$b_n$ giảm **và** $b_n\\to0$: hội tụ', '$b_n$ decreasing **and** $b_n\\to0$: converges')],
      [t('Tỉ số', 'Ratio'), '$L=\\lim\\left|\\dfrac{a_{n+1}}{a_n}\\right|$', t('$L<1$ hội tụ, $L>1$ phân kì, $L=1$ chưa rõ', '$L<1$ converges, $L>1$ diverges, $L=1$ inconclusive')]]),
    box(t('Khoảng hội tụ', 'Interval of convergence'), [
      t('Tiêu chuẩn tỉ số $\\rightarrow$ $|x-a|<R$ $\\rightarrow$ thay **từng** đầu mút vào chuỗi $\\rightarrow$ nêu tiêu chuẩn và điều kiện $\\rightarrow$ kết luận.', 'Ratio test $\\rightarrow$ $|x-a|<R$ $\\rightarrow$ substitute **each** endpoint $\\rightarrow$ name the test and its conditions $\\rightarrow$ conclude.'),
      t('Hội tụ tuyệt đối: $\\sum|a_n|$ hội tụ. Có điều kiện: $\\sum a_n$ hội tụ nhưng $\\sum|a_n|$ phân kì.', 'Absolute: $\\sum|a_n|$ converges. Conditional: $\\sum a_n$ converges but $\\sum|a_n|$ diverges.')]),
    box(t('Taylor và Maclaurin', 'Taylor and Maclaurin'), [
      '$T_n(x)=\\displaystyle\\sum_{k=0}^n\\dfrac{f^{(k)}(a)}{k!}(x-a)^k=f(a)+f\'(a)(x-a)+\\dots$',
      [2, '$e^x=\\displaystyle\\sum_{n=0}^\\infty\\dfrac{x^n}{n!}$', '$\\dfrac{1}{1-x}=\\displaystyle\\sum_{n=0}^\\infty x^n,\\ |x|<1$', '$\\sin x=\\displaystyle\\sum_{n=0}^\\infty\\dfrac{(-1)^nx^{2n+1}}{(2n+1)!}$', '$\\cos x=\\displaystyle\\sum_{n=0}^\\infty\\dfrac{(-1)^nx^{2n}}{(2n)!}$'],
      t('Trong khoảng hội tụ, được lấy đạo hàm và tích phân từng số hạng. Bán kính giữ nguyên, đầu mút phải xét lại.', 'Inside the interval you may differentiate and integrate term by term. The radius stays; recheck the endpoints.')]),
    box(t('Hai cận sai số', 'Two error bounds'), [
      t('**Đan dấu** (số hạng giảm dần về $0$): sai số không vượt quá giá trị tuyệt đối của số hạng đầu tiên bị bỏ.', '**Alternating** (terms decrease to $0$): the error is at most the absolute value of the first omitted term.'),
      t('**Lagrange:** $|f(x)-T_n(x)|\\le\\dfrac{M}{(n+1)!}|x-a|^{n+1}$, với $\\left|f^{(n+1)}\\right|\\le M$ giữa $a$ và $x$. Viết dấu $\\le$, không viết dấu $=$.', '**Lagrange:** $|f(x)-T_n(x)|\\le\\dfrac{M}{(n+1)!}|x-a|^{n+1}$, where $\\left|f^{(n+1)}\\right|\\le M$ between $a$ and $x$. Write $\\le$, never $=$.')])
  ];
}
const css = `*{box-sizing:border-box}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;font:400 9pt/1.3 BV,sans-serif;color:#222}
@page{margin-left:8mm;margin-right:8mm}
h1{font-size:1.65em;font-weight:800;text-align:center;margin:0 0 .5mm}.sub{text-align:center;color:#555;margin:0 0 2.2mm}
.c{column-count:2;column-gap:5mm;column-rule:.2mm solid #ddd}
section{break-inside:avoid;margin:0 0 2.1mm}h2{font-size:1.08em;font-weight:800;margin:0 0 .7mm;padding:.35mm 1.6mm;background:#FFF1B3;border-left:1.1mm solid #E9B800}
p{margin:0 0 .75mm}b{font-weight:700}.g{display:grid;gap:.7mm 3mm;margin:0 0 .9mm;align-items:center;justify-content:space-between}.g span{white-space:nowrap}.g3{font-size:.86em;gap:.7mm 1mm}.g2{font-size:.95em}
.m{white-space:nowrap}.katex{font-size:1.04em;line-height:1.15}.katex .text,.katex .text *{font-family:BV,sans-serif!important}table{border-collapse:collapse;width:100%}td,th{border-bottom:.15mm solid #ddd;padding:.45mm .8mm;text-align:left;vertical-align:middle}th{font-weight:700;color:#555}`;
const page = (v, bc) => {
  const url = 'https://lemonmath.com/' + (v ? 'vi/on-thi/' : 'exams/') + 'ap-calculus/apcalc-exam/apcalc-final-week/', F = printFooter(url, v ? 'vi' : 'en');
  const h = bc ? (v ? ['Tóm tắt AP Calculus BC: phần riêng của BC', 'In kèm tờ tóm tắt AB. Úp tờ giấy xuống, tự viết lại từ trí nhớ, rồi lật lên so.'] : ['AP Calculus BC summary: BC-only topics', 'Print it with the AB page. Turn it over, rewrite it from memory, then compare.'])
    : (v ? ['Tóm tắt AP Calculus AB', 'Úp tờ giấy xuống, tự viết lại từ trí nhớ, rồi lật lên so. Mẫu câu để nguyên tiếng Anh như khi thi.'] : ['AP Calculus AB summary', 'Turn the page over, rewrite it from memory, then compare. What is missing is what to revise today.']);
  return `<!doctype html><html lang="${v ? 'vi' : 'en'}"><head><meta charset="utf-8"><title>${h[0]}</title><style>${kcss}${[400, 700, 800].map((w) => font('latin', w) + font('vietnamese', w)).join('')}${css}${F.css}</style></head><body><h1>${h[0]}</h1><p class="sub">${h[1]}</p><div class="c">${(bc ? BC(v) : AB(v)).join('')}</div>${F.html}</body></html>`;
};
fs.mkdirSync(out, { recursive: true });
[['ap-calculus-ab-tom-tat', 1, 0], ['ap-calculus-bc-tom-tat', 1, 1], ['ap-calculus-ab-summary', 0, 0], ['ap-calculus-bc-summary', 0, 1]].forEach(([n, v, bc]) => fs.writeFileSync(path.join(out, n + '.html'), page(!!v, !!bc)));
