import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import react from '@vitejs/plugin-react'
import { build, type Plugin } from 'vite'

type ServerEntry = typeof import('../src/entry-server')

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/**
 * After the normal build, writes one complete HTML file per page, plus
 * 404.html, sitemap.xml and robots.txt. Page details come from src/seo.ts.
 */
export function prerender(options: { index: boolean }): Plugin {
  let root = ''
  let outDir = ''

  return {
    name: 'prerender',
    apply: 'build',
    configResolved(config) {
      root = config.root
      outDir = path.resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      const serverDir = path.join(root, 'node_modules', '.prerender')
      await build({
        root,
        configFile: false,
        logLevel: 'warn',
        plugins: [react()],
        resolve: { alias: { '@': path.join(root, 'src') } },
        build: { ssr: 'src/entry-server.tsx', outDir: serverDir, emptyOutDir: true, copyPublicDir: false },
      })
      const entry = pathToFileURL(path.join(serverDir, 'entry-server.js')).href
      const { headTags, pagePaths, render, SITE_URL }: ServerEntry = await import(`${entry}?t=${Date.now()}`)

      // Drop the site-wide tags; every page gets its own.
      const template = (await readFile(path.join(outDir, 'index.html'), 'utf8'))
        .replace(/\s*<title>.*?<\/title>/s, '')
        .replace(/\s*<meta (?:name="(?:description|twitter:[^"]*)"|property="og:[^"]*")[^>]*>/g, '')
      if (!template.includes('<div id="root"></div>')) throw new Error('prerender: empty #root not found in index.html')

      const writePage = async (pagePath: string, file: string) => {
        const head = headTags(pagePath)
          .map(({ tag, attrs, text }) => {
            const attributes = Object.entries(attrs).map(([k, v]) => ` ${k}="${escapeHtml(v)}"`).join('')
            if (tag === 'meta' || tag === 'link') return `<${tag}${attributes}>`
            return `<${tag}${attributes}>${tag === 'script' ? text : escapeHtml(text ?? '')}</${tag}>`
          })
          .join('\n    ')
        const body = await render(pagePath)
        const target = path.join(outDir, file)
        await mkdir(path.dirname(target), { recursive: true })
        await writeFile(
          target,
          template
            .replace('</head>', () => `  ${head}\n  </head>`)
            .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`),
        )
      }

      for (const pagePath of pagePaths) {
        await writePage(pagePath, pagePath === '/' ? 'index.html' : `${pagePath.slice(1)}/index.html`)
      }
      await writePage('/404', '404.html')

      const urls = pagePaths.map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join('\n')
      await writeFile(
        path.join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      )
      // When indexing is off in site.json, the Figma plugin writes a blocking robots.txt instead.
      if (options.index) {
        await writeFile(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
      }
      await rm(serverDir, { recursive: true, force: true })
    },
  }
}
