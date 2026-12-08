// robots.txt generato: l'indirizzo della sitemap segue sempre `site.url` di nuxt.config.ts
import { getSiteConfig } from '#site-config/server/composables'
export default defineEventHandler((event) => {
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  const url = getSiteConfig(event).url
  return `User-agent: *\nAllow: /\n\nSitemap: ${url}/sitemap.xml\n`
})
