import { writeFileSync, readFileSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')
const distDir = resolve(root, 'dist')
const publicDir = resolve(root, 'public')

function loadEnv() {
  const path = resolve(root, '.env')
  if (!existsSync(path)) return {}
  const text = readFileSync(path, 'utf8')
  const env = {}
  for (const line of text.split('\n')) {
    const m = line.match(/^VITE_SITE_URL=(.*)$/)
    if (m) env.VITE_SITE_URL = m[1].trim().replace(/^["']|["']$/g, '')
  }
  return env
}

const base =
  process.env.VITE_SITE_URL ||
  loadEnv().VITE_SITE_URL ||
  'https://www.example.com'

const paths = [
  '/',
  '/realisations',
  '/maintenance',
  '/devis',
  '/mentions-legales',
  '/politique-confidentialite',
  '/cgv',
  '/site/vitrine-simple',
  '/site/vitrine-avancee',
  '/site/ecommerce-basique',
  '/site/ecommerce-complet',
  '/site/sur-mesure-saas',
  '/demo/vitrine-simple',
  '/demo/vitrine-avancee',
  '/demo/ecommerce-basique',
  '/demo/ecommerce-complet',
  '/demo/sur-mesure-saas',
]

const urls = paths
  .map(
    (p) =>
      `  <url><loc>${base.replace(/\/$/, '')}${p}</loc><changefreq>monthly</changefreq></url>`,
  )
  .join('\n')

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`

const robots = `User-agent: *
Allow: /

Sitemap: ${base.replace(/\/$/, '')}/sitemap.xml
`

for (const dir of [publicDir, distDir]) {
  if (dir === distDir && !existsSync(distDir)) continue
  writeFileSync(resolve(dir, 'sitemap.xml'), xml)
  writeFileSync(resolve(dir, 'robots.txt'), robots)
}

console.log('sitemap.xml & robots.txt générés pour', base)
