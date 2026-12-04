import downloads from '../data/library-dropbox-downloads.json' with { type: 'json' };

const prefix = '/api/dropbox-preview/';
const objectPrefix = 'tai-lieu/kho-dropbox-da-ra-soat-20261204/';
const origin = 'https://kho-goc.lemonmath.com/';
const files = new Map(Object.values(downloads)
  .filter(({ path }) => /^[a-z0-9-]+\.pdf$/i.test(path))
  .map(({ path, bytes }) => [path, bytes]));

export async function serveDropboxPreview(request, bucket) {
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

  const key = objectPrefix + name;
  const range = request.headers.get('Range');
  const match = /^bytes=(\d+)-(\d+)$/.exec(range ?? '');
  const offset = Number(match?.[1]);
  const end = Math.min(Number(match?.[2]), size - 1);
  if (range && !(Number.isSafeInteger(offset) && Number.isSafeInteger(end) && offset <= end)) {
    return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
  }

  if (bucket) {
    const length = end - offset + 1;
    const object = await bucket.get(key, range ? { range: { offset, length } } : undefined);
    if (!object) return new Response(null, { status: 404 });
    object.writeHttpMetadata(headers);
    headers.set('ETag', object.httpEtag);
    if (range) {
      headers.set('Content-Length', String(length));
      headers.set('Content-Range', 'bytes ' + offset + '-' + end + '/' + object.size);
    }
    return new Response(object.body, { status: range ? 206 : 200, headers });
  }

  // The local development server reads the same public object over HTTPS.
  let source;
  try {
    source = await fetch(origin + key, {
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
