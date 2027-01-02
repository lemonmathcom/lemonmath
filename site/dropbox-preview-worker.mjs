import { skillVideo } from './skill-video.mjs';
import { serveDropboxPreview } from './dropbox-preview.mjs';
import { documentLink } from './document-links.mjs';
import { storedImage } from './image-store.mjs';
import { storedDocument } from './document-store.mjs';
import { storedSearch } from './search-store.mjs';

export default {
  async fetch(request, env) {
    return await documentLink(request, env.ASSETS) ?? await storedImage(request, env.LIBRARY_PDFS) ?? await storedDocument(request, env.LIBRARY_PDFS) ?? await storedSearch(request, env.LIBRARY_PDFS) ?? await skillVideo(request, env.ASSETS) ?? await serveDropboxPreview(request, env.DROPBOX_PDFS, env.LIBRARY_PDFS) ?? env.ASSETS.fetch(request);
  }
};
