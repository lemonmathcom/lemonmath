// Short links printed on Lemonmath sheets: /mo/<slug> or /mo/<slug>/ -> the document page.
// The table is dist/mo/links.json, written by tools/build.js (writeDocumentLinks). One table file replaces the
// 2.633 small redirect pages the site had until 19/12/2026, so the printed links keep working with far fewer files.
let cached = null;

async function table(assets, url) {
  if (!cached) {
    cached = assets.fetch(new Request(new URL('/mo/links.json', url))).then(async (res) => {
      if (!res.ok) throw new Error('links.json ' + res.status);
      return res.json();
    });
    cached.catch(() => { cached = null; });   // try again on the next request after a failure
  }
  return cached;
}

export async function documentLink(request, assets) {
  if (!['GET', 'HEAD'].includes(request.method)) return null;
  const url = new URL(request.url);
  const match = /^\/mo\/([a-z0-9]+(?:-[a-z0-9]+)*)\/?$/.exec(url.pathname);
  if (!match) return null;
  let links;
  try { links = await table(assets, url); } catch { return null; }
  const target = Object.hasOwn(links, match[1]) ? links[match[1]] : null;
  if (typeof target !== 'string' || !target.startsWith('/') || target.startsWith('//')) return null;
  return new Response(null, { status: 302, headers: {
    Location: new URL(target, url).href,
    'Cache-Control': 'public, max-age=3600',
    'X-Robots-Tag': 'noindex'
  } });
}

export function resetDocumentLinks() { cached = null; }   // for tests
