import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'cv',
    compatibilityDate: '2025-05-21',
    compatibilityFlags: ['nodejs_compat'],
  },
});
