import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const sitemap = await readFile(resolve('dist/sitemap.xml'), 'utf8')
const paths = [...sitemap.matchAll(/<loc>https:\/\/depox\.in([^<]*)<\/loc>/g)].map((match) => match[1] || '/')
const errors = []
const titles = new Map()

for (const path of paths) {
  const file = path === '/' ? resolve('dist/index.html') : resolve('dist', path.slice(1), 'index.html')
  const html = await readFile(file, 'utf8')
  const title = html.match(/<title>(.*?)<\/title>/)?.[1]
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/i)?.[1]
  if (!title) errors.push(`${path}: missing title`)
  else if (titles.has(title)) errors.push(`${path}: duplicate title with ${titles.get(title)}`)
  else titles.set(title, path)
  if (!html.includes('<meta name="description"')) errors.push(`${path}: missing description`)
  if (!html.includes('<h1')) errors.push(`${path}: missing H1`)
  if (!html.includes('application/ld+json')) errors.push(`${path}: missing JSON-LD`)
  if (canonical !== `https://depox.in${path}`) errors.push(`${path}: incorrect canonical ${canonical}`)
}

if (errors.length) {
  console.error(`SEO validation failed:\n${errors.map((error) => `- ${error}`).join('\n')}`)
  process.exit(1)
}
console.log(`SEO validation passed for ${paths.length} routes.`)
