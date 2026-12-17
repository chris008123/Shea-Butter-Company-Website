// Checks the built site in dist/. Run after `npm run build`.
import { existsSync, readFileSync } from 'node:fs'

const ORIGIN = 'https://www.siriusnaturals.com'
const errors = []
const check = (ok, message) => { if (!ok) errors.push(message) }
const read = (file) => (existsSync(`dist/${file}`) ? readFileSync(`dist/${file}`, 'utf8') : '')
const count = (html, re) => (html.match(re) ?? []).length
const attr = (html, re) => html.match(re)?.[1] ?? ''

const paths = [
  '/', '/about', '/what-we-do', '/products', '/products/shea-butter', '/products/shea-nuts',
  '/sustainability', '/insights', '/contact', '/faq', '/request-a-quote', '/privacy-policy', '/terms',
  '/insights/ghana-shea-value-chain', '/insights/women-shea-west-africa', '/insights/shea-parklands-matter',
  '/insights/shea-nut-to-butter', '/insights/sourcing-shea-internationally', '/insights/sustainable-sourcing-shea',
]

const robots = read('robots.txt')
check(!/^Disallow: \/\s*$/m.test(robots), 'robots.txt blocks the site')
check(robots.includes(`Sitemap: ${ORIGIN}/sitemap.xml`), 'robots.txt does not name the sitemap')
const sitemap = read('sitemap.xml')
check(count(sitemap, /<loc>/g) === paths.length, `sitemap should list ${paths.length} pages`)

const titles = new Map()
const descriptions = new Map()
for (const path of paths) {
  const html = read(path === '/' ? 'index.html' : `${path.slice(1)}/index.html`)
  if (!html) { errors.push(`${path}: no HTML file`); continue }
  const url = `${ORIGIN}${path}`
  const title = attr(html, /<title[^>]*>([^<]*)</)
  const description = attr(html, /<meta name="description" content="([^"]*)"/)
  check(count(html, /<title/g) === 1, `${path}: expected one title`)
  check(count(html, /name="description"/g) === 1, `${path}: expected one description`)
  check(count(html, /property="og:title"/g) === 1, `${path}: expected one og:title`)
  check(title.length >= 20 && title.length <= 70, `${path}: title length ${title.length}`)
  check(description.length >= 70 && description.length <= 165, `${path}: description length ${description.length}`)
  check(!titles.has(title), `${path}: same title as ${titles.get(title)}`)
  check(!descriptions.has(description), `${path}: same description as ${descriptions.get(description)}`)
  titles.set(title, path)
  descriptions.set(description, path)
  check(html.includes(`<link rel="canonical" href="${url}"`), `${path}: wrong canonical`)
  check(sitemap.includes(`<loc>${url}</loc>`), `${path}: missing from sitemap`)
  check(!/noindex/.test(html), `${path}: noindex`)
  check(count(html, /<h1/g) === 1, `${path}: expected one h1`)
  check(!/Afri ?Shea|Figma Make App/i.test(html), `${path}: old name`)
  const ld = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
  check(ld.length > 0, `${path}: no structured data`)
  for (const [, json] of ld) { try { JSON.parse(json) } catch { errors.push(`${path}: invalid structured data`) } }
  for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"#?]*)"/g)) {
    check(paths.includes(href), `${path}: broken link to ${href}`)
  }
  if (path.startsWith('/insights/')) check(!html.includes('This article explores key topics'), `${path}: placeholder text`)
}
check(read('faq/index.html').includes('typically 1.2 MT'), 'FAQ answers missing from HTML')
check(read('index.html').includes('href="tel:+13322507718"'), '+1 phone link is wrong')
const notFound = read('404.html')
check(/noindex/.test(notFound) && !/rel="canonical"/.test(notFound), '404.html missing, or indexable')

if (errors.length) { console.error(errors.map((e) => `✗ ${e}`).join('\n')); process.exit(1) }
console.log(`✓ SEO checks passed for ${paths.length} pages`)
