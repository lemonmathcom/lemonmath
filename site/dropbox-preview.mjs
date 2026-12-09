import archive from '../data/library-dropbox.json' with { type: 'json' };
import downloads from '../data/library-dropbox-downloads.json' with { type: 'json' };
import clean from '../data/library-dropbox-clean.json' with { type: 'json' };
import library from '../data/library.json' with { type: 'json' };
import webPapers from '../data/library-web-papers.json' with { type: 'json' };

const prefix = '/api/dropbox-preview/';
const archiveRoot = 'tai-lieu/kho-dropbox/';
const reviewedRoot = 'tai-lieu/kho-dropbox-da-ra-soat-20261204/';
const cleanRoot = 'tai-lieu/kho-dropbox-sach/';
const archiveOrigin = 'https://kho-goc.lemonmath.com/';
const libraryOrigin = 'https://tai-lieu.lemonmath.com/';
const files = new Map();
for (const [key, size] of archive) {
  if (size > 0 && /\.pdf$/i.test(key) && !Object.hasOwn(downloads, key) && !Object.hasOwn(clean, key)) {
    files.set('archive/' + key, { key: archiveRoot + key, size, origin: archiveOrigin });
  }
}
for (const { path, bytes } of Object.values(clean)) {
  if (/^kho-(?:de|phieu|tai-lieu)\/[a-z0-9][a-z0-9._/-]*\.pdf$/.test(path)) {
    files.set('sach/' + path, { key: cleanRoot + path, size: bytes, origin: archiveOrigin });
  }
}
for (const { path, bytes } of Object.values(downloads)) {
  if (/^[a-z0-9-]+\.pdf$/i.test(path)) files.set(path, { key: reviewedRoot + path, size: bytes, origin: archiveOrigin });
}
for (const row of library) {
  for (const key of [row.tep_pdf, row.tep_loi_giai]) {
    if (key && /^(?:kho-de-thi|tai-lieu)\/[A-Za-z0-9_/-]+\.pdf$/i.test(key)) {
      files.set('library/' + key, { key, origin: libraryOrigin });
    }
  }
}

for (const { storage } of webPapers) {
  if (!storage) continue;
  files.set('library/' + storage.key, { key: storage.key, size: storage.bytes, origin: libraryOrigin });
}

export async function serveDropboxPreview(request, archiveBucket, libraryBucket) {
  const { pathname } = new URL(request.url);
  if (!pathname.startsWith(prefix)) return null;
  let file;
  try {
    file = files.get(decodeURIComponent(pathname.slice(prefix.length)));
  } catch {
    return new Response(null, { status: 400 });
  }
  if (!file) return new Response(null, { status: 404 });
  const { method } = request;
  if (method !== 'GET' && method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  }

  const { key, origin } = file;
  const range = method === 'GET' ? request.headers.get('Range') : null;
  const match = /^bytes=(\d+)-(\d+)$/.exec(range ?? '');
  const offset = Number(match?.[1]);
  const last = Number(match?.[2]);
  const headers = new Headers({
    'Accept-Ranges': 'bytes',
    'Content-Type': 'application/pdf',
    'X-Robots-Tag': 'noindex',
    'X-Content-Type-Options': 'nosniff',
  });

  const bucket = origin === archiveOrigin ? archiveBucket : libraryBucket;
  if (bucket) {
    if (method === 'HEAD') {
      const metadata = await bucket.head(key);
      if (!metadata) return new Response(null, { status: 404 });
      headers.set('Content-Length', String(metadata.size));
      headers.set('ETag', metadata.httpEtag);
      return new Response(null, { headers });
    }

    const validRange = Number.isSafeInteger(offset) && Number.isSafeInteger(last) && offset <= last;
    const unsatisfiable = async () => {
      const size = file.size ?? (await bucket.head(key))?.size;
      if (!size) return new Response(null, { status: 404 });
      return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
    };
    if (range && (!validRange || (file.size && offset >= file.size))) return unsatisfiable();

    const length = last - offset + 1;
    let object;
    try {
      object = await bucket.get(key, range ? { range: { offset, length } } : undefined);
    } catch (error) {
      if (range && error.message?.endsWith('(10039)')) return unsatisfiable();
      throw error;
    }
    if (!object) return new Response(null, { status: 404 });
    if (range) {
      const actualLength = object.range?.length ?? Math.min(length, object.size - offset);
      headers.set('Content-Range', 'bytes ' + offset + '-' + (offset + actualLength - 1) + '/' + object.size);
      headers.set('Content-Length', String(actualLength));
    } else {
      headers.set('Content-Length', String(object.size));
    }
    headers.set('ETag', object.httpEtag);
    // The public download can be refreshed under the same key when a worksheet is revised.
    headers.set('Cache-Control', 'private, max-age=300');
    return new Response(object.body, { status: range ? 206 : 200, headers });
  }

  // The local development server reads the same public object over HTTPS.
  const url = origin + key.split('/').map(encodeURIComponent).join('/');
  let source;
  try {
    source = await fetch(url, { method, headers: range ? { Range: range } : {}, redirect: 'error' });
  } catch {
    return new Response(null, { status: 502 });
  }
  if (!(source.ok && source.headers.get('Content-Type')?.startsWith('application/pdf'))) {
    await source.body?.cancel();
    return new Response(null, { status: [404, 416].includes(source.status) ? source.status : 502 });
  }
  for (const field of ['Content-Range', 'Content-Length', 'ETag', 'Cache-Control']) {
    const value = source.headers.get(field);
    if (value) headers.set(field, value);
  }
  return new Response(source.body, { status: source.status, headers });
}
