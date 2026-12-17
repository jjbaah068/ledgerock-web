import path from 'node:path'
import { runnerImport, type Plugin } from 'vite'

// Loose copies of the types in src/seo, so this file needn't type-check the app.
type Abs = (pathOrUrl: string) => string
interface SeoMeta {
  title: string
  path: string
  noindex?: boolean
}
type HeadTag =
  | { tag: 'meta' | 'link'; attrs: Record<string, string> }
  | { tag: 'script'; json: unknown }
interface PagesModule {
  PAGE_SEO: Record<string, SeoMeta>
  LOT_SEO: SeoMeta[]
}
interface HeadModule {
  headTags: (meta: SeoMeta, abs: Abs) => HeadTag[]
  inlineJson: (value: unknown) => string
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * Gives each public page its own HTML file with its title, meta tags and
 * structured data already in <head>, so crawlers and link previews that don't
 * run JavaScript see them. Also writes sitemap.xml, robots.txt and _headers.
 *
 * Netlify serves /about from about.html before the SPA fallback in _redirects;
 * the app then takes over in the browser as usual.
 */
export function seoPrerender(siteUrl: string): Plugin {
  const origin = siteUrl.replace(/\/+$/, '')
  let root = process.cwd()

  return {
    name: 'ledgerock-seo-prerender',
    apply: 'build',
    enforce: 'post',
    configResolved(config) {
      root = config.root
    },
    async generateBundle(_, bundle) {
      const indexHtml = bundle['index.html']
      if (!indexHtml || indexHtml.type !== 'asset') {
        this.error('index.html was not found in the bundle.')
      }

      const load = <T>(file: string) =>
        runnerImport<T>(path.join(root, file), { configFile: false, root, logLevel: 'error' }).then((r) => r.module)
      const [pages, head] = await Promise.all([
        load<PagesModule>('src/seo/pages.ts'),
        load<HeadModule>('src/seo/head.ts'),
      ])

      // The runner sees assets at their source path (/src/assets/x.webp);
      // map those to the hashed files in this build.
      const builtAssets = new Map<string, string>()
      for (const output of Object.values(bundle)) {
        if (output.type !== 'asset') continue
        for (const original of output.originalFileNames ?? []) {
          builtAssets.set(`/${original.replace(/\\/g, '/')}`, `/${output.fileName}`)
        }
      }
      const abs: Abs = (value) => {
        if (/^(https?:|data:)/.test(value)) return value
        const built = builtAssets.get(value.split('?')[0])
        if (!built && value.startsWith('/src/')) this.warn(`SEO image not found in the build: ${value}`)
        return new URL(built ?? value, `${origin}/`).href
      }

      const template = String(indexHtml.source)
      if (!/<title>[^<]*<\/title>/.test(template)) this.error('index.html needs a <title> element.')

      const render = (meta: SeoMeta) => {
        const tags = head.headTags(meta, abs).map((tag) => {
          if (tag.tag === 'script') {
            return `<script type="application/ld+json" data-seo>${head.inlineJson(tag.json)}</script>`
          }
          const attrs = Object.entries(tag.attrs)
            .map(([key, value]) => `${key}="${escapeHtml(value)}"`)
            .join(' ')
          return `<${tag.tag} ${attrs} data-seo />`
        })
        const block = [`<title>${escapeHtml(meta.title)}</title>`, ...tags].join('\n  ')
        return template.replace(/<title>[^<]*<\/title>/, () => block)
      }

      const publicPages = [...Object.values(pages.PAGE_SEO), ...pages.LOT_SEO].filter((meta) => !meta.noindex)

      for (const meta of publicPages) {
        if (meta.path === '/') {
          indexHtml.source = render(meta)
        } else {
          this.emitFile({ type: 'asset', fileName: `${meta.path.slice(1)}.html`, source: render(meta) })
        }
      }

      const urls = publicPages
        .map((meta) => `  <url><loc>${escapeHtml(abs(meta.path))}</loc></url>`)
        .join('\n')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })

      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`,
      })

      // Keep the admin area out of search results without listing it in robots.txt.
      this.emitFile({
        type: 'asset',
        fileName: '_headers',
        source: ['/admin/*', '/lr-manage'].map((route) => `${route}\n  X-Robots-Tag: noindex, nofollow\n`).join(''),
      })
    },
  }
}
