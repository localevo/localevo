import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

const site = JSON.parse(readFileSync(new URL('./src/utils/site.json', import.meta.url), 'utf8'));
const pages = [site.about, ...Object.keys(site.services), ...site.policies];

export default defineConfig({
  site: site.origin,
  output: 'static',
  build: { format: 'directory' },
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  vite: {
    plugins: [{
      name: 'localevo-trailing-slash',
      configureServer(server) {
        server.middlewares.use((request, response, next) => {
          const url = request.url ?? '';
          const [path] = url.split('?');
          if (!pages.includes(path + '/')) return next();
          response.writeHead(301, { Location: path + '/' + url.slice(path.length) });
          response.end();
        });
      },
    }],
  },
  integrations: [react(), tailwind()],
});
