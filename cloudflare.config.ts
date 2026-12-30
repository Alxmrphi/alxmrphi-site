import { defineConfig } from 'cf/config';

// The name becomes part of the free address: alxmrphi-site.<account>.workers.dev
export default defineConfig({
  worker: {
    name: 'alxmrphi-site',
    compatibilityDate: '2026-12-30',
  },
});
