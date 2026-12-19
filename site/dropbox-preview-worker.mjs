import { skillVideo } from './skill-video.mjs';
import { serveDropboxPreview } from './dropbox-preview.mjs';
import { documentLink } from './document-links.mjs';

export default {
  async fetch(request, env) {
    return await documentLink(request, env.ASSETS) ?? await skillVideo(request, env.ASSETS) ?? await serveDropboxPreview(request, env.DROPBOX_PDFS, env.LIBRARY_PDFS) ?? env.ASSETS.fetch(request);
  }
};
