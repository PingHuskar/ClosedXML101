import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Copies index.html to 404.html so static hosts (GitHub Pages, Netlify, Cloudflare Pages…)
 * serve the app for unknown paths, and the app shows its own 404 page.
 */
function notFoundPage(): Plugin {
  let outDir = 'dist';
  return {
    name: 'spa-404-page',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      copyFileSync(resolve(outDir, 'index.html'), resolve(outDir, '404.html'));
    },
  };
}

export default defineConfig({
  plugins: [react(), notFoundPage()],
  // Absolute so assets load from any URL depth (needed for the 404 page).
  // Hosting in a sub-folder? Build with e.g. BASE_PATH=/closedxml101/ npm run build
  base: process.env.BASE_PATH ?? '/',
});
