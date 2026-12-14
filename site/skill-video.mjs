// Short, locally hosted skill clips. The static asset binding may return the
// entire file for Range requests. Support one byte range for native players.
export async function skillVideo(request, assets) {
  if (!['GET', 'HEAD'].includes(request.method) ||
      !/^\/assets\/skill-video\/S\d{2}-(vi|en)\.mp4$/.test(new URL(request.url).pathname)) return null;
  const source = await assets.fetch(request);
  if (source.status !== 200 || !source.headers.get('content-type')?.startsWith('video/mp4')) return source;
  const headers = new Headers(source.headers);
  headers.set('Accept-Ranges', 'bytes');
  const full = () => new Response(source.body, { status: 200, headers });
  const range = /^bytes=(\d*)-(\d*)$/i.exec(request.headers.get('Range') || '');
  const validator = request.headers.get('If-Range');
  if (request.method === 'HEAD' || !range || (!range[1] && !range[2]) ||
      (validator && validator !== headers.get('ETag') && validator !== headers.get('Last-Modified'))) return full();

  // These 24 assets are each under 1 MB. Bound memory if a future asset is larger.
  const size = Number(headers.get('Content-Length'));
  if (!Number.isSafeInteger(size) || size < 1 || size > 5000000 || headers.has('Content-Encoding')) return full();
  const suffix = !range[1];
  const start = suffix ? Math.max(0, size - Number(range[2])) : Number(range[1]);
  const end = suffix || !range[2] ? size - 1 : Math.min(Number(range[2]), size - 1);
  if (start > end || start >= size) {
    await source.body?.cancel();
    return new Response(null, { status: 416, headers: { 'Accept-Ranges': 'bytes', 'Content-Range': 'bytes */' + size } });
  }
  const bytes = await source.arrayBuffer();
  if (bytes.byteLength !== size) throw new Error('Inconsistent video length');
  headers.set('Content-Length', String(end - start + 1));
  headers.set('Content-Range', 'bytes ' + start + '-' + end + '/' + size);
  return new Response(bytes.slice(start, end + 1), { status: 206, headers });
}
