// Downloads (PDF, Word, ZIP) kept in R2 instead of the site's own files (01/01/2027: Workers Free allows 20,000 files
// per version, and these were about 5,000 of them). The address on the page does not change:
// /vi/cuoi-hk2/tai-ve/ck2-10/ck2-10-de-01.pdf is read from <bucket>/tep-web/vi/cuoi-hk2/tai-ve/ck2-10/ck2-10-de-01.pdf.
// Same origin as the page, so <a download> still saves the file and the PDF viewer needs no CORS.
// One byte range is answered (the PDF viewer asks for 512 KB pieces). Types and prefix: "documents" in site/r2-images.json
// (also used by tools/r2-images.js; "/*.pdf", "/*.docx", "/*.zip" are in run_worker_first of site/wrangler.jsonc).
import config from './r2-images.json' with { type: 'json' };

const TYPES = {
  pdf: 'application/pdf',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  zip: 'application/zip'
};
const bare = (tag) => (tag || '').trim().replace(/^W\//, '');

/* "bytes=10-19" -> { offset: 10, length: 10 }, "bytes=-5" -> { suffix: 5 }, "bytes=7-" -> { offset: 7 }; anything else null */
export function parseRange(value) {
  const m = /^bytes=(\d*)-(\d*)$/i.exec((value || '').trim());
  if (!m || (!m[1] && !m[2])) return null;
  if (!m[1]) return Number(m[2]) > 0 ? { suffix: Number(m[2]) } : null;
  const offset = Number(m[1]);
  if (!m[2]) return { offset };
  const end = Number(m[2]);
  return end >= offset ? { offset, length: end - offset + 1 } : null;
}

export async function storedDocument(request, bucket) {
  if (!bucket || !config.documents || !['GET', 'HEAD'].includes(request.method)) return null;
  let path;
  try { path = decodeURIComponent(new URL(request.url).pathname).slice(1); } catch { return null; }
  const ext = path.split('.').at(-1).toLowerCase();
  if (!config.documents.types.includes(ext) || !TYPES[ext] || path.includes('..') || path.startsWith('api/')) return null;
  const key = config.documents.prefix + path;
  const head = request.method === 'HEAD';
  const headers = (object) => new Headers({
    'Content-Type': TYPES[ext],
    'Cache-Control': 'public, max-age=3600',
    'ETag': object.httpEtag,
    'Accept-Ranges': 'bytes',
    'X-Content-Type-Options': 'nosniff'
  });

  if (head) {
    const object = await bucket.head(key);
    if (!object) return null;
    const h = headers(object);
    h.set('Content-Length', String(object.size));
    return new Response(null, { headers: h });
  }

  const range = parseRange(request.headers.get('Range'));
  if (range) {
    let object;
    try { object = await bucket.get(key, { range }); } catch { object = undefined; }
    if (object === null) return null;   // not in the store: the site's own file, or its 404 page
    if (object === undefined) {         // a piece past the end of the file
      const info = await bucket.head(key);
      if (!info) return null;
      return new Response(null, { status: 416, headers: { 'Accept-Ranges': 'bytes', 'Content-Range': 'bytes */' + info.size } });
    }
    const ifRange = request.headers.get('If-Range');
    if (!ifRange || bare(ifRange) === bare(object.httpEtag)) {
      const start = 'suffix' in range ? Math.max(0, object.size - range.suffix) : range.offset;
      if (start >= object.size) {
        return new Response(null, { status: 416, headers: { 'Accept-Ranges': 'bytes', 'Content-Range': 'bytes */' + object.size } });
      }
      const end = 'length' in range ? Math.min(object.size, range.offset + range.length) - 1 : object.size - 1;
      const h = headers(object);
      h.set('Content-Length', String(end - start + 1));
      h.set('Content-Range', 'bytes ' + start + '-' + end + '/' + object.size);
      return new Response(object.body, { status: 206, headers: h });
    }
    // the reader's pieces belong to an older copy of the file: fall through and send the whole new one
  }

  const known = bare(request.headers.get('If-None-Match')).replace(/"/g, '');
  const object = await bucket.get(key, known && !range ? { onlyIf: { etagDoesNotMatch: known } } : undefined);
  if (!object) return null;
  const h = headers(object);
  if (!object.body) return new Response(null, { status: 304, headers: h });   // the browser's copy is still good
  h.set('Content-Length', String(object.size));
  return new Response(object.body, { headers: h });
}
