import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://0ppaikoa.github.io',
  base: '/daigaku-no-iiwake',
  vite: {
    server: {
      allowedHosts: ['.ouchiserver.aokiapp.com'],
    },
  },
});
