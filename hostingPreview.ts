import type { Plugin } from 'vite';
import superstatic from 'superstatic/lib/superstatic.js';

import { hosting } from './firebase.json';

export const hostingPreview = (): Plugin => ({
  name: 'hosting-preview',
  configurePreviewServer: ({ config, middlewares }) => {
    const serveFile = superstatic({
      config: { ...hosting, public: config.build.outDir },
      fallthrough: false,
    });
    middlewares.use((request, response, next) =>
      request.url?.startsWith('/api/')
        ? next()
        : serveFile(request, response, next),
    );
  },
});
