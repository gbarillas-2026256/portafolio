import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base relativa './' para desplegar sin cambios tanto en GitHub Pages (/portafolio/)
// como en Cloudflare Workers/Pages (dominio raíz /).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
  server: {
    port: 5175,
    strictPort: false,
  },
});
