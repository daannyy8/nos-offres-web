import { copyFileSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = resolve(dirname(fileURLToPath(import.meta.url)), '../dist')
const index = resolve(dist, 'index.html')

if (existsSync(index)) {
  copyFileSync(index, resolve(dist, '404.html'))
  console.log('404.html (fallback SPA) copié depuis index.html')
}
