import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

// Link previews (WhatsApp, Facebook, X) read the page's HTML without running it, so /sankranti gets its own copy of
// index.html with the campaign's title, description and picture (served for /sankranti by staticwebapp.config.json).
const SANKRANTI = {
  url: 'https://www.festiveguest.com/sankranti',
  title: 'ఇంకొకరికి చోటు — ఈ సంక్రాంతి, గోదావరి ఇళ్లలో | FestiveGuest',
  description: 'సంక్రాంతి అంటేనే ఇంటికి రావడం. గోదావరి కుటుంబాలు ఇంకొకరికి చోటు చేస్తున్నాయి. One more at the table: host a guest, or find a home for Sankranti.',
  image: 'https://www.festiveguest.com/assets/og-sankranti.jpg',
}
const meta = (html, attr, key, value) =>
  html.replace(new RegExp(`(<meta ${attr}="${key}" content=")[^"]*`), (_, start) => start + value)
const sankrantiPage = () => ({
  name: 'sankranti-page',
  apply: 'build',
  writeBundle({ dir }) {
    let html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8')
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${SANKRANTI.title}</title>`)
      .replace(/(<link rel="canonical" href=")[^"]*/, (_, start) => start + SANKRANTI.url)
      // the headings' serif starts loading with the page (it then arrives while the start-up loader still shows)
      .replace('</head>', '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+Telugu:wght@500;700&display=swap" />\n</head>')
    html = meta(html, 'name', 'description', SANKRANTI.description)
    html = meta(html, 'property', 'og:title', SANKRANTI.title)
    html = meta(html, 'property', 'og:description', SANKRANTI.description)
    html = meta(html, 'property', 'og:url', SANKRANTI.url)
    html = meta(html, 'property', 'og:image', SANKRANTI.image)
    html = meta(html, 'property', 'og:locale', 'te_IN')
    html = meta(html, 'name', 'twitter:card', 'summary_large_image')
    html = meta(html, 'name', 'twitter:title', SANKRANTI.title)
    html = meta(html, 'name', 'twitter:description', SANKRANTI.description)
    html = meta(html, 'name', 'twitter:image', SANKRANTI.image)
    fs.writeFileSync(path.join(dir, 'sankranti.html'), html)
  },
})

export default defineConfig({
  plugins: [react(), sankrantiPage()],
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
