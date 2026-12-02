import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import { PAGES, SITE_URL, SITE_NAME, DEFAULT_IMAGE, fullTitle } from './src/seo/pages.js'

// Search engines and link previews (WhatsApp, Facebook, X) read a page's HTML before (or without) running it, and
// this app serves one index.html for every address. So each public page in src/seo/pages.js gets its own copy:
// its title, description, canonical and preview tags in the head, and a short text summary with links in #root,
// which the app replaces as it starts (the start-up loader covers it meanwhile). staticwebapp.config.json serves
// each copy for its address; the build fails if one is missing there. The sitemap is written from the same list.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const urlOf = (p) => SITE_URL + p
const head = (p, page) => {
  const title = esc(fullTitle(page.title)), desc = esc(page.description), img = page.image || DEFAULT_IMAGE
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${desc}" />`,
    '<meta name="robots" content="index, follow" />',
    `<link rel="canonical" href="${urlOf(p)}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${desc}" />`,
    `<meta property="og:url" content="${urlOf(p)}" />`,
    `<meta property="og:image" content="${img.url}" />`,
    `<meta property="og:image:width" content="${img.width}" />`,
    `<meta property="og:image:height" content="${img.height}" />`,
    `<meta property="og:image:alt" content="${esc(img.alt)}" />`,
    `<meta property="og:locale" content="${page.lang === 'te' ? 'te_IN' : 'en_IN'}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${desc}" />`,
    `<meta name="twitter:image" content="${img.url}" />`,
    ...(page.head || []),
  ].join('\n    ')
}
const body = (page) => `<main><h1>${esc(page.heading || page.title)}</h1>${(page.text || [page.description]).map((t) => `<p>${esc(t)}</p>`).join('')}`
  + `<nav>${Object.entries(PAGES).map(([p, { label }]) => `<a href="${p}">${esc(label)}</a>`).join(' · ')}</nav></main>`
const fill = (html, p) => {
  const page = PAGES[p]
  return html // (function replacements, so a "$" in the copy is never read as a pattern)
    .replace(/<html lang="[^"]*"/, () => `<html lang="${page.lang || 'en'}"`)
    .replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, () => `<!--seo-->\n    ${head(p, page)}\n    <!--/seo-->`)
    .replace(/<!--seo-body-->[\s\S]*?<!--\/seo-body-->/, () => `<!--seo-body-->${body(page)}<!--/seo-body-->`)
}
const seoPages = () => ({
  name: 'seo-pages',
  transformIndexHtml: (html) => fill(html, '/'), // the home page's own head (dev and build); also every other address's fallback
  writeBundle({ dir }) {
    const index = fs.readFileSync(path.join(dir, 'index.html'), 'utf8')
    const routes = JSON.parse(fs.readFileSync(path.join(dir, 'staticwebapp.config.json'), 'utf8')).routes || []
    for (const [p, page] of Object.entries(PAGES)) {
      if (page.file === 'index.html') continue
      if (!routes.some((r) => r.route === p && r.rewrite === `/${page.file}`))
        throw new Error(`seo-pages: add { "route": "${p}", "rewrite": "/${page.file}" } to public/staticwebapp.config.json`)
      fs.writeFileSync(path.join(dir, page.file), fill(index, p))
    }
    const urls = Object.keys(PAGES).map((p) => `  <url><loc>${urlOf(p)}</loc></url>`).join('\n')
    fs.writeFileSync(path.join(dir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
  },
})

export default defineConfig({
  plugins: [react(), seoPages()],
  base: '/',
  build: {
    outDir: 'build',
    assetsDir: 'assets',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
          chat: ['@microsoft/signalr'],
        }
      }
    },
    chunkSizeWarningLimit: 600,
  },
  server: {
    port: 5173,
    strictPort: true, // fail fast if 5173 is occupied rather than silently using 5174
    proxy: {
      '/api': {
        target: 'http://localhost:7219',
        changeOrigin: true,
      }
    }
  }
})
