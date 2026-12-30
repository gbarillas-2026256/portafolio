import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Base relativa './' para desplegar sin cambios tanto en GitHub Pages (/portafolio/)
// como en Cloudflare Workers/Pages (dominio raíz /).
export default defineConfig(({ mode }) => {
  const { VITE_SITE_URL } = loadEnv(mode, '.', 'VITE_');
  const siteUrl = VITE_SITE_URL ? new URL(VITE_SITE_URL) : null;
  if (siteUrl) {
    siteUrl.pathname = siteUrl.pathname.replace(/\/?$/, '/');
    siteUrl.search = '';
    siteUrl.hash = '';
  }
  const socialImage = siteUrl ? new URL('images/brand/og-card-portafolio.jpg', siteUrl).href : null;
  return {
    base: './',
    plugins: [react(), {
      name: 'site-metadata',
      transformIndexHtml() {
        return siteUrl ? [
          { tag: 'link', attrs: { rel: 'canonical', href: siteUrl.href }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:url', content: siteUrl.href }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:image', content: socialImage }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:image:type', content: 'image/jpeg' }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:image:height', content: '630' }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:image:alt', content: 'Credencial digital estilo NERV de Gustavo Barillas — Portafolio Web' }, injectTo: 'head' },
          { tag: 'meta', attrs: { name: 'twitter:image', content: socialImage }, injectTo: 'head' },
        ] : [];
      },
    }],
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      sourcemap: false,
    },
    server: {
      port: 5175,
      strictPort: false,
    },
  };
});
