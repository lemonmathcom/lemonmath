// Full-text search index (Pagefind) kept in R2 instead of the site's own files (02/01/2027: Workers Free allows 20,000
// files per version, and the index was about 2,200 of them). The address does not change: /pagefind/pagefind.js is read
// from <bucket>/tim-kiem-web/pagefind/pagefind.js, so site.js and Pagefind load it from the same origin as before.
// Prefix and folder: "search" in site/r2-images.json (tools/r2-images.js uploads it; "/pagefind/*" is in run_worker_first).
import config from './r2-images.json' with { type: 'json' };

const TYPES = { js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', json: 'application/json' };

export async function storedSearch(request, bucket) {
  const search = config.search;
  if (!bucket || !search || !['GET', 'HEAD'].includes(request.method)) return null;
  let path;
  try { path = decodeURIComponent(new URL(request.url).pathname).slice(1); } catch { return null; }
  if (!path.startsWith(search.folder) || path.includes('..') || path.endsWith('/')) return null;
  const key = search.prefix + path;
  const head = request.method === 'HEAD';
  const known = /^(?:W\/)?"([^"]+)"$/.exec(request.headers.get('If-None-Match')?.trim() ?? '')?.[1];
  const object = head ? await bucket.head(key) : await bucket.get(key, known ? { onlyIf: { etagDoesNotMatch: known } } : undefined);
  if (!object) return null;   // not in the store: the site's own file, or its 404 page
  // names under fragment/ and index/ and *.pf_meta change with their content; the others keep their name between builds
  const hashed = /\/(fragment|index)\/|\.pf_meta$/.test(path);
  const headers = new Headers({
    'Content-Type': TYPES[path.split('.').at(-1).toLowerCase()] || 'application/octet-stream',
    'Cache-Control': hashed ? 'public, max-age=86400' : 'public, max-age=300',
    'ETag': object.httpEtag,
    'X-Content-Type-Options': 'nosniff'
  });
  if (!head && !object.body) return new Response(null, { status: 304, headers });
  headers.set('Content-Length', String(object.size));
  return new Response(head ? null : object.body, { headers });
}
