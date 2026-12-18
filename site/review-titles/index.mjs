// Keep the original QR service authoritative for the document, PDFs and security headers.
export function reviewHandler(titles) {
  return {
    async fetch(request, env) {
      const { hostname, pathname } = new URL(request.url);
      const title = titles.get(pathname);
      if (!title || hostname !== 'lemonmath.com' || !['GET', 'HEAD'].includes(request.method)) {
        return env.QR.fetch(request);
      }
      const upstream = new Request(request);
      for (const name of ['if-none-match', 'if-modified-since', 'range', 'if-range']) upstream.headers.delete(name);
      const response = await env.QR.fetch(upstream);
      if (response.status !== 200 || !/^text\/html\b/i.test(response.headers.get('content-type') || '')) return response;
      const headers = new Headers(response.headers);
      for (const name of ['etag', 'last-modified', 'content-length', 'content-encoding', 'accept-ranges', 'content-md5', 'digest']) headers.delete(name);
      if (request.method === 'HEAD') return new Response(null, { headers });
      const html = await response.text();
      const safe = title.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
      const updated = html.replace(/<title>[^<]*<\/title>/i, () => '<title>' + safe + ' | Lemonmath</title>')
        .replace(/<h1>[^<]*<\/h1>/i, () => '<h1>' + safe + '</h1>');
      return new Response(updated, { headers });
    }
  };
}
