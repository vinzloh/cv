import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  adapter: cloudflare({}),
  integrations: [react()],
  output: 'server',
  vite: {
    esbuild: {
      // Cloudflare client bundles must not rely on a global `React` for JSX.
      jsx: 'automatic',
    },
  },
});
