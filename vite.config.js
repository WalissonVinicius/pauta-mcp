import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

export default defineConfig({
  root: resolve(import.meta.dirname, 'web'),
  base: './',
  plugins: [react()],
  build: {
    license: { fileName: 'licenses/dependencies.md' },
    outDir: resolve(import.meta.dirname, 'dist'),
    emptyOutDir: true
  },
  server: { host: '127.0.0.1', port: 4320, strictPort: true }
});
