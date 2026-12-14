import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The app is published to GitHub Pages at https://diegochagas.github.io/seasons/,
// so assets must be served from /seasons/ and `npm run deploy` publishes build/.
export default defineConfig({
  base: '/seasons/',
  plugins: [react()],
  build: { outDir: 'build' },
  test: { environment: 'jsdom' },
});
