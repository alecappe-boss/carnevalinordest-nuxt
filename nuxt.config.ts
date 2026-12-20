export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  future: { compatibilityVersion: 4 },
  components: [{ path: '~/components', pathPrefix: false }],
  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/sitemap'],
  css: ['@fontsource-variable/bricolage-grotesque', '@fontsource-variable/manrope', '@fontsource-variable/caveat', '~/assets/css/main.css'],
  // Dominio non ancora scelto: segnaposto, da aggiornare prima del rilascio
  site: { url: 'https://carnevalinordest.example', name: 'Carnevali Nordest' },
  // /calendario ripete il calendario dell'anno corrente: in sitemap resta solo l'indirizzo con l'anno
  sitemap: { exclude: ['/calendario'] },
  nitro: {
    experimental: { openAPI: false },
    prerender: { crawlLinks: true, routes: ['/robots.txt', '/', '/calendario', '/gruppi', '/news', '/video', '/chi-sono', '/contatti', '/privacy-policy'] },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'it' },
      meta: [
        { name: 'theme-color', content: '#072851' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Carnevali Nordest' },
        { property: 'og:image', content: '/og-image.jpg' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
    },
  },
})
