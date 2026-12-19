'use strict';
const { mascot } = require('./art');
const { esc } = require('./render');

// Inline so deep links and offline visits require no further requests.
function enhance() {
  const path = location.pathname;
  // A short link printed on a sheet (/mo/<slug>/) where the Worker is not in front, such as the GitHub Pages backup:
  // look it up in the same table the Worker uses (dist/mo/links.json, tools/build.js writeDocumentLinks).
  const short = path.match(/^\/mo\/([a-z0-9]+(?:-[a-z0-9]+)*)\/?$/);
  if (short) {
    fetch('/mo/links.json').then((res) => res.json()).then((links) => {
      const target = Object.prototype.hasOwnProperty.call(links, short[1]) ? links[short[1]] : '';
      if (typeof target === 'string' && /^\/[^/]/.test(target)) location.replace(target);
    }).catch(() => {});
  }
  const vi = /^\/vi(?:\/|$)/.test(path) || path === '/offline.html';
  const lang = vi ? 'vi' : 'en';
  document.documentElement.lang = lang;
  const section = document.getElementById(lang);
  document.querySelector('main').prepend(section);
  const nav = section.querySelector('nav');
  const grade = path.match(vi ? /^\/vi\/lop-([1-9]|1[0-2])(?:\/|$)/ : /^\/grade-([1-9]|1[0-2])(?:\/|$)/);
  const target = grade && (vi ? '/vi/lop-' : '/grade-') + grade[1] + '/';
  const saved = document.getElementById('saved');
  if (!saved) {
    if (target && path !== target) {
      const a = document.createElement('a');
      a.href = target;
      a.textContent = (vi ? 'Về Toán lớp ' : 'Go to Grade ') + grade[1];
      nav.prepend(a);
    }
    return;
  }
  const retry = document.createElement('button');
  retry.textContent = vi ? 'Thử lại' : 'Try again';
  retry.onclick = () => location.reload();
  nav.prepend(retry);
  nav.after(saved);
  saved.querySelector('h3').textContent = vi ? 'Đã lưu trên máy' : 'Saved on this device';
  let packs;
  try { packs = Object.values(JSON.parse(localStorage.getItem('lm-off') || '{}')); }
  catch { return; }
  const seen = new Set([path]);
  const ul = saved.querySelector('ul');
  for (const pack of packs) {
    if (!pack || typeof pack.u !== 'string' || seen.has(pack.u)) continue;
    if (!/^\/(?:vi\/lop-(?:[1-9]|1[0-2])|grade-(?:[1-9]|1[0-2])|(?:vi\/on-thi|exams)\/[a-z0-9-]+)\/$/.test(pack.u)) continue;
    seen.add(pack.u);
    const a = document.createElement('a');
    a.href = pack.u;
    a.lang = pack.u.startsWith('/vi/') ? 'vi' : 'en';
    a.textContent = pack.t || pack.u;
    const li = document.createElement('li');
    li.append(a);
    if (pack.u === target) ul.prepend(li);
    else ul.append(li);
    saved.hidden = false;
  }
}

module.exports = function recovery(name, offline) {
  function section(vi) {
    const lang = vi ? 'vi' : 'en';
    const title = offline ? (vi ? 'Bạn đang ngoại tuyến' : 'You’re offline')
      : (vi ? 'Không tìm thấy trang' : 'Page not found');
    const hint = offline
      ? (vi ? 'Trang này chưa được lưu. Hãy mở bài đã tải hoặc thử lại khi có mạng.' : 'This page isn’t saved. Open a download or try again when you’re online.')
      : (vi ? 'Kiểm tra lại đường dẫn hoặc chọn lớp để tìm bài.' : 'Check the link or choose a grade to find your lesson.');
    return '<section id="' + lang + '" lang="' + lang + '"><h2>' + title + '</h2><p>' + hint + '</p><nav aria-label="' + title + '">' +
      (offline ? (vi ? '<a href="/vi/hoc-offline/">Học ngoại tuyến</a>' : '<a href="/offline/">Offline learning</a>')
        : (vi ? '<a href="/vi/#grades">Chọn lớp</a>' : '<a href="/#grades">Choose a grade</a>')) +
      (vi ? '<a href="/vi/">Trang chủ</a>' : '<a href="/">Home</a>') +
      (offline ? '' : (vi ? '<a href="/vi/on-thi/">Ôn thi</a>' : '<a href="/exams/">Exam prep</a>')) +
      '</nav></section>';
  }
  const label = offline ? 'Offline · Ngoại tuyến' : '404';
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${offline ? label : 'Page not found · Không tìm thấy trang'} | ${esc(name)}</title>
<style>
*{box-sizing:border-box}
body{margin:0;display:grid;min-height:100vh;min-height:100svh;place-items:center;background:#fffbea;color:#27251f;font:1rem/1.5 system-ui,sans-serif}
body>div{width:min(100%,36rem);min-width:0;padding:1.25rem;text-align:center;overflow-wrap:anywhere}
svg{width:5rem;height:5rem;vertical-align:middle}
h1{display:inline-block;vertical-align:middle;font-size:1.25rem;margin:0 .6rem}
h2{font-size:1.4rem;margin:.65rem 0 .3rem}
p{margin:0 auto 1rem;max-width:28rem}
section+section{margin-top:1.5rem;padding-top:.6rem;border-top:1px solid #aa986a}
nav{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center}
a,button{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:.6rem .9rem;border-radius:1rem;font:inherit;font-weight:650;cursor:pointer;color:inherit}
nav a,button{text-decoration:none;border:1px solid #ad9455}
nav>:first-child{background:#ffda45;color:#27251f;border-color:#866112}
a:focus-visible,button:focus-visible{outline:3px solid #187acc;outline-offset:2px}
a:hover,button:hover{text-decoration:underline}
ul{list-style:none;margin:.5rem 0 1rem;padding:0;max-height:32vh;overflow:auto}
li a{display:block}
li a:focus-visible{outline-offset:-3px}
@media(prefers-color-scheme:dark){body{background:#1e1c24;color:#fff8e0}}
</style></head><body><div>
${mascot({ mood: 'wow' })}<h1>${label}</h1>
<main>${section(true)}${section(false)}</main>
${offline ? '<div id="saved" hidden><h3></h3><ul></ul></div>' : ''}
</div><script>(${enhance.toString()})();</script></body></html>`;
};
