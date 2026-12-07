import { defineConfig } from 'vite';
// Relative base so the build works on GitHub Pages sub-paths, Netlify, Vercel or any static host.
export default defineConfig({ base: './', build: { outDir: 'dist', assetsInlineLimit: 0 } });
