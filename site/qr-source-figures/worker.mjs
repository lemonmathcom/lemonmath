import additions from './figures.json';

const originalWorker = 'https://lemonmath-qr.chanh101.workers.dev';
const pages = new Map(Object.entries(additions.pages));
const revalidate = 'public, max-age=0, must-revalidate';
const escapeAttribute = value => String(value).replace(/[&"<]/g, c => ({ '&': '&amp;', '"': '&quot;', '<': '&lt;' })[c]);
const htmlImage = ({ path, alt, width, height }) =>
  '<p class="exam-source-figure"><img loading="lazy" decoding="async" width="' + width +
  '" height="' + height + '" src="' + escapeAttribute(path) + '" alt="' + escapeAttribute(alt) + '"></p>';

async function originalResponse(request, env, url) {
  const headers = new Headers(request.headers);
  headers.delete('if-none-match');
  headers.delete('if-modified-since');
  headers.delete('range');
  try {
    const response = await env.ARCHIVE.fetch(new Request(request, { headers, redirect: 'manual' }));
    if (response.status < 500) return response;
  } catch (error) {
    console.error('Exam archive service binding unavailable', error);
  }
  const source = new URL(url.pathname + url.search, originalWorker);
  return fetch(source, { method: request.method, redirect: 'manual' });
}

function insertFigures(response, questions) {
  const rewriter = new HTMLRewriter();
  for (const [id, question] of Object.entries(questions)) {
    const selector = 'details[id="' + id + '"] .statement';
    let hasImage = false;
    rewriter
      .on(selector, {
        element(element) {
          hasImage = false;
          element.onEndTag(tag => {
            if (hasImage) return;
            tag.before('\n' + question.images.map(htmlImage).join('\n') + '\n', { html: true });
          });
        }
      })
      .on(selector + ' img', { element: () => { hasImage = true; } });
  }
  const headers = new Headers(response.headers);
  for (const name of ['etag', 'last-modified', 'content-length', 'content-range', 'accept-ranges']) headers.delete(name);
  headers.set('cache-control', revalidate);
  return rewriter.transform(new Response(response.body, { status: response.status, headers }));
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const match = /^\/d\/([a-z0-9]{6})\/?$/.exec(url.pathname);
    const questions = match && pages.get(match[1]);
    if (!questions || (request.method !== 'GET' && request.method !== 'HEAD')) {
      return originalResponse(request, env, url);
    }
    const source = await originalResponse(request, env, url);
    if (source.status !== 200 || !source.headers.get('content-type')?.startsWith('text/html')) return source;
    if (request.method === 'HEAD') {
      const headers = new Headers(source.headers);
      for (const name of ['etag', 'last-modified', 'content-length', 'accept-ranges']) headers.delete(name);
      headers.set('cache-control', revalidate);
      return new Response(null, { status: 200, headers });
    }
    return insertFigures(source, questions);
  }
};
