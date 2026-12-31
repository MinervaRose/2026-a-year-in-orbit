import { defineConfig } from 'vite';

export default defineConfig({
  base: '/2026-a-year-in-orbit/',
  server: { watch: { ignored: ['**/review', '**/review/**'] } }
});
