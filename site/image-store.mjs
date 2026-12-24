// Pictures kept in R2 instead of the site's own files (24/12/2026: Workers Free allows 20,000 files per version).
// The address on the page does not change: /assets/img/ngan-hang/x.png is read from <bucket>/hinh-web/assets/img/ngan-hang/x.png.
// So question banks, homework already handed out, PDF/Word export and offline packs keep working, with no CORS involved.
// Folders: site/r2-images.json (also used by tools/r2-images.js, and listed in run_worker_first of site/wrangler.jsonc).
import config from './r2-images.json' with { type: 'json' };

const TYPES = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', svg: 'image/svg+xml', webp: 'image/webp', gif: 'image/gif' };

export async function storedImage(request, bucket) {
  if (!bucket || !['GET', 'HEAD'].includes(request.method)) return null;
  let path;
  try { path = decodeURIComponent(new URL(request.url).pathname).slice(1); } catch { return null; }
  const type = TYPES[path.split('.').at(-1).toLowerCase()];
  if (!type || path.includes('..') || !config.folders.some((folder) => path.startsWith(folder))) return null;
  const key = config.prefix + path;
  const head = request.method === 'HEAD';
  // one ETag, with or without the weak mark that Cloudflare adds when it compresses an SVG
  const known = /^(?:W\/)?"([^"]+)"$/.exec(request.headers.get('If-None-Match')?.trim() ?? '')?.[1];
  const object = head ? await bucket.head(key) : await bucket.get(key, known ? { onlyIf: { etagDoesNotMatch: known } } : undefined);
  if (!object) return null;   // not in the store: the site's own file, or its 404 page
  const headers = new Headers({
    'Content-Type': type,
    'Cache-Control': 'public, max-age=86400',
    'ETag': object.httpEtag,
    'X-Content-Type-Options': 'nosniff'
  });
  if (!head && !object.body) return new Response(null, { status: 304, headers });   // the browser's copy is still good
  headers.set('Content-Length', String(object.size));
  return new Response(head ? null : object.body, { headers });
}
