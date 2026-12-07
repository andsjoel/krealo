import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import { siteConfig } from './src/config/site.ts'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'krealo-metadata',
      transformIndexHtml(html) {
        return html.replace(
          /%SITE_(TITLE|DESCRIPTION|URL|LOCALE|NAME)%/g,
          (_, key: string) => {
            const values = {
              TITLE: siteConfig.title,
              DESCRIPTION: siteConfig.description,
              URL: siteConfig.url,
              LOCALE: siteConfig.locale,
              NAME: siteConfig.name,
            }
            return values[key as keyof typeof values].replace(
              /[&"<]/g,
              (character) =>
                character === '&'
                  ? '&amp;'
                  : character === '"'
                    ? '&quot;'
                    : '&lt;',
            )
          },
        )
      },
      generateBundle() {
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${siteConfig.url}/</loc></url></urlset>`,
        })
        this.emitFile({
          type: 'asset',
          fileName: 'robots.txt',
          source: `User-agent: *\nAllow: /\nSitemap: ${siteConfig.url}/sitemap.xml\n`,
        })
      },
    },
  ],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: { environment: 'jsdom', setupFiles: ['./src/test/setup.ts'] },
})
