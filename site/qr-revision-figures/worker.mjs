import manifest from './figures.json';

const originalHost = 'https://lemonmath-qr.chanh101.workers.dev';
const compiled = new Map(Object.entries(manifest.pages));
const revalidate = 'public, max-age=0, must-revalidate';
const inlineStyle = 'max-width:100%;height:auto;vertical-align:middle';

function escapeAttribute(value) {
  return String(value).replace(/[&"<]/g, c => ({ '&': '&amp;', '"': '&quot;', '<': '&lt;' })[c]);
}

function markup({path, alt, width, height}) {
  return '<p class="exam-source-figure"><img src="' + escapeAttribute(path) +
    '" alt="' + escapeAttribute(alt) + '" width="' + width + '" height="' + height +
    '" loading="lazy" decoding="async" style="' + inlineStyle + '"></p>';
}

function catalogMarkup({source, images}) {
  const url = new URL(source);
  url.searchParams.delete('download');
  return '<section class="panel" id="hinh-tu-pdf"><h2>Hình trong đề cương gốc</h2>' +
    images.map(image => {
      url.hash = 'page=' + image.page;
      return '<details><summary>Trang ' + image.page + '</summary>' +
        '<p><a href="' + escapeAttribute(url.href) + '">Mở trang ' + image.page + ' trong PDF</a></p>' +
        markup(image) + '</details>';
    }).join('\n') + '</section>';
}

async function original(request, env, url) {
  const headers = new Headers(request.headers);
  headers.delete('if-none-match');
  headers.delete('if-modified-since');
  headers.delete('range');
  try {
    const response = await env.ARCHIVE.fetch(new Request(request, { headers, redirect: 'manual' }));
    if (response.status < 500) return response;
  } catch (error) {
    console.error('Lookup archive binding unavailable', error);
  }
  return fetch(new URL(url.pathname + url.search, originalHost), { method: request.method, redirect: 'manual' });
}

function changedHeaders(response) {
  const headers = new Headers(response.headers);
  for (const name of ['etag','last-modified','content-length','content-range','accept-ranges']) headers.delete(name);
  headers.set('cache-control',revalidate);
  return headers;
}

function rewrite(response, {questions, catalog}) {
  const rewriter = new HTMLRewriter();
  if (catalog) {
    rewriter.on('section#muc-luc', { element: node => node.after('\n' + catalogMarkup(catalog) + '\n', {html:true}) });
  }
  for (const [anchor, { add }] of Object.entries(questions)) {
    const selector = 'details[id="' + anchor + '"] .worksheet-answer';
    rewriter.on(selector, {
      element(node) { node.before('\n' + add.map(markup).join('\n') + '\n', { html: true }); }
    });
  }
  return rewriter.transform(new Response(response.body, { status: response.status, headers: changedHeaders(response) }));
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const match = /^\/d\/([a-z0-9]{6})\/?$/.exec(url.pathname);
    const rules = match && compiled.get(match[1]);
    const response = await original(request,env,url);
    if (!rules || response.status !== 200 || !response.headers.get('content-type')?.startsWith('text/html')) {
      return response;
    }
    if (request.method === 'HEAD') return new Response(null, { status: 200, headers: changedHeaders(response) });
    if (request.method !== 'GET') return response;
    return rewrite(response, rules);
  }
};
