import { fileURLToPath } from 'node:url';

import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig(({ command }) => ({
  // Set to the folder of this file, so `bun run site:build` works from the repository root.
  root: fileURLToPath(new URL('.', import.meta.url)),
  // Relative URLs work both on GitHub Pages, under /obi-e2e/, and when a build is opened from disk.
  base: './',
  plugins: [react(), tailwindcss()],
  // `bun run site:fixtures` writes fake runs into `fixtures/`, and only the dev server serves them.
  // The build has no public directory, so a fake `runs.json` cannot replace the real one.
  publicDir: command === 'serve' && 'fixtures',
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // Not published, because the reports beside the page already take several megabytes.
    sourcemap: false,
    // react-dom and motion make up most of the bundle, about 170 kB gzipped in total. Splitting
    // them gains nothing on a page this small.
    chunkSizeWarningLimit: 700,
  },
}));
