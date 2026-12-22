import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => ({
  base: mode === 'github-pages' ? '/RedPrint/' : '/',
  plugins: [react({ jsxImportSource: '@site' })],
  resolve: {
    alias: { '@site': fileURLToPath(new URL('./src/site', import.meta.url)) },
  },
}));
