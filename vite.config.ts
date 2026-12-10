import path from 'path';
import fs from 'fs';
import {defineConfig, type Plugin} from 'vite';

// The pages load assets/style.css and assets/app.js as plain (non-module) files,
// so Vite does not bundle them. Copy them into dist/ so the built site keeps its styling & logic.
function copyStaticAssets(): Plugin {
  return {
    name: 'copy-eventaura-assets',
    apply: 'build',
    // Vite adds crossorigin to the bundled stylesheet link, which browsers block on file:// — strip it.
    transformIndexHtml: {
      order: 'post',
      handler(html: string) {
        return html.replace(/ crossorigin(="[^"]*")?/g, '');
      },
    },
    closeBundle() {
      fs.cpSync(path.resolve(__dirname, 'assets'), path.resolve(__dirname, 'dist/assets'), {recursive: true});
    },
  };
}

export default defineConfig(() => {
  return {
    base: './',
    plugins: [copyStaticAssets()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          events: path.resolve(__dirname, 'event-management.html'),
          weddings: path.resolve(__dirname, 'wedding-management.html'),
          dashboard: path.resolve(__dirname, 'dashboard.html'),
          services: path.resolve(__dirname, 'services.html'),
          reports: path.resolve(__dirname, 'reports.html'),
          admin: path.resolve(__dirname, 'admin', 'index.html'),
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
