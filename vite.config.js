import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcjs from '@tailwindcss/vite'

const SITE_URL = 'https://iosinsights.ca'

// GitHub Pages answers 404 for any URL without a matching file, which keeps
// search engines from indexing it. Write a copy of index.html for every route
// in src/App.jsx, plus a sitemap. Service pages are picked up automatically
// from the slugs in ServicesPage.jsx; add any other new route to `routes`.
function staticRoutes() {
  let outDir
  return {
    name: 'static-routes',
    apply: 'build',
    configResolved(config) {
      outDir = join(config.root, config.build.outDir)
    },
    closeBundle() {
      const servicesPage = readFileSync(new URL('./src/pages/ServicesPage.jsx', import.meta.url), 'utf8')
      const slugs = [...servicesPage.matchAll(/^\s*slug: "([\w-]+)"/gm)].map((match) => match[1])
      if (slugs.length === 0) throw new Error('static-routes: no service slugs found in ServicesPage.jsx')

      const routes = ['/approach', '/services', '/blog', ...slugs.map((slug) => `/services/${slug}`)]
      const html = readFileSync(join(outDir, 'index.html'), 'utf8')
      const withCanonical = (route) =>
        html.replace('</head>', `  <link rel="canonical" href="${SITE_URL}${route}" />\n  </head>`)

      for (const route of routes) {
        // Both forms, so the URL works with and without a trailing slash.
        for (const file of [`${route}.html`, `${route}/index.html`]) {
          const path = join(outDir, file)
          mkdirSync(dirname(path), { recursive: true })
          writeFileSync(path, withCanonical(route))
        }
      }

      const urls = ['/', ...routes].map((route) => `  <url><loc>${SITE_URL}${route}</loc></url>`)
      writeFileSync(
        join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
      )
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcjs(), staticRoutes()],
})
