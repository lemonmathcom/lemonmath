import { serveDropboxPreview } from './dropbox-preview.mjs';

export default {
  async fetch(request, env) {
    return await serveDropboxPreview(request) ?? env.ASSETS.fetch(request);
  }
};
