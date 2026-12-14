import { skillVideo } from './skill-video.mjs';
import { serveDropboxPreview } from './dropbox-preview.mjs';

export default {
  async fetch(request, env) {
    return await skillVideo(request, env.ASSETS) ?? await serveDropboxPreview(request, env.DROPBOX_PDFS, env.LIBRARY_PDFS) ?? env.ASSETS.fetch(request);
  }
};
