import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
// @ts-expect-error Helper ESM de Node sin @types/node en tsconfig.node.json
import { computeImageHashes } from './scripts/assetHashes.mjs'

const appVersion = Date.now().toString(36)
const assetHashes = computeImageHashes() as Record<string, string>
const SITE_URL = 'https://floristeriarossi.com'

interface RoutePageMeta {
  fileName: string
  path: string
  title: string
  description: string
}

const ROUTE_PAGES: RoutePageMeta[] = [
  {
    fileName: 'catalogo.html',
    path: '/catalogo',
    title: 'Catálogo Floral | Floristería Rossi',
    description:
      'Explora 81 arreglos florales de Floristería Rossi en Cartago: bouquets, engalanados, fruteros, fúnebres y fúnebres en piaña. Pide tu favorito por WhatsApp.',
  },
  {
    fileName: 'contacto.html',
    path: '/contacto',
    title: 'Contacto | Floristería Rossi',
    description:
      'Contacta a Floristería Rossi en Cartago, Valle del Cauca. Carrera 3 #10-57, Local 2. WhatsApp, Instagram y cómo llegar.',
  },
]

function versionManifestPlugin(version: string): Plugin {
  return {
    name: 'version-manifest',
    apply: 'build',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'version.json',
        source: JSON.stringify({ version }),
      })
    },
  }
}

function escapeAttr(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

function routeHtmlPagesPlugin(): Plugin {
  return {
    name: 'route-html-pages',
    apply: 'build',
    enforce: 'post',
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const indexAsset = bundle['index.html']
        if (!indexAsset || indexAsset.type !== 'asset') return
        const baseHtml = String(indexAsset.source)

        for (const page of ROUTE_PAGES) {
          const canonicalUrl = `${SITE_URL}${page.path}`
          const safeTitle = escapeAttr(page.title)
          const safeDesc = escapeAttr(page.description)

          let html = baseHtml
          // Remove Home banner preloads on secondary routes
          html = html.replace(
            /\s*<link\s+rel="preload"\s+as="image"\s+href="\/assets\/images\/banner[^"]*"[^>]*>\s*/g,
            '\n    ',
          )
          html = html.replace(/<title>[^<]*<\/title>/, `<title>${safeTitle}</title>`)
          html = html.replace(
            /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/s,
            `<meta name="description" content="${safeDesc}" />`,
          )
          html = html.replace(
            /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
            `<link rel="canonical" href="${canonicalUrl}" />`,
          )
          html = html.replace(
            /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
            `<meta property="og:title" content="${safeTitle}" />`,
          )
          html = html.replace(
            /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/s,
            `<meta property="og:description" content="${safeDesc}" />`,
          )
          html = html.replace(
            /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
            `<meta property="og:url" content="${canonicalUrl}" />`,
          )
          html = html.replace(
            /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
            `<meta name="twitter:title" content="${safeTitle}" />`,
          )
          html = html.replace(
            /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/s,
            `<meta name="twitter:description" content="${safeDesc}" />`,
          )

          this.emitFile({
            type: 'asset',
            fileName: page.fileName,
            source: html,
          })
        }
      },
    },
  }
}

function bannerPreloadHashPlugin(hashes: Record<string, string>): Plugin {
  return {
    name: 'banner-preload-hash',
    apply: 'build',
    transformIndexHtml(html) {
      return html.replace(
        /(<link\s+rel="preload"\s+as="image"\s+href=")(\/assets\/images\/banner[^"]*)(")/g,
        (match, prefix: string, href: string, suffix: string) => {
          const hash = hashes[href]
          return hash ? `${prefix}${href}?h=${hash}${suffix}` : match
        },
      )
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    versionManifestPlugin(appVersion),
    bannerPreloadHashPlugin(assetHashes),
    routeHtmlPagesPlugin(),
  ],
  base: '/',
  define: {
    __APP_VERSION__: JSON.stringify(appVersion),
    __ASSET_HASHES__: JSON.stringify(assetHashes),
  },
  server: {
    open: false,
  },
})
