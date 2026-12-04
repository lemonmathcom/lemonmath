import downloads from '../data/library-dropbox-downloads.json' with { type: 'json' };

const prefix = '/api/dropbox-preview/';
const origin = 'https://kho-goc.lemonmath.com/tai-lieu/kho-dropbox-da-ra-soat-20261204/';
const files = new Map(Object.values(downloads)
  .filter(({ path }) => /^[a-z0-9-]+\.pdf$/i.test(path))
  .map(({ path, bytes }) => [path, bytes]));

export async function serveDropboxPreview(request) {
  const { pathname } = new URL(request.url);
  if (!pathname.startsWith(prefix)) return null;
  const name = pathname.slice(prefix.length);
  const size = files.get(name);
  if (!size) return new Response(null, { status: 404 });
  const { method } = request;
  if (method !== 'GET' && method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  }

  const headers = new Headers({
    'Accept-Ranges': 'bytes',
    'Content-Type': 'application/pdf',
    'Content-Length': String(size),
    'X-Robots-Tag': 'noindex',
    'X-Content-Type-Options': 'nosniff',
  });
  if (method === 'HEAD') return new Response(null, { headers });

  const range = request.headers.get('Range');
  if (range && !/^bytes=\d+-\d+$/.test(range)) {
    return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
  }

  let source;
  try {
    source = await fetch(origin + name, {
      headers: range ? { Range: range } : {},
      redirect: 'error'
    });
  } catch {
    return new Response(null, { status: 502 });
  }
  if ((range ? source.status !== 206 : source.status !== 200) ||
      !source.headers.get('Content-Type')?.startsWith('application/pdf')) {
    await source.body?.cancel();
    return new Response(null, { status: 502 });
  }
  for (const key of ['Content-Range', 'Content-Length', 'ETag', 'Cache-Control']) {
    const value = source.headers.get(key);
    if (value) headers.set(key, value);
  }
  return new Response(source.body, { status: source.status, headers });
}
